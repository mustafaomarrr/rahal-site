/**
 * Search results pages v2 (flights, hotels, eSIM). Static site, so everything here is client-side:
 * reads the finder's URL into the summary, runs the dates (trip-calendar.ts, stay-bar.ts), re-prices the sample cards
 * for the picked dates, sorts, filters (pills, quick chips), flight details, hotel photos and
 * map view, and the eSIM plan builder. Motion: results show at once (no skeleton), cards rise in,
 * re-sorting uses a view transition when the browser has one; all off with reduced motion.
 */
import { createPager } from './pager'
import { waitIn } from './loader'
import { slide } from './scroll'
import { monthlyPart, SHOWN_MONTHS } from '../lib/aqsati'
import { dateLocale } from '../lib/date-locale'
import { paintLegs, type LegWords } from './flight-legs'
import { dayFactor, isoDay, parseDay } from '../lib/day-price'
import { roomNight, ticketTotal } from '../lib/price'
import { hotelPeople, tripPeople } from '../lib/trip-rules'
import { initStayBar } from './stay-bar'
import { initTripCalendar, type DatesLabels } from './trip-calendar'
import type { HotelMap } from './hotel-map'
import type { HotelWords } from '../lib/hotels'
import { localeOfLang } from '../lib/i18n'
import { initCompare, type CompareLabels } from './compare'
import { listSep } from '../lib/sr-join'

type Cfg = {
  service: 'flights' | 'hotels' | 'esim'
  intl: string
  names: Record<string, string>
  classes: string[]
  one: string
  many: string
  room: string
  rooms: string
  round: string
  oneway: string
  nightWords: { one: string; few: string; other: string }
  dayWords: { one: string; few: string; other: string }
  plural: string
  resultWords: { one: string; few: string; other: string }
  hotelsIn: string
  esimFor: string
  /** eSIM: region code -> how many countries its plans cover, in words. */
  covers?: Record<string, string>
  currency: string
  base: number
  dates?: DatesLabels
  unlimited: string
  /** Hotels: words for the cards of a city other than the built one (hotel-city.ts). */
  hotelWords?: HotelWords
  cmp: CompareLabels & { perNight: string; perPerson: string; total: string }
  /** Hotels: labels inside the live map, and the list separator for the page language. */
  legs?: LegWords
  mapUi?: { title: string; marker: string; credit: string; feedback: string }
  listSep?: string
}

const DAY = 86_400_000

/** In the page and laid out (not display: none). */
const onScreen = (el: HTMLElement | null) => !!el?.isConnected && el.getClientRects().length > 0

export async function initSearchResults() {
  const root = document.querySelector<HTMLElement>('[data-search]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.search!) as Cfg
  const q = new URLSearchParams(location.search)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const nf = new Intl.NumberFormat(cfg.intl)
  const dl = dateLocale(cfg.intl)
  const df = new Intl.DateTimeFormat(dl, { day: 'numeric', month: 'short' })
  const legDf = new Intl.DateTimeFormat(dl, { weekday: 'long', day: 'numeric', month: 'long' })
  const name = (code: string | null) => (code ? cfg.names[code] ?? code : '')
  const set = (sel: string, text: string) => document.querySelectorAll<HTMLElement>(sel).forEach((el) => (el.textContent = text))
  const plural = (n: number, w: { one: string; few: string; other: string }) => {
    const r = new Intl.PluralRules(cfg.plural).select(n)
    return r === 'one' ? w.one : r === 'few' ? w.few : w.other
  }
  /** "4 nights"; two takes the few form in Arabic. */
  const nightsText = (n: number) => `${nf.format(n)} ${n === 2 ? cfg.nightWords.few : plural(n, cfg.nightWords)}`
  const money = (n: number) => `${nf.format(n)} ${cfg.currency}`
  const saveUrl = () => {
    history.replaceState(null, '', `${location.pathname}?${q}`)
  }
  /** Short polite message for screen readers (a count, a sort), instead of reading the whole list. */
  const announcer = root.querySelector<HTMLElement>('[data-announce]')
  let sayT = 0
  const say = (text: string) => {
    if (!announcer) return
    clearTimeout(sayT)
    sayT = window.setTimeout(() => {
      announcer.textContent = ''
      requestAnimationFrame(() => (announcer.textContent = text))
    }, 350)
  }
  const countText = (n: number) => `${nf.format(n)} ${plural(n, cfg.resultWords)}`

  // "Edit search" opens the search box with this trip filled in (with the dates as they are now).
  const edit = root.querySelector<HTMLAnchorElement>('[data-edit]')
  edit?.addEventListener('click', () => (edit.href = `${edit.pathname}${location.search}`))

  /* ── State from the URL ───────────────────────────── */
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const [d1, d2] = (q.get('dates') ?? '').split('_')
  let start = parseDay(d1) ?? new Date(today.getTime() + 7 * DAY)
  if (start < today) start = new Date(today)
  let end = parseDay(d2)
  let oneway = cfg.service === 'flights' && (q.get('trip') === 'oneway' || (!!d1 && !d2))
  if (!end && !oneway) end = new Date(start.getTime() + 7 * DAY)
  if (end && end <= start) end = new Date(start.getTime() + DAY)
  const from = q.get('from') || 'BGW'
  const to = q.get('to') || 'IST'
  const dest = q.get('dest') || 'IST'
  const country = q.get('country') || 'TR'
  const seed = cfg.service === 'flights' ? `${from}-${to}` : dest
  let rooms = 1
  let guests = { adults: 2, children: 0, rooms: 1 }
  if (cfg.hotelWords) {
    if (dest !== 'IST') {
      const { showCity } = await import('./hotel-city')
      if (!showCity(root, dest, localeOfLang(document.documentElement.lang || 'ar'), cfg.hotelWords)) q.set('state', 'empty')
      root.classList.remove('is-swap')
    }
    // A city whose hotels have no known star class gets no star filter.
    if (!root.querySelector('[data-item][data-stars="3"], [data-item][data-stars="4"], [data-item][data-stars="5"]')) {
      root.querySelector('[data-group="stars"]')?.closest<HTMLElement>('[data-pop]')?.remove()
      root.querySelector('[data-chip="stars:5"]')?.remove()
    }
  }

  const renderDates = () => {
    // Flights: a trip over New Year drops the years, so the dates stay on one line on a phone.
    const short = cfg.service === 'flights' && !!end && end.getFullYear() !== start.getFullYear()
    set('[data-meta-dates]', !end ? df.format(start) : short ? `${df.format(start)} – ${df.format(end)}` : df.formatRange(start, end))
    set('[data-meta-trip]', oneway ? cfg.oneway : cfg.round)
    // The opened flight names the day of each leg.
    set('[data-leg-date="out"]', legDf.format(start))
    if (end) set('[data-leg-date="back"]', legDf.format(end))
    root.querySelectorAll<HTMLElement>('[data-leg="back"]').forEach((el) => (el.hidden = oneway))
  }

  if (cfg.service === 'flights') {
    set('[data-from-name]', name(from))
    set('[data-to-name]', name(to))
    set('[data-from-code]', from)
    set('[data-to-code]', to)
    // Flight times, stops and landing times for this route, from real airport positions.
    paintLegs(root, cfg.legs!, from, to, start, oneway ? null : end, name)
    const people = tripPeople(q.get('people'))
    const travellers = people.adults + people.children + people.infants
    set('[data-meta-people]', `${nf.format(travellers)} ${travellers === 1 ? cfg.one : cfg.many} · ${cfg.classes[Number(q.get('cabin')) || 0] ?? cfg.classes[0]}`)
    set('[data-travellers]', `${nf.format(travellers)} ${travellers === 1 ? cfg.one : cfg.many}`)
  } else if (cfg.service === 'hotels') {
    set('[data-head]', `${cfg.hotelsIn} ${name(dest)}`)
    set('[data-city]', name(dest))
    guests = hotelPeople(q.get('people'))
    rooms = guests.rooms
  } else {
    set('[data-head]', `${cfg.esimFor} ${name(country)}`)
    set('[data-country]', name(country))
    // Keep only the plans of the place asked for: a region's own, else the ones for a single country.
    const covers = cfg.covers?.[country]
    const cards = [...root.querySelectorAll<HTMLElement>('[data-list] > [data-item]')]
    cards.forEach((el) => {
      if (el.dataset.region === (covers ? country : '')) el.hidden = false
      else el.remove()
    })
    const n = root.querySelectorAll('[data-list] > [data-item]').length
    set('[data-count]', nf.format(n))
    set('[data-count-word]', plural(n, cfg.resultWords))
    if (covers) {
      const line = root.querySelector<HTMLElement>('[data-covers]')!
      line.textContent = covers
      line.hidden = false
    }
  }
  /** Flight results keep the search card on the page: its dates follow the trip (home-finder.ts listens). */
  const tellFinder = () => {
    if (cfg.service === 'flights') document.dispatchEvent(new CustomEvent('finder:dates', { detail: { start, end: oneway ? null : end } }))
  }
  if (cfg.service !== 'esim') renderDates()
  tellFinder()

  /* ── Results, skeleton and prices ─────────────────── */
  const results = root.querySelector<HTMLElement>('[data-results]')!
  const list = root.querySelector<HTMLElement>('[data-list]')!
  const items = () => [...list.querySelectorAll<HTMLElement>('[data-item]')]
  // Page numbers under the flights and hotels. A new sort or filter starts on page 1.
  const pagerNav = root.querySelector<HTMLElement>('[data-pager]')
  const pager = pagerNav && createPager(pagerNav, { size: 5, top: list, onPage: () => stagger(true) })
  const stagger = (samePage = false) => {
    const on = items().filter((el) => !el.hidden)
    pager?.show(on, samePage)
    on.filter((el) => !el.classList.contains('is-off-page'))
      .forEach((el, n) => {
        el.style.setProperty('--n', String(n))
        el.classList.toggle('is-first', n === 0)
      })
  }
  const loadingNote = root.querySelector<HTMLElement>('[data-loading-note]')
  const errorBox = root.querySelector<HTMLElement>('[data-error]')
  const errorLead = root.querySelector<HTMLElement>('[data-error-lead]')
  const errorTitle = root.querySelector<HTMLElement>('[data-error-title]')
  /** Always in the page, outside aria-busy, so filling it is announced (a revealed role=alert often isn't). */
  const alertBox = root.querySelector<HTMLElement>('[data-alert]')
  const offlineBar = root.querySelector<HTMLElement>('[data-offline-bar]')
  /** True once cards (or the empty state) have been shown: going offline then keeps them, with a small notice. */
  let loaded = false
  /** Set by Try again and the nearby dates: their button goes away, so focus moves to what replaced it. */
  let focusNext = false
  const focusResults = () => {
    if (!focusNext) return
    focusNext = false
    const state = [...root.querySelectorAll<HTMLElement>('[data-error], [data-empty]')].find((el) => !el.hidden)
    const target = state ?? root.querySelector<HTMLElement>('[data-count-line]')
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' })
  }
  /** ?state=loading | empty | error shows that state for review (and is what a failed API call will use). */
  let forced = q.get('state')
  const setLoading = (on: boolean) => {
    results.classList.toggle('is-loading', on)
    results.setAttribute('aria-busy', String(on))
    if (loadingNote) loadingNote.textContent = on ? loadingNote.dataset.text ?? '' : ''
  }
  const showError = (offline: boolean) => {
    setLoading(false)
    results.classList.add('is-failed')
    const lead = (offline ? errorLead?.dataset.offlineText : errorLead?.dataset.errorText) ?? ''
    if (errorLead) errorLead.textContent = lead
    if (errorBox) errorBox.hidden = false
    if (alertBox) alertBox.textContent = `${errorTitle?.textContent?.trim() ?? ''} ${lead}`
    root.querySelectorAll<HTMLElement>('[data-empty]').forEach((el) => (el.hidden = true))
    focusResults()
  }
  const setOffline = (on: boolean) => {
    if (offlineBar) offlineBar.hidden = !on
  }
  /** Show the cards (or the state the page is in). */
  const finish = (after?: () => void) => {
    if (forced === 'loading') return
    if (forced === 'error' || !navigator.onLine) return showError(!navigator.onLine)
    setLoading(false)
    if (!form) esimEmpty()
    after?.()
    stagger()
    loaded = true
    focusResults()
  }
  // The results are in the page already, so they show at once (no pretend wait). The skeleton and
  // setLoading stay for ?state=loading and a real fetch later.
  const reload = (after?: () => void) => {
    if (forced === 'loading') return setLoading(true)
    finish(after)
  }
  const retry = () => {
    if (forced) {
      forced = null
      q.delete('state')
      saveUrl()
    }
    results.classList.remove('is-failed')
    if (errorBox) errorBox.hidden = true
    if (alertBox) alertBox.textContent = ''
    reload(() => (form ? apply() : esimEmpty()))
  }
  root.querySelector('[data-retry]')?.addEventListener('click', () => {
    focusNext = true
    retry()
  })
  addEventListener('online', () => {
    setOffline(false)
    if (errorBox && !errorBox.hidden) retry()
  })
  /** Offline after the results are in: keep them and say they may be out of date. Before: the error state. */
  addEventListener('offline', () => {
    if (loaded && !results.classList.contains('is-failed')) setOffline(true)
    else showError(true)
  })

  const range = root.querySelector<HTMLInputElement>('[data-range]')
  /** Flights: the price has a lowest end too, on the same line. */
  const rangeLo = root.querySelector<HTMLInputElement>('[data-range-lo]')
  const rangeOut = root.querySelector<HTMLElement>('[data-range-out]')
  /** The price limit, everywhere it shows: the amount, the filled part of the line, and its two ends. */
  const priceEnds = () => {
    const [from, to] = [Number(rangeLo?.value ?? 0), range ? Number(range.value) : Infinity]
    return { from, to, low: !!rangeLo && from > Number(rangeLo.min), high: !!range && to < Number(range.max) }
  }
  const showRange = () => {
    if (!range) return
    const [v, lo, hi] = [range.value, range.min, range.max].map(Number)
    const amount = money(v)
    const at = (n: number) => String((n - lo) / (hi - lo || 1))
    if (rangeOut) rangeOut.textContent = rangeLo ? `${nf.format(Number(rangeLo.value))} – ${amount}` : amount
    range.setAttribute('aria-valuetext', amount)
    range.style.setProperty('--p', at(v))
    if (rangeLo) {
      rangeLo.setAttribute('aria-valuetext', money(Number(rangeLo.value)))
      rangeLo.parentElement!.style.setProperty('--a', at(Number(rangeLo.value)))
      rangeLo.parentElement!.style.setProperty('--b', at(v))
    }
    set('[data-range-min]', nf.format(lo))
    set('[data-range-max]', nf.format(hi))
  }
  const nights = () => (end ? Math.max(1, Math.round((end.getTime() - start.getTime()) / DAY)) : 1)

  const keys: Record<string, (el: HTMLElement) => number> = {
    best: (el) => Number(el.dataset.best),
    cheap: (el) => Number(el.dataset.price),
    fast: (el) => Number(el.dataset.dur),
    rec: (el) => Number(el.dataset.rec),
    near: (el) => Number(el.dataset.km),
    fit: (el) => (el.classList.contains('is-best') ? -1e12 : 0) + Number(el.dataset.fit) * 1e9 + Number(el.dataset.price),
    data: (el) => -Number(el.dataset.data) * 1e6 + Number(el.dataset.price),
  }
  /**
   * Sort tabs (flights) show the winner of each sort among the cards that are shown now,
   * so a filter like Direct changes the Cheapest and Fastest prices too.
   */
  let visible: HTMLElement[] | null = null
  const showWinners = () => {
    const pool = visible ?? items()
    root.querySelectorAll<HTMLElement>('[data-sort-price]').forEach((el) => {
      const key = keys[el.dataset.sortPrice ?? ''] as ((el: HTMLElement) => number) | undefined
      const tab = el.closest<HTMLElement>('[data-sort]')
      const durOut = tab?.querySelector<HTMLElement>('[data-sort-dur]')
      const winner = key && pool.length ? pool.reduce((a, b) => (key(b) < key(a) ? b : a)) : undefined
      el.textContent = winner ? money(Number(winner.dataset.price)) : '—'
      if (durOut) durOut.textContent = winner?.dataset.durLabel ?? ''
    })
  }

  /** Hotels: show prices per night or for the whole stay (remembered on this device). */
  const PMODE = 'rahal.hotelPrice'
  let stayTotal = false
  try {
    stayTotal = cfg.service === 'hotels' && localStorage.getItem(PMODE) === 'total'
  } catch {
    /* storage blocked: per night */
  }
  /** Hotels: a night's price with taxes and fees in it; flights carry no data-tax, so theirs is the fare. */
  const nightPrice = (el: HTMLElement, f: number) => roomNight(Number(el.dataset.base), f, Number(el.dataset.tax ?? 0))
  /** What a hotel shows as its main price right now (per night or the whole stay). */
  const shownPrice = (card: HTMLElement) => Number(card.dataset.price) * (stayTotal ? nights() * rooms : 1)
  const compactNf = new Intl.NumberFormat(cfg.intl, { notation: 'compact', maximumFractionDigits: 0 })
  const pinPrices = () => {
    root.querySelectorAll<HTMLElement>('[data-pin-price]').forEach((el) => {
      const card = list.querySelector<HTMLElement>(`[data-item][data-i="${el.dataset.pinPrice}"]`)
      if (!card) return
      el.textContent = compactNf.format(shownPrice(card))
      // The pin's spoken name: the hotel and its price as shown (per night or whole stay), in the page language.
      const pin = el.closest<HTMLElement>('[data-pin]')
      if (pin?.dataset.name) pin.setAttribute('aria-label', `${pin.dataset.name}${cfg.listSep ?? ', '}${money(shownPrice(card))}${stayTotal ? ` ${cfg.cmp.total}` : ''}`)
    })
    root.querySelectorAll<HTMLElement>('[data-mini-price]').forEach((el) => {
      const card = list.querySelector<HTMLElement>(`[data-item][data-i="${el.dataset.miniPrice}"]`)
      if (card) el.textContent = money(shownPrice(card))
    })
  }
  const modeBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-pmode]')]
  const setMode = (total: boolean, save = true) => {
    stayTotal = total
    root.classList.toggle('is-total', total)
    modeBtns.forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.pmode === 'total') === total)))
    pinPrices()
    if (!save) return
    try {
      localStorage.setItem(PMODE, total ? 'total' : 'night')
    } catch {
      /* not remembered */
    }
  }
  modeBtns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.pmode === 'total')))

  /** Move every card's price with the demo price curve for the picked dates. */
  const reprice = () => {
    if (cfg.service === 'esim') return
    const f = cfg.service === 'flights' && end && !oneway ? (dayFactor(start, seed) + dayFactor(end, seed)) / 2 : dayFactor(start, seed)
    let max = 0
    let min = Infinity
    for (const el of items()) {
      // Hotels: taxes and fees are always added to the shown price, never left for checkout.
      const p = nightPrice(el, f)
      el.dataset.price = String(p)
      max = Math.max(max, p)
      min = Math.min(min, p)
      const total = cfg.service === 'hotels' ? p * nights() * rooms : ticketTotal(p, tripPeople(q.get('people')))
      el.querySelectorAll<HTMLElement>('[data-money="one"]').forEach((m) => (m.textContent = money(p)))
      el.querySelectorAll<HTMLElement>('[data-money="inst"]').forEach((m) => (m.textContent = `${nf.format(SHOWN_MONTHS)} × ${nf.format(monthlyPart(total))}`))
      el.querySelectorAll<HTMLElement>('[data-money="total"]').forEach((m) => (m.textContent = money(total)))
    }
    showWinners()
    pinPrices()
    set('[data-nights-label]', nightsText(nights()))
    set('[data-from-price]', money(min))
    if (range) {
      const atMax = Number(range.value) >= Number(range.max)
      range.min = String(min)
      range.max = String(max)
      if (atMax || Number(range.value) > max) range.value = String(max)
      if (rangeLo) {
        const atMin = Number(rangeLo.value) <= Number(rangeLo.min)
        rangeLo.min = String(min)
        rangeLo.max = String(max)
        if (atMin) rangeLo.value = String(min)
      }
      showRange()
    }
  }
  reprice()
  if (modeBtns.length) setMode(stayTotal, false)

  /* ── Sort ─────────────────────────────────────────── */
  const withTransition = (fn: () => void) => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    if (!reduce && doc.startViewTransition) doc.startViewTransition(fn)
    else fn()
  }
  let sortKey = ''
  const sortBy = (k: string, animate = true) => {
    const key = keys[k]
    if (!key) return
    sortKey = k
    const sorted = items().sort((a, b) => key(a) - key(b))
    const run = () => {
      sorted.forEach((el) => list.append(el))
      stagger()
    }
    if (animate) withTransition(run)
    else run()
  }
  const sortBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-sort]')]
  for (const b of sortBtns) {
    b.addEventListener('click', () => {
      sortBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
      sortBy(b.dataset.sort!)
      const label = (b.querySelector('.font-bold') ?? b).textContent?.trim() ?? ''
      set('[data-sort-current]', label)
      say(`${label}${listSep()}${countText(visible ? visible.length : items().length)}`)
    })
  }

  /** Set by the hotel map so it can follow the filters. */
  const onFiltered: ((ids: string[]) => void)[] = []
  /* ── Filters (pills + quick chips) ────────────────── */
  const form = root.querySelector<HTMLFormElement>('[data-filter-form]')
  const empty = root.querySelector<HTMLElement>('[data-empty]')!
  /** Empty state: 'filtered' when filters hide every card, 'empty' when there is nothing for these dates. */
  const showEmpty = (on: boolean, kind: 'empty' | 'filtered' = 'empty') => {
    empty.hidden = !on || results.classList.contains('is-failed')
    if (!on) return
    empty.dataset.kind = kind
    empty.querySelectorAll<HTMLElement>('[data-empty-title], [data-empty-lead]').forEach((el) => (el.textContent = (kind === 'empty' ? el.dataset.emptyText : el.dataset.filteredText) ?? ''))
    empty.querySelectorAll<HTMLElement>('[data-if-filtered]').forEach((el) => (el.hidden = kind !== 'filtered'))
    renderNearby()
  }
  /** eSIM has no filters: only a forced empty (no plans for the place) hides the plans. */
  const esimEmpty = () => {
    const none = forced === 'empty'
    items().forEach((el) => (el.hidden = none))
    showEmpty(none)
  }
  /** Two days either side of the trip start; picking one moves the date strip, like tapping it there. */
  let pickDay: ((d: Date) => void) | undefined
  const nearbyRow = root.querySelector<HTMLElement>('[data-nearby]')
  const wdFmt = new Intl.DateTimeFormat(dl, { weekday: 'short' })
  const renderNearby = () => {
    if (!nearbyRow) return
    /* The four closest days that aren't past (today counts), so a trip that starts today or tomorrow still gets four. */
    const days = [-1, 1, -2, 2, 3, 4]
      .map((n) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + n))
      .filter((d) => d.getTime() >= today.getTime())
      .slice(0, 4)
      .sort((x, y) => x.getTime() - y.getTime())
    nearbyRow.replaceChildren(
      ...days.map((d) => {
        const b = document.createElement('button')
        b.type = 'button'
        b.dataset.nearbyDay = isoDay(d)
        const wd = document.createElement('span')
        wd.className = 'nd-wd'
        wd.textContent = wdFmt.format(d)
        const dd = document.createElement('span')
        dd.className = 'nd-d'
        dd.textContent = df.format(d)
        b.append(wd, dd)
        return b
      }),
    )
    nearbyRow.closest<HTMLElement>('[data-nearby-box]')!.hidden = !pickDay || !days.length
  }
  nearbyRow?.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('[data-nearby-day]')
    if (!b || !pickDay) return
    focusNext = true
    if (forced === 'empty') {
      forced = null
      q.delete('state')
    }
    pickDay(parseDay(b.dataset.nearbyDay)!)
  })
  const badges = [...root.querySelectorAll<HTMLElement>('[data-active]')]
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-chip]')]
  let applied = false
  type Group = { attr: string; any: boolean; max: boolean; on: string[] }
  /** Does a card pass one filter group? max: "up to 3 km"; any: every ticked thing must be there; else: one of the ticked. */
  const passes = (el: HTMLElement, g: Group, on = g.on) => {
    if (!on.length) return true
    const v = el.dataset[g.attr] ?? ''
    if (g.max) return Number(v) <= Math.max(...on.map(Number))
    return g.any ? on.every((o) => v.split(' ').includes(o)) : on.includes(v)
  }
  const apply = (animate = true) => {
    if (!form) return
    const groups: Group[] = [...form.querySelectorAll<HTMLFieldSetElement>('[data-group]')].map((g) => ({
      attr: g.dataset.group!,
      any: g.hasAttribute('data-any'),
      max: g.hasAttribute('data-max'),
      on: [...g.querySelectorAll<HTMLInputElement>('input:checked')].map((i) => i.value),
    }))
    const price = priceEnds()
    const inPrice = (el: HTMLElement) => Number(el.dataset.price) >= price.from && Number(el.dataset.price) <= price.to
    const verdicts = items().map((el) => {
      const ok =
        inPrice(el) &&
        groups.every((g) => passes(el, g))
      return [el, ok] as const
    })
    if (forced === 'empty') verdicts.forEach((v) => ((v as [HTMLElement, boolean])[1] = false))
    visible = verdicts.filter(([, ok]) => ok).map(([el]) => el)
    const shown = visible.length
    // If the focused element is about to be hidden (a card the filters drop, or Clear in the empty state),
    // focus moves to the first card left, or to the empty state's Clear when nothing is left.
    const at = document.activeElement
    const losing = at instanceof HTMLElement && (verdicts.some(([el, ok]) => !ok && el.contains(at)) || (shown > 0 && empty.contains(at)))
    showWinners()
    const show = () => {
      verdicts.forEach(([el, ok]) => (el.hidden = !ok))
      stagger()
    }
    if (animate) withTransition(show)
    else show()
    const okIds = new Set(visible.map((el) => el.dataset.i!))
    root.querySelectorAll<HTMLElement>('[data-pin]').forEach((p) => (p.hidden = !okIds.has(p.dataset.pin!)))
    root.querySelectorAll<HTMLElement>('[data-mini]').forEach((m) => (m.hidden = !okIds.has(m.dataset.mini!)))
    onFiltered.forEach((f) => f([...okIds]))
    set('[data-count]', nf.format(shown))
    set('[data-count-word]', plural(shown, cfg.resultWords))
    if (applied) say(countText(shown))
    applied = true
    const active = groups.reduce((n, g) => n + g.on.length, 0) + (price.low || price.high ? 1 : 0)
    showEmpty(shown === 0, active && forced !== 'empty' ? 'filtered' : 'empty')
    if (losing) {
      const next = shown ? visible[0] : empty.querySelector<HTMLElement>('button, a')
      if (next) {
        if (shown) next.tabIndex = -1
        next.focus()
      }
    }
    for (const badge of badges) {
      badge.hidden = active === 0
      badge.textContent = nf.format(active)
    }
    // Each filter pill says what is picked ("Direct", "Airlines · 2", "Price up to …").
    root.querySelectorAll<HTMLElement>('[data-pill]').forEach((el) => {
      const id = el.dataset.pill!
      const base = el.dataset.label ?? ''
      let text = ''
      if (id === 'price') {
        if (price.low && price.high) text = `${nf.format(price.from)} – ${money(price.to)}`
        else if (price.low) text = `${rangeLo!.getAttribute('aria-label')} ${money(price.from)}`
        else if (price.high) text = `${range!.getAttribute('aria-label') ?? base} ${money(price.to)}`
      } else {
        const on = [...form.querySelectorAll<HTMLInputElement>(`[data-group="${id}"] input:checked`)]
        if (on.length === 1) text = on[0].dataset.name ?? on[0].nextElementSibling?.textContent?.trim() ?? ''
        else if (on.length > 1) text = `${base} · ${nf.format(on.length)}`
      }
      el.textContent = text || base
      el.closest('button')?.classList.toggle('is-on', !!text)
    })
    root.querySelectorAll<HTMLElement>('[data-clear-inline]').forEach((el) => {
      const lost = !active && el === document.activeElement
      el.hidden = active === 0
      if (lost) root.querySelector<HTMLElement>('[data-pop-btn]')?.focus()
    })
    // Every filter option says how many results it leaves and from what price, counted with the other filters as
    // they are now. One that would leave nothing can't be picked, so filters never lead to an empty list.
    {
      for (const g of groups) {
        const pool = items().filter((el) => inPrice(el) && groups.every((o) => o === g || passes(el, o)))
        form.querySelectorAll<HTMLInputElement>(`[data-group="${g.attr}"] input`).forEach((box) => {
          const hits = pool.filter((el) => passes(el, g, g.any ? [...new Set([...g.on, box.value])] : [box.value]))
          box.disabled = !hits.length && !box.checked
          const label = box.closest('label')
          const opt = label?.querySelector<HTMLElement>('[data-opt]')
          if (opt) {
            const n = document.createElement('span')
            n.textContent = `(${nf.format(hits.length)})`
            const from = document.createElement('b')
            from.textContent = hits.length ? money(Math.min(...hits.map((el) => Number(el.dataset.price)))) : ''
            opt.replaceChildren(n, from)
          } else if (box.nextElementSibling instanceof HTMLElement) box.nextElementSibling.dataset.n = `(${nf.format(hits.length)})`
        })
      }
    }
    // Chips mirror the sidebar boxes.
    for (const c of chips) {
      const [g, v] = c.dataset.chip!.split(':')
      const box = form.querySelector<HTMLInputElement>(`[data-group="${g}"] input[value="${v}"]`)
      c.setAttribute('aria-pressed', String(!!box?.checked))
      c.disabled = !!box?.disabled
    }
  }
  if (form) {
    form.addEventListener('change', () => apply())
    rangeLo?.addEventListener('input', () => {
      // The two ends never cross, and the one being moved stays on top.
      if (Number(rangeLo.value) > Number(range!.value)) rangeLo.value = range!.value
      rangeLo.style.zIndex = '1'
      showRange()
      apply()
    })
    range?.addEventListener('input', () => {
      if (rangeLo && Number(range.value) < Number(rangeLo.value)) range.value = rangeLo.value
      rangeLo?.style.removeProperty('z-index')
      showRange()
      apply()
    })
    root.querySelectorAll('[data-clear]').forEach((b) =>
      b.addEventListener('click', () => {
        form.querySelectorAll<HTMLInputElement>('input[type=checkbox]').forEach((i) => (i.checked = false))
        if (range) {
          range.value = range.max
          if (rangeLo) rangeLo.value = rangeLo.min
          showRange()
        }
        apply()
      }),
    )
    for (const c of chips) {
      c.addEventListener('click', () => {
        const [g, v] = c.dataset.chip!.split(':')
        const box = form.querySelector<HTMLInputElement>(`[data-group="${g}"] input[value="${v}"]`)
        if (!box) return
        box.checked = !box.checked
        apply()
      })
    }
    apply()
  }

  /* ── Flexible dates ───────────────────────────────── */
  // Flights: the calendar on the page (trip-calendar.ts). Hotels: the stay field in the summary (stay-bar.ts).
  const setDates = (s: Date, e: Date | null, one: boolean) => {
    start = s
    end = e
    oneway = one
    q.set('dates', end ? `${isoDay(start)}_${isoDay(end)}` : isoDay(start))
    if (cfg.service === 'flights') q.set('trip', oneway ? 'oneway' : 'round')
    saveUrl()
    renderDates()
    tellFinder()
    reprice()
    // Hotels change under the open calendar, so they change at once; a moving list would run over it.
    apply(cfg.service === 'flights')
    if (sortKey) sortBy(sortKey, false)
    reload()
  }
  const stay = root.querySelector<HTMLElement>('[data-stay]')
  const tripCal = root.querySelector<HTMLElement>('[data-trip-cal]')
  if (cfg.dates && tripCal) {
    pickDay = initTripCalendar(tripCal, {
      intl: cfg.intl,
      seed,
      base: cfg.base,
      currency: cfg.currency,
      start,
      end: oneway ? null : end,
      labels: cfg.dates,
      days: (n) => `${nf.format(n)} ${plural(n, cfg.dayWords)}`,
      onChange: (s, e) => setDates(s, e, !e),
    }).moveTo
    renderNearby()
  } else if (stay && end) {
    pickDay = initStayBar(stay, {
      intl: cfg.intl,
      currency: cfg.currency,
      start,
      end,
      guests,
      nights: nightsText,
      guestText: (n) => `${nf.format(n)} ${n === 1 ? cfg.one : cfg.many}`,
      roomText: (n) => `${nf.format(n)} ${n === 1 ? cfg.room : cfg.rooms}`,
      priceFrom: (d) => {
        const f = dayFactor(d, seed)
        return Math.min(...items().map((el) => nightPrice(el, f)))
      },
      onDates: (a, b) => setDates(a, b, false),
      onGuests: (g) => {
        rooms = g.rooms
        q.set('people', `${g.adults}-${g.children}-${g.rooms}`)
        saveUrl()
        reprice()
      },
    }).moveTo
    renderNearby()
  }

  /* ── Filter pills and sort menu ───────────────────── */
  // One open at a time; a tap outside, Escape or tabbing away closes it. Under 64rem the filter panels live in the sheet.
  const pops = [...root.querySelectorAll<HTMLElement>('[data-pop]')]
  const setPop = (pop: HTMLElement, open: boolean) => {
    pop.classList.toggle('is-open', open)
    pop.querySelector('[data-pop-btn]')?.setAttribute('aria-expanded', String(open))
  }
  const closePops = (except?: HTMLElement) => pops.forEach((p) => p !== except && setPop(p, false))
  for (const pop of pops) {
    const btn = pop.querySelector<HTMLButtonElement>('[data-pop-btn]')!
    btn.addEventListener('click', () => {
      closePops(pop)
      setPop(pop, !pop.classList.contains('is-open'))
    })
    pop.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !pop.classList.contains('is-open')) return
      setPop(pop, false)
      btn.focus()
    })
    pop.addEventListener('focusout', (e) => {
      // Pressing a label moves focus to the page around the panel for a moment; that isn't leaving it.
      const next = e.relatedTarget
      if (next instanceof Node && !pop.contains(next) && !next.contains(pop)) setPop(pop, false)
    })
    // Picking a sort is one choice, so the menu closes; filters stay open to pick more.
    pop.querySelectorAll('[data-sort]').forEach((b) =>
      b.addEventListener('click', () => {
        setPop(pop, false)
        btn.focus()
      }),
    )
  }
  if (pops.length) document.addEventListener('pointerdown', (e) => closePops(pops.find((p) => p.contains(e.target as Node))))

  /* ── Filters sheet on phones and tablets ──────────── */
  const sheet = root.querySelector<HTMLElement>('[data-filters]')
  const scrim = root.querySelector<HTMLElement>('[data-scrim]')
  if (sheet && scrim) {
    let back: HTMLElement | null = null
    const isOpen = () => sheet.classList.contains('is-open')
    const openSheet = (open: boolean) => {
      if (open) back = document.activeElement as HTMLElement | null
      sheet.classList.toggle('is-open', open)
      scrim.hidden = !open
      root.querySelectorAll('[data-open-filters]').forEach((b) => b.setAttribute('aria-expanded', String(open)))
      document.documentElement.style.overflow = open ? 'hidden' : ''
      // As a sheet it is a modal dialog; as the desktop sidebar it is a plain region.
      if (open) {
        sheet.setAttribute('role', 'dialog')
        sheet.setAttribute('aria-modal', 'true')
        sheet.setAttribute('aria-labelledby', 'filters-title')
        sheet.removeAttribute('aria-label')
        sheet.querySelector<HTMLElement>('input, button')?.focus({ preventScroll: true })
      } else {
        sheet.removeAttribute('role')
        sheet.removeAttribute('aria-modal')
        sheet.removeAttribute('aria-labelledby')
        sheet.setAttribute('aria-label', document.getElementById('filters-title')?.textContent?.trim() ?? '')
        // Back to the button that opened it, or to its twin when a shorter list has swapped the two.
        ;[back, ...root.querySelectorAll<HTMLElement>('[data-open-filters]')].find(onScreen)?.focus({ preventScroll: true })
      }
    }
    // Tab stays inside the open sheet.
    sheet.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !isOpen()) return
      const f = [...sheet.querySelectorAll<HTMLElement>('button, [href], input, select, [tabindex]')].filter((el) => el.tabIndex >= 0 && !(el as HTMLButtonElement).disabled && el.getClientRects().length > 0)
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    })
    root.querySelectorAll<HTMLButtonElement>('[data-open-filters]').forEach((b) => b.addEventListener('click', () => openSheet(true)))
    scrim.addEventListener('click', () => openSheet(false))
    root.querySelectorAll('[data-close-filters]').forEach((b) => b.addEventListener('click', () => openSheet(false)))
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) openSheet(false)
    })
    matchMedia('(min-width: 64rem)').addEventListener('change', (e) => e.matches && sheet.classList.contains('is-open') && openSheet(false))
  }

  /* ── Flight details (accordion) ───────────────────── */
  // The filter bar draws its line only while it is stuck under the header.
  const mark = root.querySelector<HTMLElement>('[data-fbar-mark]')
  const bar = root.querySelector<HTMLElement>('[data-fbar]')
  const under = (document.getElementById('site-header')?.offsetHeight ?? 65) - 1
  if (mark && bar && 'IntersectionObserver' in window)
    new IntersectionObserver(([e]) => bar.classList.toggle('is-stuck', !e.isIntersecting && e.boundingClientRect.top < under + 16), { rootMargin: `-${under}px 0px 0px 0px` }).observe(mark)

  // Phones and tablets: once the filter button beside the count has gone under the bar, the bar shows its own.
  const head = root.querySelector<HTMLElement>('[data-count-head]')
  if (bar && head) {
    let due = 0
    const place = () => {
      due = 0
      bar.classList.toggle('is-past', head.getBoundingClientRect().bottom <= bar.getBoundingClientRect().bottom)
    }
    const ask = () => (due ||= requestAnimationFrame(place))
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', ask, { passive: true })
    onFiltered.push(() => {
      // Filtered from the bar, far down the list: back to the count and the first result, not the end of a shorter list.
      // Under the site header, less the bar's own padding (10), so the bar rests where it does before it sticks.
      if (mark && bar.classList.contains('is-past') && innerWidth < 1024)
        requestAnimationFrame(() => requestAnimationFrame(() => slide(mark.getBoundingClientRect().top - under - 10)))
      ask()
    })
    place()
  }

  for (const b of root.querySelectorAll<HTMLButtonElement>('[data-more]')) {
    b.addEventListener('click', () => {
      const card = b.closest<HTMLElement>('[data-item]')!
      const open = b.getAttribute('aria-expanded') !== 'true'
      b.setAttribute('aria-expanded', String(open))
      card.classList.toggle('is-open', open)
      // A closed panel is out of the reading and Tab order.
      const panel = b.getAttribute('aria-controls') ? document.getElementById(b.getAttribute('aria-controls')!) : null
      if (panel) panel.inert = !open
      b.querySelector<HTMLElement>('[data-more-label]')!.textContent = open ? b.dataset.hide! : b.dataset.show!
    })
  }

  /* ── Hotel photos and save ────────────────────────── */
  for (const b of root.querySelectorAll<HTMLButtonElement>('.save')) {
    b.addEventListener('click', (e) => {
      e.preventDefault()
      e.stopPropagation()
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))
    })
  }
  for (const g of root.querySelectorAll<HTMLElement>('[data-gallery]')) {
    const strip = g.querySelector<HTMLElement>('[data-slides]')!
    const dots = [...g.querySelectorAll<HTMLElement>('[data-dot]')]
    const slides = [...strip.children] as HTMLElement[]
    const io = new IntersectionObserver((es) => es.forEach((en) => en.isIntersecting && dots.forEach((d, i) => d.classList.toggle('is-on', slides[i] === en.target))), { root: strip, threshold: 0.6 })
    slides.forEach((s) => io.observe(s))
    g.querySelectorAll<HTMLButtonElement>('[data-photo-step]').forEach((b) =>
      b.addEventListener('click', (e) => {
        e.stopPropagation()
        const rtl = getComputedStyle(strip).direction === 'rtl'
        strip.scrollBy({ left: Number(b.dataset.photoStep) * strip.clientWidth * (rtl ? -1 : 1), behavior: reduce ? 'auto' : 'smooth' })
      }),
    )
  }

  /* ── Hotels: list / map view ──────────────────────── */
  // The real map (MapLibre + OpenStreetMap tiles) loads only where the map shows.
  // Phones get it full screen with a back button, the count, filters and a swipeable card row;
  // tablets get it above the list; laptops have it open beside the list. If it can't load, the flat sample map stays.
  const viewBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-view]')]
  const mapSwitch = root.querySelector<HTMLButtonElement>('[data-map-switch]')
  const mapBox = root.querySelector<HTMLElement>('[data-map]')
  const minis = root.querySelector<HTMLElement>('[data-minis]')
  const phone = matchMedia('(max-width: 47.99rem)')
  const isMap = () => root.classList.contains('is-map')
  const isFull = () => isMap() && phone.matches
  let gl: HotelMap | null = null
  let glStart: Promise<HotelMap | null> | null = null
  const shownIds = () => (visible ?? items()).map((el) => el.dataset.i!)
  const startMap = () => {
    if (glStart || !mapBox) return glStart
    const pins = [...mapBox.querySelectorAll<HTMLElement>('[data-pin]')]
    const done = waitIn(mapBox)
    glStart = import('./hotel-map')
      .then(({ mountHotelMap }) =>
        mountHotelMap({
          box: mapBox,
          pins,
          lang: document.documentElement.lang || 'ar',
          ui: cfg.mapUi ?? { title: '', marker: '', credit: '', feedback: '' },
          reduce,
          pad: () =>
            isFull()
              ? { top: mapBox.querySelector<HTMLElement>('.map-bar')?.offsetHeight ?? 0, bottom: minis?.offsetHeight ?? 0 }
              : { top: 0, bottom: 0 },
        }),
      )
      .catch(() => null)
      .then((m) => {
        done()
        gl = m
        gl?.fit(shownIds(), false)
        return m
      })
    return glStart
  }
  onFiltered.push((ids) => gl?.fit(ids))
  // Full screen on phones, the map is a dialog: the page behind is inert and Tab stays inside.
  // The filters sheet (opened from the map) stays usable.
  let behind: HTMLElement[] = []
  const modal = (on: boolean) => {
    if (!mapBox || on === behind.length > 0) return
    if (on) {
      mapBox.setAttribute('role', 'dialog')
      mapBox.setAttribute('aria-modal', 'true')
      for (let n: HTMLElement | null = mapBox; n && n !== document.body; n = n.parentElement) {
        for (const sib of n.parentElement?.children ?? []) {
          if (sib === n || !(sib instanceof HTMLElement) || sib.inert || sib.matches('[data-filters], [data-scrim], script, style')) continue
          sib.inert = true
          behind.push(sib)
        }
      }
    } else {
      mapBox.setAttribute('role', 'region')
      mapBox.removeAttribute('aria-modal')
      behind.forEach((el) => (el.inert = false))
      behind = []
    }
  }
  // Measured whenever the card row appears or changes: the map credit sits right above it.
  if (minis && mapBox) new ResizeObserver(() => minis.offsetHeight && mapBox.style.setProperty('--minis-h', `${minis.offsetHeight}px`)).observe(minis)
  const lock = () => {
    document.documentElement.classList.toggle('map-lock', isFull())
    modal(isFull())
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !isFull() || !mapBox || root.querySelector('[data-filters].is-open')) return
    const f = [...mapBox.querySelectorAll<HTMLElement>('a[href], button, [tabindex]')].filter((el) => el.tabIndex >= 0 && !(el as HTMLButtonElement).disabled && el.getClientRects().length > 0)
    if (!f.length) return
    const at = document.activeElement
    if (e.shiftKey && (at === f[0] || !mapBox.contains(at))) {
      e.preventDefault()
      f[f.length - 1].focus()
    } else if (!e.shiftKey && (at === f[f.length - 1] || !mapBox.contains(at))) {
      e.preventDefault()
      f[0].focus()
    }
  })
  let openedAt = 0
  const setView = (v: string, save = true) => {
    const was = isMap()
    viewBtns.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.view === v)))
    mapSwitch?.setAttribute('aria-checked', String(v === 'map'))
    withTransition(() => root.classList.toggle('is-map', v === 'map'))
    lock()
    if (v === 'map') {
      if (!was) openedAt = performance.now()
      void startMap()
      requestAnimationFrame(() => {
        gl?.resize()
        gl?.fit(shownIds(), false)
      })
      if (!was && phone.matches) mapBox?.querySelector<HTMLElement>('[data-map-back]')?.focus({ preventScroll: true })
    } else if (was && phone.matches) {
      viewBtns.find((b) => b.dataset.view === 'map' && onScreen(b))?.focus({ preventScroll: true })
    }
    if (save) {
      q.set('view', v)
      saveUrl()
    }
  }
  viewBtns.forEach((b) => b.addEventListener('click', () => setView(b.dataset.view!)))
  mapSwitch?.addEventListener('click', () => setView(isMap() ? 'list' : 'map'))
  mapBox?.querySelector('[data-map-back]')?.addEventListener('click', () => setView('list'))
  // Escape leaves the full-screen map (capture, so an open filters sheet closes first on its own).
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && isFull() && !root.querySelector('[data-filters].is-open')) setView('list')
    },
    true,
  )
  phone.addEventListener('change', () => {
    lock()
    requestAnimationFrame(() => gl?.resize())
  })
  // Laptops start with the map beside the list (the page opens it before paint). It loads once the page is quiet.
  const beside = matchMedia('(min-width: 80rem)')
  if (mapBox) {
    if (q.get('view') === 'map') setView('map', false)
    else if (isMap()) {
      mapSwitch?.setAttribute('aria-checked', 'true')
      const idle = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 600))
      idle(() => isMap() && void startMap())
      // It opened by itself, so on a window made narrower it steps aside by itself too.
      beside.addEventListener('change', (e) => !q.has('view') && setView(e.matches ? 'map' : 'list', false))
    }
  }
  const pinOf = (i: string) => root.querySelector<HTMLElement>(`[data-pin="${i}"]`)
  const miniOf = (i: string) => minis?.querySelector<HTMLElement>(`[data-mini="${i}"]`)
  const markOn = (i: string) => {
    root.querySelectorAll<HTMLElement>('[data-pin]').forEach((x) => x.classList.toggle('is-on', x.dataset.pin === i))
    minis?.querySelectorAll<HTMLElement>('[data-mini]').forEach((x) => x.classList.toggle('is-on', x.dataset.mini === i))
  }
  for (const el of items()) {
    el.addEventListener('pointerenter', () => pinOf(el.dataset.i!)?.classList.add('is-hot'))
    el.addEventListener('pointerleave', () => pinOf(el.dataset.i!)?.classList.remove('is-hot'))
  }
  const flash = (card: HTMLElement) => {
    card.classList.remove('is-flash')
    void card.offsetWidth
    card.classList.add('is-flash')
  }
  // Swiping the phone card row lights up that hotel's pin and brings it into view.
  let fromPin = false
  if (minis && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver(
      (entries) => {
        if (!isFull()) return
        const hit = entries.find((e) => e.isIntersecting)
        if (!hit) return
        const i = (hit.target as HTMLElement).dataset.mini!
        markOn(i)
        // The row shows up when the map opens; only a real swipe moves the map.
        if (!fromPin && performance.now() - openedAt > 600) gl?.focus(i)
        fromPin = false
      },
      { root: minis, threshold: 0.75 },
    )
    minis.querySelectorAll('[data-mini]').forEach((m) => seen.observe(m))
  }
  const showMini = (i: string) => {
    fromPin = true
    miniOf(i)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' })
  }
  for (const p of root.querySelectorAll<HTMLButtonElement>('[data-pin]')) {
    p.addEventListener('click', () => {
      const i = p.dataset.pin!
      markOn(i)
      if (isFull()) return showMini(i)
      const card = list.querySelector<HTMLElement>(`[data-item][data-i="${i}"]`)
      if (!card) return
      pager?.reveal(card)
      card.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' })
      flash(card)
    })
  }
  for (const b of root.querySelectorAll<HTMLButtonElement>('[data-show-pin]')) {
    b.addEventListener('click', () => {
      const i = b.dataset.showPin!
      if (!isMap()) setView('map')
      markOn(i)
      if (isFull()) showMini(i)
      else mapBox?.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' })
      void startMap()?.then((m) => m?.focus(i))
    })
  }

  /* ── eSIM plan builder ────────────────────────────── */
  if (cfg.service === 'esim') {
    let need = Math.min(30, Math.max(1, Number(q.get('days')) || 7))
    let want = q.has('gb') ? Number(q.get('gb')) : 3
    const dayBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-esim-day]')]
    const gbBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-esim-gb]')]
    const noFit = root.querySelector<HTMLElement>('[data-nofit]')
    const pick = () => {
      dayBtns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.esimDay) === need)))
      gbBtns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.esimGb) === want)))
      set('[data-need]', `${nf.format(need)} ${plural(need, cfg.dayWords)}`)
      let best: HTMLElement | undefined
      for (const el of items()) {
        const days = Number(el.dataset.days)
        const gb = Number(el.dataset.gb)
        const covers = days >= need
        const enough = want === 0 ? gb === 0 : gb === 0 || gb >= want
        el.dataset.fit = String(covers && enough ? 0 : covers ? 1 : 2)
        el.querySelector<HTMLElement>('[data-fits]')!.hidden = !covers
        el.classList.remove('is-best')
        if (covers && enough && (!best || Number(el.dataset.price) < Number(best.dataset.price))) best = el
      }
      best?.classList.add('is-best')
      if (noFit) noFit.hidden = !!best
      root.querySelectorAll<HTMLElement>('[data-summary]').forEach((s) => s.classList.toggle('is-empty', !best))
      if (best) {
        const gb = Number(best.dataset.gb)
        const days = Number(best.dataset.days)
        set('[data-sum-gb]', gb === 0 ? cfg.unlimited : `\u2066${nf.format(gb)} GB\u2069`)
        set('[data-sum-days]', `${nf.format(days)} ${plural(days, cfg.dayWords)}`)
        set('[data-sum-price]', money(Number(best.dataset.price)))
        const n = Number(best.dataset.i) + 1
        root.querySelectorAll<HTMLAnchorElement>('a[data-best-plan]').forEach((a) => (a.href = a.href.replace(/\/esim\/plan\/\d+/, `/esim/plan/${n}`)))
      }
      q.set('days', String(need))
      q.set('gb', String(want))
      saveUrl()
      root.querySelectorAll<HTMLAnchorElement>('[data-esim-calc-link]').forEach((a) => (a.search = `?country=${encodeURIComponent(country)}&days=${need}`))
      if (sortKey === 'fit') sortBy('fit')
    }
    dayBtns.forEach((b) =>
      b.addEventListener('click', () => {
        need = Number(b.dataset.esimDay)
        pick()
      }),
    )
    gbBtns.forEach((b) =>
      b.addEventListener('click', () => {
        want = Number(b.dataset.esimGb)
        pick()
      }),
    )
    sortKey = 'fit'
    pick()
    const on = dayBtns.find((b) => b.getAttribute('aria-pressed') === 'true')
    if (on) {
      const row = on.parentElement!
      const rr = row.getBoundingClientRect()
      const br = on.getBoundingClientRect()
      row.scrollBy({ left: br.left + br.width / 2 - (rr.left + rr.width / 2) })
    }
  }

  sortBy(sortBtns.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.sort ?? '', false)
  stagger()

  // First load: the cards are in the page, so they show at once; ?state=… or being offline shows that state instead.
  if (forced === 'loading') setLoading(true)
  else finish()

  /* Detail links (hotel, flight fare step, eSIM plan) carry the current search on, so the detail page shows
     the same dates, travellers and prices. The URL changes as filters move, so read it when the link is used. */
  const carry = (e: Event) => {
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-detail]')
    if (a) a.href = a.href.split('?')[0] + location.search
  }
  for (const type of ['pointerdown', 'focusin', 'click']) root.addEventListener(type, carry, true)
  /* ── Compare tray (up to 3, side by side) ─────────── */
  initCompare({
    root,
    intl: cfg.intl,
    labels: cfg.cmp,
    say,
    priceText: (card) => {
      if (cfg.service === 'hotels') return `${money(shownPrice(card))} · ${stayTotal ? nightsText(nights()) : cfg.cmp.perNight}`
      if (cfg.service === 'flights') return `${money(Number(card.dataset.price))} · ${cfg.cmp.perPerson}`
      return money(Number(card.dataset.price))
    },
    price: (card) => (cfg.service === 'hotels' ? shownPrice(card) : Number(card.dataset.price)),
    show: (card) => {
      if (isMap() && phone.matches) setView('list')
      pager?.reveal(card)
      card.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' })
      flash(card)
    },
  })

}
