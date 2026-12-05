// "One hand-off at a time" check: scrolls a board and reports which hand-off buttons are on screen.
//   node scripts/cta-check.mjs <frame> <w>x<h>
import { chromium } from 'playwright'
const [frame = 'a', size = '390x844'] = process.argv.slice(2)
const [w, h] = size.split('x').map(Number)
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: w < 1024, hasTouch: w < 1024 })
await p.goto(`http://127.0.0.1:4400/design/boards/frames/${frame}.html`, { waitUntil: 'networkidle' })
const H = await p.evaluate(() => document.documentElement.scrollHeight)
let worst = 0
for (let y = 0; y < H; y += Math.round(h / 3)) {
  await p.evaluate((v) => window.scrollTo(0, v), y)
  await p.waitForTimeout(250)
  const seen = await p.evaluate(() => {
    const bar = document.querySelector('[data-sticky]'); const barTop = bar && !bar.hidden && getComputedStyle(bar).display !== 'none' ? bar.getBoundingClientRect().top : innerHeight; const vis = (el) => { if (!el || el.closest('[hidden]')) return false; const r = el.getBoundingClientRect(); const s = getComputedStyle(el); const limit = el.closest('[data-sticky]') ? innerHeight : barTop; return s.display !== 'none' && s.visibility !== 'hidden' && r.height > 0 && r.top < limit - 8 && r.bottom > 8 }
    return [...document.querySelectorAll('[data-cta], [data-sticky] .btn, [data-header-cta]')].filter(vis).map((el) => (el.closest('[data-sticky]') ? 'sticky' : el.hasAttribute('data-header-cta') ? 'header' : 'primary:' + el.textContent.trim().slice(0, 14)))
  })
  worst = Math.max(worst, seen.length)
  if (seen.length !== 1) console.log(`y=${y}: ${seen.length ? seen.join(' + ') : 'none'}`)
}
console.log(`${frame} ${size}: most hand-offs visible at once = ${worst}`)
await b.close()
