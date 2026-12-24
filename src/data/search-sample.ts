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

/**
 * Sample hotel offers, by star class (0 = class not known): price of one night in IQD before taxes, taxes and fees in %.
 * The hotels themselves are real (src/data/hotels.ts); src/lib/hotels.ts puts the two together.
 */
export const sampleOffers: Record<0 | 3 | 4 | 5, { prices: number[]; tax: number }> = {
  5: { prices: [185000, 240000, 310000, 205000, 265000, 220000, 290000, 198000], tax: 12 },
  4: { prices: [112000, 135000, 98000, 124000], tax: 10 },
  3: { prices: [68000, 54000, 74000], tax: 8 },
  0: { prices: [112000, 98000, 68000, 84000, 135000, 61000, 104000, 54000], tax: 10 },
}
/** Free cancellation and breakfast, in turn down a city's list. */
export const samplePerks = [
  { free: true, bf: true },
  { free: true, bf: false },
  { free: false, bf: true },
  { free: false, bf: true },
  { free: true, bf: true },
  { free: true, bf: false },
  { free: true, bf: true },
  { free: false, bf: true },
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

/** The sample trip on the checkout: travellers, flight price per person, hotel price per night and nights. */
export const sampleTrip = { pax: 2, flightEach: 298000, hotelNight: 112000, nights: 4 }

/**
 * "Complete your trip" (detail pages): what is offered beside a pick. Sample rules until the booking API:
 * the eSIM is the cheapest plan that lasts the trip with at least `esimMinGb` (or unlimited), and a one-way
 * flight gets a hotel for `onewayNights` nights.
 */
export const tripBundle = { esimMinGb: 3, onewayNights: 7, guestsPerRoom: 2 }
