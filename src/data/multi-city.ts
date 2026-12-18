/**
 * Multi-city flight search (Skyscanner, Google Flights): one booking with up to `maxLegs` flights, each with
 * its own from, to and date. The search panel on the flight results page builds it; the results page shows
 * every card as one combined itinerary with times per flight.
 *
 * SAMPLE RULES for the design, until the booking API gives real fares and times:
 *  - A flight's time comes from the distance between the two cities (`at`, below) at `kmh`, plus `groundMin`
 *    for taxiing; a flight with a stop takes `stopFactor` times longer plus `stopMin`.
 *  - A flight's fare is `legShare` of the airline's sample round-trip fare (src/data/search-sample.ts),
 *    scaled by distance against Baghdad to Istanbul, then moved by the same day curve as everything else.
 *  - Add a city: add it to src/data/places.ts and give its [longitude, latitude] here or in src/data/explore.ts.
 */
import { exploreDests, exploreOrigins } from './explore'

export const multiCity = {
  maxLegs: 4,
  minLegs: 2,
  /** Days between flights when a new flight is added. */
  gapDays: 3,
  /** Furthest date people can pick, in days from today. */
  maxDays: 330,
  kmh: 780,
  groundMin: 40,
  stopFactor: 1.6,
  stopMin: 50,
  legShare: 0.52,
  /** Distance scaling is kept between these, so short hops and long hauls stay believable. */
  minScale: 0.6,
  maxScale: 3.2,
}

/** [longitude, latitude] of every place people can fly from or to. */
export const flightCoords: Record<string, [number, number]> = {
  ...Object.fromEntries([...exploreOrigins, ...exploreDests].map((p) => [p.code, p.at])),
  ISU: [45.32, 35.56],
  AQJ: [35.02, 29.61],
}
