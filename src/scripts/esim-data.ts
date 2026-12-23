/**
 * "How much data do I need?" helper behaviour (see components/astro/EsimDataCalc.astro).
 * Country select, days stepper, quick profiles and hour steps per activity → suggested plan size and a link to the
 * matching eSIM plans. On the own page (fromUrl) it opens on ?country= and ?days= and keeps them in the address.
 */
import { mbPerDay, roundGb, suggestPlan, tripGb, type Usage } from '../lib/esim-data'

type Words = { one: string; few: string; other: string }
type Payload = {
  usage: Usage[]
  presets: Record<string, Record<string, number>>
  sizes: number[]
  headroom: number
  days: { min: number; max: number; start: number }
  names: Record<string, string>
  fromUrl: boolean
  numberLocale: string
  plural: string
  base: string
  t: { result: { title: string; unlimited: string; need: string; perDay: string; cta: string; ctaUnlimited: string }; days: Words }
}

const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '')

// Not script[data-esim-data]: the phone checker keeps its JSON in a script tag with that same attribute.
for (const root of document.querySelectorAll<HTMLElement>('[data-esim-data]:not(script)')) {
  const data = JSON.parse(root.querySelector('[data-esim-data-json]')!.textContent!) as Payload
  const nf = new Intl.NumberFormat(data.numberLocale)
  const pr = new Intl.PluralRules(data.plural)
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!
  const select = $<HTMLSelectElement>('[data-ed-country]')
  const stepBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-ed-days]')]
  const presetBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-ed-preset]')]
  const hourBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-ed-h]')]
  const planEl = $('[data-ed-plan]')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

  const q = new URLSearchParams(location.search)
  let days = data.days.start
  let hours: Record<string, number> = { ...data.presets[presetBtns.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.edPreset ?? 'normal'] }
  if (data.fromUrl) {
    const c = (q.get('country') ?? '').toUpperCase()
    if (data.names[c]) select.value = c
    const n = Number(q.get('days'))
    if (n) days = Math.min(data.days.max, Math.max(data.days.min, Math.round(n)))
  }

  const dayWord = (n: number) => {
    const r = pr.select(n)
    return r === 'one' ? data.t.days.one : r === 'few' ? data.t.days.few : data.t.days.other
  }
  const gbText = (n: number) => `\u2066${nf.format(n)} GB\u2069`
  const sizeText = (n: number) => (n === 0 ? data.t.result.unlimited : gbText(n))
  const mbText = (mb: number) => (mb < 1024 ? `\u2066${nf.format(Math.round(mb / 10) * 10)} MB\u2069` : gbText(roundGb(mb / 1024)))
  const set = (sel: string, text: string) => ($(sel).textContent = text)
  let lastPlan = -1
  const status = $('[data-ed-status]')
  let sayTimer = 0
  let said = ''
  let ready = false
  const say = (msg: string) => {
    clearTimeout(sayTimer)
    sayTimer = window.setTimeout(() => {
      if (msg === said) return
      said = msg
      status.textContent = msg
    }, 450)
  }

  const render = () => {
    const country = select.value
    const gb = tripGb(data.usage, hours, days, data.headroom)
    const plan = suggestPlan(gb, data.sizes)
    set('[data-ed-days-out]', `${nf.format(days)} ${dayWord(days)}`)
    stepBtns[0].disabled = days <= data.days.min
    stepBtns[1].disabled = days >= data.days.max
    for (const b of hourBtns) b.setAttribute('aria-pressed', String(hours[b.dataset.edAct!] === Number(b.dataset.edH)))
    const preset = Object.entries(data.presets).find(([, p]) => data.usage.every((a) => p[a.id] === hours[a.id]))?.[0]
    for (const b of presetBtns) b.setAttribute('aria-pressed', String(b.dataset.edPreset === preset))

    planEl.textContent = sizeText(plan)
    if (plan !== lastPlan && lastPlan !== -1 && !reduce) {
      planEl.classList.remove('is-new')
      void planEl.offsetWidth
      planEl.classList.add('is-new')
    }
    lastPlan = plan
    set('[data-ed-need]', fill(data.t.result.need, { gb: gbText(roundGb(gb)), days: `${nf.format(days)} ${dayWord(days)}` }))
    if (ready) say(`${data.t.result.title}: ${sizeText(plan)}. ${$('[data-ed-need]').textContent}`)
    set('[data-ed-day]', fill(data.t.result.perDay, { mb: mbText(mbPerDay(data.usage, hours)) }))
    $('[data-ed-meter-wrap]').hidden = plan === 0
    $('[data-ed-big]').hidden = plan !== 0
    if (plan) $('[data-ed-meter]').style.inlineSize = `${Math.min(100, Math.max(4, Math.round((gb / plan) * 100)))}%`
    set('[data-ed-cta-text]', fill(plan === 0 ? data.t.result.ctaUnlimited : data.t.result.cta, { gb: sizeText(plan), country: data.names[country] ?? country }))
    $<HTMLAnchorElement>('[data-ed-cta]').href = `${data.base}?country=${encodeURIComponent(country)}&days=${days}&gb=${plan}`

    if (data.fromUrl) {
      q.set('country', country)
      q.set('days', String(days))
      history.replaceState(null, '', `${location.pathname}?${q}${location.hash}`)
    }
  }

  select.addEventListener('change', render)
  for (const b of stepBtns)
    b.addEventListener('click', () => {
      days = Math.min(data.days.max, Math.max(data.days.min, days + Number(b.dataset.edDays)))
      render()
    })
  for (const b of presetBtns)
    b.addEventListener('click', () => {
      hours = { ...data.presets[b.dataset.edPreset!] }
      render()
    })
  for (const b of hourBtns)
    b.addEventListener('click', () => {
      hours[b.dataset.edAct!] = Number(b.dataset.edH)
      render()
    })
  render()
  ready = true
}
