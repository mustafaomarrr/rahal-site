/**
 * Render design-board frames to PNG (design-first reset, docs/design/).
 *   node scripts/render-boards.mjs [names=a,b,c] [widths=390,1440] [outDir=docs/design/directions]
 * Needs the board server: node scripts/serve-design.mjs (http://127.0.0.1:4400).
 * Writes <name>-<w>.png (full frame) and <name>-<w>-fold.png (first viewport: 390×844 or 1440×900),
 * and prints overflow, missing images and console errors for each.
 */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const [names = 'a,b,c', widths = '390,1440', out = 'docs/design/directions'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const b = await chromium.launch()
for (const name of names.split(',')) {
  for (const w of widths.split(',').map(Number)) {
    const h = w < 1024 ? 844 : 900
    const touch = w < 1024
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: touch ? 2 : 1, isMobile: touch, hasTouch: touch })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('console', (m) => m.type() === 'error' && !m.text().startsWith('Failed to load resource') && errors.push(m.text()))
    p.on('requestfailed', (r) => !r.url().includes('/assets/brand/') && errors.push('failed: ' + r.url()))
    p.on('response', (r) => r.status() >= 400 && !r.url().includes('/assets/brand/') && errors.push(`${r.status()}: ${r.url()}`))
    const file = name.endsWith(".html") ? name : `frames/${name}.html`
    await p.goto(`http://127.0.0.1:4400/design/boards/${file}`, { waitUntil: 'networkidle' })
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(600) // let the sticky bar finish sliding
    const info = await p.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      height: document.documentElement.scrollHeight,
      broken: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src')),
      graphik: document.fonts.check('16px "Graphik Arabic"'),
    }))
    const base = `${out}/${name.replace(/[\/.]+/g, '-').replace(/-html$/, '')}-${w}`
    // The phone sticky bar is fixed: a full-page picture would draw it mid-page, so it is left out there.
    // The -fold and -scrolled shots are real viewports and show it where it sits.
    const hideBar = await p.addStyleTag({ content: "[data-sticky] { visibility: hidden !important; }" })
    await p.screenshot({ path: `${base}.png`, fullPage: true })
    await hideBar.evaluate((n) => n.remove())
    await p.screenshot({ path: `${base}-fold.png` })
    if (touch && !name.endsWith('.html')) { await p.evaluate(() => window.scrollTo(0, 1250)); await p.waitForTimeout(600); await p.screenshot({ path: `${base}-scrolled.png` }); await p.evaluate(() => window.scrollTo(0, 0)) }
    console.log(`${base}.png  h=${info.height} overflow=${info.overflow} graphik=${info.graphik} broken=${info.broken.length} errors=${errors.length}`)
    for (const s of info.broken) console.log('  ✗ img', s)
    for (const e of errors.slice(0, 5)) console.log('  ⚠', e.slice(0, 160))
    await p.close()
  }
}
await b.close()
