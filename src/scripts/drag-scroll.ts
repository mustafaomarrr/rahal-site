/**
 * Grab-and-drag for every sideways row on the site (places, hotels, eSIM plans, guide cards, chips,
 * date strips…), so a mouse can pull them like a finger. Touch keeps the phone's own swipe.
 *
 * Any element that scrolls sideways qualifies, found when the mouse presses on it (so rows inside tabs
 * and sheets work too). Opt out with data-no-drag. The banner stage has its own drag.
 * - The row follows the pointer 1:1 with snapping off, then glides on with the hand's speed and lands
 *   on the nearest card (when the row snaps), in RTL and LTR.
 * - A drag never opens the card under the pointer; a plain click still does.
 */
const SKIP = 'input, textarea, select, [contenteditable], [data-no-drag], .stage-btn'

const sideways = (el: HTMLElement) => {
  const cs = getComputedStyle(el)
  return (cs.overflowX === 'auto' || cs.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 2 && !el.querySelector('table')
}
const scroller = (from: Element | null): HTMLElement | null => {
  for (let el = from as HTMLElement | null; el && el !== document.body; el = el.parentElement) {
    if (el.hasAttribute('data-no-drag') || el.hasAttribute('data-promo-stage')) return null
    if (sideways(el)) return el
  }
  return null
}

// Show a grab hand over rows a mouse can pull. All layout reads happen first, then all class writes, and a
// resize runs it at most once per frame (it used to read and write layout row by row on every resize event).
const mark = () => {
  const rows = [...document.querySelectorAll<HTMLElement>('.row-track, [data-days], .days, .chips, [data-drag]')]
  const can = rows.map((el) => sideways(el) && !el.hasAttribute('data-promo-stage'))
  rows.forEach((el, i) => el.classList.toggle('can-drag', can[i]))
}
let queued = 0
const markSoon = () => {
  if (queued) return
  queued = requestAnimationFrame(() => {
    queued = 0
    mark()
  })
}
if (matchMedia('(hover: hover)').matches) {
  markSoon()
  addEventListener('resize', markSoon, { passive: true })
  addEventListener('load', markSoon)
}

let s: { el: HTMLElement; id: number; x: number; left: number; live: boolean; lastX: number; lastT: number; v: number } | null = null
let swallow = false
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

document.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  const t = e.target as HTMLElement
  if (t.closest(SKIP)) return
  const el = scroller(t)
  if (!el) return
  s = { el, id: e.pointerId, x: e.clientX, left: el.scrollLeft, live: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 }
})

document.addEventListener('pointermove', (e) => {
  if (!s || e.pointerId !== s.id) return
  const dx = e.clientX - s.x
  if (!s.live) {
    if (Math.abs(dx) < 6) return
    s.live = true
    s.el.classList.add('is-grabbing')
    s.el.setPointerCapture(e.pointerId)
    getSelection()?.removeAllRanges()
  }
  const dt = Math.max(1, e.timeStamp - s.lastT)
  s.v = 0.6 * s.v + 0.4 * ((e.clientX - s.lastX) / dt)
  s.lastX = e.clientX
  s.lastT = e.timeStamp
  s.el.scrollLeft = s.left - dx
})

/** Scroll offset that lines child c up with the row's start edge (scroll-padding included). */
const alignDelta = (el: HTMLElement, c: HTMLElement, rtl: boolean) => {
  const r = el.getBoundingClientRect()
  const b = c.getBoundingClientRect()
  const pad = parseFloat(getComputedStyle(el).scrollPaddingInlineStart) || 0
  return rtl ? b.right - (r.right - pad) : b.left - (r.left + pad)
}

const finish = (e: PointerEvent) => {
  if (!s || e.pointerId !== s.id) return
  const g = s
  s = null
  if (!g.live) return
  swallow = true
  setTimeout(() => (swallow = false), 0)
  if (g.el.hasPointerCapture(e.pointerId)) g.el.releasePointerCapture(e.pointerId)
  const el = g.el
  const rtl = getComputedStyle(el).direction === 'rtl'
  const max = el.scrollWidth - el.clientWidth
  // Where the hand's speed would carry the row (scrollLeft runs negative in RTL).
  const throwPx = reduced.matches ? 0 : -g.v * 260
  const clamp = (v: number) => (rtl ? Math.max(-max, Math.min(0, v)) : Math.max(0, Math.min(max, v)))
  let dest = clamp(el.scrollLeft + throwPx)
  const snaps = getComputedStyle(el).scrollSnapType !== 'none'
  if (snaps) {
    // Land on the card whose start is nearest to where the throw would stop.
    const shift = dest - el.scrollLeft
    let best = dest
    let bestDist = Infinity
    for (const c of el.children as HTMLCollectionOf<HTMLElement>) {
      if (getComputedStyle(c).position === 'absolute') continue
      const at = clamp(el.scrollLeft + alignDelta(el, c, rtl))
      const dist = Math.abs(at - (el.scrollLeft + shift))
      if (dist < bestDist) {
        bestDist = dist
        best = at
      }
    }
    dest = best
  }
  el.scrollTo({ left: dest, behavior: reduced.matches ? 'auto' : 'smooth' })
  // Snapping comes back once the glide has settled.
  let done = false
  const release = () => {
    if (done) return
    done = true
    el.classList.remove('is-grabbing')
  }
  el.addEventListener('scrollend', release, { once: true })
  setTimeout(release, 700)
}
document.addEventListener('pointerup', finish)
document.addEventListener('pointercancel', finish)

// A drag is not a click: swallow the click that ends a pull.
document.addEventListener(
  'click',
  (e) => {
    if (!swallow) return
    e.preventDefault()
    e.stopPropagation()
  },
  true,
)
document.addEventListener('dragstart', (e) => {
  if (scroller(e.target as Element)) e.preventDefault()
})

export {}
