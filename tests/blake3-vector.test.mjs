/**
 * Known-answer tests for the vendored BLAKE3.
 *
 * Cloudflare Pages identifies every uploaded asset by
 * `BLAKE3(base64(bytes) + extension)`, so a wrong hash means the deployment
 * uploads files under keys Cloudflare will not serve. These vectors come from
 * the official BLAKE3 test-vector set (unkeyed, 32-byte output), which pins the
 * vendored copy to the published algorithm rather than to itself.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { blake3 } from '../vendor/noble-hashes/blake3.js'
import { bytesToHex } from '../vendor/noble-hashes/utils.js'

const hex = input => bytesToHex(blake3(new TextEncoder().encode(input)))

test('vendored BLAKE3 matches the official empty-input vector', () => {
  assert.equal(
    hex(''),
    'af1349b9f5f9a1a6a0404dea36dcc9499bcb25c9adc112b7cc9a93cae41f3262',
  )
})

test('vendored BLAKE3 matches the official "abc" vector', () => {
  assert.equal(
    hex('abc'),
    '6437b3ac38465133ffb63b75273a8db548c558465d79db03fd359c6cd5bd9d85',
  )
})

test('BLAKE3 output is stable across the 1024-byte chunk boundary', () => {
  const one = bytesToHex(blake3(new Uint8Array(1024)))
  const two = bytesToHex(blake3(new Uint8Array(2048)))
  assert.equal(one.length, 64)
  assert.equal(two.length, 64)
  assert.notEqual(one, two)
  // Same input, twice, must be identical (no hidden state between calls).
  assert.equal(bytesToHex(blake3(new Uint8Array(1024))), one)
})
