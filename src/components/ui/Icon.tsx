/** React icon (Phosphor paths in src/lib/icons.ts). Directional icons mirror in RTL via rtl:-scale-x-100. */
import { ICONS, type IconName } from '../../lib/icons'

export type { IconName }

export function Icon({ name, className = 'size-6', label }: { name: IconName; className?: string; label?: string }) {
  const icon = ICONS[name]
  return (
    <svg
      viewBox="0 0 256 256"
      fill="currentColor"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      className={`${className} shrink-0 ${icon.dir ? 'rtl:-scale-x-100' : ''}`}
    >
      <path d={icon.d} />
    </svg>
  )
}
