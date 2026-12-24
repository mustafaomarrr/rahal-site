/**
 * What My bookings → Manage booking shows for one booking: the change and cancel rules in words, which
 * requests can be made, the receipt and the calendar events. Used at build time for the sample bookings and
 * in the browser for the booking just made at checkout, so both read the same rules (src/data/booking-rules.ts).
 */
import { receiptRows, rulesFor, type BookingFacts } from '../data/booking-rules'
import { hotelPolicy } from '../data/detail-sample'
import type { bookings } from '../i18n/pages/bookings'

/** `noRefund` is the hotel page's own sentence for a rate that gives nothing back (detail.ts, hotel.cancelNo). */
export type ManageCopy = (typeof bookings)['ar']['manage'] & { noRefund: string }
export type Tab = 'current' | 'past' | 'requests' | 'drafts'
export type ManageInput = Omit<BookingFacts, 'paid'> & {
  ref: string
  title: string
  sub: string
  tab: Tab
  status: 'issued' | 'confirmed' | 'pending' | 'cancelled' | 'draft'
  end?: string | null
  method?: string
  booked?: string
  aqsati?: string
}
export type ManageData = {
  ref: string
  kind: BookingFacts['kind']
  title: string
  sub: string
  note: string
  rules: string[]
  canChange: boolean
  canCancel: boolean
  twoDates: boolean
  start: string | null
  end: string | null
  changeFee: string
  refund: { early: string; late: string; deadline: string | null } | null
  receipt: { rows: [string, string][]; total: string; issued: string; method: string; extra: string } | null
  cal: { title: string; from: string; to: string }[]
}
export type Fmt = { money: (n: number) => string; date: (iso: string) => string; num: (n: number) => string }

const fill = (t: string, v: Record<string, string>) => t.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '')
const addDays = (iso: string, n: number) => {
  const [y, m, d] = iso.split('-').map(Number)
  const x = new Date(y, m - 1, d + n)
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`
}

export function manageData(b: ManageInput, m: ManageCopy, f: Fmt): ManageData {
  const live = b.tab === 'current' && b.status !== 'cancelled'
  const paid = b.status !== 'pending' && b.status !== 'draft'
  const r = rulesFor({ ...b, paid })
  const date = r.deadline ? f.date(r.deadline) : ''
  const v = { fee: f.money(r.cancelFee), refund: f.money(r.refund), date }
  const rules: string[] = []
  // A hotel booking without dates (shouldn't happen) gets no rule lines rather than a sentence with a gap.
  if (r.cancel === 'noRefund') {
    if (live) rules.push(m.noRefund)
  } else if (live && r.cancel !== 'ask' && !(b.kind === 'hotel' && paid && !r.deadline)) {
    if (paid) rules.push(fill(m.change[r.change], { fee: f.money(r.changeFee), date }))
    rules.push(fill(m.cancel[r.cancel], v))
  }
  if (rules.length && b.kind === 'hotel') rules.push(fill(m.times, { in: hotelPolicy.checkIn, out: hotelPolicy.checkOut }))

  const note = b.status === 'cancelled' ? m.cancelledNote : b.tab === 'past' ? m.pastNote : b.status === 'pending' ? m.pendingNote : ''
  // A visa has one line, named like its card.
  const rows = b.kind === 'visa' ? [[b.sub, f.money(b.price)] as [string, string]] : receiptRows({ ...b, kind: b.kind, paid }).map(([k, n]): [string, string] => [fill(m.rc.rows[k as keyof ManageCopy['rc']['rows']], { n: f.num(b.nights ?? 1) }), f.money(n)])
  const receipt = paid && b.status !== 'cancelled'
    ? { rows, total: f.money(b.price), issued: b.booked ? f.date(b.booked) : '', method: b.method ?? '', extra: b.aqsati ?? '' }
    : null

  // Calendar: all-day events; a hotel stay ends on the check-out day (the end of an all-day event is not included).
  const cal: ManageData['cal'] = []
  if (live && paid && b.start) {
    if (b.kind === 'flight') {
      cal.push({ title: `${m.cal.out} · ${b.title}`, from: b.start, to: addDays(b.start, 1) })
      if (b.end) cal.push({ title: `${m.cal.back} · ${b.title}`, from: b.end, to: addDays(b.end, 1) })
    }
    if (b.kind === 'hotel') cal.push({ title: `${m.cal.stay} · ${b.title}`, from: b.start, to: b.end ?? addDays(b.start, 1) })
  }

  return {
    ref: b.ref,
    kind: b.kind,
    title: b.title,
    sub: b.sub,
    note,
    rules,
    canChange: live && paid && ['fee', 'free', 'hotel'].includes(r.change),
    canCancel: live,
    twoDates: b.kind === 'hotel' || !!b.end,
    start: b.start ?? null,
    end: b.end ?? null,
    changeFee: r.changeFee ? f.money(r.changeFee) : '',
    refund: live && paid && r.cancel !== 'ask' ? { early: f.money(r.refundEarly), late: f.money(r.refund), deadline: r.deadline } : null,
    receipt,
    cal,
  }
}
