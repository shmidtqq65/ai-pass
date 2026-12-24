const assert = require('node:assert/strict')
const test = require('node:test')
const fs = require('node:fs')
const path = require('node:path')
const {offers, profiles, checked} = require('../offers.js')
const directory = require('../directory.cjs')
const root = path.join(__dirname, '..')

test('each program has one addressable ID and a complete application record', () => {
  const ids = new Set()
  for (const o of offers) {
    assert.match(o.id, /^[a-z0-9-]+$/)
    assert(!ids.has(o.id))
    ids.add(o.id)
    assert(['credit', 'plan'].includes(o.type))
    for (const k of ['name','benefit','audience','catch','detail','prepare','billing','action','access']) {
      assert(o[k]?.trim(), o.id + ' missing ' + k)
    }
    assert(o.roles.length && o.roles.every(r => Object.hasOwn(profiles, r)))
    assert.match(o.logo, /^[a-z-]+\.(svg|png|ico)$/)
    assert(fs.statSync(path.join(root, 'assets', o.logo)).size > 128)
  }
  assert(offers.length > 0)
})

test('links lead to providers or approved application hosts over HTTPS', () => {
  const domains = ['claude.com','openai.com','chatgpt.com','openai.smapply.org','google.com','gemini.google','google.dev','github.com','microsoft.com','amazon.com']
  const exactHosts = new Set(['blog.google', 'www.cloudflare.com', 'blog.cloudflare.com',
    'developers.cloudflare.com', 'dash.cloudflare.com', 'vercel.com',
    'kiro.dev', 'replit.com', 'pages.awscloud.com'])
  for (const o of offers) {
    for (const link of [o.source,o.apply,...(o.info ? [o.info] : [])]) {
      const url = new URL(link)
      assert.equal(url.protocol, 'https:')
      assert(exactHosts.has(url.hostname) || domains.some(d => url.hostname === d || url.hostname.endsWith('.' + d)), url.host)
      assert(!url.username && !url.password)
    }
  }
})

test('dates are valid and no listed deadline preceded the last review', () => {
  for (const date of [checked,...offers.map(o => o.deadline).filter(Boolean)]) {
    assert.equal(new Date(date).toISOString().slice(0,10), date)
    assert(date >= checked)
  }
})

test('every profile has at least one match', () => {
  for (const k of Object.keys(profiles)) assert(offers.some(o => o.roles.includes(k)), k)
})

test('Markdown matches the published catalog exactly', () => {
  assert.equal(fs.readFileSync(path.join(root,'DIRECTORY.md'),'utf8'), directory())
})
