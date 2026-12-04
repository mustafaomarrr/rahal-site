import { motion, useReducedMotion } from 'motion/react'
import { Icon, type IconName } from './Icon'
import type { TripSummary } from '../../lib/handoff-events'
import { Bidi } from './Bidi'
import { duration, ease, spring } from '../../lib/motion'

export type { TripSummary }

const serviceIcon: Record<TripSummary['service'], IconName> = { flights: 'plane', hotels: 'hotel', esim: 'sim' }

/**
 * The ownable ticket shape (§6.7): flat boarding pass with notches on the stub line.
 * `torn` animates the stub tearing away (handoff confirmation); `printing` makes it slide in.
 */
export function TicketCard({ trip, torn = false, printing = false, compact = false }: { trip: TripSummary; torn?: boolean; printing?: boolean; compact?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="ticket flex overflow-visible bg-forest text-paper"
      style={{ ['--stub' as string]: compact ? '4.5rem' : '5.5rem' }}
      initial={printing && !reduce ? { opacity: 0, y: 24 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={spring.sheet}
    >
      <span className="ticket-notch top" aria-hidden />
      <span className="ticket-notch bottom" aria-hidden />
      <div className={`min-w-0 flex-1 ${compact ? 'p-4' : 'p-5'}`}>
        <p className="text-micro font-medium text-volt">{trip.label}</p>
        {(trip.from || trip.to) && (
          <div className="mt-2 flex items-center gap-3">
            {trip.from && (
              <div className="min-w-0">
                {trip.from.code && <bdi className="block text-h1 font-bold leading-none" dir="ltr">{trip.from.code}</bdi>}
                <span className="block truncate text-small text-mint/80"><Bidi text={trip.from.name} /></span>
              </div>
            )}
            {trip.from && trip.to && (
              <span className="flex min-w-6 flex-1 items-center gap-1 text-volt" aria-hidden>
                <span className="h-0 flex-1 border-t-2 border-dotted border-volt/70" />
                <Icon name="plane" className="size-5 rotate-90 rtl:-rotate-90" />
                <span className="h-0 flex-1 border-t-2 border-dotted border-volt/70" />
              </span>
            )}
            {trip.to && (
              <div className="min-w-0 text-end">
                {trip.to.code && <bdi className="block text-h1 font-bold leading-none" dir="ltr">{trip.to.code}</bdi>}
                <span className={`block truncate ${trip.to.code ? 'text-small text-mint/80' : 'text-h2 font-bold'}`}><Bidi text={trip.to.name} /></span>
              </div>
            )}
          </div>
        )}
        <ul className={`${compact ? 'mt-3' : 'mt-4'} flex flex-wrap gap-x-4 gap-y-1.5 text-small`}>
          {trip.lines.map((l, i) => (
            <li key={i} className="inline-flex items-center gap-1.5">
              <Icon name={l.icon} className="size-4 text-volt" />
              <Bidi text={l.text} />
            </li>
          ))}
        </ul>
      </div>
      <motion.div
        className="relative flex shrink-0 flex-col items-center justify-center gap-3 rounded-e-card border-s-2 border-dashed border-forest/30 bg-volt text-forest"
        style={{ width: 'var(--stub)' }}
        animate={torn && !reduce ? { rotate: -8, y: 10, x: 6, opacity: 0.0 } : { rotate: 0, y: 0, x: 0, opacity: 1 }}
        transition={torn ? { duration: duration.base, ease: ease.out } : spring.press}
        aria-hidden
      >
        <Icon name={serviceIcon[trip.service]} className="size-7" />
        <span className="flex h-10 items-end gap-[3px]">
          {[3, 1, 2, 1, 3, 2, 1, 2].map((w, i) => (
            <span key={i} className="h-full bg-forest" style={{ width: w }} />
          ))}
        </span>
      </motion.div>
    </motion.div>
  )
}
