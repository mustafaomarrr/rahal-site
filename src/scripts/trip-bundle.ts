/**
 * "Complete your trip" on the detail pages (markup and rules: src/components/astro/TripBundle.astro).
 * Prices each offer for the trip in the URL on the same date curve as the results cards, keeps a running
 * trip total (the page's own total, sent with tripBase(), plus what was added) and the Aqsati monthly amount,
 * and carries the picks to checkout as addHotel / addFlight / addEsim.
 */
import { flies, planLeg } from '../lib/route-legs'
import { dayFactor } from '../lib/day-price'
import { roomNight, ticketTotal } from '../lib/price'
import { starsLabel } from '../lib/stars'
import { sure } from './sure'
import { carryQuery, fmt, readTrip, round1000, tripFactor } from './detail-common'

type Plan = { gb: number; days: number; price: number }
type Cfg = {
  page: 'flight' | 'hotel' | 'esim'
  intl: string
  currency: string
  names: Record<string, string>
  hubs: Record<string, string>
  /** Hotel page: the hotel's own city. */
  city?: string
  /** Flight page: two hotels for each city. */
  hotels?: Record<string, { id: number; name: string; price: number; tax: number; stars: number; meta: string }[]>
  plans: Plan[]
  rules: { esimMinGb: number; onewayNights: number; guestsPerRoom: number }
  w: {
    nights: { one: string; other: string }
    travellers: { one: string; other: string }
    days: { one: string; few?: string; other: string }
    unlimited: string
    light: string
    direct: string
    stop: string
    onePhone: string
    add: string
    added: string
    addedSay: string
    removedSay: string
    plural: string
  }
}

const DAY = 86_400_000
/** URL param for each kind of add-on. */
const PARAM = { hotel: 'addHotel', flight: 'addFlight', esim: 'addEsim' } as const
type Kind = keyof typeof PARAM

export function initTripBundle() {
  const root = document.querySelector<HTMLElement>('[data-trip]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.trip!) as Cfg
  const f = fmt(cfg.intl, cfg.currency)
  const rules = new Intl.PluralRules(cfg.w.plural)
  const word = (n: number, w: { one: string; few?: string; other: string }) => `${f.num(n)} ${rules.select(n) === 'one' ? w.one : (rules.select(n) === 'few' && w.few) || w.other}`
  const q = new URLSearchParams(location.search)

  /* ── The trip, from the URL ───────────────────────── */
  const trip = readTrip(q, cfg.page === 'hotel' ? 'hotels' : 'flights')
  const from = q.get('from') || 'BGW'
  const dest = cfg.page === 'flight' ? q.get('to') || 'IST' : cfg.page === 'hotel' ? cfg.city! : cfg.hubs[q.get('country') || 'TR']
  // An eSIM country with no usual city to fly to (a region like Europe) has nothing to offer here.
  if (!dest) return
  const end = trip.end ?? new Date(trip.start.getTime() + cfg.rules.onewayNights * DAY)
  const nights = trip.end ? trip.nights : cfg.rules.onewayNights
  const people = trip.adults + trip.children + trip.infants
  const rooms = cfg.page === 'hotel' ? trip.rooms : Math.max(1, Math.ceil((trip.adults + trip.children) / cfg.rules.guestsPerRoom))
  root.querySelectorAll<HTMLElement>('[data-trip-city]').forEach((el) => (el.textContent = cfg.names[dest] ?? dest))

  // Hotels in the city the flight goes to; none there, no hotel offer.
  if (cfg.hotels) {
    const here = cfg.hotels[dest]
    if (!here) root.querySelector('[data-trip-group="hotel"]')?.remove()
    else
      root.querySelectorAll<HTMLElement>('[data-opt][data-kind="hotel"]').forEach((el, i) => {
        const h = here[i]
        Object.assign(el.dataset, { opt: `hotel:${h.id}`, base: h.price, tax: h.tax, name: h.name })
        el.querySelector('[data-opt-name]')!.textContent = h.name
        el.querySelector('[data-opt-meta]')!.textContent = h.meta
        const stars = el.querySelector<HTMLElement>('[data-opt-stars]')!
        stars.hidden = !h.stars
        stars.setAttribute('aria-label', starsLabel(document.documentElement.lang, h.stars))
        ;[...stars.children].forEach((s, n) => ((s as HTMLElement).hidden = n >= h.stars))
      })
  }

  // The eSIM that fits: cheapest plan lasting the trip with enough data, else the longest one.
  const fits = cfg.plans.map((p, i) => ({ ...p, i })).filter((p) => p.days >= nights && (p.gb === 0 || p.gb >= cfg.rules.esimMinGb))
  const plan = fits.sort((a, b) => a.price - b.price)[0] ?? cfg.plans.map((p, i) => ({ ...p, i })).sort((a, b) => b.days - a.days || a.price - b.price)[0]

  // Iraqi airlines come off where they have no direct flight.
  const flyable = [...root.querySelectorAll<HTMLElement>('[data-opt]')].filter((el) => {
    const off = el.dataset.kind === 'flight' && !flies(el.dataset.opt!.split(':')[1], from, dest)
    if (off) el.remove()
    return !off
  })

  type Opt = { el: HTMLElement; btn: HTMLButtonElement; kind: Kind; id: string; name: string; price: number }
  const opts: Opt[] = flyable.map((el) => {
    const kind = el.dataset.kind as Kind
    const base = Number(el.dataset.base)
    const set = (sel: string, text: string) => (el.querySelector<HTMLElement>(sel)!.textContent = text)
    let price: number
    let id = el.dataset.opt!.split(':')[1]
    let name = el.dataset.name ?? ''
    if (kind === 'hotel') {
      price = roomNight(base, dayFactor(trip.start, dest), Number(el.dataset.tax ?? 0)) * nights * rooms
      set('[data-opt-sub]', word(nights, cfg.w.nights))
    } else if (kind === 'flight') {
      const ft = { ...trip, end, oneway: false }
      price = ticketTotal(round1000(base * tripFactor(ft, `${from}-${dest}`, 'flights')), trip)
      set('[data-opt-sub]', `${cfg.w.light} · ${word(people, cfg.w.travellers)}`)
      set('[data-opt-meta]', planLeg(id, { dep: '08:00', dur: 400, stops: 0, via: '' }, from, dest, trip.start).stops ? cfg.w.stop : cfg.w.direct)
    } else {
      price = plan.price
      id = String(plan.i + 1)
      const gb = plan.gb === 0 ? cfg.w.unlimited : `\u2066${f.num(plan.gb)} GB\u2069`
      name = `eSIM ${gb}`
      set('[data-opt-name]', name)
      set('[data-opt-sub]', `${word(plan.days, cfg.w.days)} · ${cfg.w.onePhone}`)
    }
    set('[data-opt-price]', f.money(price))
    const btn = el.querySelector<HTMLButtonElement>('[data-opt-btn]')!
    btn.setAttribute('aria-label', `${cfg.w.add} ${name}`) // render() keeps it in step with the visible word
    return { el, btn, kind, id, name, price }
  })
  if (!opts.length) return
  root.hidden = false

  /* ── Picks, the running total and checkout ────────── */
  const picked = new Map<Kind, Opt>()
  for (const kind of Object.keys(PARAM) as Kind[]) {
    const want = q.get(PARAM[kind])
    const o = want && opts.find((x) => x.kind === kind && x.id === want)
    if (o) picked.set(kind, o)
  }
  let base = Number(document.documentElement.dataset.tripBase) || 0
  const live = root.querySelector<HTMLElement>('[data-trip-live]')
  const out = (sel: string, text: string) => root.querySelectorAll<HTMLElement>(sel).forEach((el) => (el.textContent = text))

  const render = () => {
    for (const o of opts) {
      const on = picked.get(o.kind) === o
      o.el.classList.toggle('is-on', on)
      // The spoken name follows the visible word (Add / Added), so no aria-pressed on top of it.
      const word = on ? cfg.w.added : cfg.w.add
      o.btn.querySelector('[data-opt-word]')!.textContent = word
      o.btn.setAttribute('aria-label', `${word} ${o.name}`)
    }
    const extras = [...picked.values()].reduce((sum, o) => sum + o.price, 0)
    const total = base + extras
    out('[data-trip-base]', base ? f.money(base) : '…')
    out('[data-trip-extras]', f.money(extras))
    out('[data-trip-total]', base ? f.money(total) : '…')
    out('[data-trip-inst]', base ? `${f.parts} × ${f.monthly(total)}` : '…')
    // Checkout links on the page carry the picks (the page's own script may have rewritten the URL).
    const now = new URLSearchParams(location.search)
    for (const kind of Object.keys(PARAM) as Kind[]) {
      const o = picked.get(kind)
      if (o) now.set(PARAM[kind], o.id)
      else now.delete(PARAM[kind])
    }
    history.replaceState(history.state, '', `${location.pathname}?${now}`)
    carryQuery(document)
    // For a page that shows the whole total itself (the eSIM plan page).
    if (base) document.dispatchEvent(new CustomEvent('trip:total', { detail: total }))
    // For a page that lists what was added in its own price (the ticket page), so there is one total only.
    document.dispatchEvent(new CustomEvent('trip:picks', { detail: [...picked.values()].map((o) => ({ name: o.name, price: o.price })) }))
    return total
  }

  for (const o of opts) {
    o.btn.addEventListener('click', async () => {
      const on = picked.get(o.kind) === o
      if (on) {
        const text = (sel: string) => o.el.querySelector(sel)?.textContent
        const icon = o.el.closest('[data-trip-group]')?.querySelector('.trip-gh > :first-child')
        if (!(await sure(o.kind, { icon, name: o.name, sub: text('[data-opt-sub]'), price: text('[data-opt-price]') }))) return
      }
      if (on) picked.delete(o.kind)
      else picked.set(o.kind, o)
      const total = render()
      if (live) {
        live.textContent = ''
        window.setTimeout(() => (live.textContent = `${on ? cfg.w.removedSay : cfg.w.addedSay} ${o.name} · ${base ? f.money(total) : ''}`), 50)
      }
    })
  }
  document.addEventListener('trip:base', (e) => {
    base = Number((e as CustomEvent<number>).detail) || 0
    render()
  })
  render()
}
