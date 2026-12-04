/**
 * Event API between islands and the global handoff sheet (vanilla, see src/scripts/handoff.ts).
 * Islands call openHandoff(); static CTAs use <a data-handoff …> and need no JS of their own.
 */
import type { HandoffTarget } from './handoff'

/** Pre-formatted, localized summary of what the visitor prepared. */
export type TripSummary = {
  service: 'flights' | 'hotels' | 'esim'
  label: string
  from?: { code?: string; name: string }
  to?: { code?: string; name: string }
  lines: { icon: 'calendar' | 'person' | 'hotel' | 'sim' | 'clock' | 'smartphone' | 'plane'; text: string }[]
}

export type HandoffSummary =
  | { kind: 'trip'; trip: TripSummary }
  | { kind: 'offer'; code: string; title?: string }
  | { kind: 'note'; title: string; lines?: string[] }

export type HandoffDetail = { target: Omit<HandoffTarget, 'locale'>; summary?: HandoffSummary }

export function openHandoff(detail: HandoffDetail) {
  window.dispatchEvent(new CustomEvent<HandoffDetail>('rahal:handoff', { detail }))
}
