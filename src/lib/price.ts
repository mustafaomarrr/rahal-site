/**
 * One price rule for every page: results cards, hotel page, fare step, "Complete your trip" and checkout all count
 * the same way, so a price never changes between two steps for the same dates and people.
 */
import { paxShare } from '../data/detail-sample'
import { round1000 } from './day-price'

/** Taxes and fees on one room night (`pct` of the room price), to the nearest 250 IQD. */
export const roomTax = (room: number, pct: number) => Math.round((room * pct) / 100 / 250) * 250

/** One room for one night with its taxes: the list price moved to the picked dates (`factor`), then the tax. */
export function roomNight(base: number, factor: number, taxPct: number) {
  const room = round1000(base * factor)
  return room + roomTax(room, taxPct)
}

export type People = { adults: number; children: number; infants: number }
type Share = Record<'adult' | 'child' | 'infant', number>

/** One ticket for a traveller type: children and infants pay a share of the adult ticket. */
export const ticketPrice = (adult: number, type: keyof Share, share: Share = paxShare) => round1000(adult * share[type])

/** Tickets for everyone travelling. */
export const ticketTotal = (adult: number, p: People, share: Share = paxShare) =>
  ticketPrice(adult, 'adult', share) * p.adults + ticketPrice(adult, 'child', share) * p.children + ticketPrice(adult, 'infant', share) * p.infants
