/**
 * Hotel page (/hotel/[id]). Reads the trip from the URL and prices the rooms for those dates the way the results cards do.
 * One room is always picked (the cheapest that holds everyone), so there is one total on the page: the room, plus what is
 * added under "Complete your trip". The dates and guests open above the rooms and bring this same hotel back with new prices.
 */
import { announcer, carryQuery, fmt, readTrip, saveShare, setText, tripBase, tripFactor } from './detail-common'
import { roomNight } from '../lib/price'
import { freeCancelBy } from '../lib/trip-rules'
import { dateLocale } from '../lib/date-locale'
import { waitIn } from './loader'

type Cfg = {
  intl: string
  currency: string
  /** Arabic: 1 and 11+ take the singular, 3 to 10 the plural. */
  nights: { one: string; other: string; many: string }
  guests: { one: string; many: string; room: string; rooms: string }
  photoOf: string
  hotel: number
  /** Taxes and fees, % of the room price: every price on the page includes them, like the results card. */
  tax: number
  freeDays: number
  cheapest: string
  city: string
  /** Labels inside the live map. */
  mapUi: { title: string; marker: string; credit: string; feedback: string }
}

export function initHotelDetail() {
  const root = document.querySelector<HTMLElement>('[data-hotel]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.hotel!) as Cfg
  const q = new URLSearchParams(location.search)
  const f = fmt(cfg.intl, cfg.currency)
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)

  /* ── The stay, from the address ─────────────────────── */
  const trip = readTrip(q, 'hotels')
  const end = trip.end!
  const factor = tripFactor(trip, cfg.city, 'hotels')
  const guests = trip.adults + trip.children
  const nights = `${f.num(trip.nights)} ${trip.nights === 1 ? cfg.nights.one : trip.nights > 10 ? cfg.nights.many : cfg.nights.other}`
  const date = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(dateLocale(cfg.intl), o)
  const day = date({ weekday: 'long', day: 'numeric', month: 'long' })
  setText(root, '[data-dates]', date({ day: 'numeric', month: 'long' }).formatRange(trip.start, end))
  setText(root, '[data-day-in]', day.format(trip.start))
  setText(root, '[data-day-out]', day.format(end))
  setText(root, '[data-guests]', `${f.num(guests)} ${guests === 1 ? cfg.guests.one : cfg.guests.many} · ${f.num(trip.rooms)} ${trip.rooms === 1 ? cfg.guests.room : cfg.guests.rooms}`)
  setText(root, '[data-nights-label]', nights)

  // Free cancellation: the same window and wording as checkout. When that day has passed, no room promises it.
  const freeBy = freeCancelBy(trip.start, cfg.freeDays)
  const freeText = (text: string) => text.replace('{date}', date({ day: 'numeric', month: 'long' }).format(freeBy!))

  /* ── Rooms: prices for these dates ──────────────────── */
  const rooms = [...root.querySelectorAll<HTMLElement>('[data-room-id]')]
  const input = (el: HTMLElement) => el.querySelector<HTMLInputElement>('input')!
  const stay = (el: HTMLElement) => roomNight(Number(el.dataset.base), factor, cfg.tax) * trip.nights * trip.rooms
  const inRoom = Math.ceil(guests / trip.rooms)
  const fits = rooms.filter((el) => Number(el.dataset.holds) >= inRoom)
  // More people than any room here holds: every room stays open, nobody is stuck.
  const open = fits.length ? fits : rooms
  const low = Math.min(...open.map(stay))
  for (const el of rooms) {
    const on = open.includes(el)
    input(el).disabled = !on
    el.querySelector<HTMLElement>('[data-small]')!.hidden = on
    setText(el, '[data-money]', f.money(stay(el)))
    const more = stay(el) - low
    setText(el, '[data-more]', !on ? '' : more ? `\u2066+${f.num(more)}\u2069 ${cfg.currency}` : cfg.cheapest)
    const free = el.querySelector<HTMLElement>('[data-free-tag]')
    if (free && !freeBy) {
      free.remove()
      el.dataset.free = 'false'
      el.querySelector<HTMLElement>('[data-no-refund]')!.hidden = false
    } else if (free) setText(free, '[data-free-until]', freeText(free.querySelector<HTMLElement>('[data-free-until]')!.dataset.freeUntil!))
  }

  /* ── One total: the room, and what "Complete your trip" adds ── */
  const rows = $('[data-sum-rows]')!
  const rule = $('[data-rule]')!
  const say = announcer(root)
  const row = (label: string, value: string, sub = '') => {
    const div = document.createElement('div')
    const dt = document.createElement('dt')
    dt.textContent = label
    if (sub) dt.append(Object.assign(document.createElement('small'), { textContent: sub }))
    div.append(dt, Object.assign(document.createElement('dd'), { textContent: value }))
    return div
  }
  let added: { name: string; price: number }[] = []
  let picked = open.find((el) => el.dataset.roomId === q.get('room')) ?? open.find((el) => stay(el) === low)!
  const paint = () => {
    const total = stay(picked) + added.reduce((n, x) => n + x.price, 0)
    rows.replaceChildren(row(`${picked.dataset.name}${trip.rooms > 1 ? ` × ${f.num(trip.rooms)}` : ''}`, f.money(stay(picked)), `${nights} · ${rows.dataset.tax}`), ...added.map((x) => row(x.name, f.money(x.price))))
    setText(root, '[data-total]', f.money(total))
    setText(root, '[data-inst]', `${f.parts} × ${f.monthly(total)}`)
    return total
  }
  document.addEventListener('trip:picks', (e) => {
    added = (e as CustomEvent<typeof added>).detail
    paint()
  })
  const choose = (el: HTMLElement, speak = true) => {
    picked = el
    input(el).checked = true
    const name = el.dataset.name ?? ''
    const free = el.dataset.free === 'true' && !!freeBy
    setText(root, '[data-room-name]', name)
    rule.textContent = free ? freeText(rule.dataset.free!) : rule.dataset.no!
    const now = new URLSearchParams(location.search)
    now.set('room', el.dataset.roomId!)
    history.replaceState(history.state, '', `${location.pathname}?${now}`)
    root.querySelectorAll<HTMLAnchorElement>('[data-go]').forEach((a) => (a.dataset.carry = `kind=hotel&hotel=${cfg.hotel}&dest=${cfg.city}`))
    carryQuery(root)
    tripBase(stay(el))
    const total = paint()
    if (speak) say(`${name} · ${$('[data-live]')?.dataset.label ?? ''} ${f.money(total)}`)
  }
  rooms.forEach((el) => input(el).addEventListener('change', () => choose(el)))
  choose(picked, false)

  /* ── Dates and guests, above the rooms ──────────────── */
  const edit = $('[data-stay-edit]')!
  const opener = $<HTMLButtonElement>('[data-stay-open]')!
  const form = edit.querySelector<HTMLFormElement>('[data-form]')!
  form.querySelector('.go span')!.textContent = edit.dataset.update!
  const toggle = (on: boolean) => {
    edit.hidden = !on
    opener.setAttribute('aria-expanded', String(on))
    // The fields start from the dates on this page, also when the address had none.
    if (on) document.dispatchEvent(new CustomEvent('finder:dates', { detail: { start: trip.start, end } }))
  }
  opener.addEventListener('click', () => toggle(!!edit.hidden))
  $('[data-stay-change]')?.addEventListener('click', (e) => {
    e.preventDefault()
    toggle(true)
    document.getElementById('rooms')?.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' })
    edit.querySelector<HTMLElement>('[data-field="dates"]')?.focus({ preventScroll: true })
  })
  // The finder would go to the results; here the same hotel opens again for the new stay.
  form.addEventListener('submit', (e) => {
    if (e.defaultPrevented) return
    e.preventDefault()
    const next = new URLSearchParams(location.search)
    for (const [k, v] of new FormData(form)) if (k !== 'dest' && typeof v === 'string' && v) next.set(k, v)
    location.assign(`${location.pathname}?${next}`)
  })

  /* ── Photos: a counter on phones, all of them in one window ── */
  const track = $('[data-g-track]')
  const items = [...root.querySelectorAll<HTMLElement>('[data-g-item]')]
  const count = $('[data-g-n]')
  if (track && count) {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (count.textContent = `${f.num(items.indexOf(e.target as HTMLElement) + 1)} ${cfg.photoOf} ${f.num(items.length)}`)),
      { root: track, threshold: 0.6 },
    )
    items.forEach((el) => io.observe(el))
  }
  const dlg = $<HTMLDialogElement>('[data-photos]')!
  const showPhotos = (n = 0) => {
    dlg.showModal()
    dlg.querySelectorAll<HTMLElement>('.p-ph')[n]?.scrollIntoView({ block: n ? 'center' : 'end' })
  }
  $('[data-photos-open]')?.addEventListener('click', () => showPhotos())
  items.forEach((el, n) => el.addEventListener('click', () => showPhotos(n)))
  $('[data-photos-close]')?.addEventListener('click', () => dlg.close())

  /* ── Map: the real one, where the hotel is. Loads when it is about to be seen; without it the distances stay. ── */
  const map = $('[data-map]')
  if (map && !map.closest('.no-map')) {
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const done = waitIn(map)
        const gl = await import('./hotel-map')
          .then(({ mountHotelMap }) => mountHotelMap({ box: map, pins: [...map.querySelectorAll<HTMLElement>('[data-pin]')], lang: document.documentElement.lang || 'ar', ui: cfg.mapUi, reduce: calm.matches, pad: () => ({ top: 0, bottom: 0 }), inPage: true }))
          .catch(() => null)
        done()
        if (gl) gl.fit(['0'], false)
        else map.hidden = true
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(map)
  }

  saveShare(root)
}
