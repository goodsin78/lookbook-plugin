/**
 * Regression test for the preview update path.
 *
 * The preview is an iframe whose runtime is serialized with
 * `siteRuntime.toString()`, so it can only use what it defines itself plus the
 * data the editor passes in. Calling an outer helper such as `themeVars()`
 * threw before any text was applied, which is why name/note/specs/detail edits
 * never reached the preview. This test runs the real `__lbApply` source in an
 * isolated VM context, the same way the iframe would see it.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { runInNewContext } from 'node:vm'

const here = dirname(fileURLToPath(import.meta.url))
const source = readFileSync(join(here, '..', 'client.js'), 'utf8')

function sliceApply(text) {
  const start = text.indexOf('      window.__lbApply = function (next)')
  const end = text.indexOf('      /* ---- 事件 ---- */', start)
  assert.ok(start > 0 && end > start, 'could not locate __lbApply in client.js')
  return text.slice(start, end)
}

function makeNode() {
  return {
    textContent: 'old',
    innerHTML: '',
    hidden: false,
    attrs: {},
    style: { setProperty() {}, removeProperty() {} },
    querySelector: () => null,
    setAttribute(name, value) { this.attrs[name] = value },
    getAttribute(name) { return this.attrs[name] },
  }
}

function makeDocument() {
  const title = makeNode()
  const note = makeNode()
  const quick = makeNode()
  const detail = makeNode()
  const image = makeNode()
  const look = makeNode()
  look.querySelector = selector => ({ '.quick': quick, '.details': detail, '.image-button': image })[selector] || null
  const document = {
    documentElement: makeNode(),
    activeElement: null,
    querySelector: selector => {
      if (selector === '[data-look="0"]') return look
      if (selector.includes(':name')) return title
      if (selector.includes(':note')) return note
      return null
    },
    querySelectorAll: () => [],
  }
  return { document, title, note, quick, detail, image, look }
}

function loadApply(code, dom) {
  const scope = {
    window: {},
    document: dom.document,
    lastEditEl: null,
    lastEditAt: 0,
    escapeHtml: value => String(value),
    Date,
  }
  runInNewContext(code, scope)
  return scope.window.__lbApply
}

test('preview updates carry name, note, specs and detail from the editor', () => {
  const dom = makeDocument()
  const apply = loadApply(sliceApply(source), dom)
  const payload = {
    config: {},
    themeVars: [['--ink', '#123456']],
    photos: [{
      caption: '横野枝0616',
      note: '新描述',
      specs: [['款号', '0616'], ['色彩', '黑色']],
      detail: '详情内容',
    }],
  }

  apply(payload)
  assert.equal(dom.title.textContent, '横野枝0616')
  assert.equal(dom.note.textContent, '新描述')
  assert.match(dom.quick.innerHTML, /0616/)
  assert.match(dom.quick.innerHTML, /黑色/)
  assert.equal(dom.look.attrs['data-detail'], '详情内容')
  assert.equal(dom.detail.hidden, false)
  assert.equal(dom.image.hidden, false)

  apply({ ...payload, photos: [{ caption: '第二次修改', note: '', specs: [], detail: '' }] })
  assert.equal(dom.title.textContent, '第二次修改')
  assert.equal(dom.note.textContent, '')
  assert.equal(dom.quick.innerHTML, '')
  assert.equal(dom.detail.hidden, true)
})

test('the original failure is reproduced when the runtime calls an outer helper', () => {
  const broken = sliceApply(source).replace('(next.themeVars || [])', 'themeVars(c)')
  const dom = makeDocument()
  assert.throws(
    () => loadApply(broken, dom)({ config: {}, themeVars: [], photos: [] }),
    /themeVars is not defined/,
  )
})
