/**
 * Demo price curve for the results pages (design only, no booking API yet).
 * Gives every date a steady "price factor" so the date strip, the price calendar and the result cards
 * agree with each other and the same day always shows the same price. Weekends and holidays cost a bit more,
 * dates far ahead a bit less. Replace with real fares from the API later.
 */
export const hash = (s: string) => {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return ((h >>> 0) % 10_000) / 10_000
}

/** ISO date (yyyy-mm-dd) in local time. */
export const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const parseDay = (s: string | null | undefined): Date | null => {
  const m = s ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(s) : null
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null
}

/** Factor around 1.0 (about 0.82 to 1.3) for a date on a route; `seed` = route or city code. */
export function dayFactor(date: Date, seed = ''): number {
  const wd = date.getDay() // Thu (4) and Fri (5) are the Iraqi weekend rush
  const weekend = wd === 4 || wd === 5 ? 0.09 : wd === 2 || wd === 3 ? -0.04 : 0
  const holiday = date.getMonth() === 11 && date.getDate() >= 20 ? 0.1 : 0
  const ahead = Math.max(0, Math.min(1, (date.getTime() - Date.now()) / (86_400_000 * 120)))
  return 0.84 + hash(`${seed}|${isoDay(date)}`) * 0.3 + weekend + holiday - ahead * 0.06
}

/**
 * Average factor over the nights of a hotel stay (check-in night up to the night before check-out), so a stay
 * that takes in a Thursday or Friday night costs a little more, the way hotels price it.
 */
export function stayFactor(checkIn: Date, checkOut: Date, seed = ''): number {
  const n = Math.max(1, Math.round((checkOut.getTime() - checkIn.getTime()) / 86_400_000))
  let sum = 0
  for (let i = 0; i < n; i++) sum += dayFactor(new Date(checkIn.getFullYear(), checkIn.getMonth(), checkIn.getDate() + i), seed)
  return sum / n
}

/** Round a price to the nearest 1,000 IQD. */
export const round1000 = (n: number) => Math.round(n / 1000) * 1000
