// Does Chromium render the locally installed Graphik Arabic? Compares text widths per font-family.
import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage()
await p.setContent('<html dir="rtl"><body></body></html>')
const r = await p.evaluate(() => {
  const t = 'رحّال: احجز طيران، فنادق و eSIM داخل تطبيق SuperQi'
  const w = (ff, wt = 400) => { const s = document.createElement('span'); s.style.cssText = `font: ${wt} 32px ${ff}; white-space: nowrap`; s.textContent = t; document.body.append(s); const x = s.getBoundingClientRect().width; s.remove(); return Math.round(x) }
  return { graphik400: w('"Graphik Arabic"'), graphik700: w('"Graphik Arabic"', 700), tahoma: w('Tahoma'), segoe: w('"Segoe UI"'), bogus: w('"No Such Font", Tahoma') }
})
console.log(r)
await b.close()
