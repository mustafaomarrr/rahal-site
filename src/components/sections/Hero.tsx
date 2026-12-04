import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { site } from '../../content/site'
import type { HandoffSource } from '../../lib/config'
import { duration, ease, fadeUp, fwd, offset, parallax, stagger, staggerParent } from '../../lib/motion'
import { Bidi } from '../ui/Bidi'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { SplitWords } from '../motion/SplitWords'

const titleDelay = 0.1
const accentDelay = titleDelay + site.hero.title.split(' ').length * stagger.base

export function Hero({ onOpenApp }: { onOpenApp: (source: HandoffSource) => void }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Gentle parallax on the ticket as the hero scrolls away (decorative layer only).
  const ticketY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -parallax.max])
  const ticketRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -4])

  return (
    <section id="top" ref={ref} className="relative overflow-hidden bg-mint px-5 pb-10 pt-24">
      <div className="mx-auto flex max-w-screen-sm flex-col">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="inline-flex min-h-9 items-center gap-2 self-start rounded-pill bg-paper px-3 text-small font-medium"
        >
          <Icon name="plane" className="size-4 -rotate-90" />
          <Bidi text={site.hero.eyebrow} />
        </motion.p>

        <h1 className="mt-5 text-display font-bold">
          <SplitWords text={site.hero.title} delay={titleDelay} />
          <br />
          <span className="rounded-lg bg-volt box-decoration-clone px-2">
            <SplitWords text={site.hero.titleAccent} delay={accentDelay} />
          </span>
        </h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.35 }}
          className="mt-4 max-w-[34ch] text-body text-ink-60"
        >
          {site.hero.subtitle}
        </motion.p>

        <motion.div style={{ y: ticketY, rotate: ticketRotate }} className="mt-8">
          <Ticket />
        </motion.div>

        {/* CTAs sit in the lower half of a 390×844 screen (thumb zone). */}
        <motion.div variants={staggerParent(stagger.base, 0.5)} initial="hidden" animate="show" className="mt-8 flex flex-col gap-3">
          <motion.div variants={fadeUp}>
            <Button id="hero-cta" full onClick={() => onOpenApp('hero')} aria-haspopup="dialog">
              {site.hero.primaryCta}
            </Button>
          </motion.div>
          <motion.div variants={fadeUp}>
            <Button full variant="secondary" href="#services">
              {site.hero.secondaryCta}
              <Icon name="arrowDown" className="size-5" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/**
 * Flat boarding pass: BGW → the world. Slides in from the reading direction,
 * then the route draws and a plane flies it (the hero's one story moment).
 */
function Ticket() {
  const reduce = useReducedMotion()
  const t = site.hero.ticket
  const routeDelay = 1.1
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, x: fwd(-offset.lg) }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: duration.story, ease: ease.out, delay: 0.6 }}
      className="relative flex overflow-hidden rounded-card bg-forest text-paper"
      aria-hidden
    >
      <div className="flex-1 p-5">
        <p className="text-small text-mint/70">{t.label}</p>
        <div className="mt-3 flex items-center gap-3">
          <span className="ltr text-h1 font-bold">{t.from}</span>
          {/* Drawn left→right, mirrored in RTL so it travels right→left (forward). */}
          <svg viewBox="0 0 120 24" className="h-6 min-w-0 flex-1 text-volt rtl:-scale-x-100" fill="none">
            <line x1="2" y1="12" x2="118" y2="12" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
            <motion.path
              d="M2 12 H104"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: duration.story, ease: ease.inOut, delay: routeDelay }}
            />
            <motion.g
              initial={reduce ? false : { x: 0 }}
              animate={{ x: 102 }}
              transition={{ duration: duration.story, ease: ease.inOut, delay: routeDelay }}
            >
              {/* plane pointing right (forward), centred on y=12 */}
              <path
                fill="currentColor"
                transform="translate(4 4) rotate(90 8 8) scale(0.6667)"
                d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
              />
            </motion.g>
          </svg>
          <span className="text-h2 font-bold">{t.to}</span>
        </div>
      </div>
      {/* stub */}
      <div className="relative w-16 shrink-0 border-s-2 border-dashed border-mint/40 bg-volt">
        <span className="absolute -start-3 -top-3 size-6 rounded-full bg-mint" />
        <span className="absolute -bottom-3 -start-3 size-6 rounded-full bg-mint" />
      </div>
    </motion.div>
  )
}
