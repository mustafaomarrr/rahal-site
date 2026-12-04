import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { dismiss, duration, ease, exit, spring } from '../../lib/motion'
import { useDialog } from '../../lib/useDialog'

type Props = {
  open: boolean
  onClose: () => void
  labelledBy: string
  /** Non-scrolling top block. The sheet is dragged by this area (and the grabber). */
  header: ReactNode
  /** Scrolling middle. */
  children?: ReactNode
  /** Non-scrolling actions, always visible in the thumb zone. */
  footer: ReactNode
}

/**
 * Bottom sheet: springs up, drag the top down or tap outside to close, Esc on desktop.
 * Dragging is limited to the header so scrolling long content never closes it.
 */
export function Sheet({ open, onClose, labelledBy, header, children, footer }: Props) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const drag = useDragControls()
  useDialog(open, ref, onClose)

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="scrim"
            aria-hidden
            className="fixed inset-0 z-50 bg-forest/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: duration.base, ease: ease.out } }}
            exit={{ opacity: 0, transition: { duration: exit(duration.base), ease: ease.out } }}
            onClick={onClose}
          />
          <motion.div
            key="sheet"
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[88svh] max-w-screen-sm flex-col rounded-t-sheet bg-paper focus:outline-none"
            initial={reduce ? { opacity: 0 } : { y: '100%' }}
            animate={reduce ? { opacity: 1 } : { y: 0, transition: spring.sheet }}
            exit={
              reduce
                ? { opacity: 0, transition: { duration: exit(duration.base) } }
                : { y: '100%', transition: { duration: exit(duration.slow), ease: ease.in } }
            }
            drag={reduce ? false : 'y'}
            dragListener={false}
            dragControls={drag}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => (info.offset.y > dismiss.offset || info.velocity.y > dismiss.velocity) && onClose()}
          >
            <div className="shrink-0 touch-none px-5 pb-4" onPointerDown={(e) => drag.start(e)}>
              <div className="flex h-6 items-center justify-center" aria-hidden>
                <span className="h-1.5 w-10 rounded-pill bg-line" />
              </div>
              {header}
            </div>
            {children && <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">{children}</div>}
            <div className="shrink-0 border-t border-line px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
              {footer}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
