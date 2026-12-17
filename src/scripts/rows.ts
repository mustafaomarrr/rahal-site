/**
 * Card rows with prev/next buttons (Airbnb pattern): [data-row] > [data-track] + [data-prev] / [data-next].
 * Native scroll-snap does the swiping; buttons page by one view. Works in RTL (scrollLeft is negative there),
 * and the buttons dim at the ends. Reduced motion jumps instead of gliding.
 */
for (const root of document.querySelectorAll<HTMLElement>('[data-row]')) {
  const track = root.querySelector<HTMLElement>('[data-track]')
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]')
  const next = root.querySelector<HTMLButtonElement>('[data-next]')
  if (!track) continue
  const rtl = () => getComputedStyle(track).direction === 'rtl'
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth')
  const page = (dir: 1 | -1) => {
    const step = track.clientWidth * 0.9 * dir * (rtl() ? -1 : 1)
    track.scrollBy({ left: step, behavior: smooth() })
  }
  const update = () => {
    const max = track.scrollWidth - track.clientWidth
    const pos = Math.abs(track.scrollLeft)
    if (prev) prev.disabled = pos <= 2
    if (next) next.disabled = pos >= max - 2
  }
  prev?.addEventListener('click', () => page(-1))
  next?.addEventListener('click', () => page(1))
  track.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update, { passive: true })
  update()
}

export {}
