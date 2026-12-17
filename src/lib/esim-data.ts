/** Pure maths for the "How much data do I need?" helper. Figures live in src/data/esim-data-usage.ts. */

export type Usage = { id: string; mbPerHour: number }

/** MB used per day for the given hours per activity. */
export function mbPerDay(usage: readonly Usage[], hours: Record<string, number>): number {
  return usage.reduce((sum, a) => sum + a.mbPerHour * (hours[a.id] ?? 0), 0)
}

/** GB for the whole trip, with headroom (1 GB = 1024 MB). */
export function tripGb(usage: readonly Usage[], hours: Record<string, number>, days: number, headroom: number): number {
  return (mbPerDay(usage, hours) * days * (1 + headroom)) / 1024
}

/**
 * Smallest plan size that covers `gb`. Sizes are in GB, 0 = unlimited. Falls back to unlimited when nothing else
 * covers it, or to the biggest size when there is no unlimited plan.
 */
export function suggestPlan(gb: number, sizes: readonly number[]): number {
  const fixed = sizes.filter((s) => s > 0).sort((a, b) => a - b)
  const fit = fixed.find((s) => s >= gb)
  if (fit !== undefined) return fit
  return sizes.includes(0) ? 0 : fixed[fixed.length - 1] ?? 0
}

/** Rounds an estimate for display: one decimal under 10 GB, whole numbers above; never shows 0. */
export function roundGb(gb: number): number {
  if (gb <= 0) return 0
  const r = gb < 10 ? Math.ceil(gb * 10) / 10 : Math.ceil(gb)
  return Math.max(r, 0.1)
}
