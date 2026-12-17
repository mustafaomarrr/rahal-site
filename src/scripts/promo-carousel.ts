/**
 * Banner row modelled on Klook's "Offers for you": native scroll-snap row (swipe on phones, one banner
 * per view with the next one peeking), round prev/next buttons, a pill indicator, and gentle auto-advance.
 *
 * [data-promo] > [data-promo-track] > [data-slide]…, [data-promo-prev], [data-promo-next],
 * [data-promo-dots] > button > .dot > [data-fill], [data-promo-toggle].
 * - The banner in view is marked .is-active; the others dim slightly (CSS), so moving feels smooth.
 * - Auto-advance every DURATION ms, only while the row is on screen, and paused on hover, focus, touch,
 *   a hidden tab or the pause button. Off with reduced motion (buttons still work, without gliding).
 * - Geometry is measured with getBoundingClientRect, so it is right in RTL and LTR.
 */
const DURATION = 6000

for (const root of document.querySelectorAll<HTMLElement>('[data-promo]')) {
  const track = root.querySelector<HTMLElement>('[data-promo-track]')
  if (!track) continue
  const slides = [...track.querySelectorAll<HTMLElement>('[data-slide]')]
  const dots = [...root.querySelectorAll<HTMLButtonElement>('[data-promo-dots] button')]
  const prevBtn = root.querySelector<HTMLButtonElement>('[data-promo-prev]')
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-promo-next]')
  const toggle = root.querySelector<HTMLButtonElement>('[data-promo-toggle]')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const n = slides.length
  if (n < 2) continue

  let index = 0
  let userPaused = reduced.matches
  let hover = false
  let focus = false
  let touched = false
  let onScreen = false

  const rtl = () => getComputedStyle(track).direction === 'rtl'

  /** Scroll so slide i starts at the track's start padding edge. */
  const go = (i: number) => {
    index = (i + n) % n
    const t = track.getBoundingClientRect()
    const s = slides[index].getBoundingClientRect()
    const pad = parseFloat(getComputedStyle(track).paddingInlineStart) || 0
    const delta = rtl() ? t.right - pad - s.right : s.left - (t.left + pad)
    track.scrollBy({ left: rtl() ? -delta : delta, behavior: reduced.matches ? 'auto' : 'smooth' })
    mark(index)
  }

  const mark = (i: number) => {
    index = i
    slides.forEach((el, k) => {
      el.classList.toggle('is-active', k === i)
    })
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)))
    restart()
  }

  // Which banner is in view (after a swipe or a scroll).
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) mark(slides.indexOf(e.target as HTMLElement))
    },
    { root: track, threshold: 0.6 },
  )
  slides.forEach((s) => io.observe(s))

  // Only run while the row is on screen.
  new IntersectionObserver(
    ([e]) => {
      onScreen = e.isIntersecting
      sync()
    },
    { threshold: 0.4 },
  ).observe(root)

  const running = () => !userPaused && !hover && !focus && !touched && onScreen && !document.hidden
  const restart = () => {
    root.style.setProperty('--promo-ms', `${DURATION}ms`)
    root.classList.remove('is-running')
    void root.offsetWidth // restart the fill animation
    root.classList.add('is-running')
    sync()
  }
  const sync = () => {
    root.classList.toggle('is-paused', !running())
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(userPaused))
      toggle.setAttribute('aria-label', (userPaused ? toggle.dataset.play : toggle.dataset.pause) || '')
    }
  }
  root.addEventListener('animationend', (e) => {
    if ((e.target as HTMLElement).matches('[data-fill]') && running()) go(index + 1)
  })

  prevBtn?.addEventListener('click', () => go(index - 1))
  nextBtn?.addEventListener('click', () => go(index + 1))
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)))
  toggle?.addEventListener('click', () => {
    userPaused = !userPaused
    sync()
  })
  root.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return
    hover = true
    sync()
  })
  root.addEventListener('pointerleave', () => {
    hover = false
    sync()
  })
  // Mouse drag (laptops): grab a banner and pull it, like a finger swipe. Touch keeps the native swipe.
  // While dragging, snapping is off so the row follows the pointer 1:1; on release it settles on the
  // nearest banner, or the next one in the pull direction if the pull was a clear flick.
  let drag: { x: number; scroll: number; from: number; moved: boolean; lastX: number; lastT: number; v: number } | null = null
  let swallowClick = false
  for (const el of track.querySelectorAll<HTMLElement>('a, img')) {
    el.draggable = false
    el.addEventListener('dragstart', (e) => e.preventDefault())
  }
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    drag = { x: e.clientX, scroll: track.scrollLeft, from: index, moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 }
  })
  track.addEventListener('pointermove', (e) => {
    if (!drag) return
    const dx = e.clientX - drag.x
    if (!drag.moved) {
      if (Math.abs(dx) < 6) return
      drag.moved = true
      track.setPointerCapture(e.pointerId)
      track.classList.add('is-dragging')
      hover = true
      sync()
    }
    const dt = Math.max(1, e.timeStamp - drag.lastT)
    drag.v = (e.clientX - drag.lastX) / dt
    drag.lastX = e.clientX
    drag.lastT = e.timeStamp
    track.scrollLeft = drag.scroll - dx
  })
  const endDrag = (e: PointerEvent) => {
    if (!drag) return
    const d = drag
    drag = null
    if (!d.moved) return
    swallowClick = true
    setTimeout(() => (swallowClick = false), 0)
    track.classList.remove('is-dragging')
    if (track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId)
    // Nearest banner to the track's start edge.
    const t = track.getBoundingClientRect()
    const pad = parseFloat(getComputedStyle(track).paddingInlineStart) || 0
    const edge = rtl() ? t.right - pad : t.left + pad
    let near = 0
    let best = Infinity
    slides.forEach((s, k) => {
      const r = s.getBoundingClientRect()
      const dist = Math.abs((rtl() ? r.right : r.left) - edge)
      if (dist < best) { best = dist; near = k }
    })
    const dx = e.clientX - d.x
    const forward = rtl() ? dx > 0 : dx < 0
    const flick = Math.abs(d.v) > 0.35 || Math.abs(dx) > 60
    let target = near
    if (near === d.from && flick) target = Math.min(n - 1, Math.max(0, d.from + (forward ? 1 : -1)))
    go(target)
    hover = root.matches(':hover')
    sync()
  }
  track.addEventListener('pointerup', endDrag)
  track.addEventListener('pointercancel', endDrag)
  // A drag is not a click: don't open the banner's link at the end of a pull.
  track.addEventListener('click', (e) => {
    if (!swallowClick) return
    e.preventDefault()
    e.stopPropagation()
  }, true)

  // A finger on the row means the person is driving: stop auto-advance for this visit.
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return
    touched = true
    sync()
  })
  root.addEventListener('focusin', () => {
    focus = true
    sync()
  })
  root.addEventListener('focusout', (e) => {
    if (root.contains(e.relatedTarget as Node)) return
    focus = false
    sync()
  })
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', () => {
    userPaused = reduced.matches || userPaused
    sync()
  })

  root.classList.add('is-ready')
  mark(0)
}

export {}
