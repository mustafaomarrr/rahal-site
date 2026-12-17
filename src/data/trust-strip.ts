/**
 * Trust strip under the homepage search (Dec 17 2026): short, true facts that answer "can I trust this site?"
 * right before the visitor picks a deal (Booking/Expedia/Klook all show one near search).
 * Every line is copy that already lives on the site (footer, payments page, app section), in ar/en/ku.
 * Switch the whole strip or one item off with `on`, and reorder by moving lines.
 */
export type TrustItemId = 'iata' | 'superqi' | 'instalments' | 'dinar'

export const TRUST_STRIP: { on: boolean; items: { id: TrustItemId; on: boolean }[] } = {
  on: true,
  items: [
    { id: 'iata', on: true },
    { id: 'superqi', on: true },
    { id: 'instalments', on: true },
    { id: 'dinar', on: true },
  ],
}
