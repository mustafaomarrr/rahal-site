/**
 * Side-by-side pairs: each assembled board next to its Mobbin reference (brief §6.2).
 *   node scripts/assemble-compare.mjs [pages=all] [out=docs/design/compare]
 * BASE defaults to the built boards (http://127.0.0.1:4400/design/boards/assemble); BASE=http://127.0.0.1:4410 uses the dev server.
 * References are the local copies in docs/design/refs/ (gitignored, third-party screenshots); so is the output.
 * Each pair shows the reference and the board at the same place in the page (the first screen, or the
 * section the reference shows), at 390 and at 1440.
 */
import { chromium } from 'playwright'
import { mkdirSync, readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const REFS = 'docs/design/refs'
/** page → reference image per width (390 / 1440), where on our page to look, and the caption. */
const PAIRS = {
  home: { ref: { 390: 'assemble/home-booking.webp', 1440: 'assemble/home-booking.webp' }, target: null, label: 'Booking.com · home (iOS)' },
  services: { ref: { 390: 'assemble/services-klarna.webp', 1440: 'assemble/services-klarna.webp' }, target: null, label: 'Klarna · Use Klarna anywhere you shop' },
  flights: { ref: { 390: 'assemble/flights-kayak.webp', 1440: 'assemble/flights-kayak.webp' }, target: null, label: 'KAYAK · flights landing (web)' },
  hotels: { ref: { 390: 'assemble/hotels-expedia.webp', 1440: 'assemble/hotels-expedia.webp' }, target: null, label: 'Expedia · Stays (web)' },
  esim: { ref: { 390: 'holafly/holafly-390-1.png', 1440: 'holafly/holafly-1440-1.png' }, target: null, label: 'Holafly · ما هي شريحة eSIM (team reference)' },
  payments: { ref: { 390: 'assemble/payments-klarna-hero.webp', 1440: 'assemble/payments-klarna-hero.webp' }, target: null, label: 'Klarna · Flexible ways to pay / Pay in 4' },
  'payments-steps': { page: 'payments', ref: { 390: 'assemble/payments-klarna.webp', 1440: 'assemble/payments-klarna.webp' }, target: '#how', label: 'Klarna · How Pay in 4 works' },
  offers: { ref: { 390: 'assemble/offers-booking.webp', 1440: 'assemble/offers-booking.webp' }, target: null, label: 'Booking.com · Offers (iOS)' },
  help: { ref: { 390: 'assemble/help-klarna.webp', 1440: 'assemble/help-klarna.webp' }, target: null, label: 'Klarna · Customer service' },
  app: { ref: { 390: 'assemble/app-revolut-2.webp', 1440: 'assemble/app-revolut.webp' }, target: null, label: 'Revolut · Get the app (web)' },
  guides: { ref: { 390: 'assemble/guides-kayak.webp', 1440: 'assemble/guides-kayak.webp' }, target: null, label: 'KAYAK · Explore destinations (web)' },
  guide: { ref: { 390: 'assemble/guide-tripadvisor.webp', 1440: 'assemble/guide-tripadvisor.webp' }, target: null, label: 'Tripadvisor · Rome guide (web)' },
}

const [which = 'all', out = 'docs/design/compare'] = process.argv.slice(2)
const BASE = process.env.BASE ?? 'http://127.0.0.1:4400/design/boards/assemble'
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
const names = which === 'all' ? Object.keys(PAIRS) : which.split(',')

for (const key of names) {
  const pair = PAIRS[key]
  const page = pair.page ?? key
  for (const w of [390, 1440]) {
    const touch = w < 1024
    const h = touch ? 844 : 900
    // Reduced motion: full-page captures show every section in its final state (the reveal only hides content
    // below the fold until it is scrolled to, and a capture never scrolls).
    const tab = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: touch, hasTouch: touch, reducedMotion: 'reduce' })
    await tab.goto(`${BASE}/${page}.html`, { waitUntil: 'networkidle' })
    await tab.evaluate(() => document.fonts.ready)
    // Lazy images below the fold never load in a full-page capture: load them all first.
    await tab.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager')))
    await tab.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {})
    if (pair.target) {
      await tab.evaluate((sel) => {
        const el = document.querySelector(sel)
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - (document.querySelector('[data-site-header]')?.getBoundingClientRect().height ?? 0))
      }, pair.target)
    }
    await tab.waitForTimeout(600)
    const board = (await tab.screenshot()).toString('base64')
    await tab.close()

    const refPath = resolve(REFS, pair.ref[w])
    if (!existsSync(refPath)) { console.log(`✗ ${key} @${w}: missing reference ${refPath}`); continue }
    const refData = readFileSync(refPath).toString('base64')
    const refType = refPath.endsWith('.png') ? 'image/png' : 'image/webp'
    const H = touch ? 760 : 560
    const sheet = await browser.newPage({ viewport: { width: touch ? 900 : 1900, height: H + 90 }, deviceScaleFactor: 1 })
    await sheet.setContent(`<!doctype html><html><body style="margin:0;background:#f3f7f5;font:14px/1.4 system-ui,sans-serif;color:#003e2b">
      <div style="display:flex;gap:24px;padding:20px;align-items:flex-start;justify-content:center">
        <figure style="margin:0"><figcaption style="margin-bottom:8px;font-weight:600">Reference · ${pair.label}</figcaption>
          <img src="data:${refType};base64,${refData}" style="height:${H}px;width:auto;border:1px solid #dbe4e1;border-radius:8px;background:#fff"></figure>
        <figure style="margin:0"><figcaption style="margin-bottom:8px;font-weight:600">Rahal · ${page} @${w}</figcaption>
          <img src="data:image/png;base64,${board}" style="height:${H}px;width:auto;border:1px solid #dbe4e1;border-radius:8px;background:#fff"></figure>
      </div></body></html>`)
    await sheet.waitForTimeout(200)
    const file = `${out}/${key}-${w}.png`
    await sheet.screenshot({ path: file, fullPage: true })
    await sheet.close()
    console.log(`✓ ${file}`)
  }
}
await browser.close()
