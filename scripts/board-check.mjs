// Board check: waits for live rows, then screenshots the board at the given width.
import { chromium } from 'playwright'
const w = Number(process.argv[2] ?? 390)
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: w, height: 844 }, isMobile: w < 1024, hasTouch: w < 1024 })
await p.goto('http://localhost:4321/', { waitUntil: 'load' })
await p.locator('#board-title').scrollIntoViewIfNeeded()
await p.waitForFunction(() => /[0-9]{2}:[0-9]{2}/.test(document.querySelector('[id^=board-panel]')?.textContent ?? ''), null, { timeout: 20000 }).catch(() => console.log('timeout waiting for rows'))
await p.waitForTimeout(1500)
await p.evaluate(() => window.scrollBy(0, 260))
await p.waitForTimeout(600)
await p.screenshot({ path: `shots/look/board-${w}.png` })
console.log('overflow', await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth))
await b.close()
