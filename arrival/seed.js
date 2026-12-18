/*
 * Made-up travellers for the sandbox, so the dashboard has someone to test with.
 * In production these come from Rahal's backend through POST /api/arrival/purchases.
 * Every name, ICCID and hotel here is invented.
 */
import { registerPurchase } from './engine.js'

const ICC = (n) => '894453853200816' + String(n).padStart(4, '0')

export const DEMO = [
  { n: 1, label: 'مسافر ١ · باقة تركيا', plan: 'تركيا ١٠ جيجا', countries: ['TR'], fly: 0 },
  { n: 2, label: 'مسافر ٢ · باقة الخليج + فندق بدبي', plan: 'الخليج ٥ جيجا', countries: ['AE', 'QA', 'SA', 'JO'], fly: 0,
    hotel: { country: 'AE', city_ar: 'دبي', nights: 4 } },
  { n: 3, label: 'مسافر ٣ · باقة أوروبا (الوجهة مو معروفة)', plan: 'أوروبا ٢٠ جيجا', countries: ['TR', 'DE', 'FR', 'AT', 'IT', 'GB'], fly: 0 },
  { n: 4, label: 'مسافر ٤ · باقة الإمارات', plan: 'الإمارات ٥ جيجا', countries: ['AE'], fly: 0 },
  { n: 5, label: 'مسافر ٥ · باقة جورجيا', plan: 'جورجيا ٣ جيجا', countries: ['GE'], fly: -2 },
  { n: 6, label: 'مسافر ٦ · الشرق الأوسط + فندق بأنطاليا', plan: 'الشرق الأوسط ١٠ جيجا', countries: ['TR', 'JO', 'AE', 'IQ'], fly: 0,
    hotel: { country: 'TR', city_ar: 'أنطاليا', nights: 5 } },
  { n: 7, label: 'مسافر ٧ · باقة الأردن (ما وافق على الرسائل)', plan: 'الأردن ٥ جيجا', countries: ['JO'], fly: 0, optOut: true },
]

const day = (ms) => new Date(ms + 3 * 3600e3).toISOString().slice(0, 10) // Baghdad date

/** Demo trips fly "today" relative to the test event, so the sandbox never goes stale. */
export function refreshDemoTrip(state, iccid, at) {
  const t = state.trips[iccid]
  const u = t && state.users[t.user_id]
  if (!u || !u.demo || t.arrived_at || typeof t.fly_offset_days !== 'number') return
  t.fly_date = day(at + t.fly_offset_days * 24 * 3600e3)
}

export function seedDemo(state, now = Date.now()) {
  for (const d of DEMO) {
    const uid = `demo-${d.n}`
    const flyMs = now + d.fly * 24 * 3600e3
    registerPurchase(state, {
      user: { id: uid, label: d.label, notify_opt_in: !d.optOut, inbox_token: d.optOut ? null : 'sandbox-token', demo: true },
      esim: { iccid: ICC(d.n), plan_name: d.plan, plan_countries: d.countries },
      trip: { fly_date: day(flyMs), fly_offset_days: d.fly },
      orders: d.hotel ? [{
        id: `demo-hotel-${d.n}`, product: 'hotel', country: d.hotel.country, city_ar: d.hotel.city_ar,
        check_in: day(flyMs), check_out: day(flyMs + d.hotel.nights * 24 * 3600e3),
      }] : [],
    })
  }
  state.seededAt = now
  return state
}
