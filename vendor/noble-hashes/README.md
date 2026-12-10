# Vendored `@noble/hashes` BLAKE3

These files are copied unchanged from [`@noble/hashes`](https://github.com/paulmillr/noble-hashes)
**v2.5.0**, MIT licensed — see `LICENSE` in this directory.

| File | Why it is here |
|---|---|
| `blake3.js` | BLAKE3 implementation |
| `blake2.js` | `_BLAKE2` base class that BLAKE3 extends |
| `_blake.js` | Shared BLAKE compression helpers |
| `_md.js` | `SHA256_IV` used as the BLAKE3 initial state |
| `_u64.js` | 64-bit counter helpers |
| `utils.js` | Bytes/assertion helpers used by the files above |

## Why vendored instead of a dependency

A DSH plugin installed from a local directory is **linked**, not packed: DSH
does not run `npm install` for it. A `dependencies` entry therefore left a
fresh clone without `node_modules`, and the Host half failed to import with
`ERR_MODULE_NOT_FOUND` — the plugin showed up in the list but could not be
enabled.

Copying these files in makes the repository installable on any machine with
no install step. The BLAKE3 hash itself is required because Cloudflare Pages
keys uploaded assets by `BLAKE3(base64(bytes) + extension)`.

Do not edit these files; update them by copying a newer release.
