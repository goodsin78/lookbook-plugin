import assert from 'node:assert/strict'
import test from 'node:test'

import { apply } from '../index.js'

test('apply registers the authenticated route and the shared-service tool', () => {
  const routes = []
  const tools = []
  const effects = []
  const ctx = {
    webServer: {
      register(route) {
        routes.push(route)
        return () => {}
      },
    },
    connection: {
      admit() { return { peer: { principal: { kind: 'owner' } } } },
    },
    effect(callback, label) {
      const dispose = callback()
      effects.push({ label, dispose })
      return dispose
    },
    inject(names, callback) {
      assert.deepEqual(names, ['tools'])
      callback({
        tools: {
          register(definition) {
            tools.push(definition)
            return () => {}
          },
        },
        effect(callback, label) {
          const dispose = callback()
          effects.push({ label, dispose })
          return dispose
        },
      })
    },
    get() { return undefined },
  }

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
