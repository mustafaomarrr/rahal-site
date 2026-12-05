/**
 * Screenshots and checks for the assemble boards (design/boards/assemble/, built from design/kit).
 *   node scripts/assemble-shots.mjs [pages=home,…] [widths=390,1440] [out=docs/design/assemble]
 * Serves from the built boards (node scripts/serve-design.mjs → http://127.0.0.1:4400) or, with
 *   BASE=http://127.0.0.1:4410, from the kit's dev server (cd design/kit && npx vite).
 * Writes <page>-<w>.png (full page, sticky bar hidden) and <page>-<w>-fold.png (first screen).
 * Checks: overflow (element edges, not just scrollWidth), broken images, console errors,
 * touch targets under 48px, and the busy test on the first screen at 390 (brief §6).
 */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const ALL = 'home,services,flights,hotels,esim,payments,offers,help,app,guides,guide'
const [pages = ALL, widths = '390,1440', out = 'docs/design/assemble'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const BASE = process.env.BASE ?? 'http://127.0.0.1:4400/design/boards/assemble'
const browser = await chromium.launch()
let failed = 0

for (const name of pages.split(',')) {
  for (const w of widths.split(',').map(Number)) {
    const h = w < 1024 ? 844 : 900
    const touch = w < 1024
    // Reduced motion: full-page captures show every section in its final state (the reveal only hides content
    // below the fold until it is scrolled to, and a capture never scrolls).
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: touch ? 2 : 1, isMobile: touch, hasTouch: touch, reducedMotion: 'reduce' })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()}: ${r.url()}`))
    await page.goto(`${BASE}/${name}.html`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(500)
    // Lazy images below the fold never load in a full-page capture: load them all first.
    await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager')))
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {})

    // Busy test (first screen at 390): headings, lines, main actions, other elements above the fold.
    const busy = touch
      ? await page.evaluate(() => {
          const fold = innerHeight
          const header = document.querySelector('[data-site-header]')?.getBoundingClientRect().bottom ?? 0
          const inFold = (el) => {
            const r = el.getBoundingClientRect()
            const cs = getComputedStyle(el)
            return r.width > 0 && r.height > 0 && r.top < fold && r.bottom > header && cs.visibility !== 'hidden' && !el.closest('[data-site-header],[data-sticky],[aria-hidden="true"]')
          }
          const h1 = [...document.querySelectorAll('h1')].filter(inFold).length
          // Parallel actions in one [data-cta-group] (one button per offer code) count once (DF-33).
          const primary = new Set([...document.querySelectorAll('[data-cta]')].filter(inFold).map((el) => el.closest('[data-cta-group]') ?? el)).size
          const sticky = document.querySelector('[data-sticky]')
          const stickyShown = sticky && !sticky.hasAttribute('inert') && sticky.getBoundingClientRect().top < fold
          return { h1, primary, stickyShown: !!stickyShown, handoffs: primary + (stickyShown ? 1 : 0) }
        })
      : null

    const info = await page.evaluate(() => {
      const cw = document.documentElement.clientWidth
      const wide = [...document.querySelectorAll('body *')]
        .filter((el) => {
          const r = el.getBoundingClientRect()
          if (!r.width || getComputedStyle(el).position === 'fixed') return false
          if (el.closest('[data-slot="carousel-content"], [data-overflow-ok]')) return false
          if (!(r.right > cw + 1 || r.left < -1)) return false
          // Content clipped by its own frame (overflow hidden/clip on an ancestor inside the page) can't widen the page.
          for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
            const o = getComputedStyle(p).overflowX
            if (o === 'hidden' || o === 'clip') {
              const pr = p.getBoundingClientRect()
              if (pr.right <= cw + 1 && pr.left >= -1) return false
            }
          }
          return true
        })
        .slice(0, 5)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ').slice(0, 3).join('.')} ${Math.round(el.getBoundingClientRect().left)}→${Math.round(el.getBoundingClientRect().right)}`)
      const small = [...document.querySelectorAll('a[href], button, [role="tab"], input, select, textarea')]
        .filter((el) => {
          const r = el.getBoundingClientRect()
          const cs = getComputedStyle(el)
          const hidden = el.closest('[inert], [aria-hidden="true"]') || cs.visibility === 'hidden'
          const srOnly = el.classList.contains('sr-only') || cs.clipPath === 'inset(50%)'
          return !hidden && !srOnly && r.width > 1 && r.height > 1 && (r.width < 48 || r.height < 48)
        })
        .map((el) => `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 28)}" ${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)}`)
      return {
        overflow: document.documentElement.scrollWidth - cw,
        wide,
        small,
        height: document.documentElement.scrollHeight,
        broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')),
        graphik: document.fonts.check('16px "Graphik Arabic"'),
        sections: document.querySelectorAll('main > section').length,
        placeholders: (document.body.innerText.match(/✎/g) || []).length,
      }
    })

    const base = `${out}/${name}-${w}`
    await page.screenshot({ path: `${base}-fold.png` })
    const hide = await page.addStyleTag({ content: '[data-sticky]{visibility:hidden!important}' })
    await page.waitForTimeout(400) // buttons transition visibility; let the bar's button finish hiding
    await page.screenshot({ path: `${base}.png`, fullPage: true })
    await hide.evaluate((n) => n.remove())

    const bad = info.overflow > 0 || info.wide.length || info.broken.length || errors.length
    if (bad) failed++
    console.log(
      `${bad ? '✗' : '✓'} ${name} @${w}  h=${info.height} sections=${info.sections} overflow=${info.overflow} graphik=${info.graphik} broken=${info.broken.length} errors=${errors.length} small=${info.small.length} ✎=${info.placeholders}` +
        (busy ? `  busy: h1=${busy.h1} main=${busy.primary} sticky=${busy.stickyShown} hand-offs=${busy.handoffs}` : '')
    )
    for (const s of info.wide) console.log('   ↔', s)
    for (const s of info.broken) console.log('   ✗ img', s)
    for (const s of info.small.slice(0, 8)) console.log('   ◦ small', s)
    for (const e of errors.slice(0, 5)) console.log('   ⚠', e.slice(0, 180))
    await page.close()
  }
}
await browser.close()
process.exit(failed ? 1 : 0)
