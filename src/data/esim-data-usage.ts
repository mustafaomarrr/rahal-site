/**
 * "How much data do I need?" figures (Dec 17 2026). Rahal can change any number here; the helper on
 * /services/esim and /services/esim/data reads only this file.
 *
 * - USAGE: rough data use of one hour of each activity, in MB. Starting figures are rounded from what the big
 *   travel eSIM sellers publish (Dec 2026): Airalo's "How much data do I need when I travel" (Maps 3-5 MB/h,
 *   WhatsApp ~50 MB/h, Instagram 600 MB/h, TikTok 840 MB/h, video calls 200-300 MB/h, YouTube SD ~500 MB/h,
 *   browsing ~50 MB/h) and Saily's data usage calculator (navigation 10 MB/h, messaging 4 MB/h, social 150 MB/h).
 *   Where they differ, the higher figure is used so travellers don't run out.
 * - HOURS: the hour steps a traveller can pick for each activity, per day.
 * - PRESETS: the three quick profiles at the top (hours per day for each activity).
 * - PLAN_SIZES: plan sizes the helper can suggest, smallest first, in GB. 0 = unlimited and is suggested when the
 *   estimate is bigger than every other size. Keep in step with the plans Rahal sells (same list as the
 *   eSIM results page builder).
 * - HEADROOM: extra margin on the estimate (0.15 = 15%) for app updates, photo backups and the odd surprise.
 */

/** Plan sizes in GB, smallest first. 0 = unlimited (always last). */
export const PLAN_SIZES = [1, 3, 5, 10, 20, 0] as const

export const HEADROOM = 0.15

/** Trip length limits for the stepper (days). */
export const TRIP_DAYS = { min: 1, max: 30, start: 7 } as const

export type ActivityId = 'maps' | 'messaging' | 'browsing' | 'social' | 'calls' | 'streaming'

/** Icon names come from src/lib/icons.ts. Order here is the order on screen. */
export const USAGE: { id: ActivityId; mbPerHour: number; icon: 'place' | 'chat' | 'globe' | 'heart' | 'phone' | 'play' }[] = [
  { id: 'maps', mbPerHour: 10, icon: 'place' },
  { id: 'messaging', mbPerHour: 50, icon: 'chat' },
  { id: 'browsing', mbPerHour: 50, icon: 'globe' },
  { id: 'social', mbPerHour: 600, icon: 'heart' },
  { id: 'calls', mbPerHour: 300, icon: 'phone' },
  { id: 'streaming', mbPerHour: 500, icon: 'play' },
]

/** Hours per day a traveller can pick for each activity. */
export const HOURS = [0, 0.5, 1, 2, 3] as const

export type PresetId = 'light' | 'normal' | 'heavy'

/** Quick profiles: hours per day for each activity. The helper opens on `normal`. */
export const PRESETS: Record<PresetId, Record<ActivityId, (typeof HOURS)[number]>> = {
  light: { maps: 1, messaging: 1, browsing: 0.5, social: 0.5, calls: 0, streaming: 0 },
  normal: { maps: 2, messaging: 1, browsing: 1, social: 1, calls: 0.5, streaming: 0 },
  heavy: { maps: 2, messaging: 2, browsing: 1, social: 2, calls: 1, streaming: 1 },
}
export const START_PRESET: PresetId = 'normal'
