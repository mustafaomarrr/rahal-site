/**
 * Baghdad airport widget (FlightWidget.astro).
 * - Follows Baghdad's clock: countdowns, statuses and the row are redrawn every minute with the page's own markup
 *   (src/lib/flight-board.ts). Until the visitor picks a flight, the next one to go stays open.
 * - Tap a flight in the row to open it; the two tabs switch between departures and arrivals.
 * - With a feed set (src/data/flight-board.ts) it loads the cached feed every 5 minutes and turns "late" when the
 *   feed is older than the limit or can't be reached: scheduled times only, and a line saying so.
 * - Preview only: ?board=late shows the late look on the sample flights.
 */
import type { FlightBoardFeed, FlightRow, SampleFlight } from '../data/flight-board'
import { boardRows, clockParts, flightId, leadHtml, nextFlight, offerHtml, railHtml, sampleRows, type BoardCtx } from '../lib/flight-board'
import { iconSvg } from '../lib/icon-client'
import { routeFromPrice } from '../lib/city-price'
import { formatPageNumber } from '../lib/i18n'
import { FLIGHT_BOARD } from '../data/flight-board'

interface Setup { ctx: BoardCtx; sample: SampleFlight[]; late: string; none: string }

for (const root of document.querySelectorAll<HTMLElement>('[data-flights]')) {
  const $ = (name: string) => root.querySelector<HTMLElement>(`[data-fw-${name}]`)!
  const { ctx, sample, late: lateText, none } = JSON.parse($('ctx').textContent || '{}') as Setup
  for (const [code, o] of Object.entries(ctx.offers)) if (o[2]) o[2] = o[2].replace(/\d[\d,.]*/, formatPageNumber(routeFromPrice(`${FLIGHT_BOARD.airport}-${code}`)))
  const lead = $('lead')
  const rail = $('rail')
  const offer = $('offer')
  const note = $('note')
  const noteText = note.textContent ?? ''
  const max = Number(root.dataset.max) || 12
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
      lead.textContent = none
      rail.innerHTML = offer.innerHTML = ''
      return
    }
    const id = flightId(open)
    lead.innerHTML = leadHtml(open, ctx, iconSvg, now, isLate)
    offer.innerHTML = offerHtml(open, ctx, iconSvg)
    // The row is rebuilt only when a flight or its status changed, so focus and scroll position stay put.
    const key = JSON.stringify([rows, isLate])
    if (key !== drawn) {
      const focused = (document.activeElement as HTMLElement | null)?.dataset.flight
      const x = rail.scrollLeft
      rail.innerHTML = railHtml(rows, id, ctx, isLate)
      rail.scrollLeft = x
      if (focused) rail.querySelector<HTMLElement>(`[data-flight="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true })
      drawn = key
    } else rail.querySelectorAll<HTMLElement>('[data-flight]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.flight === id)))
  }

  /** Redraw after a tap: the new flight comes in, and screen readers hear it once. */
  const swap = () => {
    draw()
    lead.classList.remove('is-new')
    void lead.offsetWidth
    lead.classList.add('is-new')
    $('say').textContent = [...lead.querySelectorAll('.fw-count, .fw-gate, .fw-end:last-child')].map((el) => el.textContent?.replace(/\s+/g, ' ').trim()).join('، ')
  }

  rail.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-flight]')
    if (!b) return
    picked = b.dataset.flight!
    swap()
    // Bring a half-hidden flight into the row, without moving the page.
    const r = rail.getBoundingClientRect()
    const s = b.getBoundingClientRect()
    if (s.left < r.left) rail.scrollBy({ left: s.left - r.left - 20 })
    else if (s.right > r.right) rail.scrollBy({ left: s.right - r.right + 20 })
  })
  root.querySelectorAll<HTMLElement>('[data-kind]').forEach((tab) =>
    tab.addEventListener('click', () => {
      if (kind === tab.dataset.kind) return
      kind = tab.dataset.kind as FlightRow['kind']
      picked = ''
      root.querySelectorAll('[data-kind]').forEach((x) => x.setAttribute('aria-pressed', String(x === tab)))
      rail.scrollLeft = 0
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
