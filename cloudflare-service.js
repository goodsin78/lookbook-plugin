/**
 * Credential-backed Cloudflare Pages service.
 *
 * The token lives only in the credential seam record (`lookbook-studio/
 * cloudflare`); every public shape in this module deliberately omits it.
 * Jobs are in-memory: a host restart starts with no job history, while the
 * account/project binding survives in the credential record.
 */

import { randomUUID } from 'node:crypto'
import {
  CREDENTIAL_KEY,
  LIMITS,
  LookbookError,
  CloudflarePagesApi,
  buildManifest,
  materializeFiles,
  normalizeAccountId,
  normalizeFiles,
  normalizeProjectName,
  normalizeToken,
  redact,
  uploadBatches,
} from './cloudflare.js'

const ACTIVE_STATUSES = new Set(['queued', 'running'])

/**
 * Sleep that settles early (and rejects) when the job signal aborts.
 * @param {number} ms - delay.
 * @param {AbortSignal | undefined} signal - job cancellation.
 * @returns {Promise<void>}
 */
function defaultSleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted === true) {
      reject(new LookbookError(499, 'aborted', 'The operation was canceled.'))
      return
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    const onAbort = () => {
      clearTimeout(timer)
      reject(new LookbookError(499, 'aborted', 'The operation was canceled.'))
    }
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function nowIso(now) {
  return now().toISOString()
}

/** In-memory credential-backed deployment service. */
export class CloudflarePagesService {
  /**
   * @param {{
   *   ctx?: object,
   *   credentials?: object,
   *   api?: CloudflarePagesApi,
   *   now?: () => Date,
   *   sleep?: (ms: number, signal?: AbortSignal) => Promise<void>,
   *   pollIntervalMs?: number,
   *   deploymentTimeoutMs?: number,
   *   maxJobs?: number,
   *   tmpRoot?: string,
   *   randomId?: () => string,
   * }} [options]
   */
  constructor(options = {}) {
    this.ctx = options.ctx
    this.explicitCredentials = options.credentials
    this.api = options.api ?? new CloudflarePagesApi()
    this.now = options.now ?? (() => new Date())
    this.sleep = options.sleep ?? defaultSleep
    this.pollIntervalMs = options.pollIntervalMs ?? LIMITS.deploymentPollMs
    this.deploymentTimeoutMs = options.deploymentTimeoutMs ?? LIMITS.deploymentTimeoutMs
    this.maxJobs = options.maxJobs ?? 10
    this.tmpRoot = options.tmpRoot
    this.randomId = options.randomId ?? randomUUID
    /** @type {Map<string, object>} */
    this.jobs = new Map()
    /** @type {object | undefined} */
    this.active = undefined
    this.lastJobId = undefined
    this.disposed = false
    this.abort = new AbortController()
  }

  /** Release the service and abort in-flight network work. */
  dispose() {
    this.disposed = true
    this.abort.abort()
  }

  /** Credential service from the owning Context, or the test double. */
  #credentials() {
    if (this.explicitCredentials !== undefined) return this.explicitCredentials
    return this.ctx?.get?.('credentials')
  }

  /**
   * Read the stored grant without exposing it.
   * @returns {Promise<{accountId: string, token: string, projectName?: string, projectId?: string, productionBranch?: string} | null>}
   */
  async #readRecord() {
    const credentials = this.#credentials()
    if (credentials === undefined || credentials === null || typeof credentials.readRecord !== 'function') return null
    let record
    try {
      record = await credentials.readRecord(CREDENTIAL_KEY)
    } catch {
      return null
    }
    if (record?.kind !== 'grant' || !isObject(record.payload)) return null
    const payload = record.payload
    if (typeof payload.accountId !== 'string' || typeof payload.token !== 'string') return null
    if (!/^[0-9a-f]{32}$/i.test(payload.accountId) || payload.token.length < 20) return null
    return {
      accountId: payload.accountId.toLowerCase(),
      token: payload.token,
      ...(typeof payload.projectName === 'string' ? { projectName: payload.projectName } : {}),
      ...(typeof payload.projectId === 'string' ? { projectId: payload.projectId } : {}),
      ...(typeof payload.productionBranch === 'string' ? { productionBranch: payload.productionBranch } : {}),
    }
  }

  async #saveRecord(payload) {
    const credentials = this.#credentials()
    if (credentials === undefined || credentials === null || typeof credentials.modifyRecord !== 'function') {
      throw new LookbookError(503, 'credentials-unavailable', 'Credential storage is not available in this installation.')
    }
    await credentials.modifyRecord(CREDENTIAL_KEY, async () => ({ kind: 'grant', payload }))
  }

  async #requireRecord() {
    const record = await this.#readRecord()
    if (record === null) {
      throw new LookbookError(400, 'not-connected', 'Connect a Cloudflare account before deploying.')
    }
    return record
  }

  /**
   * Public state: never includes the token.
   * @returns {Promise<{ok: true, connected: boolean, accountId: string | null, projectName: string | null, job: object | null}>}
   */
  async getState() {
    const record = await this.#readRecord()
    const job = this.active ?? (this.lastJobId === undefined ? undefined : this.jobs.get(this.lastJobId))
    return {
      ok: true,
      connected: record !== null,
      accountId: record?.accountId ?? null,
      projectName: record?.projectName ?? null,
      job: job === undefined ? null : this.#publicJob(job),
    }
  }

  /**
   * Verify and persist an account token. The token is never returned.
   * @param {{accountId: unknown, token: unknown, signal?: AbortSignal}} input
   */
  async configure(input) {
    if (!isObject(input)) throw new LookbookError(400, 'invalid-request', 'Expected an object with accountId and token.')
    const accountId = normalizeAccountId(input.accountId)
    const token = normalizeToken(input.token)
    try {
      await this.api.verifyToken(accountId, token, input.signal ?? this.abort.signal)
    } catch (error) {
      // A syntactically valid account/token pair that Cloudflare refuses is a
      // credentials problem, not an upstream outage; the UI has a dedicated code.
      if (error instanceof LookbookError && error.code === 'cloudflare-error') {
        throw new LookbookError(400, 'invalid-credentials', 'Cloudflare rejected this account ID or token. Check both and try again.', error.details)
      }
      throw error
    }
    const previous = await this.#readRecord()
    const sameAccount = previous?.accountId === accountId
    const payload = {
      accountId,
      token,
      ...(sameAccount && previous?.projectName !== undefined ? { projectName: previous.projectName } : {}),
      ...(sameAccount && previous?.projectId !== undefined ? { projectId: previous.projectId } : {}),
      ...(sameAccount && previous?.productionBranch !== undefined ? { productionBranch: previous.productionBranch } : {}),
      updatedAt: nowIso(this.now),
    }
    await this.#saveRecord(payload)
    return { ok: true, connected: true, accountId, projectName: sameAccount ? previous?.projectName ?? null : null }
  }

  /** Remove the stored grant and binding. Idempotent. */
  async disconnect() {
    const credentials = this.#credentials()
    if (credentials === undefined || credentials === null || typeof credentials.deleteRecord !== 'function') {
      throw new LookbookError(503, 'credentials-unavailable', 'Credential storage is not available in this installation.')
    }
    await credentials.deleteRecord(CREDENTIAL_KEY)
    return { ok: true, connected: false }
  }

  /**
   * Start a deployment. Resolves with the queued/running job; the pipeline
   * continues in the background and is observable through {@link getJob}.
   * @param {{projectName: unknown, files: unknown, reuse?: unknown, signal?: AbortSignal}} input
   */
  async deploy(input) {
    if (!isObject(input)) throw new LookbookError(400, 'invalid-request', 'Expected an object with projectName and files.')
    if (this.disposed) throw new LookbookError(503, 'unavailable', 'The lookbook host is shutting down.')
    if (this.active !== undefined && ACTIVE_STATUSES.has(this.active.status)) {
      throw new LookbookError(409, 'deploy-in-progress', 'A deployment is already running. Wait for it to finish first.', { jobId: this.active.id })
    }
    if (input.reuse !== undefined && typeof input.reuse !== 'boolean') {
      throw new LookbookError(400, 'invalid-request', 'reuse must be a boolean when provided.')
    }
    const projectName = normalizeProjectName(input.projectName)
    const files = normalizeFiles(input.files)
    const credentials = await this.#requireRecord()
    const existing = await this.api.getProject(credentials.accountId, credentials.token, projectName, input.signal ?? this.abort.signal)
    const bound = credentials.projectName === projectName
    if (existing !== null && !bound && input.reuse !== true) {
      throw new LookbookError(
        409,
        'project-exists',
        `The Pages project "${projectName}" already exists. Enable reuse to deploy into it, or choose another project name.`,
        { projectName },
      )
    }
    const job = this.#createJob(projectName, credentials.accountId, existing !== null || input.reuse === true)
    void this.#run(job, {
      projectName,
      files,
      reuse: input.reuse === true,
      existing,
      credentials,
      bound,
      signal: this.abort.signal,
    })
    return { ok: true, job: this.#publicJob(job) }
  }

  /**
   * Read one job for polling.
   * @param {unknown} id - job id.
   * @returns {object|null} public job or null.
   */
  getJob(id) {
    if (typeof id !== 'string') return null
    const job = this.jobs.get(id)
    return job === undefined ? null : this.#publicJob(job)
  }

  /**
   * Wait for a job to finish, observing caller cancellation.
   * @param {string} id - job id.
   * @param {AbortSignal} [signal] - caller cancellation.
   * @param {number} [timeoutMs] - extra wait bound; the job's own deployment timeout is separate.
   * @returns {Promise<object|null>} public job, or null when unknown.
   */
  async waitForJob(id, signal, timeoutMs = this.deploymentTimeoutMs + 30000) {
    const started = Date.now()
    for (;;) {
      const job = this.jobs.get(id)
      if (job === undefined) return null
      if (!ACTIVE_STATUSES.has(job.status)) return this.#publicJob(job)
      if (signal?.aborted === true) throw new LookbookError(499, 'aborted', 'The operation was canceled.')
      if (Date.now() - started > timeoutMs) {
        throw new LookbookError(504, 'job-timeout', 'The deployment is still running; check its status again shortly.')
      }
      await this.sleep(250, signal)
    }
  }

  #createJob(projectName, accountId, reused) {
    const timestamp = nowIso(this.now)
    const job = {
      id: this.randomId(),
      status: 'queued',
      stage: 'queued',
      progress: 0,
      message: 'Queued',
      projectName,
      accountId,
      url: null,
      deploymentUrl: null,
      error: null,
      errorCode: null,
      reused,
      createdAt: timestamp,
      updatedAt: timestamp,
    }
    this.jobs.set(job.id, job)
    this.active = job
    this.lastJobId = job.id
    this.#pruneJobs()
    return job
  }

  #pruneJobs() {
    while (this.jobs.size > this.maxJobs) {
      const oldest = this.jobs.keys().next().value
      if (oldest === undefined) return
      const candidate = this.jobs.get(oldest)
      if (candidate !== undefined && ACTIVE_STATUSES.has(candidate.status)) break
      this.jobs.delete(oldest)
    }
  }

  #publicJob(job) {
    return {
      id: job.id,
      status: job.status,
      stage: job.stage,
      progress: job.progress,
      message: job.message,
      projectName: job.projectName,
      accountId: job.accountId,
      url: job.url,
      deploymentUrl: job.deploymentUrl,
      error: job.error,
      errorCode: job.errorCode,
      reused: job.reused,
      createdAt: job.createdAt,
      updatedAt: job.updatedAt,
    }
  }

  #update(job, patch) {
    if (this.jobs.get(job.id) !== job) return
    Object.assign(job, patch, { updatedAt: nowIso(this.now) })
  }

  #finish(job, patch) {
    this.#update(job, { ...patch, status: patch.status ?? job.status })
    if (this.active === job) this.active = undefined
    this.lastJobId = job.id
  }

  #fail(job, error, secrets) {
    const code = error instanceof LookbookError ? error.code : 'internal'
    const message = redact(error instanceof Error ? error.message : String(error), secrets)
    this.#finish(job, {
      status: 'failed',
      stage: 'failed',
      progress: Math.min(job.progress, 99),
      message: 'Deployment failed',
      error: message,
      errorCode: code,
      ...(error instanceof LookbookError && error.details?.deploymentUrl ? { deploymentUrl: error.details.deploymentUrl } : {}),
    })
  }

  async #bindProject(credentials, project) {
    const credentialsService = this.#credentials()
    if (credentialsService === undefined || credentialsService === null || typeof credentialsService.modifyRecord !== 'function') return
    try {
      await credentialsService.modifyRecord(CREDENTIAL_KEY, async current => {
        // A disconnect or token rotation during the deployment wins over this binding write.
        if (current?.kind !== 'grant' || !isObject(current.payload)) return current
        if (current.payload.accountId !== credentials.accountId || current.payload.token !== credentials.token) return current
        return {
          kind: 'grant',
          payload: {
            ...current.payload,
            projectName: project.name,
            projectId: project.id,
            productionBranch: project.production_branch ?? 'main',
            updatedAt: nowIso(this.now),
          },
        }
      })
    } catch {
      // The deployment is already valid; failing it because the optional binding
      // could not be written would be worse than showing an unbound state.
    }
  }

  async #run(job, context) {
    const secrets = [context.credentials.token]
    let staged = undefined
    try {
      this.#update(job, { status: 'running', stage: 'validating', progress: 3, message: 'Validating files' })
      this.#update(job, { stage: 'hashing', progress: 10, message: 'Hashing files' })
      staged = await materializeFiles(context.files, { tmpRoot: this.tmpRoot })
      if (this.disposed) throw new LookbookError(499, 'aborted', 'The operation was canceled.')
      // materializeFiles hashes while staging; keep the stage visible even for
      // an empty upload list.
      await this.sleep(0, context.signal)

      let project = context.existing
      if (project === null) {
        this.#update(job, { stage: 'creating', progress: 15, message: 'Creating Pages project' })
        try {
          project = await this.api.createProject(
            context.credentials.accountId,
            context.credentials.token,
            context.projectName,
            'main',
            context.signal,
          )
        } catch (error) {
          // A concurrent create can win the race; only an explicit reuse may adopt it.
          if (error instanceof LookbookError && error.code === 'project-exists' && context.reuse) {
            project = await this.api.getProject(context.credentials.accountId, context.credentials.token, context.projectName, context.signal)
          }
          if (project === null) throw error
        }
      }
      if (project === null) {
        throw new LookbookError(502, 'cloudflare-error', 'Cloudflare did not return the Pages project.')
      }
      await this.#bindProject(context.credentials, project)
      const productionBranch = typeof project.production_branch === 'string' && project.production_branch.length > 0
        ? project.production_branch
        : 'main'
      const productionUrl = typeof project.subdomain === 'string' && project.subdomain.length > 0
        ? `https://${project.subdomain}`
        : `https://${context.projectName}.pages.dev`
      this.#update(job, { progress: 20, message: 'Preparing asset upload' })

      const jwt = await this.api.getUploadToken(context.credentials.accountId, context.credentials.token, context.projectName, context.signal)
      let missing
      try {
        missing = await this.api.checkMissing(jwt, staged.files.map(file => file.hash), context.signal)
      } catch (error) {
        if (error instanceof LookbookError && error.code === 'cloudflare-unauthorized') throw error
        // check-missing is an optimization; uploading everything is still correct.
        missing = staged.files.map(file => file.hash)
      }
      const missingSet = new Set(missing)
      const uploadFiles = staged.files.filter(file => missingSet.has(file.hash))
      if (uploadFiles.length > 0) {
        const batches = uploadBatches(uploadFiles)
        for (let index = 0; index < batches.length; index += 1) {
          if (this.disposed) throw new LookbookError(499, 'aborted', 'The operation was canceled.')
          await this.api.uploadAssets(jwt, batches[index], context.signal)
          const progress = Math.round(20 + 40 * ((index + 1) / batches.length))
          this.#update(job, {
            stage: 'uploading',
            progress,
            message: `Uploading assets (${index + 1}/${batches.length})`,
          })
        }
      }
      this.#update(job, { stage: 'uploading', progress: 62, message: 'Registering asset hashes' })
      try {
        await this.api.upsertHashes(jwt, staged.files.map(file => file.hash), context.signal)
      } catch (error) {
        if (error instanceof LookbookError && error.code === 'cloudflare-unauthorized') throw error
        // Wrangler treats this as a cache-warming warning, not a failed deploy.
      }

      this.#update(job, { stage: 'creating', progress: 68, message: 'Creating deployment' })
      const manifest = buildManifest(staged.files)
      const deployment = await this.api.createDeployment(
        context.credentials.accountId,
        context.credentials.token,
        context.projectName,
        { manifest, branch: productionBranch },
        context.signal,
      )
      if (typeof deployment?.id !== 'string') {
        throw new LookbookError(502, 'cloudflare-error', 'Cloudflare did not return a deployment id.')
      }
      const deploymentUrl = typeof deployment.url === 'string' ? deployment.url : null
      this.#update(job, {
        stage: 'deploying',
        progress: 80,
        message: 'Waiting for Cloudflare to deploy',
        deploymentUrl,
      })
      const deadline = Date.now() + this.deploymentTimeoutMs
      for (;;) {
        if (this.disposed) throw new LookbookError(499, 'aborted', 'The operation was canceled.')
        const current = await this.api.getDeployment(
          context.credentials.accountId,
          context.credentials.token,
          context.projectName,
          deployment.id,
          context.signal,
        )
        const latest = current?.latest_stage
        const status = typeof latest?.status === 'string' ? latest.status : 'active'
        if (status === 'success') {
          const finalUrl = typeof current?.url === 'string' ? current.url : deploymentUrl
          this.#finish(job, {
            status: 'success',
            stage: 'done',
            progress: 100,
            message: 'Deployed',
            url: productionUrl,
            deploymentUrl: finalUrl ?? productionUrl,
            error: null,
            errorCode: null,
          })
          return
        }
        if (status === 'failure' || status === 'canceled' || status === 'skipped') {
          throw new LookbookError(
            502,
            'deployment-failed',
            `Cloudflare deployment ${status}${typeof latest?.name === 'string' ? ` at stage ${latest.name}` : ''}.`,
            { deploymentUrl: deploymentUrl ?? undefined },
          )
        }
        if (Date.now() > deadline) {
          throw new LookbookError(
            504,
            'deployment-timeout',
            'Cloudflare is still deploying. Open the deployment URL to check it, or deploy again later.',
            { deploymentUrl: deploymentUrl ?? undefined },
          )
        }
        const elapsed = Date.now() - (deadline - this.deploymentTimeoutMs)
        const progress = Math.min(99, 80 + Math.floor(19 * Math.min(1, elapsed / this.deploymentTimeoutMs)))
        this.#update(job, { progress, message: 'Waiting for Cloudflare to deploy' })
        await this.sleep(this.pollIntervalMs, context.signal)
      }
    } catch (error) {
      this.#fail(job, error, secrets)
    } finally {
      if (staged !== undefined) await staged.cleanup().catch(() => {})
    }
  }
}
