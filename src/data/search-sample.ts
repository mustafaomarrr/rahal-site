/**
 * Sample results for the design of the results pages (flights, hotels, eSIM). Not real fares, hotels or plans:
 * the booking API replaces this file later. Kept as data, not markup, so the page grows by editing lists here.
 * Prices are base prices in IQD; the page moves them with the demo price curve (src/lib/day-price.ts) when
 * the date changes.
 */

export type SampleLeg = { dep: string; dur: number; stops: 0 | 1; via: string }
export type SampleFlight = { air: string; out: SampleLeg; back: SampleLeg; price: number; bag: 20 | 23 | 30; cabin: 7 | 10 }

export const sampleFlights: SampleFlight[] = [
  { air: 'iraqi-airways', out: { dep: '07:40', dur: 185, stops: 0, via: '' }, back: { dep: '12:10', dur: 180, stops: 0, via: '' }, price: 298000, bag: 23, cabin: 7 },
  { air: 'turkish-airlines', out: { dep: '03:15', dur: 190, stops: 0, via: '' }, back: { dep: '19:55', dur: 185, stops: 0, via: '' }, price: 365000, bag: 30, cabin: 7 },
  { air: 'flydubai', out: { dep: '10:05', dur: 395, stops: 1, via: 'DXB' }, back: { dep: '08:30', dur: 410, stops: 1, via: 'DXB' }, price: 229000, bag: 20, cabin: 7 },
  { air: 'pegasus', out: { dep: '13:30', dur: 200, stops: 0, via: '' }, back: { dep: '06:45', dur: 195, stops: 0, via: '' }, price: 274000, bag: 20, cabin: 7 },
  { air: 'qatar-airways', out: { dep: '16:50', dur: 430, stops: 1, via: 'DOH' }, back: { dep: '14:20', dur: 445, stops: 1, via: 'DOH' }, price: 412000, bag: 30, cabin: 7 },
  { air: 'royal-jordanian', out: { dep: '19:20', dur: 350, stops: 1, via: 'AMM' }, back: { dep: '10:40', dur: 365, stops: 1, via: 'AMM' }, price: 287000, bag: 23, cabin: 7 },
  { air: 'fly-baghdad', out: { dep: '21:45', dur: 195, stops: 0, via: '' }, back: { dep: '02:30', dur: 190, stops: 0, via: '' }, price: 262000, bag: 23, cabin: 7 },
  { air: 'emirates', out: { dep: '00:40', dur: 520, stops: 1, via: 'DXB' }, back: { dep: '22:15', dur: 505, stops: 1, via: 'DXB' }, price: 455000, bag: 30, cabin: 10 },
]

/** Amenity keys map to icons and words on the page. */
export type Amenity = 'wifi' | 'pool' | 'parking' | 'food' | 'family' | 'gym'
/** `x`/`y` = pin place on the sample map, in percent. `km` = distance from the centre. */
export type SampleHotel = { stars: 3 | 4 | 5; score: number; reviews: number; price: number; free: boolean; bf: boolean; km: number; x: number; y: number; amen: Amenity[] }

export const sampleHotels: SampleHotel[] = [
  { stars: 5, score: 9.2, reviews: 1840, price: 185000, free: true, bf: true, km: 0.8, x: 46, y: 38, amen: ['wifi', 'pool', 'gym', 'food'] },
  { stars: 4, score: 8.7, reviews: 962, price: 112000, free: true, bf: false, km: 1.6, x: 62, y: 52, amen: ['wifi', 'parking', 'food'] },
  { stars: 3, score: 8.1, reviews: 431, price: 68000, free: false, bf: true, km: 3.4, x: 24, y: 64, amen: ['wifi', 'family'] },
  { stars: 4, score: 9.0, reviews: 1215, price: 135000, free: false, bf: true, km: 1.1, x: 55, y: 28, amen: ['wifi', 'gym', 'food', 'family'] },
  { stars: 5, score: 8.8, reviews: 2307, price: 240000, free: true, bf: true, km: 2.2, x: 72, y: 34, amen: ['wifi', 'pool', 'parking', 'gym'] },
  { stars: 3, score: 7.6, reviews: 288, price: 54000, free: true, bf: false, km: 4.9, x: 18, y: 42, amen: ['wifi'] },
  { stars: 4, score: 8.4, reviews: 744, price: 98000, free: true, bf: true, km: 2.7, x: 38, y: 74, amen: ['wifi', 'parking', 'family'] },
  { stars: 5, score: 9.4, reviews: 3105, price: 310000, free: false, bf: true, km: 0.5, x: 49, y: 47, amen: ['wifi', 'pool', 'gym', 'food', 'parking'] },
]

/** gb 0 = unlimited. */
export type SamplePlan = { gb: number; days: number; price: number }
export const samplePlans: SamplePlan[] = [
  { gb: 1, days: 7, price: 6000 },
  { gb: 3, days: 7, price: 10000 },
  { gb: 3, days: 15, price: 13000 },
  { gb: 5, days: 15, price: 16000 },
  { gb: 5, days: 30, price: 19000 },
  { gb: 10, days: 30, price: 29000 },
  { gb: 20, days: 30, price: 45000 },
  { gb: 0, days: 7, price: 39000 },
  { gb: 0, days: 15, price: 62000 },
  { gb: 0, days: 30, price: 98000 },
]

/** Data sizes offered in the eSIM builder (0 = unlimited) and how far one day goes. */
export { PLAN_SIZES as esimDataSteps } from './esim-data-usage'
export const esimMaxDays = 30

/**
 * Fare types in the fare drawer. `add` = share added to the flight's base price (Light = the card's price).
 * `rules` = [included?, rule key in src/i18n/pages/search.ts fares.rules]. Add a fare by adding one entry here
 * and its name under fares.names.
 */
export const FARES = [
  { id: 'light', add: 0, pop: false, rules: [[true, 'cabin7'], [true, 'bag23'], [false, 'noChange'], [false, 'noRefund']] },
  { id: 'standard', add: 0.18, pop: true, rules: [[true, 'cabin7'], [true, 'bag30'], [true, 'changeFee'], [false, 'noRefund']] },
  { id: 'flex', add: 0.42, pop: false, rules: [[true, 'cabin10'], [true, 'bag2x'], [true, 'changeFree'], [true, 'refundFull']] },
] as const

/** Hotels on the results page (price per night). */

/** The sample trip on the checkout: travellers, flight price per person, hotel price per night and nights. */
export const sampleTrip = { pax: 2, flightEach: 298000, hotelNight: 112000, nights: 4 }
