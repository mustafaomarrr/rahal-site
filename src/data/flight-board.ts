/**
 * Baghdad airport arrivals and departures (src/components/astro/FlightWidget.astro).
 *
 * The flights below are SAMPLES for the design, and the widget says so. They are written as minutes from now, so the
 * times, countdowns and statuses always agree with the clock. How a real feed replaces them (see FLIGHT_BOARD.feed):
 *  1. A small server function (for example /api/flight-board on Vercel) asks one flight-data provider for the
 *     airport's board every few minutes, keeps the answer in a cache, and maps it to the FlightBoardFeed shape
 *     below: airline codes to site.json airline ids, airport codes to src/data/places.ts codes (anything unknown
 *     keeps the feed's own name), and the provider's statuses to FlightStatus. Visitors never call the provider.
 *  2. Set `feed` to that address and `sample` to false. The widget swaps in the feed's flights and turns "late"
 *     (no statuses or countdown, times as scheduled, a line saying so) once the feed is older than `staleAfterMin`,
 *     or when it can't be reached.
 *
 *  - on: show it on the flights page
 *  - airport: the airport it is for (a code from src/data/places.ts)
 *  - max: how many flights show at once in each row (one wide photo, the rest slim)
 *  - sample: true while the flights are made up (shows the sample note)
 *  - feed: address of the cached feed (null: no feed yet, sample flights only)
 *  - staleAfterMin: minutes after which the feed counts as late
 */
export const FLIGHT_BOARD = { on: false, airport: 'BGW', max: 5, sample: true, feed: null as string | null, staleAfterMin: 30 }

/**
 * Where the landmark sits across each city's photo (0 = left edge, 1 = right edge), so a slim photo still shows it.
 * The photos themselves are in src/data/photos.ts; a city that isn't here uses the middle.
 */
export const PHOTO_FOCUS: Record<string, number> = { IST: 0.36, DXB: 0.48, CAI: 0.55, BEY: 0.25, AMM: 0.87, DOH: 0.84, TBS: 0.7, GYD: 0.37 }

/** Departures and arrivals have their own statuses, so "baggage" can only ever show on a flight that landed here. */
export type DepStatus = 'onTime' | 'boarding' | 'gateClosed' | 'delayed' | 'departed' | 'cancelled'
export type ArrStatus = 'onTime' | 'delayed' | 'landed' | 'baggage' | 'cancelled'
export type FlightStatus = DepStatus | ArrStatus

interface FlightBase {
  /** An airline id from site.json partners.airlines (for its logo and name) */
  airline: string
  /** Flight number as the airline writes it */
  code: string
  /** The other end of the flight: a place code from src/data/places.ts (city or airport) */
  place: string
  /** A feed's own name for a place that isn't in places.ts yet (shown as is) */
  placeName?: string
  /** Gate and terminal at Baghdad, when known */
  gate?: string
  terminal?: string
}
export type FlightRow = FlightBase & {
  /** Scheduled time (ISO, with its zone) */
  at: string
  /** New time when it moved (the scheduled one shows struck through) */
  newAt?: string
} & ({ kind: 'dep'; status: DepStatus } | { kind: 'arr'; status: ArrStatus })

/** What the feed function returns. `updatedAt` is when the provider last answered (ISO time). */
export interface FlightBoardFeed { updatedAt: string; flights: FlightRow[] }

/** A sample flight: `in` = minutes from now, `late` = how many of those are delay. */
export type SampleFlight = FlightBase & { kind: 'dep' | 'arr'; in: number; late?: number; cancelled?: true }

export const FLIGHT_BOARD_SAMPLE: SampleFlight[] = [
  { kind: 'dep', in: 35, airline: 'middle-east-airlines', code: 'ME 322', place: 'BEY', gate: '12', terminal: '1' },
  { kind: 'dep', in: 75, late: 30, airline: 'flydubai', code: 'FZ 216', place: 'DXB', gate: '15', terminal: '1' },
  { kind: 'dep', in: 95, airline: 'turkish-airlines', code: 'TK 789', place: 'IST', gate: '9', terminal: '1' },
  { kind: 'dep', in: 120, airline: 'royal-jordanian', code: 'RJ 813', place: 'AMM', gate: '11', terminal: '1' },
  { kind: 'dep', in: 145, airline: 'qatar-airways', code: 'QR 457', place: 'DOH', gate: '14', terminal: '1' },
  { kind: 'dep', in: 190, airline: 'egyptair', code: 'MS 619', place: 'CAI', gate: '10', terminal: '1' },
  { kind: 'dep', in: 225, airline: 'azerbaijan-airlines', code: 'J2 132', place: 'GYD', terminal: '1', cancelled: true },
  { kind: 'dep', in: 255, airline: 'iraqi-airways', code: 'IA 231', place: 'TBS', gate: '6', terminal: '1' },
  { kind: 'arr', in: -20, airline: 'emirates', code: 'EK 943', place: 'DXB', terminal: '1' },
  { kind: 'arr', in: 20, late: 15, airline: 'pegasus', code: 'PC 516', place: 'IST', terminal: '1' },
  { kind: 'arr', in: 65, airline: 'qatar-airways', code: 'QR 456', place: 'DOH', terminal: '1' },
  { kind: 'arr', in: 100, airline: 'middle-east-airlines', code: 'ME 321', place: 'BEY', terminal: '1' },
  { kind: 'arr', in: 140, airline: 'royal-jordanian', code: 'RJ 812', place: 'AMM', terminal: '1' },
  { kind: 'arr', in: 185, airline: 'egyptair', code: 'MS 618', place: 'CAI', terminal: '1' },
  { kind: 'arr', in: 240, airline: 'iraqi-airways', code: 'IA 232', place: 'TBS', terminal: '1' },
]
