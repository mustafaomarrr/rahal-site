/**
 * Filter demo on /services/hotels: [data-filter-demo] chips re-sort coded hotel cards (no names, no
 * prices: bars only) by rating / price / location / stay type, with a FLIP move (transform only).
 * Reduced motion → instant reorder.
 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

for (const root of document.querySelectorAll<HTMLElement>('[data-filter-demo]')) {
  const list = root.querySelector<HTMLElement>('[data-filter-list]')
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-sort]')]
  if (!list) continue
  const sorters: Record<string, (a: HTMLElement, b: HTMLElement) => number> = {
    rating: (a, b) => Number(b.dataset.rating) - Number(a.dataset.rating),
    price: (a, b) => Number(a.dataset.price) - Number(b.dataset.price),
    location: (a, b) => Number(a.dataset.dist) - Number(b.dataset.dist),
    type: (a, b) => Number(a.dataset.type) - Number(b.dataset.type),
  }
  const sortBy = (key: string) => {
    const items = [...list.children] as HTMLElement[]
    const first = new Map(items.map((el) => [el, el.getBoundingClientRect().top]))
    items.sort(sorters[key]).forEach((el) => list.append(el))
    items.forEach((el, i) => el.classList.toggle('is-top', i === 0))
    if (reduce) return
    for (const el of items) {
      const dy = (first.get(el) ?? 0) - el.getBoundingClientRect().top
      if (dy) el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })
    }
  }
  chips.forEach((c) =>
    c.addEventListener('click', () => {
      chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)))
      sortBy(c.dataset.sort!)
    }),
  )
}

export {}
