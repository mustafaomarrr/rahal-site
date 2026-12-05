/**
 * docs/design/TEAM-REVIEW.pdf (brief §7): every board at 390px in Arabic, one PDF page per board, with a short
 * title and 2–3 lines on what's clearer than today's rahal.net.
 *   node scripts/assemble-team-pdf.mjs [notes=docs/design/team-review.json] [out=docs/design/TEAM-REVIEW.pdf]
 * Each page shows the board's first screen at 390×844 (readable) and the whole board as a map in columns.
 * BASE defaults to the built boards (http://127.0.0.1:4400/design/boards/assemble).
 */
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'

const [notesFile = 'docs/design/team-review.json', out = 'docs/design/TEAM-REVIEW.pdf'] = process.argv.slice(2)
const BASE = process.env.BASE ?? 'http://127.0.0.1:4400/design/boards/assemble'
const notes = JSON.parse(readFileSync(notesFile, 'utf8'))
const browser = await chromium.launch()

// Escape, then isolate quoted Arabic («…») so it keeps its order inside the English notes.
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/«[^»]*»/g, (q) => `<bdi dir="rtl">${q}</bdi>`)
const pages = []
for (const n of notes.pages) {
  // Reduced motion: full-page captures show every section in its final state (the reveal only hides content
  // below the fold until it is scrolled to, and a capture never scrolls).
  const tab = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })
  await tab.goto(`${BASE}/${n.page}.html`, { waitUntil: 'networkidle' })
  await tab.evaluate(() => document.fonts.ready)
  await tab.waitForTimeout(500)
  // Lazy images below the fold never load in a full-page capture: load them all first.
  await tab.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager')))
  await tab.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {})
  const fold = (await tab.screenshot({ type: 'jpeg', quality: 82 })).toString('base64')
  await tab.addStyleTag({ content: '[data-sticky]{visibility:hidden!important}' })
  await tab.waitForTimeout(400)
  const height = await tab.evaluate(() => document.documentElement.scrollHeight)
  const full = (await tab.screenshot({ type: 'jpeg', quality: 70, fullPage: true })).toString('base64')
  await tab.close()
  pages.push({ ...n, fold, full, height })
  console.log(`✓ ${n.page} (${height}px, ${(height / 844).toFixed(1)} screens)`)
}

const MAP_H = 600 // px height of each map column on the PDF page
const MAP_W = 360 // px of width left for the page map beside the first screen
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
  @page { size: 297mm 210mm; margin: 0 }
  * { box-sizing: border-box }
  body { margin: 0; font: 13px/1.5 "Segoe UI", Tahoma, sans-serif; color: #003e2b }
  .sheet { width: 297mm; height: 210mm; padding: 14mm 14mm 10mm; page-break-after: always; display: grid; grid-template-columns: 78mm 1fr; gap: 10mm; overflow: hidden }
  .sheet:last-child { page-break-after: auto }
  h1 { font: 600 26px/1.3 "Graphik Arabic", Tahoma, sans-serif; margin: 0 }
  h2 { font-size: 13px; font-weight: 600; margin: 2px 0 14px; color: #477466 }
  ul { margin: 0; padding-left: 16px } li { margin-bottom: 8px }
  .meta { margin-top: 14px; font-size: 11px; color: #477466 }
  .shots { display: flex; gap: 8mm; align-items: flex-start; justify-content: flex-end }
  .fold { height: ${MAP_H}px; width: auto; border: 1px solid #dbe4e1; border-radius: 10px }
  .map { display: flex; gap: 6px }
  .col { height: ${MAP_H}px; overflow: hidden; border: 1px solid #dbe4e1; border-radius: 6px; position: relative }
  .col img { position: absolute; left: 0; width: 100% }
  .cap { font-size: 10px; color: #477466; margin-top: 4px }
  .cover { display: block }
  .cover h1 { font: 600 34px/1.3 "Segoe UI", sans-serif }
  .cover p { max-width: 210mm; font-size: 14px }
</style></head><body>
<section class="sheet cover">
  <h1>${esc(notes.cover.title)}</h1>
  ${notes.cover.lines.map((l) => `<p>${esc(l)}</p>`).join('')}
</section>
${pages
  .map((p) => {
    // As many columns as keep each about 110px wide, but never wider in total than the space beside the first screen.
    const fit = Math.floor(Math.sqrt((MAP_W * p.height) / (390 * MAP_H)))
    const COLS = Math.max(1, Math.min(fit, Math.round(p.height / ((390 * MAP_H) / 110))))
    const colH = Math.ceil(p.height / COLS)
    const colW = Math.round(390 * (MAP_H / colH))
    const cols = Array.from({ length: COLS }, (_, i) => `<div class="col" style="width:${colW}px"><img src="data:image/jpeg;base64,${p.full}" style="top:${-Math.round(i * MAP_H)}px;height:${Math.round(MAP_H * COLS * (p.height / (colH * COLS)))}px"></div>`).join('')
    return `<section class="sheet">
      <div><h1 dir="rtl">${esc(p.title)}</h1><h2>${esc(p.name)}</h2>
        <ul>${p.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
        <p class="meta">${esc(p.meta)} · ${(p.height / 844).toFixed(1)} screens at 390px</p></div>
      <div class="shots"><figure style="margin:0"><img class="fold" src="data:image/jpeg;base64,${p.fold}"><figcaption class="cap">First screen, 390×844</figcaption></figure>
        <figure style="margin:0"><div class="map">${cols}</div><figcaption class="cap">The whole page, top to bottom (read the columns from the left)</figcaption></figure></div>
    </section>`
  })
  .join('')}
</body></html>`

const doc = await browser.newPage()
await doc.setContent(html, { waitUntil: 'load' })
await doc.evaluate(() => document.fonts.ready)
await doc.pdf({ path: out, width: '297mm', height: '210mm', printBackground: true })
// PREVIEW=<dir> also writes each sheet as a PNG, to check the layout without a PDF viewer.
if (process.env.PREVIEW) {
  await doc.setViewportSize({ width: 1123, height: 794 })
  const sheets = await doc.$$('.sheet')
  for (const [i, el] of sheets.entries()) await el.screenshot({ path: `${process.env.PREVIEW}/sheet-${String(i).padStart(2, '0')}.png` })
}
await browser.close()
console.log(`✓ ${out}`)
