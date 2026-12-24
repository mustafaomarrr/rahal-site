/** The "from" price of a city's hotels. On its own so the browser script carries no page copy. */
import { sampleHotels } from '../data/search-sample'
import { dayFactor } from './day-price'
import { roomNight } from './price'

/** Lowest room night in a city for a stay that starts in a week, the results page's default without dates. */
export function cityFromPrice(code: string): number {
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  start.setTime(start.getTime() + 7 * 86_400_000)
  const f = dayFactor(start, code)
  return Math.min(...sampleHotels.map((h) => roomNight(h.price, f, h.tax)))
}
