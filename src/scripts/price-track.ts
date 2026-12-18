/**
 * Price tracking, design only (Google Flights "Track prices").
 *
 *  [data-ptrack]       card on the flight results page and the flight page: a price-history chart, whether today's
 *                      price is low, typical or high, and a "Track prices" switch (role=switch). Reads the search from
 *                      the address and redraws when the results page changes it ('search:url').
 *  [data-tracked]      the "Tracked" tab in My bookings: every tracked search, today's price against the price
 *                      when tracking started, the chart, a link back to the results and "Stop tracking".
 *
 * Tracked searches live only in this browser (localStorage); nothing is sent and no alert goes out.
 */
import { isoDay, parseDay, round1000 } from '../lib/day-price'
import { priceBand, priceHistory } from '../lib/price-history'
import { priceTrack } from '../data/price-track'
import { announcer, fmt, readTrip, tripFactor } from './detail-common'

export type Tracked = { id: string; from: string; to: string; dates: string; people: string; base: number; price: number; at: string }

const SVG = 'http://www.w3.org/2000/svg'
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '')

/* ── Storage ── */
export function readTracked(): Tracked[] {
  try {
    const v = JSON.parse(localStorage.getItem(priceTrack.storageKey) ?? '[]')
    return Array.isArray(v) ? v.filter((x): x is Tracked => x && typeof x.id === 'string' && typeof x.base === 'number') : []
  } catch {
    return []
  }
}
function writeTracked(list: Tracked[]) {
  try {
    localStorage.setItem(priceTrack.storageKey, JSON.stringify(list))
  } catch {
    /* private mode: tracking lasts for this page only */
  }
  window.dispatchEvent(new Event('tracked:change'))
}

/** Today's sample price for a tracked search, the same way the results page works it out. */
function priceNow(item: Pick<Tracked, 'from' | 'to' | 'dates' | 'people' | 'base'>) {
  const trip = readTrip(new URLSearchParams({ dates: item.dates, people: item.people }), 'flights')
  return round1000(item.base * tripFactor(trip, `${item.from}-${item.to}`, 'flights'))
}

/* ── Chart ── */
type Chart = { svg: SVGSVGElement; dot: HTMLElement }
/** Draws the history into an empty <svg viewBox="0 0 300 72"> and places the today dot. Time runs in the reading direction. */
function draw(c: Chart, hist: number[], band: ReturnType<typeof priceBand>) {
  const W = 300
  const top = 8
  const h = 56
  const span = band.max - band.min || 1
  const y = (v: number) => top + (1 - (v - band.min) / span) * h
  const x = (i: number) => (i / (hist.length - 1)) * W
  c.svg.replaceChildren()
  const rect = document.createElementNS(SVG, 'rect')
  rect.setAttribute('x', '0')
  rect.setAttribute('width', String(W))
  rect.setAttribute('y', String(y(band.hi)))
  rect.setAttribute('height', String(Math.max(2, y(band.lo) - y(band.hi))))
  rect.setAttribute('class', 'pt-band')
  const line = document.createElementNS(SVG, 'path')
  line.setAttribute('d', hist.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' '))
  line.setAttribute('class', 'pt-line')
  line.setAttribute('vector-effect', 'non-scaling-stroke')
  c.svg.append(rect, line)
  c.dot.style.insetBlockStart = `${(y(band.now) / 72) * 100}%`
  c.dot.dataset.level = band.level
}

function chartOf(root: ParentNode): Chart | null {
  const svg = root.querySelector<SVGSVGElement>('[data-pt-svg]')
  const dot = root.querySelector<HTMLElement>('[data-pt-dot]')
  return svg && dot ? { svg, dot } : null
}

type Words = {
  level: Record<'low' | 'typical' | 'high', string>
  usual: string
  chartLabel: string
  trend: Record<'up' | 'down' | 'flat', string>
  ago: string
  on: string
  off: string
  route: string
  down: string
  up: string
  same: string
  travellers: { one: string; other: string }
  oneway: string
  stopFor: string
  seeFor: string
}
type Cfg = { intl: string; currency: string; base: number; names: Record<string, string>; flights: string; w: Words }

/** Which way the price is heading: today against the average of the oldest quarter, with a 3% dead zone. */
export function trendOf(hist: number[]): 'up' | 'down' | 'flat' {
  const head = hist.slice(0, Math.max(1, Math.floor(hist.length / 4)))
  const then = head.reduce((a, b) => a + b, 0) / head.length
  const now = hist[hist.length - 1]
  return now > then * 1.03 ? 'up' : now < then * 0.97 ? 'down' : 'flat'
}

/** Fills the level line, the usual range and the chart's label. */
function describe(root: ParentNode, cfg: Cfg, f: ReturnType<typeof fmt>, hist: number[]) {
  const band = priceBand(hist)
  const c = chartOf(root)
  if (c) {
    draw(c, hist, band)
    c.svg.setAttribute('aria-label', fill(cfg.w.chartLabel, { days: f.num(priceTrack.days), min: f.money(band.min), max: f.money(band.max), now: f.money(band.now), trend: cfg.w.trend[trendOf(hist)] }))
  }
  root.querySelectorAll<HTMLElement>('[data-pt-level]').forEach((el) => (el.dataset.level = band.level))
  root.querySelectorAll<HTMLElement>('[data-pt-level-text]').forEach((el) => (el.textContent = cfg.w.level[band.level]))
  root.querySelectorAll<HTMLElement>('[data-pt-usual]').forEach((el) => (el.textContent = fill(cfg.w.usual, { lo: f.money(band.lo), hi: f.money(band.hi) })))
  root.querySelectorAll<HTMLElement>('[data-pt-ago]').forEach((el) => (el.textContent = fill(cfg.w.ago, { days: f.num(priceTrack.days) })))
}

/* ── The card on the results page and the flight page ── */
export function initPriceTrack() {
  for (const root of document.querySelectorAll<HTMLElement>('[data-ptrack]')) {
    const cfg = JSON.parse(root.dataset.ptrack!) as Cfg
    const f = fmt(cfg.intl, cfg.currency)
    const say = announcer(root)
    const sw = root.querySelector<HTMLButtonElement>('[data-pt-switch]')!
    const done = root.querySelector<HTMLElement>('[data-pt-done]')
    let current: Tracked

    const paint = () => {
      const q = new URLSearchParams(location.search)
      const trip = readTrip(q, 'flights')
      const from = q.get('from') || 'BGW'
      const to = q.get('to') || 'IST'
      const dates = `${isoDay(trip.start)}${trip.end && !trip.oneway ? `_${isoDay(trip.end)}` : ''}`
      const people = `${trip.adults}-${trip.children}-${trip.infants}`
      const price = round1000(cfg.base * tripFactor(trip, `${from}-${to}`, 'flights'))
      current = { id: `${from}-${to}-${dates}-${people}`, from, to, dates, people, base: cfg.base, price, at: isoDay(new Date()) }
      describe(root, cfg, f, priceHistory(price, `${from}-${to}|${dates}`))
      const on = readTracked().some((x) => x.id === current.id)
      sw.setAttribute('aria-checked', String(on))
      if (done) done.hidden = !on
    }

    sw.addEventListener('click', () => {
      const list = readTracked()
      const on = list.some((x) => x.id === current.id)
      writeTracked(on ? list.filter((x) => x.id !== current.id) : [current, ...list])
      const route = fill(cfg.w.route, { from: cfg.names[current.from] ?? current.from, to: cfg.names[current.to] ?? current.to })
      say(fill(on ? cfg.w.off : cfg.w.on, { route }))
      paint()
    })
    window.addEventListener('search:url', paint)
    window.addEventListener('tracked:change', paint)
    window.addEventListener('storage', (e) => e.key === priceTrack.storageKey && paint())
    paint()
    root.hidden = false
  }
}

/* ── My bookings: the Tracked tab ── */
export function initTrackedList() {
  const root = document.querySelector<HTMLElement>('[data-tracked]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.tracked!) as Cfg
  const f = fmt(cfg.intl, cfg.currency)
  const plural = new Intl.PluralRules(cfg.intl)
  // Its own live region (the page's [data-live] belongs to the booking cards).
  const live = root.querySelector<HTMLElement>('[data-t-live-region]')
  const say = (text: string) => {
    if (!live) return
    live.textContent = ''
    window.setTimeout(() => (live.textContent = text), 50)
  }
  const list = root.querySelector<HTMLUListElement>('[data-tracked-list]')!
  const tpl = root.querySelector<HTMLTemplateElement>('template[data-tracked-item]')!
  const empty = root.querySelector<HTMLElement>('[data-tracked-empty]')!
  const counts = document.querySelectorAll<HTMLElement>('[data-tracked-count]')
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const render = (focusAt = -1) => {
    const items = readTracked()
    // When another tab changes the list, put focus back on the same control of the same card (or its neighbour).
    const active = document.activeElement
    const was = focusAt < 0 && active instanceof HTMLElement && list.contains(active) ? active.closest<HTMLElement>('li[data-id]') : null
    const wasKey = was ? (active!.matches('[data-t-see]') ? '[data-t-see]' : '[data-t-stop]') : ''
    const wasIdx = was ? [...list.children].indexOf(was) : -1
    const wasId = was?.dataset.id
    list.replaceChildren()
    items.forEach((item, idx) => {
      const li = tpl.content.firstElementChild!.cloneNode(true) as HTMLLIElement
      li.dataset.id = item.id
      const set = (sel: string, text: string) => li.querySelectorAll<HTMLElement>(sel).forEach((el) => (el.textContent = text))
      const route = fill(cfg.w.route, { from: cfg.names[item.from] ?? item.from, to: cfg.names[item.to] ?? item.to })
      const [d1, d2] = item.dates.split('_')
      const start = parseDay(d1)
      const end = parseDay(d2)
      const n = item.people.split('-').map(Number).reduce((a, b) => a + (b || 0), 0) || 1
      const passed = !start || start < today
      const h = li.querySelector<HTMLElement>('[data-t-route]')!
      h.id = `tr-${idx}`
      h.textContent = route
      li.querySelector('article')!.setAttribute('aria-labelledby', h.id)
      set('[data-t-meta]', `${start ? f.range(start, end) : ''}${end ? '' : ` · ${cfg.w.oneway}`} · ${fill(plural.select(n) === 'one' ? cfg.w.travellers.one : cfg.w.travellers.other, { n: f.num(n) })}`)
      li.querySelector<HTMLElement>('[data-t-passed]')!.hidden = !passed
      li.querySelector<HTMLElement>('[data-t-live]')!.hidden = passed
      if (!passed) {
        const now = priceNow(item)
        const diff = now - item.price
        set('[data-t-now]', f.money(now))
        const ch = li.querySelector<HTMLElement>('[data-t-change]')!
        ch.textContent = diff === 0 ? cfg.w.same : fill(diff < 0 ? cfg.w.down : cfg.w.up, { amount: f.money(Math.abs(diff)) })
        ch.dataset.dir = diff < 0 ? 'down' : diff > 0 ? 'up' : 'same'
        describe(li, cfg, f, priceHistory(now, `${item.from}-${item.to}|${item.dates}`))
        const see = li.querySelector<HTMLAnchorElement>('[data-t-see]')!
        see.href = `${cfg.flights}?${new URLSearchParams({ from: item.from, to: item.to, dates: item.dates, people: item.people, ...(end ? {} : { trip: 'oneway' }) })}`
        see.setAttribute('aria-label', fill(cfg.w.seeFor, { route }))
      }
      const stop = li.querySelector<HTMLButtonElement>('[data-t-stop]')!
      stop.setAttribute('aria-label', fill(cfg.w.stopFor, { route }))
      stop.addEventListener('click', () => {
        writeTracked(readTracked().filter((x) => x.id !== item.id))
        say(fill(cfg.w.off, { route }))
        render(idx)
      })
      list.append(li)
    })
    empty.hidden = items.length > 0
    list.hidden = items.length === 0
    counts.forEach((c) => {
      c.textContent = f.num(items.length)
      c.hidden = items.length === 0
    })
    // After "Stop tracking", keep the keyboard nearby: the next card's button, or the empty state's link.
    if (focusAt >= 0) {
      const stops = list.querySelectorAll<HTMLButtonElement>('[data-t-stop]')
      ;(stops[Math.min(focusAt, stops.length - 1)] ?? empty.querySelector<HTMLElement>('a'))?.focus()
    } else if (was) {
      const same = [...list.querySelectorAll<HTMLElement>('li[data-id]')].find((li) => li.dataset.id === wasId)
      const near = list.children[Math.min(wasIdx, list.children.length - 1)] as HTMLElement | undefined
      const pickIn = (li?: HTMLElement) => [...(li?.querySelectorAll<HTMLElement>(`${wasKey}, [data-t-stop]`) ?? [])].find((el) => !el.closest('[hidden]'))
      ;(pickIn(same) ?? pickIn(near) ?? empty.querySelector<HTMLElement>('a'))?.focus({ preventScroll: true })
    }
  }
  window.addEventListener('storage', (e) => e.key === priceTrack.storageKey && render())
  render()
}
