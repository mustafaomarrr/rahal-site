import { motion, useReducedMotion } from 'motion/react'
import { Fragment } from 'react'
import { duration, ease, stagger } from '../../lib/motion'

/**
 * Reveals a headline word by word. Splits on spaces only — never on letters:
 * Arabic letters are joined, splitting them breaks the shapes.
 * Screen readers get the plain sentence (sr-only copy); the animated words are aria-hidden.
 */
export function SplitWords({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          // The space sits OUTSIDE the inline-block: a trailing space inside it collapses.
          <Fragment key={i}>
            <span className="inline-block overflow-hidden pb-1 align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: duration.slow, ease: ease.out, delay: delay + i * stagger.base }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </span>
  )
}
