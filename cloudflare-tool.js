/**
 * Agent-facing companion to the lookbook Cloudflare UI.
 *
 * The tool can inspect status and start a deployment that uses the account
 * already stored by `/lookbook/api/configure`. It deliberately has no token
 * parameter, no configure/disconnect action, and returns only the same public
 * job/state shapes the browser sees.
 */

import { LookbookError } from './cloudflare.js'

const PARAMETERS = {
  type: 'object',
  properties: {
    action: {
      type: 'string',
      enum: ['status', 'deploy', 'job'],
      description: 'status reads the connected account and latest job; deploy starts a Pages deployment; job reads one job by id.',
    },
    projectName: {
      type: 'string',
      description: 'Pages project name for deploy. Lowercase letters, digits and hyphens.',
    },
    files: {
      type: 'array',
      description: 'Deploy only: index.html plus assets, each with a path and canonical base64 content.',
      items: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'index.html or assets/<name>; no leading slash required.' },
          base64: { type: 'string', description: 'Canonical base64 of the file bytes.' },
        },
        required: ['path', 'base64'],
        additionalProperties: false,
      },
    },
    reuse: {
      type: 'boolean',
      description: 'Deploy only: explicitly allow deploying into an existing Pages project that is not the saved binding.',
    },
    jobId: {
      type: 'string',
      description: 'Job id for action=job.',
    },
  },
  required: ['action'],
  additionalProperties: false,
}

function safeFailure(error) {
  if (error instanceof LookbookError) {
    return { ok: false, error: { code: error.code, message: error.message, ...(error.details ?? {}) } }
  }
  return { ok: false, error: { code: 'internal', message: 'Internal error.' } }
}

/**
 * Build a ToolDefinition-compatible object without importing dsh-tools, so a
 * linked plugin directory does not need a second host-package dependency.
 * @param {object} service - CloudflarePagesService-compatible service.
 */
export function createLookbookCloudflareTool(service) {
  return {
    name: 'lookbook_cloudflare',
    description: 'Inspect the lookbook Cloudflare connection or deploy a lookbook to Cloudflare Pages using the account saved in the lookbook panel. Never accepts or returns an API token.',
    parameters: PARAMETERS,
    timeoutMs: 300000,
    output: {
      schema: { type: 'object', additionalProperties: true },
      render(_args, value) {
        return [{ type: 'text', text: JSON.stringify(value, null, 2) }]
      },
    },
    async execute(args, exec) {
      try {
        if (args.action === 'status') return await service.getState()
        if (args.action === 'job') {
          if (typeof args.jobId !== 'string' || args.jobId.length === 0) {
            return { ok: false, error: { code: 'invalid-request', message: 'jobId is required for action=job.' } }
          }
          const job = service.getJob(args.jobId)
          return job === null
            ? { ok: false, error: { code: 'job-not-found', message: 'That deployment job is no longer available.' } }
            : { ok: true, job }
        }
        if (args.action === 'deploy') {
          const started = await service.deploy({
            projectName: args.projectName,
            files: args.files,
            ...(args.reuse === undefined ? {} : { reuse: args.reuse }),
          })
          const job = await service.waitForJob(started.job.id, exec?.signal)
          if (job === null) return { ok: false, error: { code: 'job-not-found', message: 'That deployment job is no longer available.' } }
          return { ok: true, job }
        }
        return { ok: false, error: { code: 'invalid-request', message: 'action must be status, deploy or job.' } }
      } catch (error) {
        // A canceled tool call must stay canceled instead of turning into a
        // successful "error object" result.
        if (exec?.signal?.aborted === true || (error instanceof LookbookError && error.code === 'aborted')) throw error
        return safeFailure(error)
      }
    },
  }
}
