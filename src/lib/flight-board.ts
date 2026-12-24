/**
 * Baghdad airport widget (FlightWidget.astro): the maths and the markup. The page builds its first view with these
 * functions and src/scripts/flight-board.ts keeps it current with the same ones, so both always look the same.
 * Everything from the site (copy, airline names and logos, city names, links) comes in `ctx`, printed once as JSON.
 * No icon data is imported here: the caller passes its own icon function.
 */
import type { FlightRow, FlightStatus, SampleFlight } from '../data/flight-board'
import type { IconName } from './icons'

type Unit = { one: string; two: string; few: string; many: string }
export interface BoardCopy {
  leaves: string; lands: string; gate: string; terminal: string; time: string; was: string; now: string
  am: string; pm: string; hour: string; minute: Unit
  status: Record<FlightStatus, string>
}
export interface BoardCtx {
  copy: BoardCopy
  /** airline id → [name, logo url or ''] */
  airlines: Record<string, [string, string]>
  /** place code → name in the page's language */
  places: Record<string, string>
  /** place code → the button for that city: [label, href, fare or ''] */
  offers: Record<string, [string, string, string]>
  /** place code → its photo: [address, where the landmark sits from the left edge, 0 to 1] */
  photos: Record<string, [string, number]>
}
export type IconFn = (name: IconName, cls?: string) => string

export const STATUS_LOOK: Record<FlightStatus, { icon: IconName; tone: 'calm' | 'go' | 'warn' | 'stop' }> = {
  onTime: { icon: 'checkCircle', tone: 'calm' },
  boarding: { icon: 'ticket', tone: 'go' },
  gateClosed: { icon: 'lock', tone: 'calm' },
  delayed: { icon: 'clock', tone: 'warn' },
  departed: { icon: 'takeoff', tone: 'calm' },
  landed: { icon: 'landing', tone: 'calm' },
  baggage: { icon: 'suitcase', tone: 'go' },
  cancelled: { icon: 'xCircle', tone: 'stop' },
}

const MIN = 60_000
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

/** When it really leaves or lands: the new time if it moved. */
export const realTime = (f: FlightRow) => Date.parse(f.newAt ?? f.at)
export const minutesTo = (f: FlightRow, now: number) => Math.ceil((realTime(f) - now) / MIN)
/** Order on the board: the time you'd read on it, so a delayed flight moves down to its new time. */
export const byTime = (a: FlightRow, b: FlightRow) => realTime(a) - realTime(b)

/** Sample flights as real rows: `base` fixes their times, `now` decides what each one is doing. */
export function sampleRows(sample: SampleFlight[], base: number, now: number): FlightRow[] {
  const start = Math.ceil(base / (5 * MIN)) * 5 * MIN
  return sample.map((s) => {
    const { in: inMin, late, cancelled, kind, ...rest } = s
    const t = start + inMin * MIN
    const left = (t - now) / MIN
    const row = { ...rest, at: new Date(t - (late ?? 0) * MIN).toISOString(), ...(late ? { newAt: new Date(t).toISOString() } : {}) }
    const waiting = late ? 'delayed' : 'onTime'
    if (kind === 'dep') return { ...row, kind, status: cancelled ? 'cancelled' : left <= 0 ? 'departed' : left <= 15 ? 'gateClosed' : left <= 45 ? 'boarding' : waiting }
    return { ...row, kind, status: cancelled ? 'cancelled' : left <= -10 ? 'baggage' : left <= 0 ? 'landed' : waiting }
  })
}

/** Flights still worth showing, in order: departures leave the row 5 minutes after take-off, arrivals after 40. */
export const boardRows = (all: FlightRow[], kind: FlightRow['kind'], now: number, max: number) =>
  all.filter((f) => f.kind === kind && minutesTo(f, now) > (kind === 'dep' ? -5 : -40)).sort(byTime).slice(0, max)

/** The flight to open with: the next one that is really going to leave or land. */
export const nextFlight = (rows: FlightRow[], now: number) => Math.max(0, rows.findIndex((f) => f.status !== 'cancelled' && minutesTo(f, now) > 0))

/** Baghdad has no summer time (UTC+3), so no zone data is needed. → ["3:25", "م"] */
export function clockParts(ms: number, c: BoardCopy): [string, string] {
  const d = new Date(ms + 180 * MIN)
  const h = d.getUTCHours()
  return [`${h % 12 || 12}:${String(d.getUTCMinutes()).padStart(2, '0')}`, h < 12 ? c.am : c.pm]
}

/** 38 → ["38", "دقيقة"], 85 → ["1:25", "ساعة"] */
export function countdown(min: number, c: BoardCopy): [string, string] {
  if (min >= 60) return [`${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`, c.hour]
  const u = c.minute
  return [String(min), min === 1 ? u.one : min === 2 ? u.two : min <= 10 ? u.few : u.many]
}

export const flightId = (f: FlightRow) => `${f.kind}-${f.code}-${f.at}`
const cityOf = (f: FlightRow, ctx: BoardCtx) => ctx.places[f.place] ?? f.placeName ?? f.place

/** What sits under a flight's photo while it is closed: its time and city, and a word when something changed. */
export function capHtml(f: FlightRow, ctx: BoardCtx, late = false): string {
  const c = ctx.copy
  const [clock] = clockParts(late ? Date.parse(f.at) : realTime(f), c)
  const word = late || f.status === 'onTime' ? '' : `<span class="fw-word is-${STATUS_LOOK[f.status].tone}">${esc(c.status[f.status])}</span>`
  return `<span class="fw-clock">${esc(clock)}</span><span class="fw-city">${esc(cityOf(f, ctx))}</span>${word}`
}

/** What sits under the open flight's photo. `late`: the feed is old, so only scheduled times are safe to show. */
export function infoHtml(f: FlightRow, ctx: BoardCtx, icon: IconFn, now: number, late = false): string {
  const c = ctx.copy
  const left = minutesTo(f, now)
  const look = STATUS_LOOK[f.status]
  const [airline, logo] = ctx.airlines[f.airline] ?? [f.airline, '']
  const [clock, half] = clockParts(late ? Date.parse(f.at) : realTime(f), c)
  const was = f.newAt && !late ? clockParts(Date.parse(f.at), c)[0] : ''
  const waiting = !late && left > 0 && f.status !== 'cancelled'
  const [n, unit] = waiting ? countdown(left, c) : [clock, half]
  const dep = f.kind === 'dep'
  const spot = dep ? f.gate : f.terminal
  return `<div class="fw-main">
    <p class="fw-place">${esc(cityOf(f, ctx))}</p>
    <p class="fw-line">${logo ? `<img src="${esc(logo)}" alt="${esc(airline)}" width="24" height="24" decoding="async">` : ''}<bdi>${esc(f.code)}</bdi>${spot ? ` <span class="fw-spot">${esc(dep ? c.gate : c.terminal)} <b>${esc(spot)}</b></span>` : ''}</p>
    ${late ? '' : `<p class="fw-line is-${look.tone}">${icon(look.icon, 'size-4')}${esc(c.status[f.status])}</p>`}
  </div>
  <div class="fw-when${f.status === 'cancelled' ? ' is-off' : ''}">
    <p class="fw-label">${esc(waiting ? (dep ? c.leaves : c.lands) : c.time)}</p>
    <p class="fw-big"><b>${esc(n)}</b> <span>${esc(unit)}</span></p>
    ${waiting ? `<p class="fw-label">${was ? `<s><span class="sr-only">${esc(c.was)} </span>${esc(was)}</s> ` : ''}<span class="fw-clock">${esc(clock)}</span> ${esc(half)}</p>` : ''}
  </div>`
}

/** The way to buy, on the open photo: that city's flights on Rahal, with the fare when there is one. */
export function goHtml(f: FlightRow, ctx: BoardCtx, icon: IconFn): string {
  const o = ctx.offers[f.place]
  if (!o) return ''
  return `<a class="fw-go btn btn-primary" href="${esc(o[1])}" aria-label="${esc(`${o[0]} ${o[2]}`.trim())}"><span>${esc(o[2] || o[0])}</span>${icon('arrowForward', 'size-5')}</a>`
}

/** One flight: its city's photo with its facts underneath. The open one is wide, the rest are slim. */
export function sliceHtml(f: FlightRow, open: boolean, ctx: BoardCtx, icon: IconFn, now: number, late = false): string {
  const [src, focus] = ctx.photos[f.place] ?? ['', 0.5]
  const [clock, half] = clockParts(late ? Date.parse(f.at) : realTime(f), ctx.copy)
  const word = late ? '' : `، ${ctx.copy.status[f.status]}`
  return `<li class="fw-slice${open ? ' is-open' : ''}${f.status === 'cancelled' ? ' is-off' : ''}" style="--fx:${focus}">
    <button type="button" data-flight="${esc(flightId(f))}" aria-pressed="${open}" aria-label="${esc(`${cityOf(f, ctx)}، ${clock} ${half}${word}`)}">
      <span class="fw-pic">${src ? `<img src="${esc(src)}" alt="" width="640" height="400" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : icon('plane', 'size-6')}</span>
      <span class="fw-cap" aria-hidden="true">${capHtml(f, ctx, late)}</span>
    </button>
    <div class="fw-info">${infoHtml(f, ctx, icon, now, late)}</div>
    ${goHtml(f, ctx, icon)}
  </li>`
}
