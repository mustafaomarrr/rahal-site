// Installments widget: 3 → 10 months re-splits the schedule and updates the live label (QA aid).
import { chromium } from 'playwright'
const path = process.argv[2] ?? '/services/payments'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
await p.goto('http://localhost:4321' + path, { waitUntil: 'load' })
const w = p.locator('[data-installments]').first()
await w.scrollIntoViewIfNeeded()
console.log('start segments:', await w.locator('[data-chips] > li').count())
await w.locator('[data-months="10"]').click()
await p.waitForTimeout(900)
console.log('after 10:', await w.locator('[data-chips] > li').count(), '| live:', await w.locator('[data-months-label]').textContent(), '| pressed:', await w.locator('[aria-pressed="true"]').textContent())
await w.screenshot({ path: 'shots/look/installments-10.png' })
console.log('errors:', errors)
await b.close()
