import assert from 'node:assert/strict'
import test from 'node:test'

import { createLookbookCloudflareTool } from '../cloudflare-tool.js'
import { LookbookError } from '../cloudflare.js'

function fakeService(overrides = {}) {
  return {
    state: { ok: true, connected: true, accountId: '023e105f4ecef8ad9ca31a8372d0c353', projectName: 'lookbook', job: null },
    async getState() { return this.state },
    getJob(id) { return id === 'job-1' ? { id, status: 'success' } : null },
    async deploy() { return { ok: true, job: { id: 'job-1', status: 'running' } } },
    async waitForJob() { return { id: 'job-1', status: 'success', url: 'https://lookbook.pages.dev' } },
    ...overrides,
  }
}

test('lookbook tool exposes status/job/deploy without token parameters', async () => {
  const tool = createLookbookCloudflareTool(fakeService())
  assert.equal(tool.name, 'lookbook_cloudflare')
  assert.equal(tool.parameters.properties.token, undefined)
  assert.equal(tool.parameters.properties.accountId, undefined)
  assert.equal(tool.parameters.required.includes('action'), true)

  const status = await tool.execute({ action: 'status' }, {})
  assert.equal(status.ok, true)
  assert.equal(status.connected, true)

  const job = await tool.execute({ action: 'job', jobId: 'job-1' }, {})
  assert.deepEqual(job, { ok: true, job: { id: 'job-1', status: 'success' } })

  const missing = await tool.execute({ action: 'job', jobId: 'nope' }, {})
  assert.equal(missing.ok, false)
  assert.equal(missing.error.code, 'job-not-found')
})

test('lookbook tool deploy awaits the same host job and returns safe errors', async () => {
  const tool = createLookbookCloudflareTool(fakeService())
  const result = await tool.execute({
    action: 'deploy',
    projectName: 'lookbook',
    files: [{ path: 'index.html', base64: 'PGgxPmhpPC9oMT4=' }],
    reuse: true,
  }, { signal: new AbortController().signal })
  assert.equal(result.ok, true)
  assert.equal(result.job.url, 'https://lookbook.pages.dev')

  const failing = createLookbookCloudflareTool(fakeService({
    async deploy() { throw new LookbookError(400, 'not-connected', 'Connect a Cloudflare account before deploying.') },
  }))
  const failed = await failing.execute({ action: 'deploy', projectName: 'lookbook', files: [] }, {})
  assert.deepEqual(failed, { ok: false, error: { code: 'not-connected', message: 'Connect a Cloudflare account before deploying.' } })
})

test('lookbook tool rethrows cancellation instead of reporting a failure object', async () => {
  const controller = new AbortController()
  const tool = createLookbookCloudflareTool(fakeService({
    async deploy() {
      controller.abort()
      throw new LookbookError(499, 'aborted', 'The operation was canceled.')
    },
  }))
  await assert.rejects(
    () => tool.execute({ action: 'deploy', projectName: 'lookbook', files: [] }, { signal: controller.signal }),
    error => error instanceof LookbookError && error.code === 'aborted',
  )
})
