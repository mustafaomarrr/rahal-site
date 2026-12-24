/** When the welcome pop-up may open, and what its one field accepts. Pure, no page (tests/unit/welcome.test.ts). */
import { validEmail, validPhone } from './checks'
import { toLatinDigits } from './digits'

export const WELCOME_KEY = 'rahal-welcome'
export type WelcomeRule = { screens: number; seconds: number; againAfterDays: number }

/** `last` is the time it was last shown (ms, as stored) or null. Anything unreadable counts as never. */
export const welcomeRested = (last: string | null, now: number, days: number) => {
  const t = Number(last)
  return !last || !Number.isFinite(t) || now - t >= days * 86_400_000
}
export const welcomeReady = (r: WelcomeRule, scrolled: number, screen: number, seconds: number) => scrolled >= r.screens * screen && seconds >= r.seconds

export type ContactKind = 'phone' | 'email'
/** The number or email as it will be shown back, or null when it isn't one. */
export function contact(kind: ContactKind, raw: string): string | null {
  const v = toLatinDigits(raw).replace(/\s+/g, ' ').trim()
  return (kind === 'phone' ? validPhone(v) : validEmail(v)) ? v : null
}
