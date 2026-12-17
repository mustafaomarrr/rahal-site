/**
 * Search results pages v2 (flights, hotels, eSIM). Static site, so everything here is client-side:
 * reads the finder's URL into the summary, runs the flexible dates (date-rail.ts), re-prices the sample cards
 * for the picked dates, sorts, filters (sidebar, quick chips, price graph), flight details, hotel photos and
 * map view, and the eSIM plan builder. Motion: a short flat skeleton when results change, cards rise in,
 * re-sorting uses a view transition when the browser has one; all off with reduced motion.
 */
import { dateLocale } from '../lib/date-locale'
import { dayFactor, isoDay, parseDay, round1000 } from '../lib/day-price'
import { initDates, type DatesLabels } from './date-rail'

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
  nights: string
  dayWords: { one: string; few: string; other: string }
  plural: string
  resultWords: { one: string; few: string; other: string }
  hotelsIn: string
  esimFor: string
  currency: string
  base: number
  dates?: DatesLabels
  unlimited: string
}

const DAY = 86_400_000

export function initSearchResults() {
  const root = document.querySelector<HTMLElement>('[data-search]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.search!) as Cfg
  const q = new URLSearchParams(location.search)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const nf = new Intl.NumberFormat(cfg.intl)
  const dl = dateLocale(cfg.intl)
  const df = new Intl.DateTimeFormat(dl, { day: 'numeric', month: 'short' })
  const name = (code: string | null) => (code ? cfg.names[code] ?? code : '')
  const set = (sel: string, text: string) => root.querySelectorAll<HTMLElement>(sel).forEach((el) => (el.textContent = text))
  const plural = (n: number, w: { one: string; few: string; other: string }) => {
    const r = new Intl.PluralRules(cfg.plural).select(n)
    return r === 'one' ? w.one : r === 'few' ? w.few : w.other
  }
  const money = (n: number) => `${nf.format(n)} ${cfg.currency}`
  const monthly = (n: number) => Math.ceil(n / 3 / 250) * 250
  const saveUrl = () => history.replaceState(null, '', `${location.pathname}?${q}`)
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
  let travellers = 1
  let rooms = 1

  const renderDates = () => {
    set('[data-meta-dates]', end ? df.formatRange(start, end) : df.format(start))
    set('[data-meta-trip]', oneway ? cfg.oneway : cfg.round)
    root.querySelectorAll<HTMLElement>('[data-leg="back"]').forEach((el) => (el.hidden = oneway))
  }

  if (cfg.service === 'flights') {
    set('[data-from-name]', `${name(from)} (${from})`)
    set('[data-to-name]', `${name(to)} (${to})`)
    set('[data-from-code]', from)
    set('[data-to-code]', to)
    // A stop can't be the place you're flying to or from.
    root.querySelectorAll<HTMLElement>('[data-via]').forEach((el) => {
      if (el.dataset.via === to || el.dataset.via === from) el.textContent = to === 'AMM' ? 'DOH' : 'AMM'
    })
    const [a = 1, c = 0, i = 0] = (q.get('people') ?? '1').split('-').map(Number)
    travellers = a + c + i
    set('[data-meta-people]', `${nf.format(travellers)} ${travellers === 1 ? cfg.one : cfg.many} · ${cfg.classes[Number(q.get('cabin')) || 0] ?? cfg.classes[0]}`)
    set('[data-travellers]', `${nf.format(travellers)} ${travellers === 1 ? cfg.one : cfg.many}`)
  } else if (cfg.service === 'hotels') {
    set('[data-head]', `${cfg.hotelsIn} ${name(dest)}`)
    set('[data-city]', name(dest))
    const [a = 2, c = 0, r = 1] = (q.get('people') ?? '2').split('-').map(Number)
    rooms = r
    const g = a + c
    set('[data-meta-people]', `${nf.format(g)} ${g === 1 ? cfg.one : cfg.many} · ${nf.format(r)} ${r === 1 ? cfg.room : cfg.rooms}`)
  } else {
    set('[data-head]', `${cfg.esimFor} ${name(country)}`)
    set('[data-country]', name(country))
  }
  if (cfg.service !== 'esim') renderDates()

  /* ── Results, skeleton and prices ─────────────────── */
  const results = root.querySelector<HTMLElement>('[data-results]')!
  const list = root.querySelector<HTMLElement>('[data-list]')!
  const items = () => [...list.querySelectorAll<HTMLElement>('[data-item]')]
  const stagger = () => items().filter((el) => !el.hidden).forEach((el, n) => el.style.setProperty('--n', String(n)))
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
  /** Show the skeleton for a moment, then the cards (or the state the page is in). */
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
  const reload = (after?: () => void) => {
    if (forced === 'loading') return
    if (reduce) return finish(after)
    setLoading(true)
    setTimeout(() => finish(after), 420)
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
  const rangeOut = root.querySelector<HTMLElement>('[data-range-out]')
  const nights = () => (end ? Math.max(1, Math.round((end.getTime() - start.getTime()) / DAY)) : 1)
  let priceScale = 1

  const keys: Record<string, (el: HTMLElement) => number> = {
    best: (el) => Number(el.dataset.best),
    cheap: (el) => Number(el.dataset.price),
    fast: (el) => Number(el.dataset.dur),
    rec: (el) => Number(el.dataset.rec),
    rating: (el) => -Number(el.dataset.score),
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

  /** Move every card's price with the demo price curve for the picked dates. */
  const reprice = () => {
    if (cfg.service === 'esim') return
    const f = cfg.service === 'flights' && end && !oneway ? (dayFactor(start, seed) + dayFactor(end, seed)) / 2 : dayFactor(start, seed)
    priceScale = f
    let max = 0
    let min = Infinity
    for (const el of items()) {
      const p = round1000(Number(el.dataset.base) * f)
      el.dataset.price = String(p)
      max = Math.max(max, p)
      min = Math.min(min, p)
      const total = cfg.service === 'hotels' ? p * nights() * rooms : p * travellers
      el.querySelectorAll<HTMLElement>('[data-money="one"]').forEach((m) => (m.textContent = money(p)))
      el.querySelectorAll<HTMLElement>('[data-money="inst"]').forEach((m) => (m.textContent = `3 × ${nf.format(monthly(total))}`))
      el.querySelectorAll<HTMLElement>('[data-money="total"]').forEach((m) => (m.textContent = money(total)))
    }
    showWinners()
    root.querySelectorAll<HTMLElement>('[data-pin-price]').forEach((el) => {
      const card = list.querySelector<HTMLElement>(`[data-item][data-i="${el.dataset.pinPrice}"]`)
      if (card) el.textContent = new Intl.NumberFormat(cfg.intl, { notation: 'compact', maximumFractionDigits: 0 }).format(Number(card.dataset.price))
    })
    set('[data-nights-label]', `${nf.format(nights())} ${cfg.nights}`)
    set('[data-from-price]', money(min))
    if (range) {
      const atMax = Number(range.value) >= Number(range.max)
      range.min = String(min)
      range.max = String(max)
      if (atMax || Number(range.value) > max) range.value = String(max)
      if (rangeOut) rangeOut.textContent = money(Number(range.value))
    }
  }
  reprice()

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
    const run = () => sorted.forEach((el) => list.append(el))
    if (animate) withTransition(run)
    else run()
  }
  const sortBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-sort]')]
  for (const b of sortBtns) {
    b.addEventListener('click', () => {
      sortBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
      sortBy(b.dataset.sort!)
      const label = (b.querySelector('.font-bold') ?? b).textContent?.trim() ?? ''
      say(`${label}${document.documentElement.dir === 'rtl' ? '، ' : ', '}${countText(visible ? visible.length : items().length)}`)
    })
  }

  /* ── Filters (sidebar + quick chips + price graph) ── */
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
  const badge = root.querySelector<HTMLElement>('[data-active]')
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-chip]')]
  const bars = [...root.querySelectorAll<HTMLElement>('[data-hist] i')]
  let applied = false
  const apply = () => {
    if (!form) return
    const groups = [...form.querySelectorAll<HTMLFieldSetElement>('[data-group]')].map((g) => ({
      attr: g.dataset.group!,
      any: g.hasAttribute('data-any'),
      min: g.hasAttribute('data-min'),
      on: [...g.querySelectorAll<HTMLInputElement>('input:checked')].map((i) => i.value),
    }))
    const max = range ? Number(range.value) : Infinity
    const verdicts = items().map((el) => {
      const ok =
        Number(el.dataset.price) <= max &&
        groups.every((g) => {
          if (!g.on.length) return true
          const v = el.dataset[g.attr] ?? ''
          if (g.min) return Number(v) >= Math.min(...g.on.map(Number))
          return g.any ? g.on.every((o) => v.split(' ').includes(o)) : g.on.some((o) => v.split(' ').includes(o))
        })
      return [el, ok] as const
    })
    if (forced === 'empty') verdicts.forEach((v) => ((v as [HTMLElement, boolean])[1] = false))
    visible = verdicts.filter(([, ok]) => ok).map(([el]) => el)
    const shown = visible.length
    showWinners()
    withTransition(() => verdicts.forEach(([el, ok]) => (el.hidden = !ok)))
    root.querySelectorAll<HTMLElement>('[data-pin]').forEach((p) => (p.hidden = !verdicts.find(([el]) => el.dataset.i === p.dataset.pin)?.[1]))
    set('[data-count]', nf.format(shown))
    set('[data-count-word]', plural(shown, cfg.resultWords))
    if (applied) say(countText(shown))
    applied = true
    const active = groups.reduce((n, g) => n + g.on.length, 0) + (range && Number(range.value) < Number(range.max) ? 1 : 0)
    showEmpty(shown === 0, active && forced !== 'empty' ? 'filtered' : 'empty')
    if (badge) {
      badge.hidden = active === 0
      badge.textContent = nf.format(active)
    }
    // Chips mirror the sidebar boxes.
    for (const c of chips) {
      const [g, v] = c.dataset.chip!.split(':')
      const box = form.querySelector<HTMLInputElement>(`[data-group="${g}"] input[value="${v}"]`)
      c.setAttribute('aria-pressed', String(!!box?.checked))
    }
    // Price graph: bars above the price limit fade out.
    bars.forEach((b) => b.classList.toggle('is-out', Number(b.dataset.from) * priceScale > max))
  }
  if (form) {
    form.addEventListener('change', apply)
    range?.addEventListener('input', () => {
      if (rangeOut) rangeOut.textContent = money(Number(range.value))
      apply()
    })
    root.querySelectorAll('[data-clear]').forEach((b) =>
      b.addEventListener('click', () => {
        form.querySelectorAll<HTMLInputElement>('input[type=checkbox]').forEach((i) => (i.checked = false))
        if (range) {
          range.value = range.max
          if (rangeOut) rangeOut.textContent = money(Number(range.max))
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
  const rail = root.querySelector<HTMLElement>('[data-rail]')
  if (rail && cfg.dates) {
    const dates = initDates(rail, {
      kind: cfg.service as 'flights' | 'hotels',
      intl: cfg.intl,
      seed,
      base: cfg.base,
      start,
      end,
      oneway,
      labels: cfg.dates,
      onChange: (s, e, one) => {
        start = s
        end = e
        oneway = one
        q.set('dates', end ? `${isoDay(start)}_${isoDay(end)}` : isoDay(start))
        if (cfg.service === 'flights') q.set('trip', oneway ? 'oneway' : 'round')
        saveUrl()
        renderDates()
        reprice()
        apply()
        if (sortKey) sortBy(sortKey, false)
        reload()
      },
    })
    pickDay = dates.moveTo
    renderNearby()
  }

  /* ── Filters sheet on phones and tablets ──────────── */
  const sheet = root.querySelector<HTMLElement>('[data-filters]')
  const scrim = root.querySelector<HTMLElement>('[data-scrim]')
  const opener = root.querySelector<HTMLButtonElement>('[data-open-filters]')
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
        ;(back && back.isConnected ? back : opener)?.focus({ preventScroll: true })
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
  const viewBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-view]')]
  const setView = (v: string, save = true) => {
    viewBtns.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.view === v)))
    withTransition(() => root.classList.toggle('is-map', v === 'map'))
    if (save) {
      q.set('view', v)
      saveUrl()
    }
  }
  viewBtns.forEach((b) => b.addEventListener('click', () => setView(b.dataset.view!)))
  if (q.get('view') === 'map' && viewBtns.length) setView('map', false)
  const pinOf = (i: string) => root.querySelector<HTMLElement>(`[data-pin="${i}"]`)
  for (const el of items()) {
    el.addEventListener('pointerenter', () => pinOf(el.dataset.i!)?.classList.add('is-hot'))
    el.addEventListener('pointerleave', () => pinOf(el.dataset.i!)?.classList.remove('is-hot'))
  }
  const flash = (card: HTMLElement) => {
    card.classList.remove('is-flash')
    void card.offsetWidth
    card.classList.add('is-flash')
  }
  for (const p of root.querySelectorAll<HTMLButtonElement>('[data-pin]')) {
    p.addEventListener('click', () => {
      const card = list.querySelector<HTMLElement>(`[data-item][data-i="${p.dataset.pin}"]`)
      if (!card) return
      root.querySelectorAll('[data-pin]').forEach((x) => x.classList.toggle('is-on', x === p))
      card.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' })
      flash(card)
    })
  }
  for (const b of root.querySelectorAll<HTMLButtonElement>('[data-show-pin]')) {
    b.addEventListener('click', () => {
      if (!root.classList.contains('is-map')) setView('map')
      const p = pinOf(b.dataset.showPin!)
      root.querySelectorAll('[data-pin]').forEach((x) => x.classList.toggle('is-on', x === p))
      root.querySelector('[data-map]')?.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' })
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

  // First load: the skeleton, then the cards or the page's state (?state=…, offline).
  setLoading(true)
  if (reduce) finish()
  else setTimeout(() => finish(), 500)

  /* Detail links (hotel, flight fare step, eSIM plan) carry the current search on, so the detail page shows
     the same dates, travellers and prices. The URL changes as filters move, so read it when the link is used. */
  const carry = (e: Event) => {
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-detail]')
    if (a) a.href = a.href.split('?')[0] + location.search
  }
  for (const type of ['pointerdown', 'focusin', 'click']) root.addEventListener(type, carry, true)
}
