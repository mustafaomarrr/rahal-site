/** Checks a typed promo code against the list the page carries (src/data/promo-codes.ts). */
import type { PromoCode } from '../data/promo-codes'
import { toLatinDigits } from './digits'

/** The code as it is written on the offer when it runs on `today` ('YYYY-MM-DD'), else null. */
export function findPromo(codes: Record<string, PromoCode>, typed: string, today: string): string | null {
  const code = toLatinDigits(typed).trim().toUpperCase()
  const p = Object.hasOwn(codes, code) ? codes[code] : null
  return p && (!p.from || p.from <= today) && (!p.until || today <= p.until) ? code : null
}

/** What a code takes off: never more than the order itself. */
export const promoOff = (off: number, subtotal: number) => Math.max(0, Math.min(off, subtotal))
