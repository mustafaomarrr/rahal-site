/**
 * Aqsati (instalments) maths, one rule for every page: results cards, detail pages, the trip bundle and
 * checkout, so the monthly price never differs between them. Lengths and rounding live in src/data/payments.ts.
 * Rule (checkout's): each part is the amount left ÷ the parts left, rounded up to INSTALMENT_ROUND; the last part
 * takes what is left, so the parts add up to the total exactly.
 */
import { INSTALMENT_MONTHS, INSTALMENT_ROUND } from '../data/payments'

/** The plan shown on cards ("3 × …"): the first length in the data file. */
export const SHOWN_MONTHS: number = INSTALMENT_MONTHS[0]
/** The longest plan, for "from … a month". */
export const LONGEST_MONTHS: number = Math.max(...INSTALMENT_MONTHS)

export const roundUp = (n: number) => Math.ceil(n / INSTALMENT_ROUND) * INSTALMENT_ROUND

/** The first (and largest) monthly part of `total` over `months`: the figure every page shows. */
export const monthlyPart = (total: number, months: number = SHOWN_MONTHS) => Math.min(total, roundUp(total / months))

/** Every part of `total` over `months`, adding up to the total. */
export function instalments(total: number, months: number): number[] {
  const out: number[] = []
  let left = total
  for (let i = 0; i < months; i++) {
    const amt = i === months - 1 ? left : Math.min(left, roundUp(left / (months - i)))
    out.push(amt)
    left -= amt
  }
  return out
}
