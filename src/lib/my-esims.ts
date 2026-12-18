/** Pure helpers for My eSIMs (src/data/my-esims.ts). */
import { LOW_DATA_SHARE, type MyEsim } from '../data/my-esims'

/** GB left, never below 0. Unlimited plans (gb 0) return Infinity. */
export const gbLeft = (e: Pick<MyEsim, 'gb' | 'usedGb'>) => (e.gb === 0 ? Infinity : Math.max(0, e.gb - e.usedGb))

/** Share of the plan left, 0 to 1 (1 for unlimited). */
export const shareLeft = (e: Pick<MyEsim, 'gb' | 'usedGb'>) => (e.gb === 0 ? 1 : Math.min(1, gbLeft(e) / e.gb))

/** Running low: active, limited, and at or under LOW_DATA_SHARE left. */
export const isLow = (e: Pick<MyEsim, 'gb' | 'usedGb' | 'status'>) => e.status === 'active' && e.gb > 0 && shareLeft(e) <= LOW_DATA_SHARE

/** An amount of data as a number and a unit: under 1 GB shows in MB (rounded to 10), else GB to one decimal. */
export function dataAmount(gb: number): { value: number; unit: 'GB' | 'MB' } {
  if (gb < 1) return { value: Math.round((gb * 1024) / 10) * 10, unit: 'MB' }
  return { value: Math.round(gb * 10) / 10, unit: 'GB' }
}
