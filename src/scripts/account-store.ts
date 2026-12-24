/**
 * Reads and writes the demo account (src/data/account.ts): settings in this browser, saved travellers in this tab only.
 * Anything that doesn't match the expected shape is dropped, so a stale or hand-edited entry can't break a page.
 */
import { ACCOUNT_KEY, CURRENCIES, MAX_SAVED, NATIONALITIES, NOTIFICATIONS, PHONE_KEY, SAMPLE_TRAVELLERS, TRAVELLERS_KEY, type AccountData, type SavedTraveller } from '../data/account'
import { HOME_PERSONAL } from '../data/home-personal'
import { RECENT_SEARCHES } from '../data/recent-searches'
import { cleanName, validName, validPassport } from '../lib/names'

const DAY = /^\d{4}-\d{2}-\d{2}$/

export const newId = () => Math.random().toString(36).slice(2, 10)

export const fresh = (): AccountData => ({
  currency: CURRENCIES[0],
  notify: Object.fromEntries(NOTIFICATIONS.map((n) => [n.id, n.on])) as AccountData['notify'],
})

/** One stored entry, or null when it isn't a whole traveller. */
export const readTraveller = (x: unknown): SavedTraveller | null => {
  if (!x || typeof x !== 'object') return null
  const o = x as Record<string, unknown>
  const text = (k: string) => (typeof o[k] === 'string' ? (o[k] as string) : '')
  const first = cleanName(text('first'))
  const last = cleanName(text('last'))
  if (!validName(first) || !validName(last) || !DAY.test(text('dob'))) return null
  const nat = (NATIONALITIES as readonly string[]).includes(text('nat')) ? (text('nat') as SavedTraveller['nat']) : NATIONALITIES[0]
  // A passport number and its expiry only make sense together.
  const doc = validPassport(text('passport')) && DAY.test(text('expiry')) ? { passport: text('passport').toUpperCase(), expiry: text('expiry') } : {}
  return { id: text('id').slice(0, 24) || newId(), title: o.title === 'mrs' ? 'mrs' : 'mr', first, last, dob: text('dob'), nat, ...doc }
}

/** The saved travellers. A tab that hasn't changed them yet gets the made-up ones. */
export const loadTravellers = (): SavedTraveller[] => {
  try {
    const raw = sessionStorage.getItem(TRAVELLERS_KEY)
    if (raw === null) return SAMPLE_TRAVELLERS.map((t) => ({ ...t }))
    const list = JSON.parse(raw) as unknown
    return Array.isArray(list) ? list.map(readTraveller).filter((t): t is SavedTraveller => !!t).slice(0, MAX_SAVED) : []
  } catch {
    return []
  }
}
export const saveTravellers = (list: SavedTraveller[]) => {
  try { sessionStorage.setItem(TRAVELLERS_KEY, JSON.stringify(list.slice(0, MAX_SAVED))); return true } catch { return false }
}
/** Adds a traveller or updates the one it matches: same id, or the same name and birth date. Null when the list is full. */
export const putTraveller = (list: SavedTraveller[], t: SavedTraveller): SavedTraveller[] | null => {
  const at = list.findIndex((x) => x.id === t.id || (x.first === t.first && x.last === t.last && x.dob === t.dob))
  if (at >= 0) return list.map((x, i) => (i === at ? { ...t, id: x.id } : x))
  return list.length < MAX_SAVED ? [...list, t] : null
}

export const load = (): AccountData => {
  const base = fresh()
  let raw: unknown
  try { raw = JSON.parse(localStorage.getItem(ACCOUNT_KEY) ?? 'null') } catch { return base }
  if (!raw || typeof raw !== 'object') return base
  const o = raw as Record<string, unknown>
  if ((CURRENCIES as readonly string[]).includes(o.currency as string)) base.currency = o.currency as AccountData['currency']
  if (o.notify && typeof o.notify === 'object') {
    for (const n of NOTIFICATIONS) {
      const v = (o.notify as Record<string, unknown>)[n.id]
      if (typeof v === 'boolean') base.notify[n.id] = v
    }
  }
  // Earlier versions kept travellers in the browser: rewrite the entry without them.
  if ('travellers' in o) save(base)
  return base
}

export const save = (d: AccountData) => {
  try { localStorage.setItem(ACCOUNT_KEY, JSON.stringify(d)); return true } catch { return false }
}

/** Settings, saved travellers (the made-up ones included), and the homepage's recent searches and viewed pages, in every language. */
export const clearAll = () => {
  try {
    const kept = [RECENT_SEARCHES.storageKey, HOME_PERSONAL.viewedKey]
    for (const k of Object.keys(localStorage)) if (kept.some((p) => k.startsWith(`${p}:`))) localStorage.removeItem(k)
  } catch { /* private mode */ }
  try { localStorage.removeItem(ACCOUNT_KEY) } catch { /* private mode */ }
  saveTravellers([])
}

export const phone = () => {
  try { return sessionStorage.getItem(PHONE_KEY) ?? '' } catch { return '' }
}

export const signOut = () => {
  try { sessionStorage.removeItem(PHONE_KEY) } catch { /* private mode */ }
}
