/**
 * Round-trip test against a local HTTP server that imitates the documented
 * Cloudflare Pages Direct Upload API. Every existing service test injects a
 * fake transport, so this one is the only check that the real `fetch` layer
 * sends the shapes Cloudflare documents (JSON bodies, bearer tokens,
 * multipart manifest) and that the uploaded keys match Wrangler's hash rule.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { blake3 } from '../vendor/noble-hashes/blake3.js'
import { bytesToHex } from '../vendor/noble-hashes/utils.js'
import { extname } from 'node:path'
import { CloudflarePagesApi } from '../cloudflare.js'
import { CloudflarePagesService } from '../cloudflare-service.js'

const ACCOUNT_ID = '023e105f4ecef8ad9ca31a8372d0c353'
const TOKEN = 'cf-token-value-that-is-long-enough-1234'
const UPLOAD_JWT = 'upload-jwt-value-that-is-long-enough'
const PROJECT = 'lookbook-demo'
const SUBDOMAIN = 'lookbook-demo.pages.dev'

/** Independent reimplementation of Wrangler's Pages asset hash. */
function expectedHash(bytes, path) {
  const base64 = Buffer.from(bytes).toString('base64')
  const extension = extname(path).substring(1)
  return bytesToHex(blake3(new TextEncoder().encode(base64 + extension))).slice(0, 32)
}

/** Very small multipart parser: enough for the single manifest+branch form. */
function readMultipart(body, boundary) {
  const fields = {}
  const marker = `--${boundary}`
  const text = body.toString('latin1')
  for (const chunk of text.split(marker)) {
    const headerEnd = chunk.indexOf('\r\n\r\n')
    if (headerEnd < 0) continue
    const headers = chunk.slice(0, headerEnd)
    const name = /name="([^"]+)"/.exec(headers)
    if (!name) continue
    let value = chunk.slice(headerEnd + 4)
    if (value.endsWith('\r\n')) value = value.slice(0, -2)
    fields[name[1]] = Buffer.from(value, 'latin1').toString('utf8')
  }
  return fields
}

async function readBody(req) {
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  return Buffer.concat(chunks)
}

function json(res, status, body) {
  const text = JSON.stringify(body)
  res.writeHead(status, { 'content-type': 'application/json' })
  res.end(text)
}

function makeCredentials() {
  let record = null
  return {
    async readRecord() { return record },
    async modifyRecord(_key, mutate) { record = await mutate(record); return record },
    async deleteRecord() { record = null },
    snapshot() { return record },
  }
}

test('a real deploy round trip matches the documented Cloudflare Pages API', async () => {
  const observed = { uploads: [], manifest: null, branch: null, projectCreated: null, missingQuery: null }
  const project = { name: PROJECT, id: 'proj-1', subdomain: SUBDOMAIN, production_branch: 'main' }

  const handle = async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1')
    const body = await readBody(req)
    const auth = req.headers.authorization

    if (url.pathname === `/accounts/${ACCOUNT_ID}/pages/projects` && req.method === 'GET') {
      assert.equal(auth, `Bearer ${TOKEN}`)
      return json(res, 200, { success: true, result: [] })
    }
    if (url.pathname === `/accounts/${ACCOUNT_ID}/pages/projects` && req.method === 'POST') {
      assert.equal(auth, `Bearer ${TOKEN}`)
      observed.projectCreated = JSON.parse(body.toString('utf8'))
      return json(res, 200, { success: true, result: project })
    }
    if (url.pathname === `/accounts/${ACCOUNT_ID}/pages/projects/${PROJECT}` && req.method === 'GET') {
      // Not created yet at deploy() time; exists during the pipeline.
      return json(res, 404, { success: false, errors: [{ code: 8000000, message: 'project not found' }] })
    }
    if (url.pathname === `/accounts/${ACCOUNT_ID}/pages/projects/${PROJECT}/upload-token`) {
      assert.equal(auth, `Bearer ${TOKEN}`)
      return json(res, 200, { success: true, result: { jwt: UPLOAD_JWT } })
    }
    if (url.pathname === '/pages/assets/check-missing') {
      assert.equal(auth, `Bearer ${UPLOAD_JWT}`)
      observed.missingQuery = JSON.parse(body.toString('utf8'))
      return json(res, 200, { success: true, result: observed.missingQuery.hashes })
    }
    if (url.pathname === '/pages/assets/upload') {
      assert.equal(auth, `Bearer ${UPLOAD_JWT}`)
      const entries = JSON.parse(body.toString('utf8'))
      assert.ok(Array.isArray(entries))
      for (const entry of entries) {
        assert.equal(entry.base64, true)
        assert.equal(typeof entry.key, 'string')
        assert.equal(entry.key.length, 32)
        assert.equal(typeof entry.metadata.contentType, 'string')
        observed.uploads.push(entry)
      }
      return json(res, 200, { success: true, result: null })
    }
    if (url.pathname === '/pages/assets/upsert-hashes') {
      assert.equal(auth, `Bearer ${UPLOAD_JWT}`)
      return json(res, 200, { success: true, result: null })
    }
    if (url.pathname === `/accounts/${ACCOUNT_ID}/pages/projects/${PROJECT}/deployments` && req.method === 'POST') {
      assert.equal(auth, `Bearer ${TOKEN}`)
      const boundary = /boundary=(.+)$/.exec(String(req.headers['content-type']))[1]
      const fields = readMultipart(body, boundary)
      observed.manifest = JSON.parse(fields.manifest)
      observed.branch = fields.branch
      return json(res, 200, { success: true, result: { id: 'dep-1', url: `https://abc123.${SUBDOMAIN}` } })
    }
    if (url.pathname === `/accounts/${ACCOUNT_ID}/pages/projects/${PROJECT}/deployments/dep-1`) {
      assert.equal(auth, `Bearer ${TOKEN}`)
      return json(res, 200, {
        success: true,
        result: { id: 'dep-1', url: `https://abc123.${SUBDOMAIN}`, latest_stage: { name: 'deploy', status: 'success' } },
      })
    }
    json(res, 404, { success: false, errors: [{ code: 7003, message: 'No route for the URI' }] })
  }

  // A throwing handler must fail the request, never leave it hanging.
  const server = createServer((req, res) => {
    handle(req, res).catch(error => {
      if (res.headersSent) { res.end(); return }
      json(res, 500, { success: false, errors: [{ code: 1, message: String(error && error.message) }] })
    })
  })

  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const { port } = server.address()
  const credentials = makeCredentials()
  credentials.modifyRecord.length // keep lint quiet about helpers
  let record = null
  credentials.readRecord = async () => record
  credentials.deleteRecord = async () => { record = null }
  credentials.modifyRecord = async (_key, mutate) => { record = await mutate(record); return record }
  record = { kind: 'grant', payload: { accountId: ACCOUNT_ID, token: TOKEN, updatedAt: 'now' } }

  const service = new CloudflarePagesService({
    credentials,
    api: new CloudflarePagesApi({ baseUrl: `http://127.0.0.1:${port}` }),
    sleep: () => new Promise(resolve => setTimeout(resolve, 1)),
    pollIntervalMs: 0,
  })

  const html = Buffer.from('<!doctype html><meta charset="utf-8"><h1>lookbook</h1>', 'utf8')
  const cover = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46])
  const started = await service.deploy({
    projectName: PROJECT,
    files: [
      { path: 'index.html', base64: html.toString('base64') },
      { path: 'assets/01-cover.jpg', base64: cover.toString('base64') },
    ],
  })
  const finished = await service.waitForJob(started.job.id)

  try {
    assert.equal(finished.status, 'success')
    assert.equal(finished.url, `https://${SUBDOMAIN}`)
    assert.equal(finished.deploymentUrl, `https://abc123.${SUBDOMAIN}`)

    // The project is created as a Direct Upload project on the production branch.
    assert.deepEqual(observed.projectCreated, { name: PROJECT, production_branch: 'main' })

    // Manifest keys are slash-prefixed and carry Wrangler's hash of each file.
    assert.deepEqual(Object.keys(observed.manifest).sort(), ['/assets/01-cover.jpg', '/index.html'])
    assert.equal(observed.manifest['/index.html'], expectedHash(html, 'index.html'))
    assert.equal(observed.manifest['/assets/01-cover.jpg'], expectedHash(cover, 'assets/01-cover.jpg'))
    assert.equal(observed.branch, 'main')

    // Every manifest hash was offered to check-missing and uploaded with that key.
    assert.deepEqual(observed.missingQuery.hashes.slice().sort(), Object.values(observed.manifest).sort())
    const uploadedKeys = observed.uploads.map(entry => entry.key).sort()
    assert.deepEqual(uploadedKeys, Object.values(observed.manifest).sort())

    // Uploaded bytes are the original files, not a re-encoding.
    const byKey = new Map(observed.uploads.map(entry => [entry.key, entry]))
    assert.deepEqual(
      Buffer.from(byKey.get(observed.manifest['/index.html']).value, 'base64'),
      html,
    )
    assert.equal(byKey.get(observed.manifest['/assets/01-cover.jpg']).metadata.contentType, 'image/jpeg')

    // State never exposes the token.
    const state = await service.getState()
    assert.equal(state.connected, true)
    assert.equal(JSON.stringify(state).includes(TOKEN), false)
    assert.equal(JSON.stringify(finished).includes(TOKEN), false)
  } finally {
    service.dispose()
    await new Promise(resolve => server.close(resolve))
  }
})
