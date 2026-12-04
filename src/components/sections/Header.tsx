import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { useRef, useState, type MouseEvent } from 'react'
import { site } from '../../content/site'
import type { HandoffSource } from '../../lib/config'
import { duration, ease, exit, fadeUp, press, spring, staggerParent } from '../../lib/motion'
import { useDialog } from '../../lib/useDialog'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'

/** Scroll to an in-page section and move focus there (keyboard and screen readers follow). */
function goTo(hash: string, smooth: boolean) {
  const target = document.querySelector<HTMLElement>(hash)
  if (!target) return
  target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
  history.replaceState(null, '', hash)
}

/** Sticky header: hides when scrolling down, returns when scrolling up. Full-screen menu below lg. */
export function Header({ onOpenApp }: { onOpenApp: (source: HandoffSource) => void }) {
  const { scrollY } = useScroll()
  const reduce = useReducedMotion()
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  useDialog(open, menu, () => setOpen(false))

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 120 && !open)
  })

  const onNav = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => goTo(href, !reduce))
  }

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-100%' : 0 }}
        transition={{ duration: duration.base, ease: ease.inOut }}
        className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper"
      >
        <div className="mx-auto flex h-16 max-w-screen-sm items-center justify-between px-5 lg:max-w-screen-lg">
          <a href="#top" onClick={(e) => onNav(e, '#top')} aria-label={site.a11y.home} className="-ms-2 grid min-h-12 place-items-center px-2 text-forest">
            <Logo />
          </a>

          {/* Desktop: inline links + CTA */}
          <nav className="hidden items-center gap-1 lg:flex">
            {site.nav.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => onNav(e, l.href)} className="grid min-h-12 place-items-center rounded-pill px-4 font-medium hover:bg-mint">
                {l.label}
              </a>
            ))}
            <Button className="ms-2" onClick={() => onOpenApp('header')} aria-haspopup="dialog">
              {site.hero.primaryCta}
            </Button>
          </nav>

          <motion.button
            type="button"
            whileTap={{ scale: press.icon }}
            transition={spring.press}
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={site.a11y.menuOpen}
            className="-me-2 grid size-12 place-items-center rounded-pill lg:hidden"
          >
            <span className="relative block h-3 w-6" aria-hidden>
              <span className="absolute inset-x-0 top-0 h-0.5 rounded bg-forest" />
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded bg-forest" />
            </span>
          </motion.button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            id="site-menu"
            ref={menu}
            role="dialog"
            aria-modal="true"
            aria-label={site.brand}
            tabIndex={-1}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)', transition: { duration: duration.slow, ease: ease.inOut } }}
            exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: exit(duration.slow), ease: ease.inOut } }}
            className="surface-dark fixed inset-0 z-50 flex flex-col bg-forest text-paper focus:outline-none"
          >
            <div className="mx-auto flex h-16 w-full max-w-screen-sm shrink-0 items-center justify-between px-5">
              <span className="text-volt" aria-hidden>
                <Logo />
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: press.icon }}
                transition={spring.press}
                onClick={() => setOpen(false)}
                aria-label={site.a11y.close}
                className="-me-2 grid size-12 place-items-center rounded-pill"
              >
                <span className="relative block size-6" aria-hidden>
                  <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rotate-45 rounded bg-paper" />
                  <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 -rotate-45 rounded bg-paper" />
                </span>
              </motion.button>
            </div>

            <nav className="mx-auto w-full max-w-screen-sm flex-1 overflow-y-auto px-5 pt-6">
              <motion.ul variants={staggerParent(0.06, 0.15)} initial="hidden" animate="show" className="space-y-1">
                {site.nav.map((l) => (
                  <motion.li key={l.href} variants={fadeUp}>
                    <a href={l.href} onClick={(e) => onNav(e, l.href)} className="block py-3 text-h1 font-bold">
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mx-auto w-full max-w-screen-sm shrink-0 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4"
            >
              <Button
                variant="onDark"
                full
                onClick={() => {
                  setOpen(false)
                  onOpenApp('menu')
                }}
              >
                {site.hero.primaryCta}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
