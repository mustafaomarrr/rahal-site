import { LOGO_BOX, LOGO_HA, LOGO_LAM, LOGO_ROAD } from '../../lib/logo-paths'

/**
 * Rahal wordmark, copied from the live rahal.net header SVG.
 * Colour follows `currentColor` (forest on light, volt on forest). Never mirrored.
 */
export function Logo({ className = 'h-7 w-16' }: { className?: string }) {
  return (
    <svg viewBox={LOGO_BOX} className={className} fill="none" aria-hidden focusable="false">
      <path fill="currentColor" d={LOGO_HA} />
      <path fill="currentColor" d={LOGO_LAM} />
      <path fill="currentColor" d={LOGO_ROAD} />
    </svg>
  )
}
