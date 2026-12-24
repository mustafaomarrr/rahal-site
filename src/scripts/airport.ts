/**
 * An airport's flights, live (/flights/baghdad-airport, /flights/erbil-airport …).
 * - Asks /api/airport-flights?airport=… every minute while the page is in view, and again as soon as the tab comes back.
 *   The ring beside "live" fills until the next ask, and "last update … minutes ago" counts by itself.
 * - "Live" and the time of the last update show only for flights that really are fresh. When the source is late the
 *   page says so and shows scheduled times without statuses; when it can't be reached it says that and keeps trying.
 * - An airport nobody sends us live flights for says so, with nothing in the list.
 * - A flight whose time or status just changed: the new word or time rolls in, over a volt line that stays a few seconds.
 */
import { STATUS_TONE, ago, clock, dayOf, isLive, matches, shownStatus, upcoming, type Ago, type Feed, type Flight, type Kind, type ShownStatus } from '../lib/airport-board'
import { iconSvg } from '../lib/icon-client'
import { dateLocale } from '../lib/date-locale'

interface Setup {
  airport: string
  t: { live: string; auto: string; updated: string; ago: Ago; tomorrow: string; none: string; noMatch: string; late: string; down: string; off: string; moved: string; was: string; am: string; pm: string; status: Record<ShownStatus, string> }
  date: string
  cities: Record<string, [name: string, hay: string, flag: string]>
  byName: Record<string, string>
  airlines: Record<string, [name: string, hay: string, logo: string]>
}

const EVERY = 60_000
/** A changed flight keeps its line this long. */
const MARK = 8_000
/** Flights shown before "show all". */
const FIRST = 12

const root = document.querySelector<HTMLElement>('[data-airport]')
if (root) {
  const $ = <T extends HTMLElement = HTMLElement>(name: string) => root.querySelector<T>(`[data-ap-${name}]`)!
  const { airport, t, date, cities, byName, airlines } = JSON.parse($('setup').textContent || '{}') as Setup
  const list = $('list'), live = $('live'), empty = $('empty'), more = $('more'), q = $<HTMLInputElement>('q'), clear = $('clear')
  const time = $<HTMLTimeElement>('now')
  const params = new URLSearchParams(location.search)
  const dates = new Intl.DateTimeFormat(dateLocale(date), { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Baghdad' })

  let kind: Kind = params.get('show') === 'arr' ? 'arr' : 'dep'
  let feed: Feed | null = null
  let failed = false
  let all = false
  let drawn = ''
  /** flight → its time and status when last drawn, to notice a change */
  const seen = new Map<string, [at: number, status: string]>()
  let said = ''

  const el = (tag: string, cls: string, text = '') => {
    const e = document.createElement(tag)
    if (cls) e.className = cls
    e.textContent = text
    return e
  }
  const placeOf = (f: Flight) => cities[f.place] ?? cities[byName[f.placeName] ?? ''] ?? [f.placeName || f.place, `${f.place} ${f.placeName}`, '']
  const lineOf = (f: Flight) => airlines[f.airline] ?? [f.airlineName || f.airline, f.airlineName, '']
  const halfOf = (pm: boolean) => (pm ? t.pm : t.am)
  const fill = (e: HTMLElement, ms: number) => {
    const [at, pm] = clock(ms)
    e.replaceChildren(`${at} `, el('small', '', halfOf(pm)))
  }

  const rowOf = (f: Flight, now: number, isNow: boolean) => {
    const status = isNow ? shownStatus(f, now) : 'scheduled'
    // Late data: the time it was due, not a prediction that may be old.
    const li = el('li', `ap-row${status === 'cancelled' ? ' is-off' : ''}`)
    const when = el('p', 'ap-time')
    fill(when, isNow || !f.was ? f.at : f.was)
    // A moved flight shows its old time struck through beside the new one, when the source tells us the old one.
    if (f.was && isNow && status !== 'cancelled') {
      const old = el('s', '', clock(f.was)[0])
      old.prepend(el('span', 'sr-only', `${t.was} `))
      when.prepend(old)
    }
    if (f.moved && isNow && status !== 'cancelled') when.append(el('em', '', t.moved))
    const flight = el('div', 'ap-flight')
    const [name, , src] = lineOf(f)
    const logo = el('span', `ap-logo${src ? '' : ' is-code'}`)
    logo.setAttribute('aria-hidden', 'true')
    if (src) {
      const img = document.createElement('img')
      Object.assign(img, { src, alt: '', width: 48, height: 48, decoding: 'async' })
      logo.append(img)
    } else logo.textContent = f.airline
    const id = el('p', 'ap-id')
    const no = el('bdi', '', f.no)
    no.dir = 'ltr'
    id.append(no, el('span', '', name))
    flight.append(logo, id)
    const [place, , src2] = placeOf(f)
    const city = el('p', 'ap-city')
    const badge = el('span', 'ap-flag')
    badge.setAttribute('aria-hidden', 'true')
    if (src2) {
      const img = document.createElement('img')
      Object.assign(img, { src: src2, alt: '', width: 44, height: 44, decoding: 'async' })
      badge.append(img)
    } else badge.innerHTML = iconSvg('place', 'size-5')
    city.append(badge, el('span', '', place))
    li.append(city, when, flight, el('p', `ap-status is-${STATUS_TONE[status]}`, isNow ? t.status[status] : ''))
    return li
  }

  /** "Live … last update 3 minutes ago", or what is wrong. Only the text that differs is written, so the ring keeps turning. */
  const line = (now: number) => {
    const side = feed?.[kind] ?? null
    const isNow = Boolean(side && isLive(side.updatedAt, now, side.liveMin))
    const [at, pm] = side ? clock(side.updatedAt) : ['', false]
    const words = !side ? [t.down] : isNow ? [t.live, t.auto, `${t.updated} ${ago(side.updatedAt, now, t.ago)}`]
      : [t.late, `${t.updated} ${at} ${halfOf(pm)}${dayOf(side.updatedAt) === dayOf(now) ? '' : ` · ${dates.format(side.updatedAt)}`}`]
    live.classList.toggle('is-late', !isNow)
    live.classList.toggle('is-now', isNow)
    if (live.children.length !== words.length) live.replaceChildren(...words.map((w, i) => el(isNow && i === 0 ? 'b' : 'span', '', w)))
    else words.forEach((w, i) => { if (live.children[i].textContent !== w) live.children[i].textContent = w })
    // Read out only when it goes from live to late or back, not every minute.
    if (said !== words[0]) { if (said) $('say').textContent = words[0]; said = words[0] }
  }

  const draw = (enter = false) => {
    const now = Date.now()
    fill(time, now)
    time.dateTime = new Date(now).toISOString()
    $('date').textContent = dates.format(now)

    const off = feed?.error === 'no_source'
    root.classList.toggle('is-none', off)
    if (off) {
      empty.hidden = false
      empty.textContent = t.off
      more.hidden = true
      return
    }
    const side = feed?.[kind] ?? null
    const isNow = Boolean(side && isLive(side.updatedAt, now, side.liveMin))
    // Nothing yet and nothing wrong: the skeleton stays.
    if (!side && !failed && !feed) return
    line(now)

    const query = q.value
    clear.hidden = !query
    const rows = side ? upcoming(side.flights, now).filter((f) => matches(f, query, `${placeOf(f)[1]} ${lineOf(f)[1]}`)) : []
    const shown = all || query ? rows : rows.slice(0, FIRST)
    more.hidden = shown.length === rows.length
    empty.hidden = !side || rows.length > 0
    empty.textContent = query ? t.noMatch : t.none
    list.setAttribute('aria-busy', 'false')

    // Rebuilt only when something on it changed, so the page stays still in between.
    const key = JSON.stringify([kind, isNow, shown.map((f) => [f.no, f.at, isNow ? shownStatus(f, now) : ''])])
    if (key === drawn && !enter) return
    drawn = key
    let day = dayOf(now)
    const items: HTMLElement[] = []
    for (const f of shown) {
      if (dayOf(f.at) > day) {
        day = dayOf(f.at)
        items.push(el('li', 'ap-day', `${t.tomorrow}، ${dates.format(f.at)}`.replace('،', document.documentElement.lang === 'en' ? ',' : '،')))
      }
      const li = rowOf(f, now, isNow)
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
    list.classList.toggle('is-in', enter)
    list.replaceChildren(...items)
  }

  const show = (next: Kind) => {
    kind = next
    root.dataset.show = kind
    // Another airport opens on the same side.
    root.querySelectorAll<HTMLAnchorElement>('[data-ap-port]').forEach((a) => { a.search = kind === 'arr' ? '?show=arr' : '' })
    root.querySelectorAll('[data-ap-tab]').forEach((b) => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.apTab === kind)))
  }
  /** The address follows the view, so it can be sent to whoever is waiting at the airport. */
  const remember = () => {
    const url = new URL(location.href)
    if (kind === 'arr') url.searchParams.set('show', 'arr')
    else url.searchParams.delete('show')
    if (q.value.trim()) url.searchParams.set('q', q.value.trim())
    else url.searchParams.delete('q')
    history.replaceState(history.state, '', url)
  }

  root.querySelectorAll<HTMLElement>('[data-ap-tab]').forEach((b) => b.addEventListener('click', () => {
    show(b.dataset.apTab as Kind)
    all = false
    draw(true)
    remember()
  }))
  q.addEventListener('input', () => { draw(); remember() })
  clear.addEventListener('click', () => { q.value = ''; draw(); remember(); q.focus() })
  $('form').addEventListener('submit', (e) => { e.preventDefault(); q.blur() })
  more.addEventListener('click', () => {
    const at = list.children.length
    all = true
    draw()
    ;(list.children[at] as HTMLElement | undefined)?.setAttribute('tabindex', '-1')
    ;(list.children[at] as HTMLElement | undefined)?.focus({ preventScroll: true })
  })

  let last = 0
  let next = 0
  const later = (ms: number) => { window.clearTimeout(next); next = window.setTimeout(() => { if (document.visibilityState === 'visible') void load() }, ms) }
  const load = async (again = false) => {
    if (!again) last = Date.now()
    const first = !feed
    try {
      const res = await fetch(`/api/airport-flights?airport=${airport}`, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(20_000) })
      if (!res.ok) throw new Error(String(res.status))
      const got = (await res.json()) as Feed
      // One side can be missing for a moment: keep the copy already here, with its own time.
      feed = { ...got, dep: got.dep ?? feed?.dep ?? null, arr: got.arr ?? feed?.arr ?? null }
      failed = false
      // The shared copy had run out and a new one is being fetched right now: take that instead of waiting a minute.
      if (!again && res.headers.get('x-vercel-cache') === 'STALE') window.setTimeout(() => void load(true), 4_000)
    } catch {
      failed = true
    }
    draw(first)
    if (again) return
    later(EVERY)
    // The ring starts over: the page has just looked.
    live.classList.remove('is-beat')
    void live.offsetWidth
    live.classList.add('is-beat')
  }

  q.value = params.get('q') ?? ''
  show(kind)
  root.querySelector('[data-ap-port][aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' })
  draw()
  void load()
  window.setInterval(() => { if (feed && feed.error !== 'no_source' && document.visibilityState === 'visible') line(Date.now()) }, 5_000)
  // The clock turns with the minute.
  const tick = () => { draw(); window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50) }
  window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return
    draw()
    if (Date.now() - last > 10_000) void load()
    else later(EVERY - (Date.now() - last))
  })
}

export {}
