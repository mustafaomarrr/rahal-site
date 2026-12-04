import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { config } from '../../lib/config'
import { duration, ease } from '../../lib/motion'

/** Counts from 0 to `to` when visible. Formats in the configured locale. */
export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? to : 0)
  const fmt = new Intl.NumberFormat(config.numberLocale)

  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: duration.story * 1.5, ease: ease.out, onUpdate: (v) => setValue(Math.round(v)) })
    return () => c.stop()
  }, [inView, reduce, to])

  return <span ref={ref} className="tabular-nums">{fmt.format(value)}{suffix}</span>
}
