/**
 * Sample results for the design (no live prices yet). The results pages and the checkout read these, so a real
 * feed can replace this one file later without touching the pages. Prices are in Iraqi dinars.
 */

/** Flights on the results page. `air` = an airline id from src/data/site.json (partners.airlines). */
export const sampleFlights = [
  { air: 'iraqi-airways', dep: '07:40', dur: 185, stops: 0, via: '', price: 298000 },
  { air: 'turkish-airlines', dep: '03:15', dur: 190, stops: 0, via: '', price: 365000 },
  { air: 'flydubai', dep: '10:05', dur: 395, stops: 1, via: 'DXB', price: 229000 },
  { air: 'pegasus', dep: '13:30', dur: 200, stops: 0, via: '', price: 274000 },
  { air: 'qatar-airways', dep: '16:50', dur: 430, stops: 1, via: 'DOH', price: 412000 },
  { air: 'royal-jordanian', dep: '19:20', dur: 350, stops: 1, via: 'AMM', price: 287000 },
  { air: 'fly-baghdad', dep: '21:45', dur: 195, stops: 0, via: '', price: 262000 },
  { air: 'emirates', dep: '00:40', dur: 520, stops: 1, via: 'DXB', price: 455000 },
]

/** Lowest fare for each day in the price strip above the flight results (7 days). */
export const sampleDayPrices = [312000, 289000, 276000, 229000, 298000, 265000, 341000]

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
export const sampleHotels = [
  { stars: 5, score: 9.2, price: 185000, free: true, bf: true },
  { stars: 4, score: 8.7, price: 112000, free: true, bf: false },
  { stars: 3, score: 8.1, price: 68000, free: false, bf: true },
  { stars: 4, score: 9.0, price: 135000, free: false, bf: true },
  { stars: 5, score: 8.8, price: 240000, free: true, bf: true },
  { stars: 3, score: 7.6, price: 54000, free: true, bf: false },
  { stars: 4, score: 8.4, price: 98000, free: true, bf: true },
  { stars: 5, score: 9.4, price: 310000, free: false, bf: true },
]

/** eSIM plans on the results page. gb 0 = unlimited. */
export const sampleEsimPlans = [
  { gb: 1, days: 7, price: 6000 },
  { gb: 3, days: 7, price: 10000 },
  { gb: 3, days: 15, price: 13000 },
  { gb: 5, days: 30, price: 19000 },
  { gb: 10, days: 30, price: 29000 },
  { gb: 20, days: 30, price: 45000 },
  { gb: 0, days: 7, price: 39000 },
  { gb: 0, days: 15, price: 62000 },
]

/** The sample trip on the checkout: travellers, flight price per person, hotel price per night and nights. */
export const sampleTrip = { pax: 2, flightEach: 298000, hotelNight: 112000, nights: 4 }
