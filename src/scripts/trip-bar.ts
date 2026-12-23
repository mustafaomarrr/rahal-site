/**
 * Trip bar (flight results): the trip is one object lying on a row of days, with a price bar over every day.
 * - Drag its middle to move the whole trip, or drag either end to make it longer or shorter.
 * - The price bars always answer the end being changed: whole trip moved, new return day, or new departure day.
 *   Grabbing an end reshapes them; days that can't be picked have no bar.
 * - Without dragging: pick an end in the head, then tap a day. With a keyboard: each part is a slider.
 * The cards follow when the finger lifts (onChange). Months are drawn only when they come near the view.
 * References: Kiwi price trends (bars per day), Google Photos and Riveo (trim handles), Skyscanner (low prices).
 */
import { dateLocale } from '../lib/date-locale'
import { dayFactor, round1000 } from '../lib/day-price'
import { listSep } from '../lib/sr-join'

export type TripBarOpts = {
  intl: string
  seed: string
  /** Cheapest base price per person. */
  base: number
  currency: string
  start: Date
  end: Date | null
  days: (n: number) => string
  onChange: (start: Date, end: Date | null) => void
}
type End = 'out' | 'back'
/** What the bars show: the whole trip starting that day, or one end moving while the other stays. */
type View = 'move' | 'out' | 'back'
type Part = 'move' | 'out' | 'back'

const DAY = 86_400_000
/** Days on the row: the same reach as the full calendar (date-rail.ts). */
const COUNT = 361
const EDGE = 44

export function initTripBar(root: HTMLElement, o: TripBarOpts) {
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!
  const scroll = $('[data-tb-scroll]')
  const lane = $('[data-tb-lane]')
  const win = $('[data-tb-win]')
  const tag = $('[data-tb-tag]')
  const cheap = $<HTMLButtonElement>('[data-tb-cheap]')
  const endBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-tb-end]')]
  const parts = [...root.querySelectorAll<HTMLElement>('[data-tb-part]')]
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const rtl = getComputedStyle(root).direction === 'rtl'

  const loc = dateLocale(o.intl)
  const fWdN = new Intl.DateTimeFormat(loc, { weekday: 'narrow' })
  const fWd = new Intl.DateTimeFormat(loc, { weekday: 'long' })
  const fDay = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long' })
  const fShort = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'short' })
  const fFull = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long' })
  const fMonth = new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric' })
  const nf = new Intl.NumberFormat(o.intl)
  const sep = listSep()

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dayAt = (i: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i)
  const idx = (d: Date) => Math.round((d.getTime() - today.getTime()) / DAY)
  const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))

  let s = clamp(idx(o.start), 0, COUNT - 1)
  let e: number | null = o.end ? clamp(idx(o.end), s + 1, COUNT - 1) : null
  let active: End = 'out'
  let view: View = 'move'

  /* ── Prices ───────────────────────────────────────── */
  const factors: number[] = []
  const factor = (i: number) => (factors[i] ??= dayFactor(dayAt(i), o.seed))
  const fare = (a: number, b: number | null) => round1000(o.base * (b === null ? factor(a) : (factor(a) + factor(b)) / 2))
  /** Price of picking day i in the current view, or null when that day can't be picked. */
  const priceAt = (i: number): number | null => {
    if (e === null) return fare(i, null)
    if (view === 'back') return i > s ? fare(s, i) : null
    if (view === 'out') return i < e ? fare(i, e) : null
    return i + (e - s) < COUNT ? fare(i, i + (e - s)) : null
  }
  const monthKey = (i: number) => {
    const d = dayAt(i)
    return d.getFullYear() * 12 + d.getMonth()
  }
  const keys = Array.from({ length: COUNT }, (_, i) => monthKey(i))
  let prices: (number | null)[] = []
  let low: boolean[] = []
  let lo = 0
  let hi = 1
  /** Work the bars out again. "Lower price" = among the cheapest fifth of the month around it (15 days each side). */
  const priceAll = () => {
    prices = keys.map((_, i) => priceAt(i))
    low = prices.map((p, i) => {
      if (p === null) return false
      const around = prices.slice(Math.max(0, i - 15), i + 16).filter((x): x is number => x !== null)
      return around.filter((x) => x < p).length < around.length / 5
    })
    const all = prices.filter((p): p is number => p !== null)
    lo = Math.min(...all)
    hi = Math.max(...all)
  }

  /* ── Days ─────────────────────────────────────────── */
  const cells = new Map<number, HTMLButtonElement>()
  const paintBar = (i: number, b: HTMLButtonElement) => {
    const p = prices[i]
    b.style.setProperty('--h', p === null ? '0' : (0.2 + (0.8 * (p - lo)) / (hi - lo || 1)).toFixed(3))
    b.dataset.p = p === null ? '' : nf.format(Math.round(p / 1000))
    b.classList.toggle('is-low', low[i])
    b.disabled = p === null
    b.setAttribute('aria-label', `${fFull.format(dayAt(i))}${p === null ? '' : `${sep}${nf.format(p)} ${o.currency}`}`)
  }
  const paintIn = (i: number, b: HTMLButtonElement) => {
    const isEnd = i === s || i === e
    b.classList.toggle('in', isEnd || (e !== null && i > s && i < e))
    b.classList.toggle('is-end', isEnd)
    b.setAttribute('aria-pressed', String(isEnd))
  }
  const fill = (m: HTMLElement) => {
    if (m.dataset.done) return
    m.dataset.done = '1'
    const a = Number(m.dataset.a)
    const b = Number(m.dataset.b)
    let html = ''
    for (let i = a; i <= b; i++) {
      const d = dayAt(i)
      html += `<button type="button" class="tb-d" tabindex="-1" data-i="${i}"><i></i><span><small>${fWdN.format(d)}</small>${nf.format(d.getDate())}</span></button>`
    }
    m.querySelector('.tb-days')!.innerHTML = html
    m.querySelectorAll<HTMLButtonElement>('.tb-d').forEach((el) => {
      const i = Number(el.dataset.i)
      cells.set(i, el)
      el.style.setProperty('--k', String(Math.min(16, Math.abs(i - s))))
      paintBar(i, el)
      paintIn(i, el)
    })
  }
  const months = document.createDocumentFragment()
  for (let a = 0; a < COUNT; ) {
    let b = a
    while (b + 1 < COUNT && keys[b + 1] === keys[a]) b++
    const m = document.createElement('div')
    m.className = 'tb-m'
    m.dataset.a = String(a)
    m.dataset.b = String(b)
    m.style.setProperty('--n', String(b - a + 1))
    m.innerHTML = `<div class="tb-days"></div><p class="tb-mt"><span>${fMonth.format(dayAt(a))}</span></p>`
    months.append(m)
    a = b + 1
  }
  lane.append(months)
  const near = new IntersectionObserver((es) => {
    es.forEach((x) => x.isIntersecting && fill(x.target as HTMLElement))
    // First days are in: the bars rise once, from the trip outwards.
    if (root.classList.contains('is-ready')) return
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready', 'is-intro')))
    setTimeout(() => root.classList.remove('is-intro'), 1100)
  }, { root: scroll, rootMargin: '0px 60% 0px 60%' })
  lane.querySelectorAll('.tb-m').forEach((m) => near.observe(m))
  const repaintBars = () => {
    priceAll()
    cells.forEach((b, i) => paintBar(i, b))
  }

  /* ── The trip ─────────────────────────────────────── */
  const paint = () => {
    root.classList.toggle('is-oneway', e === null)
    lane.style.setProperty('--s', String(s))
    lane.style.setProperty('--len', String(e === null ? 1 : e - s + 1))
    cells.forEach((b, i) => paintIn(i, b))
    const p = fare(s, e)
    tag.textContent = `${nf.format(p)} ${o.currency}`
    const at = view === 'back' && e !== null ? e : s
    root.classList.toggle('is-deal', low[at])
    for (const [k, i] of [['out', s], ['back', e]] as const) {
      if (i === null) continue
      $(`[data-tb-wd="${k}"]`).textContent = fWd.format(dayAt(i))
      $(`[data-tb-date="${k}"]`).textContent = fDay.format(dayAt(i))
    }
    $('[data-tb-len]').textContent = e === null ? '' : o.days(e - s)
    endBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tbEnd === active)))
    for (const el of parts) {
      const back = el.dataset.tbPart === 'back'
      const i = back ? (e ?? s) : s
      el.setAttribute('aria-valuemin', String(back ? s + 1 : 0))
      el.setAttribute('aria-valuemax', String(back ? COUNT - 1 : el.dataset.tbPart === 'out' && e !== null ? e - 1 : COUNT - 1 - (e === null ? 0 : e - s)))
      el.setAttribute('aria-valuenow', String(i))
      el.setAttribute('aria-valuetext', `${fFull.format(dayAt(i))}${sep}${nf.format(p)} ${o.currency}`)
    }
  }
  /** Cheapest pick within a week either side of the end being changed. */
  const paintCheap = () => {
    const c = active === 'back' && e !== null ? e : s
    let best = c
    for (let i = Math.max(0, c - 7); i <= Math.min(COUNT - 1, c + 7); i++) {
      const p = prices[i]
      if (p !== null && p < (prices[best] ?? Infinity)) best = i
    }
    cheap.dataset.i = String(best)
    cheap.disabled = best === c
    $('[data-tb-cheap-day]').textContent = fShort.format(dayAt(best))
    $('[data-tb-cheap-price]').textContent = nf.format(prices[best] ?? 0)
  }
  const restView = (): View => (active === 'back' && e !== null ? 'back' : 'move')
  /** Bars and labels for the end now being changed, once nothing is held. */
  const settle = () => {
    view = restView()
    repaintBars()
    paint()
    paintCheap()
  }

  /* ── Where things are ─────────────────────────────── */
  /** Day under a point, with its fraction (3.5 = the middle of the fourth day). */
  const dayAtX = (x: number) => {
    const r = lane.getBoundingClientRect()
    return ((rtl ? r.right - x : x - r.left) / r.width) * COUNT
  }
  /** Bring the trip into view: centred when it fits, otherwise the end being changed. */
  const show = (smooth: boolean, force = false) => {
    const v = scroll.getBoundingClientRect()
    const w = win.getBoundingClientRect()
    const col = w.width / (e === null ? 1 : e - s + 1)
    const fits = w.width < v.width - 2 * EDGE
    const atRight = active === 'back' ? !rtl : rtl
    const a = fits ? w.left : atRight ? w.right - col : w.left
    const b = fits ? w.right : a + col
    if (!force && a >= v.left + EDGE && b <= v.right - EDGE) return
    scroll.scrollBy({ left: (a + b) / 2 - (v.left + v.right) / 2, behavior: smooth && !reduce.matches ? 'smooth' : 'auto' })
  }

  /* ── Changes ──────────────────────────────────────── */
  let sent = `${s}_${e}`
  const commit = () => {
    const now = `${s}_${e}`
    if (now === sent) return
    sent = now
    o.onChange(dayAt(s), e === null ? null : dayAt(e))
  }
  /** Put one part of the trip on day i, kept inside what is possible. */
  const place = (part: Part, i: number) => {
    const [s0, e0] = [s, e]
    if (part === 'back' && e !== null) e = clamp(i, s + 1, COUNT - 1)
    else if (part === 'out' && e !== null) s = clamp(i, 0, e - 1)
    else {
      const len = e === null ? 0 : e - s
      s = clamp(i, 0, COUNT - 1 - len)
      if (e !== null) e = s + len
    }
    return s !== s0 || e !== e0
  }
  const pick = (i: number) => {
    place(restView(), i)
    settle()
    // The window moves with a CSS transition, so wait for it before measuring.
    setTimeout(() => show(true), reduce.matches ? 0 : 280)
    commit()
  }
  const activate = (k: End) => {
    active = k
    settle()
    show(true)
  }

  lane.addEventListener('click', (ev) => {
    const b = (ev.target as Element).closest<HTMLButtonElement>('.tb-d')
    if (b && !b.disabled) pick(Number(b.dataset.i))
  })
  endBtns.forEach((b) => b.addEventListener('click', () => activate(b.dataset.tbEnd as End)))
  cheap.addEventListener('click', () => pick(Number(cheap.dataset.i)))
  root.querySelectorAll<HTMLButtonElement>('[data-tb-step]').forEach((b) =>
    b.addEventListener('click', () => scroll.scrollBy({ left: Number(b.dataset.tbStep) * (rtl ? -1 : 1) * scroll.clientWidth * 0.7, behavior: reduce.matches ? 'auto' : 'smooth' })),
  )

  /* ── Dragging ─────────────────────────────────────── */
  let drag: { part: Part; id: number; x: number; off: number; live: boolean; was: [number, number | null]; touch: boolean; raf: number } | null = null
  const follow = () => {
    if (!drag?.live) return
    if (!place(drag.part, Math.round(dayAtX(drag.x) - drag.off))) return
    paint()
    paintCheap()
    if (drag.touch && !reduce.matches) navigator.vibrate?.(4)
  }
  /** Near either edge the days slide by, faster the closer the finger is. */
  const edgeScroll = () => {
    if (!drag) return
    if (drag.live) {
      const v = scroll.getBoundingClientRect()
      const push = Math.max(0, drag.x - (v.right - EDGE)) - Math.max(0, v.left + EDGE - drag.x)
      if (push) {
        scroll.scrollLeft += clamp(push / 8, -5, 5)
        follow()
      }
    }
    drag.raf = requestAnimationFrame(edgeScroll)
  }
  win.addEventListener('pointerdown', (ev) => {
    const el = (ev.target as Element).closest<HTMLElement>('[data-tb-part]')
    if (!el || ev.button !== 0 || drag) return
    const part = el.dataset.tbPart as Part
    el.setPointerCapture(ev.pointerId)
    const anchor = part === 'back' ? (e ?? s) : s
    drag = { part, id: ev.pointerId, x: ev.clientX, off: dayAtX(ev.clientX) - anchor, live: false, was: [s, e], touch: ev.pointerType !== 'mouse', raf: 0 }
  })
  win.addEventListener('pointermove', (ev) => {
    if (!drag || ev.pointerId !== drag.id) return
    if (!drag.live) {
      if (Math.abs(ev.clientX - drag.x) < 5) return
      drag.live = true
      active = drag.part === 'back' ? 'back' : 'out'
      view = e === null ? 'move' : drag.part
      root.classList.add('is-drag')
      root.dataset.held = drag.part
      repaintBars()
      paintCheap()
      drag.raf = requestAnimationFrame(edgeScroll)
    }
    drag.x = ev.clientX
    follow()
  })
  const drop = (ev: PointerEvent, cancelled: boolean) => {
    if (!drag || ev.pointerId !== drag.id) return
    const d = drag
    drag = null
    cancelAnimationFrame(d.raf)
    root.classList.remove('is-drag')
    delete root.dataset.held
    if (cancelled) {
      // The page took the finger for scrolling: put the trip back.
      ;[s, e] = d.was
      if (d.live) settle()
    } else if (d.live) {
      settle()
      commit()
    } else if (d.part === 'move' && e !== null) pick(Math.floor(dayAtX(ev.clientX)))
    else activate(d.part === 'back' ? 'back' : 'out')
  }
  win.addEventListener('pointerup', (ev) => drop(ev, false))
  win.addEventListener('pointercancel', (ev) => drop(ev, true))

  /* ── Keyboard ─────────────────────────────────────── */
  let keyT = 0
  win.addEventListener('keydown', (ev) => {
    const part = (ev.target as HTMLElement).dataset.tbPart as Part | undefined
    if (!part) return
    const fwd = rtl ? -1 : 1
    const steps: Record<string, number> = { ArrowRight: fwd, ArrowLeft: -fwd, ArrowUp: 1, ArrowDown: -1, PageUp: 7, PageDown: -7, Home: -COUNT, End: COUNT }
    if (!(ev.key in steps)) return
    ev.preventDefault()
    active = part === 'back' ? 'back' : 'out'
    place(part, (part === 'back' ? (e ?? s) : s) + steps[ev.key])
    view = e === null ? 'move' : part
    repaintBars()
    paint()
    paintCheap()
    clearTimeout(keyT)
    keyT = window.setTimeout(() => {
      show(true)
      commit()
    }, 350)
  })
  win.addEventListener('focusout', (ev) => {
    if (!win.contains(ev.relatedTarget as Node | null) && view === 'out') settle()
  })

  /* ── First look ───────────────────────────────────── */
  priceAll()
  paint()
  paintCheap()
  show(false, true)
  let width = scroll.clientWidth
  new ResizeObserver(() => {
    if (scroll.clientWidth === width) return
    width = scroll.clientWidth
    if (!drag) show(false, true)
  }).observe(scroll)

  return {
    /** Dates changed somewhere else (the full calendar, a nearby date). */
    set(start: Date, end: Date | null) {
      const a = clamp(idx(start), 0, COUNT - 1)
      const b = end ? clamp(idx(end), a + 1, COUNT - 1) : null
      if (a === s && b === e) return
      ;[s, e] = [a, b]
      if (e === null) active = 'out'
      sent = `${s}_${e}`
      settle()
      setTimeout(() => show(true, true), reduce.matches ? 0 : 280)
    },
  }
}

