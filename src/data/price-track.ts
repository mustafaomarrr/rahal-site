/**
 * Price tracking (Google Flights "Track prices", Skyscanner price alerts), design only.
 * SAMPLE RULES until the booking API: the price history is made up from the same seeded curve as the results
 * pages (src/lib/price-history.ts), one point every `step` days over the last `days` days, ending at today's
 * sample price. "Low" and "high" are below the `low` or above the `high` share of those points.
 * Tracked flights live only in this browser (localStorage); nothing is sent and no alert goes out.
 */
export const priceTrack = { days: 60, step: 3, low: 0.25, high: 0.75, storageKey: 'rahal-tracked' }
