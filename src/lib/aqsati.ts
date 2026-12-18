/**
 * Aqsati (instalments) maths, shared by the checkout and the /aqsati calculator so both always agree.
 * Each payment is rounded up to the next 250 IQD; the last payment takes what is left, so the parts add up to the
 * total exactly. Example only: the real schedule comes from the payment provider at checkout.
 */
export const AQSATI_ROUND = 250

export const roundUp = (n: number) => Math.ceil(n / AQSATI_ROUND) * AQSATI_ROUND

/** The payments for `total` IQD over `months` months, first payment first. */
export function instalments(total: number, months: number): number[] {
  const out: number[] = []
  let left = Math.max(0, Math.round(total))
  for (let i = 0; i < months; i++) {
    const amt = i === months - 1 ? left : Math.min(left, roundUp(left / (months - i)))
    out.push(amt)
    left -= amt
  }
  return out
}
