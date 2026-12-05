/**
 * Full-page screenshot cut into readable strips (QA aid).
 *   node scripts/strips.mjs <path|home> [width=390] [strips=4] [name] [--reduced]
 * Scrolls the page first so reveals and lazy images settle. Saves shots/look/<name>-<n>.png.
 */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
const pos = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const reduced = process.argv.includes('--reduced')
const [raw = 'home', w = '390', strips = '4', nameArg] = pos
const path = raw === 'home' || /^[A-Z]:/i.test(raw) ? '/' : raw.startsWith('/') ? raw : `/${raw}`
const name = nameArg ?? `${path.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || 'home'}-${w}`
mkdirSync('shots/look', { recursive: true })
const b = await chromium.launch()
const touch = +w < 1024
const p = await b.newPage({ viewport: { width: +w, height: 900 }, isMobile: touch, hasTouch: touch, reducedMotion: reduced ? 'reduce' : 'no-preference' })
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
p.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
await p.goto('http://localhost:4321' + path, { waitUntil: 'load', timeout: 120000 })
const H = await p.evaluate(() => document.documentElement.scrollHeight)
for (let y = 0; y < H; y += 500) { await p.evaluate((v) => window.scrollTo(0, v), y); await p.waitForTimeout(150) }
await p.evaluate(() => window.scrollTo(0, 0))
await p.waitForTimeout(1800)
const total = await p.evaluate(() => document.documentElement.scrollHeight)
const n = +strips
const step = Math.ceil(total / n)
for (let i = 0; i < n; i++) {
  await p.screenshot({ path: `shots/look/${name}-${i + 1}.png`, fullPage: true, clip: { x: 0, y: i * step, width: +w, height: Math.min(step, total - i * step) } })
}
const overflow = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
console.log(`${name}: height=${total} strips=${n} overflow=${overflow}px errors=${errors.length}`)
for (const e of errors.slice(0, 6)) console.log('  ⚠', e.slice(0, 200))
await b.close()
