/**
 * Sample price history for a route and dates (design only, no booking API yet). Seeded, so the same search
 * always shows the same history, and it ends at today's price so the chart and the results agree.
 */
import { hash, round1000 } from './day-price'
import { priceTrack } from '../data/price-track'

/** Prices from `days` days ago to today, oldest first; the last one is `now`. */
export function priceHistory(now: number, seed: string, days = priceTrack.days, step = priceTrack.step): number[] {
  const n = Math.floor(days / step) + 1
  const raw = Array.from({ length: n + 2 }, (_, j) => hash(`${seed}|hist|${j}`))
  const out: number[] = []
  for (let i = 0; i < n; i++) {
    const s = (raw[i] + raw[i + 1] + raw[i + 2]) / 3 // smoothed, so the line moves like a price, not noise
    const ago = (n - 1 - i) / (n - 1) // 1 = oldest, 0 = today
    out.push(i === n - 1 ? now : round1000(now * (0.86 + s * 0.26 - ago * 0.04)))
  }
  return out
}

/** Usual range (25th to 75th percentile) and where today's price sits in it. */
export function priceBand(hist: number[]) {
  const s = [...hist].sort((a, b) => a - b)
  const at = (p: number) => s[Math.min(s.length - 1, Math.max(0, Math.round(p * (s.length - 1))))]
  const lo = at(priceTrack.low)
  const hi = at(priceTrack.high)
  const now = hist[hist.length - 1]
  return { lo, hi, min: s[0], max: s[s.length - 1], now, level: now < lo ? ('low' as const) : now > hi ? ('high' as const) : ('typical' as const) }
}
