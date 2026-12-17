/**
 * /facts: a short, plain-language page of facts about Rahal that people and AI search tools can quote (Dec 17 2026).
 * Every answer is copy that already lives on the site and was checked on the live rahal.net (`source`).
 * Turn the page off with `on`, one answer off with its `on`, and reorder by moving lines. Update `checked`
 * whenever the facts are checked again on rahal.net.
 */
export type FactId = 'what' | 'book' | 'pay' | 'esim' | 'numbers' | 'contact'

export const FACTS_PAGE: { on: boolean; checked: string; items: { id: FactId; on: boolean; source: string }[] } = {
  on: true,
  checked: '2026-12-17',
  items: [
    { id: 'what', on: true, source: 'rahal.net/about, footer (IATA, SuperQi)' },
    { id: 'book', on: true, source: 'rahal.net/services' },
    { id: 'pay', on: true, source: 'rahal.net/blog/installments-with-zero-fees, rahal.net/services/payments' },
    { id: 'esim', on: true, source: 'rahal.net/services/esim' },
    { id: 'numbers', on: true, source: 'rahal.net homepage numbers (values in src/data/site-numbers.ts)' },
    { id: 'contact', on: true, source: 'rahal.net footer: phone, email, Baghdad' },
  ],
}

