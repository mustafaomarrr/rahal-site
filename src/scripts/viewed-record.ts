/**
 * Remembers this hotel or eSIM plan page for the homepage's "Recently viewed" row (src/lib/viewed.ts).
 * The page marks itself with data-viewed="hotel|esim"; the title is its heading
 * (or the element marked data-viewed-title) and the place is the city or
 * country its own script filled in. Stays in this browser only. A page the browser only prepared in advance
 * (prerendering) counts once it is really opened.
 */
import { recordViewed } from '../lib/viewed'
import { HOME_PERSONAL } from '../data/home-personal'
import type { ViewedKind } from '../data/home-personal'

export function initViewedRecord() {
  if (!HOME_PERSONAL.on) return
  const root = document.querySelector<HTMLElement>('[data-viewed]')
  if (!root) return
  const kind = root.dataset.viewed as ViewedKind
  const doc = document as Document & { prerendering?: boolean }
  if (doc.prerendering) {
    document.addEventListener('prerenderingchange', () => initViewedRecord(), { once: true })
    return
  }
  // Wait a frame so the page's own script has filled in the city or country.
  requestAnimationFrame(() => {
    const title = (root.querySelector('[data-viewed-title]') ?? root.querySelector('h1'))?.textContent?.replace(/\s+/g, ' ').trim() ?? ''
    const place = root.querySelector('[data-city], [data-country]')?.textContent?.trim() ?? ''
    if (!title) return
    try {
      recordViewed(localStorage, document.documentElement.lang, { kind, href: `${location.pathname}${location.search}`, title, place, at: Date.now() })
    } catch { /* storage off */ }
  })
}
