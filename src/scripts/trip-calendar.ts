/**
 * Trip calendar (flight results): a real calendar on the page, in place of a date pop-up.
 * - Closed: a row of days from today on, each with the price of leaving on it. A tap moves the trip and keeps its
 *   length. The row has no end: more days join it before the last one comes into view, by finger, mouse or arrow.
 * - Open: whole months, in the same place. The first tap moves the departure (the trip keeps its length), the second one picks the return.
 * - Every price is the whole trip you get by tapping that day, per person.
 * - The day cheaper than the trip is the only coloured mark, and only when there is one.
 * References: Expedia, Agoda (one row of days with prices), Google Flights and Almosafer (range on a calendar),
 * Norwegian (price under the day).
 */
import { leadCells, pageWeekStart, weekColumn } from '../lib/calendar'
import { dateLocale } from '../lib/date-locale'
import { dayFactor, round1000 } from '../lib/day-price'
import { listSep } from '../lib/sr-join'
import { PLANE_WINDOW } from '../lib/plane-window'

export type DatesLabels = {
  /** Names of the two ends: departure and return. */
  a: string
  b: string
  pickB: string
  done: string
  round?: string
  oneway?: string
  cheapest: string
  prevMonth: string
  nextMonth: string
}

export type TripCalendarOpts = {
  intl: string
  seed: string
  /** Cheapest base price per person. */
  base: number
  currency: string
  start: Date
  end: Date | null
  labels: DatesLabels
  days: (n: number) => string
  onChange: (start: Date, end: Date | null) => void
}

const DAY = 86_400_000
/** Last day that can be picked, counted from today. */
const LAST = 360
/** The row of days: how many wait past the picked one (and join each time), and how far around it "cheaper" looks. */
const MORE = 21
const NEAR = 5
type Month = { a: number; b: number }

export function initTripCalendar(root: HTMLElement, o: TripCalendarOpts) {
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!
  const cal = $('[data-tc-cal]')
  const all = $<HTMLButtonElement>('[data-tc-all]')
  const allText = $('[data-tc-all-t]')
  const way = $<HTMLButtonElement>('[data-tc-way]')
  const when = $('[data-tc-when]')
  const lenOut = $('[data-tc-len]')
  const priceOut = $('[data-tc-price]')
  const legend = $('[data-tc-legend]')
  const sayOut = $('[data-tc-say]')
  const allLabel = allText.textContent ?? ''
  const turns = [...root.querySelectorAll<HTMLButtonElement>('[data-tc-turn]')]

  const wide = matchMedia('(min-width: 48rem)')
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const rtl = getComputedStyle(root).direction === 'rtl'
  const sep = listSep()
  const loc = dateLocale(o.intl)
  const nf = new Intl.NumberFormat(o.intl)
  const fmt = (opt: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc, opt)
  const fFull = fmt({ weekday: 'long', day: 'numeric', month: 'long' })
  const fDay = fmt({ day: 'numeric', month: 'long' })
  const fMonth = fmt({ month: 'long', year: 'numeric' })
  const fWd = fmt({ weekday: 'short' })
  const fWdN = fmt({ weekday: 'narrow' })
  const fWdS = fmt({ weekday: 'short' })

  /* ── Days are counted from today: 0 = today ── */
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const day = (i: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i)
  const idx = (d: Date) => Math.round((d.getTime() - today.getTime()) / DAY)
  const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
  const ws = pageWeekStart()
  const week = (i: number) => i - weekColumn(day(i), ws)
  const FIRST_WEEK = week(0)

  let s = clamp(idx(o.start), 0, LAST)
  let e = o.end ? clamp(idx(o.end), s, LAST) : null
  let stay = e == null ? 7 : e - s
  /** Which end the next tap sets. */
  let phase: 'out' | 'back' = 'out'
  let open = false
  /** First month on show while open: months from today's month. */
  let anchor = 0
  let focusDay = s
  let low: number | null = null

  const len = () => (e == null ? 0 : e - s)
  const fare = (a: number, b: number | null) => {
    const f = dayFactor(day(a), o.seed)
    return round1000(o.base * (b == null ? f : (f + dayFactor(day(b), o.seed)) / 2))
  }
  /** What a tap on day i gives, or null when it can't be picked (or only starts the trip again). */
  const tripAt = (i: number): [number, number | null] | null => {
    if (i < 0 || i > LAST) return null
    if (phase === 'back') return i > s ? [s, i] : null
    if (e == null) return [i, null]
    return i + len() <= LAST ? [i, i + len()] : null
  }
  const priceAt = (i: number) => {
    const t = tripAt(i)
    return t && fare(...t)
  }

  /* ── Which days are on show ── */
  const monthNo = (i: number) => {
    const d = day(i)
    return (d.getFullYear() - today.getFullYear()) * 12 + d.getMonth() - today.getMonth()
  }
  const monthAt = (n: number): Month => ({
    a: Math.max(idx(new Date(today.getFullYear(), today.getMonth() + n, 1)), FIRST_WEEK),
    b: idx(new Date(today.getFullYear(), today.getMonth() + n + 1, 0)),
  })
  const months = () => {
    const one = monthAt(anchor)
    // Phone: one month; two when the trip runs into the next, or when little is left of this one.
    const two = wide.matches || (e != null && s <= one.b && e > one.b) || one.b - FIRST_WEEK < 21
    return two ? [one, monthAt(anchor + 1)] : [one]
  }
  const shown = () => {
    const spans = open ? months() : [{ a: s - NEAR, b: s + NEAR }]
    const out: number[] = []
    for (const { a, b } of spans) for (let i = Math.max(0, a); i <= Math.min(LAST, b); i++) out.push(i)
    return out
  }

  /* ── Drawing ── */
  const dayHtml = (i: number) => {
    const end = i === s || i === e
    const p = end ? null : priceAt(i)
    const off = i < 0 || i > LAST || (phase === 'out' && !end && p == null)
    const name = fFull.format(day(i))
    const label = end
      ? [i === s ? o.labels.a : o.labels.b, name]
      : off
        ? [name]
        : [phase === 'back' && i > s ? o.labels.b : o.labels.a, name, p == null ? '' : `${nf.format(p)} ${o.currency}`, i === low ? o.labels.cheapest : '']
    const cls = ['tc-day', end && 'is-end', i === e && phase === 'back' && 'is-wait', i === low && 'is-low', phase === 'out' && e != null && i > s && i < e && 'is-mid']
    const win = end ? `<svg class="tc-win" data-end="${i === s ? 'out' : 'back'}" viewBox="0 0 236.18 321.03" aria-hidden="true"><path d="${PLANE_WINDOW}"/></svg>` : ''
    return `<button type="button" class="${cls.filter(Boolean).join(' ')}" data-i="${i}" tabindex="${i === focusDay ? 0 : -1}" aria-pressed="${end}" aria-label="${label.filter(Boolean).join(sep)}"${off ? ' disabled' : ''}>${win}<b>${nf.format(day(i).getDate())}</b>${p == null ? '' : `<small>${nf.format(Math.round(p / 1000))}</small>`}</button>`
  }
  const weekHtml = (w: number, a = w, b = w + 6, lead = '') => {
    let h = lead
    for (let i = w; i < w + 7; i++) h += i < a || i > b ? '<span></span>' : dayHtml(i)
    const x = Math.max(s, a, w)
    const y = Math.min(e ?? -1, b, w + 6)
    // A month that ends on the departure (or starts on the return) mid-week has nothing between to colour.
    const stub = x === y && ((x === s && b < w + 6 && x === b) || (x === e && a > w && x === a))
    if (x <= y && !stub) {
      const from = (x - w + (x === s ? 0.5 : 0)) / 7
      const to = (y - w + (y === e ? 0.5 : 1)) / 7
      const edge = 'calc(-1 * var(--bleed))'
      if (to > from) h = `<i class="tc-band" style="inset-inline:${from ? `${from * 100}%` : edge} ${to < 1 ? `${(1 - to) * 100}%` : edge}"></i>${h}`
    }
    return `<div class="tc-week" data-k="${w}">${h}</div>`
  }
  const headsHtml = () => {
    let h = ''
    for (let c = 0; c < 7; c++) h += `<span>${(wide.matches ? fWd : fWdN).format(day(FIRST_WEEK + c))}</span>`
    return `<div class="tc-heads" aria-hidden="true">${h}</div>`
  }
  const navHtml = (n: 1 | -1, off: boolean) =>
    `<button type="button" class="tc-nav" data-nav="${n}" aria-label="${n < 0 ? o.labels.prevMonth : o.labels.nextMonth}"${off ? ' disabled' : ''}><svg class="tc-i" viewBox="0 0 16 16" aria-hidden="true"><path d="${n < 0 ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5'}"/></svg></button>`

  const monthsHtml = () => {
    const ms = months()
    const prev = navHtml(-1, anchor === 0)
    const next = navHtml(1, ms[ms.length - 1].b >= LAST)
    const parts = ms.map((m, n) => {
      const name = `<span>${fMonth.format(day(m.b))}</span>`
      // Phone: the second month's name stands in the empty days before its first, when there is room.
      const tuck = n > 0 && !wide.matches && leadCells(day(m.a), ws) > 2
      let h = ''
      for (let w = week(m.a); w <= m.b; w += 7) h += weekHtml(w, m.a, m.b, tuck && w <= m.a ? `<p class="tc-mt">${name}</p>` : '')
      const tools = wide.matches ? (n ? next : prev) : n ? '' : prev + next
      return `<div class="tc-month">${tuck ? '' : `<div class="tc-mt">${name}${tools}</div>`}${n && !wide.matches ? '' : headsHtml()}${h}</div>`
    })
    return `<div class="tc-open">${parts.join('')}</div>`
  }
  /**
   * Closed: the row of days, grouped by month so the month's name stays above them. It always starts today and only
   * grows at the far end, so nothing moves under the finger; taps change what is picked and keep the same buttons.
   */
  let made = ''
  let last = -1
  const label = (b: HTMLElement) => {
    const i = Number(b.dataset.i)
    b.setAttribute('aria-label', [o.labels.a, fFull.format(day(i)), `${b.querySelector('small')!.textContent} ${o.currency}`, i === low ? o.labels.cheapest : ''].filter(Boolean).join(sep))
  }
  const grow = (to: number) => {
    const strip = cal.querySelector('.tc-strip')!
    for (; last < Math.min(LAST, to); ) {
      last++
      const m = String(monthNo(last))
      let g = strip.lastElementChild as HTMLElement | null
      if (g?.dataset.m !== m) {
        g = document.createElement('div')
        g.className = 'tc-group'
        g.dataset.m = m
        g.innerHTML = `<p aria-hidden="true"><span>${fMonth.format(day(last))}</span></p><div></div>`
        strip.append(g)
      }
      const t = last + len() <= LAST ? fare(last, e == null ? null : last + len()) : null
      const days = g!.lastElementChild!
      days.insertAdjacentHTML('beforeend', `<button type="button" class="tc-chip" data-i="${last}" aria-pressed="false"${t == null ? ' disabled' : ''}><b>${fWdS.format(day(last))} ${nf.format(day(last).getDate())}</b><small>${t == null ? '' : nf.format(t)}</small></button>`)
      label(days.lastElementChild as HTMLElement)
    }
  }
  const drawRow = () => {
    const key = `${len()}/${e == null}`
    if (key !== made || !cal.querySelector('.tc-strip')) {
      const [at, to] = made && cal.querySelector('.tc-strip') ? [cal.scrollLeft, last] : [0, 0]
      cal.innerHTML = '<div class="tc-strip"></div>'
      last = -1
      grow(to)
      grow(s + MORE)
      cal.scrollLeft = at
      made = key
    } else grow(s + MORE)
    cal.querySelectorAll<HTMLButtonElement>('.tc-chip[aria-pressed="true"], .tc-chip.is-low').forEach((b) => {
      b.setAttribute('aria-pressed', 'false')
      b.classList.remove('is-low')
      label(b)
    })
    cal.querySelector(`.tc-chip[data-i="${s}"]`)?.setAttribute('aria-pressed', 'true')
    const cheap = low == null ? null : cal.querySelector<HTMLElement>(`.tc-chip[data-i="${low}"]`)
    if (cheap) {
      cheap.classList.add('is-low')
      label(cheap)
    }
  }
  /** Near the end of the row, more days join it; the arrows (mouse only) rest at either end. */
  const reach = () => {
    if (open) return
    const at = Math.abs(cal.scrollLeft)
    if (cal.scrollWidth - cal.clientWidth - at < cal.clientWidth * 1.5) grow(last + MORE)
    turns.forEach((b) => (b.disabled = Number(b.dataset.tcTurn) < 0 ? at < 2 : cal.scrollWidth - cal.clientWidth - at < 2))
  }
  /** The picked day comes to the middle of the row, so the days after it show too. */
  const centre = (smooth: boolean) => {
    const on = cal.querySelector<HTMLElement>('.tc-chip[aria-pressed="true"]')
    if (!on) return
    const [c, r] = [cal.getBoundingClientRect(), on.getBoundingClientRect()]
    cal.scrollBy({ left: r.left + r.width / 2 - (c.left + c.width / 2), behavior: smooth && !still.matches ? 'smooth' : 'instant' })
  }

  const draw = () => {
    const trip = fare(s, e)
    const days = shown()
    low = null
    let best = trip
    for (const i of days) {
      const p = i === s || i === e ? null : priceAt(i)
      if (p != null && p < best) [best, low] = [p, i]
    }
    if (!days.includes(focusDay)) focusDay = days.includes(s) ? s : days[0]
    root.classList.toggle('is-open', open)
    if (open) {
      cal.innerHTML = monthsHtml()
      made = ''
    } else drawRow()

    when.textContent = e == null ? fDay.format(day(s)) : `${fDay.format(day(s))} – ${fDay.format(day(e))}`
    lenOut.textContent = e == null ? (o.labels.oneway ?? '') : o.days(len())
    if (phase === 'back') {
      const b = document.createElement('b')
      b.textContent = o.labels.pickB
      lenOut.append(' · ', b)
    } else if (low == null) lenOut.append(` · ${o.labels.cheapest}`)
    priceOut.textContent = nf.format(trip)
    legend.hidden = !open
    way.hidden = !open
    way.textContent = (e == null ? o.labels.round : o.labels.oneway) ?? ''
    allText.textContent = open ? o.labels.done : allLabel
    all.setAttribute('aria-expanded', String(open))
  }

  /* ── Motion: the two windows travel to their new days ── */
  const EASE = { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)' }
  const spots = () => {
    const box = cal.getBoundingClientRect()
    const m = new Map<string, [number, number]>()
    cal.querySelectorAll<SVGElement>('[data-end]').forEach((el) => {
      const r = el.getBoundingClientRect()
      m.set(el.dataset.end!, [r.left - box.left, r.top - box.top])
    })
    return m
  }
  const slide = (el: Element, a: [number, number], b: [number, number]) => el.animate([{ transform: `translate(${a[0] - b[0]}px,${a[1] - b[1]}px)` }, { transform: 'none' }], EASE)
  const fade = (sel: string, duration = 200) => cal.querySelectorAll(sel).forEach((el) => el.animate([{ opacity: 0 }, { opacity: 1 }], { ...EASE, duration }))
  let drawnPhase: 'out' | 'back' = 'out'
  const render = (kind: 'trip' | 'view' | 'now') => {
    const had = cal.contains(document.activeElement) && document.activeElement!.matches('.tc-day')
    const before = spots()
    const strip = !open && !!cal.querySelector('.tc-strip')
    const was = priceOut.textContent
    const turned = drawnPhase !== phase
    drawnPhase = phase
    draw()
    if (had) cal.querySelector<HTMLElement>(`[data-i="${focusDay}"]`)?.focus({ preventScroll: true })
    if (!open) {
      centre(strip)
      reach()
    }
    if (still.matches || kind === 'now' || !open) return
    const after = spots()
    cal.querySelectorAll<SVGElement>('[data-end]').forEach((el) => {
      const a = before.get(el.dataset.end!)
      const b = after.get(el.dataset.end!)!
      if (!a || (a[0] === b[0] && a[1] === b[1])) return
      slide(el.parentElement!, a, b) // the window carries its own number
    })
    if (kind === 'view') fade('.tc-day:not(.is-end), .tc-mt span')
    else if (turned) fade('.tc-day:not(.is-end, .is-mid) small')
    fade('.tc-band', 260)
    if (priceOut.textContent !== was) priceOut.animate([{ opacity: 0, transform: 'translateY(.35rem)' }, { opacity: 1, transform: 'none' }], { ...EASE, duration: 200 })
  }
  /** The calendar's top edge stays where it is; only what is below it moves. */
  const hold = (fn: () => void) => {
    const h = document.documentElement
    const y = scrollY
    h.style.overflowAnchor = 'none'
    fn()
    if (scrollY !== y) scrollTo({ top: y, behavior: 'instant' })
    requestAnimationFrame(() => requestAnimationFrame(() => (h.style.overflowAnchor = '')))
  }

  /* ── Telling the page ── */
  // The flight list cross-fades when it changes, which would cover the calendar's own motion and eat quick taps.
  // So it follows once the taps pause, or at once when the visitor reaches for anything outside the calendar.
  let timer = 0
  const flush = () => {
    if (!timer) return
    clearTimeout(timer)
    timer = 0
    o.onChange(day(s), e == null ? null : day(e))
  }
  const tell = () => {
    clearTimeout(timer)
    timer = window.setTimeout(flush, 500)
    sayOut.textContent = [e == null ? fFull.format(day(s)) : `${fFull.format(day(s))} – ${fFull.format(day(e))}`, lenOut.textContent, `${priceOut.textContent} ${o.currency}`].join(sep)
  }
  document.addEventListener('pointerdown', (ev) => !root.contains(ev.target as Node) && flush(), true)
  root.addEventListener('focusout', (ev) => ev.relatedTarget instanceof Node && !root.contains(ev.relatedTarget) && flush())
  addEventListener('pagehide', flush)

  /* ── Taps ── */
  /** A day in the row: leave on it, and come back as many days later as before. */
  const leaveOn = (i: number) => {
    if (e != null) e = i + len()
    s = i
    focusDay = i
    render('trip')
    tell()
  }
  const pick = (i: number) => {
    const n = len()
    if (e != null && (i === s || (i === e && phase === 'out'))) phase = phase === 'out' ? 'back' : 'out' // take hold of the return, or let it go
    else if (phase === 'back' && i > s) {
      e = i
      phase = 'out'
    } else {
      if (e != null) {
        if (i + n > LAST) return
        e = i + n
        phase = 'back'
      }
      s = i
    }
    focusDay = i
    hold(() => render('trip'))
    tell()
  }
  const setOpen = (v: boolean) =>
    hold(() => {
      open = v
      phase = 'out'
      if (v) anchor = monthNo(s)
      render('view')
    })

  cal.addEventListener('click', (ev) => {
    const t = ev.target as Element
    const chip = t.closest<HTMLButtonElement>('.tc-chip')
    if (chip) return leaveOn(Number(chip.dataset.i))
    const d = t.closest<HTMLButtonElement>('.tc-day')
    if (d) return pick(Number(d.dataset.i))
    const n = t.closest<HTMLElement>('.tc-nav')?.dataset.nav
    if (!n) return
    anchor += Number(n)
    hold(() => render('view'))
    const again = cal.querySelector<HTMLElement>(`[data-nav="${n}"]:not(:disabled)`) ?? cal.querySelector<HTMLElement>('.tc-nav:not(:disabled)')
    again?.focus({ preventScroll: true })
  })
  cal.addEventListener('scroll', reach, { passive: true })
  turns.forEach((b) => b.addEventListener('click', () => {
    const by = Number(b.dataset.tcTurn) * (rtl ? -1 : 1) * cal.clientWidth
    cal.scrollBy({ left: by, behavior: still.matches ? 'instant' : 'smooth' })
  }))
  all.addEventListener('click', () => setOpen(!open))
  way.addEventListener('click', () => {
    if (e == null) {
      s = Math.min(s, LAST - 1)
      e = Math.min(LAST, s + stay)
    } else {
      stay = len()
      e = null
    }
    phase = 'out'
    hold(() => render('view'))
    tell()
  })
  // The days are one Tab stop: arrows move a day or a week, and follow the page direction.
  root.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && open) {
      setOpen(false)
      all.focus({ preventScroll: true })
      return
    }
    const d = (ev.target as Element).closest<HTMLElement>('.tc-day')
    const f = rtl ? -1 : 1
    const by = ({ ArrowRight: f, ArrowLeft: -f, ArrowDown: 7, ArrowUp: -7 } as Record<string, number>)[ev.key]
    if (!d || !by) return
    ev.preventDefault()
    const to = Number(d.dataset.i) + by
    if (to < 0 || to > LAST) return
    const find = () => cal.querySelector<HTMLButtonElement>(`[data-i="${to}"]:not(:disabled)`)
    if (!cal.querySelector(`[data-i="${to}"]`) && open) {
      anchor += Math.sign(by)
      focusDay = to
      render('now')
    }
    const el = find()
    if (!el) return
    const old = cal.querySelector<HTMLElement>('.tc-day[tabindex="0"]')
    if (old) old.tabIndex = -1
    focusDay = to
    el.tabIndex = 0
    el.focus()
  })
  wide.addEventListener('change', () => render('now'))
  render('now')

  return {
    /** Move the trip to a day and keep its length (the nearby days in the empty state). */
    moveTo: (d: Date) => {
      const n = len()
      s = clamp(idx(d), 0, LAST - n)
      if (e != null) e = s + n
      phase = 'out'
      focusDay = s
      render('now')
      tell()
      flush()
    },
  }
}
