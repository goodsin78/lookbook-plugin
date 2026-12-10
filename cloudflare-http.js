/**
 * Authenticated HTTP surface for the lookbook's Cloudflare integration.
 *
 * The web server itself does not authenticate plugin routes, so every request
 * goes through `ctx.connection.admit(request)` before any body is read. The
 * API is intentionally same-origin-only and stores no CORS headers.
 */

import { LIMITS, LookbookError } from './cloudflare.js'

export const LOOKBOOK_API_PATH = '/lookbook/api'

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

/**
 * Send a JSON response with no-store caching.
 * @param {import('node:http').ServerResponse} res - response.
 * @param {number} status - HTTP status.
 * @param {unknown} body - JSON-serializable body.
 */
export function sendJson(res, status, body) {
  if (res.headersSent) {
    res.end()
    return
  }
  const text = JSON.stringify(body)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(text),
    'cache-control': 'no-store',
  })
  res.end(text)
}

function errorBody(error) {
  const details = error instanceof LookbookError && isObject(error.details) ? error.details : {}
  return {
    ok: false,
    error: {
      code: error instanceof LookbookError ? error.code : 'internal',
      message: error instanceof LookbookError ? error.message : 'Internal error.',
      ...details,
    },
  }
}

function sendError(res, error) {
  const status = error instanceof LookbookError ? error.status : 500
  sendJson(res, status, errorBody(error))
}

/**
 * Read a bounded JSON object from a node request.
 * @param {import('node:http').IncomingMessage} req - request.
 * @param {number} limit - maximum body bytes.
 * @returns {Promise<Record<string, unknown>>} parsed object.
 */
export async function readJsonBody(req, limit) {
  const declared = Number(req.headers['content-length'])
  if (Number.isFinite(declared) && declared > limit) {
    throw new LookbookError(413, 'too-large', `Request body exceeds ${limit} bytes.`)
  }
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    size += bytes.length
    if (size > limit) throw new LookbookError(413, 'too-large', `Request body exceeds ${limit} bytes.`)
    chunks.push(bytes)
  }
  if (size === 0) throw new LookbookError(400, 'invalid-request', 'Request body is empty.')
  let body
  try {
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw new LookbookError(400, 'invalid-request', 'Request body is not valid JSON.')
  }
  if (!isObject(body)) throw new LookbookError(400, 'invalid-request', 'Request body must be a JSON object.')
  return body
}

function requireJson(req) {
  const type = String(req.headers['content-type'] ?? '').toLowerCase()
  if (!type.startsWith('application/json')) {
    throw new LookbookError(415, 'unsupported-media-type', 'Use Content-Type: application/json.')
  }
}

function methodNotAllowed(res, allow) {
  if (!res.headersSent) res.setHeader('allow', allow)
  sendJson(res, 405, { ok: false, error: { code: 'method-not-allowed', message: `Use ${allow}.` } })
}

/**
 * Handle one `/lookbook/api/*` request.
 * @param {object} service - CloudflarePagesService-compatible service.
 * @param {(req: import('node:http').IncomingMessage) => ({peer: object} | {rejection: 401 | 403})} admit - connection admission.
 * @param {import('node:http').IncomingMessage} req - request.
 * @param {import('node:http').ServerResponse} res - response.
 */
export async function handleLookbookRequest(service, admit, req, res) {
  try {
    const admission = admit(req)
    if (admission === undefined || admission === null || 'rejection' in admission) {
      const rejection = admission?.rejection ?? 403
      sendJson(res, rejection, {
        ok: false,
        error: {
          code: 'unauthorized',
          message: rejection === 401 ? 'Sign in to DeepSeek Harness again.' : 'This request is not allowed from this origin.',
        },
      })
      return
    }
    const url = new URL(req.url ?? '/', 'http://lookbook.internal')
    let path = url.pathname.slice(LOOKBOOK_API_PATH.length)
    if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1)
    if (path === '' || path === '/') {
      sendJson(res, 404, { ok: false, error: { code: 'not-found', message: 'Unknown lookbook API path.' } })
      return
    }

    if (path === '/state') {
      if (req.method !== 'GET') return methodNotAllowed(res, 'GET')
      sendJson(res, 200, await service.getState())
      return
    }
    if (path === '/job') {
      if (req.method !== 'GET') return methodNotAllowed(res, 'GET')
      const id = url.searchParams.get('id')
      if (id === null || id.length === 0) {
        throw new LookbookError(400, 'invalid-request', 'The job id query parameter is required.')
      }
      const job = service.getJob(id)
      if (job === null) throw new LookbookError(404, 'job-not-found', 'That deployment job is no longer available.')
      sendJson(res, 200, { ok: true, job })
      return
    }
    if (path === '/configure') {
      if (req.method !== 'POST') return methodNotAllowed(res, 'POST')
      requireJson(req)
      const body = await readJsonBody(req, LIMITS.maxConfigureBodyBytes)
      sendJson(res, 200, await service.configure({ accountId: body.accountId, token: body.token }))
      return
    }
    if (path === '/disconnect') {
      if (req.method !== 'POST') return methodNotAllowed(res, 'POST')
      // Deliberately body-less: the token is already on the host, and accepting
      // a body here would only invite the UI to echo it back.
      req.resume()
      sendJson(res, 200, await service.disconnect())
      return
    }
    if (path === '/deploy') {
      if (req.method !== 'POST') return methodNotAllowed(res, 'POST')
      requireJson(req)
      const body = await readJsonBody(req, LIMITS.maxDeployBodyBytes)
      sendJson(res, 200, await service.deploy({
        projectName: body.projectName,
        files: body.files,
        ...(body.reuse === undefined ? {} : { reuse: body.reuse }),
      }))
      return
    }
    sendJson(res, 404, { ok: false, error: { code: 'not-found', message: 'Unknown lookbook API path.' } })
  } catch (error) {
    sendError(res, error)
  }
}

/**
 * Build the Cordis web-server route.
 * @param {object} service - CloudflarePagesService-compatible service.
 * @param {(req: import('node:http').IncomingMessage) => ({peer: object} | {rejection: 401 | 403})} admit - connection admission.
 * @returns {{kind: 'prefix', path: string, handler: (req: import('node:http').IncomingMessage, res: import('node:http').ServerResponse) => Promise<void>}}
 */
export function createLookbookRoute(service, admit) {
  return {
    kind: 'prefix',
    path: LOOKBOOK_API_PATH,
    handler: (req, res) => handleLookbookRequest(service, admit, req, res),
  }
}
