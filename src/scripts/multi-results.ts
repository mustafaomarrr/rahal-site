/**
 * Multi-city mode of the flight results page (Skyscanner, Google Flights): every card becomes one itinerary
 * with a row per flight (date, times, airports, length, stops), a timeline per flight in the details, and one
 * price for all flights. Times and fares are sample numbers from src/lib/multi-city.ts until the booking API.
 * The cards' rows are copies of the server-made outbound row, so they keep the page's styles.
 */
import { hash, parseDay } from '../lib/day-price'
import { legDeparture, legFare, legMinutes, km, type Leg } from '../lib/multi-city'
import { dateLocale } from '../lib/date-locale'

export type MultiWords = {
  flightN: string
  flightsTwo: string
  flightsN: string
  multi: string
  allFlights: string
  direct: string
  stop: string
  via: string
  layover: string
  h: string
  m: string
}

const HUBS = ['IST', 'DOH', 'DXB', 'AMM']
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '')
const five = (n: number) => Math.max(5, Math.round(n / 5) * 5)
/** Copies the page's scoped-style attribute, so elements made here look like the server's. */
const scope = (from: Element, to: Element) => {
  for (const a of from.attributes) if (a.name.startsWith('data-astro-cid')) to.setAttribute(a.name, '')
  return to
}
const make = <K extends keyof HTMLElementTagNameMap>(tag: K, like: Element, cls = '') => {
  const el = scope(like, document.createElement(tag)) as HTMLElementTagNameMap[K]
  if (cls) el.className = cls
  return el
}
/** Drops the attributes the page uses to write the round-trip airports in, so they keep the flight's own. */
const unhook = (el: Element) => el.querySelectorAll('[data-from-code], [data-to-code], [data-via]').forEach((x) => ['data-from-code', 'data-to-code', 'data-via'].forEach((a) => x.removeAttribute(a)))

type Plan = { leg: Leg; dep: number; dur: number; stops: 0 | 1; via: string; fare: number }

export function applyMulti(root: HTMLElement, legs: Leg[], o: { intl: string; names: Record<string, string>; w: MultiWords }) {
  const nf = new Intl.NumberFormat(o.intl)
  const dl = dateLocale(o.intl)
  const dayF = new Intl.DateTimeFormat(dl, { weekday: 'short', day: 'numeric', month: 'short' })
  const shortF = new Intl.DateTimeFormat(dl, { day: 'numeric', month: 'short' })
  const hm = (min: number) => `${String(Math.floor(min / 60) % 24).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`
  const dur = (min: number) => `${nf.format(Math.floor(min / 60))}${o.w.h} ${min % 60 ? `${nf.format(min % 60)}${o.w.m}` : ''}`.trim()
  const name = (c: string) => o.names[c] ?? c
  const dates = legs.map((l) => parseDay(l.date)!)
  const cards = [...root.querySelectorAll<HTMLElement>('[data-item]')]

  /* ── Summary: the route as a chain, the dates from first to last, the number of flights ── */
  const h1 = root.querySelector<HTMLElement>('.sum-title')
  const placeTpl = h1?.querySelector('.sum-place')
  const arrowTpl = h1?.querySelector('svg')
  if (h1 && placeTpl && arrowTpl) {
    const parts: Node[] = []
    const place = (code: string) => {
      const s = placeTpl.cloneNode(false) as HTMLElement
      s.removeAttribute('data-from-name')
      s.removeAttribute('data-to-name')
      s.textContent = name(code)
      return s
    }
    legs.forEach((l, i) => {
      if (i === 0) parts.push(place(l.from))
      else if (l.from !== legs[i - 1].to) {
        // Open jaw: the next flight leaves from another city, so the chain breaks with a dot.
        const sep = make('span', placeTpl, 'sum-sep')
        sep.textContent = '·'
        parts.push(sep, place(l.from))
      }
      parts.push(arrowTpl.cloneNode(true), place(l.to))
    })
    h1.replaceChildren(...parts)
    h1.classList.add('is-chain')
  }
  const count = legs.length === 2 ? o.w.flightsTwo : fill(o.w.flightsN, { n: nf.format(legs.length) })
  root.querySelectorAll<HTMLElement>('[data-meta-dates]').forEach((el) => (el.textContent = shortF.formatRange(dates[0], dates[dates.length - 1])))
  root.querySelectorAll<HTMLElement>('[data-meta-trip]').forEach((el) => (el.textContent = `${o.w.multi} · ${count}`))
  root.querySelector<HTMLElement>('[data-rail]')?.setAttribute('hidden', '')
  root.querySelector<HTMLElement>('[data-ptrack]')?.parentElement?.setAttribute('hidden', '')
  // The dates in the summary open the search panel (one date per flight), not the round-trip calendar.
  root.querySelectorAll<HTMLButtonElement>('[data-cal-open-outside]').forEach((b) => {
    b.removeAttribute('data-cal-open-outside')
    b.removeAttribute('aria-haspopup')
    b.setAttribute('data-fs-open', '')
    b.setAttribute('aria-controls', 'flight-search')
    b.setAttribute('aria-expanded', 'false')
  })

  /* ── Each card: one row per flight ── */
  const tagWords = new Map<string, Element>()
  root.querySelectorAll('.ftag[data-tag]').forEach((t) => tagWords.has((t as HTMLElement).dataset.tag!) || tagWords.set((t as HTMLElement).dataset.tag!, t.cloneNode(true) as Element))
  const waitTpl = root.querySelector('.tl-wait')
  let sumOld = 0
  let sumNew = 0
  for (const card of cards) {
    const air = card.dataset.air ?? ''
    const baseStops = Number(card.dataset.stops) ? 1 : 0
    const plans: Plan[] = legs.map((leg, k) => {
      const short = (km(leg.from, leg.to) ?? 1500) < 700
      const stops = (short ? 0 : k === 0 ? baseStops : hash(`${air}|${leg.from}|${leg.to}|stop`) < 0.35 ? 1 : baseStops) as 0 | 1
      const hubs = HUBS.filter((h) => h !== leg.from && h !== leg.to)
      return { leg, stops, dep: legDeparture(air, leg.from, leg.to), dur: legMinutes(leg.from, leg.to, stops), via: hubs[Math.floor(hash(`${air}|${leg.from}|via`) * hubs.length)], fare: legFare(Number(card.dataset.base), leg.from, leg.to, dates[k]) }
    })
    const total = plans.reduce((s, p) => s + p.fare, 0)
    const minutes = plans.reduce((s, p) => s + p.dur, 0)
    sumOld += Number(card.dataset.base)
    sumNew += total
    const first = plans[0]
    const h = first.dep / 60
    Object.assign(card.dataset, {
      base: String(total),
      price: String(total),
      dur: String(minutes),
      durLabel: dur(minutes),
      dep: hm(first.dep),
      slot: h < 5 ? 'night' : h < 12 ? 'morning' : h < 18 ? 'afternoon' : h < 22 ? 'evening' : 'night',
      stops: String(Math.max(...plans.map((p) => p.stops))),
      best: String(Math.round(total * (1 + minutes / 1000))),
    })

    // Rows on the card
    const outRow = card.querySelector<HTMLElement>('.leg[data-leg="out"]')
    const outTl = card.querySelector<HTMLElement>('.tl[data-leg="out"]')
    if (!outRow || !outTl) continue
    const rows = plans.map((p, k) => {
      const row = outRow.cloneNode(true) as HTMLElement
      row.dataset.leg = `m${k}`
      unhook(row)
      const head = row.querySelector('.leg-k')!
      head.replaceChildren(...[...head.children].slice(0, 1), document.createTextNode(`${fill(o.w.flightN, { n: nf.format(k + 1) })} · ${dayF.format(dates[k])}`))
      const [startEl, line, endEl] = row.querySelectorAll<HTMLElement>('.route > div')
      startEl.querySelector('.time')!.textContent = hm(p.dep)
      startEl.querySelector('.code')!.textContent = p.leg.from
      const [lenEl, track, stopEl] = line.children as unknown as HTMLElement[]
      lenEl.textContent = dur(p.dur)
      const dot = track.querySelector('.dot')!
      track.querySelector('.stop')?.remove()
      if (p.stops) dot.after(make('span', dot, 'stop'))
      stopEl.className = `text-micro ${p.stops ? 'text-soft' : 'font-bold'}`
      scope(dot, stopEl)
      if (p.stops) {
        const b = make('bdi', dot)
        b.textContent = p.via
        stopEl.replaceChildren(`${o.w.stop} · ${o.w.via} `, b)
      } else stopEl.textContent = o.w.direct
      const arr = p.dep + p.dur
      const time = endEl.querySelector('.time')!
      time.textContent = hm(arr)
      if (arr >= 1440) {
        const sup = make('sup', time, 'ms-0.5 text-micro font-medium')
        sup.textContent = '+1'
        time.append(sup)
      }
      endEl.querySelector('.code')!.textContent = p.leg.to
      return row
    })
    card.querySelectorAll('.leg[data-leg="back"]').forEach((el) => el.remove())
    outRow.replaceWith(...rows)

    // Timelines in the details
    const tls = plans.map((p, k) => {
      const tl = outTl.cloneNode(true) as HTMLElement
      tl.dataset.leg = `m${k}`
      unhook(tl)
      tl.querySelector('.tl-h')!.textContent = `${fill(o.w.flightN, { n: nf.format(k + 1) })} · ${dayF.format(dates[k])} · ${dur(p.dur)}`
      const list = tl.querySelector('.tl-list')!
      const segTpl = list.querySelector('.tl-seg')!
      const f1 = p.stops ? five(p.dur * 0.4) : p.dur
      const wait = p.stops ? five(p.dur * 0.22) : 0
      const segs = p.stops
        ? [
            { a: p.dep, b: p.dep + f1, from: p.leg.from, to: p.via },
            { a: p.dep + f1 + wait, b: p.dep + p.dur, from: p.via, to: p.leg.to },
          ]
        : [{ a: p.dep, b: p.dep + p.dur, from: p.leg.from, to: p.leg.to }]
      const items: Element[] = segs.map((s) => {
        const seg = segTpl.cloneNode(true) as HTMLElement
        const [pa, fly, pb] = seg.querySelectorAll<HTMLElement>(':scope > p')
        const [ta, ca] = pa.querySelectorAll('bdi')
        const [tb, cb] = pb.querySelectorAll('bdi')
        ta.textContent = hm(s.a)
        ca.textContent = s.from
        tb.textContent = hm(s.b)
        cb.textContent = s.to
        const last = fly.lastChild
        if (last && last.nodeType === Node.TEXT_NODE) last.textContent = ` · ${dur(s.b - s.a)}`
        return seg
      })
      if (p.stops) {
        const w = waitTpl ? (waitTpl.cloneNode(true) as HTMLElement) : make('li', segTpl, 'tl-wait')
        const icon = w.querySelector('svg')
        const b = make('bdi', segTpl)
        b.textContent = p.via
        w.replaceChildren(...(icon ? [icon] : []), `${o.w.layover} `, b, ` · ${dur(wait)}`)
        items.splice(1, 0, w)
      }
      list.replaceChildren(...items)
      return tl
    })
    card.querySelectorAll('.tl[data-leg="back"]').forEach((el) => el.remove())
    outTl.replaceWith(...tls)
    card.querySelectorAll<HTMLElement>('[data-per]').forEach((el) => (el.textContent = o.w.allFlights))
    card.querySelectorAll('.f-tags .ftag').forEach((t) => t.remove())
  }

  /* ── Best, cheapest and fastest, worked out again for the combined trips ── */
  const win = (k: (el: HTMLElement) => number) => cards.reduce((a, b) => (k(b) < k(a) ? b : a))
  const add = (card: HTMLElement, tag: string) => {
    const word = tagWords.get(tag)
    if (word) card.querySelector('.f-tags')?.append(word.cloneNode(true))
  }
  if (cards.length) {
    add(win((el) => Number(el.dataset.best)), 'best')
    add(win((el) => Number(el.dataset.price)), 'cheap')
    add(win((el) => Number(el.dataset.dur)), 'fast')
  }
  // How far the combined fares sit from the round-trip sample, for the price graph's bars.
  return { scale: sumOld ? sumNew / sumOld : 1 }
}
