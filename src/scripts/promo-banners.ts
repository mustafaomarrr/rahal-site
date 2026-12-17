/**
 * PromoBanners behaviour. Markup: src/components/banners/PromoBanners.astro.
 * Native scroll-snap does the swiping; this adds the position indicator, arrows, keyboard,
 * removal of expired banners and the optional auto-advance.
 * RTL: position is tracked with IntersectionObserver (scrollLeft is negative in Chromium RTL)
 * and scrolling uses relative scrollBy deltas, so the same code works in ar, ku and en.
 */
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function initPromo(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('[data-promo-track]')
  if (!track) return
  const now = Date.now()
  let dotBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-promo-dots] button')]

  // Drop banners whose window has closed since the build (static site, rebuilt weekly).
  ;[...track.querySelectorAll<HTMLElement>('[data-promo-slide]')].forEach((s, i) => {
    const ends = s.dataset.ends ? Date.parse(s.dataset.ends) : NaN
    const starts = s.dataset.starts ? Date.parse(s.dataset.starts) : NaN
    if ((!Number.isNaN(ends) && ends <= now) || (!Number.isNaN(starts) && starts > now)) {
      s.remove()
      dotBtns[i]?.remove()
    }
  })
  const slides = [...track.querySelectorAll<HTMLElement>('[data-promo-slide]')]
  dotBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-promo-dots] button')]
  if (!slides.length) {
    root.remove()
    return
  }
  const bar = root.querySelector<HTMLElement>('[data-promo-bar]')
  if (slides.length < 2) bar?.remove()
  const total = slides.length
  slides.forEach((s, i) => s.setAttribute('aria-label', (s.getAttribute('aria-label') || '').replace(/\d+(\D+)\d+$/, `${i + 1}$1${total}`)))

  const prev = root.querySelector<HTMLButtonElement>('[data-promo-prev]')
  const next = root.querySelector<HTMLButtonElement>('[data-promo-next]')
  const toggle = root.querySelector<HTMLButtonElement>('[data-promo-toggle]')
  const rtl = getComputedStyle(root).direction === 'rtl'
  let active = 0

  const setActive = (i: number) => {
    if (i < 0) return
    active = i
    slides.forEach((s, k) => s.classList.toggle('is-active', k === i))
    dotBtns.forEach((d, k) => d.setAttribute('aria-current', String(k === i)))
    if (prev) prev.disabled = i === 0 && !autoplay
    if (next) next.disabled = i === total - 1 && !autoplay
  }

  const go = (i: number) => {
    const target = slides[(i + total) % total]
    const padStart = parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0
    const tr = track.getBoundingClientRect()
    const sr = target.getBoundingClientRect()
    const delta = rtl ? sr.right - (tr.right - padStart) : sr.left - (tr.left + padStart)
    track.scrollBy({ left: delta, behavior: reduced() ? 'auto' : 'smooth' })
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(slides.indexOf(e.target as HTMLElement))
    },
    { root: track, threshold: 0.6 },
  )
  slides.forEach((s) => io.observe(s))

  dotBtns.forEach((d, i) => d.addEventListener('click', () => { stop(); go(i) }))
  prev?.addEventListener('click', () => { stop(); go(active - 1) })
  next?.addEventListener('click', () => { stop(); go(active + 1) })
  track.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    stop()
    const forward = (e.key === 'ArrowLeft') === rtl
    go(active + (forward ? 1 : -1))
  })

  // ── Optional auto-advance (off unless data-autoplay is set) ──
  const autoplay = Number(root.dataset.autoplay) > 0 && !reduced() && total > 1
  let stopped = !autoplay
  function stop() {
    if (stopped) return
    stopped = true
    root.classList.add('is-stopped')
    if (toggle) toggle.hidden = true
  }
  if (!autoplay) {
    root.classList.add('is-stopped')
    if (toggle) toggle.hidden = true
  } else {
    const holds = new Set<string>()
    const hold = (why: string, on: boolean) => {
      if (on) holds.add(why)
      else holds.delete(why)
      root.classList.toggle('is-paused', holds.size > 0)
    }
    // The active dot's fill is a CSS animation; when it finishes, move on.
    root.addEventListener('animationend', (e) => {
      if (stopped || !(e.target as Element).classList.contains('promo-dot-fill')) return
      go(active + 1)
    })
    // A swipe is a clear "I'm in control": stop for good.
    track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') stop() }, { passive: true })
    track.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop() }, { passive: true })
    root.addEventListener('pointerenter', () => hold('hover', true))
    root.addEventListener('pointerleave', () => hold('hover', false))
    root.addEventListener('focusin', () => hold('focus', true))
    root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget as Node)) hold('focus', false) })
    document.addEventListener('visibilitychange', () => hold('hidden', document.hidden))
    new IntersectionObserver(([e]) => hold('offscreen', !e.isIntersecting), { threshold: 0.3 }).observe(root)
    toggle?.addEventListener('click', () => {
      const paused = toggle.getAttribute('aria-pressed') !== 'true'
      toggle.setAttribute('aria-pressed', String(paused))
      toggle.setAttribute('aria-label', (paused ? toggle.dataset.labelPlay : toggle.dataset.labelPause) || '')
      toggle.querySelector<SVGElement>('[data-icon-pause]')?.style.setProperty('display', paused ? 'none' : '')
      toggle.querySelector<SVGElement>('[data-icon-play]')?.style.setProperty('display', paused ? '' : 'none')
      hold('button', paused)
    })
  }
  setActive(0)
}

document.querySelectorAll<HTMLElement>('[data-promo]').forEach(initPromo)

export {}
