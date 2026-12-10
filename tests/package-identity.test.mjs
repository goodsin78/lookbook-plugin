/**
 * Identity guard.
 *
 * The package name, the bundle patch's row name and the client module id must
 * agree. A DSH install records the bundle row by the patch name and finds the
 * browser half by the client module id, so letting one of them drift renames
 * the plugin behind the user's existing install: the old row then points at a
 * package that no longer exists (ERR_MODULE_NOT_FOUND), and the sidebar entry
 * never registers.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = name => readFileSync(join(root, name), 'utf8')

test('package name, patch row and client module id are identical', () => {
  const manifest = JSON.parse(read('package.json'))
  const patch = read('cordis.patch.yml')
  const client = read('client.js')

  const patchName = /name:\s*'([^']+)'/.exec(patch)
  assert.ok(patchName, 'cordis.patch.yml must name the package')
  const clientId = /id:\s*'([^']+)'/.exec(client)
  assert.ok(clientId, 'client.js must declare the module id')

  assert.equal(patchName[1], manifest.name)
  assert.equal(clientId[1], manifest.name)
})

test('the bundle declares every runtime file the host imports', () => {
  const manifest = JSON.parse(read('package.json'))
  const files = manifest.files.join(' ')
  for (const runtime of ['index.js', 'client.js', 'cloudflare.js', 'cloudflare-service.js', 'cloudflare-http.js', 'cloudflare-tool.js', 'cordis.patch.yml']) {
    assert.ok(files.includes(runtime), `${runtime} must be listed in files`)
  }

  // The vendored hash is imported at runtime, so the directory must ship too.
  assert.ok(files.includes('vendor'), 'vendor must be listed in files')
  assert.ok(read('cloudflare.js').includes('./vendor/noble-hashes/blake3.js'))
})

test('the host half declares no hard service requirements', () => {
  const index = read('index.js')
  assert.equal(/export const inject\s*=/.test(index), false,
    'a top-level inject requirement keeps the plugin from activating when a service is missing')
})
