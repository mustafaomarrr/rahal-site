/**
 * Iraq's airports, live: the homepage's board (components/astro/sections/AirportWidget.astro).
 * - Starts when it is about to be seen, so the homepage itself loads nothing for it.
 * - Asks /api/airport-flights?airport=… every minute while the page is in view, and again as soon as the tab comes back.
 * - "Live", the statuses and the countdown show only for flights that really are fresh. When the source is late the board
 *   says so and shows scheduled times; when it can't be reached it says that and keeps trying.
 * - An airport nobody sends us live flights for says so, with nothing in the list.
 * - The next flight has its own row colour and says how long until it leaves or lands.
 * - Times are split-flap tiles: they turn over when a page of flights comes up, and in the clock when the minute changes.
 *   A flight whose time or status just changed keeps a volt line for a few seconds.
 */
import { STATUS_TONE, ago, clock, dayOf, isLive, shownStatus, upcoming, type Ago, type Feed, type Flight, type Kind, type ShownStatus } from '../lib/airport-board'
import { iconSvg } from '../lib/icon-client'
import { dateLocale } from '../lib/date-locale'
import { createPager } from './pager'

interface Setup {
  airport: string
  t: { live: string; paused: string; loading: string; updated: string; ago: Ago; left: Record<Kind, Ago & { hour: string; hours: string }>; tomorrow: string; none: string; late: string; down: string; off: Record<string, string>; moved: string; was: string; am: string; pm: string; status: Record<ShownStatus, string> }
  date: string
  cities: Record<string, [name: string, flag: string]>
  byName: Record<string, string>
  airlines: Record<string, [name: string, logo: string]>
}

const MIN = 60_000
const EVERY = MIN
/** A changed flight keeps its line this long. */
const MARK = 8_000
/** Flights on one page. */
const PAGE = 5
/** After these a flight has left, landed or won't: it can't be the next one. */
const OVER: ShownStatus[] = ['departed', 'landed', 'cancelled', 'diverted']

const root = document.querySelector<HTMLElement>('[data-airport]')
if (root) {
  const $ = <T extends HTMLElement = HTMLElement>(name: string) => root.querySelector<T>(`[data-ap-${name}]`)!
  const setup = JSON.parse($('setup').textContent || '{}') as Setup
  let airport = setup.airport
  const { t, date, cities, byName, airlines } = setup
  const list = $('list'), empty = $('empty')
  const dates = new Intl.DateTimeFormat(dateLocale(date), { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Baghdad' })

  let kind: Kind = 'dep'
  let feed: Feed | null = null
  let failed = false
  let drawn = ''
  /** The next flight on the open page, and where its countdown is written. */
  let next: { f: Flight; out: HTMLElement } | null = null
  /** flight → its time and status when last drawn, to notice a change */
  const seen = new Map<string, [at: number, status: string]>()
  let said = ''

  const el = (tag: string, cls: string, text = '') => {
    const e = document.createElement(tag)
    if (cls) e.className = cls
    e.textContent = text
    return e
  }
  const write = (e: HTMLElement, text: string) => { if (e.textContent !== text) e.textContent = text }
  const picture = (src: string, size: number) => {
    const img = document.createElement('img')
    Object.assign(img, { src, alt: '', width: size, height: size, decoding: 'async' })
    return img
  }
  const placeOf = (f: Flight) => cities[f.place] ?? cities[byName[f.placeName] ?? ''] ?? [f.placeName || f.place, '']
  const lineOf = (f: Flight) => airlines[f.airline] ?? [f.airlineName || f.airline, '']
  const halfOf = (pm: boolean) => (pm ? t.pm : t.am)

  /** "5:32" on tiles. Only a tile whose character changed is replaced, and that one turns over. */
  const flap = (box: HTMLElement, text: string) => {
    if (box.children.length !== text.length) box.replaceChildren(...[...text].map((c) => el('i', c === ':' ? 'is-sep' : '')))
    ;[...text].forEach((c, i) => { if (box.children[i].textContent !== c) box.children[i].replaceChildren(el('b', '', c)) })
  }

  const rowOf = (f: Flight, now: number, isNow: boolean) => {
    const status = isNow ? shownStatus(f, now) : 'scheduled'
    const li = el('li', `ap-row${status === 'cancelled' ? ' is-off' : ''}`)

    // Late data: the time it was due, not a prediction that may be old.
    const [at, pm] = clock(isNow || !f.was ? f.at : f.was)
    const when = el('p', 'ap-time')
    const tiles = el('span', 'ap-flaps')
    tiles.dir = 'ltr'
    tiles.setAttribute('aria-hidden', 'true')
    flap(tiles, at)
    const hour = el('span', 'ap-hour')
    hour.append(el('span', 'sr-only', `${at} `), tiles, el('small', '', halfOf(pm)))
    when.append(hour)
    // A moved flight says its old time when the source tells us, otherwise only that the time is new.
    const old = f.was && clock(f.was)[0]
    if (isNow && status !== 'cancelled' && (f.moved || (old && old !== at))) when.append(el('em', 'is-moved', old ? `${t.was} ${old}` : t.moved))
    const days = dayOf(f.at) - dayOf(now)
    if (days > 0) when.append(el('em', '', days === 1 ? t.tomorrow : dates.format(f.at)))

    const [place, flag] = placeOf(f)
    const city = el('p', 'ap-city')
    const badge = el('span', 'ap-flag')
    badge.setAttribute('aria-hidden', 'true')
    if (flag) badge.append(picture(flag, 44))
    else badge.innerHTML = iconSvg('place', 'size-5')
    city.append(badge, el('span', '', place))

    const flight = el('div', 'ap-flight')
    const [name, src] = lineOf(f)
    const logo = el('span', `ap-logo${src ? '' : ' is-code'}`, src ? '' : f.airline)
    logo.setAttribute('aria-hidden', 'true')
    if (src) logo.append(picture(src, 48))
    const id = el('p', 'ap-id')
    const no = el('bdi', '', f.no)
    no.dir = 'ltr'
    id.append(no, ' ', el('span', '', name))
    flight.append(logo, id)

    const state = el('div', 'ap-status')
    if (isNow) state.append(el('p', `is-${STATUS_TONE[status]}`, t.status[status]))
    li.append(when, city, flight, state)
    return li
  }

  const countdown = (now: number) => {
    if (!next) return
    const words = t.left[kind]
    // From the minute the clock shows, so the two always agree.
    const from = Math.floor(now / MIN) * MIN
    const mins = (next.f.at - from) / MIN
    write(next.out, mins > 120 ? words.hours : mins > 60 ? words.hour : ago(from, next.f.at, words))
  }

  /** The badge ("live", or not) and the line beside it. */
  const line = (now: number) => {
    const side = feed?.[kind] ?? null
    const isNow = Boolean(side && isLive(side.updatedAt, now, side.liveMin))
    const off = feed?.error === 'no_source'
    const state = isNow ? 'live' : side ? 'late' : failed || feed ? 'down' : 'wait'
    root.dataset.state = state
    const [at, pm] = side ? clock(side.updatedAt) : ['', false]
    const badge = state === 'live' ? t.live : state === 'wait' ? t.loading : t.paused
    write($('badge'), badge)
    write($('line'), state === 'live' ? `${t.updated} ${ago(side!.updatedAt, now, t.ago)}`
      : side ? `${t.late} ${t.updated} ${at} ${halfOf(pm)}${dayOf(side.updatedAt) === dayOf(now) ? '' : ` · ${dates.format(side.updatedAt)}`}` : '')
    // Read out only when it goes from live to late or back, not every minute.
    const words = state === 'late' ? t.late : state === 'down' && !off ? t.down : badge
    if (state !== 'wait' && said !== words) { if (said) $('say').textContent = words; said = words }
  }

  /** One sentence on the board instead of flights; '' takes it away. */
  const message = (text: string) => {
    write($('empty-text'), text)
    empty.hidden = !text
    list.hidden = Boolean(text)
  }

  /** `enter`: another page, airport or direction, so the tiles turn over. `keep`: the reader stays on the open page. */
  const draw = (enter = false, keep = true) => {
    const now = Date.now()
    const side = feed?.[kind] ?? null
    line(now)
    // Nothing yet and nothing wrong: the empty rows stay.
    if (!feed && !failed) return
    list.setAttribute('aria-busy', 'false')
    const isNow = Boolean(side && isLive(side.updatedAt, now, side.liveMin))
    const rows = side ? upcoming(side.flights, now) : []
    pager.count(rows.length, keep)
    message(feed?.error === 'no_source' ? t.off[airport] : !side ? t.down : rows.length ? '' : t.none)
    const shown = rows.slice(pager.from, pager.to)
    const first = isNow ? rows.find((f) => f.at > now - MIN && !OVER.includes(shownStatus(f, now))) : undefined

    // Rebuilt only when something on it changed, so the page stays still in between.
    const key = JSON.stringify([airport, kind, isNow, dayOf(now), first?.no, shown.map((f) => [f.no, f.at, f.was, isNow ? shownStatus(f, now) : ''])])
    if (key === drawn && !enter) return countdown(now)
    drawn = key
    next = null
    const items: HTMLElement[] = []
    for (const f of shown) {
      const li = rowOf(f, now, isNow)
      if (f === first) {
        li.classList.add('is-next')
        const out = el('p', 'ap-left')
        // "Scheduled" says less than the countdown, which takes its place.
        const state = li.querySelector('.ap-status')!
        if (shownStatus(f, now) === 'scheduled') state.replaceChildren(out)
        else state.append(out)
        next = { f, out }
      }
      const id = `${kind} ${f.no} ${dayOf(f.at)}`
      const was = seen.get(id)
      if (!enter && isNow && was && (was[0] !== f.at || was[1] !== f.status)) {
        li.classList.add('is-new')
        if (was[0] !== f.at) li.classList.add('is-new-time')
        if (was[1] !== f.status) li.classList.add('is-new-status')
        window.setTimeout(() => li.classList.remove('is-new', 'is-new-time', 'is-new-status'), MARK)
      }
      seen.set(id, [f.at, f.status])
      li.style.setProperty('--i', String(items.length))
      items.push(li)
    }
    countdown(now)
    list.classList.toggle('is-in', enter)
    list.replaceChildren(...items)
  }
  const pager = createPager(root.querySelector<HTMLElement>('[data-pager="airport"]')!, { size: PAGE, top: list, onPage: () => draw(true) })

  const press = (name: string, picked: string) => root.querySelectorAll(`[data-ap-${name}]`).forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute(`data-ap-${name}`) === picked)))
  root.querySelectorAll<HTMLElement>('[data-ap-tab]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.apTab === kind) return
    kind = b.dataset.apTab as Kind
    root.dataset.show = kind
    press('tab', kind)
    draw(true, false)
  }))
  root.querySelectorAll<HTMLElement>('[data-ap-port]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.apPort === airport) return
    airport = b.dataset.apPort!
    press('port', airport)
    feed = null
    failed = false
    drawn = ''
    next = null
    seen.clear()
    // The last airport's flights fade while the new ones come, so nothing jumps.
    list.setAttribute('aria-busy', 'true')
    line(Date.now())
    void load()
  }))

  let last = 0
  let timer = 0
  const later = (ms: number) => { window.clearTimeout(timer); timer = window.setTimeout(() => { if (document.visibilityState === 'visible') void load() }, ms) }
  const load = async (again = false) => {
    if (!again) last = Date.now()
    const first = !feed
    const asked = airport
    try {
      const res = await fetch(`/api/airport-flights?airport=${airport}`, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(20_000) })
      if (!res.ok) throw new Error(String(res.status))
      const got = (await res.json()) as Feed
      if (asked !== airport) return // another airport was picked meanwhile
      // One side can be missing for a moment: keep the copy already here, with its own time.
      feed = { ...got, dep: got.dep ?? feed?.dep ?? null, arr: got.arr ?? feed?.arr ?? null }
      failed = false
      // The shared copy had run out and a new one is being fetched right now: take that instead of waiting a minute.
      if (!again && res.headers.get('x-vercel-cache') === 'STALE') window.setTimeout(() => void load(true), 4_000)
    } catch {
      if (asked !== airport) return
      failed = true
    }
    draw(first, !first)
    if (!again) later(EVERY)
  }

  /** The hall's clock: Iraq's time, whatever the phone's own zone is. */
  const tell = () => {
    const now = Date.now()
    const [at, pm] = clock(now)
    $<HTMLTimeElement>('now').dateTime = new Date(now).toISOString()
    write($('now-text'), `${at} `)
    flap($('now-flaps'), at)
    write($('now-half'), halfOf(pm))
  }

  let started = false
  const near = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    near.disconnect()
    started = true
    void load()
  }, { rootMargin: '400px 0px' })
  near.observe(root)
  window.setInterval(() => { if (feed && document.visibilityState === 'visible') line(Date.now()) }, 5_000)
  // The clock and the countdown turn with the minute.
  const tick = () => { tell(); if (started) draw(); window.setTimeout(tick, MIN - (Date.now() % MIN) + 50) }
  tick()
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return
    tell()
    if (!started) return
    draw()
    if (Date.now() - last > 10_000) void load()
    else later(EVERY - (Date.now() - last))
  })
}

export {}
