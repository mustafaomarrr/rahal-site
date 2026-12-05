/**
 * "One hand-off at a time" on the assemble boards (DF-25, DF-30), at every scroll position.
 *   node scripts/assemble-cta-check.mjs [pages=all] [sizes=390x844,768x1024,1440x900,360x740,390x664]
 * A main button ([data-cta]) counts when any part of it is on screen below a sticky header; buttons inside one
 * [data-cta-group] (one per offer code) count once. The phone bar counts while it is shown (not inert, on screen);
 * the header button counts while it is visible. Exits 1 if any position shows more than one, or none.
 */
import { chromium } from 'playwright'

const ALL = 'home,services,flights,hotels,esim,payments,offers,help,app,guides,guide'
const [pages = ALL, sizes = '390x844,768x1024,1440x900,360x740,390x664'] = process.argv.slice(2)
const BASE = process.env.BASE ?? 'http://127.0.0.1:4400/design/boards/assemble'
const browser = await chromium.launch()
let bad = 0

for (const name of (pages === 'all' ? ALL : pages).split(',')) {
  for (const size of sizes.split(',')) {
    const [w, h] = size.split('x').map(Number)
    const p = await browser.newPage({ viewport: { width: w, height: h }, isMobile: w < 1024, hasTouch: w < 1024 })
    await p.goto(`${BASE}/${name}.html`, { waitUntil: 'networkidle' })
    await p.waitForTimeout(400)
    const H = await p.evaluate(() => document.documentElement.scrollHeight)
    let worst = 0
    let gaps = 0
    const doubles = []
    for (let y = 0; y < H; y += 101) {
      await p.evaluate((v) => window.scrollTo(0, v), y)
      await p.waitForTimeout(380) // the bar slides in 300ms
      const seen = await p.evaluate(() => {
        const visible = (el) => {
          if (!el) return false
          const cs = getComputedStyle(el)
          const r = el.getBoundingClientRect()
          return cs.display !== 'none' && cs.visibility !== 'hidden' && r.height > 0 && r.width > 0
        }
        const head = document.querySelector('[data-site-header]')
        const pos = head ? getComputedStyle(head).position : ''
        const headBottom = head && (pos === 'sticky' || pos === 'fixed') ? head.getBoundingClientRect().bottom : 0
        const out = new Set()
        for (const el of document.querySelectorAll('[data-cta]')) {
          if (el.closest('[data-sticky], [data-site-header], [role="dialog"]')) continue
          const r = el.getBoundingClientRect()
          if (!(visible(el) && r.top <= innerHeight - 1 && r.bottom >= headBottom + 1)) continue
          const group = el.closest('[data-cta-group]')
          out.add(group ? 'group' : 'main:' + el.textContent.trim().slice(0, 16))
        }
        const bar = document.querySelector('[data-sticky]')
        if (visible(bar) && !bar.hasAttribute('inert') && bar.getBoundingClientRect().top < innerHeight - 4) out.add('sticky')
        const hc = document.querySelector('[data-header-cta]')
        if (visible(hc) && !hc.closest('[aria-hidden="true"]')) out.add('header')
        // An alternative action on screen ([data-cta-quiet], the store links) covers a position without counting as a hand-off.
        if (!out.size && [...document.querySelectorAll('[data-cta-quiet]')].some((el) => { const r = el.getBoundingClientRect(); return visible(el) && r.top <= innerHeight - 1 && r.bottom >= headBottom + 1 })) out.add('alternative')
        return [...out]
      })
      worst = Math.max(worst, seen.length)
      if (seen.length === 0) gaps++
      if (seen.length > 1) doubles.push(`y=${y}: ${seen.join(' + ')}`)
    }
    const ok = worst === 1 && gaps === 0
    if (!ok) bad++
    console.log(`${ok ? '✓' : '✗'} ${name} ${size}: most at once = ${worst}${gaps ? `, none at ${gaps} positions` : ''}`)
    for (const d of doubles.slice(0, 4)) console.log('   ', d)
    await p.close()
  }
}
await browser.close()
process.exit(bad ? 1 : 0)
