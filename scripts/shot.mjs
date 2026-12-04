/**
 * Self-check screenshots at the real target size (390px wide by default).
 * Usage:  npm run dev   (in one terminal)
 *         npm run shot  (in another)  →  saves PNGs into ./shots
 * Options (env):
 *   URL=http://localhost:5173   page to check
 *   REDUCED=1                   emulate prefers-reduced-motion
 *   WIDTH=768 HEIGHT=1024       other viewport (default 390×844)
 * First time only: npx playwright install chromium
 *
 * Besides screenshots it checks: horizontal overflow, console errors, touch targets
 * under 48px, visible ✎ placeholders, the h1 accessible name, and the menu + sheets
 * (open, focus inside, Tab stays inside, Esc closes, focus returns).
 * Exit code is 1 if overflow, console errors or broken dialogs are found.
 */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const url = process.env.URL ?? 'http://localhost:5173'
const reduced = process.env.REDUCED === '1'
const width = Number(process.env.WIDTH ?? 390)
const height = Number(process.env.HEIGHT ?? 844)
const touch = width < 1024
mkdirSync('shots', { recursive: true })
const tag = `${width === 390 ? '' : `-${width}`}${reduced ? '-reduced' : ''}`
const shot = (name) => `shots/${name}${tag}.png`

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width, height },
  deviceScaleFactor: 2,
  isMobile: touch,
  hasTouch: touch,
  reducedMotion: reduced ? 'reduce' : 'no-preference',
})
const errors = []
const problems = []
const notes = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
const settle = (ms = 700) => page.waitForTimeout(ms)

await page.goto(url, { waitUntil: 'networkidle' })
await settle(2500) // let intro animations finish
await page.screenshot({ path: shot('01-hero') })

// Scroll through the page in viewport steps so scroll animations fire.
const total = await page.evaluate(() => document.body.scrollHeight)
let i = 2
for (let y = 700; y < total; y += 700) {
  await page.mouse.wheel(0, 700)
  await settle(900)
  await page.screenshot({ path: shot(`${String(i++).padStart(2, '0')}-scroll`) })
}

// ── Static checks (everything has been scrolled into view once) ──────────────
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
if (overflow > 0) problems.push(`horizontal overflow: ${overflow}px`)

const small = await page.evaluate(() =>
  [...document.querySelectorAll('a[href], button, [role="tab"], input, select, textarea')]
    .filter((el) => {
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      const srOnly = el.classList.contains('sr-only') || cs.clipPath === 'inset(50%)'
      return !srOnly && r.width > 1 && r.height > 1 && cs.visibility !== 'hidden' && (r.width < 48 || r.height < 48)
    })
    .map((el) => `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}" ${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)}`),
)
if (small.length) notes.push(`touch targets under 48px (${small.length}):\n    ${small.join('\n    ')}`)

const countPlaceholders = () =>
  page.evaluate(() => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const found = []
    while (w.nextNode()) if (w.currentNode.nodeValue.includes('✎')) found.push(w.currentNode.nodeValue.trim().slice(0, 60))
    return found
  })
const placeholders = await countPlaceholders()
const list = (items) => (items.length ? `\n    ${items.join('\n    ')}` : '')
notes.push(`✎ placeholders on the page: ${placeholders.length}${list(placeholders)}`)

const h1 = await page.locator('h1').first().ariaSnapshot().catch(() => '')
const h1Named = await page.getByRole('heading', { level: 1, name: /\S/ }).count()
if (!h1Named) problems.push('h1 has no accessible name')
else notes.push(`h1 accessible name ✓ ${h1.trim()}`)

// ── Dialog checks ────────────────────────────────────────────────────────────
async function checkDialog(label, openFn, shotName) {
  const opener = await openFn()
  await settle()
  const dialog = page.getByRole('dialog')
  if (!(await dialog.count())) return problems.push(`${label}: dialog did not open`)
  await page.screenshot({ path: shot(shotName) })
  const inSheet = await countPlaceholders()
  if (inSheet.length) notes.push(`${label}: ✎ placeholders while open: ${inSheet.length}${list(inSheet)}`)
  const focusInside = await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))
  if (!focusInside) problems.push(`${label}: focus did not move into the dialog`)
  for (let t = 0; t < 12; t++) await page.keyboard.press('Tab')
  const stillInside = await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))
  if (!stillInside) problems.push(`${label}: Tab escaped the dialog`)
  await page.keyboard.press('Escape')
  await settle()
  if (await dialog.count()) problems.push(`${label}: Esc did not close it`)
  if (opener) {
    const back = await opener.evaluate((el) => el === document.activeElement).catch(() => false)
    if (!back) problems.push(`${label}: focus did not return to the opener`)
  }
  notes.push(`${label}: open ✓ focus ✓ trap ✓ esc ✓`)
}

await page.evaluate(() => window.scrollTo(0, 0))
await settle()

const burger = page.locator('button[aria-controls="site-menu"]')
if (await burger.isVisible()) {
  await checkDialog('menu', async () => (await burger.click(), burger), '20-menu')
}

const heroCta = page.locator('#hero-cta')
await checkDialog('handoff sheet', async () => (await heroCta.click(), heroCta), '21-sheet')

for (const [n, name] of [[0, 'flights'], [2, 'esim']]) {
  const card = page.locator(`#services [data-i="${n}"]`)
  await card.scrollIntoViewIfNeeded()
  await settle(400)
  await checkDialog(`service sheet (${name})`, async () => (await card.click(), card), `22-service-${name}`)
}

// FAQ: switch to the last tab and open its first answer
const tabs = page.getByRole('tab')
await tabs.last().scrollIntoViewIfNeeded()
await tabs.last().click()
await settle(400)
await page.locator('#faq-panel button[aria-expanded]').first().click()
await settle()
await page.locator('#faq').screenshot({ path: shot('23-faq') })

// Sticky CTA (phones/tablets only) should be visible mid-page and hidden at the App section
if (touch) {
await page.locator('#steps').scrollIntoViewIfNeeded()
await page.mouse.wheel(0, 200)
await settle(900)
const stickyVisible = () =>
  page.evaluate(() => [...document.querySelectorAll('.fixed.bottom-0 button')].some((b) => b.getBoundingClientRect().top < innerHeight))
const stickyMid = await stickyVisible()
await page.screenshot({ path: shot('24-sticky') })
await page.locator('#app').scrollIntoViewIfNeeded()
await settle(900)
const stickyEnd = await stickyVisible()
notes.push(`sticky CTA: mid-page ${stickyMid ? 'visible ✓' : 'hidden ✗'}, at App section ${stickyEnd ? 'visible ✗' : 'hidden ✓'}`)
}

await page.evaluate(() => window.scrollTo(0, 0))
await settle()
await page.screenshot({ path: shot('99-full'), fullPage: true })

// ── Report ───────────────────────────────────────────────────────────────────
console.log(`viewport ${width}×${height}${reduced ? ' (reduced motion)' : ''}`)
console.log(overflow > 0 ? `⚠ horizontal overflow: ${overflow}px` : '✓ no horizontal overflow')
console.log(errors.length ? `⚠ console errors:\n${errors.join('\n')}` : '✓ no console errors')
for (const n of notes) console.log(`· ${n}`)
for (const p of problems) console.log(`⚠ ${p}`)
await browser.close()
process.exit(problems.length || errors.length ? 1 : 0)
