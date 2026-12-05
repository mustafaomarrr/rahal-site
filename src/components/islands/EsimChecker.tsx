/**
 * eSIM device compatibility checker (V2 §5.5). Data: src/data/esim-devices.json (EDU – review,
 * manufacturer sources, last-reviewed date), loaded on first interaction as its own chunk.
 * Answers yes / no / "depends on region" with the manufacturer note, the how-to-check steps for
 * iPhone and Android, and the source. A compatible phone can hand off to the app.
 */
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from '../ui/Icon'
import { score } from '../../lib/search'
import { openHandoff } from '../../lib/handoff-events'
import { duration, ease } from '../../lib/motion'
import type { EsimCopy } from '../../i18n/esim'

type Model = { id: string; name: string; aliases: string[]; esim: 'yes' | 'no' | 'region'; note: { ar: string; en: string; ku: string | null } | null; source: string }
type Brand = { id: string; name: string; nameAr: string; os: 'ios' | 'android'; models: Model[] }
type Data = { lastReviewed: string; sources: { id: string; title: string; url: string }[]; brands: Brand[]; disclaimer: Record<string, string | null> }
type Hit = Model & { brand: Brand }

export default function EsimChecker({ copy, locale, page, variant = 'full' }: { copy: EsimCopy['checker']; locale: 'ar' | 'en' | 'ku'; page: string; variant?: 'full' | 'compact' }) {
  const [data, setData] = useState<Data | null>(null)
  const [q, setQ] = useState('')
  const [pick, setPick] = useState<Hit | null>(null)
  const [os, setOs] = useState<'ios' | 'android'>('ios')
  const loading = useRef(false)
  const load = () => {
    if (data || loading.current) return
    loading.current = true
    import('../../data/esim-devices.json').then((m) => setData(m.default as unknown as Data))
  }
  useEffect(() => {
    if (variant === 'full') load()
  })

  const all = useMemo<Hit[]>(() => (data ? data.brands.flatMap((b) => b.models.map((m) => ({ ...m, brand: b }))) : []), [data])
  const results = useMemo(() => {
    if (q.trim().length < 2) return []
    return all
      .map((m) => ({ m, s: score(q, [m.name, `${m.brand.name} ${m.name}`, m.brand.nameAr, ...m.aliases]) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || a.m.name.localeCompare(b.m.name))
      .slice(0, 8)
      .map((x) => x.m)
  }, [q, all])

  const source = pick && data?.sources.find((s) => s.id === pick.source)
  const verdict = pick ? { yes: copy.yes, no: copy.no, region: copy.region }[pick.esim] : ''
  const tone = pick?.esim === 'yes' ? 'bg-volt text-forest' : pick?.esim === 'no' ? 'bg-forest text-paper' : 'bg-[color:var(--color-status-wait)] text-forest'
  const note = pick?.note ? pick.note[locale] || pick.note.ar : null
  const steps = (os === 'ios' ? copy.howIos : copy.howAndroid) as string[]

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-4">
        <label className="flex min-h-14 items-center gap-2 rounded-pill border-2 border-forest bg-paper px-4 text-forest">
          <Icon name="smartphone" className="size-5" />
          <span className="sr-only">{copy.title}</span>
          <input
            type="search"
            value={q}
            onFocus={load}
            onChange={(e) => {
              setQ(e.target.value)
              setPick(null)
              load()
            }}
            placeholder={copy.placeholder}
            className="min-w-0 flex-1 bg-transparent py-3 text-body outline-none"
            autoComplete="off"
            aria-describedby="esim-results-status"
          />
          {q && (
            <button type="button" className="grid size-10 place-items-center rounded-full" aria-label={copy.clear} onClick={() => { setQ(''); setPick(null) }}>
              <Icon name="close" className="size-5" />
            </button>
          )}
        </label>

        <p id="esim-results-status" className="sr-only" role="status">
          {q.trim().length >= 2 && data ? (results.length ? `${copy.results}: ${results.length}` : copy.noResult) : ''}
        </p>

        {!pick && results.length > 0 && (
          <ul className="overflow-hidden rounded-card border-2 border-line bg-paper text-forest">
            {results.map((m) => (
              <li key={`${m.brand.id}-${m.id}`} className="border-b border-line last:border-0">
                <button type="button" onClick={() => { setPick(m); setOs(m.brand.os) }} className="flex min-h-14 w-full items-center justify-between gap-3 px-4 text-start hover:bg-mint">
                  <span>
                    <bdi dir="ltr" className="font-bold">{m.name}</bdi>
                    <span className="ms-2 text-small text-soft">{locale === 'en' ? m.brand.name : m.brand.nameAr}</span>
                  </span>
                  <span className={`rounded-pill px-2 py-1 text-micro font-bold ${m.esim === 'yes' ? 'bg-volt' : m.esim === 'no' ? 'bg-forest text-paper' : 'bg-[color:var(--color-status-wait)]'}`}>
                    {m.esim === 'yes' ? '✓' : m.esim === 'no' ? '✕' : '?'}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {q.trim().length >= 2 && data && results.length === 0 && !pick && <p className="rounded-card bg-paper p-4 text-forest">{copy.noResult}</p>}

        <AnimatePresence mode="wait">
          {pick && (
            <motion.div key={pick.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.out } }} exit={{ opacity: 0, transition: { duration: duration.fast } }} className="overflow-hidden rounded-card border-2 border-forest bg-paper text-forest">
              <div className={`flex items-center gap-3 p-4 ${tone}`}>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-forest">
                  <Icon name={pick.esim === 'yes' ? 'check' : pick.esim === 'no' ? 'close' : 'info'} className="size-6" />
                </span>
                <div>
                  <p className="text-h3 font-bold">{verdict}</p>
                  <p className="text-small"><bdi dir="ltr">{pick.brand.name} {pick.name}</bdi></p>
                </div>
              </div>
              <div className="space-y-3 p-4">
                {pick.esim === 'region' && <p>{copy.regionBody}</p>}
                {note && <p className="text-soft">{note}</p>}
                {source && (
                  <p className="text-micro text-soft">
                    {copy.source}: <a href={source.url} className="link-u" rel="noopener" target="_blank">{source.title}</a> · {copy.reviewed} <bdi dir="ltr">{data?.lastReviewed}</bdi>
                  </p>
                )}
                {pick.esim !== 'no' && (
                  <button type="button" className="btn btn-primary btn-block" onClick={() => openHandoff({ target: { page, placement: 'esim_checker', detail: pick.id }, summary: { kind: 'note', title: `${pick.brand.name} ${pick.name}`, lines: [verdict] } })}>
                    {copy.cta}
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {(variant === 'full' || pick || (q.trim().length >= 2 && results.length === 0)) && (
          <div className="rounded-card bg-mint p-4 text-forest">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold">{copy.howTitle}</p>
              <div className="flex gap-1" role="radiogroup" aria-label={copy.howTitle}>
                {(['ios', 'android'] as const).map((o) => (
                  <button key={o} type="button" role="radio" aria-checked={os === o} onClick={() => setOs(o)} className={`chip ${os === o ? 'is-active' : ''}`}>
                    {o === 'ios' ? copy.ios : copy.android}
                  </button>
                ))}
              </div>
            </div>
            <ol className="mt-3 space-y-2">
              {steps.map((s, i) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-forest text-small font-bold text-volt tabular">{i + 1}</span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            {os === 'android' && <p className="mt-3 text-small text-soft">{copy.howDial}</p>}
            <p className="mt-3 text-micro text-soft">{copy.disclaimer}</p>
          </div>
        )}
      </div>
    </MotionConfig>
  )
}
