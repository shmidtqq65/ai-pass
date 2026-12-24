'use strict'

const byId = id => document.getElementById(id)
const bookmarkKey = 'ai-pass.saved.v1'
const publicUrl = 'https://shmidtqq65.github.io/ai-pass/'
// app.js and the shared assets live at the catalog root, even on a program page.
const siteRoot = new URL('.', document.currentScript.src)
const icon = byId('favorites').querySelector('svg')
const roles = new Set()
let saved = new Set()
let onlySaved = false
let persistent = true
let noticeTimer
let active = ''
const ids = new Set(catalog.offers.map(item => item.id))
function dayIn(timeZone) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date())
}
const today = dayIn('America/New_York')

function dateLabel(date) {
  return new Date(date + 'T12:00:00Z').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
  })
}

function liveOffers() {
  return catalog.offers.filter(o => !o.deadline || o.deadline >= dayIn(o.deadlineZone || 'America/New_York'))
}

function matches(item) {
  if (onlySaved && !saved.has(item.id)) return false
  if (!onlySaved && roles.size && !item.roles.some(role => roles.has(role))) return false
  return byId('type').value === 'all' || item.type === byId('type').value
}

function el(tag, cls, value) {
  const node = document.createElement(tag)
  if (cls) node.className = cls
  if (value) node.textContent = value
  return node
}

function button(label, cls, onClick) {
  const btn = el('button', cls, label)
  btn.type = 'button'
  btn.addEventListener('click', onClick)
  return btn
}

function external(text, href, cls) {
  const a = el('a', cls, text)
  a.href = href
  a.target = '_blank'
  a.rel = 'noopener noreferrer'
  return a
}

function notify(text) {
  clearTimeout(noticeTimer)
  byId('status').textContent = text
  noticeTimer = setTimeout(() => { byId('status').textContent = '' }, 3400)
}

function readSaved() {
  try {
    const data = JSON.parse(localStorage.getItem(bookmarkKey) || '[]')
    if (Array.isArray(data)) saved = new Set(data.filter(id => ids.has(id)))
  } catch {
    persistent = false
  }
}

function persist() {
  try {
    localStorage.setItem(bookmarkKey, JSON.stringify([...saved]))
    persistent = true
  } catch {
    persistent = false
  }
}

function currentURL(id = '') {
  const url = new URL(id ? id + '/' : '.', location.protocol === 'file:' ? publicUrl : siteRoot)
  if (!id && !onlySaved) {
    if (roles.size) url.searchParams.set('for', [...roles].join(','))
    if (byId('type').value !== 'all') url.searchParams.set('type', byId('type').value)
  }
  return url.href
}

function updateAddress() {
  if (location.protocol === 'file:') return
  const url = currentURL(onlySaved ? '' : active)
  if (url !== location.href) history.replaceState(history.state, '', url)
  const item = catalog.offers.find(o => o.id === active)
  document.title = item ? item.name + ' · ' + item.benefit + ' | AI Pass' : 'AI Pass · Free AI plans and credits'
}

async function copyLink(id = '') {
  const link = currentURL(id)
  try {
    await navigator.clipboard.writeText(link)
    notify(id ? 'Program link copied.' : 'Link to this view copied.')
  } catch {
    byId('url').value = link
    byId('manual').showModal()
    byId('url').select()
  }
}

function saveList() {
  const items = liveOffers().filter(item => saved.has(item.id) && matches(item))
  if (!items.length) return
  const lines = ['AI Pass | Saved US programs', 'Checked ' + dateLabel(catalog.checked),
    'Confirm the terms with the provider before applying.', '']
  for (const o of items) {
    lines.push(o.name + ' · ' + o.benefit, o.detail, o.prepare, o.billing)
    if (o.deadline) lines.push('Redeem by ' + dateLabel(o.deadline))
    lines.push(o.apply, o.source === o.apply ? '' : o.source, '')
  }
  const link = document.createElement('a')
  link.download = 'AI-Pass-saved.txt'
  link.href = URL.createObjectURL(new Blob([lines.join('\n')], {type:'text/plain;charset=utf-8'}))
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 5000)
}

function toggleSave(item, control) {
  const removing = saved.has(item.id)
  if (removing) saved.delete(item.id)
  else saved.add(item.id)
  persist()
  if (onlySaved && removing) {
    const controls = [...byId('rows').querySelectorAll('button.bookmark')]
    const position = controls.indexOf(control)
    if (active === item.id) active = ''
    render()
    const next = byId('rows').querySelectorAll('button.bookmark')
    const target = next[position] || next[position-1] || byId('favorites')
    target.focus()
  } else {
    updateStar(control, item)
    updateCount()
  }
  const message = removing ? 'Removed from Saved.' : 'Added to Saved.'
  notify(persistent ? message : 'Saved list updated for this tab only.')
}

function updateStar(control, o) {
  const label = saved.has(o.id) ? 'Remove ' + o.name + ' from Saved' : 'Save ' + o.name
  control.setAttribute('aria-label', label)
  control.setAttribute('aria-pressed', String(saved.has(o.id)))
}

function updateCount() {
  byId('savedNumber').textContent = liveOffers().filter(o => saved.has(o.id)).length
}

function rule(title, value) {
  const item = el('div', 'rule')
  item.append(el('h3', '', title), el('p', '', value))
  return item
}

function proofLink() {
  const lastYear = new Date(today + 'T12:00:00Z')
  lastYear.setUTCFullYear(lastYear.getUTCFullYear() - 1)
  const query = 'is:pr is:merged author:@me merged:>=' + lastYear.toISOString().slice(0,10)
  const p = el('p', 'tip')
  p.append(external('Find my merged pull requests', 'https://github.com/search?type=pullrequests&q=' + encodeURIComponent(query)))
  p.append('. Sign in to GitHub and exclude projects you own. Only the provider can confirm eligibility.')
  return p
}

function renderDetails(o) {
  const panel = el('div', 'terms')
  panel.id = 'terms-' + o.id
  panel.hidden = active !== o.id
  panel.append(rule('Who can apply', o.detail), rule('What to prepare', o.prepare))
  if (o.id === 'claude') panel.append(proofLink())
  panel.append(rule('Billing and limits', o.billing))
  const actions = el('div', 'options')
  actions.append(external(o.action + ' ↗', o.apply, 'primary'))
  if (o.source !== o.apply) actions.append(external('Official terms', o.source))
  if (o.info) actions.append(external('Program details', o.info))
  const share = button('Copy program link', 'link', () => copyLink(o.id))
  share.setAttribute('aria-label', 'Copy program link for ' + o.name)
  actions.append(share)
  panel.append(actions)
  return panel
}

function row(o) {
  const item = el('article', 'entry')
  item.id = o.id
  const head = el('div', 'headline')
  const toggle = button('', 'open', () => {
    const open = active !== o.id
    if (active) {
      const current = byId(active)
      current.querySelector('.terms').hidden = true
      current.querySelector('.open').setAttribute('aria-expanded', 'false')
    }
    active = open ? o.id : ''
    panel.hidden = !open
    toggle.setAttribute('aria-expanded', String(open))
    updateAddress()
    if (toggle.getBoundingClientRect().top < 0) toggle.scrollIntoView({block:'start'})
  })
  toggle.setAttribute('aria-expanded', String(o.id === active))
  toggle.setAttribute('aria-controls', 'terms-' + o.id)
  toggle.setAttribute('aria-label', [o.name, o.audience, o.benefit, o.catch, o.deadline ? 'Redeem by ' + dateLabel(o.deadline) : '', 'Details and application'].filter(Boolean).join('. '))
  const mark = el('span', 'mark')
  const img = document.createElement('img')
  img.width = 32
  img.height = 32
  img.alt = ''
  img.addEventListener('error', () => { mark.hidden = true })
  img.src = new URL('assets/' + o.logo, siteRoot).href
  mark.append(img)
  const name = el('span', 'name')
  name.append(el('strong', '', o.name), el('span','audience',o.audience))
  const reward = el('span', 'reward')
  reward.append(el('strong', '', o.benefit), el('span','caveat',o.catch))
  if (o.deadline) reward.append(el('span','deadline','Redeem by ' + dateLabel(o.deadline)))
  const arrow = el('span','arrow')
  const detail = el('span','detail-label','Details & apply')
  detail.setAttribute('aria-hidden', 'true')
  arrow.setAttribute('aria-hidden','true')
  toggle.append(mark, name, reward, arrow, detail)
  const save = button('', 'bookmark', () => toggleSave(o, save))
  save.append(icon.cloneNode(true))
  updateStar(save, o)
  head.append(toggle, save)
  const panel = renderDetails(o)
  item.append(head, panel)
  return item
}

function render(updateURL = true) {
  const live = liveOffers()
  const items = live.filter(matches)
  if (!items.some(o => o.id === active)) active = ''
  byId('rows').replaceChildren(...items.map(row))
  byId('profiles').hidden = onlySaved
  byId('favorites').setAttribute('aria-pressed',String(onlySaved))
  byId('share').hidden = onlySaved
  byId('export').hidden = !onlySaved || !items.length
  byId('count').textContent = (onlySaved ? 'Saved · ' : '') + items.length + (items.length === 1 ? ' program' : ' programs')
  byId('heading').textContent = onlySaved ? 'Your saved programs' : 'Find free AI plans and credits'
  byId('heading').append(el('span','period','.'))
  document.querySelector('.lede').textContent = onlySaved
    ? (persistent ? 'Your list is saved in this browser. Download a copy to take it with you.' : 'Storage is unavailable here. Download your list before closing this tab.')
    : 'Choose one or more profiles. Open an offer for the terms and application.'
  for (const btn of byId('profiles').children) {
    const key = btn.dataset.key
    btn.setAttribute('aria-pressed',String(key ? roles.has(key) : !roles.size))
  }
  updateCount()
  byId('empty').hidden = items.length > 0
  const noSaved = onlySaved && !live.some(o => saved.has(o.id))
  byId('emptyHead').textContent = noSaved ? 'No saved programs yet' : 'No programs match these filters'
  byId('emptyCopy').textContent = noSaved ? 'Use the bookmark beside a program to keep it here.' : 'Try a different benefit type or add another profile.'
  byId('scope').hidden = !items.length || onlySaved
  byId('scope').textContent = roles.size && !roles.has('general')
    ? 'Select No affiliation to include general offers too. Each provider makes the final decision.'
    : 'These are possible matches. Only the provider can approve you. Always check the current terms.'
  if (updateURL) updateAddress()
}

function initialize() {
  readSaved()
  if (location.protocol !== 'file:') document.querySelector('.brand').href = siteRoot.href
  const params = new URLSearchParams(location.search)
  for (const key of (params.get('for') || '').split(',')) {
    if (Object.hasOwn(catalog.profiles, key)) roles.add(key)
  }
  if (['plan','credit'].includes(params.get('type'))) byId('type').value = params.get('type')
  const anchor = location.hash.slice(1)
  const legacy = ids.has(anchor)
  const program = legacy ? anchor : document.documentElement.dataset.program
  if (ids.has(program)) {
    roles.clear()
    byId('type').value = 'all'
    active = program
  }
  byId('updated').textContent = 'Last scan ' + dateLabel(catalog.lastScan || catalog.checked)
  byId('review').textContent = 'The last full review of the curated offers was on ' + dateLabel(catalog.checked) + '. Daily scans check program links and selected terms. They can miss changes.'
  const old = Date.parse(today) - Date.parse(catalog.checked) > 30 * 86400000
  const expired = active && !liveOffers().some(o => o.id === active)
  if (program && !ids.has(program)) {
    byId('warning').hidden = false
    byId('warning').textContent = 'This program is currently unavailable. Browse current offers below.'
  } else if (old || expired) {
    byId('warning').hidden = false
    byId('warning').textContent = expired ? 'That offer has passed its listed deadline. Other programs are below.' : 'The last full review was over 30 days ago. Verify availability with each provider.'
  }
  for (const [key,label] of Object.entries({'':'All', ...catalog.profiles})) {
    const btn = button(label, 'profile', () => {
      if (!key) roles.clear()
      else if (roles.has(key)) roles.delete(key)
      else roles.add(key)
      active = ''
      render()
    })
    btn.dataset.key = key
    byId('profiles').append(btn)
  }
  byId('about').onclick = () => byId('info').showModal()
  for (const close of document.querySelectorAll('[data-close]')) close.onclick = () => close.closest('dialog').close()
  byId('favorites').onclick = () => {
    onlySaved = !onlySaved
    active = ''
    byId('type').value = 'all'
    render()
  }
  byId('export').onclick = saveList
  byId('type').onchange = () => render()
  byId('share').onclick = () => copyLink()
  byId('reset').onclick = () => {
    roles.clear()
    onlySaved = false
    byId('type').value = 'all'
    render()
    byId('profiles').firstChild.focus()
  }
  render(legacy)
  if (active && location.hash !== '#matches') {
    // Align the shared offer without leaving half of the previous row above it.
    requestAnimationFrame(() => {
      const card = byId(active)
      if (card) window.scrollBy(0, card.getBoundingClientRect().top)
    })
  }
}

initialize()
