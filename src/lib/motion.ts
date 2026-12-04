/**
 * Rahal motion tokens — the ONLY place durations, easings and springs are defined.
 * Components import from here; never hard-code a duration in a component.
 */
import type { Transition, Variants } from 'motion/react'

export const duration = {
  instant: 0.12, // press feedback, toggles
  fast: 0.2,     // hovers, small state changes
  base: 0.32,    // most enter/exit transitions
  slow: 0.5,     // section reveals, sheets
  story: 0.8,    // scroll storytelling beats (max)
} as const

/** Exits run at ~70% of the entry duration. */
export const exit = (d: number) => d * 0.7

export const ease = {
  out: [0.22, 1, 0.36, 1],    // things arriving
  inOut: [0.65, 0, 0.35, 1],  // things moving between two places
  in: [0.4, 0, 1, 1],         // things leaving (use sparingly)
} as const

/**
 * The same curves as GSAP ease names (no CustomEase plugin needed):
 * (0.22, 1, 0.36, 1) is easeOutQuint = power4.out
 * (0.65, 0, 0.35, 1) is easeInOutCubic = power2.inOut
 */
export const gsapEase = {
  out: 'power4.out',
  inOut: 'power2.inOut',
} as const

export const spring = {
  press: { type: 'spring', stiffness: 520, damping: 30, mass: 0.6 },
  sheet: { type: 'spring', stiffness: 380, damping: 38 },
  soft: { type: 'spring', stiffness: 220, damping: 26 },
} satisfies Record<string, Transition>

/** Press feedback scale. Large cards use `card`. Never go below 0.94. */
export const press = { button: 0.96, card: 0.98, icon: 0.92 } as const

/** Distance (px) for reveal offsets. Keep small: motion should whisper. */
export const offset = { sm: 8, md: 16, lg: 28 } as const

/** Decorative parallax limit (px). */
export const parallax = { max: 60 } as const

/** Stagger between siblings (seconds). */
export const stagger = { tight: 0.04, base: 0.07, loose: 0.12 } as const

/** Drag-to-dismiss thresholds for sheets. */
export const dismiss = { offset: 100, velocity: 500 } as const

/**
 * RTL-aware horizontal direction. In Arabic the reading direction (“forward”)
 * goes right → left, i.e. negative x. Use fwd(16) instead of x: 16.
 */
export const isRTL = () =>
  typeof document !== 'undefined' && document.documentElement.dir === 'rtl'
export const fwd = (px: number) => (isRTL() ? -px : px)
/** CSS transform-origin for "grows from the start side" (right in RTL). */
export const startOrigin = () => (isRTL() ? 'right' : 'left')

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: offset.md },
  show: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: duration.base, ease: ease.out } },
}

export const staggerParent = (gap: number = stagger.base, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})
