/**
 * Baghdad airport widget (FlightWidget.astro).
 * - Follows Baghdad's clock: countdowns and statuses are redrawn every minute with the page's own markup
 *   (src/lib/flight-board.ts). Until the visitor picks a flight, the next one to go stays open.
 * - Tap a slim photo to open that flight; the two tabs switch between departures and arrivals.
 * - With a feed set (src/data/flight-board.ts) it loads the cached feed every 5 minutes and turns "late" when the
 *   feed is older than the limit or can't be reached: scheduled times only, and a line saying so.
 * - Preview only: ?board=late shows the late look on the sample flights.
 */
import type { FlightBoardFeed, FlightRow, SampleFlight } from '../data/flight-board'
import { boardRows, capHtml, clockParts, flightId, infoHtml, nextFlight, sampleRows, sliceHtml, type BoardCtx } from '../lib/flight-board'
import { iconSvg } from '../lib/icon-client'
import { routeFromPrice } from '../lib/city-price'
import { formatPageNumber } from '../lib/i18n'
import { FLIGHT_BOARD } from '../data/flight-board'

interface Setup { ctx: BoardCtx; sample: SampleFlight[]; late: string; none: string }

for (const root of document.querySelectorAll<HTMLElement>('[data-flights]')) {
  const $ = (name: string) => root.querySelector<HTMLElement>(`[data-fw-${name}]`)!
  const { ctx, sample, late: lateText, none } = JSON.parse($('ctx').textContent || '{}') as Setup
  // Fares move with the day: show today's, the same one the results page opens with.
  for (const [code, o] of Object.entries(ctx.offers)) if (o[2]) o[2] = o[2].replace(/\d[\d,.]*/, formatPageNumber(routeFromPrice(`${FLIGHT_BOARD.airport}-${code}`)))
  const row = $('row')
  const note = $('note')
  const noteText = note.textContent ?? ''
  const max = Number(root.dataset.max) || 5
  const base = Date.now()

  let feedRows: FlightRow[] | null = null
  let kind: FlightRow['kind'] = 'dep'
  let picked = '' // set once the visitor chooses a flight
  let late: number | null = new URLSearchParams(location.search).get('board') === 'late' ? 45 : null
  let drawn = ''

  const draw = () => {
    const now = Date.now()
    const isLate = late !== null
    // Late: forget the moved times too, so the row is in scheduled order.
    const all = feedRows ?? sampleRows(sample, base, now)
    const rows = boardRows(isLate ? all.map((f) => ({ ...f, newAt: undefined })) : all, kind, now, max)
    const open = rows.find((f) => flightId(f) === picked) ?? rows[nextFlight(rows, now)]
    const [clock, half] = clockParts(now, ctx.copy)
    const time = $('now') as HTMLTimeElement
    time.textContent = `${clock} ${half}`
    time.dateTime = new Date(now).toISOString()
    note.textContent = isLate ? lateText.replace('{min}', String(late)) : noteText
    note.classList.toggle('is-late', isLate)
    if (!open) {
      drawn = ''
      row.innerHTML = '<li class="fw-none"></li>'
      row.firstElementChild!.textContent = none
      return
    }
    // The photos are rebuilt only when a flight or its status changed, so opening one can glide.
    const key = JSON.stringify([rows, isLate])
    if (key !== drawn) {
      const focused = (document.activeElement as HTMLElement | null)?.dataset.flight
      row.style.setProperty('--n', String(rows.length))
      row.innerHTML = rows.map((f) => sliceHtml(f, f === open, ctx, iconSvg, now, isLate)).join('')
      if (focused) row.querySelector<HTMLElement>(`[data-flight="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true })
      drawn = key
      return
    }
    rows.forEach((f, i) => {
      const li = row.children[i]
      li.classList.toggle('is-open', f === open)
      li.querySelector('button')!.setAttribute('aria-pressed', String(f === open))
      li.querySelector('.fw-cap')!.innerHTML = capHtml(f, ctx, isLate)
      li.querySelector('.fw-info')!.innerHTML = infoHtml(f, ctx, iconSvg, now, isLate)
    })
  }

  /** Redraw after a tap, and tell screen readers once. */
  const swap = () => {
    draw()
    $('say').textContent = row.querySelector('.is-open .fw-info')?.textContent?.replace(/\s+/g, ' ').trim() ?? ''
  }

  row.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-flight]')
    if (!b) return
    picked = b.dataset.flight!
    swap()
  })
  root.querySelectorAll<HTMLElement>('[data-kind]').forEach((tab) =>
    tab.addEventListener('click', () => {
      if (kind === tab.dataset.kind) return
      kind = tab.dataset.kind as FlightRow['kind']
      picked = ''
      root.querySelectorAll('[data-kind]').forEach((x) => x.setAttribute('aria-pressed', String(x === tab)))
      row.classList.remove('is-new')
      void row.offsetWidth
      row.classList.add('is-new')
      swap()
    }),
  )

  draw()
  // Tick on the minute, and catch up when the tab comes back.
  const tick = () => {
    draw()
    window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
  }
  window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') draw() })

  // ----- Real feed -----
  const feed = root.dataset.feed
  const staleAfter = Number(root.dataset.stale) || 30
  if (feed) {
    let lastAt: number | null = null
    const load = async () => {
      try {
        const res = await fetch(feed, { headers: { accept: 'application/json' } })
        if (!res.ok) throw new Error(String(res.status))
        const data = (await res.json()) as FlightBoardFeed
        feedRows = data.flights
        lastAt = Date.parse(data.updatedAt)
        const age = Math.round((Date.now() - lastAt) / 60_000)
        late = age > staleAfter ? age : null
      } catch {
        // Can't reach the feed: keep what is showing, as scheduled times only.
        late = lastAt ? Math.max(staleAfter, Math.round((Date.now() - lastAt) / 60_000)) : staleAfter
      }
      draw()
    }
    void load()
    window.setInterval(() => { if (document.visibilityState === 'visible') void load() }, 5 * 60_000)
  }
}

export {}
