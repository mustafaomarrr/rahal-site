/**
 * eSIM install guide (pages/[...lang]/services/esim/install.astro).
 * - Picks the phone tab from the browser (a hint; the person can switch).
 * - Keeps the phone tabs of "Install" and "When you land" on the same phone.
 * Tab behaviour itself is scripts/tabs.ts.
 */
const groups = [...document.querySelectorAll<HTMLElement>('[data-ins-group]')]
let syncing = false

function pick(id: string, except?: HTMLElement) {
  syncing = true
  for (const g of groups) {
    if (g === except) continue
    g.querySelector<HTMLButtonElement>(`[role="tab"][data-pf="${id}"]`)?.click()
  }
  syncing = false
}

for (const g of groups) {
  g.addEventListener('click', (e) => {
    if (syncing) return
    const tab = (e.target as HTMLElement).closest<HTMLElement>('[role="tab"][data-pf]')
    if (tab && tab.closest('[data-ins-group]') === g) pick(tab.dataset.pf!, g)
  })
}

const map = JSON.parse(document.querySelector('[data-ins-ua]')?.textContent ?? '[]') as [string, string][]
const ua = navigator.userAgent
const isIpad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1
const hit = isIpad ? 'iphone' : map.find(([, re]) => re && new RegExp(re).test(ua))?.[0]
// Wait a frame so tabs.ts has wired its click handlers.
if (hit) requestAnimationFrame(() => pick(hit))

export {}
