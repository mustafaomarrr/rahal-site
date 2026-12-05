/**
 * Live App Preview «شوف التطبيق من جوّه» (V2 §5.2). A coded flat phone frame plays the booking
 * journey: home → search → pay in IQD / installments → boarding pass → eSIM. Real Rahal app screenshots
 * (live /api app_showcase) where they exist; coded fragments for the rest, captioned «واجهة توضيحية».
 * Floating flat cards jump to their step. Advances only while in view; pauses on interaction;
 * static with reduced motion.
 */
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Icon } from '../ui/Icon'
import { TicketCard } from '../ui/TicketCard'
import type { TripSummary } from '../../lib/handoff-events'
import { duration, ease, fwd, spring } from '../../lib/motion'

type Copy = {
  steps: string[]
  caption: string
  pause: string
  play: string
  cards: { flight: string; iqd: string; plan: string; esim: string }
  boardingTitle: string
  payTitle: string
  payIqd: string
  payPlan: string
  plans: string[]
  iqd: string
}
type Props = { copy: Copy; screens: { home: string; search: string; esim: string }; ticket: TripSummary; label: string }

const STEP_MS = 3400

function RealScreen({ src, alt }: { src: string; alt: string }) {
  // The live screenshots include a device bezel: scale slightly and clip to the coded frame.
  return <img src={src} alt={alt} className="absolute inset-0 size-full scale-[1.09] object-cover object-top" width={450} height={934} loading="lazy" decoding="async" />
}

function PayScreen({ copy }: { copy: Copy }) {
  return (
    <div className="absolute inset-0 flex flex-col gap-3 bg-paper p-4 pt-10 text-forest">
      <p className="text-small font-bold">{copy.payTitle}</p>
      <div className="rounded-chip border-2 border-forest bg-mint p-3">
        <p className="flex items-center gap-2 text-small font-bold">
          <span className="grid size-5 place-items-center rounded-full border-2 border-forest"><span className="size-2.5 rounded-full bg-forest" /></span>
          {copy.payIqd}
        </p>
        <p className="mt-2 inline-flex items-center gap-1 rounded-pill bg-paper px-2 py-0.5 text-micro font-bold"><Icon name="lock" className="size-3.5" />{copy.iqd}</p>
      </div>
      <div className="rounded-chip border-2 border-line p-3">
        <p className="flex items-center gap-2 text-small font-bold">
          <span className="size-5 rounded-full border-2 border-line" />
          {copy.payPlan}
        </p>
        <div className="mt-2 flex gap-1.5">
          {copy.plans.map((p, i) => (
            <span key={p} className={`rounded-pill px-2 py-1 text-micro font-bold ${i === 0 ? 'bg-volt' : 'bg-mint'}`}>{p}</span>
          ))}
        </div>
      </div>
      <div className="mt-auto space-y-2">
        <span className="block h-2.5 w-2/3 rounded-pill bg-mint" />
        <span className="block h-2.5 w-1/2 rounded-pill bg-mint" />
        <span className="block h-10 rounded-pill bg-forest" />
      </div>
    </div>
  )
}

function BoardingScreen({ copy, ticket }: { copy: Copy; ticket: TripSummary }) {
  return (
    <div className="absolute inset-0 flex flex-col gap-3 bg-mint p-3 pt-10">
      <p className="text-small font-bold">{copy.boardingTitle}</p>
      <div className="origin-top scale-[0.86]">
        <TicketCard trip={ticket} compact />
      </div>
      <div className="mx-auto mt-auto grid size-24 place-items-center rounded-chip bg-paper p-2" aria-hidden>
        <Icon name="qr" className="size-full" />
      </div>
    </div>
  )
}

export default function AppPreview({ copy, screens, ticket, label }: Props) {
  const reduce = useReducedMotion()
  const [{ step, dir }, setNav] = useState({ step: 0, dir: 1 })
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (reduce || paused || !visible) return
    const t = window.setTimeout(() => setNav((n) => ({ step: (n.step + 1) % copy.steps.length, dir: 1 })), STEP_MS)
    return () => window.clearTimeout(t)
  }, [step, paused, visible, reduce, copy.steps.length])

  const go = (n: number) => {
    setNav({ step: n, dir: n >= step ? 1 : -1 })
    setPaused(true)
  }

  const screen = [
    <RealScreen key="home" src={screens.home} alt={copy.steps[0]} />,
    <RealScreen key="search" src={screens.search} alt={copy.steps[1]} />,
    <PayScreen key="pay" copy={copy} />,
    <BoardingScreen key="pass" copy={copy} ticket={ticket} />,
    <RealScreen key="esim" src={screens.esim} alt={copy.steps[4]} />,
  ][step]

  const cards = [
    { at: 3, cls: 'top-[8%] -start-2 md:-start-10', icon: 'plane' as const, body: <><bdi dir="ltr" className="font-bold">BGW → IST</bdi><span className="inline-flex items-center gap-1 text-micro font-bold"><span className="size-2 rounded-full bg-[color:var(--color-status-ok)]" />{copy.cards.flight}</span></> },
    { at: 2, cls: 'top-[38%] -end-3 md:-end-10', icon: 'lock' as const, body: <span className="font-bold">{copy.cards.iqd}</span> },
    { at: 2, cls: 'top-[62%] -start-4 md:-start-12', icon: 'calendar' as const, body: <span className="font-bold">{copy.cards.plan}</span> },
    { at: 4, cls: 'bottom-[6%] -end-2 md:-end-10', icon: 'signal' as const, body: <span className="flex flex-col gap-1"><span className="font-bold">{copy.cards.esim}</span><span className="block h-1.5 w-24 overflow-hidden rounded-pill bg-mint"><motion.span className="block h-full origin-left bg-forest rtl:origin-right" initial={false} animate={{ scaleX: step === 4 ? 0.62 : 0.2 }} transition={{ duration: duration.story, ease: ease.out }} /></span></span> },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} className="grid items-center gap-10 overflow-x-clip py-2 lg:grid-cols-[1fr_auto] lg:px-12">
        <ol className="order-2 w-full max-w-md space-y-2 justify-self-center lg:order-1 lg:justify-self-start" aria-label={label}>
          {copy.steps.map((s, i) => (
            <li key={s}>
              <button type="button" onClick={() => go(i)} aria-current={step === i ? 'step' : undefined} className={`flex min-h-12 w-full items-center gap-3 rounded-chip px-3 text-start ${step === i ? 'bg-volt text-forest' : 'text-mint hover:bg-forest-700'}`}>
                <span className={`grid size-8 shrink-0 place-items-center rounded-full text-small font-bold tabular ${step === i ? 'bg-forest text-volt' : 'border-2 border-line-dark'}`}>{i + 1}</span>
                <span className="font-bold">{s}</span>
              </button>
            </li>
          ))}
          <li>
            <button type="button" onClick={() => setPaused((p) => !p)} className="mt-2 inline-flex min-h-12 items-center gap-2 rounded-pill border-2 border-line-dark px-4 text-small font-bold text-mint" aria-pressed={paused}>
              <Icon name={paused ? 'arrowForward' : 'clock'} className="size-4" />
              {paused ? copy.play : copy.pause}
            </button>
          </li>
        </ol>

        <figure className="relative order-1 mx-auto w-[min(15rem,62vw)] lg:order-2 lg:w-72" aria-label={`${label} — ${copy.caption}`}>
          <div className="relative aspect-[450/934] overflow-hidden rounded-[2.4rem] border-[3px] border-volt bg-paper">
            <AnimatePresence initial={false} mode="popLayout" custom={dir}>
              <motion.div
                key={step}
                className="absolute inset-0"
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: fwd(40 * dir) }}
                animate={{ opacity: 1, x: 0, transition: { duration: duration.base, ease: ease.out } }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: fwd(-40 * dir), transition: { duration: duration.fast } }}
              >
                {screen}
              </motion.div>
            </AnimatePresence>
            <span className="absolute inset-x-0 top-2 z-10 mx-auto h-5 w-20 rounded-pill bg-forest" aria-hidden />
          </div>
          {cards.map((c, i) => (
            <motion.button
              key={i}
              type="button"
              onClick={() => go(c.at)}
              className={`absolute z-20 flex max-w-[11rem] items-start gap-2 rounded-chip border-2 border-forest bg-paper p-2.5 text-start text-small text-forest ${c.cls}`}
              initial={reduce ? false : { opacity: 0, scale: 0.9, y: 8 }}
              whileInView={{ opacity: 1, scale: step === c.at ? 1.06 : 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ ...spring.soft, delay: reduce ? 0 : 0.15 * i }}
              aria-label={copy.steps[c.at]}
            >
              <span className={`grid size-7 shrink-0 place-items-center rounded-full ${step === c.at ? 'bg-volt' : 'bg-mint'}`}><Icon name={c.icon} className="size-4" /></span>
              <span className="flex flex-col">{c.body}</span>
            </motion.button>
          ))}
          <figcaption className="mt-3 text-center text-micro text-soft">{copy.caption}</figcaption>
        </figure>
      </div>
    </MotionConfig>
  )
}
