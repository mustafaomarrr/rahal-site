/**
 * Redraws the flight cards for the route in the address: how long each leg takes, where it stops and when it
 * lands, worked out from real airport positions (src/lib/route-legs.ts). Airlines that don't fly the route
 * leave the list, and the Best / Cheapest / Fastest tags move to the flights that earn them.
 */
import { hm } from '../lib/flight-time'
import { cityOf, flies, planFlight, type LegPlan } from '../lib/route-legs'

export type LegWords = {
  h: string
  m: string
  direct: string
  stop: string
  layover: string
  tags: { best: string; cheap: string; fast: string }
}

export const legDur = (min: number, w: { h: string; m: string }) => `${Math.floor(min / 60)}${w.h} ${min % 60 ? `${min % 60}${w.m}` : ''}`.trim()

/** Writes a time, with a small +1 when it falls on the next day. */
export function setTime(el: Element | null, min: number, supClass = '') {
  if (!el) return
  el.textContent = hm(min)
  if (min < 1440) return
  const sup = document.createElement('sup')
  if (supClass) sup.className = supClass
  sup.textContent = `+${Math.floor(min / 1440)}`
  el.append(sup)
}

export function paintLegs(root: HTMLElement, w: LegWords, from: string, to: string, out: Date, back: Date | null, name: (code: string) => string) {
  const list = root.querySelector<HTMLElement>('[data-list]')
  if (!list) return
  // The page's styles are scoped by an attribute: anything made here carries it too.
  const scope = [...list.attributes].find((a) => a.name.startsWith('data-astro-cid'))?.name
  const make = (tag: string, cls = '', text = '') => {
    const el = document.createElement(tag)
    if (scope) el.setAttribute(scope, '')
    if (cls) el.className = cls
    if (text) el.textContent = text
    return el
  }
  const clock = list.querySelector('.tl-wait svg')

  const timeline = (ol: Element, leg: LegPlan, a: string, b: string, airline: string) => {
    const at = (t: number, code: string) => {
      const li = make('li', 'tl-at')
      const box = make('span', 'tl-t')
      const time = make('bdi')
      setTime(time, t)
      box.append(time)
      const place = make('span')
      place.append(`${name(cityOf(code))} `, make('bdi', 'tl-code', code))
      li.append(box, place)
      return li
    }
    const codes = { A: a, V: leg.via, B: b }
    ol.replaceChildren(
      ...leg.segs.flatMap((s, n) => {
        const fly = make('li', 'tl-fly')
        fly.append(make('span', 'ltr-run', airline), ` · ${legDur(s.len, w)}`)
        const wait = make('li', 'tl-wait')
        if (clock) wait.append(clock.cloneNode(true))
        wait.append(`${w.layover} ${name(cityOf(leg.via))} · ${legDur(leg.wait, w)}`)
        return [...(n ? [wait] : []), at(s.a, codes[s.from]), fly, at(s.b, codes[s.to])]
      }),
    )
  }

  const cards = [...list.querySelectorAll<HTMLElement>('[data-item]')].filter((card) => {
    const on = flies(card.dataset.air!, from, to)
    if (!on) card.remove()
    return on
  })
  // The airline filter only offers who is on the list.
  const here = new Set(cards.map((c) => c.dataset.air))
  root.querySelectorAll<HTMLInputElement>('[data-group="air"] input').forEach((i) => here.has(i.value) || i.closest('label')?.remove())

  for (const card of cards) {
    const dep = (key: string) => card.querySelector(`.f-legs [data-leg="${key}"] .fl-t`)!.textContent!.trim()
    const x = { air: card.dataset.air!, out: { dep: dep('out'), dur: 400, stops: 0 as const, via: '' }, back: { dep: dep('back'), dur: 400, stops: 0 as const, via: '' } }
    const plan = planFlight(x, from, to, out, back)
    for (const key of ['out', 'back'] as const) {
      const leg = plan[key]
      const [a, b] = key === 'out' ? [from, to] : [to, from]
      const row = card.querySelector<HTMLElement>(`.f-legs [data-leg="${key}"]`)!
      row.querySelector('.fl-d')!.textContent = legDur(leg.dur, w)
      row.querySelector('.fl-line')!.replaceChildren(...(leg.stops ? [make('i')] : []))
      const line = row.querySelector('.fl-s')!
      if (leg.stops) line.replaceChildren(`${w.stop} · `, make('bdi', '', leg.via))
      else line.textContent = w.direct
      setTime(row.querySelector('.is-arr .fl-t'), leg.arr)
      const ol = card.querySelector(`.tls [data-leg="${key}"] .tl-list`)
      if (ol) timeline(ol, leg, a, b, card.dataset.name ?? '')
    }
    const lands = (m: number) => `${hm(m)}${m >= 1440 ? ` +${Math.floor(m / 1440)}` : ''}`
    const total = plan.out.dur + (back ? plan.back.dur : 0)
    Object.assign(card.dataset, {
      arr: lands(plan.out.arr),
      durLabel: legDur(plan.out.dur, w),
      dur: String(total),
      stops: String(plan.out.stops),
      best: String(Math.round(Number(card.dataset.base) * (1 + total / 1000))),
    })
    // Compare: departure and landing, both ways, then the time in the air and on the ground.
    const rows = JSON.parse(card.dataset.cmp ?? '[]') as [string, string][]
    const say = (l: LegPlan) => `${l.dep} – ${lands(l.arr)} · ${l.stops ? w.stop : w.direct}`
    if (rows.length > 2) {
      rows[0][1] = say(plan.out)
      rows[1][1] = say(plan.back)
      rows[2][1] = `${legDur(plan.out.dur, w)} / ${legDur(plan.back.dur, w)}`
      card.dataset.cmp = JSON.stringify(rows)
    }
  }

  // Tags: one card each, best first.
  list.querySelectorAll('.f-who .tag-s').forEach((x) => x.remove())
  const least = (key: string) => cards.reduce((a, b) => (Number(b.dataset[key]) < Number(a.dataset[key]) ? b : a))
  if (!cards.length) return
  for (const [key, text, cls] of [['best', w.tags.best, 'tag-s is-good'], ['base', w.tags.cheap, 'tag-s'], ['dur', w.tags.fast, 'tag-s']] as const) {
    const who = least(key).querySelector('.f-who')
    if (who && !who.querySelector('.tag-s')) who.append(make('span', cls, text))
  }
}
