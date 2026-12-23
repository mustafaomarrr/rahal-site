/**
 * Homepage banner row ([data-offers], HomeBanners.astro). The row itself is a native scroll-snap row
 * (rows.ts gives it arrows, drag-scroll.ts lets a mouse pull it); this adds:
 *  - the position indicator: which banner sits at the row's start, kept in step while scrolling, and a
 *    tap on a pill scrolls to that banner (works in RTL, where scrollLeft is negative in Chromium);
 *  - optional auto-play (data-autoplay = ms, from BANNER_SETTINGS): next banner every N ms, back to the
 *    first at the end; pauses on hover, touch, keyboard focus, off screen, a hidden tab, an open search panel
 *    or dialog, and reduced motion; the pause button ([data-offers-toggle]) stops it until pressed again;
 *  - ?banner-buttons in the address shows every banner's button while it is still switched off (preview).
 */
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

if (new URLSearchParams(location.search).has('banner-buttons')) {
  for (const b of document.querySelectorAll<HTMLElement>('[data-demo-button]')) {
    b.hidden = false
    b.removeAttribute('tabindex')
  }
}

for (const root of document.querySelectorAll<HTMLElement>('[data-offers]')) {
  const track = root.querySelector<HTMLElement>('[data-track]')
  if (!track) continue
  const slides = [...track.querySelectorAll<HTMLElement>('[data-slide]')]
  const dots = [...root.querySelectorAll<HTMLButtonElement>('[data-dots] button')]
  if (slides.length < 2) continue

  const rtl = () => getComputedStyle(track).direction === 'rtl'
  const step = () => {
    const a = slides[0].getBoundingClientRect()
    const b = slides[1].getBoundingClientRect()
    return Math.abs(b.left - a.left) || a.width
  }
  const maxScroll = () => track.scrollWidth - track.clientWidth
  const current = () => {
    const pos = Math.abs(track.scrollLeft)
    // At the end of the row the last banner counts as current, even if it can't reach the start edge.
    if (pos >= maxScroll() - 2) return slides.length - 1
    return Math.min(slides.length - 1, Math.round(pos / step()))
  }

  let index = -1
  const mark = () => {
    const i = current()
    if (i === index) return
    index = i
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)))
  }

  const go = (i: number) => {
    const left = Math.min(maxScroll(), i * step()) * (rtl() ? -1 : 1)
    track.scrollTo({ left, behavior: reduced.matches ? 'auto' : 'smooth' })
  }

  let ticking = false
  track.addEventListener(
    'scroll',
    () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        mark()
      })
    },
    { passive: true },
  )
  addEventListener('resize', mark, { passive: true })
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)))
  mark()

  // ── Optional auto-play ──
  const ms = Number(root.dataset.autoplay)
  if (!ms || reduced.matches) continue
  let hover = false
  let focus = false
  let touched = false
  let onScreen = false
  let timer = 0
  let userPaused = false
  const toggle = root.querySelector<HTMLButtonElement>('[data-offers-toggle]')
  /** An open search panel, sheet or dialog sits over the page, so the banners hold still behind it. */
  const overlayOpen = () => document.documentElement.matches('.finder-open, .finder-lock') || !!document.querySelector('dialog[open]')
  const running = () => !userPaused && !hover && !focus && !touched && onScreen && !document.hidden
  const schedule = () => {
    clearTimeout(timer)
    if (!running()) return
    timer = window.setTimeout(() => {
      // Behind an open panel or dialog: hold this banner and look again next round.
      if (overlayOpen()) return schedule()
      const atEnd = Math.abs(track.scrollLeft) >= maxScroll() - 2
      go(atEnd ? 0 : current() + 1)
      schedule()
    }, ms)
  }
  root.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') {
      hover = true
      schedule()
    }
  })
  root.addEventListener('pointerleave', () => {
    hover = false
    schedule()
  })
  root.addEventListener('focusin', () => {
    focus = true
    schedule()
  })
  root.addEventListener('focusout', () => {
    focus = false
    schedule()
  })
  // Someone who swipes the row has taken over: stop for good on this visit.
  track.addEventListener(
    'touchstart',
    () => {
      touched = true
      schedule()
    },
    { passive: true },
  )
  document.addEventListener('visibilitychange', schedule)
  toggle?.addEventListener('click', () => {
    userPaused = !userPaused
    toggle.setAttribute('aria-pressed', String(userPaused))
    toggle.setAttribute('aria-label', (userPaused ? toggle.dataset.play : toggle.dataset.pause) ?? '')
    schedule()
  })
  new IntersectionObserver(
    ([e]) => {
      onScreen = e.isIntersecting
      schedule()
    },
    { threshold: 0.5 },
  ).observe(track)
}

export {}
