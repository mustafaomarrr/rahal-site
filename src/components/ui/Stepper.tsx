import { Icon } from './Icon'

/** Accessible number stepper (48px targets). The group is labelled; the value is announced politely. */
export function Stepper({
  label,
  hint,
  value,
  min,
  max,
  onChange,
  minusLabel,
  plusLabel,
  format = (n) => String(n),
}: {
  label: string
  hint?: string
  value: number
  min: number
  max: number
  onChange: (delta: number) => void
  minusLabel: string
  plusLabel: string
  format?: (n: number) => string
}) {
  return (
    <div role="group" aria-label={label} className="flex min-h-16 items-center justify-between gap-4 border-b border-line py-2 last:border-0">
      <div>
        <p className="font-bold">{label}</p>
        {hint && <p className="text-small text-soft">{hint}</p>}
      </div>
      <div className="flex items-center gap-1">
        <button type="button" className="grid size-12 place-items-center rounded-full border-2 border-forest disabled:border-line disabled:text-line" onClick={() => onChange(-1)} disabled={value <= min} aria-label={`${minusLabel} ${label}`}>
          <Icon name="minus" className="size-5" />
        </button>
        <output aria-live="polite" className="w-10 text-center text-h2 font-bold tabular">{format(value)}</output>
        <button type="button" className="grid size-12 place-items-center rounded-full border-2 border-forest bg-volt disabled:border-line disabled:bg-paper disabled:text-line" onClick={() => onChange(1)} disabled={value >= max} aria-label={`${plusLabel} ${label}`}>
          <Icon name="plus" className="size-5" />
        </button>
      </div>
    </div>
  )
}
