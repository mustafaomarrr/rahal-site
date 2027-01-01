/**
 * Which eSIM plans to offer for a trip: one per data size, the cheapest that lasts at least that many days. So the
 * results are one short list (six rows at most) instead of every plan there is. Used by EsimResults.astro and esim-results.ts.
 */
export interface PickPlan {
  /** 0 = unlimited. */
  gb: number
  days: number
  price: number
}

/** Data as a number that sorts: unlimited is the biggest. */
const size = (p: PickPlan) => p.gb || Infinity

/** The plans to show for `need` days, smallest first. */
export function plansFor<T extends PickPlan>(plans: readonly T[], need: number): T[] {
  const best = new Map<number, T>()
  for (const p of plans) {
    const now = best.get(p.gb)
    if (p.days >= need && (!now || p.price < now.price)) best.set(p.gb, p)
  }
  return [...best.values()].sort((a, b) => size(a) - size(b))
}

/** The plan with the data asked for, else the next bigger one, else the biggest. */
export const withData = <T extends PickPlan>(list: readonly T[], gb: number): T | undefined => list.find((p) => size(p) >= (gb || Infinity)) ?? list[list.length - 1]

/** The lengths on sale, shortest first. */
export const lengthsOf = (plans: readonly PickPlan[]): number[] => [...new Set(plans.map((p) => p.days))].sort((a, b) => a - b)
/** The shortest length that lasts the trip. */
export const lengthFor = (lengths: readonly number[], need: number): number => lengths.find((n) => n >= need) ?? lengths[lengths.length - 1]!
