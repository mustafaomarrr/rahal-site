// First-screen hand-off check at real phone heights (design boards).
//   node scripts/fold-check.mjs <frame> [w×h ...]
import { chromium } from 'playwright'
const [frame = 'a', ...sizes] = process.argv.slice(2)
const b = await chromium.launch()
for (const s of sizes.length ? sizes : ['360x740', '390x664', '390x844', '412x760']) {
  const [w, h] = s.split('x').map(Number)
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  await p.goto(`http://127.0.0.1:4400/design/boards/frames/${frame}.html`, { waitUntil: 'networkidle' })
  await p.waitForTimeout(400)
  const r = await p.evaluate(() => {
    const vis = (el) => { if (!el || el.hidden) return false; const b = el.getBoundingClientRect(); return b.height > 0 && b.top < innerHeight && b.bottom > 0 && getComputedStyle(el).display !== 'none' }
    return { planner: vis(document.querySelector('[data-hero-cta] .btn')), sticky: vis(document.querySelector('[data-sticky]')) }
  })
  await p.screenshot({ path: `design/tmp/fold-${frame}-${s}.png` })
  console.log(`${s}: planner button on screen=${r.planner} · sticky bar=${r.sticky} → hand-off on first screen: ${r.planner || r.sticky}`)
  await p.close()
}
await b.close()
