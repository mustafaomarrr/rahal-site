/**
 * How people can pay, in one place. The checkout, the homepage instalments block and the payments page read it.
 *
 *  - Instalment lengths: edit INSTALMENT_MONTHS (live rahal.net offers 3, 5 or 10 months).
 *  - Payment methods: order here = order on the checkout; `on: false` hides one. Names and lines per language
 *    are in src/i18n/pages/account.ts (checkout.pay.methods), matched by `id`.
 */
export const INSTALMENT_MONTHS = [3, 5, 10] as const

export const PAYMENT_METHODS = [
  { id: 'card', on: true },
  { id: 'superqi', on: true },
  { id: 'zaincash', on: true },
  { id: 'fib', on: true },
  { id: 'aqsati', on: true },
] as const

/** The methods that are on, in order, joined with their words for this language. */
export const paymentMethods = <T extends { id: string }>(words: readonly T[]) =>
  PAYMENT_METHODS.filter((m) => m.on).flatMap((m) => {
    const w = words.find((x) => x.id === m.id)
    return w ? [w] : []
  })
