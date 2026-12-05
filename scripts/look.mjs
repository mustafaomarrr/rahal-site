/**
 * Quick visual check used in the page-building loop.
 *   node scripts/look.mjs <path> [--w=390] [--h=844] [--full] [--name=x] [--reduced]
 *        [--click=<css selector>] [--scroll=<px|#id>] [--wait=ms] [--base=http://localhost:4321]
 * Saves shots/look/<name>.png and prints console errors, horizontal overflow and JS loaded.
 */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const args = process.argv.slice(2)
// Accepts "en/app" or "/en/app"; "home" or nothing means "/". (Git Bash rewrites a bare "/" arg.)
const rawPath = args.find((a) => !a.startsWith('--')) ?? '/'
const path = rawPath === 'home' || /^[A-Z]:/i.test(rawPath) ? '/' : rawPath.startsWith('/') ? rawPath : `/${rawPath}`
const opt = (k, d) => args.find((a) => a.startsWith(`--${k}=`))?.split('=').slice(1).join('=') ?? (args.includes(`--${k}`) ? true : d)
const w = Number(opt('w', 390))
const h = Number(opt('h', w >= 1024 ? 800 : 844))
const base = opt('base', 'http://localhost:4321')
const name = opt('name', `${path.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || 'home'}-${w}`)
mkdirSync('shots/look', { recursive: true })

const browser = await chromium.launch()
const touch = w < 1024
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: touch, hasTouch: touch, reducedMotion: opt('reduced') ? 'reduce' : 'no-preference' })
const errors = []
let jsBytes = 0
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('response', async (r) => {
  if (r.request().resourceType() === 'script' && r.url().startsWith(base)) jsBytes += Number(r.headers()['content-length'] ?? (await r.body().catch(() => Buffer.alloc(0))).length)
})
await page.goto(base + path, { waitUntil: 'load', timeout: 120000 })
await page.waitForTimeout(Number(opt('wait', 900)))
const scroll = opt('scroll', null)
if (scroll) {
  if (String(scroll).startsWith('#')) await page.locator(scroll).scrollIntoViewIfNeeded()
  else await page.evaluate((y) => window.scrollTo(0, y), Number(scroll))
  await page.waitForTimeout(2400)
}
const click = opt('click', null)
if (click) {
  await page.locator(click).first().click()
  await page.waitForTimeout(800)
}
await page.screenshot({ path: `shots/look/${name}.png`, fullPage: Boolean(opt('full')) })
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
console.log(`shots/look/${name}.png  ${w}×${h}  overflow=${overflow}px  js≈${Math.round(jsBytes / 1024)}KB (dev, unminified)  errors=${errors.length}`)
for (const e of errors.slice(0, 8)) console.log('  ⚠', e.slice(0, 200))
await browser.close()
