/**
 * Baghdad airport board (FlightBoard.astro): the clock shows Baghdad's time now, and each tab's arrows page
 * through its flights a few at a time. Without JS the first page shows and the page count stays at 1.
 */
for (const root of document.querySelectorAll<HTMLElement>('[data-board]')) {
  const per = Number(root.dataset.per) || 5
  const label = root.dataset.pageLabel ?? '{n} / {total}'
  const locale = root.dataset.locale || undefined
  const num = new Intl.NumberFormat(locale)

  const clock = root.querySelector<HTMLTimeElement>('[data-board-clock]')
  const fmt = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Baghdad' })
  const tick = () => {
    if (!clock) return
    const now = new Date()
    clock.textContent = fmt.format(now)
    clock.dateTime = now.toISOString()
  }
  tick()
  window.setInterval(tick, 30_000)

  for (const panel of root.querySelectorAll<HTMLElement>('[data-board-panel]')) {
    const rows = [...panel.querySelectorAll<HTMLElement>('[data-board-rows] > li')]
    const total = Math.max(1, Math.ceil(rows.length / per))
    const prev = panel.querySelector<HTMLButtonElement>('[data-board-prev]')
    const next = panel.querySelector<HTMLButtonElement>('[data-board-next]')
    const text = panel.querySelector<HTMLElement>('[data-board-label]')
    let page = 0
    const show = () => {
      rows.forEach((r, i) => (r.hidden = Math.floor(i / per) !== page))
      if (prev) prev.disabled = page === 0
      if (next) next.disabled = page >= total - 1
      if (text) text.textContent = label.replace('{n}', num.format(page + 1)).replace('{total}', num.format(total))
    }
    prev?.addEventListener('click', () => { if (page > 0) { page--; show() } })
    next?.addEventListener('click', () => { if (page < total - 1) { page++; show() } })
    show()
  }
}

export {}
