/**
 * What My bookings shows: a kind of booking (the big tabs; '' is all of them) and a list (current, past, requests,
 * drafts). It lives in the page's address (?kind=flight&tab=past), so Back, a refresh and the language links keep it.
 */
export const BOOKING_KINDS = ['flight', 'hotel', 'visa', 'esim'] as const
export const BOOKING_LISTS = ['current', 'past', 'requests', 'drafts'] as const
export type BookingKind = (typeof BOOKING_KINDS)[number]
export type BookingList = (typeof BOOKING_LISTS)[number]
export type BookingsView = { kind: BookingKind | ''; list: BookingList }

export function readView(search: string): BookingsView {
  const q = new URLSearchParams(search)
  const tab = q.get('tab')
  // Older links: eSIMs used to be a list of their own (?tab=esims).
  if (tab === 'esims') return { kind: 'esim', list: 'current' }
  return {
    kind: BOOKING_KINDS.find((k) => k === q.get('kind')) ?? '',
    list: BOOKING_LISTS.find((l) => l === tab) ?? 'current',
  }
}

/** The query for a view. Everything else in it stays; the starting view (all, current) adds nothing. */
export function writeView(search: string, { kind, list }: BookingsView): string {
  const q = new URLSearchParams(search)
  if (kind) q.set('kind', kind)
  else q.delete('kind')
  if (list === 'current') q.delete('tab')
  else q.set('tab', list)
  const s = q.toString()
  return s ? `?${s}` : ''
}
