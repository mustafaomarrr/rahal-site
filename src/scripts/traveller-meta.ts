/** How a saved traveller is shown: a row on the travellers page, a round face (src/components/astro/Person.astro) at checkout. */
import type { SavedTraveller } from '../data/account'
import { ageOn, typeOf, type TravellerType } from '../lib/checks'
import { parseDay } from '../lib/day-price'

type Words = { nat: Record<string, string>; types: Record<TravellerType, string>; w: { passport: string; noPassport: string; expired: string } }

const over = (t: SavedTraveller, now: Date) => { const ends = t.expiry ? parseDay(t.expiry) : null; return !!t.passport && !!ends && ends <= now }

/** The line under the name: adult, child or infant today · the passport's last three. The flag says the nationality. */
export function travellerMeta(t: SavedTraveller, { types, w }: Pick<Words, 'types' | 'w'>, now = new Date()) {
  const born = parseDay(t.dob)
  const doc = !t.passport ? w.noPassport : over(t, now) ? w.expired : w.passport.replace('{n}', `\u2066•••${t.passport.slice(-3)}\u2069`)
  return [born ? types[typeOf(ageOn(born, now))] : '', doc].filter(Boolean).join(' · ')
}

export const initials = (t: Pick<SavedTraveller, 'first' | 'last'>) => `${t.first.charAt(0)}${t.last.charAt(0)}`

/** Fills one person; `line` replaces the usual line (why they can't be picked, for example). */
export function fillPerson(el: HTMLElement, t: SavedTraveller, words: Words, line?: string, now = new Date()) {
  const $ = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!
  $('[data-initials]').textContent = initials(t)
  $('[data-name]').textContent = `${t.first} ${t.last}`
  const flag = $<HTMLImageElement>('[data-flag]')
  flag.src = `/flags/${t.nat.toLowerCase()}.svg`
  flag.alt = words.nat[t.nat] ?? ''
  const meta = $('[data-meta]')
  meta.textContent = line ?? travellerMeta(t, words, now)
  meta.classList.toggle('is-bad', !line && over(t, now))
}

/** One row of the travellers page, as in Rahal's app: the name, then "adult • 1990/04/12". A passport that ran out is said too. */
export function fillRow(el: HTMLElement, t: SavedTraveller, { types, w }: { types: Words['types']; w: { expired: string } }, now = new Date()) {
  const born = parseDay(t.dob)
  const part = (tag: string, text: string) => Object.assign(document.createElement(tag), { textContent: text })
  const dot = () => { const i = part('i', '•'); i.setAttribute('aria-hidden', 'true'); return i }
  el.querySelector('[data-name]')!.textContent = `${t.first} ${t.last}`
  el.querySelector('[data-meta]')!.replaceChildren(
    ...(born ? [part('span', types[typeOf(ageOn(born, now))]), dot()] : []),
    part('bdi', t.dob.replaceAll('-', '/')),
    ...(over(t, now) ? [dot(), part('b', w.expired)] : []),
  )
}
