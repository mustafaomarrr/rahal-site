/**
 * Trust strip under the homepage search (Dec 17 2026): short, true facts that answer "can I trust this site?"
 * right before the visitor picks a deal (Booking/Expedia/Klook all show one near search).
 * Every line is copy that already lives on the site (footer, payments page, app section), in ar/en/ku.
 * Switch the whole strip or one item off with `on`, and reorder by moving lines.
 * Each claim was checked on the live rahal.net on Dec 17 2026 (`source`). If a claim stops being true,
 * set its `on` to false. Note: the 0% covers instalment fees only, not taxes or supplier fees.
 */
import { payOn } from './payments'

export type TrustItemId = 'iata' | 'superqi' | 'instalments' | 'dinar'

export const TRUST_STRIP: { on: boolean; items: { id: TrustItemId; on: boolean; source: string }[] } = {
  on: true,
  items: [
    { id: 'iata', on: true, source: 'rahal.net logo text: "وكيل معتمد من IATA"' },
    { id: 'superqi', on: true, source: 'rahal.net footer and blog: Rahal service inside the SuperQi app' },
    { id: 'instalments', on: payOn('aqsati'), source: 'rahal.net/blog/installments-with-zero-fees: "تقسيط بسعر الكاش (0% رسوم)"' },
    { id: 'dinar', on: true, source: 'rahal.net/services/flights description: "local Iraqi Dinar payment"' },
  ],
}
