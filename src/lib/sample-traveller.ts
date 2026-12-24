/** One sample traveller (src/data/checkout-sample.ts) with dates that fit this trip, so the filled form always passes. */
import { sampleTravellers } from '../data/checkout-sample'
import type { TripDays } from './checks'
import { isoDay } from './day-price'

/** The nth (from 0) sample of the trip's traveller type; birth date and passport expiry as yyyy-mm-dd. */
export function sampleTraveller(n: number, { type, travel, last, now = new Date() }: TripDays) {
  const list = sampleTravellers[type]
  const s = list[n % list.length]
  const [m, d] = s.day.split('-').map(Number)
  // The birthday already passed on the travel day, or it falls later that year and the age needs one year more.
  const later = travel.getMonth() < m - 1 || (travel.getMonth() === m - 1 && travel.getDate() < d)
  const born = new Date(travel.getFullYear() - s.age - (later ? 1 : 0), m - 1, d)
  // A baby on a trip far ahead isn't born yet by that sum: yesterday is the youngest a form takes.
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
  return { title: s.title, first: s.first, last: s.last, passport: s.passport, dob: isoDay(born < yesterday ? born : yesterday), expiry: isoDay(new Date(last.getFullYear() + 4, m - 1, d)) }
}
