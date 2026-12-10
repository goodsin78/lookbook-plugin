/**
 * Cloudflare Pages Direct Upload transport and input validation.
 *
 * The Pages asset hash is the one Wrangler uses:
 *   BLAKE3( base64(file bytes) + extension-without-dot ).hex().slice(0, 32)
 * (see @cloudflare/deploy-helpers asset-hash and pages/upload.ts). It is not a
 * hash of the raw bytes, and the same value must be used for check-missing,
 * the upload key, upsert-hashes and the deployment manifest.
 */

import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, extname, join } from 'node:path'
import { blake3 } from './vendor/noble-hashes/blake3.js'
import { bytesToHex } from './vendor/noble-hashes/utils.js'

export const CLOUDFLARE_API_BASE = 'https://api.cloudflare.com/client/v4'
export const CREDENTIAL_KEY = 'lookbook-studio/cloudflare'

export const LIMITS = Object.freeze({
  maxFiles: 80,
  maxFileBytes: 16 * 1024 * 1024,
  maxIndexBytes: 4 * 1024 * 1024,
  maxTotalBytes: 40 * 1024 * 1024,
  maxDeployBodyBytes: 56 * 1024 * 1024,
  maxConfigureBodyBytes: 16 * 1024,
  maxUploadBatchBytes: 24 * 1024 * 1024,
  maxUploadBatchFiles: 20,
  deploymentPollMs: 2000,
  deploymentTimeoutMs: 180000,
})

const CONTENT_TYPES = Object.freeze({
  html: 'text/html; charset=utf-8',
  css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  json: 'application/json',
  map: 'application/json',
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  avif: 'image/avif',
  ico: 'image/x-icon',
  woff: 'font/woff',
  woff2: 'font/woff2',
  ttf: 'font/ttf',
  otf: 'font/otf',
  txt: 'text/plain; charset=utf-8',
  xml: 'application/xml',
})

const ACCOUNT_ID_PATTERN = /^[0-9a-f]{32}$/i
const PROJECT_NAME_PATTERN = /^[a-z0-9][a-z0-9-]*$/
const SEGMENT_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/

/** Error carrying an HTTP status, a stable machine code and a safe message. */
export class LookbookError extends Error {
  /**
   * @param {number} status - HTTP status for the browser response.
   * @param {string} code - stable machine code for the UI.
   * @param {string} message - user-facing message; must never contain the token.
   * @param {Record<string, unknown>} [details] - extra safe fields.
   */
  constructor(status, code, message, details) {
    super(message)
    this.name = 'LookbookError'
    this.status = status
    this.code = code
    this.details = details
  }
}

/**
 * Normalize a Cloudflare account id (32 hexadecimal characters).
 * @param {unknown} value - candidate id from the UI.
 * @returns {string} lowercase account id.
 */
export function normalizeAccountId(value) {
  if (typeof value !== 'string') throw new LookbookError(400, 'invalid-account-id', 'Account ID must be a string.')
  const accountId = value.trim().toLowerCase()
  if (!ACCOUNT_ID_PATTERN.test(accountId)) {
    throw new LookbookError(400, 'invalid-account-id', 'Account ID must be the 32-character hexadecimal Cloudflare account ID.')
  }
  return accountId
}

/**
 * Validate a Cloudflare API token without logging or echoing it.
 * @param {unknown} value - candidate token.
 * @returns {string} the token, with outer whitespace removed.
 */
export function normalizeToken(value) {
  if (typeof value !== 'string') throw new LookbookError(400, 'invalid-token', 'API token must be a string.')
  const token = value.trim()
  if (token.length < 20 || token.length > 512 || /[\s\x00-\x1f\x7f]/.test(token)) {
    throw new LookbookError(400, 'invalid-token', 'API token looks invalid. Paste a Cloudflare API token with Account · Cloudflare Pages · Edit permission.')
  }
  return token
}

/**
 * Validate a Pages project name.
 * @param {unknown} value - candidate name from the UI.
 * @returns {string} the normalized project name.
 */
export function normalizeProjectName(value) {
  if (typeof value !== 'string') throw new LookbookError(400, 'invalid-project-name', 'Project name must be a string.')
  const projectName = value.trim()
  if (projectName.length < 1 || projectName.length > 58 || !PROJECT_NAME_PATTERN.test(projectName) || projectName.endsWith('-')) {
    throw new LookbookError(400, 'invalid-project-name', 'Project name must be 1–58 lowercase letters, digits or hyphens, and cannot end with a hyphen.')
  }
  return projectName
}

/**
 * Normalize one deployment path to its manifest-relative form.
 *
 * Only the root `index.html` and files below `assets/` are accepted, so a
 * caller cannot replace unrelated project files through this endpoint.
 * @param {unknown} value - path such as `index.html` or `/assets/cover.webp`.
 * @returns {string} relative path without a leading slash.
 */
export function normalizeFilePath(value) {
  if (typeof value !== 'string') throw new LookbookError(400, 'invalid-path', 'Every file needs a string path.')
  let path = value.trim()
  if (path.startsWith('/')) path = path.slice(1)
  if (path === 'index.html') return path
  if (!path.startsWith('assets/')) {
    throw new LookbookError(400, 'invalid-path', 'Only index.html and files under assets/ can be deployed.')
  }
  const segments = path.slice('assets/'.length).split('/')
  if (segments.length === 0 || segments.length > 3) {
    throw new LookbookError(400, 'invalid-path', 'Asset paths may have at most three segments below assets/.')
  }
  for (const segment of segments) {
    if (segment === '' || segment === '.' || segment === '..' || segment.includes('\\') || !SEGMENT_PATTERN.test(segment)) {
      throw new LookbookError(400, 'invalid-path', 'Asset paths may only contain letters, digits, dots, underscores and hyphens.')
    }
  }
  if (path.toLowerCase().endsWith('.html') || path.toLowerCase().endsWith('.htm')) {
    throw new LookbookError(400, 'invalid-path', 'Only the root index.html may be HTML.')
  }
  return path
}

/**
 * Content type derived from the file extension; the client cannot choose it.
 * @param {string} path - normalized path.
 * @returns {string} content type.
 */
export function contentTypeFor(path) {
  const extension = extname(path).slice(1).toLowerCase()
  const contentType = CONTENT_TYPES[extension]
  if (contentType === undefined) {
    throw new LookbookError(400, 'unsupported-file', `Unsupported asset type ".${extension || '(none)'}"; deploy HTML, images, fonts, CSS, JS or JSON.`)
  }
  return contentType
}

/**
 * Wrangler-compatible Pages asset hash.
 * @param {string} base64 - canonical base64 of the file bytes.
 * @param {string} path - file path whose extension is appended.
 * @returns {string} first 32 hex characters of BLAKE3(base64 + extension).
 */
export function assetHash(base64, path) {
  // Wrangler uses extname(filepath).substring(1) verbatim, not a lowercased
  // extension, so an uppercase suffix must hash differently too.
  const extension = extname(path).slice(1)
  return bytesToHex(blake3(Buffer.from(base64 + extension, 'utf8'))).slice(0, 32)
}

/**
 * Validate the shape of `{path, base64}` entries without decoding them yet.
 * @param {unknown} input - files array from the request.
 * @returns {Array<{path: string, base64: string}>} normalized entries.
 */
export function normalizeFiles(input) {
  if (!Array.isArray(input) || input.length === 0) {
    throw new LookbookError(400, 'invalid-request', 'files must be a non-empty array.')
  }
  if (input.length > LIMITS.maxFiles) {
    throw new LookbookError(400, 'too-large', `A deployment may contain at most ${LIMITS.maxFiles} files.`)
  }
  const seen = new Set()
  const files = []
  for (const entry of input) {
    if (entry === null || typeof entry !== 'object' || Array.isArray(entry)) {
      throw new LookbookError(400, 'invalid-request', 'Every file must be an object with path and base64.')
    }
    const path = normalizeFilePath(entry.path)
    if (seen.has(path)) throw new LookbookError(400, 'invalid-path', `Duplicate file path: ${path}`)
    seen.add(path)
    if (typeof entry.base64 !== 'string' || entry.base64.length === 0) {
      throw new LookbookError(400, 'invalid-request', `File ${path} is missing base64 content.`)
    }
    if (entry.base64.length > Math.ceil(LIMITS.maxFileBytes * 4 / 3) + 8) {
      throw new LookbookError(400, 'too-large', `File ${path} is larger than ${LIMITS.maxFileBytes} bytes.`)
    }
    contentTypeFor(path)
    files.push({ path, base64: entry.base64 })
  }
  if (!seen.has('index.html')) {
    throw new LookbookError(400, 'invalid-request', 'A deployment must include index.html.')
  }
  return files
}

/**
 * Decode canonical base64 and bound its size.
 * @param {string} base64 - canonical base64 text.
 * @param {string} path - path used in error messages.
 * @returns {Buffer} decoded bytes.
 */
export function decodeBase64(base64, path) {
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(base64) || base64.length % 4 !== 0) {
    throw new LookbookError(400, 'invalid-request', `File ${path} is not canonical base64.`)
  }
  const bytes = Buffer.from(base64, 'base64')
  if (bytes.length === 0 || bytes.toString('base64') !== base64) {
    throw new LookbookError(400, 'invalid-request', `File ${path} is not canonical base64.`)
  }
  return bytes
}

/**
 * Validate, hash and stage every file in a private temp directory.
 *
 * Writing each entry with `wx` inside a fresh mkdtemp directory means a path
 * that escapes validation still cannot overwrite an existing file outside it.
 * @param {unknown} input - files array from the request.
 * @param {{tmpRoot?: string}} [options] - temp root, overridable in tests.
 * @returns {Promise<{dir: string, files: Array<{path: string, base64: string, hash: string, contentType: string, size: number, tempPath: string}>, cleanup: () => Promise<void>}>}
 */
export async function materializeFiles(input, options = {}) {
  const files = normalizeFiles(input)
  const dir = await mkdtemp(join(options.tmpRoot ?? tmpdir(), 'dsh-lookbook-'))
  const staged = []
  let total = 0
  try {
    for (const file of files) {
      const bytes = decodeBase64(file.base64, file.path)
      if (bytes.length > LIMITS.maxFileBytes || (file.path === 'index.html' && bytes.length > LIMITS.maxIndexBytes)) {
        throw new LookbookError(400, 'too-large', `File ${file.path} is too large.`)
      }
      total += bytes.length
      if (total > LIMITS.maxTotalBytes) {
        throw new LookbookError(413, 'too-large', `A deployment may contain at most ${LIMITS.maxTotalBytes} bytes.`)
      }
      const tempPath = join(dir, ...file.path.split('/'))
      await mkdir(dirname(tempPath), { recursive: true, mode: 0o700 })
      await writeFile(tempPath, bytes, { flag: 'wx', mode: 0o600 })
      staged.push({
        path: file.path,
        base64: file.base64,
        hash: assetHash(file.base64, file.path),
        contentType: contentTypeFor(file.path),
        size: bytes.length,
        tempPath,
      })
    }
    return {
      dir,
      files: staged,
      cleanup: () => rm(dir, { recursive: true, force: true }),
    }
  } catch (error) {
    await rm(dir, { recursive: true, force: true }).catch(() => {})
    throw error
  }
}

/**
 * Build the deployment manifest Wrangler sends: slash-prefixed path → hash.
 * @param {ReadonlyArray<{path: string, hash: string}>} files - staged files.
 * @returns {Record<string, string>} manifest object.
 */
export function buildManifest(files) {
  return Object.fromEntries(files.map(file => [`/${file.path}`, file.hash]))
}

/**
 * Split uploads into JWT batches bounded by file count and encoded size.
 * @param {ReadonlyArray<{hash: string, base64: string, contentType: string}>} files - staged files.
 * @returns {Array<Array<{key: string, value: string, metadata: {contentType: string}, base64: true}>>} batches.
 */
export function uploadBatches(files) {
  const batches = []
  let current = []
  let currentBytes = 0
  for (const file of files) {
    if (current.length > 0 && (current.length >= LIMITS.maxUploadBatchFiles || currentBytes + file.base64.length > LIMITS.maxUploadBatchBytes)) {
      batches.push(current)
      current = []
      currentBytes = 0
    }
    current.push({ key: file.hash, value: file.base64, metadata: { contentType: file.contentType }, base64: true })
    currentBytes += file.base64.length
  }
  if (current.length > 0) batches.push(current)
  return batches
}

/**
 * Redact a secret from a message; used before errors reach a job or a response.
 * @param {unknown} value - candidate message.
 * @param {ReadonlyArray<string | undefined>} secrets - values to redact.
 * @returns {string} safe text.
 */
export function redact(value, secrets = []) {
  let text = typeof value === 'string' ? value : 'Unknown error'
  for (const secret of secrets) {
    if (typeof secret === 'string' && secret.length >= 8) text = text.split(secret).join('[redacted]')
  }
  return text.length > 600 ? `${text.slice(0, 600)}…` : text
}

function cloudflareFailure(status, data, token) {
  const first = Array.isArray(data?.errors) ? data.errors[0] : undefined
  const apiCode = first?.code
  const apiMessage = typeof first?.message === 'string' ? first.message : undefined
  if (status === 401 || status === 403) {
    return new LookbookError(
      400,
      'cloudflare-unauthorized',
      'Cloudflare rejected the API token. Create a token with Account · Cloudflare Pages · Edit permission, then connect again.',
      { cloudflareStatus: status, cloudflareCode: apiCode },
    )
  }
  if (status === 409 || /already exists/i.test(apiMessage ?? '')) {
    return new LookbookError(409, 'project-exists', apiMessage === undefined ? 'A Pages project with that name already exists.' : redact(apiMessage, [token]), { cloudflareStatus: status, cloudflareCode: apiCode })
  }
  const detail = apiMessage === undefined ? '' : `: ${redact(apiMessage, [token])}`
  return new LookbookError(
    502,
    'cloudflare-error',
    `Cloudflare API error ${status}${apiCode === undefined ? '' : ` (code ${String(apiCode)})`}${detail}`,
    { cloudflareStatus: status, cloudflareCode: apiCode },
  )
}

/** Minimal Cloudflare Pages REST client; every call carries the account token. */
export class CloudflarePagesApi {
  /**
   * @param {{fetchImpl?: typeof fetch, baseUrl?: string, userAgent?: string, requestTimeoutMs?: number}} [options]
   */
  constructor(options = {}) {
    this.fetchImpl = options.fetchImpl ?? globalThis.fetch
    this.baseUrl = (options.baseUrl ?? CLOUDFLARE_API_BASE).replace(/\/+$/, '')
    this.userAgent = options.userAgent ?? 'dsh-lookbook-studio/1.0.0'
    this.requestTimeoutMs = options.requestTimeoutMs ?? 60000
  }

  async request(method, path, options = {}) {
    const { token, body, query, signal, allow404 = false, timeoutMs } = options
    const url = new URL(`${this.baseUrl}${path}`)
    for (const [key, value] of Object.entries(query ?? {})) url.searchParams.set(key, String(value))
    const headers = { accept: 'application/json', 'user-agent': this.userAgent }
    if (token !== undefined) headers.authorization = `Bearer ${token}`
    let payload
    if (body instanceof FormData) payload = body
    else if (body !== undefined) {
      headers['content-type'] = 'application/json'
      payload = JSON.stringify(body)
    }
    const timeout = AbortSignal.timeout(timeoutMs ?? this.requestTimeoutMs)
    const combined = signal === undefined ? timeout : AbortSignal.any([signal, timeout])
    let response
    try {
      response = await this.fetchImpl(url, { method, headers, body: payload, signal: combined })
    } catch (error) {
      if (signal?.aborted === true) throw new LookbookError(499, 'aborted', 'The operation was canceled.')
      if (error?.name === 'TimeoutError') throw new LookbookError(504, 'cloudflare-timeout', 'Cloudflare did not answer in time. Try again.')
      throw new LookbookError(502, 'cloudflare-unreachable', `Could not reach Cloudflare: ${redact(error?.message, [token])}`)
    }
    let data
    try {
      data = await response.json()
    } catch {
      if (allow404 && response.status === 404) return null
      throw new LookbookError(502, 'cloudflare-error', `Cloudflare returned HTTP ${response.status} without a JSON body.`)
    }
    if (allow404 && response.status === 404) return null
    if (!response.ok || data?.success === false) {
      throw cloudflareFailure(response.status, data, token)
    }
    return data?.result
  }

  /** Verify the token can read Pages for this account. */
  async verifyToken(accountId, token, signal) {
    await this.request('GET', `/accounts/${encodeURIComponent(accountId)}/pages/projects`, { token, query: { per_page: 1 }, signal })
    return true
  }

  /** Read one project, or null when it does not exist. */
  async getProject(accountId, token, projectName, signal) {
    return this.request('GET', `/accounts/${encodeURIComponent(accountId)}/pages/projects/${encodeURIComponent(projectName)}`, { token, signal, allow404: true })
  }

  /** Create a Direct Upload project. A duplicate keeps its 409/project-exists identity. */
  async createProject(accountId, token, projectName, productionBranch, signal) {
    return this.request('POST', `/accounts/${encodeURIComponent(accountId)}/pages/projects`, {
      token,
      signal,
      body: { name: projectName, production_branch: productionBranch },
    })
  }

  /** Exchange the account token for a short-lived assets JWT. */
  async getUploadToken(accountId, token, projectName, signal) {
    const result = await this.request('GET', `/accounts/${encodeURIComponent(accountId)}/pages/projects/${encodeURIComponent(projectName)}/upload-token`, { token, signal })
    if (typeof result?.jwt !== 'string' || result.jwt.length < 20) {
      throw new LookbookError(502, 'cloudflare-error', 'Cloudflare did not return an upload token.')
    }
    return result.jwt
  }

  /** Ask which hashes the account already has. */
  async checkMissing(jwt, hashes, signal) {
    const result = await this.request('POST', '/pages/assets/check-missing', { token: jwt, signal, body: { hashes } })
    if (!Array.isArray(result) || result.some(hash => typeof hash !== 'string')) {
      throw new LookbookError(502, 'cloudflare-error', 'Cloudflare returned an invalid check-missing response.')
    }
    return result
  }

  /** Upload one batch of assets under the upload JWT. */
  async uploadAssets(jwt, payload, signal) {
    await this.request('POST', '/pages/assets/upload', { token: jwt, signal, body: payload, timeoutMs: 120000 })
  }

  /** Keep the uploaded hashes alive for future deployments. */
  async upsertHashes(jwt, hashes, signal) {
    await this.request('POST', '/pages/assets/upsert-hashes', { token: jwt, signal, body: { hashes } })
  }

  /** Create a deployment whose manifest refers to the uploaded hashes. */
  async createDeployment(accountId, token, projectName, { manifest, branch }, signal) {
    const form = new FormData()
    form.append('manifest', JSON.stringify(manifest))
    form.append('branch', branch)
    return this.request('POST', `/accounts/${encodeURIComponent(accountId)}/pages/projects/${encodeURIComponent(projectName)}/deployments`, {
      token,
      signal,
      body: form,
      timeoutMs: 120000,
    })
  }

  /** Read one deployment's stage and URL. */
  async getDeployment(accountId, token, projectName, deploymentId, signal) {
    return this.request('GET', `/accounts/${encodeURIComponent(accountId)}/pages/projects/${encodeURIComponent(projectName)}/deployments/${encodeURIComponent(deploymentId)}`, { token, signal })
  }
}
