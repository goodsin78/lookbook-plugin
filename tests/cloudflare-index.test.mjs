import assert from 'node:assert/strict'
import test from 'node:test'

import { apply } from '../index.js'

/**
 * A Cordis-like context whose `inject` mounts the callback when every named
 * service is present, the way the Loader does.
 */
function makeContext(available) {
  const routes = []
  const tools = []
  const effects = []
  const injects = []
  const services = {
    webServer: {
      register(route) {
        routes.push(route)
        return () => {}
      },
    },
    connection: {
      admit() { return { peer: { principal: { kind: 'owner' } } } },
    },
    tools: {
      register(definition) {
        tools.push(definition)
        return () => {}
      },
    },
  }
  const makeLayer = () => {
    const layer = {
      effect(callback, label) {
        const dispose = callback()
        effects.push({ label, dispose })
        return dispose
      },
      inject(names, callback) {
        injects.push(names)
        if (names.every(name => available.includes(name))) callback(makeLayer())
      },
      get(name) {
        return available.includes(name) ? services[name] : undefined
      },
    }
    // Services reach a Cordis context as properties, including a child context.
    for (const name of available) layer[name] = services[name]
    return layer
  }
  const ctx = makeLayer()
  return { ctx, routes, tools, effects, injects }
}

test('apply registers the authenticated route and the shared-service tool', () => {
  const { ctx, routes, tools, effects } = makeContext(['webServer', 'connection', 'tools'])

  apply(ctx)

  assert.equal(routes.length, 1)
  assert.equal(routes[0].kind, 'prefix')
  assert.equal(routes[0].path, '/lookbook/api')
  assert.equal(typeof routes[0].handler, 'function')
  assert.equal(tools.length, 1)
  assert.equal(tools[0].name, 'lookbook_cloudflare')
  assert.equal(tools[0].parameters.properties.token, undefined)
  assert.equal(effects.length, 3)
})

test('apply never blocks activation when the host services are absent', () => {
  const { ctx, routes, tools, effects } = makeContext([])

  // Must not throw: a missing service leaves a capability off, not the plugin.
  apply(ctx)

  assert.equal(routes.length, 0)
  assert.equal(tools.length, 0)
  // The service lifetime effect is still owned, so disposal stays wired.
  assert.equal(effects.length, 1)

  const dispose = effects[0].dispose
  assert.equal(typeof dispose, 'function')
  dispose()
})

test('apply mounts only the capabilities whose services exist', () => {
  const webOnly = makeContext(['webServer', 'connection'])
  apply(webOnly.ctx)
  assert.equal(webOnly.routes.length, 1)
  assert.equal(webOnly.tools.length, 0)

  const toolsOnly = makeContext(['tools'])
  apply(toolsOnly.ctx)
  assert.equal(toolsOnly.routes.length, 0)
  assert.equal(toolsOnly.tools.length, 1)
})

test('apply still works on a context without inject', () => {
  const routes = []
  const effects = []
  const ctx = {
    webServer: { register(route) { routes.push(route); return () => {} } },
    connection: { admit() { return { peer: {} } } },
    effect(callback) { effects.push(callback()); return () => {} },
    get(name) { return this[name] },
  }

  apply(ctx)

  assert.equal(routes.length, 1)
  assert.equal(routes[0].path, '/lookbook/api')

  // And with no services at all it must still apply rather than throw.
  const bare = { effect(callback) { effects.push(callback()); return () => {} }, get() { return undefined } }
  apply(bare)
})
