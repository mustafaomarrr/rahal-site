/** The "from" price of a city's hotels. On its own so the browser script carries no page copy. */
import { CHEAPEST_FLIGHT, dayFactor, round1000 } from './day-price'
import { roomNight } from './price'

/**
 * Lowest room night in a city for a stay that starts in a week, the results page's default without dates.
 * `key` carries the city and its cheapest hotel's price and tax ("IST:68000:8"), so a page with city cards
 * doesn't load the hotel list to redraw them.
 */
export function cityFromPrice(key: string): number {
  const [code, price, tax] = key.split(':')
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  start.setTime(start.getTime() + 7 * 86_400_000)
  return roomNight(Number(price), dayFactor(start, code), Number(tax))
}

/** Lowest round-trip fare per person on a route ("BGW-IST"), a week from now for a week: the results page without dates. */
export function routeFromPrice(route: string): number {
  const out = new Date()
  out.setHours(0, 0, 0, 0)
  out.setTime(out.getTime() + 7 * 86_400_000)
  const back = new Date(out.getTime() + 7 * 86_400_000)
  return round1000(CHEAPEST_FLIGHT * ((dayFactor(out, route) + dayFactor(back, route)) / 2))
}
