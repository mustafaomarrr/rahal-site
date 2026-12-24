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
 */
import { starsLabel } from '../lib/stars'
import { fmt, readTrip, round1000, setText, tripFactor } from './detail-common'
import { hm, toMin } from '../lib/flight-time'
import { dayFactor } from '../lib/day-price'

type Leg = { dep: string; dur: number; stops: 0 | 1; via: string }
type Pax = 'adult' | 'child' | 'infant'

export type Picks = {
  intl: string
  currency: string
  base: string
  names: Record<string, string>
  hotels: { name: string; price: number; stars: number; free: boolean; bf: boolean; photo: string; rooms: Record<string, number> }[]
  flights: { air: string; name: string; price: number; out: Leg; back: Leg }[]
  fares: Record<string, { add: number; bags: [number, number] }>
  /** Every eSIM plan; `region` is '' for a plan that covers one country. */
  plans: { gb: number; days: number; price: number; region: string }[]
  /** Region code -> how many countries it covers, in words. */
  covers: Record<string, string>
  visas: Record<string, { name: string; options: { label: string; stay: string; price: number }[] }>
  pax: Record<Pax, number>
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

/**
 * What the checkout script needs back: prices per item, how many people extras are for, steps and extras to
 * show, and `refit`, which sets the traveller forms again when an item is removed or put back.
 */
export type Order = {
  flight: number
  hotel: number
  esim: number
  visa: number
  pax: number
  steps: string[]
  extras: string[]
  refit: (on: Record<Kind, boolean>) => void
  /** The trip's days, for the confirmation's calendar file; an eSIM on its own has none. */
  start: Date | null
  end: Date | null
}

/** The URL keys the "Complete your trip" strip on the detail pages adds (src/scripts/trip-bundle.ts). */
export const ADD_PARAM: Record<Exclude<Kind, 'visa'>, string> = { hotel: 'addHotel', flight: 'addFlight', esim: 'addEsim' }

const DAY = 86_400_000
const MAX_TRAVELLERS = 9
const fill = (t: string, key: string, v: string) => t.replace(`{${key}}`, v)
/** Keeps a Latin run like "5 GB" in one piece inside Arabic text (textContent can't use <bdi>). */
const iso = (s: string) => `\u2068${s}\u2069`

export function applyPicks(root: HTMLElement, allSteps: string[]): Order | null {
  const raw = root.dataset.picks
  if (!raw) return null
  const p = JSON.parse(raw) as Picks
  const w = p.w
  const q = new URLSearchParams(location.search)
  const kind = q.get('kind') as Kind | null
  if (kind !== 'flight' && kind !== 'hotel' && kind !== 'esim' && kind !== 'visa') return null
  const f = fmt(p.intl, p.currency)
  const plural = (n: number, one: string, many: string) => `${f.num(n)} ${n === 1 ? one : many}`
  const items = (k: Kind) => root.querySelectorAll<HTMLElement>(`[data-item="${k}"], [data-row="${k}"], [data-done-ico="${k}"]`)
  const show = (on: Kind[]) => (['flight', 'hotel', 'esim', 'visa'] as Kind[]).forEach((k) => items(k).forEach((el) => (el.hidden = !on.includes(k))))
  const back = (path: string) => {
    const a = root.querySelector<HTMLAnchorElement>('[data-back-link]')
    if (a) a.href = `${p.base}${path}?${q}`
  }
  const done = (name: string, route: string, when: string) => {
    setText(root, '[data-done-name]', name)
    setText(root, '[data-done-route]', route)
    setText(root, '[data-done-dates]', when)
    // "What happens next" fits what was booked: tickets, a hotel stay or an eSIM to install.
    // A visa shares the hotel's first line (the confirmation arrives by text and email); the rest doesn't apply to it.
    const next = kind === 'visa' ? w.doneSteps.hotel.slice(0, 1) : w.doneSteps[kind]
    if (kind === 'visa') root.querySelectorAll<HTMLElement>('[data-done-steps] > li').forEach((el, i) => (el.hidden = i > 0))
    root.querySelectorAll<HTMLElement>('[data-done-steps] [data-step-text]').forEach((el, i) => { if (next?.[i]) el.textContent = next[i] })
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
  const fillHotel = (h: Picks['hotels'][number], roomId: string, start: Date, nights: number, rooms: number, total: number) => {
    const free = h.free && roomId !== 'twin'
    const bf = h.bf || roomId === 'family'
    const nightsTxt = plural(nights, w.nights.one, w.nights.other)
    const roomsTxt = rooms > 1 ? ` · ${plural(rooms, w.guests.room, w.guests.rooms)}` : ''
    setText(root, '[data-h-name]', h.name)
    root.querySelectorAll<HTMLImageElement>('[data-h-photo] img').forEach((img) => {
      img.removeAttribute('srcset')
      img.src = h.photo
    })
    setText(root, '[data-h-sub]', `${w.roomNames[roomId] ?? roomId}${roomsTxt} · ${nightsTxt} · ${bf ? w.breakfast : w.roomOnly}`)
    setText(root, '[data-h-row]', `${h.name} · ${nightsTxt}`)
    setText(root, '[data-h-price]', f.money(total))
    root.querySelectorAll<HTMLElement>('[data-h-stars]').forEach((el) => {
      el.setAttribute('aria-label', starsLabel(document.documentElement.lang, h.stars))
      ;[...el.children].forEach((s, i) => ((s as HTMLElement).hidden = i >= h.stars))
    })
    const freeBy = new Date(start.getTime() - p.freeDays * DAY)
    setText(root, '[data-h-free-text]', free ? fill(w.freeUntil, 'date', f.day(freeBy)) : w.noRefund)
    root.querySelectorAll<HTMLElement>('[data-h-free-ico]').forEach((el) => (el.hidden = !free))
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

  type Part = { kind: Kind; price: number; pax: number; trav: Trav; extras: string[] }
  const parts: Part[] = []
  const groupsOf = (a: number, c: number, i: number) => ([['adult', a], ['child', c], ['infant', i]] as const).filter(([, n]) => n > 0)
  const whoOf = (g: ReturnType<typeof groupsOf>) => g.map(([k, n]) => `${w.pax[k]} × ${f.num(n)}`).join(' · ')
  const listOf = (g: ReturnType<typeof groupsOf>): Pax[] => g.flatMap(([k, n]) => Array.from({ length: n }, () => k))

  /* ── The main pick: hotel ─────────────────────────── */
  const trip = readTrip(q, kind === 'hotel' ? 'hotels' : 'flights')
  let dest = ''
  if (kind === 'hotel') {
    const n = Number(q.get('hotel'))
    const h = p.hotels[n - 1]
    if (!h) return null
    const roomId = q.get('room') && q.get('room')! in h.rooms ? q.get('room')! : 'standard'
    dest = q.get('dest') || 'IST'
    const city = p.names[dest] ?? dest
    const night = round1000(h.rooms[roomId] * tripFactor(trip, dest, 'hotels'))
    const total = night * trip.nights * trip.rooms
    const guests = trip.adults + trip.children
    const dates = f.range(trip.start, trip.end)
    fillHotel(h, roomId, trip.start, trip.nights, trip.rooms, total)
    setText(root, '[data-trip-title]', fill(w.stayIn, 'city', city))
    setText(root, '[data-sum-dates]', dates)
    setText(root, '[data-sum-who]', `${plural(guests, w.guests.one, w.guests.many)} · ${plural(trip.rooms, w.guests.room, w.guests.rooms)}`)
    done(h.name, city, dates)
    back(`/hotel/${n}`)
    parts.push({ kind, price: total, pax: guests, trav: 'lead', extras: dest === 'IST' ? ['esim', 'transfer', 'cover'] : ['cover'] })
  }

  /* ── The main pick: flight ────────────────────────── */
  if (kind === 'flight') {
    const key = q.get('flight') ?? ''
    const idx = p.flights.findIndex((x, i) => x.air === key || String(i + 1) === key)
    const fl = p.flights[idx]
    if (!fl) return null
    const from = q.get('from') || 'BGW'
    const to = q.get('to') || 'IST'
    dest = to
    const fareId = q.get('fare') && q.get('fare')! in p.fares ? q.get('fare')! : 'light'
    const base = round1000(fl.price * tripFactor(trip, `${from}-${to}`, 'flights'))
    const per = round1000(base * (1 + p.fares[fareId].add))
    const groups = groupsOf(trip.adults, trip.children, trip.infants)
    const tickets = groups.reduce((sum, [k, n]) => sum + round1000(per * p.pax[k]) * n, 0)
    const bags = Math.max(0, Math.min(p.bag.max, Number(q.get('bags')) || 0))
    // ?bags= is extra bags per traveller (fare step, max p.bag.max each); infants have no bag allowance.
    const total = tickets + bags * (trip.adults + trip.children) * p.bag.price
    const who = whoOf(groups)
    const end = trip.oneway ? null : trip.end
    const dates = f.range(trip.start, end)
    fillFlight(fl, fareId, from, to, trip.start, end, who, bags, total)
    setText(root, '[data-trip-title]', fill(w.tripTo, 'city', p.names[to] ?? to))
    setText(root, '[data-sum-dates]', dates)
    setText(root, '[data-sum-who]', who)
    done(fl.name, `${from} → ${to}`, dates)
    back(`/flight/${idx + 1}`)
    // Bags were chosen on the fare step; Istanbul and Baghdad extras only where they apply.
    const extras = ['seat', 'cover', ...(to === 'IST' ? ['esim', 'transfer'] : []), ...(from === 'BGW' ? ['lounge'] : [])]
    parts.push({ kind, price: total, pax: trip.adults + trip.children, trav: listOf(groups), extras })
  }

  /* ── The main pick: eSIM ──────────────────────────── */
  if (kind === 'esim') {
    const n = Number(q.get('plan'))
    const plan = p.plans[n - 1]
    if (!plan) return null
    const asked = (q.get('country') ?? '').toUpperCase()
    const country = plan.region || (asked in p.names && !(asked in p.covers) ? asked : 'TR')
    const covers = p.covers[country]
    const cname = p.names[country]
    dest = p.hubs[country] ?? ''
    const size = fillEsim(plan, covers ? `${cname} · ${covers}` : cname, country)
    setText(root, '[data-trip-title]', fill(w.esimFor, 'country', cname))
    setText(root, '[data-sum-dates]', cname)
    setText(root, '[data-sum-who]', '')
    done('eSIM', cname, covers ? `${size} · ${covers}` : size)
    back(`/esim/plan/${n}`)
    parts.push({ kind, price: plan.price, pax: 1, trav: 'none', extras: [] })
  }

  /* ── The main pick: a visa. One form per traveller, passport details included ── */
  if (kind === 'visa') {
    const slug = q.get('visa') ?? ''
    const v = p.visas[slug]
    const o = v?.options[Number(q.get('type')) - 1]
    if (!v || !o) return null
    const groups = groupsOf(trip.adults, trip.children, trip.infants)
    const total = o.price * (trip.adults + trip.children + trip.infants)
    const what = o.stay ? `${o.label} · ${o.stay}` : o.label
    setText(root, '[data-v-title]', `${w.visa} · ${v.name}`)
    setText(root, '[data-v-sub]', `${what} · ${whoOf(groups)}`)
    setText(root, '[data-v-row]', `${w.visa} · ${v.name}`)
    setText(root, '[data-v-price]', f.money(total))
    setText(root, '[data-trip-title]', `${w.visa} · ${v.name}`)
    setText(root, '[data-sum-dates]', o.label)
    setText(root, '[data-sum-who]', whoOf(groups))
    setText(root, '[data-contact-lead]', w.hotelContact)
    done(w.visa, v.name, what)
    back(`/visa/${slug}`)
    parts.push({ kind, price: total, pax: trip.adults + trip.children, trav: listOf(groups), extras: [] })
  }

  /* ── Add-ons from "Complete your trip" (same prices as the detail page showed) ── */
  const r = p.bundle
  const end = trip.end ?? new Date(trip.start.getTime() + r.onewayNights * DAY)
  const nights = trip.end ? trip.nights : r.onewayNights
  const from = q.get('from') || 'BGW'
  const people = trip.adults + trip.children + (kind === 'hotel' ? 0 : trip.infants)
  const rooms = kind === 'hotel' ? trip.rooms : Math.max(1, Math.ceil((trip.adults + trip.children) / r.guestsPerRoom))
  const added: Kind[] = []
  const addOn = (k: Exclude<Kind, 'visa'>, part: Omit<Part, 'kind'>) => {
    parts.push({ kind: k, ...part })
    added.push(k)
    items(k).forEach((el) => (el.dataset.addon = ADD_PARAM[k]))
  }
  if (dest) {
    const hotelId = Number(q.get(ADD_PARAM.hotel))
    const h = p.hotels[hotelId - 1]
    if (kind !== 'hotel' && h) {
      const total = round1000(h.price * dayFactor(trip.start, dest)) * nights * rooms
      fillHotel(h, 'standard', trip.start, nights, rooms, total)
      addOn('hotel', { price: total, pax: trip.adults + trip.children, trav: 'lead', extras: ['cover'] })
    }
    const fl = p.flights.find((x) => x.air === q.get(ADD_PARAM.flight))
    if (kind !== 'flight' && fl && from !== dest) {
      const ft = { ...trip, end, oneway: false }
      const total = round1000(fl.price * tripFactor(ft, `${from}-${dest}`, 'flights')) * people
      const groups = groupsOf(trip.adults, trip.children, kind === 'hotel' ? 0 : trip.infants)
      fillFlight(fl, 'light', from, dest, trip.start, end, whoOf(groups), 0, total)
      addOn('flight', { price: total, pax: trip.adults + trip.children, trav: listOf(groups), extras: ['seat', 'cover'] })
    }
    const plan = p.plans[Number(q.get(ADD_PARAM.esim)) - 1]
    if (kind !== 'esim' && plan) {
      // The country whose usual city is this trip's destination, else the city itself.
      const country = Object.keys(p.hubs).find((c) => p.hubs[c] === dest)
      fillEsim(plan, (country && p.names[country]) ?? p.names[dest] ?? dest, country)
      addOn('esim', { price: plan.price, pax: 1, trav: 'none', extras: [] })
    }
  }
  root.querySelectorAll<HTMLElement>('[data-added]').forEach((el) => (el.hidden = !added.includes(el.closest<HTMLElement>('[data-item]')?.dataset.item as Kind)))
  show(parts.map((x) => x.kind))
  // The confirmation's icon (and what it says next) follows the main pick, not the add-ons.
  root.querySelectorAll<HTMLElement>('[data-done-ico]').forEach((el) => (el.hidden = el.dataset.doneIco !== kind))

  /* ── Travellers and extras fit whatever is still in the trip ── */
  const refit = (on: Record<Kind, boolean>) => {
    const live = parts.filter((x) => on[x.kind])
    const flight = live.find((x) => Array.isArray(x.trav))
    travellers(flight ? flight.trav : live.some((x) => x.trav === 'lead') ? 'lead' : 'none')
    // The trip has an eSIM already: don't offer a second one as an extra.
    extrasOnly(extras.filter((id) => id !== 'esim' || !live.some((x) => x.kind === 'esim')))
  }
  const extras = [...new Set(parts.flatMap((x) => x.extras))]
  refit({ flight: true, hotel: true, esim: true, visa: true })
  let steps = allSteps
  const dropStep = (id: string) => {
    root.querySelector(`[data-panel="${id}"]`)?.remove()
    root.querySelector(`[data-step-go="${id}"]`)?.closest('li')?.remove()
    steps = steps.filter((x) => x !== id)
  }
  if (!extras.length) dropStep('extras')
  if (kind === 'esim' && parts.length === 1) {
    esimOnly(root, w.esimLead, w.yourPlan)
    dropStep('trip')
  }
  root.querySelectorAll<HTMLElement>('[data-step-go] .dot').forEach((el, i) => (el.textContent = f.num(i + 1)))
  const price = (k: Kind) => parts.find((x) => x.kind === k)?.price ?? 0
  const dated = parts.some((x) => x.kind !== 'esim' && x.kind !== 'visa')
  const lastDay = kind === 'flight' && trip.oneway && !added.length ? null : end
  return { flight: price('flight'), hotel: price('hotel'), esim: price('esim'), visa: price('visa'), pax: Math.max(...parts.map((x) => x.pax)), steps, extras, refit, start: dated ? trip.start : null, end: dated ? lastDay : null }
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
