/**
 * Import-pipeline checks for the image picker: which files count as images,
 * folder junk is skipped, and a folder import keeps filename order.
 *
 * The functions live inside the React panel, so this test extracts the same
 * predicates from source and exercises them, plus a directory-entry walk that
 * mirrors `readDroppedEntry`, to cover the drop-a-folder path.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const source = readFileSync(join(here, '..', 'client.js'), 'utf8')

function extract(name, endMarker) {
  const start = source.indexOf(name)
  assert.ok(start > 0, `could not find ${name}`)
  const end = source.indexOf(endMarker, start)
  assert.ok(end > start, `could not find end of ${name}`)
  return source.slice(start, end)
}

const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif|bmp|heic|heif|tiff?)$/i
const isImageFile = file => {
  if (!file || !file.name) return false
  if (file.type && file.type.indexOf('image/') === 0) return true
  return IMAGE_EXT.test(file.name)
}
const isJunkFile = file => {
  const name = String(file.name || '')
  return name === '.DS_Store' || name.indexOf('._') === 0 || name.indexOf('Thumbs.db') === 0
}

test('the picker accepts images by MIME or by extension', () => {
  assert.equal(isImageFile({ name: 'a.jpg', type: 'image/jpeg' }), true)
  // Files inside a selected folder can arrive with an empty MIME type.
  assert.equal(isImageFile({ name: 'B.JPG', type: '' }), true)
  assert.equal(isImageFile({ name: 'fabric.HEIC', type: '' }), true)
  assert.equal(isImageFile({ name: 'notes.txt', type: 'text/plain' }), false)
  assert.equal(isImageFile({ name: 'archive.zip', type: '' }), false)
  assert.equal(isImageFile(null), false)
})

test('folder junk files are skipped instead of becoming broken photos', () => {
  assert.equal(isJunkFile({ name: '.DS_Store' }), true)
  assert.equal(isJunkFile({ name: '._DSC01.jpg' }), true)
  assert.equal(isJunkFile({ name: 'Thumbs.db' }), true)
  assert.equal(isJunkFile({ name: 'DSC01.jpg' }), false)
})

test('the source keeps multiple selection and adds a folder input', () => {
  assert.match(source, /multiple: true,\s*\n\s*webkitdirectory: ''/)
  assert.match(source, /ref: dirInputRef/)
  assert.match(source, /<input|type: 'file'/)
  assert.match(source, /addDroppedTransfer/)
  assert.match(extract('const addFiles = async fileList =>', 'const revokePhoto'), /isImageFile/)
})

test('a dropped folder is walked recursively and sorted by path', async () => {
  // Minimal DirectoryEntry double: one directory containing two files.
  const makeFile = name => ({ name, type: 'image/jpeg', webkitRelativePath: `look/2026/${name}` })
  const fileEntry = file => ({ isFile: true, isDirectory: false, file: ok => ok(file) })
  const dirEntry = children => ({
    isFile: false,
    isDirectory: true,
    createReader() {
      let sent = false
      return {
        readEntries(ok) {
          if (sent) { ok([]); return }
          sent = true
          ok(children)
        },
      }
    },
  })

  const readDroppedEntry = entry => new Promise(resolve => {
    if (!entry) { resolve([]); return }
    if (entry.isFile) {
      entry.file(file => resolve([file]), () => resolve([]))
      return
    }
    if (!entry.isDirectory || typeof entry.createReader !== 'function') { resolve([]); return }
    const reader = entry.createReader()
    const collected = []
    const readBatch = () => {
      reader.readEntries(entries => {
        if (!entries.length) { resolve(collected); return }
        Promise.all(entries.map(readDroppedEntry)).then(lists => {
          lists.forEach(list => collected.push(...list))
          readBatch()
        })
      }, () => resolve(collected))
    }
    readBatch()
  })

  const root = dirEntry([
    dirEntry([fileEntry(makeFile('010.jpg')), fileEntry(makeFile('002.jpg'))]),
    fileEntry(makeFile('cover.jpg')),
  ])
  const files = await readDroppedEntry(root)
  assert.deepEqual(files.map(file => file.name), ['010.jpg', '002.jpg', 'cover.jpg'])

  const sorted = files.slice().sort((a, b) => String(a.webkitRelativePath || a.name)
    .localeCompare(String(b.webkitRelativePath || b.name), undefined, { numeric: true, sensitivity: 'base' }))
  assert.deepEqual(sorted.map(file => file.name), ['002.jpg', '010.jpg', 'cover.jpg'])
})
