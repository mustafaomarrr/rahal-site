/**
 * Banner stage: the active banner sits in the middle, its neighbours peek at both sides (a little smaller
 * and dimmed), and the row loops with no end. Every banner is placed from one number, `pos`, so a drag,
 * a swipe, the arrows, the arrow keys, the segments and auto-advance all move the same thing.
 *
 * [data-promo] > [data-promo-stage] > [data-slide]… + [data-promo-prev] / [data-promo-next],
 * [data-promo-dots] > button > .seg > [data-fill], [data-promo-toggle], [data-promo-now].
 * - Drag with a mouse or swipe with a finger: the banners follow 1:1, then settle on a spring; a quick
 *   flick moves one banner. Vertical page scroll on phones is left alone (touch-action: pan-y).
 * - A tap on a peeking neighbour brings it to the middle instead of opening its link.
 * - Auto-advance every DURATION ms while on screen; pauses on hover, focus, touch, a hidden tab or the
 *   pause button, and while any overlay is open (a search panel, a sheet or a dialog). Reduced motion: no auto-advance and no gliding.
 */
const DURATION = 6000

for (const root of document.querySelectorAll<HTMLElement>('[data-promo]')) {
  const stage = root.querySelector<HTMLElement>('[data-promo-stage]')
  if (!stage) continue
  const slides = [...stage.querySelectorAll<HTMLElement>('[data-slide]')]
  const links = slides.map((s) => s.querySelector<HTMLAnchorElement>('a'))
  const segs = [...root.querySelectorAll<HTMLButtonElement>('[data-promo-dots] button')]
  const prevBtn = root.querySelector<HTMLButtonElement>('[data-promo-prev]')
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-promo-next]')
  const toggle = root.querySelector<HTMLButtonElement>('[data-promo-toggle]')
  const now = root.querySelector<HTMLElement>('[data-promo-now]')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const n = slides.length
  if (n < 2) continue

  const rtl = () => getComputedStyle(stage).direction === 'rtl'
  const gap = () => (innerWidth >= 1024 ? 20 : 12)
  const pitch = () => slides[0].offsetWidth + gap()
  const mod = (a: number, m: number) => ((a % m) + m) % m

  let pos = 0 // continuous; slide k is centred when pos ≡ k (mod n)
  let target = 0
  let vel = 0
  let raf = 0
  let index = -1

  /** Distance of slide k from the centre, wrapped into [-n/2, n/2). */
  const dist = (k: number) => mod(k - pos + n / 2, n) - n / 2

  const render = () => {
    const s = rtl() ? -1 : 1
    const w = pitch()
    slides.forEach((el, k) => {
      const d = dist(k)
      const a = Math.abs(d)
      const scale = 1 - 0.1 * Math.min(a, 1)
      const x = d * w * s
      const opacity = Math.max(0, Math.min(1, 1 - 0.45 * Math.min(a, 1) - Math.max(0, a - 1) * 1.6))
      // A neighbour shrinks towards the middle banner, so the gap between them stays even.
      el.style.transformOrigin = a < 0.001 ? 'center' : x > 0 ? 'left center' : 'right center'
      el.style.transform = `translate3d(${x.toFixed(2)}px,0,0) scale(${scale.toFixed(4)})`
      el.style.opacity = opacity.toFixed(3)
      el.style.zIndex = String(10 - Math.round(a * 2))
      el.style.visibility = opacity < 0.02 ? 'hidden' : 'visible'
    })
  }

  const mark = (i: number) => {
    if (i === index) return
    index = i
    slides.forEach((el, k) => {
      const on = k === i
      el.classList.toggle('is-active', on)
      el.setAttribute('aria-hidden', String(!on))
      links[k]?.setAttribute('tabindex', on ? '0' : '-1')
    })
    segs.forEach((b, k) => {
      b.setAttribute('aria-current', String(k === i))
      b.classList.toggle('is-past', k < i)
    })
    if (now) now.textContent = String(i + 1).padStart(2, '0')
    restart()
  }

  // A soft spring towards the target; it rests exactly on it.
  const tick = () => {
    vel = (vel + (target - pos) * 0.085) * 0.74
    pos += vel
    if (Math.abs(target - pos) < 0.0006 && Math.abs(vel) < 0.0006) {
      pos = target
      vel = 0
      raf = 0
      render()
      return
    }
    render()
    raf = requestAnimationFrame(tick)
  }
  const animate = () => {
    mark(mod(Math.round(target), n))
    if (reduced.matches) {
      pos = target
      vel = 0
      render()
      return
    }
    if (!raf) raf = requestAnimationFrame(tick)
  }

  /** Go to banner i the short way round the loop. */
  const go = (i: number) => {
    const cur = Math.round(target)
    let delta = mod(i - cur, n)
    if (delta > n / 2) delta -= n
    target = cur + delta
    animate()
  }
  const by = (dir: number) => {
    target = Math.round(target) + dir
    animate()
  }

  // Auto-advance, only while the stage is on screen and nobody is using it.
  let userPaused = reduced.matches
  let hover = false
  let focus = false
  let touched = false
  let onScreen = false
  let dragging = false
  /** An open search panel, sheet or dialog sits over the page, so the banners hold still behind it. */
  const overlayOpen = () =>
    document.documentElement.matches('.finder-open, .finder-lock') || !!document.querySelector('dialog[open]')
  const running = () => !userPaused && !hover && !focus && !touched && !dragging && onScreen && !document.hidden && !overlayOpen()
  function sync() {
    root.classList.toggle('is-paused', !running())
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(userPaused))
      toggle.setAttribute('aria-label', (userPaused ? toggle.dataset.play : toggle.dataset.pause) || '')
    }
  }
  function restart() {
    root.style.setProperty('--promo-ms', `${DURATION}ms`)
    root.classList.remove('is-running')
    void root.offsetWidth // restart the fill animation
    root.classList.add('is-running')
    sync()
  }
  root.addEventListener('animationend', (e) => {
    if ((e.target as HTMLElement).matches('[data-fill]') && running()) by(1)
  })
  new IntersectionObserver(
    ([e]) => {
      onScreen = e.isIntersecting
      sync()
    },
    { threshold: 0.4 },
  ).observe(stage)

  prevBtn?.addEventListener('click', () => by(-1))
  nextBtn?.addEventListener('click', () => by(1))
  segs.forEach((b, k) => b.addEventListener('click', () => go(k)))
  toggle?.addEventListener('click', () => {
    userPaused = !userPaused
    sync()
  })
  stage.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    by((e.key === 'ArrowRight') !== rtl() ? 1 : -1)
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
  // Overlays open and close by a class on <html> or the open attribute of a dialog.
  const overlays = new MutationObserver(sync)
  overlays.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  overlays.observe(document.body, { attributes: true, attributeFilter: ['open'], subtree: true })
  reduced.addEventListener('change', () => {
    userPaused = reduced.matches || userPaused
    sync()
  })

  // Drag and swipe: mouse, pen and touch share one path.
  for (const el of stage.querySelectorAll<HTMLElement>('a, img')) el.addEventListener('dragstart', (e) => e.preventDefault())
  let d: { id: number; x: number; y: number; from: number; live: boolean; lastX: number; lastT: number; v: number } | null = null
  let swallow = false
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest('.stage-btn')) return
    if (e.pointerType !== 'mouse') {
      touched = true
      sync()
    }
    d = { id: e.pointerId, x: e.clientX, y: e.clientY, from: Math.round(target), live: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 }
  })
  stage.addEventListener('pointermove', (e) => {
    if (!d || e.pointerId !== d.id) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (!d.live) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
      if (Math.abs(dy) > Math.abs(dx)) {
        d = null // a vertical scroll: the page keeps it
        return
      }
      d.live = true
      dragging = true
      stage.setPointerCapture(e.pointerId)
      stage.classList.add('is-dragging')
      cancelAnimationFrame(raf)
      raf = 0
      vel = 0
      d.from = pos
      sync()
    }
    const dt = Math.max(1, e.timeStamp - d.lastT)
    d.v = 0.6 * d.v + 0.4 * ((e.clientX - d.lastX) / dt)
    d.lastX = e.clientX
    d.lastT = e.timeStamp
    const s = rtl() ? -1 : 1
    // The pull follows the finger for one banner, then eases off.
    let p = (dx * s) / pitch()
    if (Math.abs(p) > 1) p = Math.sign(p) * (1 + (Math.abs(p) - 1) * 0.35)
    pos = d.from - p
    target = pos
    render()
    mark(mod(Math.round(pos), n))
  })
  const end = (e: PointerEvent) => {
    if (!d || e.pointerId !== d.id) return
    const g = d
    d = null
    if (!g.live) return
    dragging = false
    swallow = true
    setTimeout(() => (swallow = false), 0)
    stage.classList.remove('is-dragging')
    if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId)
    const s = rtl() ? -1 : 1
    const fwdSpeed = -g.v * s // px/ms; positive moves to the next banner
    const base = Math.round(g.from)
    let dest = Math.round(pos)
    if (dest === base && Math.abs(fwdSpeed) > 0.25) dest = base + Math.sign(fwdSpeed)
    dest = Math.max(base - 1, Math.min(base + 1, dest))
    target = dest
    vel = (fwdSpeed * 16) / pitch() // carry the hand's speed into the spring
    animate()
    sync()
  }
  stage.addEventListener('pointerup', end)
  stage.addEventListener('pointercancel', end)

  // A drag is not a click; a tap on a peeking banner brings it to the middle.
  stage.addEventListener(
    'click',
    (e) => {
      if (swallow) {
        e.preventDefault()
        e.stopPropagation()
        return
      }
      const slide = (e.target as HTMLElement).closest<HTMLElement>('[data-slide]')
      if (slide && !slide.classList.contains('is-active')) {
        e.preventDefault()
        e.stopPropagation()
        go(slides.indexOf(slide))
      }
    },
    true,
  )

  addEventListener('resize', render, { passive: true })
  root.classList.add('is-ready')
  render()
  mark(0)
}

export {}
