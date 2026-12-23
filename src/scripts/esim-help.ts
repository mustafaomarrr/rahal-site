/**
 * eSIM help pages (pages/[...lang]/services/esim/help/[topic].astro): open the phone tab named in the
 * address hash (#iphone, #samsung, #pixel, #android), else guess it from the browser (a hint; they can switch).
 * Tab behaviour itself is scripts/tabs.ts.
 */
const group = document.querySelector<HTMLElement>('[data-help-tabs]')
if (group) {
  const map = JSON.parse(document.querySelector('[data-help-ua]')?.textContent ?? '[]') as [string, string][]
  const ua = navigator.userAgent
  const isIpad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1
  const fromHash = location.hash.slice(1)
  const id = map.some(([k]) => k === fromHash) ? fromHash : isIpad ? 'iphone' : map.find(([, re]) => new RegExp(re).test(ua))?.[0]
  // Wait a frame so tabs.ts has wired its click handlers.
  if (id) requestAnimationFrame(() => group.querySelector<HTMLButtonElement>(`[role="tab"][data-pf="${id}"]`)?.click())
}

export {}
