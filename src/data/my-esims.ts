/**
 * My eSIMs (Dec 18 2026), shown as a tab inside My bookings. Design preview only: every eSIM, usage figure,
 * reference and code here is a sample; nothing is loaded from an account and nothing is installed or charged.
 * - Add an eSIM: one entry in MY_ESIMS (country code, plan size, usage, days) + nothing else; names and copy
 *   come from the country list and src/i18n/pages/my-esims.ts.
 * - `gb: 0` means unlimited. `daysLeft` counts from the day the eSIM first connected abroad.
 * - LOW_DATA_SHARE is when the bar turns to "low" and the reminder banner shows (share of the plan left).
 * - Top-up plans are the same sample sizes the country pages use (src/data/esim-country-pages.ts).
 */
export type MyEsimStatus = 'notInstalled' | 'active' | 'expired'

export interface MyEsim {
  id: string
  /** ISO country code, or a region id from esim-destinations. */
  country: string
  ref: string
  status: MyEsimStatus
  gb: number
  usedGb: number
  days: number
  daysLeft: number
  /** Sample install details. A real eSIM gets these from the provider after payment. */
  smdp: string
  code: string
}

export const LOW_DATA_SHARE = 0.2

/** Show the low-data reminder banner (demo only; in the app it would be a notification). */
export const LOW_DATA_REMINDER = true

export const MY_ESIMS: MyEsim[] = [
  { id: 'tr', country: 'TR', ref: 'RH-E5M2TR', status: 'active', gb: 3, usedGb: 2.55, days: 15, daysLeft: 9, smdp: 'smdp.sample.invalid', code: 'SAMPLE-TR00-0000-0000' },
  { id: 'ae', country: 'AE', ref: 'RH-7AE3KQ', status: 'notInstalled', gb: 5, usedGb: 0, days: 30, daysLeft: 30, smdp: 'smdp.sample.invalid', code: 'SAMPLE-AE00-0000-0000' },
  { id: 'ge', country: 'GE', ref: 'RH-2GE8PX', status: 'expired', gb: 10, usedGb: 7.4, days: 30, daysLeft: 0, smdp: 'smdp.sample.invalid', code: 'SAMPLE-GE00-0000-0000' },
]
