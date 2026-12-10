import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import { mkdtemp, rm, access } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

import {
  CloudflarePagesApi,
  LookbookError,
  assetHash,
  materializeFiles,
  normalizeFilePath,
  normalizeFiles,
} from '../cloudflare.js'
import { CloudflarePagesService } from '../cloudflare-service.js'
import { handleLookbookRequest } from '../cloudflare-http.js'

const TOKEN = 'tok_abcdefghijklmnopqrstuvwxyz0123456789'
const ACCOUNT = '023e105f4ecef8ad9ca31a8372d0c353'
const INDEX = Buffer.from('<h1>hi</h1>').toString('base64')
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).toString('base64')

function json(status, value) {
  return new Response(JSON.stringify(value), { status, headers: { 'content-type': 'application/json' } })
}

function ok(result) {
  return json(200, { success: true, errors: [], messages: [], result })
}

function fail(status, code, message) {
  return json(status, { success: false, errors: [{ code, message }], messages: [], result: null })
}

function createCredentials(initial) {
  let record = initial
  return {
    writes: [],
    async readRecord() { return record },
    async modifyRecord(_key, mutate) {
      record = await mutate(record)
      this.writes.push(record)
      return record
    },
    async deleteRecord() { record = undefined },
  }
}

function project(name = 'lookbook') {
  return {
    id: 'project-1',
    name,
    production_branch: 'main',
    subdomain: `${name}.pages.dev`,
  }
}

class FakeCloudflare {
  constructor(options = {}) {
    this.project = options.project ?? null
    this.deploymentStatus = options.deploymentStatus ?? 'success'
    this.projectGetError = options.projectGetError
    this.createCalls = []
    this.uploadCalls = []
    this.upsertCalls = []
    this.checkMissingCalls = []
    this.deploymentForms = []
    this.deploymentGets = 0
    this.tokenRequests = 0
    this.fetch = this.fetch.bind(this)
  }

  async fetch(input, init = {}) {
    const url = new URL(input)
    const path = url.pathname.replace(/^\/client\/v4/, '')
    const method = init.method ?? 'GET'
    const auth = init.headers?.authorization
    if (path.endsWith('/pages/projects') && method === 'GET' && !path.includes('/projects/')) {
      return ok([])
    }
    if (path.endsWith('/pages/projects') && method === 'POST') {
      const body = JSON.parse(init.body)
      this.createCalls.push(body)
      if (this.project !== null) return fail(409, 8000002, 'A project with this name already exists.')
      this.project = project(body.name)
      return ok(this.project)
    }
    if (path.match(/\/pages\/projects\/[^/]+$/) && method === 'GET') {
      if (this.projectGetError !== undefined) return this.projectGetError
      if (this.project === null) return fail(404, 8000007, 'Project not found.')
      return ok(this.project)
    }
    if (path.endsWith('/upload-token') && method === 'GET') {
      this.tokenRequests += 1
      assert.equal(auth, `Bearer ${TOKEN}`)
      return ok({ jwt: 'upload-jwt-abcdefghijklmnopqrstuvwxyz' })
    }
    if (path === '/pages/assets/check-missing' && method === 'POST') {
      const body = JSON.parse(init.body)
      this.checkMissingCalls.push(body)
      assert.equal(auth, 'Bearer upload-jwt-abcdefghijklmnopqrstuvwxyz')
      return ok(body.hashes)
    }
    if (path === '/pages/assets/upload' && method === 'POST') {
      const body = JSON.parse(init.body)
      this.uploadCalls.push(body)
      assert.equal(auth, 'Bearer upload-jwt-abcdefghijklmnopqrstuvwxyz')
      return ok(null)
    }
    if (path === '/pages/assets/upsert-hashes' && method === 'POST') {
      const body = JSON.parse(init.body)
      this.upsertCalls.push(body)
      return ok(null)
    }
    if (path.endsWith('/deployments') && method === 'POST') {
      const form = init.body
      const manifest = JSON.parse(form.get('manifest'))
      const branch = form.get('branch')
      this.deploymentForms.push({ manifest, branch })
      return ok({
        id: 'deployment-1',
        url: 'https://deployment-1.lookbook.pages.dev',
        latest_stage: { name: 'deploy', status: 'active' },
      })
    }
    if (path.match(/\/deployments\/[^/]+$/) && method === 'GET') {
      this.deploymentGets += 1
      return ok({
        id: 'deployment-1',
        url: 'https://deployment-1.lookbook.pages.dev',
        latest_stage: {
          name: this.deploymentStatus === 'success' ? 'deploy' : 'deploy',
          status: this.deploymentStatus,
        },
      })
    }
    return fail(404, 7003, `No route for ${method} ${path}`)
  }
}

function serviceFor(fake, credentials, options = {}) {
  const api = new CloudflarePagesApi({ fetchImpl: fake.fetch, baseUrl: 'https://cf.test/client/v4', requestTimeoutMs: 1000 })
  return new CloudflarePagesService({
    api,
    credentials,
    // A real timer keeps the test event loop fair; an immediately-resolved
    // promise would let waitForJob starve the job's filesystem work.
    sleep: async () => { await new Promise(resolve => setTimeout(resolve, 1)) },
    pollIntervalMs: 1,
    deploymentTimeoutMs: 5000,
    randomId: () => 'job-1',
    ...options,
  })
}

function connectedCredentials(extra = {}) {
  return createCredentials({
    kind: 'grant',
    payload: { accountId: ACCOUNT, token: TOKEN, ...extra },
  })
}

const files = [
  { path: 'index.html', base64: INDEX },
  { path: 'assets/cover.png', base64: PNG },
]

test('Pages asset hashing uses base64 + extension, not raw bytes', () => {
  assert.equal(assetHash(INDEX, 'index.html'), 'e5e943f01929441dfbb0d4956a759fda')
  assert.notEqual(assetHash(INDEX, 'index.html'), assetHash(INDEX, 'index.css'))
  assert.match(assetHash(INDEX, 'index.html'), /^[0-9a-f]{32}$/)
})

test('paths and files are restricted to index.html and assets', () => {
  assert.equal(normalizeFilePath('/assets/cover.png'), 'assets/cover.png')
  assert.equal(normalizeFilePath('index.html'), 'index.html')
  assert.throws(() => normalizeFilePath('../secret.txt'), LookbookError)
  assert.throws(() => normalizeFilePath('other.html'), LookbookError)
  assert.throws(() => normalizeFilePath('assets/../index.html'), LookbookError)
  assert.throws(() => normalizeFilePath('assets/cover.html'), LookbookError)
  assert.throws(() => normalizeFiles([{ path: 'index.html', base64: '' }]), LookbookError)
  assert.throws(() => normalizeFiles([{ path: 'assets/cover.png', base64: PNG }]), /index\.html/)
  assert.throws(() => normalizeFiles([{ path: 'assets/cover.exe', base64: PNG }, { path: 'index.html', base64: INDEX }]), /Unsupported/)
})

test('materializeFiles stages inside a temp directory and cleans it up', async () => {
  const root = await mkdtemp(join(tmpdir(), 'lookbook-test-'))
  try {
    const staged = await materializeFiles(files, { tmpRoot: root })
    assert.equal(staged.files.length, 2)
    assert.equal(staged.files[0].path, 'index.html')
    assert.equal(staged.files[1].contentType, 'image/png')
    await access(staged.dir)
    await staged.cleanup()
    await assert.rejects(access(staged.dir))
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('configure verifies and stores a grant without returning the token', async () => {
  const fake = new FakeCloudflare()
  const credentials = createCredentials(undefined)
  const service = serviceFor(fake, credentials)
  const state = await service.configure({ accountId: ACCOUNT, token: TOKEN })
  assert.deepEqual(state, { ok: true, connected: true, accountId: ACCOUNT, projectName: null })
  assert.equal(credentials.writes.length, 1)
  assert.equal(credentials.writes[0].payload.token, TOKEN)
  const publicState = await service.getState()
  assert.equal(publicState.connected, true)
  assert.equal(publicState.accountId, ACCOUNT)
  assert.equal(JSON.stringify(publicState).includes(TOKEN), false)
  await service.disconnect()
  assert.equal((await service.getState()).connected, false)
})

test('deploy uploads hashes and creates a production deployment', async () => {
  const fake = new FakeCloudflare()
  const credentials = connectedCredentials()
  const service = serviceFor(fake, credentials)
  const started = await service.deploy({ projectName: 'lookbook', files })
  assert.equal(started.ok, true)
  const job = await service.waitForJob(started.job.id)
  assert.equal(job.status, 'success', JSON.stringify(job))
  assert.equal(job.progress, 100)
  assert.equal(job.url, 'https://lookbook.pages.dev')
  assert.equal(job.deploymentUrl, 'https://deployment-1.lookbook.pages.dev')
  assert.equal(job.reused, false)
  assert.equal(fake.createCalls.length, 1)
  assert.equal(fake.createCalls[0].production_branch, 'main')
  assert.deepEqual(fake.checkMissingCalls[0].hashes, [assetHash(INDEX, 'index.html'), assetHash(PNG, 'assets/cover.png')])
  assert.equal(fake.uploadCalls.length, 1)
  assert.equal(fake.uploadCalls[0][0].base64, true)
  assert.equal(fake.uploadCalls[0][0].metadata.contentType, 'text/html; charset=utf-8')
  assert.deepEqual(fake.upsertCalls[0].hashes, fake.checkMissingCalls[0].hashes)
  assert.deepEqual(fake.deploymentForms[0].manifest, {
    '/index.html': assetHash(INDEX, 'index.html'),
    '/assets/cover.png': assetHash(PNG, 'assets/cover.png'),
  })
  assert.equal(fake.deploymentForms[0].branch, 'main')
  assert.equal(credentials.writes.at(-1).payload.projectName, 'lookbook')
  assert.equal(JSON.stringify(job).includes(TOKEN), false)
})

test('an existing unbound project requires explicit reuse', async () => {
  const fake = new FakeCloudflare({ project: project('lookbook') })
  const service = serviceFor(fake, connectedCredentials())
  await assert.rejects(
    () => service.deploy({ projectName: 'lookbook', files }),
    error => error instanceof LookbookError && error.status === 409 && error.code === 'project-exists' && error.details.projectName === 'lookbook',
  )
  assert.equal(fake.createCalls.length, 0)
  assert.equal(fake.deploymentForms.length, 0)

  const started = await service.deploy({ projectName: 'lookbook', files, reuse: true })
  const job = await service.waitForJob(started.job.id)
  assert.equal(job.status, 'success', JSON.stringify(job))
  assert.equal(job.reused, true)
  assert.equal(fake.createCalls.length, 0)
})

test('a bound project deploys without reuse and rebinds after success', async () => {
  const fake = new FakeCloudflare({ project: project('lookbook') })
  const credentials = connectedCredentials({ projectName: 'lookbook' })
  const service = serviceFor(fake, credentials)
  const started = await service.deploy({ projectName: 'lookbook', files })
  const job = await service.waitForJob(started.job.id)
  assert.equal(job.status, 'success', JSON.stringify(job))
  assert.equal(job.reused, true)
  assert.equal(credentials.writes.at(-1).payload.projectName, 'lookbook')
})

test('a second deploy is refused while the first is running', async () => {
  const fake = new FakeCloudflare({ deploymentStatus: 'active' })
  const service = serviceFor(fake, connectedCredentials())
  const started = await service.deploy({ projectName: 'lookbook', files })
  await assert.rejects(
    () => service.deploy({ projectName: 'lookbook', files }),
    error => error instanceof LookbookError && error.status === 409 && error.code === 'deploy-in-progress' && error.details.jobId === started.job.id,
  )
  service.dispose()
})

test('Cloudflare errors never echo the token and failed jobs carry safe text', async () => {
  const fake = new FakeCloudflare({
    projectGetError: fail(500, 9999, `internal failure for ${TOKEN}`),
  })
  const credentials = connectedCredentials()
  const service = serviceFor(fake, credentials)
  await assert.rejects(
    () => service.deploy({ projectName: 'lookbook', files }),
    error => !error.message.includes(TOKEN) && error.message.includes('[redacted]'),
  )
  assert.equal(JSON.stringify(await service.getState()).includes(TOKEN), false)

  const failing = new FakeCloudflare({ deploymentStatus: 'failure' })
  const jobService = serviceFor(failing, connectedCredentials())
  const started = await jobService.deploy({ projectName: 'lookbook', files })
  const job = await jobService.waitForJob(started.job.id)
  assert.equal(job.status, 'failed')
  assert.equal(job.errorCode, 'deployment-failed')
  assert.equal(job.error.includes(TOKEN), false)
})

function request({ method = 'GET', url = '/lookbook/api/state', body, headers = {} } = {}) {
  const req = Readable.from(body === undefined ? [] : [Buffer.from(body)])
  req.method = method
  req.url = url
  req.headers = { host: '127.0.0.1:54136', ...headers }
  return req
}

function response() {
  return {
    status: undefined,
    headers: undefined,
    text: undefined,
    headersSent: false,
    writeHead(status, headers) {
      this.status = status
      this.headers = headers
      this.headersSent = true
    },
    setHeader() {},
    end(text) { this.text = text },
  }
}

test('HTTP route rejects unauthenticated requests before reading a body', async () => {
  const service = serviceFor(new FakeCloudflare(), connectedCredentials())
  const res = response()
  await handleLookbookRequest(service, () => ({ rejection: 401 }), request({
    method: 'POST',
    url: '/lookbook/api/configure',
    body: JSON.stringify({ accountId: ACCOUNT, token: TOKEN }),
    headers: { 'content-type': 'application/json' },
  }), res)
  assert.equal(res.status, 401)
  assert.equal(JSON.parse(res.text).error.code, 'unauthorized')
})

test('HTTP route returns state and enforces bounded configure bodies', async () => {
  const fake = new FakeCloudflare()
  const credentials = createCredentials(undefined)
  const service = serviceFor(fake, credentials)
  const stateRes = response()
  await handleLookbookRequest(service, () => ({ peer: {} }), request(), stateRes)
  assert.equal(stateRes.status, 200)
  assert.deepEqual(JSON.parse(stateRes.text), { ok: true, connected: false, accountId: null, projectName: null, job: null })

  const tooBig = response()
  await handleLookbookRequest(service, () => ({ peer: {} }), request({
    method: 'POST',
    url: '/lookbook/api/configure',
    headers: { 'content-type': 'application/json', 'content-length': '999999' },
  }), tooBig)
  assert.equal(tooBig.status, 413)
  assert.equal(JSON.parse(tooBig.text).error.code, 'too-large')
})

test('HTTP deploy returns 409 project-exists with a safe body', async () => {
  const fake = new FakeCloudflare({ project: project('lookbook') })
  const service = serviceFor(fake, connectedCredentials())
  const res = response()
  await handleLookbookRequest(service, () => ({ peer: {} }), request({
    method: 'POST',
    url: '/lookbook/api/deploy',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ projectName: 'lookbook', files }),
  }), res)
  assert.equal(res.status, 409)
  const body = JSON.parse(res.text)
  assert.equal(body.error.code, 'project-exists')
  assert.equal(body.error.projectName, 'lookbook')
  assert.equal(res.text.includes(TOKEN), false)
})

test('disconnect is body-less and idempotent', async () => {
  const credentials = connectedCredentials()
  const service = serviceFor(new FakeCloudflare(), credentials)
  const res = response()
  await handleLookbookRequest(service, () => ({ peer: {} }), request({
    method: 'POST',
    url: '/lookbook/api/disconnect',
  }), res)
  assert.equal(res.status, 200)
  assert.deepEqual(JSON.parse(res.text), { ok: true, connected: false })
})
