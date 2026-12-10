/**
 * Host half of the lookbook plugin.
 *
 * The editor and image processing stay in the browser. This half owns the
 * authenticated `/lookbook/api` surface, the Cloudflare credential record, the
 * in-memory deployment job, and the agent tool that reuses the same service.
 */

import { CloudflarePagesService } from './cloudflare-service.js'
import { createLookbookRoute } from './cloudflare-http.js'
import { createLookbookCloudflareTool } from './cloudflare-tool.js'

export const name = 'lookbook-studio'
export const inject = ['webServer', 'connection']

/**
 * Activate the host half.
 * @param {object} ctx - Cordis context with webServer and connection injected.
 */
export function apply(ctx) {
  const service = new CloudflarePagesService({ ctx })

  ctx.effect(
    () => ctx.webServer.register(createLookbookRoute(service, request => ctx.connection.admit(request))),
    'lookbook-studio: /lookbook/api routes',
  )

  ctx.effect(
    () => () => service.dispose(),
    'lookbook-studio: deployment jobs',
  )

  // `tools` is optional: the Web UI keeps working in a composition without an
  // agent tool registry, and the tool appears when that seam is present.
  ctx.inject(['tools'], child => {
    child.effect(
      () => child.tools.register(createLookbookCloudflareTool(service)),
      'lookbook-studio: lookbook_cloudflare tool',
    )
  })
}
