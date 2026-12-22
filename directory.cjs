// Generate a low-bandwidth text copy of the same catalog used by the site.
const fs = require('node:fs')
const path = require('node:path')
const catalog = require('./offers.js')

function directory() {
  const lines = [
    '# AI Pass directory', '',
    'US offers checked ' + catalog.checked + '. [Use the interactive filters](https://shmidtqq65.github.io/ai-pass/).',
    '',
    'These are published terms as of the check date. This text snapshot includes dated offers even after their deadlines. Confirm the current offer and price with the provider before signing up.',
    ''
  ]
  for (const o of catalog.offers) {
    lines.push('## ' + o.name, '', '**' + o.benefit + '** · ' + o.audience + ' · ' + o.access, '')
    if (o.deadline) lines.push('**Redeem by ' + o.deadline + '.**', '')
    lines.push(o.detail, '', o.prepare, '', o.billing, '')
    const links = ['[' + o.action + '](' + o.apply + ')']
    if (o.source !== o.apply) links.push('[Official terms](' + o.source + ')')
    if (o.info) links.push('[Program details](' + o.info + ')')
    lines.push(links.join(' · '), '')
  }
  return lines.join('\n')
}

if (require.main === module) fs.writeFileSync(path.join(__dirname, 'DIRECTORY.md'), directory())
module.exports = directory
