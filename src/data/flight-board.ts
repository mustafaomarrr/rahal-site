/**
 * Baghdad airport board on the homepage (FlightBoard.astro).
 *
 * The flights below are SAMPLES for the design: times, flight numbers and statuses are made up, and the board
 * says so. How a real feed replaces them (see FLIGHT_BOARD.feed):
 *  1. A small server function (for example /api/flight-board on Vercel) asks one flight-data provider for the
 *     airport's board every few minutes, keeps the answer in a cache, and maps it to the FlightBoardFeed shape
 *     below: airline codes to site.json airline ids, airport codes to src/data/places.ts codes (anything unknown
 *     keeps the feed's own name), and the provider's statuses to FlightStatus. Visitors never call the provider.
 *  2. Set `feed` to that address and `sample` to false. The board shows the sample rows first, then swaps in the
 *     feed's rows, says when they were last updated, and turns "late" (statuses hidden, times as scheduled, a line
 *     saying so) once the feed is older than `staleAfterMin`, or when it can't be reached.
 *
 *  - on: show the board on the homepage
 *  - airport: the airport the board is for (a code from src/data/places.ts)
 *  - perPage: rows shown at first, and how many more each press of "more flights" adds
 *  - sample: true while the rows are made up (shows the sample note)
 *  - feed: address of the cached feed (null: no feed yet, sample rows only)
 *  - staleAfterMin: minutes after which the feed counts as late
 */
export const FLIGHT_BOARD = { on: true, airport: 'BGW', perPage: 5, sample: true, feed: null as string | null, staleAfterMin: 30 }

/**
 * What a row says about the flight. Each has its own icon and words, so it never depends on colour alone.
 * Departures and arrivals have their own lists, so "baggage" can only ever show on a flight that landed here.
 */
export const DEP_STATUSES = ['onTime', 'boarding', 'gateClosed', 'delayed', 'departed', 'cancelled'] as const
export const ARR_STATUSES = ['onTime', 'delayed', 'landed', 'baggage', 'cancelled'] as const
export type DepStatus = (typeof DEP_STATUSES)[number]
export type ArrStatus = (typeof ARR_STATUSES)[number]
export type FlightStatus = DepStatus | ArrStatus

interface FlightBase {
  /** Scheduled time at Baghdad, 24-hour "HH:MM" */
  time: string
  /** New time when it moved (shown with the scheduled time struck through) */
  expected?: string
  /** An airline id from site.json partners.airlines (for its logo and name) */
  airline: string
  /** Flight number as the airline writes it */
  code: string
  /** The other end of the flight: a place code from src/data/places.ts (city or airport) */
  place: string
  /** A feed's own name for a place that isn't in places.ts yet (shown as is) */
  placeName?: string
  /** Terminal at Baghdad, when the feed has it */
  terminal?: string
}
export type FlightRow = (FlightBase & { kind: 'dep'; status: DepStatus }) | (FlightBase & { kind: 'arr'; status: ArrStatus })

/** What the feed function returns. `updatedAt` is when the provider last answered (ISO time). */
export interface FlightBoardFeed { updatedAt: string; flights: FlightRow[] }

export const FLIGHT_BOARD_SAMPLE: FlightRow[] = [
  { kind: 'dep', time: '15:00', airline: 'middle-east-airlines', code: 'ME 322', place: 'BEY', status: 'boarding', terminal: '1' },
  { kind: 'dep', time: '15:10', airline: 'iraqi-airways', code: 'IA 947', place: 'EBL', status: 'gateClosed', terminal: '1' },
  { kind: 'dep', time: '15:25', expected: '15:55', airline: 'flydubai', code: 'FZ 216', place: 'DXB', status: 'delayed' },
  { kind: 'dep', time: '15:40', airline: 'turkish-airlines', code: 'TK 789', place: 'IST', status: 'onTime' },
  { kind: 'dep', time: '16:05', airline: 'royal-jordanian', code: 'RJ 813', place: 'AMM', status: 'onTime' },
  { kind: 'dep', time: '16:30', airline: 'qatar-airways', code: 'QR 457', place: 'DOH', status: 'onTime' },
  { kind: 'dep', time: '17:15', airline: 'egyptair', code: 'MS 619', place: 'CAI', status: 'onTime' },
  { kind: 'dep', time: '17:50', airline: 'azerbaijan-airlines', code: 'J2 132', place: 'GYD', status: 'cancelled' },
  { kind: 'dep', time: '18:20', airline: 'fly-baghdad', code: 'IF 331', place: 'TBS', status: 'onTime' },
  { kind: 'dep', time: '19:05', airline: 'iraqi-airways', code: 'IA 113', place: 'BSR', status: 'onTime' },
  { kind: 'arr', time: '14:40', airline: 'emirates', code: 'EK 943', place: 'DXB', status: 'baggage' },
  { kind: 'arr', time: '14:55', airline: 'turkish-airlines', code: 'TK 788', place: 'IST', status: 'landed' },
  { kind: 'arr', time: '15:20', expected: '15:35', airline: 'pegasus', code: 'PC 516', place: 'IST', status: 'delayed' },
  { kind: 'arr', time: '15:45', airline: 'iraqi-airways', code: 'IA 948', place: 'EBL', status: 'onTime' },
  { kind: 'arr', time: '16:10', airline: 'qatar-airways', code: 'QR 456', place: 'DOH', status: 'onTime' },
  { kind: 'arr', time: '16:50', airline: 'middle-east-airlines', code: 'ME 321', place: 'BEY', status: 'onTime' },
  { kind: 'arr', time: '17:30', airline: 'royal-jordanian', code: 'RJ 812', place: 'AMM', status: 'onTime' },
  { kind: 'arr', time: '18:15', airline: 'egyptair', code: 'MS 618', place: 'CAI', status: 'onTime' },
  { kind: 'arr', time: '19:40', airline: 'fly-baghdad', code: 'IF 330', place: 'TBS', status: 'onTime' },
]
