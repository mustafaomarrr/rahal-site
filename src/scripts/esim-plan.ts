/**
 * eSIM plan page: names the country from the results query, lets the person switch to another plan in place (the
 * total, the address and the checkout link follow) and carries the query to checkout.
 */
import { announcer, carryQuery, setText, tripBase } from './detail-common'

export function initEsimPlan() {
  const root = document.querySelector<HTMLElement>('[data-esim-plan]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.esimPlan!) as { names: Record<string, string>; intl: string; currency: string }
  const nf = new Intl.NumberFormat(cfg.intl)
  const money = (n: number) => `${nf.format(n)} ${cfg.currency}`
  const say = announcer(root)

  /* ── The country, or the bundle (no flag, a globe) ── */
  const asked = (new URLSearchParams(location.search).get('country') ?? '').toUpperCase()
  const code = asked in cfg.names ? asked : 'TR'
  setText(root, '[data-country]', cfg.names[code])
  const img = root.querySelector<HTMLImageElement>('[data-flag]')
  if (img && code !== 'TR') {
    const country = /^[A-Z]{2}$/.test(code) && code !== 'EU'
    img.hidden = !country
    root.querySelector<HTMLElement>('[data-globe]')!.hidden = country
    if (country) img.src = `/flags/${code.toLowerCase()}.svg`
  }

  /* ── The plan ─────────────────────────────────────── */
  const plans = [...root.querySelectorAll<HTMLInputElement>('input[name="plan"]')]
  const lens = [...root.querySelectorAll<HTMLInputElement>('[data-len]')]
  const picked = () => plans.find((p) => p.checked) ?? plans[0]
  const size = (p: HTMLInputElement) => Number(p.dataset.gb) || Infinity // 0 GB on the list means unlimited

  const show = () => {
    const p = picked()
    const price = Number(p.dataset.price)
    setText(root, '[data-plan-label]', p.dataset.label!)
    setText(root, '[data-plan-price]', money(price))
    setText(root, '[data-plan-inst]', p.dataset.inst!)
    root.querySelectorAll<HTMLElement>('[data-buy]').forEach((a) => (a.dataset.carry = `kind=esim&plan=${p.value}`))
    history.replaceState(history.state, '', location.pathname.replace(/\/plan\/\d+/, `/plan/${p.value}`) + location.search)
    carryQuery(root)
    total(price)
    tripBase(price) // "Complete your trip" adds its picks and answers with trip:total
  }
  const total = (n: number) => {
    const extras = n - Number(picked().dataset.price)
    setText(root, '[data-plan-total]', money(n))
    setText(root, '[data-plan-extras-sum]', money(extras))
    root.querySelector<HTMLElement>('[data-plan-extras]')!.hidden = extras <= 0
  }
  document.addEventListener('trip:total', (e) => total((e as CustomEvent<number>).detail))

  const change = () => {
    show()
    const p = picked()
    say(`${p.dataset.label} · ${money(Number(p.dataset.price))}`)
  }
  plans.forEach((p) => p.addEventListener('change', change))
  // Another length keeps the size, or takes the nearest bigger one (the biggest when there is none).
  lens.forEach((l) => l.addEventListener('change', () => {
    const want = size(picked())
    const groups = [...root.querySelectorAll<HTMLElement>('[data-group]')]
    groups.forEach((g) => (g.hidden = g.dataset.group !== l.value))
    const there = [...groups.find((g) => !g.hidden)!.querySelectorAll<HTMLInputElement>('input')]
    ;(there.find((p) => size(p) >= want) ?? there[there.length - 1]).checked = true
    change()
  }))
  // Coming back with the browser's own form memory: the page's plan wins.
  const own = location.pathname.match(/\/plan\/(\d+)/)?.[1]
  const mine = plans.find((p) => p.value === own)
  if (mine) {
    mine.checked = true
    const g = mine.closest<HTMLElement>('[data-group]')!
    root.querySelectorAll<HTMLElement>('[data-group]').forEach((x) => (x.hidden = x !== g))
    lens.forEach((l) => (l.checked = l.value === g.dataset.group))
  }
  show()
}
