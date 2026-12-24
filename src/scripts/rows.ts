/**
 * Card rows with prev/next buttons (Airbnb pattern): [data-row] > [data-track] + [data-prev] / [data-next].
 * Native scroll-snap does the swiping; buttons page by the whole cards that fit in one view. Works in RTL (scrollLeft is negative there),
 * and the buttons dim at the ends. Phones have no buttons: a short line under the row shows how far along it is, as the dots
 * do in Singapore Airlines and ShopBack (rows with dots of their own, like the banners, keep those). Reduced motion jumps instead of gliding.
 */
for (const root of document.querySelectorAll<HTMLElement>('[data-row]')) {
  const track = root.querySelector<HTMLElement>('[data-track]')
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]')
  const next = root.querySelector<HTMLButtonElement>('[data-next]')
  if (!track) continue
  const rtl = () => getComputedStyle(track).direction === 'rtl'
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth')
  // One press moves by as many whole cards as fit in the view, so a row that shows one big banner at a time
  // moves exactly one banner, and a row of small cards moves a full view of them.
  const page = (dir: 1 | -1) => {
    const first = track.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    const item = first ? first.getBoundingClientRect().width + gap : 0
    const view = track.clientWidth * 0.9
    const step = item > 0 ? Math.max(1, Math.floor(view / item)) * item : view
    track.scrollBy({ left: step * dir * (rtl() ? -1 : 1), behavior: smooth() })
  }
  const bar = root.querySelector('[data-dots]') ? null : document.createElement('div')
  if (bar) {
    bar.className = 'row-bar'
    bar.setAttribute('aria-hidden', 'true')
    bar.append(document.createElement('i'))
    track.after(bar)
  }
  const update = () => {
    const max = track.scrollWidth - track.clientWidth
    const pos = Math.abs(track.scrollLeft)
    if (bar) {
      bar.hidden = max <= 8
      bar.style.setProperty('--w', String(track.clientWidth / track.scrollWidth))
      bar.style.setProperty('--at', String(max > 0 ? Math.min(1, pos / max) : 0))
    }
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
