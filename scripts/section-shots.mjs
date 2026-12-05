/**
 * One screenshot per page section (design-review aid for docs/design/).
 *   node scripts/section-shots.mjs <path|home> <width> <outDir> [name]
 * Captures the header, every top-level <section> inside <main>, and the footer, each clipped
 * from a full-page render (so sticky bars don't cover content). Prints an index of
 * file → section id / first heading.
 */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const pos = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const [raw = 'home', w = '390', out = 'docs/design/shots/current', nameArg] = pos
const path = raw === 'home' || /^[A-Z]:/i.test(raw) ? '/' : raw.startsWith('/') ? raw : `/${raw}`
const name = nameArg ?? (path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '-'))
mkdirSync(out, { recursive: true })

const b = await chromium.launch()
const touch = +w < 1024
const p = await b.newPage({ viewport: { width: +w, height: touch ? 844 : 800 }, isMobile: touch, hasTouch: touch })
await p.goto('http://localhost:4321' + path, { waitUntil: 'load', timeout: 120000 })
const H = await p.evaluate(() => document.documentElement.scrollHeight)
for (let y = 0; y < H; y += 400) {
  await p.evaluate((v) => window.scrollTo(0, v), y)
  await p.waitForTimeout(120)
}
await p.evaluate(() => window.scrollTo(0, 0))
await p.waitForTimeout(1500)

const boxes = await p.evaluate(() => {
  const els = [
    document.querySelector('body > header, header'),
    ...document.querySelectorAll('main section'),
    document.querySelector('body > footer, footer'),
  ].filter((el, i, a) => el && a.indexOf(el) === i && !el.parentElement.closest('main section'))
  return els.map((el) => {
    const r = el.getBoundingClientRect()
    const h = el.querySelector('h1, h2, h3')
    return { x: 0, y: Math.round(r.top + window.scrollY), height: Math.round(r.height), tag: el.tagName.toLowerCase(), id: el.id || el.getAttribute('aria-labelledby') || '', heading: (h?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 70) }
  })
})

let i = 0
for (const box of boxes) {
  if (box.height < 8) continue
  i++
  const file = `${out}/${name}-${w}-${String(i).padStart(2, '0')}.png`
  await p.screenshot({ path: file, fullPage: true, clip: { x: 0, y: box.y, width: +w, height: Math.min(box.height, 6000) } })
  console.log(`${file.split('/').pop()}  ${box.tag}${box.id ? '#' + box.id : ''}  h=${box.height}  “${box.heading}”`)
}
await b.close()
