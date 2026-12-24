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
  /** The widget's own airport, in the page's language */
  home: string
  /** airline id → [name, logo url or ''] */
  airlines: Record<string, [string, string]>
  /** place code → name in the page's language */
  places: Record<string, string>
  /** place code → the button for that city: [label, href, fare or ''] */
  offers: Record<string, [string, string, string]>
  /** place code → rough minutes in the air, to place the plane on an arrival's line */
  air: Record<string, number>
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
/** A filled plane, nose up (outline of the site's own plane icon). */
const PLANE = 'M235.58,128.84,160,91.06V48a32,32,0,0,0-64,0V91.06L20.42,128.84A8,8,0,0,0,16,136v32a8,8,0,0,0,9.57,7.84L96,161.76v18.93L82.34,194.34A8,8,0,0,0,80,200v32a8,8,0,0,0,11,7.43l37-14.81,37,14.81A8,8,0,0,0,176,232V200a8,8,0,0,0-2.34-5.66L160,180.69V161.76l70.43,14.08A8,8,0,0,0,240,168V136A8,8,0,0,0,235.58,128.84Z'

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

/** The open flight. `late`: the feed is old, so only scheduled times are safe to show. */
export function leadHtml(f: FlightRow, ctx: BoardCtx, icon: IconFn, now: number, late = false): string {
  const c = ctx.copy
  const left = minutesTo(f, now)
  const look = STATUS_LOOK[f.status]
  const word = c.status[f.status]
  const [airline, logo] = ctx.airlines[f.airline] ?? [f.airline, '']
  const [clock, half] = clockParts(late ? Date.parse(f.at) : realTime(f), c)
  const was = f.newAt && !late ? clockParts(Date.parse(f.at), c)[0] : ''
  const waiting = !late && left > 0 && f.status !== 'cancelled'
  const [n, unit] = waiting ? countdown(left, c) : ['', '']
  const city = cityOf(f, ctx)
  const dep = f.kind === 'dep'
  // How far along the line the plane is: at the gate until it leaves; an arrival is wherever its time left puts it.
  const air = ctx.air[f.place] ?? 120
  const along = dep ? (left > 0 ? 0 : 0.12) : left <= 0 ? 1 : Math.max(0, Math.min(0.94, 1 - left / air))
  const time = `<span class="fw-clock">${esc(clock)}</span> <span class="fw-half">${esc(half)}</span>${was ? ` <s class="fw-was"><span class="sr-only">${esc(c.was)} </span>${esc(was)}</s>` : ''}`
  const homeEnd = [ctx.home, time]
  const farEnd = [city, `<bdi class="fw-code">${esc(f.place)}</bdi>`]
  const [a, b] = dep ? [homeEnd, farEnd] : [farEnd, homeEnd]
  const spot = dep ? f.gate : f.terminal
  return `<div class="fw-count">
    <p class="fw-label">${esc(waiting ? (dep ? c.leaves : c.lands) : late ? c.time : city)}</p>
    <p class="fw-big">${waiting ? `<b>${esc(n)}</b> <span>${esc(unit)}</span>` : late ? `<b>${esc(clock)}</b> <span>${esc(half)}</span>` : `<strong class="is-${look.tone}">${esc(word)}</strong>`}</p>
  </div>
  <div class="fw-gate">
    <p class="fw-label">${esc(dep ? c.gate : c.terminal)}</p>
    <p class="fw-big"><b>${spot ? esc(spot) : '<span aria-hidden="true">–</span>'}</b></p>
  </div>
  <div class="fw-route${f.status === 'cancelled' ? ' is-off' : ''}">
    <p class="fw-flight">${logo ? `<img src="${esc(logo)}" alt="${esc(airline)}" width="24" height="24" decoding="async">` : ''}<bdi>${esc(f.code)}</bdi>${late ? '' : `<span class="fw-status is-${look.tone}">${icon(look.icon, 'size-4')}${esc(word)}</span>`}</p>
    <div class="fw-line" style="--at:${along.toFixed(3)}" aria-hidden="true"><span class="fw-dots"></span><span class="fw-done"></span><span class="fw-pin"></span><span class="fw-pin"></span><svg class="fw-plane" viewBox="0 0 256 256" fill="currentColor"><path d="${PLANE}"/></svg></div>
    <p class="fw-end"><strong>${esc(a[0])}</strong><span>${a[1]}</span></p>
    <p class="fw-end"><strong>${esc(b[0])}</strong><span>${b[1]}</span></p>
  </div>`
}

/** Button under the open flight: that city's flights on Rahal, with the fare when there is one. */
export function offerHtml(f: FlightRow, ctx: BoardCtx, icon: IconFn): string {
  const o = ctx.offers[f.place]
  if (!o) return ''
  return `<a class="btn btn-primary fw-btn" href="${esc(o[1])}"><span>${esc(o[0])}</span>${o[2] ? `<span class="fw-fare">${esc(o[2])}</span>` : ''}${icon('arrowForward', 'size-5')}</a>`
}

/** The row of flights under it: time, city, and a word only when something is different. */
export function railHtml(rows: FlightRow[], open: string, ctx: BoardCtx, late = false): string {
  const c = ctx.copy
  return rows.map((f) => {
    const id = flightId(f)
    const [clock, half] = clockParts(late ? Date.parse(f.at) : realTime(f), c)
    const tone = STATUS_LOOK[f.status].tone
    const flag = late || f.status === 'onTime' ? '' : `<span class="fw-word is-${tone}">${esc(c.status[f.status])}</span>`
    return `<li><button type="button" data-flight="${esc(id)}" aria-pressed="${id === open}"${f.status === 'cancelled' ? ' class="is-off"' : ''}><span class="fw-at"><span class="fw-clock">${esc(clock)}</span> <span class="fw-half">${esc(half)}</span></span><span class="fw-city">${esc(cityOf(f, ctx))}</span>${flag || `<bdi class="fw-word">${esc(f.code)}</bdi>`}</button></li>`
  }).join('')
}
