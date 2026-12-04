import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { duration, ease, offset } from '../../lib/motion'

type Props = { children: ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'section' | 'li' }

/** Fades + lifts its children once when they scroll into view. */
export function Reveal({ children, delay = 0, y = offset.md, className, as = 'div' }: Props) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: duration.slow, ease: ease.out, delay }}
    >
      {children}
    </Tag>
  )
}
