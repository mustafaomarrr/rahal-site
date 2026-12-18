/**
 * Pages this browser viewed (hotel and eSIM plan pages) and the visitor's home city, for the homepage's
 * "Welcome back" block. Kept in localStorage only (src/data/home-personal.ts), never sent anywhere.
 * Pure helpers take the storage as an argument so they can be tested.
 */
import { HOME_PERSONAL, VIEWED_KINDS, type ViewedKind } from '../data/home-personal'

export type Viewed = { kind: ViewedKind; href: string; title: string; place: string; at: number }
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

const viewedKey = (lang: string) => `${HOME_PERSONAL.viewedKey}:${lang || 'ar'}`

const isViewed = (v: unknown): v is Viewed => {
  const o = v as Viewed
  return Boolean(o) && o.kind in VIEWED_KINDS && typeof o.href === 'string' && o.href.startsWith('/') && !o.href.startsWith('//') && typeof o.title === 'string' && o.title.length > 0
}

export function readViewed(store: Store, lang: string): Viewed[] {
  try {
    const v = JSON.parse(store.getItem(viewedKey(lang)) ?? '[]')
    return Array.isArray(v) ? v.filter(isViewed).slice(0, HOME_PERSONAL.viewedMax) : []
  } catch {
    return []
  }
}

/** Adds a page to the front of the list; the same page (path) seen again moves up with its newest dates. */
export function recordViewed(store: Store, lang: string, item: Viewed): Viewed[] {
  const path = (h: string) => h.split('?')[0]
  const next = [item, ...readViewed(store, lang).filter((v) => path(v.href) !== path(item.href))].slice(0, HOME_PERSONAL.viewedMax)
  try {
    store.setItem(viewedKey(lang), JSON.stringify(next))
  } catch { /* storage full or off: skip */ }
  return next
}

export function clearViewed(store: Store, lang: string) {
  try {
    store.removeItem(viewedKey(lang))
  } catch { /* storage off */ }
}

/** The city the visitor picked, if it is one of `codes`. */
export function readHomeCity(store: Store, codes: readonly string[]): string | null {
  try {
    const c = store.getItem(HOME_PERSONAL.cityKey)
    return c && codes.includes(c) ? c : null
  } catch {
    return null
  }
}

export function saveHomeCity(store: Store, code: string) {
  try {
    store.setItem(HOME_PERSONAL.cityKey, code)
  } catch { /* storage off */ }
}

/** The departure city of the newest flight search among `hrefs` (recent searches), if it is one of `codes`. */
export function cityFromSearches(hrefs: readonly string[], codes: readonly string[]): string | null {
  for (const h of hrefs) {
    if (!h.includes('/search/flights')) continue
    const from = new URLSearchParams(h.split('?')[1] ?? '').get('from')
    if (from && codes.includes(from)) return from
  }
  return null
}
