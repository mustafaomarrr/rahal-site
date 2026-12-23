/**
 * Baghdad airport board on the homepage (FlightBoard.astro).
 *
 * The flights below are SAMPLES for the design: times, flight numbers and statuses are made up, and the board
 * says so. A real feed can replace FLIGHT_BOARD_SAMPLE later: keep the FlightRow shape (or map the feed to it)
 * and set `sample: false`, which also lets the board show its "live" badge and last-updated time.
 *
 *  - on: show the board on the homepage
 *  - airport: the airport the board is for (a code from src/data/places.ts)
 *  - perPage: rows shown at a time; the rest are a press of the arrows away
 *  - sample: true while the rows are made up (shows the sample note, hides "live")
 */
export const FLIGHT_BOARD = { on: true, airport: 'BGW', perPage: 5, sample: true }

/** What the status pill says. Each has its own icon and words, so it never depends on colour alone. */
export type FlightStatus = 'onTime' | 'boarding' | 'delayed' | 'departed' | 'landed' | 'baggage' | 'cancelled'

export interface FlightRow {
  /** dep = leaves Baghdad, arr = lands in Baghdad */
  kind: 'dep' | 'arr'
  /** Scheduled time at Baghdad, 24-hour "HH:MM" */
  time: string
  /** New time when it moved (shown next to the struck-through scheduled time) */
  expected?: string
  /** An airline id from site.json partners.airlines (for its logo and name) */
  airline: string
  /** Flight number as the airline writes it */
  code: string
  /** The other end of the flight: a place code from src/data/places.ts (city or airport) */
  place: string
  status: FlightStatus
}

export const FLIGHT_BOARD_SAMPLE: FlightRow[] = [
  { kind: 'dep', time: '15:00', airline: 'middle-east-airlines', code: 'ME 322', place: 'BEY', status: 'boarding' },
  { kind: 'dep', time: '15:10', airline: 'iraqi-airways', code: 'IA 947', place: 'EBL', status: 'onTime' },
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
