/**
 * Planner sheets: place search, dates, counters. Built on the shared <Sheet> (spring, drag from the
 * header, focus trap, Esc, focus return). No prices or availability anywhere (V2 §3.1).
 */
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { Sheet } from '../ui/Sheet'
import { Icon } from '../ui/Icon'
import { Stepper } from '../ui/Stepper'
import { score } from '../../lib/search'
import { addDays, daysBetween, fromISO } from '../../lib/planner'
import { longDate, monthGrid, monthLabel, shortDate, todayISO, weekdayHeaders, type Locale } from '../../lib/dates'

import type { PlaceOption } from '../../lib/pack'
export type { PlaceOption }

// ───────────────────────── Place search ─────────────────────────
export function PlaceSheet({
  open,
  onClose,
  title,
  placeholder,
  noResults,
  popularLabel,
  closeLabel,
  places,
  selected,
  onPick,
}: {
  open: boolean
  onClose: () => void
  title: string
  placeholder: string
  noResults: string
  popularLabel: string
  closeLabel: string
  places: PlaceOption[]
  selected?: string | null
  onPick: (id: string) => void
}) {
  const [q, setQ] = useState('')
  const [wasOpen, setWasOpen] = useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) setQ('')
  }
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => input.current?.focus(), 60)
      return () => window.clearTimeout(t)
    }
  }, [open])
  const results = useMemo(() => {
    if (q.trim().length < 1) return places.filter((p) => p.popular)
    return places
      .map((p) => ({ p, s: score(q, [p.name, p.country, p.iata ?? '', ...p.keywords]) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((x) => x.p)
  }, [q, places])
  return (
    <Sheet
      open={open}
      onClose={onClose}
      labelledBy="place-sheet-title"
      header={
        <div className="pt-1">
          <div className="flex items-center justify-between gap-2">
            <h2 id="place-sheet-title" className="text-h2 font-bold">{title}</h2>
            <button type="button" onClick={onClose} className="-me-2 grid size-12 place-items-center rounded-pill" aria-label={closeLabel}>
              <Icon name="close" />
            </button>
          </div>
          <label className="mt-3 flex min-h-12 items-center gap-2 rounded-pill border-2 border-forest bg-paper px-4">
            <Icon name="search" className="size-5 text-soft" />
            <span className="sr-only">{placeholder}</span>
            <input
              ref={input}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={placeholder}
              className="min-w-0 flex-1 bg-transparent py-2 text-body outline-none"
              enterKeyHint="search"
              autoComplete="off"
            />
          </label>
        </div>
      }
      footer={
        <button type="button" className="btn btn-outline btn-block" onClick={onClose}>
          {closeLabel}
        </button>
      }
    >
      {q.trim().length < 1 && <p className="pb-2 text-small font-bold text-soft">{popularLabel}</p>}
      {results.length === 0 ? (
        <p className="py-6 text-center text-soft" role="status">{noResults}</p>
      ) : (
        <ul className="divide-y divide-line pb-4" aria-live="polite">
          {results.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => onPick(p.id)} aria-current={selected === p.id ? 'true' : undefined} className="flex min-h-16 w-full items-center gap-3 py-2 text-start hover:bg-mint/60">
                {p.thumb ? (
                  <img src={p.thumb} alt="" width={48} height={48} loading="lazy" decoding="async" className="size-12 shrink-0 rounded-chip object-cover" />
                ) : (
                  <span className="grid size-12 shrink-0 place-items-center rounded-chip bg-mint"><Icon name="place" className="size-5" /></span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">{p.name}</span>
                  <span className="block truncate text-small text-soft">{p.country}</span>
                </span>
                {p.iata && <bdi dir="ltr" className="rounded-pill bg-mint px-2 py-1 text-small font-bold">{p.iata}</bdi>}
                {selected === p.id && <Icon name="check" className="size-5" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </Sheet>
  )
}

// ───────────────────────── Dates ─────────────────────────
export type DateLabels = { title: string; start: string; end: string; confirm: string; clear: string; nights: string; night: string; close: string; pick: string }

export function DateSheet({
  open,
  onClose,
  mode,
  start,
  end,
  onConfirm,
  labels,
  locale,
}: {
  open: boolean
  onClose: () => void
  mode: 'range' | 'single'
  start: string | null
  end: string | null
  onConfirm: (start: string | null, end: string | null) => void
  labels: DateLabels
  locale: Locale
}) {
  const today = todayISO()
  const [s, setS] = useState<string | null>(start)
  const [e, setE] = useState<string | null>(end)
  const [focusDay, setFocusDay] = useState<string>(start ?? today)
  const grid = useRef<HTMLDivElement>(null)
  const [wasOpen, setWasOpen] = useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) {
      setS(start)
      setE(end)
      setFocusDay(start ?? today)
    }
  }
  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => grid.current?.querySelector<HTMLButtonElement>(`[data-day="${start ?? today}"]`)?.focus({ preventScroll: false }), 120)
      return () => window.clearTimeout(t)
    }
  }, [open, start, end, today])
  const months = useMemo(() => {
    const d = fromISO(today)
    return Array.from({ length: 12 }, (_, i) => {
      const m = new Date(d.getFullYear(), d.getMonth() + i, 1)
      return { y: m.getFullYear(), m: m.getMonth() }
    })
  }, [today])
  const heads = useMemo(() => weekdayHeaders(locale), [locale])
  const pick = (iso: string) => {
    setFocusDay(iso)
    if (mode === 'single') return setS(iso)
    if (!s || e || iso <= s) {
      setS(iso)
      setE(null)
    } else setE(iso)
  }
  const onKey = (ev: KeyboardEvent<HTMLDivElement>) => {
    const rtl = getComputedStyle(ev.currentTarget).direction === 'rtl'
    const map: Record<string, number> = { ArrowUp: -7, ArrowDown: 7, [rtl ? 'ArrowLeft' : 'ArrowRight']: 1, [rtl ? 'ArrowRight' : 'ArrowLeft']: -1 }
    const step = map[ev.key]
    if (!step) return
    ev.preventDefault()
    let next = addDays(focusDay, step)
    if (next < today) next = today
    setFocusDay(next)
    window.requestAnimationFrame(() => grid.current?.querySelector<HTMLButtonElement>(`[data-day="${next}"]`)?.focus())
  }
  const nights = s && e ? daysBetween(s, e) : 0
  const valid = mode === 'single' ? Boolean(s) : Boolean(s && e)
  const pillCls = (active: boolean) => `flex min-h-14 flex-1 flex-col justify-center rounded-chip border-2 px-3 ${active ? 'border-forest bg-mint' : 'border-line'}`
  return (
    <Sheet
      open={open}
      onClose={onClose}
      labelledBy="date-sheet-title"
      header={
        <div className="pt-1">
          <div className="flex items-center justify-between gap-2">
            <h2 id="date-sheet-title" className="text-h2 font-bold">{labels.title}</h2>
            <button type="button" onClick={onClose} className="-me-2 grid size-12 place-items-center rounded-pill" aria-label={labels.close}>
              <Icon name="close" />
            </button>
          </div>
          <div className="mt-3 flex items-stretch gap-2" aria-live="polite">
            <div className={pillCls(!s || mode === 'single' || Boolean(s && !e))}>
              <span className="text-micro text-soft">{labels.start}</span>
              <span className="font-bold">{s ? shortDate(s, locale) : labels.pick}</span>
            </div>
            {mode === 'range' && (
              <div className={pillCls(Boolean(s && !e))}>
                <span className="text-micro text-soft">{labels.end}</span>
                <span className="font-bold">{e ? shortDate(e, locale) : labels.pick}</span>
              </div>
            )}
            {mode === 'range' && nights > 0 && (
              <span className="grid min-w-14 place-items-center rounded-chip bg-volt px-2 text-center text-small font-bold">
                <span className="tabular">{nights}</span>
                <span className="text-micro">{nights === 1 ? labels.night : labels.nights}</span>
              </span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-7 text-center text-micro font-bold text-soft" aria-hidden>
            {heads.map((h, i) => (
              <span key={i}>{h}</span>
            ))}
          </div>
        </div>
      }
      footer={
        <div className="flex gap-2">
          <button type="button" className="btn btn-outline shrink-0 whitespace-nowrap px-5" onClick={() => { setS(null); setE(null) }}>
            {labels.clear}
          </button>
          <button type="button" className="btn btn-primary min-w-0 flex-1" disabled={!valid} onClick={() => onConfirm(s, mode === 'single' ? null : e)}>
            {labels.confirm}
          </button>
        </div>
      }
    >
      <div ref={grid} onKeyDown={onKey} className="space-y-6 pb-4">
        {months.map(({ y, m }) => (
          <section key={`${y}-${m}`} aria-label={monthLabel(y, m, locale)}>
            <h3 className="sticky top-0 z-10 bg-paper py-2 font-bold">{monthLabel(y, m, locale)}</h3>
            <div className="grid grid-cols-7 gap-y-1">
              {monthGrid(y, m).map((iso, i) => {
                if (!iso) return <span key={i} aria-hidden />
                const past = iso < today
                const isS = iso === s
                const isE = iso === e
                const inRange = Boolean(s && e && iso > s && iso < e)
                return (
                  <button
                    key={iso}
                    type="button"
                    data-day={iso}
                    disabled={past}
                    tabIndex={iso === focusDay ? 0 : -1}
                    aria-pressed={isS || isE}
                    aria-label={longDate(iso, locale)}
                    onClick={() => pick(iso)}
                    className={`relative grid h-12 place-items-center text-body tabular ${inRange ? 'bg-mint' : ''} ${isS && e ? 'rounded-s-pill bg-mint' : ''} ${isE ? 'rounded-e-pill bg-mint' : ''} disabled:text-line`}
                  >
                    <span className={`grid size-11 place-items-center rounded-full ${isS || isE ? 'bg-forest font-bold text-volt' : iso === today ? 'border-2 border-forest' : ''}`}>
                      {Number(iso.slice(8))}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </Sheet>
  )
}

// ───────────────────────── Counters (travellers / guests) ─────────────────────────
export type CounterRow = { key: string; label: string; hint?: string; value: number; min: number; max: number }

export function CounterSheet({
  open,
  onClose,
  title,
  rows,
  onChange,
  doneLabel,
  closeLabel,
  minusLabel,
  plusLabel,
}: {
  open: boolean
  onClose: () => void
  title: string
  rows: CounterRow[]
  onChange: (key: string, delta: number) => void
  doneLabel: string
  closeLabel: string
  minusLabel: string
  plusLabel: string
}) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      labelledBy="counter-sheet-title"
      header={
        <div className="flex items-center justify-between gap-2 pt-1">
          <h2 id="counter-sheet-title" className="text-h2 font-bold">{title}</h2>
          <button type="button" onClick={onClose} className="-me-2 grid size-12 place-items-center rounded-pill" aria-label={closeLabel}>
            <Icon name="close" />
          </button>
        </div>
      }
      footer={
        <button type="button" className="btn btn-primary btn-block" onClick={onClose}>
          {doneLabel}
        </button>
      }
    >
      <div className="pb-2">
        {rows.map((r) => (
          <Stepper key={r.key} label={r.label} hint={r.hint} value={r.value} min={r.min} max={r.max} onChange={(d) => onChange(r.key, d)} minusLabel={minusLabel} plusLabel={plusLabel} />
        ))}
      </div>
    </Sheet>
  )
}
