/**
 * Account set-up: saved travellers (page /travellers, picked at checkout), settings and sign-out (page /account).
 * Demo only, nothing is sent. Settings stay in this browser (localStorage). Saved travellers hold passport details, so
 * they stay in the open tab only (sessionStorage) and are gone when it closes. On a real account they belong on the
 * server, encrypted, behind sign-in.
 * Add a nationality, currency or notification here; the account pages and checkout read these lists.
 */

/** localStorage key for settings; sessionStorage keys for saved travellers and for the number the sign-in demo sets. */
export const ACCOUNT_KEY = 'rahal-demo-account'
export const TRAVELLERS_KEY = 'rahal-demo-travellers'
export const PHONE_KEY = 'rahal-demo-phone'

/** Nationalities offered (codes from glossary `countries`); the first is the default. */
export const NATIONALITIES = ['IQ', 'TR', 'AE', 'EG', 'LB', 'JO', 'QA', 'GE', 'AZ', 'MY', 'TH'] as const

/** Currency display choices. Prices are charged in IQD; the choice is stored only. */
export const CURRENCIES = ['IQD', 'USD'] as const

/** Notification switches (demo: nothing is sent). `on` is the starting state. */
export const NOTIFICATIONS = [
  { id: 'trip', on: true },
  { id: 'deals', on: false },
  { id: 'prices', on: false },
] as const

/** How many travellers one account keeps: as many as one booking takes. */
export const MAX_SAVED = 9

export type NotifyId = (typeof NOTIFICATIONS)[number]['id']
/** Dates as yyyy-mm-dd. The passport can wait: a hotel doesn't ask for it, and checkout asks when a flight does. */
export type SavedTraveller = {
  id: string
  title: 'mr' | 'mrs'
  first: string
  last: string
  dob: string
  nat: (typeof NATIONALITIES)[number]
  passport?: string
  expiry?: string
}
export type AccountData = {
  currency: (typeof CURRENCIES)[number]
  notify: Record<NotifyId, boolean>
}

/** Made-up people, so the page and checkout show how it works before anyone types. The passport numbers are not real. */
export const SAMPLE_TRAVELLERS: SavedTraveller[] = [
  { id: 'sample-1', title: 'mr', first: 'ALI', last: 'HASSAN', dob: '1990-04-12', nat: 'IQ', passport: 'A00000001', expiry: '2031-04-12' },
  { id: 'sample-2', title: 'mrs', first: 'ZAINAB', last: 'HASSAN', dob: '1993-09-02', nat: 'IQ', passport: 'A00000002', expiry: '2032-09-02' },
  { id: 'sample-3', title: 'mr', first: 'YOUSIF', last: 'HASSAN', dob: '2018-03-21', nat: 'IQ', passport: 'A00000003', expiry: '2030-03-21' },
]
