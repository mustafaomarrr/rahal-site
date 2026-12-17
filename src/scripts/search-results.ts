/**
 * Search results page: reads the finder's URL params into the summary bar, then sorts and filters the
 * sample cards. Static site, so everything here is client-side. Motion: a short flat skeleton on load,
 * cards rise in, and re-sorting uses a view transition when the browser has one (off with reduced motion).
 */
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
  daysWord: string
  dayWords: { one: string; few: string; other: string }
  resultWords: { one: string; few: string; other: string }
  hotelsIn: string
  esimFor: string
  currency: string
}

const DAY = 86_400_000
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const parse = (s: string | undefined) => {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function initSearchResults() {
  const root = document.querySelector<HTMLElement>('[data-search]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.search!) as Cfg
  const q = new URLSearchParams(location.search)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const nf = new Intl.NumberFormat(cfg.intl)
  const dateLocale = `${cfg.intl.split('-u-')[0]}-u-nu-latn-ca-gregory`
  const df = new Intl.DateTimeFormat(dateLocale, { day: 'numeric', month: 'short' })
  const wf = new Intl.DateTimeFormat(dateLocale, { weekday: 'short' })
  const name = (code: string | null) => (code ? cfg.names[code] ?? code : '')
  const set = (sel: string, text: string) => root.querySelectorAll<HTMLElement>(sel).forEach((el) => (el.textContent = text))

  /* ── Summary from the URL ─────────────────────────── */
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const [d1, d2] = (q.get('dates') ?? '').split('_')
  let start = parse(d1) ?? new Date(today.getTime() + 7 * DAY)
  let end = parse(d2)
  const oneway = cfg.service === 'flights' && (q.get('trip') === 'oneway' || (!!d1 && !d2))
  if (!end && !oneway) end = new Date(start.getTime() + 7 * DAY)

  const renderDates = () => {
    if (cfg.service === 'esim') {
      const n = Number(q.get('days')) || 7
      const dr = new Intl.PluralRules(cfg.intl.split('-u-')[0]).select(n)
      set('[data-meta-dates]', `${nf.format(n)} ${dr === 'one' ? cfg.dayWords.one : dr === 'few' ? cfg.dayWords.few : cfg.dayWords.other}`)
      return
    }
    // formatRange keeps one month name when both dates share it ("17–24 Dec"), so the line stays short.
    set('[data-meta-dates]', end ? df.formatRange(start, end) : df.format(start))
  }

  if (cfg.service === 'flights') {
    const from = q.get('from') || 'BGW'
    const to = q.get('to') || 'IST'
    set('[data-from-name]', `${name(from)} (${from})`)
    set('[data-to-name]', `${name(to)} (${to})`)
    set('[data-from-code]', from)
    set('[data-to-code]', to)
    // A stop can't be the place you're flying to.
    root.querySelectorAll<HTMLElement>('[data-via]').forEach((el) => {
      if (el.dataset.via === to || el.dataset.via === from) el.textContent = to === 'AMM' ? 'DOH' : 'AMM'
    })
    const [a = 1, c = 0, i = 0] = (q.get('people') ?? '1').split('-').map(Number)
    const total = a + c + i
    set('[data-meta-people]', `${nf.format(total)} ${total === 1 ? cfg.one : cfg.many} · ${cfg.classes[Number(q.get('cabin')) || 0] ?? cfg.classes[0]}`)
    set('[data-meta-trip]', oneway ? cfg.oneway : cfg.round)
  } else if (cfg.service === 'hotels') {
    const dest = q.get('dest') || 'IST'
    set('[data-head]', `${cfg.hotelsIn} ${name(dest)}`)
    set('[data-city]', name(dest))
    const [a = 2, c = 0, r = 1] = (q.get('people') ?? '2').split('-').map(Number)
    const g = a + c
    set('[data-meta-people]', `${nf.format(g)} ${g === 1 ? cfg.one : cfg.many} · ${nf.format(r)} ${r === 1 ? cfg.room : cfg.rooms}`)
    const nights = Math.max(1, Math.round(((end ?? start).getTime() - start.getTime()) / DAY))
    set('[data-nights-label]', `${nf.format(nights)} ${cfg.nights}`)
    root.querySelectorAll<HTMLElement>('[data-total]').forEach((el) => (el.textContent = `${nf.format(Number(el.dataset.total) * nights * r)} ${cfg.currency}`))
  } else {
    const country = q.get('country') || 'TR'
    set('[data-head]', `${cfg.esimFor} ${name(country)}`)
    const need = Number(q.get('days')) || 7
    root.querySelectorAll<HTMLElement>('[data-item]').forEach((el) => {
      const fits = Number(el.dataset.days) >= need
      el.dataset.fit = String(fits ? 0 : 1)
      el.querySelector<HTMLElement>('[data-fits]')!.hidden = !fits
    })
  }
  renderDates()

  /* ── Nearby days (flights) ────────────────────────── */
  const dayBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-day]')]
  const base = new Date(start)
  const labelDays = () =>
    dayBtns.forEach((b) => {
      const d = new Date(base.getTime() + Number(b.dataset.day) * DAY)
      b.querySelector('[data-day-wd]')!.textContent = wf.format(d)
      b.querySelector('[data-day-label]')!.textContent = df.format(d)
      b.disabled = d < today
    })
  labelDays()
  // Bring the chosen day into the middle of the strip (it can start off-screen on phones).
  const centreDay = (b: HTMLElement, smooth: boolean) => {
    const strip = b.parentElement!
    const sr = strip.getBoundingClientRect()
    const br = b.getBoundingClientRect()
    strip.scrollBy({ left: br.left + br.width / 2 - (sr.left + sr.width / 2), behavior: smooth && !reduce ? 'smooth' : 'auto' })
  }
  const onDay = dayBtns.find((b) => b.classList.contains('is-on'))
  if (onDay) centreDay(onDay, false)
  for (const b of dayBtns) {
    b.addEventListener('click', () => {
      const shift = Number(b.dataset.day) * DAY
      const len = end ? end.getTime() - start.getTime() : 0
      start = new Date(base.getTime() + shift)
      if (end) end = new Date(start.getTime() + len)
      dayBtns.forEach((x) => {
        x.classList.toggle('is-on', x === b)
        x.setAttribute('aria-pressed', String(x === b))
      })
      centreDay(b, true)
      renderDates()
      q.set('dates', end ? `${iso(start)}_${iso(end)}` : iso(start))
      history.replaceState(null, '', `${location.pathname}?${q}`)
      reload()
    })
  }

  /* ── Loading skeleton ─────────────────────────────── */
  const results = root.querySelector<HTMLElement>('[data-results]')!
  const list = root.querySelector<HTMLElement>('[data-list]')!
  const items = () => [...list.querySelectorAll<HTMLElement>('[data-item]')]
  const stagger = () => items().filter((el) => !el.hidden).forEach((el, n) => el.style.setProperty('--n', String(n)))
  const reload = () => {
    if (reduce) return
    results.classList.add('is-loading')
    setTimeout(() => {
      results.classList.remove('is-loading')
      stagger()
    }, 450)
  }
  if (reduce) results.classList.remove('is-loading')
  else setTimeout(() => results.classList.remove('is-loading'), 550)

  /* ── Sort ─────────────────────────────────────────── */
  const keys: Record<string, (el: HTMLElement) => number> = {
    best: (el) => Number(el.dataset.best),
    cheap: (el) => Number(el.dataset.price),
    fast: (el) => Number(el.dataset.dur),
    rec: (el) => Number(el.dataset.rec),
    rating: (el) => -Number(el.dataset.score),
    fit: (el) => Number(el.dataset.fit) * 1e9 + Number(el.dataset.price),
    data: (el) => -Number(el.dataset.data) * 1e6 + Number(el.dataset.price),
  }
  const withTransition = (fn: () => void) => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    if (!reduce && doc.startViewTransition) doc.startViewTransition(fn)
    else fn()
  }
  const sortBy = (k: string) => {
    const key = keys[k]
    if (!key) return
    const sorted = items().sort((a, b) => key(a) - key(b))
    withTransition(() => sorted.forEach((el) => list.append(el)))
  }
  const sortBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-sort]')]
  for (const b of sortBtns) {
    b.addEventListener('click', () => {
      sortBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
      sortBy(b.dataset.sort!)
    })
  }
  sortBy(sortBtns.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.sort ?? '')

  /* ── Save (heart) on hotel cards ──────────────────── */
  for (const b of root.querySelectorAll<HTMLButtonElement>('.save')) {
    b.addEventListener('click', (e) => {
      e.preventDefault()
      e.stopPropagation()
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))
    })
  }

  /* ── Filters ──────────────────────────────────────── */
  const form = root.querySelector<HTMLFormElement>('[data-filter-form]')!
  const range = form.querySelector<HTMLInputElement>('[data-range]')
  const rangeOut = form.querySelector<HTMLElement>('[data-range-out]')
  const empty = root.querySelector<HTMLElement>('[data-empty]')!
  const badge = root.querySelector<HTMLElement>('[data-active]')
  const apply = () => {
    const groups = [...form.querySelectorAll<HTMLFieldSetElement>('[data-group]')].map((g) => ({
      attr: g.dataset.group!,
      any: g.hasAttribute('data-any'),
      on: [...g.querySelectorAll<HTMLInputElement>('input:checked')].map((i) => i.value),
    }))
    const max = range ? Number(range.value) : Infinity
    // Decide first, then paint inside the transition (its callback runs later).
    const verdicts = items().map((el) => {
      const ok =
        Number(el.dataset.price) <= max &&
        groups.every((g) => {
          if (!g.on.length) return true
          const v = el.dataset[g.attr] ?? ''
          // "any" groups (hotel options) need every ticked option on the card.
          return g.any ? g.on.every((o) => v.split(' ').includes(o)) : g.on.includes(v)
        })
      return [el, ok] as const
    })
    const shown = verdicts.filter(([, ok]) => ok).length
    withTransition(() => verdicts.forEach(([el, ok]) => (el.hidden = !ok)))
    set('[data-count]', nf.format(shown))
    const plural = new Intl.PluralRules(cfg.intl.split('-u-')[0]).select(shown)
    set('[data-count-word]', plural === 'one' ? cfg.resultWords.one : plural === 'few' ? cfg.resultWords.few : cfg.resultWords.other)
    empty.hidden = shown > 0
    const active = groups.reduce((n, g) => n + g.on.length, 0) + (range && Number(range.value) < Number(range.max) ? 1 : 0)
    if (badge) {
      badge.hidden = active === 0
      badge.textContent = nf.format(active)
    }
  }
  form.addEventListener('change', apply)
  range?.addEventListener('input', () => {
    if (rangeOut) rangeOut.textContent = `${nf.format(Number(range.value))} ${cfg.currency}`
    apply()
  })
  root.querySelectorAll('[data-clear]').forEach((b) =>
    b.addEventListener('click', () => {
      form.querySelectorAll<HTMLInputElement>('input[type=checkbox]').forEach((i) => (i.checked = false))
      if (range) {
        range.value = range.max
        if (rangeOut) rangeOut.textContent = `${nf.format(Number(range.max))} ${cfg.currency}`
      }
      apply()
    }),
  )

  /* ── Filters sheet on phones ──────────────────────── */
  const sheet = root.querySelector<HTMLElement>('[data-filters]')!
  const scrim = root.querySelector<HTMLElement>('[data-scrim]')!
  const opener = root.querySelector<HTMLButtonElement>('[data-open-filters]')
  const openSheet = (open: boolean) => {
    sheet.classList.toggle('is-open', open)
    scrim.hidden = !open
    opener?.setAttribute('aria-expanded', String(open))
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (open) sheet.querySelector<HTMLElement>('input, button')?.focus({ preventScroll: true })
    else opener?.focus({ preventScroll: true })
  }
  opener?.addEventListener('click', () => openSheet(true))
  scrim.addEventListener('click', () => openSheet(false))
  root.querySelectorAll('[data-close-filters]').forEach((b) => b.addEventListener('click', () => openSheet(false)))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sheet.classList.contains('is-open')) openSheet(false)
  })
  matchMedia('(min-width: 64rem)').addEventListener('change', (e) => e.matches && sheet.classList.contains('is-open') && openSheet(false))

  stagger()
}
