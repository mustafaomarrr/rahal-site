import { motion } from 'motion/react'
import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { spring } from '../../lib/motion'

type Option<T extends string> = { value: T; label: ReactNode; icon?: ReactNode }

/**
 * Tabs / segmented control with a sliding volt pill (`layoutId`). Arrow keys follow the reading
 * direction (RTL-aware), Home/End jump. `as="tabs"` renders tab semantics; otherwise a radio group.
 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  as = 'radio',
  size = 'md',
  tone = 'light',
  className = '',
  idPrefix,
}: {
  options: Option<T>[]
  value: T
  onChange: (v: T) => void
  label: string
  as?: 'tabs' | 'radio'
  size?: 'sm' | 'md'
  tone?: 'light' | 'dark'
  className?: string
  idPrefix?: string
}) {
  const uid = useId()
  const pill = `${idPrefix ?? uid}-pill`
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = options.findIndex((o) => o.value === value)
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'
    const fwd = rtl ? 'ArrowLeft' : 'ArrowRight'
    const back = rtl ? 'ArrowRight' : 'ArrowLeft'
    let n = -1
    if (e.key === fwd) n = (i + 1) % options.length
    else if (e.key === back) n = (i - 1 + options.length) % options.length
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = options.length - 1
    if (n < 0) return
    e.preventDefault()
    onChange(options[n].value)
    refs.current[n]?.focus()
  }
  const tabs = as === 'tabs'
  return (
    <div
      role={tabs ? 'tablist' : 'radiogroup'}
      aria-label={label}
      onKeyDown={onKey}
      className={`flex gap-1 rounded-pill p-1 ${tone === 'dark' ? 'bg-forest-900' : 'bg-mint'} ${className}`}
    >
      {options.map((o, i) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role={tabs ? 'tab' : 'radio'}
            id={idPrefix ? `${idPrefix}-tab-${o.value}` : undefined}
            aria-selected={tabs ? on : undefined}
            aria-checked={tabs ? undefined : on}
            aria-controls={tabs && idPrefix ? `${idPrefix}-panel-${o.value}` : undefined}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-pill font-medium ${size === 'sm' ? 'min-h-11 px-3 text-small' : 'min-h-12 px-4'} ${on ? 'text-forest' : tone === 'dark' ? 'text-mint' : 'text-forest'}`}
          >
            {on && <motion.span layoutId={pill} className="absolute inset-0 rounded-pill bg-volt" transition={spring.soft} />}
            <span className="relative inline-flex items-center gap-1.5">
              {o.icon}
              {o.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
