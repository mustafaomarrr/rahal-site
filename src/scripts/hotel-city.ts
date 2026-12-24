/**
 * /search/hotels is built once, with Istanbul's hotels. For any other city this refills the same eight rows, map pins
 * and map cards (every data-h-* part) before the rest of the page script starts. Loaded only when it is needed.
 */
import { flatSpots, hotelCard, hotelsIn, type HotelWords } from '../lib/hotels'
import type { Locale } from '../lib/i18n'
import { starsLabel } from '../lib/stars'

/** False when the city has no hotels: the page then shows its empty state. */
export function showCity(root: HTMLElement, city: string, locale: Locale, words: HotelWords): boolean {
  const cards = hotelsIn(city).map((h) => hotelCard(h, locale, words))
  const spots = flatSpots(cards.map((c) => c.h))
  const parts = (attr: string) => [...root.querySelectorAll<HTMLElement>(`[${attr}]`)]
  const each = (box: HTMLElement, sel: string, fn: (el: HTMLElement) => void) => box.querySelectorAll<HTMLElement>(sel).forEach(fn)

  const fill = (box: HTMLElement, i: number) => {
    const c = cards[i]
    if (!c) return box.remove()
    const stars = c.h.stars ?? 0
    each(box, '[data-h-name]', (el) => (el.textContent = c.name))
    each(box, '[data-h-place]', (el) => (el.textContent = c.place))
    each(box, '[data-h-metro]', (el) => {
      el.textContent = c.metro
      el.hidden = !c.metro
    })
    each(box, '[data-h-stars]', (el) => {
      el.hidden = !stars
      el.setAttribute('aria-label', starsLabel(locale, stars))
      ;[...el.children].forEach((s, n) => ((s as HTMLElement).hidden = n >= stars))
    })
    each(box, '[data-h-opt]', (el) => (el.hidden = !c.opts.split(' ').includes(el.dataset.hOpt!)))
    each(box, '[data-h-say]', (el) => el.setAttribute('aria-label', `${el.dataset.hSay} ${c.name}`))
    each(box, 'a[data-detail]', (el) => el.setAttribute('href', el.getAttribute('href')!.replace(/\/hotel\/\d+/, `/hotel/${c.h.n}`)))
  }

  for (const row of parts('data-item')) {
    const i = Number(row.dataset.i)
    fill(row, i)
    const c = cards[i]
    if (!c) continue
    Object.assign(row.dataset, { base: c.h.price, tax: c.h.tax, km: c.h.km, rec: c.rec, stars: c.h.stars ?? '', opts: c.opts, cmpName: c.name, cmp: JSON.stringify(c.cmp) })
  }
  parts('data-mini').forEach((el) => fill(el, Number(el.dataset.mini)))
  for (const pin of parts('data-pin')) {
    const i = Number(pin.dataset.pin)
    const c = cards[i]
    if (!c) {
      pin.remove()
      continue
    }
    pin.dataset.at = JSON.stringify(c.h.at)
    pin.dataset.name = c.name
    pin.style.left = `${spots[i].x}%`
    pin.style.top = `${spots[i].y}%`
  }
  // Recommended first, as the built page has them.
  for (const attr of ['item', 'mini'] as const) {
    const order = (el: HTMLElement) => cards[Number(attr === 'item' ? el.dataset.i : el.dataset.mini)].rec
    parts(`data-${attr}`).sort((a, b) => order(a) - order(b)).forEach((el) => el.parentElement!.append(el))
  }
  return cards.length > 0
}
