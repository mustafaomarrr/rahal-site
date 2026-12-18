/**
 * Sample data for the detail pages (hotel, flight fare step, eSIM plan). Design only, like search-sample.ts:
 * the booking API replaces it later. Everything a detail page shows that isn't words lives here as data,
 * so a new room type, fare family or policy is one line in a list, not new markup.
 */
import { kmFromCentre, sampleHotels, type SampleHotel } from './search-sample'

/* ── Hotels ──────────────────────────────────────────── */

/** Room types every sample hotel offers. `mult` = price against the hotel's "from" price. */
export type RoomId = 'standard' | 'twin' | 'deluxe' | 'family'
export type SampleRoom = { id: RoomId; mult: number; size: number; guests: number; beds: 'double' | 'twin' | 'king' | 'family'; view: boolean }
export const sampleRooms: SampleRoom[] = [
  { id: 'standard', mult: 1, size: 24, guests: 2, beds: 'double', view: false },
  { id: 'twin', mult: 1.08, size: 26, guests: 2, beds: 'twin', view: false },
  { id: 'deluxe', mult: 1.38, size: 34, guests: 2, beds: 'king', view: true },
  { id: 'family', mult: 1.72, size: 48, guests: 4, beds: 'family', view: true },
]

/** Room price per night for a hotel (rounded to 1,000 IQD). */
export const roomPrice = (h: SampleHotel, r: SampleRoom) => Math.round((h.price * r.mult) / 1000) * 1000

/** Guest score parts (Booking-style bars). `off` moves the part away from the hotel's overall score. */
export const reviewParts = [
  { id: 'clean', off: 0.2 },
  { id: 'staff', off: 0.3 },
  { id: 'location', off: 0.1 },
  { id: 'comfort', off: -0.2 },
  { id: 'value', off: -0.4 },
  { id: 'wifi', off: -0.6 },
] as const
export const partScore = (score: number, off: number) => Math.max(5, Math.min(10, Math.round((score + off) * 10) / 10))

/** Amenity groups on the hotel page. The hotel's own amenities (search-sample.ts) are always shown first. */
export const amenityGroups = [
  { id: 'room', items: ['ac', 'tv', 'safe', 'kettle'] },
  { id: 'services', items: ['reception', 'transfer', 'laundry', 'luggage'] },
  { id: 'access', items: ['lift', 'nonSmoking'] },
] as const

/** House rules and times. Sample values for every hotel until the API gives the real ones. */
export const hotelPolicy = { checkIn: '14:00', checkOut: '12:00', freeCancelDays: 2 }

/** Number of placeholder frames in the hotel gallery. */
export const hotelPhotos = 7

export const hotelById = (i: number) => sampleHotels[i]

/* ── Flights: fare families (Rahal corporate app + Expedia/Skyscanner fare step) ── */

export type FareId = 'light' | 'standard' | 'flex'
export type Fare = {
  id: FareId
  /** Share added to the flight's card price (Light = the card price). */
  add: number
  popular: boolean
  cabin: 7 | 10
  /** Checked bags included per traveller: [count, kg]. 0 = none. */
  bags: readonly [number, number]
  seat: 'paid' | 'standard' | 'any'
  change: 'no' | 'fee' | 'free'
  refund: 'no' | 'fee' | 'full'
}
export const fares: Fare[] = [
  { id: 'light', add: 0, popular: false, cabin: 7, bags: [1, 23], seat: 'paid', change: 'no', refund: 'no' },
  { id: 'standard', add: 0.18, popular: true, cabin: 7, bags: [1, 30], seat: 'standard', change: 'fee', refund: 'fee' },
  { id: 'flex', add: 0.42, popular: false, cabin: 10, bags: [2, 23], seat: 'any', change: 'free', refund: 'full' },
]

/** Price split shown in the breakdown: share of the fare that is taxes and airport fees. */
export const taxShare = 0.22
/** Ticket price for children and infants against an adult ticket. */
export const paxShare = { adult: 1, child: 0.75, infant: 0.1 } as const
/**
 * Extra checked bag: one rule everywhere, the same as checkout's extra bag: `kg` per traveller, both ways,
 * at `price` per traveller (infants have no bag allowance, so they don't count). Up to `max` bags per traveller.
 */
export const extraBag = { price: 45000, kg: 23, max: 2 }

export const fareFor = (base: number, f: Fare) => Math.round((base * (1 + f.add)) / 1000) * 1000

/* ── eSIM plan page ───────────────────────────────────── */

/** Network facts shown on every sample plan. Real network names come from the eSIM supplier later. */
export const esimFacts = { speed: '4G/5G', hotspot: true, topUp: true }

/** Distances near a sample hotel, in km: city centre (its own), airport and nearest metro. */
export const nearbyKm = (h: SampleHotel) => {
  const km = kmFromCentre(h.at)
  return { centre: km, airport: Math.round(9 + km * 4), metro: Math.round(Math.max(0.2, km * 0.35) * 10) / 10 }
}
