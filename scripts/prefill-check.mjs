// Prefill check on /services/flights: airport tile → origin, route card → destination (QA aid).
import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
await p.goto('http://localhost:4321/services/flights', { waitUntil: 'load' })
await p.waitForTimeout(1500)
await p.locator('[data-plan-origin="EBL"]').first().click()
await p.waitForTimeout(900)
console.log('origin pressed:', await p.locator('#planner [aria-pressed="true"], #planner [aria-checked="true"]').allTextContents())
await p.locator('[data-plan-place="istanbul"]').first().click()
await p.waitForTimeout(900)
console.log('dest field:', (await p.locator('#planner-full-dest').innerText()).replace(/\s+/g, ' '))
console.log('focused:', await p.evaluate(() => document.activeElement?.id))
await p.screenshot({ path: 'shots/look/fl-prefill.png' })
console.log('errors:', errors)
await b.close()
