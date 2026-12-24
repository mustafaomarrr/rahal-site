/**
 * Change and cancel rules for My bookings → Manage booking. Design sample like detail-sample.ts: the fees are
 * sample values until airline, hotel and eSIM supplier rules come from the booking API. The rules themselves
 * follow the same data the detail pages show (fare families, hotel free-cancel days), so one change here
 * changes what every page says.
 */
import { fares, hotelPolicy, taxShare, type FareId } from './detail-sample'

/** Sample fees per traveller (IQD). Light and Flex need none: Light can't be changed, Flex is free. */
export const fareFees: Record<FareId, { change: number; cancel: number }> = {
  light: { change: 0, cancel: 0 },
  standard: { change: 50000, cancel: 75000 },
  flex: { change: 0, cancel: 0 },
}
/** Share of a hotel price that is taxes and city fees on the receipt (sample). */
export const hotelTaxShare = 0.1

export type Kind = 'flight' | 'hotel' | 'esim' | 'visa'
export type BookingFacts = { kind: Kind; price: number; paid: boolean; fare?: FareId; pax?: number; nights?: number; start?: string; /** Hotels: false when the rate gives nothing back. */ refundable?: boolean }

/**
 * What can be asked for, and what it costs:
 * change: 'no' (not allowed) | 'fee' | 'free' | 'hotel' (free until the deadline) | 'none' (no dates to change)
 * cancel: 'no' (taxes back only) | 'fee' | 'full' | 'hotel' | 'noRefund' (hotel rate that gives nothing back)
 *         | 'unused' (eSIM, until installed) | 'unpaid' | 'ask' (visa: no published rule yet, the team answers a request)
 * refundEarly is the refund before `deadline` (hotels), refund the one after (or always).
 */
export type Rules = { change: 'no' | 'fee' | 'free' | 'hotel' | 'none'; changeFee: number; cancel: 'no' | 'fee' | 'full' | 'hotel' | 'noRefund' | 'unused' | 'unpaid' | 'ask'; cancelFee: number; refund: number; refundEarly: number; deadline: string | null }

const iso = (x: Date) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`
const round = (n: number) => Math.round(n / 1000) * 1000

export function rulesFor(b: BookingFacts): Rules {
  const base = { changeFee: 0, cancelFee: 0, deadline: null }
  if (!b.paid) return { ...base, change: 'none', cancel: 'unpaid', refund: 0, refundEarly: 0 }
  if (b.kind === 'esim') return { ...base, change: 'none', cancel: 'unused', refund: b.price, refundEarly: b.price }
  if (b.kind === 'visa') return { ...base, change: 'none', cancel: 'ask', refund: 0, refundEarly: 0 }
  if (b.kind === 'hotel') {
    if (b.refundable === false) return { ...base, change: 'none', cancel: 'noRefund', refund: 0, refundEarly: 0 }
    const firstNight = round(b.price / Math.max(1, b.nights ?? 1))
    let deadline: string | null = null
    if (b.start) {
      const [y, m, d] = b.start.split('-').map(Number)
      deadline = iso(new Date(y, m - 1, d - hotelPolicy.freeCancelDays))
    }
    return { change: 'hotel', changeFee: 0, cancel: 'hotel', cancelFee: firstNight, refund: b.price - firstNight, refundEarly: b.price, deadline }
  }
  const f = fares.find((x) => x.id === (b.fare ?? 'standard')) ?? fares[1]
  const pax = Math.max(1, b.pax ?? 1)
  const fee = fareFees[f.id]
  const refund = f.refund === 'full' ? b.price : f.refund === 'fee' ? Math.max(0, b.price - fee.cancel * pax) : round(b.price * taxShare)
  return { ...base, change: f.change, changeFee: fee.change * pax, cancel: f.refund, cancelFee: fee.cancel * pax, refund, refundEarly: refund }
}

/** Receipt lines: [label key, amount]. Taxes are split out the way the checkout breakdown shows them. */
export function receiptRows(b: BookingFacts & { kind: Exclude<Kind, 'visa'> }): [string, number][] {
  if (b.kind === 'esim') return [['plan', b.price]]
  const share = b.kind === 'hotel' ? hotelTaxShare : taxShare
  const tax = round(b.price * share)
  return b.kind === 'hotel' ? [['room', b.price - tax], ['hotelTax', tax]] : [['fare', b.price - tax], ['taxes', tax]]
}
