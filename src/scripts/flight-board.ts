/**
 * Baghdad airport board (FlightBoard.astro).
 * - The clock shows Baghdad's time now.
 * - "More flights" shows the next few rows of that tab; the search box shows every row that matches.
 * - With a feed set (src/data/flight-board.ts), it fetches the cached feed, rebuilds the rows with the same
 *   markup as the page (src/lib/flight-board.ts), shows when it was updated, and turns "late" when the feed
 *   is older than the limit or can't be reached: statuses hidden, a line saying the times are as scheduled.
 * - Preview only: ?board=late shows the late look on the sample rows.
 * Without JS every sample row of the first tab shows and opens on its own (details/summary).
 */
import type { FlightBoardFeed, FlightRow } from '../data/flight-board'
import { rowHtml, type BoardCtx } from '../lib/flight-board'
import { iconSvg } from '../lib/icon-client'

for (const root of document.querySelectorAll<HTMLElement>('[data-board]')) {
  const per = Number(root.dataset.per) || 5
  const intl = root.dataset.intl || undefined
  const ctx = JSON.parse(root.querySelector('[data-board-ctx]')?.textContent || '{}') as BoardCtx
  const num = new Intl.NumberFormat(intl)

  const clock = root.querySelector<HTMLTimeElement>('[data-board-clock]')
  const fmt = new Intl.DateTimeFormat(intl, { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Baghdad' })
  const tick = () => {
    if (!clock) return
    const now = new Date()
    clock.textContent = fmt.format(now)
    clock.dateTime = now.toISOString()
  }
  tick()
  window.setInterval(tick, 30_000)

  const find = root.querySelector<HTMLInputElement>('[data-board-find]')
  const panels = [...root.querySelectorAll<HTMLElement>('[data-board-panel]')]
  const shown = new Map<HTMLElement, number>(panels.map((p) => [p, per]))

  const fold = (s: string) => s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim()

  const paint = (panel: HTMLElement) => {
    const rows = [...panel.querySelectorAll<HTMLElement>('[data-board-rows] > li')]
    const q = fold(find?.value ?? '')
    const more = panel.querySelector<HTMLButtonElement>('[data-board-more]')
    const none = panel.querySelector<HTMLElement>('[data-board-none]')
    if (q) {
      let hits = 0
      for (const r of rows) {
        const hit = fold(r.dataset.words ?? '').includes(q) || fold(r.dataset.words ?? '').replace(/\s/g, '').includes(q.replace(/\s/g, ''))
        r.hidden = !hit
        if (hit) hits++
      }
      if (more) more.hidden = true
      if (none) none.hidden = hits > 0
      return
    }
    const limit = shown.get(panel) ?? per
    rows.forEach((r, i) => (r.hidden = i >= limit))
    if (more) more.hidden = limit >= rows.length
    if (none) none.hidden = rows.length > 0
  }

  for (const panel of panels) {
    panel.querySelector('[data-board-more]')?.addEventListener('click', () => {
      const rows = panel.querySelectorAll('[data-board-rows] > li')
      const before = shown.get(panel) ?? per
      shown.set(panel, before + per)
      paint(panel)
      // Keyboard users land on the first new flight, not back at the top.
      ;(rows[before]?.querySelector('summary') as HTMLElement | null)?.focus({ preventScroll: true })
    })
    paint(panel)
  }
  find?.addEventListener('input', () => panels.forEach(paint))

  // ----- Late feed -----
  const late = root.querySelector<HTMLElement>('[data-board-late]')
  const lateText = root.querySelector<HTMLElement>('[data-board-late-text]')
  const setLate = (minutes: number | null) => {
    root.classList.toggle('is-late', minutes !== null)
    if (late) late.hidden = minutes === null
    if (lateText && minutes !== null) lateText.textContent = (lateText.dataset.template ?? '').replace('{min}', num.format(minutes))
  }
  if (new URLSearchParams(location.search).get('board') === 'late') setLate(45)

  // ----- Real feed -----
  const feed = root.dataset.feed
  const staleAfter = Number(root.dataset.stale) || 30
  if (feed) {
    const updatedEl = () => root.querySelectorAll<HTMLTimeElement>('[data-board-updated]')
    let lastAt: number | null = null
    const load = async () => {
      try {
        const res = await fetch(feed, { headers: { accept: 'application/json' } })
        if (!res.ok) throw new Error(String(res.status))
        const data = (await res.json()) as FlightBoardFeed
        for (const panel of panels) {
          const kind = panel.dataset.boardPanel as FlightRow['kind']
          const list = panel.querySelector('[data-board-rows]')
          const rows = data.flights.filter((f) => f.kind === kind).sort((a, b) => a.time.localeCompare(b.time))
          if (list) list.innerHTML = rows.map((f, i) => rowHtml(f, ctx, iconSvg, i)).join('')
          if (!panel.querySelector('[data-board-more]') && rows.length > per) {
            // The page had too few sample rows for a "more" button; the feed has enough.
            shown.set(panel, Infinity)
          }
          paint(panel)
        }
        const at = new Date(data.updatedAt)
        updatedEl().forEach((el) => { el.textContent = fmt.format(at); el.dateTime = at.toISOString() })
        lastAt = at.getTime()
        const age = Math.round((Date.now() - lastAt) / 60_000)
        setLate(age > staleAfter ? age : null)
      } catch {
        // Can't reach the feed: keep whatever rows are showing, but say the times are as scheduled.
        setLate(lastAt ? Math.max(staleAfter, Math.round((Date.now() - lastAt) / 60_000)) : staleAfter)
      }
    }
    void load()
    window.setInterval(() => { if (document.visibilityState === 'visible') void load() }, 5 * 60_000)
  }
}

export {}
