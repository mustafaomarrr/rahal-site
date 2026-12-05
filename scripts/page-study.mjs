/**
 * Study an external reference page (design research aid, docs/design/).
 *   node scripts/page-study.mjs <url> <width> <outDir> <name> [strips=6]
 * Saves full-page strips and prints an outline: headings, buttons/CTAs and images with their
 * page offsets, so section rhythm can be read without the screenshots.
 */
import { chromium } from 'playwright'
import { mkdirSync, writeFileSync } from 'node:fs'

const [url, w = '390', out = 'docs/design/study', name = 'page', strips = '6'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const b = await chromium.launch()
const touch = +w < 1024
const ctx = await b.newContext({ viewport: { width: +w, height: touch ? 844 : 900 }, isMobile: touch, hasTouch: touch, locale: 'ar-IQ' })
const p = await ctx.newPage()
await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 120000 })
await p.waitForTimeout(4000)
// Dismiss common consent banners so they don't cover the page.
for (const label of ['Accept', 'Accept all', 'Allow all', 'قبول', 'أوافق', 'موافق', 'قبول الكل']) {
  const btn = p.getByRole('button', { name: label, exact: false }).first()
  if (await btn.isVisible().catch(() => false)) { await btn.click().catch(() => {}); break }
}
const H0 = await p.evaluate(() => document.documentElement.scrollHeight)
for (let y = 0; y < H0; y += 500) { await p.evaluate((v) => window.scrollTo(0, v), y); await p.waitForTimeout(150) }
await p.evaluate(() => window.scrollTo(0, 0))
await p.waitForTimeout(1500)

const outline = await p.evaluate(() => {
  const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' }
  const top = (el) => Math.round(el.getBoundingClientRect().top + window.scrollY)
  const items = []
  document.querySelectorAll('h1,h2,h3').forEach((el) => vis(el) && items.push({ y: top(el), kind: el.tagName, text: el.textContent.trim().replace(/\s+/g, ' ').slice(0, 110) }))
  document.querySelectorAll('a,button').forEach((el) => {
    if (!vis(el)) return
    const s = getComputedStyle(el)
    const filled = s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent'
    const t = el.textContent.trim().replace(/\s+/g, ' ')
    const r = el.getBoundingClientRect()
    if (filled && t && t.length < 50 && r.height >= 28) items.push({ y: top(el), kind: 'CTA', text: `${t} [bg ${s.backgroundColor}, ${Math.round(r.width)}×${Math.round(r.height)}]` })
  })
  document.querySelectorAll('img,video,svg').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (vis(el) && r.width >= 160 && r.height >= 120) items.push({ y: top(el), kind: el.tagName.toLowerCase(), text: `${Math.round(r.width)}×${Math.round(r.height)} ${(el.getAttribute('alt') || '').slice(0, 60)}` })
  })
  return { height: document.documentElement.scrollHeight, title: document.title, dir: document.documentElement.dir, lang: document.documentElement.lang, font: getComputedStyle(document.body).fontFamily, items: items.sort((a, b) => a.y - b.y) }
})
writeFileSync(`${out}/${name}-${w}-outline.json`, JSON.stringify(outline, null, 1))
console.log(`${name} ${w}: height=${outline.height} dir=${outline.dir} lang=${outline.lang} font=${outline.font.slice(0, 80)}`)
let last = -1
for (const it of outline.items) {
  if (it.kind === 'svg' || (it.kind === 'img' && it.y === last)) continue
  console.log(`${String(it.y).padStart(6)}  ${it.kind.padEnd(5)} ${it.text}`)
  last = it.y
}
const n = +strips
const total = outline.height
const step = Math.ceil(total / n)
for (let i = 0; i < n; i++) {
  await p.screenshot({ path: `${out}/${name}-${w}-${i + 1}.png`, fullPage: true, clip: { x: 0, y: i * step, width: +w, height: Math.min(step, total - i * step) } })
}
await b.close()
