/**
 * Reads and writes the demo account kept in this browser (src/data/account.ts). Anything that doesn't match the
 * expected shape is dropped, so a stale or hand-edited entry can't break the account page or checkout.
 * A document number is never written here, even if an old entry carried one.
 */
import { ACCOUNT_KEY, CURRENCIES, DOC_TYPES, MAX_SAVED, NATIONALITIES, NOTIFICATIONS, PHONE_KEY, type AccountData, type SavedTraveller } from '../data/account'

const NAME = /^[A-Za-z][A-Za-z' -]{0,39}$/
const DAY = /^\d{4}-\d{2}-\d{2}$/

export const fresh = (): AccountData => ({
  travellers: [],
  currency: CURRENCIES[0],
  notify: Object.fromEntries(NOTIFICATIONS.map((n) => [n.id, n.on])) as AccountData['notify'],
})

/** Upper-case Latin letters, spaces, hyphens and apostrophes only, as printed on the travel document. */
export const cleanName = (s: string) => s.toUpperCase().replace(/\s+/g, ' ').trim()
export const validName = (s: string) => NAME.test(s)

const traveller = (x: unknown): SavedTraveller | null => {
  if (!x || typeof x !== 'object') return null
  const o = x as Record<string, unknown>
  const first = typeof o.first === 'string' ? cleanName(o.first) : ''
  const last = typeof o.last === 'string' ? cleanName(o.last) : ''
  if (!validName(first) || !validName(last)) return null
  const nat = (NATIONALITIES as readonly string[]).includes(o.nat as string) ? (o.nat as SavedTraveller['nat']) : NATIONALITIES[0]
  const doc = (DOC_TYPES as readonly string[]).includes(o.doc as string) ? (o.doc as SavedTraveller['doc']) : DOC_TYPES[0]
  const dob = typeof o.dob === 'string' && DAY.test(o.dob) ? o.dob : undefined
  return { id: typeof o.id === 'string' && o.id ? o.id.slice(0, 24) : Math.random().toString(36).slice(2, 10), title: o.title === 'mrs' ? 'mrs' : 'mr', first, last, nat, doc, ...(dob ? { dob } : {}) }
}

export const load = (): AccountData => {
  const base = fresh()
  let raw: unknown
  try { raw = JSON.parse(localStorage.getItem(ACCOUNT_KEY) ?? 'null') } catch { return base }
  if (!raw || typeof raw !== 'object') return base
  const o = raw as Record<string, unknown>
  if (Array.isArray(o.travellers)) base.travellers = o.travellers.map(traveller).filter((t): t is SavedTraveller => !!t).slice(0, MAX_SAVED)
  if ((CURRENCIES as readonly string[]).includes(o.currency as string)) base.currency = o.currency as AccountData['currency']
  if (o.notify && typeof o.notify === 'object') {
    for (const n of NOTIFICATIONS) {
      const v = (o.notify as Record<string, unknown>)[n.id]
      if (typeof v === 'boolean') base.notify[n.id] = v
    }
  }
  return base
}

export const save = (d: AccountData) => {
  try { localStorage.setItem(ACCOUNT_KEY, JSON.stringify(d)); return true } catch { return false }
}

export const clearAll = () => {
  try { localStorage.removeItem(ACCOUNT_KEY) } catch { /* private mode */ }
}

export const phone = () => {
  try { return sessionStorage.getItem(PHONE_KEY) ?? '' } catch { return '' }
}

export const signOut = () => {
  try { sessionStorage.removeItem(PHONE_KEY) } catch { /* private mode */ }
}
