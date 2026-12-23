/**
 * /offers in the browser: hides offers that ended (or haven't started) by today's Baghdad date, so a card goes away
 * the day after its end date without a rebuild, and runs the type filter (All / Flights / Hotels / eSIM) with
 * live counts. ?type=hotels in the address opens that filter. Without JavaScript the page shows every card that
 * was live at build time and no filter row.
 */
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Baghdad' }).format(new Date())

function init(root: HTMLElement) {
  const bar = root.querySelector<HTMLElement>('[data-offers-filters]')
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-filter]')]
  const cards = [...root.querySelectorAll<HTMLElement>('[data-offer]')]
  const status = root.querySelector<HTMLElement>('[data-offers-status]')
  const empty = root.querySelector<HTMLElement>('[data-offers-empty]')
  const emptyText = empty?.querySelector<HTMLElement>('[data-empty-text]')
  const lang = document.documentElement.lang || undefined
  const num = (n: number) => n.toLocaleString(lang)

  const now = today()
  const live = cards.filter((c) => {
    const { from, until } = c.dataset
    return (!from || from <= now) && (!until || now <= until)
  })
  const services = (c: HTMLElement) => (c.dataset.services || '').split(' ').filter(Boolean)
  const count = (f: string) => live.filter((c) => f === 'all' || services(c).includes(f)).length

  let filter = new URLSearchParams(location.search).get('type') || 'all'
  if (!chips.some((c) => c.dataset.filter === filter)) filter = 'all'

  const apply = (announce: boolean) => {
    let shown = 0
    for (const c of cards) {
      const on = live.includes(c) && (filter === 'all' || services(c).includes(filter))
      c.hidden = !on
      if (on) shown++
    }
    for (const chip of chips) {
      chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter))
      const badge = chip.querySelector<HTMLElement>('[data-count]')
      if (badge) badge.textContent = num(count(chip.dataset.filter || 'all'))
    }
    if (empty) {
      empty.hidden = shown > 0
      if (emptyText) emptyText.textContent = (filter === 'all' ? empty.dataset.emptyAll : empty.dataset.emptyOne) || ''
    }
    if (status && announce) status.textContent = (root.dataset.showing || '{n}').replace('{n}', num(shown))
  }

  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      filter = chip.dataset.filter || 'all'
      const url = new URL(location.href)
      if (filter === 'all') url.searchParams.delete('type')
      else url.searchParams.set('type', filter)
      history.replaceState(history.state, '', url)
      apply(true)
    }),
  )

  if (bar) bar.hidden = false
  apply(false)

  // A link to one offer (#offer-hello27) opens on it even when a filter would hide it.
  const target = location.hash.startsWith('#offer-') ? document.getElementById(location.hash.slice(1)) : null
  if (target && live.includes(target) && target.hidden) {
    filter = 'all'
    apply(false)
  }
  if (target && !target.hidden) target.scrollIntoView({ block: 'start' })
}

document.querySelectorAll<HTMLElement>('[data-offers-page]').forEach(init)

export {}
