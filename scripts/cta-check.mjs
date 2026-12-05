// "One hand-off at a time" check: scrolls a board and reports which hand-off buttons are on screen.
//   node scripts/cta-check.mjs <frame> <w>x<h>
// Same rule as design/boards/js/sticky.js: a primary [data-cta] counts when any part of it is in the viewport below
// a sticky header (the phone bar must never sit over one, so a primary under a showing bar counts too); the sticky
// bar and the header button count whenever they are displayed. Primaries that share a data-cta-group (e.g. one action per offer code)
// are parallel choices in one list, so they count once.
import { chromium } from 'playwright'
const [frame = 'a', size = '390x844'] = process.argv.slice(2)
const [w, h] = size.split('x').map(Number)
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: w < 1024, hasTouch: w < 1024 })
await p.goto(`http://127.0.0.1:4400/design/boards/frames/${frame}.html`, { waitUntil: 'networkidle' })
const H = await p.evaluate(() => document.documentElement.scrollHeight)
let worst = 0
let gaps = 0
for (let y = 0; y < H; y += 101) {
  await p.evaluate((v) => window.scrollTo(0, v), y)
  await p.waitForTimeout(400) // the bar slides in 320ms and out in 200ms
  const seen = await p.evaluate(() => {
    const shown = (el) => !!el && !el.closest('[hidden]') && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden' && el.getBoundingClientRect().height > 0
    const bar = document.querySelector('[data-sticky]')
    const head = document.querySelector('[data-header-cta]')?.closest('header')
    const pos = head ? getComputedStyle(head).position : ''
    const headBottom = pos === 'sticky' || pos === 'fixed' ? head.getBoundingClientRect().bottom : 0
    const out = []
    for (const el of document.querySelectorAll('[data-cta]')) {
      if (el.closest('[data-sticky]') || el.closest('header')) continue
      const r = el.getBoundingClientRect()
      if (!(shown(el) && r.top <= innerHeight - 1 && r.bottom >= headBottom + 1)) continue
      const g = el.dataset.ctaGroup
      if (!g) out.push('primary:' + el.textContent.trim().slice(0, 14))
      else if (!out.includes('group:' + g)) out.push('group:' + g)
    }
    if (shown(bar)) out.push('sticky')
    const hc = document.querySelector('[data-header-cta]')
    if (shown(hc)) out.push('header')
    return out
  })
  worst = Math.max(worst, seen.length)
  if (seen.length === 0) gaps++
  if (seen.length > 1) console.log(`y=${y}: ${seen.join(' + ')}`)
}
console.log(`${frame} ${size}: most hand-offs visible at once = ${worst}${gaps ? ` (no hand-off at ${gaps} positions)` : ''}`)
await b.close()
