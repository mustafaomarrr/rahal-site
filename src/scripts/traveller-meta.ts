/** How a saved traveller is shown: one plain row, on the travellers page and in checkout's picker. */
import type { SavedTraveller } from '../data/account'
import { ageOn, typeOf, type TravellerType } from '../lib/checks'
import { parseDay } from '../lib/day-price'

type Words = { types: Record<TravellerType, string>; w: { expired: string } }

const over = (t: SavedTraveller, now: Date) => { const ends = t.expiry ? parseDay(t.expiry) : null; return !!t.passport && !!ends && ends <= now }

/** The line under the name: adult, child or infant today, the birth date, and a passport that ran out. */
export function travellerMeta(t: SavedTraveller, { types, w }: Words, now = new Date()) {
  const born = parseDay(t.dob)
  return { type: born ? types[typeOf(ageOn(born, now))] : '', born: t.dob.replaceAll('-', '/'), bad: over(t, now) ? w.expired : '' }
}

/** One row, as in Rahal's app: the name, then "adult • 1990/04/12". */
export function fillRow(el: HTMLElement, t: SavedTraveller, words: Words, now = new Date()) {
  const m = travellerMeta(t, words, now)
  const part = (tag: string, text: string) => Object.assign(document.createElement(tag), { textContent: text })
  const dot = () => { const i = part('i', '•'); i.setAttribute('aria-hidden', 'true'); return i }
  el.querySelector('[data-name]')!.textContent = `${t.first} ${t.last}`
  el.querySelector('[data-meta]')!.replaceChildren(
    ...(m.type ? [part('span', m.type), dot()] : []),
    part('bdi', m.born),
    ...(m.bad ? [dot(), part('b', m.bad)] : []),
  )
}
