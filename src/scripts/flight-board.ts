/**
 * Baghdad airport: who is leaving and who is coming (FlightWidget.astro).
 * - Follows Baghdad's clock: countdowns and statuses are redrawn every minute with the page's own markup
 *   (src/lib/flight-board.ts). Until the visitor picks a flight, the next one stays open in each row.
 * - Tap a slim photo to open that flight. In a narrow space the two tabs switch between the rows; a wide one shows both.
 * - With a feed set (src/data/flight-board.ts) it loads the cached feed every 5 minutes and turns "late" when the
 *   feed is older than the limit or can't be reached: scheduled times only, and a line saying so.
 * - Preview only: ?board=late shows the late look on the sample flights.
 */
import type { FlightBoardFeed, FlightRow, SampleFlight } from '../data/flight-board'
import { boardRows, capHtml, clockParts, flightId, infoHtml, nextFlight, sampleRows, sliceHtml, type BoardCtx } from '../lib/flight-board'
import { iconSvg } from '../lib/icon-client'

interface Setup { ctx: BoardCtx; sample: SampleFlight[]; late: string; none: string }

for (const root of document.querySelectorAll<HTMLElement>('[data-flight-board]')) {
  const $ = (name: string) => root.querySelector<HTMLElement>(`[data-fw-${name}]`)!
  const { ctx, sample, late: lateText, none } = JSON.parse($('ctx').textContent || '{}') as Setup
  const note = $('note')
  const noteText = note.textContent ?? ''
  const max = Number(root.dataset.max) || 5
  const base = Date.now()
  const sides = [...root.querySelectorAll<HTMLElement>('[data-fw-row]')].map((row) => ({ row, kind: row.dataset.fwRow as FlightRow['kind'], picked: '', drawn: '' }))

  let feedRows: FlightRow[] | null = null
  let late: number | null = new URLSearchParams(location.search).get('board') === 'late' ? 45 : null

  const drawSide = (side: (typeof sides)[number], now: number, isLate: boolean) => {
    const { row, kind } = side
    // Late: forget the moved times too, so the row is in scheduled order.
    const all = feedRows ?? sampleRows(sample, base, now)
    const rows = boardRows(isLate ? all.map((f) => ({ ...f, newAt: undefined })) : all, kind, now, max)
    const open = rows.find((f) => flightId(f) === side.picked) ?? rows[nextFlight(rows, now)]
    if (!open) {
      side.drawn = ''
      row.innerHTML = '<li class="fw-none"></li>'
      row.firstElementChild!.textContent = none
      return
    }
    // The photos are rebuilt only when a flight or its status changed, so opening one can glide.
    const key = JSON.stringify([rows, isLate])
    if (key !== side.drawn) {
      const focused = row.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset.flight : undefined
      row.style.setProperty('--n', String(rows.length))
      row.innerHTML = rows.map((f) => sliceHtml(f, f === open, ctx, iconSvg, now, isLate)).join('')
      if (focused) row.querySelector<HTMLElement>(`[data-flight="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true })
      side.drawn = key
      return
    }
    rows.forEach((f, i) => {
      const li = row.children[i]
      li.classList.toggle('is-open', f === open)
      li.querySelector('button')!.setAttribute('aria-pressed', String(f === open))
      li.querySelector('.fw-cap')!.innerHTML = capHtml(f, ctx, isLate)
      li.querySelector('.fw-info')!.innerHTML = infoHtml(f, ctx, now, isLate)
    })
  }

  const draw = () => {
    const now = Date.now()
    const [clock, half] = clockParts(now, ctx.copy)
    const time = $('now') as HTMLTimeElement
    time.textContent = `${clock} ${half}`
    time.dateTime = new Date(now).toISOString()
    note.textContent = late !== null ? lateText.replace('{min}', String(late)) : noteText
    note.classList.toggle('is-late', late !== null)
    for (const side of sides) drawSide(side, now, late !== null)
  }

  for (const side of sides) {
    side.row.addEventListener('click', (e) => {
      const b = (e.target as Element).closest<HTMLElement>('[data-flight]')
      if (!b) return
      side.picked = b.dataset.flight!
      draw()
      $('say').textContent = side.row.querySelector('.is-open .fw-info')?.textContent?.replace(/\s+/g, ' ').trim() ?? ''
    })
  }
  root.querySelectorAll<HTMLElement>('[data-kind]').forEach((tab) =>
    tab.addEventListener('click', () => {
      root.dataset.show = tab.dataset.kind
      root.querySelectorAll('[data-kind]').forEach((x) => x.setAttribute('aria-pressed', String(x === tab)))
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
