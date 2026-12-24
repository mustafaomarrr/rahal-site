/**
 * Explore anywhere (/explore). Works out each destination's lowest sample fare for the picked airport and
 * month (or the next weekends), filters by budget, direct flights and visa, and sorts the list by price.
 * The fares come from the same day-by-day curve as the results pages (src/lib/day-price.ts).
 * Filters are kept in the address (?from=&when=&max=&direct=1&visa=1), so a search can be shared.
 * Laptops (64rem and up) also get the map from explore-map.ts, loaded only there.
 */
import { CHEAPEST_FLIGHT, dayFactor, isoDay, round1000 } from '../lib/day-price'
import { dateLocale } from '../lib/date-locale'
import { announcer, fmt } from './detail-common'
import type { ExploreMap } from './explore-map'
import { waitIn } from './loader'

type Origin = { code: string; at: [number, number]; factor: number; name: string }
type Cfg = {
  intl: string
  currency: string
  flights: string
  origins: Origin[]
  rules: { nights: number; weekends: number; months: number; budgetStep: number }
  w: {
    upTo: string
    any: string
    count: { one: string; other: string }
    live: string
    aqsati: string
    directTag: string
    stopTag: string
    pinLabel: string
    weekend: string
    plural: string
  }
  map: { title: string; marker: string; credit: string; feedback: string; origin: string }
}
type Row = { li: HTMLLIElement; code: string; name: string; fare: number; direct: string[]; visa: string; at: [number, number]; price: number; out: Date; back: Date }

const DAY = 86_400_000
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '')

export function initExplore() {
  const root = document.querySelector<HTMLElement>('[data-explore]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.explore!) as Cfg
  const f = fmt(cfg.intl, cfg.currency)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const say = announcer(root)
  const plural = new Intl.PluralRules(cfg.intl)
  const compact = new Intl.NumberFormat(cfg.intl, { notation: 'compact', maximumSignificantDigits: 3 })
  const q = new URLSearchParams(location.search)

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const first = new Date(today.getTime() + DAY)

  /* ── Months: the next 12 from tomorrow (the last day of a month has no departures left in it), beside "Weekends" ── */
  const whenBox = root.querySelector<HTMLElement>('[data-when]')!
  const monthFmt = new Intl.DateTimeFormat(dateLocale(cfg.intl), { month: 'long' })
  const monthYearFmt = new Intl.DateTimeFormat(dateLocale(cfg.intl), { month: 'long', year: 'numeric' })
  for (let i = 0; i < cfg.rules.months; i++) {
    const m = new Date(first.getFullYear(), first.getMonth() + i, 1)
    const label = document.createElement('label')
    label.className = 'rchip'
    const input = document.createElement('input')
    input.type = 'radio'
    input.name = 'when'
    input.value = `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, '0')}`
    const span = document.createElement('span')
    span.textContent = (m.getFullYear() === today.getFullYear() ? monthFmt : monthYearFmt).format(m)
    label.append(input, span)
    whenBox.append(label)
  }
  // Copy the page's scoped-style attribute so the new chips look like the server-made one.
  const scope = [...whenBox.attributes].find((a) => a.name.startsWith('data-astro-cid'))?.name
  if (scope) whenBox.querySelectorAll('label, input, span').forEach((el) => el.setAttribute(scope, ''))

  const radios = (name: string) => [...root.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)]
  const pickRadio = (name: string, value: string | null) => {
    const r = radios(name).find((x) => x.value === value)
    if (r) r.checked = true
    return Boolean(r)
  }
  const value = (name: string) => radios(name).find((x) => x.checked)?.value ?? ''

  const budget = root.querySelector<HTMLInputElement>('[data-budget]')!
  const budgetOut = root.querySelector<HTMLOutputElement>('[data-budget-out]')!
  const direct = root.querySelector<HTMLInputElement>('[data-direct]')!
  const noVisa = root.querySelector<HTMLInputElement>('[data-novisa]')!

  // From the address, else Baghdad and this month (next month in the last week of a month).
  if (!pickRadio('from', q.get('from'))) pickRadio('from', cfg.origins[0].code)
  if (!pickRadio('when', q.get('when'))) {
    const late = first.getMonth() === today.getMonth() && today.getDate() > new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate() - 7
    radios('when')[late ? 2 : 1].checked = true
  }
  direct.checked = q.get('direct') === '1'
  noVisa.checked = q.get('visa') === '1'
  let wantMax = Number(q.get('max')) || 0

  /* ── Rows ── */
  const list = root.querySelector<HTMLOListElement>('[data-list]')!
  const rows: Row[] = [...list.querySelectorAll<HTMLLIElement>('li.dest')].map((li) => ({
    li,
    code: li.dataset.code!,
    name: li.dataset.name!,
    fare: Number(li.dataset.fare),
    direct: (li.dataset.direct ?? '').split(' ').filter(Boolean),
    visa: li.dataset.visa ?? 'custom',
    at: JSON.parse(li.dataset.at ?? '[0,0]') as [number, number],
    price: 0,
    out: today,
    back: today,
  }))

  /** Departure days for the period, and how many nights each trip lasts. */
  function period(): { days: Date[]; nights: number } {
    const when = value('when')
    if (when === 'weekend') {
      const days: Date[] = []
      const d = new Date(first)
      while (d.getDay() !== 4) d.setDate(d.getDate() + 1) // Thursday
      for (let i = 0; i < cfg.rules.weekends; i++) days.push(new Date(d.getFullYear(), d.getMonth(), d.getDate() + i * 7))
      return { days, nights: 2 }
    }
    const [y, m] = when.split('-').map(Number)
    const last = new Date(y, m, 0).getDate()
    const days: Date[] = []
    for (let i = 1; i <= last; i++) {
      const d = new Date(y, m - 1, i)
      if (d >= first) days.push(d)
    }
    return { days, nights: cfg.rules.nights }
  }

  function price(r: Row, origin: Origin) {
    const { days, nights } = period()
    const seed = `${origin.code}-${r.code}`
    r.price = Infinity
    for (const out of days) {
      const back = new Date(out.getFullYear(), out.getMonth(), out.getDate() + nights)
      const p = round1000(CHEAPEST_FLIGHT * ((dayFactor(out, seed) + dayFactor(back, seed)) / 2))
      if (p < r.price) Object.assign(r, { price: p, out, back })
    }
  }

  /* ── Budget slider: steps of 50,000 IQD; the top step means any price ── */
  const step = cfg.rules.budgetStep
  function setBudgetRange(top: number) {
    const steps = Math.max(1, Math.ceil(top / step))
    const atTop = Number(budget.value) >= Number(budget.max)
    budget.max = String(steps)
    budget.min = String(Math.min(steps, Math.max(1, Math.floor(Math.min(...rows.map((r) => r.price)) / step))))
    if (wantMax) {
      budget.value = String(Math.min(steps, Math.max(Number(budget.min), Math.round(wantMax / step))))
      wantMax = 0
    } else if (atTop) budget.value = budget.max
  }
  const budgetMax = () => (Number(budget.value) >= Number(budget.max) ? Infinity : Number(budget.value) * step)
  function showBudget() {
    const max = budgetMax()
    const text = max === Infinity ? cfg.w.any : fill(cfg.w.upTo, { price: f.money(max) })
    budgetOut.textContent = text
    budget.setAttribute('aria-valuetext', text)
  }

  /* ── Map (laptops only) ── */
  const body = root.querySelector<HTMLElement>('[data-body]')!
  const mapBox = root.querySelector<HTMLElement>('[data-map]')!
  const wide = matchMedia('(min-width: 64rem)')
  let map: ExploreMap | null = null
  let mapLoading = false
  async function startMap() {
    if (map || mapLoading || !wide.matches) return
    mapLoading = true
    mapBox.hidden = false
    body.classList.add('has-map')
    const done = waitIn(mapBox)
    map = await import('./explore-map').then(({ mountExploreMap }) => mountExploreMap({
      box: mapBox,
      lang: document.documentElement.lang,
      ui: cfg.map,
      reduce: reduce.matches,
      onPick: (code) => {
        const r = rows.find((x) => x.code === code)
        if (!r) return
        r.li.scrollIntoView({ block: 'center', behavior: reduce.matches ? 'auto' : 'smooth' })
        r.li.querySelector<HTMLElement>('[data-flights]')?.focus({ preventScroll: true })
        hot(code)
      },
      onHover: (code) => hot(code),
    })).catch(() => null)
    done()
    mapLoading = false
    if (!map) {
      // No WebGL or the tiles are blocked: the list carries on alone.
      mapBox.hidden = true
      body.classList.remove('has-map')
      return
    }
    render(false)
  }
  const onWide = () => {
    if (wide.matches) void startMap()
    mapBox.hidden = !wide.matches || !map
    body.classList.toggle('has-map', wide.matches && Boolean(map))
    map?.resize()
  }
  wide.addEventListener('change', onWide)

  let hotCode: string | null = null
  function hot(code: string | null) {
    if (hotCode === code) return
    hotCode = code
    for (const r of rows) r.li.classList.toggle('is-hot', r.code === code)
    map?.highlight(code)
  }
  for (const r of rows) {
    r.li.addEventListener('pointerenter', () => hot(r.code))
    r.li.addEventListener('focusin', () => hot(r.code))
  }
  list.addEventListener('pointerleave', () => hot(null))

  /* ── Render ── */
  const empty = root.querySelector<HTMLElement>('[data-empty]')!
  const count = root.querySelector<HTMLElement>('[data-count]')!
  let firstPaint = true

  function render(announce = true) {
    const origin = cfg.origins.find((o) => o.code === value('from')) ?? cfg.origins[0]
    for (const r of rows) price(r, origin)
    setBudgetRange(Math.max(...rows.map((r) => r.price)))
    showBudget()
    const max = budgetMax()

    const shown = rows
      .filter((r) => r.price <= max && (!direct.checked || r.direct.includes(origin.code)) && (!noVisa.checked || r.visa === 'free' || r.visa === 'voa'))
      .sort((a, b) => a.price - b.price)

    // FLIP: remember where each card was, reorder, then slide them from there.
    const before = new Map(rows.map((r) => [r.code, r.li.getBoundingClientRect().top]))
    const order = [...shown, ...rows.filter((r) => !shown.includes(r))]
    // Move cards only when the order really changed (a map load or a no-op filter leaves them alone),
    // and give focus back if a moved card held it.
    const now = [...list.children]
    if (order.some((r, i) => now[i] !== r.li)) {
      const had = document.activeElement instanceof HTMLElement && list.contains(document.activeElement) ? document.activeElement : null
      for (const r of order) list.append(r.li)
      if (had && document.activeElement !== had && !had.closest('[hidden]')) had.focus({ preventScroll: true })
    }

    for (const r of rows) {
      const on = shown.includes(r)
      r.li.hidden = !on
      const isDirect = r.direct.includes(origin.code)
      r.li.querySelector('[data-stop]')!.textContent = isDirect ? cfg.w.directTag : cfg.w.stopTag
      r.li.querySelector<HTMLElement>('[data-cheapest]')!.hidden = r !== shown[0]
      r.li.querySelector('[data-price]')!.textContent = f.money(r.price)
      const inst = r.li.querySelector('[data-aqsati]') // only while Aqsati is on (src/data/payments.ts)
      if (inst) inst.textContent = fill(cfg.w.aqsati, { m: `${f.monthly(r.price)} ${cfg.currency}` })
      r.li.querySelector<HTMLElement>('[data-dates-row]')!.hidden = false
      r.li.querySelector('[data-dates]')!.textContent = f.range(r.out, r.back)
      const link = new URLSearchParams({ from: origin.code, to: r.code, dates: `${isoDay(r.out)}_${isoDay(r.back)}`, people: '1' })
      r.li.querySelector<HTMLAnchorElement>('[data-flights]')!.href = `${cfg.flights}?${link}`
    }

    if (!firstPaint && !reduce.matches) {
      for (const r of shown) {
        const was = before.get(r.code)
        const now = r.li.getBoundingClientRect().top
        if (was !== undefined && was !== 0 && Math.abs(was - now) > 1) {
          r.li.animate([{ transform: `translateY(${was - now}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })
        }
      }
    }
    firstPaint = false

    empty.hidden = shown.length > 0
    const n = plural.select(shown.length) === 'one' ? cfg.w.count.one : cfg.w.count.other
    const countText = fill(n, { n: f.num(shown.length) })
    count.textContent = countText
    if (announce) say(shown.length ? fill(cfg.w.live, { n: countText, city: shown[0].name, price: f.money(shown[0].price) }) : countText)

    map?.update(
      origin.at,
      `${cfg.map.origin}: ${origin.name}`,
      order.map((r) => ({
        code: r.code,
        at: r.at,
        text: compact.format(r.price),
        label: fill(cfg.w.pinLabel, { city: r.name, price: f.money(r.price) }),
        on: shown.includes(r),
        cheap: r === shown[0],
      })),
    )

    // Keep the search in the address so it can be shared.
    const p = new URLSearchParams(location.search)
    p.set('from', origin.code)
    p.set('when', value('when'))
    if (max === Infinity) p.delete('max')
    else p.set('max', String(max))
    if (direct.checked) p.set('direct', '1')
    else p.delete('direct')
    if (noVisa.checked) p.set('visa', '1')
    else p.delete('visa')
    history.replaceState(history.state, '', `${location.pathname}?${p}`)
  }

  root.querySelector('[data-filters]')!.addEventListener('change', () => render())
  budget.addEventListener('input', () => render())
  root.querySelector('[data-clear]')!.addEventListener('click', () => {
    direct.checked = false
    noVisa.checked = false
    budget.value = budget.max
    render()
    budget.focus()
  })

  render(false)
  onWide()
}
