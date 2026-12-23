/**
 * Account area set-up (design pass Dec 18 2026), Booking.com / Airbnb pattern: saved travellers, settings and sign-out.
 * Demo only: everything is kept in this browser (localStorage), nothing is sent. A saved traveller holds the
 * name as on the travel document, title, nationality, document type and an optional date of birth. It never holds
 * the document number or its expiry: checkout asks for those on each booking.
 * Add a nationality, document type, currency or notification here; the account page and checkout read this list.
 */

/** localStorage key for saved travellers and settings; sessionStorage key the sign-in demo sets. */
export const ACCOUNT_KEY = 'rahal-demo-account'
export const PHONE_KEY = 'rahal-demo-phone'

/** Nationalities offered (codes from glossary `countries`); the first is the default. */
export const NATIONALITIES = ['IQ', 'TR', 'AE', 'EG', 'LB', 'JO', 'QA', 'GE', 'AZ', 'MY', 'TH'] as const

/** Travel document types a saved traveller can carry. */
export const DOC_TYPES = ['passport', 'nationalId'] as const

/** Currency display choices. Prices are charged in IQD; the choice is stored only. */
export const CURRENCIES = ['IQD', 'USD'] as const

/** Notification switches (demo: nothing is sent). `on` is the starting state. */
export const NOTIFICATIONS = [
  { id: 'trip', on: true },
  { id: 'deals', on: false },
  { id: 'prices', on: false },
] as const

/** How many travellers one browser can keep. */
export const MAX_SAVED = 9

export type NotifyId = (typeof NOTIFICATIONS)[number]['id']
export type SavedTraveller = {
  id: string
  title: 'mr' | 'mrs'
  first: string
  last: string
  nat: (typeof NATIONALITIES)[number]
  doc: (typeof DOC_TYPES)[number]
  dob?: string
}
export type AccountData = {
  travellers: SavedTraveller[]
  currency: (typeof CURRENCIES)[number]
  notify: Record<NotifyId, boolean>
}
