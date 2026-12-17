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
