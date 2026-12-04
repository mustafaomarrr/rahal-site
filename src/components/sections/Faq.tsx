import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { site } from '../../content/site'
import { duration, ease, exit, isRTL, spring } from '../../lib/motion'
import { Bidi } from '../ui/Bidi'
import { Icon } from '../ui/Icon'
import { Reveal } from '../motion/Reveal'

/**
 * FAQ from the live site: category tabs (sliding volt pill, arrow keys follow RTL)
 * and an accordion that keeps one answer open at a time.
 */
export function Faq() {
  const groups = site.faq.groups
  const [tab, setTab] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const reduce = useReducedMotion()

  const select = (i: number) => {
    setTab(i)
    setOpen(null)
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = groups.length
    const forward = isRTL() ? 'ArrowLeft' : 'ArrowRight'
    const back = isRTL() ? 'ArrowRight' : 'ArrowLeft'
    const next =
      e.key === forward ? (tab + 1) % n : e.key === back ? (tab - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1
    if (next < 0) return
    e.preventDefault()
    select(next)
    tabs.current[next]?.focus()
  }

  const group = groups[tab]

  return (
    <section id="faq" aria-labelledby="faq-title" className="px-5 py-16">
      <div className="mx-auto max-w-screen-sm">
        <Reveal>
          <p className="text-small font-medium text-ink-60">{site.faq.eyebrow}</p>
          <h2 id="faq-title" className="mt-2 text-h1 font-bold">
            {site.faq.title}
          </h2>
          <p className="mt-2 text-ink-60">{site.faq.intro}</p>
        </Reveal>

        <div
          role="tablist"
          aria-labelledby="faq-title"
          onKeyDown={onKey}
          className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none]"
        >
          {groups.map((g, i) => {
            const selected = tab === i
            return (
              <button
                key={g.id}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`faq-tab-${g.id}`}
                aria-selected={selected}
                aria-controls="faq-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className={`relative min-h-12 shrink-0 rounded-pill px-5 font-medium ${selected ? '' : 'ring-1 ring-inset ring-line'}`}
              >
                {selected && <motion.span layoutId="faq-tab" className="absolute inset-0 rounded-pill bg-volt" transition={spring.soft} />}
                <span className="relative">{g.label}</span>
              </button>
            )
          })}
        </div>

        <div role="tabpanel" id="faq-panel" aria-labelledby={`faq-tab-${group.id}`} className="mt-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={group.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: duration.fast, ease: ease.out } }}
              exit={{ opacity: 0, transition: { duration: exit(duration.fast) } }}
              className="divide-y divide-line border-y border-line"
            >
              {group.items.map((item, i) => {
                const id = `faq-${group.id}-${i}`
                const isOpen = open === i
                return (
                  <li key={id}>
                    <h3>
                      <button
                        type="button"
                        id={`${id}-q`}
                        aria-expanded={isOpen}
                        aria-controls={`${id}-a`}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-start font-bold"
                      >
                        <span>
                          <Bidi text={item.q} />
                        </span>
                        <motion.span
                          aria-hidden
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: duration.base, ease: ease.inOut }}
                          className="grid size-8 shrink-0 place-items-center rounded-full bg-mint"
                        >
                          <Icon name="chevronDown" className="size-5" />
                        </motion.span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="answer"
                          id={`${id}-a`}
                          role="region"
                          aria-labelledby={`${id}-q`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1, transition: reduce ? { duration: 0 } : { duration: duration.base, ease: ease.inOut } }}
                          exit={{ height: 0, opacity: 0, transition: reduce ? { duration: 0 } : { duration: exit(duration.base), ease: ease.inOut } }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 text-ink-60">
                            <Bidi text={item.a} />
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
