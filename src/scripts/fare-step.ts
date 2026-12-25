/**
 * Flight fare step (/flight/[id]). Reads route, dates and travellers from the URL, prices each fare for those
 * dates like the results card, adds extra bags, and builds the price breakdown by traveller type. The total
 * and the checkout link update as you pick; checkout gets the trip plus `flight`, `fare` and `bags`.
 */
import type { SampleFlight } from '../data/search-sample'
import { planFlight } from '../lib/route-legs'
import { legDur, setTime } from './flight-legs'
import { announcer, carryQuery, fmt, readTrip, round1000, setText, tripBase, tripFactor } from './detail-common'
import { ticketPrice, ticketTotal } from '../lib/price'

type Cfg = {
  intl: string
  currency: string
  names: Record<string, string>
  base: number
  air: string
  flight: number
  taxShare: number
  pax: { adult: number; child: number; infant: number }
  bag: { price: number; kg: number; max: number }
  fareNames: Record<string, string>
  legs: { h: string; m: string; direct: string; stop: string; via: string }
  times: Pick<SampleFlight, 'out' | 'back'>
  paxWords: { adult: string; child: string; infant: string }
}

export function initFareStep() {
  const root = document.querySelector<HTMLElement>('[data-fare-step]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.fareStep!) as Cfg
  const q = new URLSearchParams(location.search)
  const f = fmt(cfg.intl, cfg.currency)
  const trip = readTrip(q, 'flights')
  const from = q.get('from') || 'BGW'
  const to = q.get('to') || 'IST'
  const base = round1000(cfg.base * tripFactor(trip, `${from}-${to}`, 'flights'))
  const name = (c: string) => cfg.names[c] ?? c

  /* ── The flight: codes, dates, one way ──────────────── */
  root.querySelectorAll<HTMLElement>('[data-code]').forEach((el) => (el.textContent = el.dataset.code === 'from' ? from : to))
  root.querySelectorAll<HTMLElement>('[data-code]').forEach((el) => (el.title = name(el.textContent ?? '')))
  const plan = planFlight({ air: cfg.air, ...cfg.times }, from, to, trip.start, trip.end)
  for (const key of ['out', 'back'] as const) {
    const leg = plan[key]
    root.querySelectorAll<HTMLElement>(`[data-leg="${key}"]`).forEach((el) => {
      setText(el, '[data-leg-dur]', legDur(leg.dur, cfg.legs))
      setTime(el.querySelector('[data-leg-arr]'), leg.arr, '')
      el.querySelector<HTMLElement>('[data-leg-stop]')!.hidden = leg.stops === 0
      const line = el.querySelector<HTMLElement>('[data-leg-line]')!
      line.textContent = leg.stops ? `${cfg.legs.stop} · ${cfg.legs.via} \u2066${leg.via}\u2069` : cfg.legs.direct
    })
  }
  setText(root, '[data-leg-date="out"]', f.day(trip.start))
  if (trip.end) setText(root, '[data-leg-date="back"]', f.day(trip.end))
  root.querySelectorAll<HTMLElement>('[data-leg="back"]').forEach((el) => (el.hidden = trip.oneway))
  const bagLead = root.querySelector<HTMLElement>('[data-bag-lead]')
  if (bagLead && trip.oneway) bagLead.textContent = bagLead.dataset.oneway ?? ''
  setText(root, '[data-sum-trip]', `${from} – ${to}`)

  /* ── Fares, bags and the breakdown ──────────────────── */
  const fareEls = [...root.querySelectorAll<HTMLElement>('[data-fare]')]
  const fareOf = (el: HTMLElement) => round1000(base * (1 + Number(el.dataset.add)))
  for (const el of fareEls) {
    setText(el, '[data-fare-price]', f.money(fareOf(el)))
    // Each fare says what it adds to the flight picked on the results page.
    setText(el, '[data-fare-add]', `\u2066+${f.num(fareOf(el) - base)}\u2069 ${cfg.currency}`)
  }
  const want = q.get('fare')
  const pre = want && fareEls.find((el) => el.dataset.fare === want)
  if (pre) pre.querySelector<HTMLInputElement>('input')!.checked = true

  let bags = Math.max(0, Math.min(cfg.bag.max, Number(q.get('bags')) || 0))
  const bagOut = root.querySelector<HTMLOutputElement>('[data-bags]')!
  const bagBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-bag-step]')]
  const rows = root.querySelector<HTMLElement>('[data-sum-rows]')!
  const goLinks = [...root.querySelectorAll<HTMLAnchorElement>('[data-go]')]

  const row = (label: string, value: string, sub = false) => {
    const div = document.createElement('div')
    if (sub) div.className = 'is-sub'
    const dt = document.createElement('dt')
    dt.textContent = label
    const dd = document.createElement('dd')
    dd.textContent = value
    div.append(dt, dd)
    return div
  }

  /* One total on the page: a hotel or an eSIM added under "Complete your trip" is a line in the price too. */
  let added: { name: string; price: number }[] = []
  let own: { rows: HTMLElement[]; total: number } = { rows: [], total: 0 }
  const paint = () => {
    const total = own.total + added.reduce((n, x) => n + x.price, 0)
    rows.replaceChildren(...own.rows, ...added.map((x) => row(x.name, f.money(x.price))))
    setText(root, '[data-total]', f.money(total))
    setText(root, '[data-inst]', `${f.parts} × ${f.monthly(total)}`)
    return total
  }
  document.addEventListener('trip:picks', (e) => {
    added = (e as CustomEvent<typeof added>).detail
    paint()
  })

  const say = announcer(root)
  const live = root.querySelector<HTMLElement>('[data-live]')
  const render = (speak = true) => {
    const el = fareEls.find((x) => x.querySelector<HTMLInputElement>('input')!.checked) ?? fareEls[0]
    const id = el.dataset.fare!
    const per = fareOf(el)
    const groups = ([['adult', trip.adults], ['child', trip.children], ['infant', trip.infants]] as const).filter(([, n]) => n > 0)
    const tickets = ticketTotal(per, trip, cfg.pax)
    const taxes = round1000(tickets * cfg.taxShare)
    // Extra bags are per traveller, both ways (infants have no bag allowance): bags × travellers × price.
    const bagPax = trip.adults + trip.children
    const bagSum = bags * bagPax * cfg.bag.price
    const total = tickets + bagSum

    const list = groups.map(([k, n]) => row(`${cfg.paxWords[k]} × ${f.num(n)}`, f.money(ticketPrice(per, k, cfg.pax) * n)))
    list.push(row(rows.dataset.taxLabel ?? '', f.money(taxes), true))
    if (bagSum) list.push(row(`${rows.dataset.bagLabel} × ${f.num(bags * bagPax)}`, f.money(bagSum)))

    setText(root, '[data-sum-fare]', cfg.fareNames[id] ?? id)
    bagOut.textContent = f.num(bags)
    // aria-disabled, not disabled: a disabled button drops keyboard focus at 0 or at the maximum.
    bagBtns[0].setAttribute('aria-disabled', String(bags <= 0))
    bagBtns[1].setAttribute('aria-disabled', String(bags >= cfg.bag.max))

    q.set('fare', id)
    q.set('bags', String(bags))
    history.replaceState(null, '', `${location.pathname}?${q}`)
    goLinks.forEach((a) => (a.dataset.carry = `kind=flight&flight=${cfg.air}`))
    carryQuery(root)
    own = { rows: list, total }
    tripBase(total)
    const all = paint()
    if (speak) say(`${cfg.fareNames[id] ?? id} · ${rows.dataset.bagLabel} ${f.num(bags)} · ${live?.dataset.label ?? ''} ${f.money(all)}`)
  }

  fareEls.forEach((el) => el.querySelector('input')!.addEventListener('change', () => render()))
  bagBtns.forEach((b) =>
    b.addEventListener('click', () => {
      if (b.getAttribute('aria-disabled') === 'true') return
      bags = Math.max(0, Math.min(cfg.bag.max, bags + Number(b.dataset.bagStep)))
      render()
    }),
  )
  render(false)
}
