/**
 * "My trip covers" (Dec 18 2026): one regional eSIM, or a local eSIM per country, whichever costs less.
 * Pure functions, used on /services/esim/regional (scripts/esim-trip.ts) and in tests.
 * - Regional: the cheapest plan of a region that covers every country picked; the global plan when no region does.
 * - Local: a plan per country, with the trip's days and data split evenly (rounded up, at least 1 GB each).
 * - A plan fits when it lasts the days and has the data (unlimited only fits an unlimited ask).
 * Prices are samples (src/data/search-sample.ts) until the booking API.
 */
export type TripPlan = { gb: number; days: number; price: number }
export type TripRegion = { code: string; countries: string[] }
export type TripData = {
  local: TripPlan[]
  regional: Record<string, TripPlan[]>
  /** Region code → local price factor; the first region holding a country decides. */
  factors: Record<string, number>
  /** Regions with plans, GLOBAL last (its `countries` is every country on the list). */
  regions: TripRegion[]
}
export type TripAsk = { countries: string[]; days: number; gb: number }
export type LocalPick = { country: string; plan: TripPlan; price: number }
export type TripOption =
  | { kind: 'region'; region: string; plan: TripPlan; price: number }
  | { kind: 'local'; picks: LocalPick[]; price: number }

/** Prices end in 500 or 000 dinars. */
const round = (n: number) => Math.round(n / 500) * 500

const fits = (p: TripPlan, days: number, gb: number) => p.days >= days && (gb === 0 ? p.gb === 0 : p.gb === 0 || p.gb >= gb)

/** The cheapest plan that lasts `days` with `gb` of data (0 = unlimited), at `factor` × its price. */
export function cheapest(plans: TripPlan[], days: number, gb: number, factor = 1): { plan: TripPlan; price: number } | null {
  let best: { plan: TripPlan; price: number } | null = null
  for (const plan of plans) {
    if (!fits(plan, days, gb)) continue
    const price = round(plan.price * factor)
    if (!best || price < best.price) best = { plan, price }
  }
  return best
}

export function localFactor(country: string, data: TripData): number {
  for (const [code, f] of Object.entries(data.factors)) if (data.regions.find((r) => r.code === code)?.countries.includes(country)) return f
  return 1
}

/** The best regional plan for these countries: cheapest of the regions covering all of them, else the global plan. */
export function bestRegional(ask: TripAsk, data: TripData): Extract<TripOption, { kind: 'region' }> | null {
  let best: Extract<TripOption, { kind: 'region' }> | null = null
  for (const r of data.regions) {
    if (r.code === 'GLOBAL') continue
    if (!ask.countries.every((c) => r.countries.includes(c))) continue
    const pick = cheapest(data.regional[r.code] ?? [], ask.days, ask.gb)
    if (pick && (!best || pick.price < best.price)) best = { kind: 'region', region: r.code, ...pick }
  }
  if (best) return best
  const g = cheapest(data.regional.GLOBAL ?? [], ask.days, ask.gb)
  return g ? { kind: 'region', region: 'GLOBAL', ...g } : null
}

/** A local plan per country, days and data split evenly. Null if any country has no plan that fits. */
export function bestLocal(ask: TripAsk, data: TripData): Extract<TripOption, { kind: 'local' }> | null {
  const n = ask.countries.length
  if (!n) return null
  const days = Math.ceil(ask.days / n)
  const gb = ask.gb === 0 ? 0 : Math.max(1, Math.ceil(ask.gb / n))
  const picks: LocalPick[] = []
  for (const country of ask.countries) {
    const pick = cheapest(data.local, days, gb, localFactor(country, data))
    if (!pick) return null
    picks.push({ country, ...pick })
  }
  return { kind: 'local', picks, price: picks.reduce((s, p) => s + p.price, 0) }
}

/** Both ways to cover the trip, cheaper first (a tie puts the single regional eSIM first: one install). */
export function compareTrip(ask: TripAsk, data: TripData): TripOption[] {
  if (!ask.countries.length) return []
  const opts = [bestRegional(ask, data), bestLocal(ask, data)].filter((o): o is TripOption => o !== null)
  return opts.sort((a, b) => a.price - b.price || (a.kind === 'region' ? -1 : 1))
}
