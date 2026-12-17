/**
 * Chip filter for editorial lists: [data-filter] holds chips (button[data-value], aria-pressed) and
 * items ([data-cat], space-separated values). "all" shows everything. Without JS the chips stay hidden
 * and every item shows. The leading underscore keeps this file out of routing.
 */
for (const root of document.querySelectorAll<HTMLElement>('[data-filter]')) {
  const chips = [...root.querySelectorAll<HTMLButtonElement>('button[data-value]')]
  const items = [...root.querySelectorAll<HTMLElement>('[data-cat]')]
  const empty = root.querySelector<HTMLElement>('[data-filter-empty]')
  const apply = (value: string) => {
    let shown = 0
    for (const c of chips) c.setAttribute('aria-pressed', String(c.dataset.value === value))
    for (const it of items) {
      const show = value === 'all' || (it.dataset.cat ?? '').split(' ').includes(value)
      it.hidden = !show
      if (show) {
        shown++
        it.classList.remove('is-shown')
        void it.offsetWidth
        it.classList.add('is-shown')
      }
    }
    if (empty) empty.hidden = shown > 0
  }
  for (const c of chips) c.addEventListener('click', () => apply(c.dataset.value ?? 'all'))
}

export {}
