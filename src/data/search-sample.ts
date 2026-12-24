/**
 * Sample results for the design of the results pages (flights, hotels, eSIM). Not real fares, hotels or plans:
 * the booking API replaces this file later. Kept as data, not markup, so the page grows by editing lists here.
 * Prices are base prices in IQD; the page moves them with the demo price curve (src/lib/day-price.ts) when
 * the date changes.
 */

export type SampleLeg = { dep: string; dur: number; stops: 0 | 1; via: string }
/** price = per traveller, taxes included. seat = seat choice included free or for a fee. meal = meal on board included. */
export type SampleFlight = { air: string; out: SampleLeg; back: SampleLeg; price: number; bag: 20 | 23 | 30; cabin: 7 | 10; seat: 'free' | 'fee'; meal: boolean }

export const sampleFlights: SampleFlight[] = [
  { air: 'iraqi-airways', out: { dep: '07:40', dur: 185, stops: 0, via: '' }, back: { dep: '12:10', dur: 180, stops: 0, via: '' }, price: 298000, bag: 23, cabin: 7, seat: 'fee', meal: true },
  { air: 'turkish-airlines', out: { dep: '03:15', dur: 190, stops: 0, via: '' }, back: { dep: '19:55', dur: 185, stops: 0, via: '' }, price: 365000, bag: 30, cabin: 7, seat: 'free', meal: true },
  { air: 'flydubai', out: { dep: '10:05', dur: 395, stops: 1, via: 'DXB' }, back: { dep: '08:30', dur: 410, stops: 1, via: 'DXB' }, price: 229000, bag: 20, cabin: 7, seat: 'fee', meal: false },
  { air: 'pegasus', out: { dep: '13:30', dur: 200, stops: 0, via: '' }, back: { dep: '06:45', dur: 195, stops: 0, via: '' }, price: 274000, bag: 20, cabin: 7, seat: 'fee', meal: false },
  { air: 'qatar-airways', out: { dep: '16:50', dur: 430, stops: 1, via: 'DOH' }, back: { dep: '14:20', dur: 445, stops: 1, via: 'DOH' }, price: 412000, bag: 30, cabin: 7, seat: 'free', meal: true },
  { air: 'royal-jordanian', out: { dep: '19:20', dur: 350, stops: 1, via: 'AMM' }, back: { dep: '10:40', dur: 365, stops: 1, via: 'AMM' }, price: 287000, bag: 23, cabin: 7, seat: 'free', meal: true },
  { air: 'fly-baghdad', out: { dep: '21:45', dur: 195, stops: 0, via: '' }, back: { dep: '02:30', dur: 190, stops: 0, via: '' }, price: 262000, bag: 23, cabin: 7, seat: 'fee', meal: false },
  { air: 'emirates', out: { dep: '00:40', dur: 520, stops: 1, via: 'DXB' }, back: { dep: '22:15', dur: 505, stops: 1, via: 'DXB' }, price: 455000, bag: 30, cabin: 10, seat: 'free', meal: true },
]

/** Amenity keys map to icons and words on the page. */
export type Amenity = 'wifi' | 'pool' | 'parking' | 'food' | 'family' | 'gym'
/**
 * at = where the hotel sits from the city centre, in km [east, north] (demo positions for the map).
 * x, y = the same spot in % on the flat fallback map, used when the live map can't load.
 */
/** price = room per night before taxes; tax = taxes and fees in % of the room price (shown up front, always added). */
export type SampleHotel = { stars: 3 | 4 | 5; score: number; reviews: number; price: number; tax: number; free: boolean; bf: boolean; at: [number, number]; x: number; y: number; amen: Amenity[] }

export const sampleHotels: SampleHotel[] = [
  { stars: 5, score: 9.2, reviews: 1840, price: 185000, tax: 12, free: true, bf: true, at: [-0.24, 0.72], x: 46, y: 38, amen: ['wifi', 'pool', 'gym', 'food'] },
  { stars: 4, score: 8.7, reviews: 962, price: 112000, tax: 10, free: true, bf: false, at: [0.72, -0.12], x: 62, y: 52, amen: ['wifi', 'parking', 'food'] },
  { stars: 3, score: 8.1, reviews: 431, price: 68000, tax: 8, free: false, bf: true, at: [-1.56, -0.84], x: 24, y: 64, amen: ['wifi', 'family'] },
  { stars: 4, score: 9.0, reviews: 1215, price: 135000, tax: 10, free: false, bf: true, at: [0.3, 1.32], x: 55, y: 28, amen: ['wifi', 'gym', 'food', 'family'] },
  { stars: 5, score: 8.8, reviews: 2307, price: 240000, tax: 12, free: true, bf: true, at: [1.32, 0.96], x: 72, y: 34, amen: ['wifi', 'pool', 'parking', 'gym'] },
  { stars: 3, score: 7.6, reviews: 288, price: 54000, tax: 8, free: true, bf: false, at: [-1.92, 0.48], x: 18, y: 42, amen: ['wifi'] },
  { stars: 4, score: 8.4, reviews: 744, price: 98000, tax: 10, free: true, bf: true, at: [-0.72, -1.44], x: 38, y: 74, amen: ['wifi', 'parking', 'family'] },
  { stars: 5, score: 9.4, reviews: 3105, price: 310000, tax: 15, free: false, bf: true, at: [-0.06, 0.18], x: 49, y: 47, amen: ['wifi', 'pool', 'gym', 'food', 'parking'] },
]

/**
 * Demo map centre of each hotel destination, as [longitude, latitude]. Picked a little inland so the
 * sample hotels around it stay on land. Add a line here when a new destination is added.
 */
export const hotelCityCentres: Record<string, [number, number]> = {
  IST: [28.982, 41.052],
  DXB: [55.274, 25.197],
  CAI: [31.25, 30.052],
  BEY: [35.51, 33.88],
  AMM: [35.928, 31.955],
  DOH: [51.505, 25.275],
  TBS: [44.8, 41.7],
  GYD: [49.86, 40.38],
  KUL: [101.705, 3.15],
  AQJ: [35.48, 30.325],
  DPS: [115.217, -8.655],
  LHR: [-0.128, 51.512],
  IKA: [51.39, 35.7],
  BAH: [50.575, 26.215],
  BKK: [100.53, 13.745],
  MLE: [73.51, 4.175],
}

/** Distance from the city centre in km, rounded to 0.1. */
export const kmFromCentre = (at: [number, number]) => Math.max(0.1, Math.round(Math.hypot(at[0], at[1]) * 10) / 10)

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

/**
 * Regional and multi-country eSIM plans (sample prices in IQD, Dec 18 2026). Keys are region codes from
 * src/data/esim-destinations.ts (REGIONS, GLOBAL); which countries each covers lives there. A region shows on
 * /services/esim/regional and in the trip picker only when it has plans here.
 */
export const regionalPlans: Record<string, SamplePlan[]> = {
  EU: [
    { gb: 3, days: 7, price: 18000 },
    { gb: 5, days: 15, price: 25000 },
    { gb: 10, days: 30, price: 39000 },
    { gb: 20, days: 30, price: 59000 },
    { gb: 0, days: 15, price: 89000 },
  ],
  GCC: [
    { gb: 3, days: 7, price: 15000 },
    { gb: 5, days: 15, price: 21000 },
    { gb: 10, days: 30, price: 34000 },
    { gb: 0, days: 15, price: 79000 },
  ],
  MENA: [
    { gb: 3, days: 7, price: 17000 },
    { gb: 5, days: 15, price: 24000 },
    { gb: 10, days: 30, price: 37000 },
    { gb: 20, days: 30, price: 57000 },
  ],
  CAU: [
    { gb: 3, days: 7, price: 14000 },
    { gb: 5, days: 15, price: 20000 },
    { gb: 10, days: 30, price: 32000 },
  ],
  ASIA: [
    { gb: 3, days: 7, price: 16000 },
    { gb: 5, days: 15, price: 23000 },
    { gb: 10, days: 30, price: 36000 },
    { gb: 20, days: 30, price: 55000 },
  ],
  AFRICA: [
    { gb: 3, days: 7, price: 20000 },
    { gb: 5, days: 15, price: 28000 },
    { gb: 10, days: 30, price: 44000 },
  ],
  AMERICAS: [
    { gb: 3, days: 7, price: 19000 },
    { gb: 5, days: 15, price: 27000 },
    { gb: 10, days: 30, price: 42000 },
    { gb: 20, days: 30, price: 62000 },
  ],
  GLOBAL: [
    { gb: 1, days: 7, price: 15000 },
    { gb: 3, days: 15, price: 29000 },
    { gb: 5, days: 30, price: 45000 },
    { gb: 10, days: 30, price: 69000 },
  ],
}

/**
 * Every eSIM plan on sale, in the order of its address (/esim/plan/<n>, plan=<n> at checkout): the plans for one
 * country first (`region` is ''), then each region's. Results, plan page, checkout and receipt all read this list.
 */
export type EsimPlan = SamplePlan & { region: string }
export const esimPlans: EsimPlan[] = [
  ...samplePlans.map((p) => ({ ...p, region: '' })),
  ...Object.entries(regionalPlans).flatMap(([region, plans]) => plans.map((p) => ({ ...p, region }))),
]
/** The number in a plan's address. A size that isn't on sale stops the build. */
export function esimPlanId(region: string, gb: number, days: number): number {
  const i = esimPlans.findIndex((p) => p.region === region && p.gb === gb && p.days === days)
  if (i < 0) throw new Error(`No ${gb} GB / ${days} days eSIM plan${region && ` for ${region}`} in search-sample.ts`)
  return i + 1
}

/** Data sizes offered in the eSIM builder (0 = unlimited) and how far one day goes. */
export { PLAN_SIZES as esimDataSteps } from './esim-data-usage'
export const esimMaxDays = 30

/** Hotels on the results page (price per night). */

/** The sample trip on the checkout: travellers, flight price per person, hotel price per night and nights. */
export const sampleTrip = { pax: 2, flightEach: 298000, hotelNight: 112000, nights: 4 }

/**
 * "Complete your trip" (detail pages): what is offered beside a pick. Sample rules until the booking API:
 * the eSIM is the cheapest plan that lasts the trip with at least `esimMinGb` (or unlimited), and a one-way
 * flight gets a hotel for `onewayNights` nights.
 */
export const tripBundle = { esimMinGb: 3, onewayNights: 7, guestsPerRoom: 2 }
