/**
 * One row of the Baghdad airport board (FlightBoard.astro), as HTML. The page builds the sample rows with it,
 * and src/scripts/flight-board.ts builds a real feed's rows with the same function, so both look the same.
 * Everything a row needs from the site (copy, airline names and logos, city names, links) comes in `ctx`,
 * which the page prints once as JSON. No icon data is imported here: the caller passes its own icon function.
 */
import type { FlightRow, FlightStatus } from '../data/flight-board'
import type { IconName } from './icons'

export interface BoardCtx {
  intl: string
  copy: {
    was: string; scheduled: string; expected: string; terminal: string; details: string
    status: Record<FlightStatus, string>
  }
  /** airline id → [name, logo url or ''] */
  airlines: Record<string, [string, string]>
  /** place code → name in the page's language */
  places: Record<string, string>
  /** place code → links to offer under a flight: [label, href, icon] */
  links: Record<string, [string, string, IconName][]>
}

export const STATUS_LOOK: Record<FlightStatus, { icon: IconName; tone: 'ok' | 'go' | 'warn' | 'stop' | 'calm' }> = {
  onTime: { icon: 'checkCircle', tone: 'ok' },
  boarding: { icon: 'ticket', tone: 'go' },
  gateClosed: { icon: 'lock', tone: 'calm' },
  delayed: { icon: 'clock', tone: 'warn' },
  departed: { icon: 'takeoff', tone: 'calm' },
  landed: { icon: 'landing', tone: 'calm' },
  baggage: { icon: 'suitcase', tone: 'go' },
  cancelled: { icon: 'xCircle', tone: 'stop' },
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

/** "15:25" → { clock: "3:25", half: "م" } in the page's language. Board times are Baghdad times, so no zone maths. */
export function boardTime(hm: string, intl: string) {
  const [h, m] = hm.split(':').map(Number)
  const parts = new Intl.DateTimeFormat(intl, { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'UTC' }).formatToParts(new Date(Date.UTC(2026, 0, 1, h, m)))
  const clock = parts.filter((p) => p.type === 'hour' || p.type === 'minute' || (p.type === 'literal' && p.value.trim() === ':')).map((p) => p.value).join('')
  return { clock, half: parts.find((p) => p.type === 'dayPeriod')?.value ?? '' }
}

/** Words a visitor might type to find this row: city (all the page has), code, flight number with and without the space, airline. */
export const rowWords = (f: FlightRow, ctx: BoardCtx) =>
  [ctx.places[f.place] ?? f.placeName ?? '', f.place, f.code, f.code.replace(/\s/g, ''), ctx.airlines[f.airline]?.[0] ?? f.airline].join(' ').toLowerCase()

export function rowHtml(f: FlightRow, ctx: BoardCtx, icon: (name: IconName, cls?: string) => string, i: number, hidden = false): string {
  const c = ctx.copy
  const look = STATUS_LOOK[f.status]
  const sched = boardTime(f.time, ctx.intl)
  const exp = f.expected ? boardTime(f.expected, ctx.intl) : null
  const shown = exp ?? sched
  const [airline, logo] = ctx.airlines[f.airline] ?? [f.airline, '']
  const city = ctx.places[f.place] ?? f.placeName ?? f.place
  // Leaving Baghdad: what you'd book for that city next. Landing here: the times are what matter.
  const links = f.kind === 'dep' ? (ctx.links[f.place] ?? []) : []
  const id = `fb-${f.kind}-${i}`
  // A moved time prints both: the new one (shown) and the scheduled one (.fb-plan), which shows instead when the feed is late.
  return `<li${hidden ? ' hidden' : ''} class="fb-row${f.status === 'cancelled' ? ' is-cancelled' : ''}" data-words="${esc(rowWords(f, ctx))}">
  <details class="fb-item">
    <summary class="fb-sum" aria-describedby="${id}-st">
      <span class="fb-when${exp ? ' has-exp' : ''}"><span class="fb-clock">${esc(shown.clock)}</span><span class="fb-half">${esc(shown.half)}</span>${exp ? `<s class="fb-was"><span class="sr-only">${esc(c.was)} </span>${esc(sched.clock)}</s><span class="fb-plan"><span class="fb-clock">${esc(sched.clock)}</span><span class="fb-half">${esc(sched.half)}</span></span>` : ''}</span>
      <span class="fb-city">${esc(city)} <bdi class="fb-code">${esc(f.place)}</bdi></span>
      <span class="fb-flight">${logo ? `<img src="${esc(logo)}" alt="" width="24" height="24" loading="lazy" decoding="async" class="fb-logo">` : '<span class="fb-logo" aria-hidden="true"></span>'}<span class="fb-airline">${esc(airline)}</span><bdi class="fb-num">${esc(f.code)}</bdi></span>
      <span class="fb-status is-${look.tone}" id="${id}-st">${icon(look.icon, 'size-4')}<span>${esc(c.status[f.status])}</span></span>
      <span class="fb-chev" aria-hidden="true">${icon('chevronDown', 'size-4')}</span>
    </summary>
    <div class="fb-more">
      <dl class="fb-facts">
        <div><dt>${esc(c.scheduled)}</dt><dd>${esc(sched.clock)} ${esc(sched.half)}</dd></div>
        ${exp ? `<div><dt>${esc(c.expected)}</dt><dd>${esc(exp.clock)} ${esc(exp.half)}</dd></div>` : ''}
        ${f.terminal ? `<div><dt class="sr-only">${esc(c.details)}</dt><dd>${esc(c.terminal.replace('{n}', f.terminal))}</dd></div>` : ''}
      </dl>
      ${links.length ? `<ul class="fb-links">${links.map(([label, href, ic]) => `<li><a href="${esc(href)}">${icon(ic, 'size-4')}<span>${esc(label)}</span></a></li>`).join('')}</ul>` : ''}
    </div>
  </details>
</li>`
}
