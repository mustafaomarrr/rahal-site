/**
 * The stay in the hotel results summary (StayBar.astro): check-in and check-out in one calendar, guests and rooms.
 * - Tapping Check-in, Check-out or Guests opens its panel: under the field from tablets up, a sheet on phones.
 * - The first tap sets check-in, the second check-out. Opened from Check-out, the first tap moves only that date.
 * - A new stay is told to the page as soon as both dates are set; closing halfway keeps the stay that was there.
 * - The price under a day is the lowest night on the page for a stay that starts that day, taxes included.
 * References: Tripadvisor (web), Booking.com, Klook and Airbnb (iOS), on Mobbin.
 */
import { leadCells, monthDays, pageWeekStart, weekColumn, weekdayNames } from '../lib/calendar'
import { dateLocale } from '../lib/date-locale'
import { isoDay, parseDay } from '../lib/day-price'
import { PLANE_WINDOW } from '../lib/plane-window'
import { listSep } from '../lib/sr-join'

export type StayBarOpts = {
  intl: string
  currency: string
  start: Date
  end: Date
  guests: { adults: number; children: number; rooms: number }
  /** "4 nights" in the page language. */
  nights: (n: number) => string
  guestText: (n: number) => string
  roomText: (n: number) => string
  /** Lowest price per night on the page for a stay that starts on this day. */
  priceFrom: (d: Date) => number
  onDates: (start: Date, end: Date) => void
  onGuests: (g: { adults: number; children: number; rooms: number }) => void
}

const DAY = 86_400_000
/** Months that can be picked, counted from this one. */
const MONTHS = 12

export function initStayBar(root: HTMLElement, o: StayBarOpts) {
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!
  const words = root.dataset
  const cal = $('[data-stay-cal]')
  const heads = $('[data-stay-heads]')
  const note = $('[data-stay-note]')
  const doneBtn = $<HTMLButtonElement>('[data-stay-done]')
  const scrim = $('.stay-scrim')
  const openers = [...root.querySelectorAll<HTMLButtonElement>('[data-stay-open]')]
  const panels = { dates: $('[data-panel="dates"]'), guests: $('[data-panel="guests"]') }

  const wide = matchMedia('(min-width: 48rem)')
  const hover = matchMedia('(hover: hover)')
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const rtl = getComputedStyle(root).direction === 'rtl'
  const sep = listSep()
  const ws = pageWeekStart()
  const loc = dateLocale(o.intl)
  const nf = new Intl.NumberFormat(o.intl)
  const fmt = (opt: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc, opt)
  const fDay = fmt({ day: 'numeric', month: 'long' })
  const fWd = fmt({ weekday: 'long' })
  const fWdS = fmt({ weekday: 'short' })
  const fWdN = fmt({ weekday: 'narrow' })
  const fMonth = fmt({ month: 'long', year: 'numeric' })
  const fFull = fmt({ weekday: 'long', day: 'numeric', month: 'long' })
  const text = (sel: string, s: string) => ($(sel).textContent = s)

  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const last = new Date(today.getFullYear(), today.getMonth() + MONTHS, 0)
  const add = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
  const between = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY)
  const same = (a: Date | null, b: Date | null) => !!a && !!b && a.getTime() === b.getTime()
  const monthNo = (d: Date) => (d.getFullYear() - today.getFullYear()) * 12 + d.getMonth() - today.getMonth()

  /** The stay the page shows. */
  let start = o.start
  let end = o.end
  /** The stay being picked while the calendar is open. */
  let a = start
  let b: Date | null = end
  /** Which date the next tap sets. */
  let turn: 'in' | 'out' = 'in'
  /** The day under the mouse while check-out is being picked. */
  let maybe: Date | null = null
  /** First month on show from tablets up. */
  let page = 0
  /** The one day that takes the Tab stop. */
  let focusIso = isoDay(start)

  /* ── The field ── */
  const drawField = () => {
    const out = b ?? (turn === 'out' ? maybe : null)
    text('[data-in-date]', fDay.format(a))
    text('[data-in-wd]', fWd.format(a))
    text('[data-out-date]', out ? fDay.format(out) : '—')
    text('[data-out-wd]', out ? fWd.format(out) : '')
    text('[data-stay-nights]', out ? o.nights(between(a, out)) : '')
    text('[data-two-in]', fDay.format(a))
    text('[data-two-out]', out ? fDay.format(out) : '—')
    const picking = !panels.dates.hidden
    for (const el of root.querySelectorAll<HTMLElement>('[data-stay-open], [data-two]')) {
      const id = el.dataset.stayOpen ?? el.dataset.two
      el.classList.toggle('is-now', id === 'guests' ? !panels.guests.hidden : picking && id === turn)
    }
    note.textContent = b ? (note.dataset.legend ?? '') : (words.pickOut ?? '')
    note.classList.toggle('is-ask', !b)
    doneBtn.disabled = !b
    doneBtn.textContent = b ? `${words.done} · ${o.nights(between(a, b))}` : (words.done ?? '')
  }

  /* ── The calendar ── */
  const navHtml = (n: 1 | -1) =>
    `<button type="button" class="sc-nav" data-nav="${n}" aria-label="${n < 0 ? words.prev : words.next}"${(n < 0 ? page === 0 : page >= MONTHS - 2) ? ' disabled' : ''}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="${n < 0 ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5'}"/></svg></button>`
  const headsHtml = () => weekdayNames(wide.matches ? fWdS : fWdN, ws).map((w) => `<span>${w}</span>`).join('')

  /** Outside the chosen stay: these days show a price. */
  const free = (d: Date) => d < a || (!!b && d > b)
  const dayHtml = (d: Date, low: boolean) => {
    const isIn = same(d, a)
    const isOut = same(d, b)
    const isEnd = isIn || isOut
    const off = d < today || d > last
    // While check-out is being picked the prices step aside: the night's price is already set by check-in.
    const price = off || !b || !free(d) ? null : o.priceFrom(d)
    const label = [isIn ? words.in : isOut ? words.out : '', fFull.format(d), price == null ? '' : `${nf.format(price)} ${o.currency}`, low && price != null ? words.low : '']
    const cls = ['sc-day', isEnd && 'is-end', low && price != null && 'is-low'].filter(Boolean).join(' ')
    const iso = isoDay(d)
    return `<button type="button" class="${cls}" data-day="${iso}" tabindex="${iso === focusIso ? 0 : -1}" aria-pressed="${isEnd}" aria-label="${label.filter(Boolean).join(sep)}"${off ? ' disabled' : ''}>${isEnd ? `<svg class="sc-win" viewBox="0 0 236.18 321.03" aria-hidden="true"><path d="${PLANE_WINDOW}"/></svg>` : ''}<b>${nf.format(d.getDate())}</b>${price == null ? '' : `<small>${nf.format(Math.round(price / 1000))}</small>`}</button>`
  }
  const monthHtml = (n: number, tools: string) => {
    const first = new Date(today.getFullYear(), today.getMonth() + n, 1)
    const count = monthDays(first)
    let lowDay = 0
    let lowPrice = Infinity
    for (let i = 1; i <= count; i++) {
      const d = new Date(first.getFullYear(), first.getMonth(), i)
      if (d < today || !free(d)) continue
      const p = o.priceFrom(d)
      if (p < lowPrice) [lowPrice, lowDay] = [p, i]
    }
    const lead = leadCells(first, ws)
    let h = `<div class="sc-month" data-month="${n}"><div class="sc-mt">${tools.includes('data-nav="-1"') ? tools : ''}<span>${fMonth.format(first)}</span>${tools.includes('data-nav="1"') ? tools : ''}</div>`
    if (wide.matches) h += `<div class="sc-heads" aria-hidden="true">${headsHtml()}</div>`
    for (let cell = 0; cell < lead + count; cell += 7) {
      h += `<div class="sc-week" data-week="${isoDay(add(first, cell - lead))}" data-from="${Math.max(0, lead - cell)}" data-to="${Math.min(6, lead + count - cell - 1)}">`
      for (let c = 0; c < 7; c++) {
        const i = cell + c - lead + 1
        h += i < 1 || i > count ? '<span></span>' : dayHtml(new Date(first.getFullYear(), first.getMonth(), i), i === lowDay)
      }
      h += '</div>'
    }
    return h + '</div>'
  }
  /** The colour between the two dates; grey while check-out is only pointed at. */
  const drawBand = () => {
    cal.querySelectorAll('.sc-band').forEach((el) => el.remove())
    const to = b ?? maybe
    if (!to || to <= a) return
    for (const w of cal.querySelectorAll<HTMLElement>('.sc-week')) {
      const zero = parseDay(w.dataset.week)!
      const from = Number(w.dataset.from)
      const until = Number(w.dataset.to)
      const x = Math.max(between(zero, a), from)
      const y = Math.min(between(zero, to), until)
      if (x > y) continue
      const p = (x + (same(add(zero, x), a) ? 0.5 : 0)) / 7
      const q = (y + (same(add(zero, y), to) ? 0.5 : 1)) / 7
      if (q <= p) continue
      const band = document.createElement('i')
      band.className = b ? 'sc-band' : 'sc-band is-maybe'
      band.style.insetInline = `${p * 100}% ${(1 - q) * 100}%`
      w.prepend(band)
    }
  }
  const drawCal = () => {
    const had = cal.contains(document.activeElement) && (document.activeElement as HTMLElement).dataset.day
    const y = cal.scrollTop
    let h = '<div class="sc-months">'
    if (wide.matches) h += monthHtml(page, navHtml(-1)) + monthHtml(page + 1, navHtml(1))
    else for (let n = 0; n < MONTHS; n++) h += monthHtml(n, '')
    cal.innerHTML = h + '</div>'
    heads.innerHTML = headsHtml()
    heads.className = 'sp-heads sc-heads'
    cal.scrollTop = y
    if (!cal.querySelector('.sc-day[tabindex="0"]:not(:disabled)')) {
      const el = cal.querySelector<HTMLElement>('.sc-day.is-end') ?? cal.querySelector<HTMLElement>('.sc-day:not(:disabled)')
      if (el) el.tabIndex = 0
    }
    drawBand()
    drawField()
    if (had) cal.querySelector<HTMLElement>(`[data-day="${focusIso}"]`)?.focus({ preventScroll: true })
  }

  const pick = (d: Date) => {
    if (turn === 'out' && d > a) {
      b = d
      turn = 'in'
    } else {
      a = d
      b = null
      turn = 'out'
    }
    maybe = null
    focusIso = isoDay(d)
    drawCal()
    if (b && !(same(a, start) && same(b, end))) {
      start = a
      end = b
      o.onDates(start, end)
    }
  }

  /* ── Opening and closing ── */
  let opener: HTMLElement | null = null
  let openPanel: HTMLElement | null = null
  const outside = (on: boolean) => {
    // On phones the sheet is modal: the page behind can't be reached.
    document.documentElement.classList.toggle('stay-lock', on && !wide.matches)
    scrim.hidden = !on || wide.matches
    if (openPanel) openPanel.setAttribute('aria-modal', String(!wide.matches))
  }
  const close = (back = true) => {
    const p = openPanel
    if (!p) return
    openPanel = null
    outside(false)
    openers.forEach((el) => el.setAttribute('aria-expanded', 'false'))
    // Closed halfway: the stay that was there stays.
    a = start
    b = end
    turn = 'in'
    maybe = null
    const hide = () => {
      p.classList.remove('is-closing')
      p.hidden = true
      drawField()
    }
    if (still.matches) hide()
    else {
      p.classList.add('is-closing')
      setTimeout(() => !openPanel || openPanel !== p ? hide() : p.classList.remove('is-closing'), wide.matches ? 130 : 210)
    }
    drawField()
    if (back) opener?.focus({ preventScroll: true })
  }
  const open = (btn: HTMLElement) => {
    const what = btn.dataset.stayOpen as 'in' | 'out' | 'guests'
    const p = what === 'guests' ? panels.guests : panels.dates
    opener = btn
    if (openPanel && openPanel !== p) close(false)
    openPanel = p
    Object.values(panels).forEach((x) => x !== p && (x.hidden = true))
    p.classList.remove('is-closing')
    p.hidden = false
    outside(true)
    openers.forEach((el) => el.setAttribute('aria-expanded', String(el === btn)))
    if (what === 'guests') {
      drawField()
      p.focus({ preventScroll: true })
      return
    }
    turn = what
    const at = what === 'out' ? end : start
    focusIso = isoDay(at)
    page = Math.min(Math.max(0, monthNo(start)), MONTHS - 2)
    drawCal()
    if (!wide.matches) {
      const m = cal.querySelector<HTMLElement>(`[data-month="${monthNo(start)}"]`)
      if (m) cal.scrollTop = m.offsetTop - cal.offsetTop
    } else {
      // Keep the whole panel on screen: a short laptop window scrolls down just enough.
      const r = p.getBoundingClientRect()
      const over = Math.min(r.bottom + 16 - innerHeight, r.top - 80)
      if (over > 0) scrollBy({ top: over, behavior: still.matches ? 'auto' : 'smooth' })
    }
    ;(cal.querySelector<HTMLElement>(`[data-day="${focusIso}"]`) ?? p).focus({ preventScroll: true })
  }
  openers.forEach((el) =>
    el.addEventListener('click', () => {
      const p = el.dataset.stayOpen === 'guests' ? panels.guests : panels.dates
      if (openPanel !== p) return open(el)
      if (el.dataset.stayOpen === turn || p === panels.guests) return close()
      open(el)
    }),
  )
  root.querySelectorAll('[data-stay-close]').forEach((el) => el.addEventListener('click', () => close()))
  doneBtn.addEventListener('click', () => close())
  document.addEventListener('pointerdown', (e) => openPanel && wide.matches && !root.contains(e.target as Node) && close(false))
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openPanel) {
      e.stopPropagation()
      close()
    }
    if (e.key !== 'Tab' || !openPanel) return
    // Tab goes round inside the open panel.
    const f = [...openPanel.querySelectorAll<HTMLElement>('button')].filter((el) => el.tabIndex >= 0 && !(el as HTMLButtonElement).disabled && el.getClientRects().length > 0)
    if (!f.length || !openPanel.contains(document.activeElement)) return
    const at = document.activeElement
    if (e.shiftKey && (at === f[0] || at === openPanel)) {
      e.preventDefault()
      f[f.length - 1].focus()
    } else if (!e.shiftKey && at === f[f.length - 1]) {
      e.preventDefault()
      f[0].focus()
    }
  })

  cal.addEventListener('click', (e) => {
    const t = e.target as Element
    const d = t.closest<HTMLElement>('.sc-day')
    if (d) return pick(parseDay(d.dataset.day)!)
    const n = t.closest<HTMLElement>('.sc-nav')?.dataset.nav
    if (!n) return
    page = Math.min(Math.max(0, page + Number(n)), MONTHS - 2)
    drawCal()
    ;(cal.querySelector<HTMLElement>(`[data-nav="${n}"]:not(:disabled)`) ?? cal.querySelector<HTMLElement>('.sc-nav:not(:disabled)'))?.focus({ preventScroll: true })
  })
  const point = (d: Date | null) => {
    if (b || turn !== 'out' || same(d, maybe)) return
    maybe = d && d > a ? d : null
    drawBand()
    drawField()
  }
  cal.addEventListener('pointerover', (e) => {
    if (!hover.matches || e.pointerType === 'touch') return
    const d = (e.target as Element).closest<HTMLElement>('.sc-day:not(:disabled)')
    if (d) point(parseDay(d.dataset.day))
  })
  cal.addEventListener('pointerleave', () => point(null))
  // The days are one Tab stop: arrows move a day or a week and follow the page direction.
  cal.addEventListener('keydown', (e) => {
    const el = (e.target as Element).closest<HTMLElement>('.sc-day')
    if (!el) return
    const d = parseDay(el.dataset.day)!
    const f = rtl ? -1 : 1
    const col = weekColumn(d, ws)
    const by = ({ ArrowRight: f, ArrowLeft: -f, ArrowDown: 7, ArrowUp: -7, Home: -col, End: 6 - col } as Record<string, number>)[e.key]
    let to: Date
    if (by !== undefined) to = add(d, by)
    else if (e.key === 'PageDown' || e.key === 'PageUp') {
      const m = e.key === 'PageDown' ? 1 : -1
      to = new Date(d.getFullYear(), d.getMonth() + m, Math.min(d.getDate(), monthDays(new Date(d.getFullYear(), d.getMonth() + m, 1))))
    } else return
    e.preventDefault()
    if (to < today) to = today
    if (to > last) to = last
    focusIso = isoDay(to)
    const n = monthNo(to)
    if (wide.matches && (n < page || n > page + 1)) {
      page = Math.min(Math.max(0, n < page ? n : n - 1), MONTHS - 2)
      drawCal()
    }
    cal.querySelectorAll<HTMLElement>('.sc-day[tabindex="0"]').forEach((x) => (x.tabIndex = -1))
    const next = cal.querySelector<HTMLElement>(`[data-day="${focusIso}"]`)
    if (!next) return
    next.tabIndex = 0
    next.focus({ preventScroll: wide.matches })
    point(to)
  })
  wide.addEventListener('change', () => {
    if (!openPanel) return
    outside(true)
    if (openPanel === panels.dates) drawCal()
  })

  /* ── Guests and rooms ── */
  const g = { ...o.guests }
  const rows = [...root.querySelectorAll<HTMLElement>('[data-step]')]
  const drawGuests = () => {
    for (const r of rows) {
      const v = g[r.dataset.step as keyof typeof g]
      r.querySelector('[data-n]')!.textContent = nf.format(v)
      r.querySelector<HTMLButtonElement>('[data-minus]')!.disabled = v <= Number(r.dataset.min)
      r.querySelector<HTMLButtonElement>('[data-plus]')!.disabled = v >= Number(r.dataset.max)
    }
    text('[data-guest-count]', o.guestText(g.adults + g.children))
    text('[data-guest-rooms]', o.roomText(g.rooms))
  }
  for (const r of rows) {
    r.addEventListener('click', (e) => {
      const btn = (e.target as Element).closest<HTMLButtonElement>('button')
      if (!btn) return
      const k = r.dataset.step as keyof typeof g
      g[k] = Math.min(Number(r.dataset.max), Math.max(Number(r.dataset.min), g[k] + (btn.hasAttribute('data-plus') ? 1 : -1)))
      // A room needs a grown-up in it.
      if (k === 'rooms') g.adults = Math.max(g.adults, g.rooms)
      if (k === 'adults') g.rooms = Math.min(g.rooms, g.adults)
      drawGuests()
      if (btn.disabled) r.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus()
      o.onGuests({ ...g })
    })
  }

  drawGuests()
  drawField()

  return {
    /** Move the stay to a day and keep its length (the nearby days in the empty state). */
    moveTo: (d: Date) => {
      const n = between(start, end)
      a = start = d
      b = end = add(d, n)
      drawField()
      o.onDates(start, end)
    },
  }
}
