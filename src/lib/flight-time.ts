/** Time helpers shared by the flight results and the fare step (sample data, minutes since midnight). */
import type { SampleLeg } from '../data/search-sample'

export const toMin = (hm: string) => {
  const [h, m] = hm.split(':').map(Number)
  return h * 60 + m
}
export const hm = (min: number) => `${String(Math.floor(min / 60) % 24).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`

/** One leg split into segments (a stop = two flights and a wait). `from`/`to`: A = start, B = end, V = via. */
export const segments = (leg: SampleLeg) => {
  const s = toMin(leg.dep)
  if (!leg.stops) return { arr: s + leg.dur, segs: [{ a: s, b: s + leg.dur, from: 'A', to: 'B', len: leg.dur }], wait: 0 }
  const f1 = Math.round((leg.dur * 0.4) / 5) * 5
  const wait = Math.round((leg.dur * 0.22) / 5) * 5
  return {
    arr: s + leg.dur,
    wait,
    segs: [
      { a: s, b: s + f1, from: 'A', to: 'V', len: f1 },
      { a: s + f1 + wait, b: s + leg.dur, from: 'V', to: 'B', len: leg.dur - f1 - wait },
    ],
  }
}
