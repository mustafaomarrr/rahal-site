/**
 * Hotel detail page (/hotel/[id]). Reads the trip from the URL, re-prices the rooms for those dates the same
 * way the results cards do, lets you pick a room (booking card on laptops, price bar on phones), and carries
 * everything on to checkout. Gallery: swipe counter on phones, "All photos" dialog from tablets up.
 */
import { announcer, carryQuery, fmt, followTabs, readTrip, saveShare, setText, tripBase, tripFactor } from './detail-common'
import { roomNight } from '../lib/price'
import { waitIn } from './loader'
import { freeCancelBy } from '../lib/trip-rules'

type Cfg = {
  intl: string
  currency: string
  nights: { one: string; other: string }
  guests: { one: string; many: string; room: string; rooms: string }
  photoOf: string
  hotel: number
  /** Taxes and fees, % of the room price: every price on the page includes them, like the results card. */
  tax: number
  freeDays: number
  cancelNo: string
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
  const trip = readTrip(q, 'hotels')
  const factor = tripFactor(trip, cfg.city, 'hotels')
  const nightsWord = trip.nights === 1 ? cfg.nights.one : cfg.nights.other
  const guests = trip.adults + trip.children

  setText(root, '[data-dates]', f.range(trip.start, trip.end))
  setText(root, '[data-guests]', `${f.num(guests)} ${guests === 1 ? cfg.guests.one : cfg.guests.many} · ${f.num(trip.rooms)} ${trip.rooms === 1 ? cfg.guests.room : cfg.guests.rooms}`)
  setText(root, '[data-nights-label]', `${f.num(trip.nights)} ${nightsWord}`)
  // Free cancellation: the same window and wording as checkout (check-in minus hotelPolicy.freeCancelDays). When that
  // day has passed, nothing on the page promises it: the rooms take the non-refundable tag the twin room always has.
  const freeBy = freeCancelBy(trip.start, cfg.freeDays)
  const freeEl = root.querySelector<HTMLElement>('[data-free-until]')
  if (freeEl) freeEl.textContent = freeBy ? freeEl.dataset.freeUntil!.replace('{date}', f.day(freeBy)) : cfg.cancelNo
  if (!freeBy) {
    const noTag = root.querySelector('[data-room][data-free="false"] .tag')
    if (noTag) root.querySelectorAll('[data-room][data-free="true"] .tag.is-good').forEach((el) => el.replaceWith(noTag.cloneNode(true)))
    root.querySelector('.hl-i.is-good')?.remove()
  }

  /* ── Rooms: prices for these dates ──────────────────── */
  const rooms = [...root.querySelectorAll<HTMLElement>('[data-room]')]
  const night = (el: HTMLElement) => roomNight(Number(el.dataset.base), factor, cfg.tax)
  const stay = (el: HTMLElement) => night(el) * trip.nights * trip.rooms
  for (const el of rooms) {
    setText(el, '[data-money="night"]', f.money(night(el)))
    setText(el, '[data-money="stay"]', f.money(stay(el)))
  }
  const cheapest = Math.min(...rooms.map(night))
  setText(root, '[data-from-price]', f.money(cheapest))
  setText(root, '[data-bar-price]', f.money(cheapest))
  setText(root, '[data-total]', f.money(cheapest * trip.nights * trip.rooms))
  setText(root, '[data-inst]', `${f.parts} × ${f.monthly(cheapest * trip.nights * trip.rooms)}`)
  tripBase(cheapest * trip.nights * trip.rooms)

  /* ── Pick a room ────────────────────────────────────── */
  const goLinks = [...root.querySelectorAll<HTMLAnchorElement>('[data-book-go]')]
  let picked: HTMLElement | null = null
  const say = announcer(root)
  const totalWord = root.querySelector<HTMLElement>('[data-live]')?.dataset.label ?? ''
  const pick = (el: HTMLElement, speak = true) => {
    picked = el
    rooms.forEach((r) => {
      r.classList.toggle('is-on', r === el)
      r.querySelector('[data-pick]')?.setAttribute('aria-pressed', String(r === el))
    })
    const total = stay(el)
    setText(root, '[data-room-name]', el.dataset.name ?? '')
    setText(root, '[data-room-name-bar]', `${el.dataset.name} · ${f.num(trip.nights)} ${nightsWord}`)
    setText(root, '[data-bar-price]', f.money(total))
    setText(root, '[data-total]', f.money(total))
    setText(root, '[data-inst]', `${f.parts} × ${f.monthly(total)}`)
    if (speak) say(`${el.dataset.name} · ${totalWord} ${f.money(total)}`)
    goLinks.forEach((a) => {
      const label = a.querySelector<HTMLElement>('[data-go-label]')
      if (label) label.textContent = label.dataset.book ?? ''
      a.dataset.carry = `kind=hotel&hotel=${cfg.hotel}&dest=${cfg.city}&room=${el.dataset.room}`
    })
    carryQuery(root)
    tripBase(total)
  }
  rooms.forEach((el) => el.querySelector('[data-pick]')?.addEventListener('click', () => pick(el)))
  // Until a room is picked, the book buttons take you to the rooms instead of checkout.
  goLinks.forEach((a) =>
    a.addEventListener('click', (e) => {
      if (picked) return
      e.preventDefault()
      const sec = document.getElementById('rooms')
      sec?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      sec?.querySelector<HTMLElement>('[data-pick]')?.focus({ preventScroll: true })
    }),
  )
  const want = q.get('room')
  const pre = want && rooms.find((r) => r.dataset.room === want)
  if (pre) pick(pre, false)
  carryQuery(root)

  /* ── Gallery counter (phones) + all photos dialog ───── */
  const track = root.querySelector<HTMLElement>('[data-g-track]')
  const items = [...root.querySelectorAll<HTMLElement>('[data-g-item]')]
  const count = root.querySelector<HTMLElement>('[data-g-n]')
  if (track && count) {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (count.textContent = `${f.num(items.indexOf(e.target as HTMLElement) + 1)} ${cfg.photoOf} ${f.num(items.length)}`)),
      { root: track, threshold: 0.6 },
    )
    items.forEach((el) => io.observe(el))
  }
  const dlg = root.querySelector<HTMLDialogElement>('[data-photos]')
  const openPhotos = () => dlg?.showModal()
  root.querySelector('[data-photos-open]')?.addEventListener('click', openPhotos)
  // Tablet/laptop grid: any photo opens the full set.
  items.forEach((el) => el.addEventListener('click', () => matchMedia('(min-width: 48rem)').matches && openPhotos()))
  root.querySelector('[data-photos-close]')?.addEventListener('click', () => dlg?.close())
  dlg?.addEventListener('click', (e) => e.target === dlg && dlg.close())

  /* ── Map: the real one, where the hotel is. Loads when it is about to be seen; without it the distances stay. ── */
  const map = root.querySelector<HTMLElement>('[data-map]')
  if (map) {
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const done = waitIn(map)
        const gl = await import('./hotel-map')
          .then(({ mountHotelMap }) => mountHotelMap({ box: map, pins: [...map.querySelectorAll<HTMLElement>('[data-pin]')], lang: document.documentElement.lang || 'ar', ui: cfg.mapUi, reduce: matchMedia('(prefers-reduced-motion: reduce)').matches, pad: () => ({ top: 0, bottom: 0 }), inPage: true }))
          .catch(() => null)
        done()
        if (gl) gl.fit(['0'], false)
        else map.hidden = true
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(map)
  }

  followTabs(root.querySelector('[data-tabs]'))
  saveShare(root)
}
