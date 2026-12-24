/**
 * How people can pay, in one place. The checkout, the homepage instalments block and the payments page read it.
 *
 *  - Instalment lengths: edit INSTALMENT_MONTHS (live rahal.net offers 3, 5 or 10 months). The first one is
 *    the plan shown on cards ("3 × …"); each part is rounded up to INSTALMENT_ROUND dinars, the last part
 *    takes what is left so the parts add up to the total (src/lib/aqsati.ts does the maths for every page).
 *  - Payment methods: order here = order on the checkout; `on: false` hides one everywhere on the site (Dec 25 2026: the
 *    user keeps SuperQi, in full or in Aqsati's instalments, as in Rahal's app). Turning one back on brings back its lines, pages and help
 *    answers; `card` also needs its form and code step back (patches/payment-card-and-code.patch). Names and lines per
 *    language are in src/data/glossary.ts, matched by `id`.
 */
export const INSTALMENT_MONTHS = [3, 5, 10] as const
export const INSTALMENT_ROUND = 250

export const PAYMENT_METHODS = [
  { id: 'card', on: false },
  { id: 'superqi', on: true },
  { id: 'zaincash', on: false },
  { id: 'fib', on: false },
  { id: 'aqsati', on: true },
] as const

/** Whether a way to pay is on; payOn('aqsati') is the switch for every "or in instalments" line. */
export const payOn = (id: (typeof PAYMENT_METHODS)[number]['id']) => PAYMENT_METHODS.some((m) => m.id === id && m.on)

/** The methods that are on, in order, joined with their words for this language. */
export const paymentMethods = <T extends { id: string }>(words: readonly T[]) =>
  PAYMENT_METHODS.filter((m) => m.on).flatMap((m) => {
    const w = words.find((x) => x.id === m.id)
    return w ? [w] : []
  })
