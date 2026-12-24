// GitHub Pages serves each program as a real directory, including on a fresh visit.
const fs = require('node:fs')
const path = require('node:path')
const catalog = require('../data/catalog.json')
const {offers} = require('../offers.js')
const root = path.join(__dirname, '..')

function escapeHTML(text) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function buildPages(dest, items = offers) {
  const template = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
  const home = template.match(/<meta property="og:url" content="([^"]+)"/)[1]
  const nested = template.replace(/\b(src|href)="(?![a-z]+:|[/#])/gi, '$1="../')
  const live = new Map(items.map(item => [item.id, item]))
  // Keep old links useful while an offer is paused or its deadline has passed.
  const ids = new Set([...catalog.offers.map(item => item.id), ...live.keys(), 'pack-plan', 'pack-credit'])
  for (const id of ids) {
    if (!/^[a-z0-9-]+$/.test(id) || id === 'assets') throw new Error('Invalid program path: ' + id)
    const item = live.get(id)
    const url = new URL(id + '/', home).href
    const title = item ? escapeHTML(item.name + ' · ' + item.benefit + ' | AI Pass') : 'AI Pass · Program unavailable'
    const description = item ? escapeHTML(item.audience + '. ' + item.catch) : 'See current offers in the AI Pass directory.'
    const html = nested
      .replace('<html ', '<html data-program="' + id + '" ')
      .replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>')
      .replace(/<meta property="og:title" [^>]+>/, () => '<meta property="og:title" content="' + title + '">')
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g, (_, tag) => tag + description + '"')
      .replace('<meta property="og:url" content="' + home + '">', '<meta property="og:url" content="' + url + '">')
      .replace('</head>', '  <link rel="canonical" href="' + url + '">\n</head>')
    fs.mkdirSync(path.join(dest, id), {recursive:true})
    fs.writeFileSync(path.join(dest, id, 'index.html'), html)
  }
}

if (require.main === module) buildPages(path.join(root, '_site'))
module.exports = buildPages
