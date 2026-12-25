/**
 * "My trip covers" on /services/esim/regional: pick countries, days and data; shows one regional eSIM next to a
 * local eSIM per country, cheaper first (src/lib/esim-trip.ts). Deep link ?with=FR,IT&days=15&gb=5 fills it in.
 * Words, prices and links come from the page (#trip-data); every name shown is from our own data, escaped anyway.
 */
import { compareTrip, type TripData, type TripOption } from '../lib/esim-trip'
import { formatPageNumber } from '../lib/i18n'
import { fold } from '../lib/search'
import { sure } from './sure'

type Words = Record<string, string>
type Payload = {
  data: TripData
  nf: string
  plural: string
  currency: string
  days: { one: string; few: string; other: string }
  w: Words
  unlimited: string
  regions: Record<string, { name: string; href: string }>
}

const root = document.querySelector<HTMLElement>('[data-trip]')
const raw = document.getElementById('trip-data')?.textContent

if (root && raw) {
  const p = JSON.parse(raw) as Payload
  const w = p.w
  const nf = new Intl.NumberFormat(p.nf)
  const pr = new Intl.PluralRules(p.plural)
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
  const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k: string) => v[k] ?? m)
  const money = (n: number) => `${nf.format(n)} ${p.currency}`
  const dayText = (n: number) => {
    const r = pr.select(n)
    return `${nf.format(n)} ${r === 'one' ? p.days.one : r === 'few' ? p.days.few : p.days.other}`
  }
  const gbText = (gb: number) => (gb === 0 ? p.unlimited : `${nf.format(gb)} GB`)

  const form = root.querySelector<HTMLFormElement>('[data-trip-form]')!
  const q = root.querySelector<HTMLInputElement>('[data-trip-q]')!
  const rows = [...root.querySelectorAll<HTMLLIElement>('[data-trip-list] > li')]
  const hay = rows.map((li) => (li.dataset.hay ?? '').split('|').map(fold))
  const boxes = rows.map((li) => li.querySelector<HTMLInputElement>('input')!)
  const byCode = new Map(boxes.map((b) => [b.value, b]))
  const chips = root.querySelector<HTMLUListElement>('[data-trip-chips]')!
  const none = root.querySelector<HTMLElement>('[data-trip-none]')!
  const clearAll = root.querySelector<HTMLButtonElement>('[data-trip-clear]')!
  const noMatch = root.querySelector<HTMLElement>('[data-trip-nomatch]')!
  const out = root.querySelector<HTMLElement>('[data-trip-out]')!
  const empty = root.querySelector<HTMLElement>('[data-trip-empty]')!
  const status = root.querySelector<HTMLElement>('[data-trip-status]')!

  // Picked countries, in the order they were picked (the chips and the local list follow it).
  let picked: string[] = []

  const radio = (name: string) => Number((form.elements.namedItem(name) as RadioNodeList).value)
  const setRadio = (name: string, value: string) => {
    const list = form.elements.namedItem(name) as RadioNodeList
    for (const el of list) if ((el as HTMLInputElement).value === value) (el as HTMLInputElement).checked = true
  }

  // Chips: a copy of the page's scoped-style attribute keeps them styled (they are built here, not by Astro).
  const scope = [...chips.attributes].find((a) => a.name.startsWith('data-astro-cid'))?.name
  const drawChips = () => {
    chips.replaceChildren(
      ...picked.map((code) => {
        const b = byCode.get(code)!
        const li = document.createElement('li')
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.dataset.code = code
        btn.setAttribute('aria-label', fill(w.remove, { country: b.dataset.name ?? code }))
        btn.innerHTML = `<img src="${esc(b.dataset.flag ?? '')}" alt="" width="28" height="28"><span class="tp-chip-name">${esc(b.dataset.name ?? code)}</span><svg class="tp-chip-x" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`
        if (scope) for (const el of [li, btn, ...btn.querySelectorAll('*')]) el.setAttribute(scope, '')
        li.append(btn)
        return li
      }),
    )
    none.hidden = picked.length > 0
    clearAll.hidden = picked.length < 2
  }

  // The first draw (from the address) says nothing and leaves the address as it is.
  let ready = false
  let sayTimer = 0
  let said = ''
  const say = (text: string) => {
    if (!ready) return
    clearTimeout(sayTimer)
    sayTimer = window.setTimeout(() => {
      if (text === said) return
      said = text
      status.textContent = text
    }, 500)
  }

  const label = (o: TripOption) =>
    o.kind === 'region' ? fill(w.region, { region: p.regions[o.region]?.name ?? o.region }) : o.picks.length === 1 ? w.localOne : fill(w.local, { n: nf.format(o.picks.length) })

  const card = (o: TripOption, best: boolean, saving: number) => {
    const badges = best ? `<p class="tp-badges"><span class="tp-badge">${esc(w.cheapest)}</span>${saving > 0 ? `<span class="tp-save">${esc(fill(w.saves, { amount: money(saving) }))}</span>` : ''}</p>` : ''
    const head = `<div class="tp-opt-head"><h4 class="font-bold">${esc(label(o))}</h4><p class="tp-price"><bdi>${esc(money(o.price))}</bdi></p></div>`
    if (o.kind === 'region') {
      const href = `${p.regions[o.region]?.href ?? ''}&days=${o.plan.days}&gb=${o.plan.gb}`
      return `<article class="tp-opt${best ? ' is-best' : ''}">${badges}${head}
        <p class="mt-1 text-small text-soft">${esc(w.regionLine)}</p>
        <p class="mt-2 font-bold"><bdi>${esc(gbText(o.plan.gb))}</bdi> · ${esc(dayText(o.plan.days))}</p>
        <a class="btn ${best ? 'btn-primary' : 'btn-outline'} mt-3 w-full" href="${esc(href)}">${esc(w.see)}</a></article>`
    }
    const first = o.picks[0].plan
    const rowsHtml = o.picks
      .map((x) => {
        const b = byCode.get(x.country)
        const name = b?.dataset.name ?? x.country
        return `<li class="tp-row"><img src="${esc(b?.dataset.flag ?? '')}" alt="" width="24" height="24"><a href="${esc(b?.dataset.href ?? '')}" aria-label="${esc(fill(w.seeLocal, { country: name }))}">${esc(name)}</a><span class="shrink-0 tabular-nums"><bdi>${esc(money(x.price))}</bdi></span></li>`
      })
      .join('')
    const split = o.picks.length > 1 ? `<p class="mt-2 text-small font-bold">${esc(fill(w.split, { days: dayText(first.days), gb: gbText(first.gb) }))}</p>` : `<p class="mt-2 font-bold"><bdi>${esc(gbText(first.gb))}</bdi> · ${esc(dayText(first.days))}</p>`
    return `<article class="tp-opt${best ? ' is-best' : ''}">${badges}${head}
      <p class="mt-1 text-small text-soft">${esc(w.localLine)}</p>${split}
      <ul class="tp-rows" role="list">${rowsHtml}</ul>
      ${o.picks.length > 1 ? `<p class="tp-total"><span>${esc(w.total)}</span><bdi>${esc(money(o.price))}</bdi></p>` : ''}</article>`
  }

  const run = () => {
    const ask = { countries: picked, days: radio('days'), gb: radio('gb') }
    const opts = compareTrip(ask, p.data)
    empty.hidden = picked.length > 0
    if (!picked.length) {
      out.innerHTML = ''
      say(w.empty)
    } else if (!opts.length) {
      out.innerHTML = `<p class="text-soft">${esc(w.noPlan)}</p>`
      say(w.noPlan)
    } else {
      const saving = opts.length > 1 ? opts[1].price - opts[0].price : 0
      out.innerHTML = opts.map((o, i) => card(o, i === 0 && opts.length > 1, saving)).join('')
      say(fill(w.status, { option: label(opts[0]), amount: money(opts[0].price) }))
    }
    if (scope) for (const el of out.querySelectorAll('*')) el.setAttribute(scope, '')
    if (!ready) return
    // Keep the address shareable: ?with=FR,IT&days=15&gb=5 (no history entry per tap).
    const u = new URL(location.href)
    if (picked.length) u.searchParams.set('with', picked.join(','))
    else u.searchParams.delete('with')
    u.searchParams.set('days', String(ask.days))
    u.searchParams.set('gb', String(ask.gb))
    history.replaceState(history.state, '', u)
  }

  const setPicked = (codes: string[]) => {
    picked = [...new Set(codes.filter((c) => byCode.has(c)))]
    for (const b of boxes) b.checked = picked.includes(b.value)
    drawChips()
    run()
  }

  form.addEventListener('change', (e) => {
    const el = e.target as HTMLInputElement
    if (el.name === 'c') {
      picked = el.checked ? [...picked.filter((c) => c !== el.value), el.value] : picked.filter((c) => c !== el.value)
      drawChips()
    }
    run()
  })

  chips.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-code]')
    if (!btn) return
    const i = picked.indexOf(btn.dataset.code!)
    setPicked(picked.filter((c) => c !== btn.dataset.code))
    // Focus goes to the next chip, or the one before, or the search box when none is left.
    const next = chips.querySelectorAll<HTMLButtonElement>('button')[Math.min(i, picked.length - 1)]
    ;(next ?? q).focus()
  })

  clearAll.addEventListener('click', async () => {
    if (!(await sure('countries', { fill: { n: formatPageNumber(picked.length) } }))) return
    setPicked([])
    q.focus()
  })

  q.addEventListener('input', () => {
    const s = fold(q.value.trim())
    let shown = 0
    rows.forEach((li, i) => {
      const hit = !s || hay[i].some((h) => h.includes(s))
      li.hidden = !hit
      if (hit) shown++
    })
    noMatch.hidden = shown > 0
  })
  // Enter in the search box picks the first country that matches.
  q.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return
    e.preventDefault()
    const i = rows.findIndex((li) => !li.hidden)
    if (i < 0) return
    const b = boxes[i]
    if (!b.checked) setPicked([...picked, b.value])
    q.value = ''
    q.dispatchEvent(new Event('input'))
  })

  // "Compare for my trip" on a region card fills in a sample trip for that region, without reloading.
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-trip-with]')
    if (!a) return
    e.preventDefault()
    setPicked((a.dataset.tripWith ?? '').split(','))
    document.getElementById('trip')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    q.focus({ preventScroll: true })
  })

  const params = new URLSearchParams(location.search)
  if (params.get('days')) setRadio('days', params.get('days')!)
  if (params.get('gb')) setRadio('gb', params.get('gb')!)
  setPicked((params.get('with') ?? '').toUpperCase().split(',').filter(Boolean))
  ready = true
}
