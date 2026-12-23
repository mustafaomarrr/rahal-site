/**
 * Travel guide v6 filters (Dec 17 2026): the hero search, four selects (region, trip style, season, visa ease),
 * the trip-style chips, and on phones a bottom sheet with the same filters that applies on "Show results (N)".
 * Items are [data-item] with data-slug, data-name, data-region, data-styles, data-seasons and data-ease.
 * Region changes turn the globe (guide:turn); every change tells the globe which pins still match (guide:match).
 * Without JS every destination shows and the filter tools stay hidden.
 */
type Key = 'region' | 'style' | 'season' | 'ease'
type State = Record<Key, string> & { q: string }

import { formatPageNumber } from '../lib/i18n'
const root = document.querySelector<HTMLElement>('[data-browse]')

if (root) {
  const items = [...root.querySelectorAll<HTMLElement>('[data-item]')]
  const selects = [...document.querySelectorAll<HTMLSelectElement>('select[data-f]')]
  const chips = [...document.querySelectorAll<HTMLButtonElement>('[data-f-chip]')]
  const q = document.querySelector<HTMLInputElement>('[data-f-q]')
  const form = document.querySelector<HTMLFormElement>('[data-f-search]')
  const count = document.querySelector<HTMLElement>('[data-f-count]')
  const empty = document.querySelector<HTMLElement>('[data-f-empty]')
  const sheet = document.querySelector<HTMLDialogElement>('[data-f-sheet]')
  const sheetChips = [...(sheet?.querySelectorAll<HTMLButtonElement>('[data-s-chip]') ?? [])]
  const sheetRegion = sheet?.querySelector<HTMLSelectElement>('[data-s-region]')
  const sheetCount = sheet?.querySelector<HTMLElement>('[data-s-count]')
  const more = document.querySelector<HTMLButtonElement>('[data-f-more]')
  const badge = document.querySelector<HTMLElement>('[data-f-active]')
  let open = false
  const nf = { format: (n: number) => formatPageNumber(n) }
  const norm = (s: string) => s.toLocaleLowerCase().replace(/[ًٌٍَُِّْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim()

  const state: State = { q: '', region: 'all', style: 'all', season: 'all', ease: 'all' }
  let draft: State = { ...state }

  const matches = (it: HTMLElement, s: State) => {
    const term = norm(s.q)
    return (
      (s.region === 'all' || it.dataset.region === s.region) &&
      (s.style === 'all' || (it.dataset.styles ?? '').split(' ').includes(s.style)) &&
      (s.season === 'all' || (it.dataset.seasons ?? '').split(' ').includes(s.season)) &&
      (s.ease === 'all' || it.dataset.ease === s.ease) &&
      (!term || norm(it.dataset.name ?? '').includes(term))
    )
  }

  // With no filter or search, the first 12 show and the rest wait behind "Show all".
  const isDefault = (s: State) => !s.q.trim() && s.region === 'all' && s.style === 'all' && s.season === 'all' && s.ease === 'all'

  function render(animate = true) {
    let n = 0
    let folded = 0
    const fold = !open && isDefault(state)
    const shown: string[] = []
    for (const it of items) {
      const ok = matches(it, state)
      it.hidden = !ok
      const f = ok && fold && it.hasAttribute('data-more')
      it.classList.toggle('is-folded', f)
      if (f) folded++
      if (!ok) continue
      n++
      shown.push(it.dataset.slug ?? '')
      if (animate) {
        it.classList.remove('is-shown')
        void it.offsetWidth
        it.classList.add('is-shown')
        it.style.setProperty('--i', String(Math.min(n, 12)))
      }
    }
    if (count) count.textContent = nf.format(n)
    if (more) more.hidden = folded === 0
    const active = (['region', 'season', 'ease'] as Key[]).filter((k) => state[k] !== 'all').length
    if (badge) {
      badge.hidden = active === 0
      badge.textContent = nf.format(active)
    }
    if (empty) empty.hidden = n > 0
    for (const s of selects) s.value = state[s.dataset.f as Key]
    for (const c of chips) c.setAttribute('aria-pressed', String(state[c.dataset.fChip as Key] === c.dataset.value))
    document.dispatchEvent(new CustomEvent('guide:match', { detail: shown }))
  }

  function turn(region: string) {
    const box = selects.find((s) => s.dataset.f === 'region') ?? sheetRegion
    const opt = box?.querySelector<HTMLOptionElement>(`option[value="${region}"]`)
    document.dispatchEvent(new CustomEvent('guide:turn', { detail: { region, lon: opt?.dataset.lon ? Number(opt.dataset.lon) : undefined, lat: opt?.dataset.lat ? Number(opt.dataset.lat) : undefined } }))
  }

  function set(key: Key, value: string) {
    const was = state.region
    state[key] = value
    render()
    if (key === 'region' && was !== value) turn(value)
  }

  more?.addEventListener('click', () => {
    open = true
    render()
  })
  for (const s of selects) s.addEventListener('change', () => set(s.dataset.f as Key, s.value))
  for (const c of chips) c.addEventListener('click', () => set(c.dataset.fChip as Key, c.dataset.value ?? 'all'))
  q?.addEventListener('input', () => {
    state.q = q.value
    render(false)
  })
  form?.addEventListener('submit', (e) => {
    e.preventDefault()
    state.q = q?.value ?? ''
    render()
    document.getElementById('browse')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  })

  // Phone sheet: edits a draft, shows the live count, applies on "Show results".
  function paintSheet() {
    for (const c of sheetChips) c.setAttribute('aria-pressed', String(draft[c.dataset.sChip as Key] === c.dataset.value))
    if (sheetRegion) sheetRegion.value = draft.region
    if (sheetCount) sheetCount.textContent = nf.format(items.filter((it) => matches(it, draft)).length)
  }
  document.querySelectorAll<HTMLButtonElement>('[data-f-open]').forEach((b) =>
    b.addEventListener('click', () => {
      draft = { ...state }
      paintSheet()
      sheet?.showModal()
    }),
  )
  for (const c of sheetChips)
    c.addEventListener('click', () => {
      draft[c.dataset.sChip as Key] = c.dataset.value ?? 'all'
      paintSheet()
    })
  sheetRegion?.addEventListener('change', () => {
    draft.region = sheetRegion.value
    paintSheet()
  })
  sheet?.querySelector('[data-s-reset]')?.addEventListener('click', () => {
    draft = { ...draft, region: 'all', style: 'all', season: 'all', ease: 'all' }
    paintSheet()
  })
  sheet?.querySelector('[data-s-apply]')?.addEventListener('click', () => {
    const was = state.region
    Object.assign(state, draft)
    sheet.close()
    render()
    if (was !== state.region) turn(state.region)
    document.getElementById('browse')?.scrollIntoView({ block: 'start' })
  })
  sheet?.querySelectorAll('[data-s-close]').forEach((b) => b.addEventListener('click', () => sheet.close()))
  sheet?.addEventListener('click', (e) => {
    if (e.target === sheet) sheet.close()
  })

  render(false)
}

export {}
