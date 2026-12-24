/** The airports' live flights: the rules behind /flights/baghdad-airport and the rest (script: src/scripts/airport.ts). */
import { toLatinDigits } from './digits'

export type Kind = 'dep' | 'arr'
/** What airport/feed.js sends. */
export type FeedStatus = 'scheduled' | 'checkIn' | 'checkInClosed' | 'gateOpen' | 'boarding' | 'finalCall' | 'gateClosed' | 'departed' | 'onTheWay' | 'approaching' | 'landed' | 'delayed' | 'cancelled' | 'diverted'
export type ShownStatus = FeedStatus | 'noUpdate'
export interface Flight { no: string; airline: string; airlineName: string; place: string; placeName: string; at: number; was?: number; moved?: true; status: FeedStatus }
export interface FeedSide { updatedAt: number; liveMin?: number; flights: Flight[] }
export interface Feed { airport: string; error?: string; dep?: FeedSide | null; arr?: FeedSide | null }

const MIN = 60_000
/** Older than this and the page stops saying "live" and stops showing statuses. */
export const LIVE_MIN = 15
/** `liveMin`: a source that renews less often says so itself. */
export const isLive = (updatedAt: number, now: number, liveMin = LIVE_MIN) => now - updatedAt < liveMin * MIN

/** A flight whose time has passed while the source still says "scheduled": we don't know, and we say that. */
export function shownStatus(f: Flight, now: number): ShownStatus {
  // A page left open can be older than the server and meet a word it doesn't know yet.
  const status = f.status in STATUS_TONE ? f.status : 'scheduled'
  return status === 'scheduled' && now - f.at > 5 * MIN ? 'noUpdate' : status
}

export const STATUS_TONE: Record<ShownStatus, 'calm' | 'go' | 'warn' | 'stop'> = {
  scheduled: 'calm', noUpdate: 'calm', checkIn: 'go', checkInClosed: 'warn', gateOpen: 'go', boarding: 'go', finalCall: 'warn', gateClosed: 'warn', departed: 'go', onTheWay: 'go', approaching: 'go', landed: 'go', delayed: 'warn', cancelled: 'stop', diverted: 'stop',
}

/** Flights stay an hour after their time, then leave the list. */
export const upcoming = (flights: Flight[], now: number) => flights.filter((f) => f.at > now - 60 * MIN)

/** Iraq is UTC+3 all year, so no zone data is needed. */
export const iraq = (ms: number) => new Date(ms + 180 * MIN)
export const dayOf = (ms: number) => Math.floor((ms + 180 * MIN) / 86_400_000)
/** → ["3:25", true when it is after noon] */
export function clock(ms: number): [string, boolean] {
  const d = iraq(ms)
  const h = d.getUTCHours()
  return [`${h % 12 || 12}:${String(d.getUTCMinutes()).padStart(2, '0')}`, h >= 12]
}

/** "just now", "3 minutes ago" … {n} is the number; Arabic and Kurdish words per plural form. */
export interface Ago { now: string; one: string; two: string; few: string; many: string }
export function ago(ms: number, now: number, words: Ago): string {
  const n = Math.max(0, Math.floor((now - ms) / MIN))
  const form = n === 0 ? 'now' : n === 1 ? 'one' : n === 2 ? 'two' : n <= 10 ? 'few' : 'many'
  return words[form].replace('{n}', String(n))
}

/** Same letters however people type them: Arabic hamzas, taa marbuta, alef maqsura, Kurdish/Persian yeh and kaf, any digits. */
export const plain = (s: string) =>
  toLatinDigits(s.toLowerCase())
    .normalize('NFKD')
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/[ىیي]/g, 'ي').replace(/ک/g, 'ك')
    .replace(/[\s\-_.،,]+/g, ' ')
    .trim()

/** Matches a flight number with or without its space ("ia601", "IA 601", "601"), a city or an airline. */
export function matches(f: Flight, query: string, names: string): boolean {
  const q = plain(query)
  if (!q) return true
  const no = plain(f.no)
  if (no.replace(/ /g, '').startsWith(q.replace(/ /g, '')) || no.split(' ').some((p) => p.startsWith(q))) return true
  const hay = ` ${plain(names)}`
  // Words are looked for from their start; the Arabic article can be left out ("شارقة" finds "الشارقة").
  return q.split(' ').every((w) => hay.includes(` ${w}`) || hay.includes(` ال${w}`))
}
