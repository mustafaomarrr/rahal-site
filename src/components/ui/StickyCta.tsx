import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { site } from '../../content/site'
import type { HandoffSource } from '../../lib/config'
import { duration, ease, exit, spring } from '../../lib/motion'
import { Button } from './Button'

/**
 * Bottom-fixed handoff button for the long page (rahal-ui §3: thumb zone).
 * Appears once the hero CTA has scrolled away; hides again when the App section
 * (which has its own CTA) or the footer is on screen, so two CTAs never compete.
 * Phones and tablets only: from lg the header carries the CTA.
 */
export function StickyCta({ onOpenApp }: { onOpenApp: (source: HandoffSource) => void }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero-cta')
    const ends = [document.getElementById('app'), document.querySelector('footer')].filter(Boolean) as Element[]
    if (!hero) return
    let pastHero = false
    const atEnd = new Map<Element, boolean>()
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0
        else atEnd.set(e.target, e.isIntersecting)
      }
      setShow(pastHero && ![...atEnd.values()].some(Boolean))
    })
    io.observe(hero)
    ends.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="sticky-cta"
          initial={{ y: '100%' }}
          animate={{ y: 0, transition: spring.sheet }}
          exit={{ y: '100%', transition: { duration: exit(duration.base), ease: ease.in } }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 lg:hidden"
        >
          <div className="mx-auto max-w-screen-sm">
            <Button full onClick={() => onOpenApp('sticky')} aria-haspopup="dialog">
              {site.handoff.sticky}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
