/**
 * eSIM results (components/astro/esim/EsimResults.astro): reads the country, the days and the data from the address, keeps
 * the list to one plan per data size, and points the one button at the picked plan. The address follows every pick.
 * ?state=loading | empty | error shows that state.
 */
import { plansFor, withData, lengthFor } from '../lib/esim-pick'
import { announcer, setText } from './detail-common'

type Cfg = { names: Record<string, string>; covers: Record<string, string>; title: string }
type Row = { el: HTMLElement; input: HTMLInputElement; gb: number; days: number; price: number }

export function initEsimResults() {
  const root = document.querySelector<HTMLElement>('[data-esim-results]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.esimResults!) as Cfg
  const q = new URLSearchParams(location.search)
  // Back from checkout: the address still carries what was bought.
  for (const k of ['kind', 'plan', 'via']) q.delete(k)
  const say = announcer(root)

  /* ── The place: a country, or a bundle of countries (no flag, a globe) ── */
  const asked = (q.get('country') ?? '').toUpperCase()
  const country = asked in cfg.names ? asked : 'TR'
  const covers = cfg.covers[country]
  q.set('country', country)
  setText(root, '[data-head]', `${cfg.title} ${cfg.names[country]}`)
  setText(root, '[data-country]', cfg.names[country])
  root.querySelectorAll<HTMLElement>('[data-covers]').forEach((el) => {
    if (covers) el.textContent = covers
    el.hidden = !covers && !('keep' in el.dataset)
  })
  if (country !== 'TR') {
    root.querySelectorAll<HTMLImageElement>('[data-flag]').forEach((img) => {
      img.hidden = !!covers
      if (!covers) img.src = `/flags/${country.toLowerCase()}.svg`
    })
    root.querySelectorAll<HTMLElement>('[data-globe]').forEach((g) => (g.hidden = !covers))
  }

  /* ── The plans ────────────────────────────────────── */
  const rows: Row[] = []
  root.querySelectorAll<HTMLElement>('[data-plan]').forEach((el) => {
    if (el.dataset.plan !== (covers ? country : '')) return el.remove()
    const input = el.querySelector('input')!
    rows.push({ el, input, gb: Number(input.dataset.gb), days: Number(input.dataset.days), price: Number(input.dataset.price) })
  })
  const lens = [...root.querySelectorAll<HTMLInputElement>('[data-len]')]
  const lengths = lens.map((l) => Number(l.value))
  const whole = (v: string | null, or: number, max: number) => (/^\d+$/.test(v ?? '') ? Math.min(max, Number(v)) : or)
  let need = Math.max(1, whole(q.get('days'), 7, lengths[lengths.length - 1]!))
  let gb = whole(q.get('gb'), 3, 999)

  const show = () => {
    const len = lengthFor(lengths, need)
    lens.forEach((l) => (l.checked = Number(l.value) === len))
    const list = plansFor(rows, need)
    rows.forEach((r) => (r.el.hidden = !list.includes(r)))
    const on = withData(list, gb)
    if (!on) return
    on.input.checked = true
    setText(root, '[data-sum-label]', on.input.dataset.label!)
    setText(root, '[data-sum-price]', on.input.dataset.money!)
    q.set('days', String(need))
    q.set('gb', String(gb))
    history.replaceState(history.state, '', `${location.pathname}?${q}`)
    // `via` sends checkout's back arrow here instead of to the plan's own page.
    root.querySelectorAll<HTMLAnchorElement>('[data-buy]').forEach((a) => (a.href = `${a.pathname}?${q}&kind=esim&plan=${on.input.value}&via=search`))
    root.querySelectorAll<HTMLAnchorElement>('[data-calc]').forEach((a) => (a.search = `?country=${country}&days=${need}`))
    root.querySelectorAll<HTMLAnchorElement>('[data-how]').forEach((a) => (a.href = `${a.pathname.replace(/\d+$/, on.input.value)}?${q}${a.hash}`))
    return on
  }
  const change = () => {
    const on = show()
    if (on) say(`${on.input.dataset.label} · ${on.input.dataset.money}`)
  }
  lens.forEach((l) => l.addEventListener('change', () => {
    need = Number(l.value)
    change()
  }))
  rows.forEach((r) => r.input.addEventListener('change', () => {
    gb = r.gb
    change()
  }))
  show()

  /* ── No plans, an error, or no connection ─────────── */
  const box = root.querySelector<HTMLElement>('[data-results]')!
  const empty = root.querySelector<HTMLElement>('[data-empty]')!
  const error = root.querySelector<HTMLElement>('[data-error]')!
  const text = (el: HTMLElement | null, t = '') => el && (el.textContent = t)
  const state = (s: string | null) => {
    root.classList.toggle('no-plans', s === 'loading' || s === 'empty' || s === 'error')
    box.classList.toggle('is-loading', s === 'loading')
    box.setAttribute('aria-busy', String(s === 'loading'))
    const note = root.querySelector<HTMLElement>('[data-loading-note]')
    text(note, s === 'loading' ? note?.dataset.text : '')
    empty.hidden = s !== 'empty'
    error.hidden = s !== 'error'
    text(root.querySelector('[data-alert]'), s === 'error' ? error.innerText : '')
  }
  const emptyWords = empty.querySelectorAll<HTMLElement>('[data-empty-text]')
  emptyWords.forEach((el) => text(el, el.dataset.emptyText))
  state(rows.length ? q.get('state') : 'empty')
  error.querySelector('[data-retry]')?.addEventListener('click', () => {
    q.delete('state')
    state(null)
    show()
    rows.find((r) => r.input.checked)?.input.focus()
  })
  const offline = root.querySelector<HTMLElement>('[data-offline-bar]')
  addEventListener('offline', () => offline && (offline.hidden = false))
  addEventListener('online', () => offline && (offline.hidden = true))
}
