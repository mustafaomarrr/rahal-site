/**
 * Promo codes checkout accepts: every code of a running offer (src/data/offers.ts, so a code shown on a banner or the
 * offers page always works) plus the ones in EXTRA_CODES. The amounts are SAMPLES in dinars: the most each offer's
 * own text promises. The real discount and its terms come from the booking API later.
 */
import { OFFERS } from './offers'

export type PromoCode = { off: number; from: string | null; until: string | null }

const SAMPLE_OFF: Record<string, number> = { HELLO27: 35000, AHLAN31: 31000, PAYDAY40: 40000, LOYAL40: 40000 }
/** A running code with no amount above. */
const DEFAULT_OFF = 25000
/** Codes that belong to no offer: RAHAL is the design demo's own. */
const EXTRA_CODES: Record<string, PromoCode> = { RAHAL: { off: 25000, from: null, until: null } }

export const promoCodes: Record<string, PromoCode> = {
  ...EXTRA_CODES,
  ...Object.fromEntries(OFFERS.filter((o) => o.running).flatMap((o) => o.codes.map((c) => [c.toUpperCase(), { off: SAMPLE_OFF[c.toUpperCase()] ?? DEFAULT_OFF, from: o.from, until: o.until }]))),
}
