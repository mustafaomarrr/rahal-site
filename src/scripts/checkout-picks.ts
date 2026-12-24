/**
 * Checkout fills itself from what was picked on a detail page. The detail pages send the trip query on
 * (dates, people, from/to, dest, country) plus what was chosen:
 *   kind=hotel&hotel=N&room=ID        (from /hotel/N)
 *   kind=flight&flight=AIRLINE&fare=ID&bags=N   (from /flight/N)
 *   kind=esim&plan=N                  (from /esim/plan/N)
 *   kind=visa&visa=SLUG&type=N        (from /visa/SLUG)
 * plus anything added from "Complete your trip": addHotel=N, addFlight=AIRLINE, addEsim=N.
 * Prices use the same sample data and date curve as the results cards and detail pages, so the total at
 * checkout is the total the person saw. An eSIM on its own takes two steps, like Airalo and Grab: the plan with the
 * contact details, then payment. No `kind` (or an unknown one) keeps the sample flight + hotel order.
 * The confirmation, the title and the extras follow whatever is still in the trip: see `refit`.
 */
import { roomPrice, sampleRooms } from '../data/detail-sample'
import { hotelAt, hotelName, type Hotel } from '../lib/hotels'
import { localeOfLang } from '../lib/i18n'
import { starsLabel } from '../lib/stars'
import { fmt, readTrip, round1000, setText, tripFactor } from './detail-common'
import { hm, toMin } from '../lib/flight-time'
import { dayFactor } from '../lib/day-price'
import { roomNight, ticketTotal } from '../lib/price'
import { freeCancelBy, MAX_TRAVELLERS } from '../lib/trip-rules'

type Leg = { dep: string; dur: number; stops: 0 | 1; via: string }
type Pax = 'adult' | 'child' | 'infant'

export type Picks = {
  intl: string
  currency: string
  base: string
  names: Record<string, string>
  /** The hotel (its number) in the trip shown when nothing was picked. */
  sampleHotel: number
  /** One sample photo for each place in a city's list (Hotel.slot). */
  hotelPhotos: string[]
  flights: { air: string; name: string; price: number; out: Leg; back: Leg }[]
  fares: Record<string, { add: number; bags: [number, number] }>
  /** Every eSIM plan; `region` is '' for a plan that covers one country. */
  plans: { gb: number; days: number; price: number; region: string }[]
  /** Region code -> how many countries it covers, in words. */
  covers: Record<string, string>
  visas: Record<string, { name: string; options: { label: string; stay: string; price: number }[] }>
  bag: { price: number; kg: number; max: number }
  freeDays: number
  /** eSIM country -> the city people usually fly to there (for an eSIM added beside a flight or hotel). */
  hubs: Record<string, string>
  /** Same rules as the "Complete your trip" strip: nights for a one-way trip, guests per room. */
  bundle: { onewayNights: number; guestsPerRoom: number }
  w: {
    roomNames: Record<string, string>
    fareNames: Record<string, string>
    nights: { one: string; other: string }
    guests: { one: string; many: string; room: string; rooms: string }
    pax: Record<Pax, string>
    direct: string
    stop: string
    via: string
    checked: string
    bagsN: string
    extraBag: string
    breakfast: string
    roomOnly: string
    noRefund: string
    gb: string
    unlimited: string
    days: { one: string; few: string; many: string }
    tripTo: string
    stayIn: string
    esimFor: string
    flightRound: string
    flightOne: string
    freeUntil: string
    leadGuest: string
    lead1: string
    travellerN: string
    hotelLead: string
    esimLead: string
    yourPlan: string
    contactOnly: string
    guestDetails: string
    guestStep: string
    hotelContact: string
    visa: string
    doneSteps: { flight: string[]; hotel: string[]; esim: string[] }
  }
}

type Kind = 'flight' | 'hotel' | 'esim' | 'visa'
type Trav = Pax[] | 'lead' | 'none'
type Part = {
  kind: Kind
  price: number
  /** How many people the extras count for. */
  pax: number
  trav: Trav
  extras: string[]
  /** How this item reads when it leads the order: the page title, the summary and the confirmation. */
  title: string
  dates: string
  who: string
  name: string
  route: string
  when: string
  /** What My bookings needs for its rules: fare and travellers (flight), or whether the stay refunds (hotel). */
  facts: Record<string, string>
}

/** The order as it stands after an item is removed or put back. */
export type Live = {
  /** The extras this trip can still take; a chosen one that isn't here no longer counts. */
  extras: string[]
  /** The leading item's facts and its last day (return flight or check-out; null for a one-way flight). */
  facts: Record<string, string>
  end: Date | null
  /** "BGW → IST" while a flight is in the order. */
  route: string
}

/**
 * What the checkout script needs back: prices per item, how many people extras are for, the steps, and `refit`, which
 * fits the traveller forms, extras, title and confirmation to the items still in the trip.
 */
export type Order = {
  flight: number
  hotel: number
  esim: number
  visa: number
  pax: number
  steps: string[]
  live: Live
  refit: (on: Record<Kind, boolean>) => Live
  /** First day, return flight (null: one way) and hotel check-out; an eSIM or a visa on its own has none. */
  start: Date | null
  end: Date | null
  stay: Date | null
}
/** The sample order's prices, shown when nothing was picked. */
export type Sample = { flight: number; hotel: number; start: Date; end: Date }

/** The URL keys the "Complete your trip" strip on the detail pages adds (src/scripts/trip-bundle.ts). */
export const ADD_PARAM: Record<Exclude<Kind, 'visa'>, string> = { hotel: 'addHotel', flight: 'addFlight', esim: 'addEsim' }

const DAY = 86_400_000
const fill = (t: string, key: string, v: string) => t.replace(`{${key}}`, v)
/** Keeps a Latin run like "5 GB" in one piece inside Arabic text (textContent can't use <bdi>). */
const iso = (s: string) => `\u2068${s}\u2069`

export function applyPicks(root: HTMLElement, allSteps: string[], sample: Sample): Order | null {
  const raw = root.dataset.picks
  if (!raw) return null
  const p = JSON.parse(raw) as Picks
  const w = p.w
  const q = new URLSearchParams(location.search)
  const kind = q.get('kind') as Kind | null
  const f = fmt(p.intl, p.currency)
  const plural = (n: number, one: string, many: string) => `${f.num(n)} ${n === 1 ? one : many}`
  const items = (k: Kind) => root.querySelectorAll<HTMLElement>(`[data-item="${k}"], [data-row="${k}"], [data-done-ico="${k}"]`)
  const show = (on: Kind[]) => (['flight', 'hotel', 'esim', 'visa'] as Kind[]).forEach((k) => items(k).forEach((el) => (el.hidden = !on.includes(k))))
  const back = (path: string) => {
    const a = root.querySelector<HTMLAnchorElement>('[data-back-link]')
    if (!a) return
    // Read when it's used: an add-on removed here leaves the address, and must not come back with the arrow.
    const aim = () => (a.href = `${p.base}${path}${location.search}`)
    aim()
    for (const e of ['pointerdown', 'click']) a.addEventListener(e, aim)
  }

  /* ── Traveller forms: one per person (passport details), one lead guest (hotel) or none (eSIM) ── */
  const travKeys = ['[data-trav-lead]', '#h-trav', '[data-step-go="travellers"] .lbl', '[data-contact-lead]']
  const travOrig = travKeys.map((s) => root.querySelector(s)?.textContent ?? '')
  const travellers = (list: Trav) => {
    // Start from the page as built, so a form can grow back after an item is put back.
    travKeys.forEach((s, i) => setText(root, s, travOrig[i]))
    root.querySelectorAll<HTMLElement>('[data-contact-head]').forEach((el) => (el.hidden = false))
    const sets = [...root.querySelectorAll<HTMLFieldSetElement>('[data-trav-set]')]
    const types = list === 'lead' ? (['adult'] as Pax[]) : list === 'none' ? [] : list.slice(0, MAX_TRAVELLERS)
    sets.forEach((fs, i) => {
      const t = types[i]
      fs.dataset.pax = t ?? ''
      fs.hidden = !t
      fs.disabled = !t
      if (!t) return
      const label = fs.querySelector<HTMLElement>('[data-trav-name]')!
      label.textContent =
        i === 0 ? (list === 'lead' ? w.leadGuest : w.lead1) : t === 'adult' ? `${w.travellerN} ${f.num(i + 1)}` : `${w.travellerN} ${f.num(i + 1)} · ${w.pax[t]}`
      // Children and infants: the title (Mr/Mrs) row isn't needed.
      fs.querySelector<HTMLElement>('[data-title-row]')!.hidden = t !== 'adult'
      // A hotel needs the lead guest's name only: no passport, birth date or nationality.
      fs.querySelectorAll<HTMLElement>('[data-doc]').forEach((el) => (el.hidden = list === 'lead'))
    })
    if (list === 'lead') {
      setText(root, '[data-trav-lead]', w.hotelLead)
      setText(root, '#h-trav', w.guestDetails)
      setText(root, '[data-step-go="travellers"] .lbl', w.guestStep)
      setText(root, '[data-contact-lead]', w.hotelContact)
    }
    if (list === 'none') {
      setText(root, '[data-trav-lead]', w.esimLead)
      setText(root, '#h-trav', w.contactOnly)
      setText(root, '[data-step-go="travellers"] .lbl', w.contactOnly)
      // The page heading already says "contact details": drop the form's own title and ticket line.
      root.querySelectorAll<HTMLElement>('[data-contact-head]').forEach((el) => (el.hidden = true))
    }
  }

  const extrasOnly = (ids: string[]) =>
    root.querySelectorAll<HTMLElement>('[data-extra]').forEach((b) => (b.closest('li')!.hidden = !ids.includes(b.dataset.extra!)))

  /* ── Filling each item card and its summary row ───── */
  /** Last free-cancellation day for a room, or null when it doesn't refund (or that day has passed). */
  const freeHotel = (h: Hotel, roomId: string, start: Date) => (h.free && roomId !== 'twin' ? freeCancelBy(start, p.freeDays) : null)
  const nameOf = (h: Hotel) => hotelName(h, localeOfLang(document.documentElement.lang || 'ar'))
  const fillHotel = (h: Hotel, roomId: string, start: Date, nights: number, rooms: number, total: number) => {
    const freeBy = freeHotel(h, roomId, start)
    const bf = h.bf || roomId === 'family'
    const nightsTxt = plural(nights, w.nights.one, w.nights.other)
    const roomsTxt = rooms > 1 ? ` · ${plural(rooms, w.guests.room, w.guests.rooms)}` : ''
    setText(root, '[data-h-name]', nameOf(h))
    root.querySelectorAll<HTMLImageElement>('[data-h-photo] img').forEach((img) => {
      img.removeAttribute('srcset')
      img.src = p.hotelPhotos[h.slot]
    })
    setText(root, '[data-h-sub]', `${w.roomNames[roomId] ?? roomId}${roomsTxt} · ${nightsTxt} · ${bf ? w.breakfast : w.roomOnly}`)
    setText(root, '[data-h-row]', `${nameOf(h)} · ${nightsTxt}`)
    setText(root, '[data-h-price]', f.money(total))
    root.querySelectorAll<HTMLElement>('[data-h-stars]').forEach((el) => {
      el.hidden = !h.stars
      el.setAttribute('aria-label', starsLabel(document.documentElement.lang, h.stars ?? 0))
      ;[...el.children].forEach((s, i) => ((s as HTMLElement).hidden = i >= (h.stars ?? 0)))
    })
    setText(root, '[data-h-free-text]', freeBy ? fill(w.freeUntil, 'date', f.day(freeBy)) : w.noRefund)
    root.querySelectorAll<HTMLElement>('[data-h-free-ico]').forEach((el) => (el.hidden = !freeBy))
  }

  const fillFlight = (fl: Picks['flights'][number], fareId: string, from: string, to: string, start: Date, end: Date | null, who: string, bags: number, total: number) => {
    const fare = p.fares[fareId]
    const fareName = w.fareNames[fareId] ?? fareId
    // Same stop-over swap as the fare step: a stop can't be at either end of the trip.
    const viaOf = (v: string) => (v === to || v === from ? (to === 'AMM' ? 'DOH' : 'AMM') : v)
    const bagLine = `${w.checked} ${fill(fill(w.bagsN, 'n', f.num(fare.bags[0])), 'kg', f.num(fare.bags[1]))}${bags ? ` + ${f.num(bags)} ${w.extraBag}` : ''}`
    setText(root, '[data-f-title]', end ? w.flightRound : w.flightOne)
    setText(root, '[data-f-sub]', `${fl.name} · ${fareName} · ${who}`)
    setText(root, '[data-f-row]', `${fl.name} · ${fareName}`)
    setText(root, '[data-f-price]', f.money(total))
    const legs = [
      { key: 'out', leg: fl.out, a: from, b: to, day: start as Date | null },
      { key: 'back', leg: fl.back, a: to, b: from, day: end },
    ]
    for (const l of legs) {
      root.querySelectorAll<HTMLElement>(`[data-leg="${l.key}"]`).forEach((el) => {
        el.hidden = !l.day
        if (!l.day) return
        setText(el, '[data-l-date]', f.day(l.day))
        setText(el, '[data-l-dep]', l.leg.dep)
        setText(el, '[data-l-arr]', hm(toMin(l.leg.dep) + l.leg.dur))
        setText(el, '[data-l-from]', l.a)
        setText(el, '[data-l-to]', l.b)
        setText(el, '[data-l-line]', `${l.leg.stops ? `${w.stop} · ${w.via} ${viaOf(l.leg.via)}` : w.direct} · ${bagLine}`)
      })
    }
  }

  const planSize = (plan: Picks['plans'][number]) => {
    const r = new Intl.PluralRules(p.intl.startsWith('en') ? 'en' : 'ar').select(plan.days)
    const dayWord = r === 'one' ? w.days.one : r === 'few' ? w.days.few : w.days.many
    return `${plan.gb === 0 ? w.unlimited : iso(`${f.num(plan.gb)} ${w.gb}`)} · ${f.num(plan.days)} ${dayWord}`
  }
  const fillEsim = (plan: Picks['plans'][number], place: string, code = '') => {
    const size = planSize(plan)
    // The country's flag instead of the SIM drawing; bundles like Europe keep the drawing.
    if (/^[A-Z]{2}$/.test(code) && code !== 'EU') {
      const img = Object.assign(document.createElement('img'), { src: `/flags/${code.toLowerCase()}.svg`, alt: '', width: 36, height: 36 })
      root.querySelector('[data-item="esim"] .ico')?.replaceChildren(img)
    }
    setText(root, '[data-e-title]', size)
    setText(root, '[data-e-sub]', place)
    setText(root, '[data-e-row]', `${iso('eSIM')} · ${size}`)
    setText(root, '[data-e-price]', f.money(plan.price))
    return size
  }

  const parts: Part[] = []
  const groupsOf = (a: number, c: number, i: number) => ([['adult', a], ['child', c], ['infant', i]] as const).filter(([, n]) => n > 0)
  const whoOf = (g: ReturnType<typeof groupsOf>) => g.map(([k, n]) => `${w.pax[k]} × ${f.num(n)}`).join(' · ')
  const listOf = (g: ReturnType<typeof groupsOf>): Pax[] => g.flatMap(([k, n]) => Array.from({ length: n }, () => k))

  const hotelPart = (h: Hotel, roomId: string, city: string, start: Date, end: Date | null, guests: number, rooms: number, total: number, extras: string[]): Part => {
    const dates = f.range(start, end)
    return {
      kind: 'hotel', price: total, pax: guests, trav: 'lead', extras,
      title: fill(w.stayIn, 'city', city), dates, who: `${plural(guests, w.guests.one, w.guests.many)} · ${plural(rooms, w.guests.room, w.guests.rooms)}`,
      name: nameOf(h), route: city, when: dates, facts: { rf: freeHotel(h, roomId, start) ? '1' : '0' },
    }
  }
  const flightPart = (name: string, fareId: string, from: string, to: string, start: Date, end: Date | null, groups: ReturnType<typeof groupsOf>, total: number, extras: string[]): Part => {
    const dates = f.range(start, end)
    const count = (k: Pax) => groups.find(([g]) => g === k)?.[1] ?? 0
    return {
      kind: 'flight', price: total, pax: count('adult') + count('child'), trav: listOf(groups), extras,
      title: fill(w.tripTo, 'city', p.names[to] ?? to), dates, who: whoOf(groups),
      name, route: `${from} → ${to}`, when: dates, facts: { f: fareId, x: String(groups.reduce((sum, [, n]) => sum + n, 0)) },
    }
  }
  const esimPart = (plan: Picks['plans'][number], place: string, size: string): Part => ({
    kind: 'esim', price: plan.price, pax: 1, trav: 'none', extras: [],
    title: fill(w.esimFor, 'country', place), dates: place, who: '', name: 'eSIM', route: place, when: size, facts: {},
  })
  const hotelExtras = (to: string) => (to === 'IST' ? ['esim', 'transfer', 'cover'] : ['cover'])

  /* ── Travellers, extras, title and confirmation fit whatever is still in the trip ── */
  let stay: Date | null = null
  let flightEnd: Date | null = null
  const refit = (on: Record<Kind, boolean>): Live => {
    // Everything removed: nothing to pay for, so the page keeps the words of the first item until one is put back.
    const live = parts.some((x) => on[x.kind]) ? parts.filter((x) => on[x.kind]) : parts.slice(0, 1)
    const head = live[0]
    const list = live.find((x) => Array.isArray(x.trav))
    travellers(list ? list.trav : live.some((x) => x.trav === 'lead') ? 'lead' : 'none')
    // The trip has an eSIM already: don't offer a second one as an extra.
    const extras = [...new Set(live.flatMap((x) => x.extras))].filter((id) => id !== 'esim' || !live.some((x) => x.kind === 'esim'))
    extrasOnly(extras)
    setText(root, '[data-trip-title]', head.title)
    setText(root, '[data-sum-dates]', head.dates)
    setText(root, '[data-sum-who]', head.who)
    setText(root, '[data-done-name]', head.name)
    setText(root, '[data-done-route]', head.route)
    setText(root, '[data-done-dates]', head.when)
    root.querySelectorAll<HTMLElement>('[data-done-ico]').forEach((el) => (el.hidden = el.dataset.doneIco !== head.kind))
    // "What happens next" fits what was booked: tickets, a hotel stay or an eSIM to install.
    // A visa shares the hotel's first line (the confirmation arrives by text and email); the rest doesn't apply to it.
    const next = head.kind === 'visa' ? w.doneSteps.hotel.slice(0, 1) : w.doneSteps[head.kind]
    root.querySelectorAll<HTMLElement>('[data-done-steps] > li').forEach((el, i) => (el.hidden = i >= next.length))
    root.querySelectorAll<HTMLElement>('[data-done-steps] [data-step-text]').forEach((el, i) => { if (next[i]) el.textContent = next[i] })
    if (head.kind === 'visa') setText(root, '[data-contact-lead]', w.hotelContact)
    return { extras, facts: head.facts, end: head.kind === 'flight' ? flightEnd : head.kind === 'hotel' ? stay : null, route: live.find((x) => x.kind === 'flight')?.route ?? '' }
  }
  const price = (k: Kind) => parts.find((x) => x.kind === k)?.price ?? 0
  const all: Record<Kind, boolean> = { flight: true, hotel: true, esim: true, visa: true }

  /** Nothing (or nothing known) was picked: the sample flight + hotel the page is built with. */
  const sampleOrder = (): Order => {
    const city = p.names.IST
    const adults = groupsOf(2, 0, 0)
    const text = (sel: string) => root.querySelector(sel)?.textContent?.trim() ?? ''
    const as = { title: text('[data-trip-title]'), dates: text('[data-sum-dates]'), when: text('[data-done-dates]') }
    stay = flightEnd = sample.end
    parts.push(
      { ...flightPart(text('[data-done-name]'), 'standard', 'BGW', 'IST', sample.start, sample.end, adults, sample.flight, ['esim', 'bag', 'seat', 'transfer', 'lounge', 'cover']), ...as, who: text('[data-sum-who]') },
      { ...hotelPart(hotelAt(p.sampleHotel)!, 'standard', city, sample.start, sample.end, 2, 1, sample.hotel, hotelExtras('IST')), dates: as.dates, when: as.when, facts: { rf: '1' } },
    )
    return { flight: sample.flight, hotel: sample.hotel, esim: 0, visa: 0, pax: 2, steps: allSteps, live: refit(all), refit, start: sample.start, end: sample.end, stay: sample.end }
  }
  if (kind !== 'flight' && kind !== 'hotel' && kind !== 'esim' && kind !== 'visa') return sampleOrder()

  /* ── The main pick: hotel ─────────────────────────── */
  const trip = readTrip(q, kind === 'hotel' ? 'hotels' : kind === 'visa' ? 'visa' : 'flights')
  // A one-way flight has no last day of its own; a hotel added beside it runs for the usual number of nights.
  const end = trip.end ?? new Date(trip.start.getTime() + p.bundle.onewayNights * DAY)
  let dest = ''
  if (kind === 'hotel') {
    const n = Number(q.get('hotel'))
    const h = hotelAt(n)
    if (!h) return sampleOrder()
    const room = sampleRooms.find((r) => r.id === q.get('room')) ?? sampleRooms[0]
    const roomId = room.id
    dest = h.city
    const city = p.names[dest] ?? dest
    const total = roomNight(roomPrice(h, room), tripFactor(trip, dest, 'hotels'), h.tax) * trip.nights * trip.rooms
    fillHotel(h, roomId, trip.start, trip.nights, trip.rooms, total)
    back(`/hotel/${n}`)
    parts.push(hotelPart(h, roomId, city, trip.start, trip.end, trip.adults + trip.children, trip.rooms, total, hotelExtras(dest)))
  }

  /* ── The main pick: flight ────────────────────────── */
  if (kind === 'flight') {
    const key = q.get('flight') ?? ''
    const idx = p.flights.findIndex((x, i) => x.air === key || String(i + 1) === key)
    const fl = p.flights[idx]
    if (!fl) return sampleOrder()
    const from = q.get('from') || 'BGW'
    const to = q.get('to') || 'IST'
    dest = to
    const fareId = q.get('fare') && q.get('fare')! in p.fares ? q.get('fare')! : 'light'
    const base = round1000(fl.price * tripFactor(trip, `${from}-${to}`, 'flights'))
    const per = round1000(base * (1 + p.fares[fareId].add))
    const groups = groupsOf(trip.adults, trip.children, trip.infants)
    const bags = Math.max(0, Math.min(p.bag.max, Number(q.get('bags')) || 0))
    // ?bags= is extra bags per traveller (fare step, max p.bag.max each); infants have no bag allowance.
    const total = ticketTotal(per, trip) + bags * (trip.adults + trip.children) * p.bag.price
    flightEnd = trip.oneway ? null : trip.end
    fillFlight(fl, fareId, from, to, trip.start, flightEnd, whoOf(groups), bags, total)
    back(`/flight/${idx + 1}`)
    // Bags were chosen on the fare step; Istanbul and Baghdad extras only where they apply.
    const extras = ['seat', 'cover', ...(to === 'IST' ? ['esim', 'transfer'] : []), ...(from === 'BGW' ? ['lounge'] : [])]
    parts.push(flightPart(fl.name, fareId, from, to, trip.start, flightEnd, groups, total, extras))
  }

  /* ── The main pick: eSIM ──────────────────────────── */
  if (kind === 'esim') {
    const n = Number(q.get('plan'))
    const plan = p.plans[n - 1]
    if (!plan) return sampleOrder()
    const asked = (q.get('country') ?? '').toUpperCase()
    const country = plan.region || (asked in p.names && !(asked in p.covers) ? asked : 'TR')
    const covers = p.covers[country]
    const cname = p.names[country]
    dest = p.hubs[country] ?? ''
    const size = fillEsim(plan, covers ? `${cname} · ${covers}` : cname, country)
    back(`/esim/plan/${n}`)
    parts.push(esimPart(plan, cname, covers ? `${size} · ${covers}` : size))
  }

  /* ── The main pick: a visa. One form per traveller, passport details included ── */
  if (kind === 'visa') {
    const slug = q.get('visa') ?? ''
    const v = p.visas[slug]
    const o = v?.options[Number(q.get('type')) - 1]
    if (!v || !o) return sampleOrder()
    const groups = groupsOf(trip.adults, trip.children, trip.infants)
    const total = o.price * (trip.adults + trip.children + trip.infants)
    const what = o.stay ? `${o.label} · ${o.stay}` : o.label
    setText(root, '[data-v-title]', `${w.visa} · ${v.name}`)
    setText(root, '[data-v-sub]', `${what} · ${whoOf(groups)}`)
    setText(root, '[data-v-row]', `${w.visa} · ${v.name}`)
    setText(root, '[data-v-price]', f.money(total))
    back(`/visa/${slug}`)
    parts.push({
      kind, price: total, pax: trip.adults + trip.children, trav: listOf(groups), extras: [],
      title: `${w.visa} · ${v.name}`, dates: o.label, who: whoOf(groups), name: w.visa, route: v.name, when: what, facts: {},
    })
  }

  /* ── Add-ons from "Complete your trip" (same prices as the detail page showed) ── */
  const r = p.bundle
  const nights = trip.end ? trip.nights : r.onewayNights
  const from = q.get('from') || 'BGW'
  const rooms = kind === 'hotel' ? trip.rooms : Math.max(1, Math.ceil((trip.adults + trip.children) / r.guestsPerRoom))
  const added: Kind[] = []
  const addOn = (k: Exclude<Kind, 'visa'>, part: Part) => {
    parts.push(part)
    added.push(k)
    items(k).forEach((el) => (el.dataset.addon = ADD_PARAM[k]))
  }
  if (dest) {
    const hotelId = Number(q.get(ADD_PARAM.hotel))
    const h = hotelAt(hotelId)
    if (kind !== 'hotel' && h?.city === dest) {
      const total = roomNight(h.price, dayFactor(trip.start, dest), h.tax) * nights * rooms
      fillHotel(h, 'standard', trip.start, nights, rooms, total)
      addOn('hotel', hotelPart(h, 'standard', p.names[dest] ?? dest, trip.start, end, trip.adults + trip.children, rooms, total, hotelExtras(dest)))
    }
    const fl = p.flights.find((x) => x.air === q.get(ADD_PARAM.flight))
    if (kind !== 'flight' && fl && from !== dest) {
      const ft = { ...trip, end, oneway: false }
      const total = ticketTotal(round1000(fl.price * tripFactor(ft, `${from}-${dest}`, 'flights')), trip)
      const groups = groupsOf(trip.adults, trip.children, trip.infants)
      fillFlight(fl, 'light', from, dest, trip.start, end, whoOf(groups), 0, total)
      flightEnd = end
      addOn('flight', flightPart(fl.name, 'light', from, dest, trip.start, end, groups, total, ['seat', 'cover']))
    }
    const plan = p.plans[Number(q.get(ADD_PARAM.esim)) - 1]
    if (kind !== 'esim' && plan) {
      // The country whose usual city is this trip's destination, else the city itself.
      const country = Object.keys(p.hubs).find((c) => p.hubs[c] === dest)
      const place = (country && p.names[country]) ?? p.names[dest] ?? dest
      addOn('esim', esimPart(plan, place, fillEsim(plan, place, country)))
    }
  }
  root.querySelectorAll<HTMLElement>('[data-added]').forEach((el) => (el.hidden = !added.includes(el.closest<HTMLElement>('[data-item]')?.dataset.item as Kind)))
  show(parts.map((x) => x.kind))
  stay = end
  const live = refit(all)
  let steps = allSteps
  const dropStep = (id: string) => {
    root.querySelector(`[data-panel="${id}"]`)?.remove()
    root.querySelector(`[data-step-go="${id}"]`)?.closest('li')?.remove()
    steps = steps.filter((x) => x !== id)
  }
  if (!live.extras.length) dropStep('extras')
  if (kind === 'esim' && parts.length === 1) {
    esimOnly(root, w.esimLead, w.yourPlan)
    dropStep('trip')
  }
  root.querySelectorAll<HTMLElement>('[data-step-go] .dot').forEach((el, i) => (el.textContent = f.num(i + 1)))
  const dated = parts.some((x) => x.kind !== 'esim' && x.kind !== 'visa')
  return { flight: price('flight'), hotel: price('hotel'), esim: price('esim'), visa: price('visa'), pax: Math.max(...parts.map((x) => x.pax)), steps, live, refit, start: dated ? trip.start : null, end: dated ? flightEnd : null, stay: dated ? stay : null }
}

/**
 * An eSIM on its own: the plan, the phone check, the contact details and the promo code share the first step, so
 * nobody passes a review page with one line on it. The parts move over from the trip step (which then goes).
 */
function esimOnly(root: HTMLElement, lead: string, yours: string) {
  const trip = root.querySelector<HTMLElement>('[data-panel="trip"]')!
  const panel = root.querySelector<HTMLElement>('[data-panel="travellers"]')!
  const form = panel.querySelector<HTMLElement>('[data-trav]')!
  setText(panel, '#h-trav', trip.querySelector('[data-trip-title]')!.textContent ?? '')
  panel.querySelector<HTMLElement>('[data-trav-lead]')!.hidden = true
  panel.querySelectorAll<HTMLElement>('[data-contact-head]').forEach((el) => (el.hidden = false))
  setText(panel, '[data-contact-lead]', lead)
  // Nothing else is in the order, so there is nothing to remove it from: Back changes the plan.
  trip.querySelector<HTMLElement>('[data-remove="esim"]')!.hidden = true
  // The confirmation speaks of a plan, not a trip, and there is no trip to share.
  setText(root, '[data-yours]', yours)
  root.querySelector<HTMLElement>('[data-share-trip]')!.hidden = true
  const check = root.querySelector<HTMLElement>('[data-panel="pay"] .esim-need')
  form.before(...[trip.querySelector('[data-items]'), check].filter((el) => el !== null))
  form.after(...['[data-signin]', '[data-trip-empty]', '[data-removed-tpl]', '.promo'].map((sel) => trip.querySelector(sel)).filter((el) => el !== null))
}
