/** The line under a saved traveller's name: adult, child or infant today · nationality · the passport's last three. */
import type { SavedTraveller } from '../data/account'
import { ageOn, typeOf, type TravellerType } from '../lib/checks'
import { parseDay } from '../lib/day-price'

type Words = { nat: Record<string, string>; types: Record<TravellerType, string>; w: { passport: string; noPassport: string; expired: string } }

export function travellerMeta(t: SavedTraveller, { nat, types, w }: Words, now = new Date()) {
  const born = parseDay(t.dob)
  const ends = t.expiry ? parseDay(t.expiry) : null
  const doc = !t.passport ? w.noPassport : ends && ends <= now ? w.expired : w.passport.replace('{n}', `\u2066•••${t.passport.slice(-3)}\u2069`)
  return [born ? types[typeOf(ageOn(born, now))] : '', nat[t.nat], doc].filter(Boolean).join(' · ')
}
