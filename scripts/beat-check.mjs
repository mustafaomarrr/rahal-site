// Scrolls the eSIM explainer to each beat and screenshots the sticky stage (QA aid).
import { chromium } from 'playwright'
const w = Number(process.argv[2] ?? 390)
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: w, height: 844 }, isMobile: w < 1024, hasTouch: w < 1024 })
await p.goto('http://localhost:4321/services/esim', { waitUntil: 'load' })
const steps = p.locator('[data-beat-step]')
for (let i = 0; i < 4; i += 2) {
  await steps.nth(i).evaluate((el) => el.scrollIntoView({ block: 'center' }))
  await p.waitForTimeout(900)
  const beat = await p.locator('[data-beat-stage]').getAttribute('data-beat')
  await p.screenshot({ path: `shots/look/beat-${w}-${i}.png` })
  console.log('step', i, '→ stage beat', beat)
}
await b.close()
