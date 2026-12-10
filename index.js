/**
 * Host half of the lookbook plugin.
 *
 * The editor and image processing stay in the browser. This half owns the
 * authenticated `/lookbook/api` surface, the Cloudflare credential record, the
 * in-memory deployment job, and the agent tool that reuses the same service.
 *
 * Nothing here is a hard requirement. A composition without `webServer`,
 * `connection` or `tools` still loads the plugin (the editor works on its own),
 * and only the missing capability stays off. Declaring these as top-level
 * `inject` requirements instead would leave the whole plugin waiting for a
 * service that may never appear, which shows up as a plugin that installs but
 * cannot be enabled.
 */

import { CloudflarePagesService } from './cloudflare-service.js'
import { createLookbookRoute } from './cloudflare-http.js'
import { createLookbookCloudflareTool } from './cloudflare-tool.js'

export const name = 'lookbook-studio'

/**
 * Run `callback` with a context that has every named service.
 *
 * `ctx.inject` is the Cordis mechanism; a context that lacks it (or already
 * has the services present) is handled directly. Resolving services lazily
 * this way keeps `apply` from ever waiting on a service that never appears,
 * which is what turns into an installed plugin that cannot be enabled.
 *
 * @param {object} ctx - Cordis context.
 * @param {string[]} names - required service names.
 * @param {(scope: object) => void} callback - runs once they are available.
 */
function withServices(ctx, names, callback) {
  if (typeof ctx.inject === 'function') {
    ctx.inject(names, callback)
    return
  }
  const missing = names.filter(service => typeof ctx[service] === 'undefined'
    && (typeof ctx.get !== 'function' || typeof ctx.get(service) === 'undefined'))
  if (missing.length === 0) callback(ctx)
}

/**
 * Activate the host half.
 * @param {object} ctx - Cordis context.
 */
export function apply(ctx) {
  const service = new CloudflarePagesService({ ctx })

  // Local publishing needs both the HTTP surface and the connection admission
  // check; without them the editor simply has no publish backend.
  withServices(ctx, ['webServer', 'connection'], host => {
    host.effect(
      () => host.webServer.register(
        createLookbookRoute(service, request => host.connection.admit(request)),
      ),
      'lookbook-studio: /lookbook/api routes',
    )
  })

  ctx.effect(
    () => () => service.dispose(),
    'lookbook-studio: deployment jobs',
  )

  // The agent tool is optional: a composition without a tool registry keeps
  // the Web UI working.
  withServices(ctx, ['tools'], tools => {
    tools.effect(
      () => tools.tools.register(createLookbookCloudflareTool(service)),
      'lookbook-studio: lookbook_cloudflare tool',
    )
  })
}
