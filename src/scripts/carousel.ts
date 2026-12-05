/** Swipe rows (native scroll-snap) with a position indicator: [data-carousel] > [data-track] > items + [data-dots] buttons. No autoplay. */
for (const root of document.querySelectorAll<HTMLElement>('[data-carousel]')) {
  const track = root.querySelector<HTMLElement>('[data-track]')
  const dots = [...root.querySelectorAll<HTMLButtonElement>('[data-dots] button')]
  if (!track || !dots.length) continue
  const items = [...track.children] as HTMLElement[]
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const i = items.indexOf(e.target as HTMLElement)
        dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)))
      }
    },
    { root: track, threshold: 0.6 },
  )
  items.forEach((it) => io.observe(it))
  dots.forEach((d, i) => d.addEventListener('click', () => items[i]?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest', inline: 'start' })))
}

export {}
