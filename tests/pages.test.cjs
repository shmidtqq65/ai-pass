const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const test = require('node:test')
const {offers} = require('../offers.js')
const buildPages = require('../scripts/pages.cjs')

function build(t, items = offers) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-pass-'))
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}))
  buildPages(dir, items)
  return id => fs.readFileSync(path.join(dir, id, 'index.html'), 'utf8')
}

test('every published offer has a direct page with its own preview and working relative links', t => {
  const page = build(t)
  for (const offer of offers) {
    const html = page(offer.id)
    const url = 'https://shmidtqq65.github.io/ai-pass/' + offer.id + '/'
    assert(html.includes('data-program="' + offer.id + '"'))
    assert(html.includes('<link rel="canonical" href="' + url + '">'))
    assert(html.includes('<meta property="og:url" content="' + url + '">'))
    assert(html.includes('<meta property="og:title" content="' + offer.name.replaceAll('&', '&amp;')))
    assert(html.includes('href="../style.css"'))
    assert(html.includes('src="../app.js"'))
    assert(html.includes('src="../offers.js"'))
    assert(html.includes('href="../DIRECTORY.md"'))
    assert(html.includes('href="#matches"'))
    assert(html.includes('src="../assets/pass.svg"'))
  }
})

test('paused offers keep a working address without advertising the old benefit', t => {
  const page = build(t, [])
  assert(page('claude').includes('data-program="claude"'))
  assert(!page('claude').includes('6 months free'))
})

test('preview text is escaped and only simple path segments are accepted', t => {
  const page = build(t, [{...offers[0], id:'example', name:'A & B "<sample>"', benefit:'$10'}])
  assert(page('example').includes('A &amp; B &quot;&lt;sample&gt;&quot; · $10'))
  assert.throws(() => build(t, [{...offers[0], id:'../outside'}]), /Invalid program/)
})
