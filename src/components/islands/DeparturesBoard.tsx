/**
 * Departures board «المغادرون الآن» (V2 §5.3). Data: the live Rahal endpoint /api/flights (same-origin;
 * proxied in dev/preview — V2-11). Falls back to the build-time snapshot, clearly labelled.
 * Split-flap visuals: Latin codes and times flip per character; Arabic city names flip as one tile
 * (Arabic letters are never split). Real <table> underneath for screen readers. Reduced motion → plain.
 * Each row can prefill the Trip Planner ("rahal:plan").
 */
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from '../ui/Icon'
import { Segmented } from '../ui/Segmented'
import { IATA_TO_PLACE, PLACES } from '../../data/places'
import { API } from '../../lib/site'
import { ease } from '../../lib/motion'

type Row = { flight: string; airlineName: string; destAr: string; destEn: string; destIata: string; time: string; revised: boolean; status: string; timestamp: number }
type Dir = 'Departure' | 'Arrival'
type Copy = {
  title: string
  live: string
  airport: string
  departures: string
  arrivals: string
  colFlight: string
  colDest: string
  colFrom: string
  colTime: string
  colStatus: string
  loading: string
  status: { Expected: string; revised: string; Unknown: string }
  plan: string
  snapshot: string
  empty: string
  error: string
  updated: string
}
type Props = { copy: Copy; locale: 'ar' | 'en' | 'ku'; snapshot: { capturedAt: string; departures: Row[]; arrivals: Row[] }; withPlan?: boolean }

const MAX_ROWS = 8

function FlapText({ text, flip, delay = 0, word = false }: { text: string; flip: boolean; delay?: number; word?: boolean }) {
  const cells = word ? [text] : [...text]
  // Character tiles (times, flight numbers) always read left-to-right, even inside the RTL page.
  return (
    <span dir={word ? undefined : 'ltr'} className="inline-flex flex-nowrap gap-[2px] whitespace-nowrap [perspective:400px]" aria-hidden>
      {cells.map((ch, i) => (
        <motion.span
          key={`${ch}-${i}-${text}`}
          initial={flip ? { rotateX: -90, opacity: 0 } : false}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.28, delay: delay + i * 0.035, ease: ease.out }}
          className={`inline-grid h-7 place-items-center rounded-[5px] bg-forest-900 font-bold text-volt ${word ? 'px-2' : 'min-w-[1.05em] font-mono text-small'} ${ch === ' ' ? 'bg-transparent' : ''}`}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </span>
  )
}

export default function DeparturesBoard({ copy, locale, snapshot, withPlan = true }: Props) {
  const reduce = useReducedMotion()
  const [dir, setDir] = useState<Dir>('Departure')
  const [rows, setRows] = useState<Row[] | null>(null)
  const [source, setSource] = useState<'live' | 'snapshot' | null>(null)
  const [stamp, setStamp] = useState<number | null>(null)
  const [flipKey, setFlipKey] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const visible = useRef(false)

  const load = useCallback(
    async (d: Dir) => {
      try {
        const res = await fetch(`${API.flights}?direction=${d}`, { headers: { accept: 'application/json' } })
        if (!res.ok) throw new Error(String(res.status))
        const data = (await res.json()) as { rows: Row[]; fetchedAt: number }
        setRows(data.rows.slice(0, MAX_ROWS))
        setStamp(data.fetchedAt ?? Date.now())
        setSource('live')
      } catch {
        const snap = d === 'Departure' ? snapshot.departures : snapshot.arrivals
        setRows(snap.slice(0, MAX_ROWS))
        setStamp(new Date(snapshot.capturedAt).getTime())
        setSource('snapshot')
      }
      setFlipKey((k) => k + 1)
    },
    [snapshot],
  )

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load() only sets state after the fetch resolves
    void load(dir)
  }, [dir, load])
  const changeDir = (d: Dir) => {
    setRows(null)
    setDir(d)
  }

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    const t = window.setInterval(() => visible.current && document.visibilityState === 'visible' && void load(dir), 60_000)
    return () => {
      io.disconnect()
      window.clearInterval(t)
    }
  }, [dir, load])

  const destName = (r: Row) => {
    const id = IATA_TO_PLACE[r.destIata]
    const p = id ? PLACES.find((x) => x.id === id) : null
    if (p) return p.name[locale]
    return locale === 'en' ? r.destEn : r.destAr
  }
  const statusOf = (r: Row) => (r.revised ? { label: copy.status.revised, tone: 'alert' } : r.status === 'Expected' ? { label: copy.status.Expected, tone: 'ok' } : { label: copy.status.Unknown, tone: 'wait' })
  const flip = !reduce
  const time = stamp ? new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : `${locale === 'ku' ? 'ckb' : 'ar'}-IQ-u-nu-latn`, { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Baghdad' }).format(stamp) : ''

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} className="rounded-block border-2 border-line-dark bg-forest p-4 text-paper md:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 text-small font-bold text-volt">
              <span className="relative flex size-2.5"><span className="size-2.5 rounded-full bg-volt" /></span>
              {source === 'snapshot' ? copy.snapshot : copy.live}
            </p>
            <p className="mt-1 text-h2 font-bold">{copy.airport}</p>
          </div>
          <Segmented
            as="tabs"
            idPrefix="board"
            tone="dark"
            size="sm"
            label={copy.title}
            value={dir}
            onChange={changeDir}
            options={[
              { value: 'Departure', label: copy.departures, icon: <Icon name="takeoff" className="size-4" /> },
              { value: 'Arrival', label: copy.arrivals, icon: <Icon name="landing" className="size-4" /> },
            ]}
          />
        </div>

        <div role="tabpanel" id={`board-panel-${dir}`} aria-labelledby={`board-tab-${dir}`} className="mt-4 overflow-x-auto">
          <table className="w-full border-separate border-spacing-y-1.5 text-start">
            <caption className="sr-only">
              {copy.airport} — {dir === 'Departure' ? copy.departures : copy.arrivals}
            </caption>
            <thead>
              <tr className="text-micro font-bold text-mint/80">
                <th scope="col" className="pb-1 text-start font-bold">{copy.colTime}</th>
                <th scope="col" className="hidden pb-1 text-start font-bold sm:table-cell">{copy.colFlight}</th>
                <th scope="col" className="pb-1 text-start font-bold">{dir === 'Departure' ? copy.colDest : copy.colFrom}</th>
                <th scope="col" className="hidden pb-1 text-start font-bold sm:table-cell">{copy.colStatus}</th>
                {withPlan && dir === 'Departure' && <th scope="col"><span className="sr-only">{copy.plan}</span></th>}
              </tr>
            </thead>
            <tbody>
              {rows === null &&
                Array.from({ length: 5 }, (_, i) => (
                  <tr key={i}>
                    <td colSpan={5} className="py-1">
                      <span className="block h-9 rounded-chip bg-forest-900" />
                      {i === 0 && <span className="sr-only" role="status">{copy.loading}</span>}
                    </td>
                  </tr>
                ))}
              {rows?.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-mint" role="status">{copy.empty}</td>
                </tr>
              )}
              <AnimatePresence initial={false}>
                {rows?.map((r, i) => {
                  const st = statusOf(r)
                  const placeId = IATA_TO_PLACE[r.destIata]
                  const name = destName(r)
                  return (
                    <motion.tr key={`${flipKey}-${r.flight}-${r.timestamp}`} className="align-middle" initial={false} animate={{ opacity: 1 }}>
                      <td className="pe-2">
                        <span className="sr-only">{r.time}</span>
                        <FlapText text={r.time} flip={flip} delay={i * 0.06} />
                      </td>
                      <td className="hidden pe-2 sm:table-cell">
                        <span className="sr-only">{r.flight} {r.airlineName}</span>
                        <bdi dir="ltr" className="inline-block"><FlapText text={r.flight.replace(/\s+/g, ' ')} flip={flip} delay={0.1 + i * 0.06} /></bdi>
                      </td>
                      <td className="pe-2">
                        <span className="sr-only">{name}</span>
                        <FlapText text={name} flip={flip} delay={0.2 + i * 0.06} word />
                        {/* Phones: flight and status sit under the destination (their own columns are hidden). */}
                        <span className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-micro font-bold text-mint/80 sm:hidden">
                          <bdi dir="ltr" className="font-mono">{r.flight}</bdi>
                          <span className="inline-flex items-center gap-1 whitespace-nowrap">
                            <span className="size-2 shrink-0 rounded-full" style={{ background: `var(--color-status-${st.tone})` }} aria-hidden />
                            {st.label}
                          </span>
                        </span>
                      </td>
                      <td className="hidden pe-2 sm:table-cell">
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-micro font-bold">
                          <span className="size-2 shrink-0 rounded-full" style={{ background: `var(--color-status-${st.tone})` }} aria-hidden />
                          {st.label}
                        </span>
                      </td>
                      {withPlan && dir === 'Departure' && (
                        <td className="text-end">
                          {placeId ? (
                            <button type="button" className="grid size-11 place-items-center rounded-full bg-volt text-forest" aria-label={`${copy.plan}: ${name}`} title={copy.plan} onClick={() => window.dispatchEvent(new CustomEvent('rahal:plan', { detail: { service: 'flights', place: placeId, origin: 'BGW' } }))}>
                              <Icon name="arrowForward" className="size-5" />
                            </button>
                          ) : (
                            <span className="inline-block size-11" aria-hidden />
                          )}
                        </td>
                      )}
                    </motion.tr>
                  )
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-micro text-mint/80">
          {copy.updated}: <bdi dir="ltr">{time}</bdi>
        </p>
      </div>
    </MotionConfig>
  )
}
