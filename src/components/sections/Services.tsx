import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { site, type ServiceId } from '../../content/site'
import { formatNumber } from '../../lib/config'
import { fadeUp, press, spring, staggerParent } from '../../lib/motion'
import { serviceIcon } from '../../lib/serviceIcon'
import { Bidi } from '../ui/Bidi'
import { Icon } from '../ui/Icon'
import { Reveal } from '../motion/Reveal'

/**
 * Swipeable service cards (native scroll-snap, next card peeks on the left in RTL)
 * with a live position indicator. Tapping a card opens its sheet with details and the
 * handoff to SuperQi. From 768px the row becomes a 3-column grid.
 */
export function Services({ onOpenService }: { onOpenService: (id: ServiceId) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const items = site.services.items

  useEffect(() => {
    const root = track.current
    if (!root) return
    // RTL: scrollLeft is negative in Chromium, so track position with IntersectionObserver.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { root, threshold: 0.6 },
    )
    root.querySelectorAll('[data-i]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="services" aria-labelledby="services-title" className="py-16">
      <div className="px-5">
        <Reveal className="mx-auto max-w-screen-sm">
          <h2 id="services-title" className="text-h1 font-bold">
            {site.services.title}
          </h2>
          <p className="mt-2 text-ink-60">{site.services.intro}</p>
        </Reveal>
      </div>

      {/* Full-bleed swipe row on phones; aligned 3-column grid from md. */}
      <div className="md:px-5">
      <motion.div
        ref={track}
        variants={staggerParent(0.07)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] md:mx-auto md:grid md:max-w-screen-sm md:grid-cols-3 md:overflow-visible md:px-0"
      >
        {items.map((s, i) => {
          const dark = i === 0
          return (
            <motion.button
              key={s.id}
              type="button"
              data-i={i}
              variants={fadeUp}
              whileTap={{ scale: press.card }}
              transition={spring.press}
              onClick={() => onOpenService(s.id)}
              aria-haspopup="dialog"
              className={`flex min-h-64 w-[78%] shrink-0 snap-start flex-col rounded-card p-5 text-start md:w-auto ${
                dark ? 'surface-dark bg-forest text-paper' : 'bg-mint text-forest'
              }`}
            >
              <span className="flex w-full items-center justify-between">
                <span className={`grid size-12 place-items-center rounded-full ${dark ? 'bg-volt text-forest' : 'bg-paper'}`}>
                  <Icon name={serviceIcon[s.id]} />
                </span>
                <span className={`text-small font-medium tabular-nums ${dark ? 'text-mint/70' : 'text-ink-60'}`}>
                  {formatNumber(i + 1, { minimumIntegerDigits: 2 })}
                </span>
              </span>
              <span className="mt-auto block pt-8">
                <span className="block text-h2 font-bold">
                  <Bidi text={s.title} />
                </span>
                <span className={`mt-2 block text-small ${dark ? 'text-mint/80' : 'text-ink-60'}`}>
                  <Bidi text={s.tagline} />
                </span>
                <span className="mt-4 inline-flex items-center gap-1 text-small font-bold">
                  {site.services.more}
                  <Icon name="chevron" className="size-5" />
                </span>
              </span>
            </motion.button>
          )
        })}
      </motion.div>
      </div>

      {/* Position indicator: the active pill slides between slots (transform only). */}
      <div className="mt-4 flex justify-center gap-1 md:hidden" aria-hidden>
        {items.map((s, i) => (
          <span key={s.id} className="relative grid h-2 w-5 place-items-center">
            <span className="size-2 rounded-pill bg-line" />
            {i === active && (
              <motion.span layoutId="services-dot" className="absolute inset-0 rounded-pill bg-forest" transition={spring.soft} />
            )}
          </span>
        ))}
      </div>
    </section>
  )
}
