/**
 * Homepage search ("finder"), design pass 4.
 * Each field is a button that opens its panel: a place list with a filter, a two-month range calendar,
 * steppers, or day choices. Panels sit under the field on laptops and rise as a bottom sheet on phones,
 * with the page dimmed behind. Picking a value fills the field and moves on to the next one.
 * Works without JS as a plain form (hidden inputs keep their defaults).
 */
import { ICONS } from '../lib/icons'
import { dateLocale } from '../lib/date-locale'
const desktop = window.matchMedia('(min-width: 64rem)')
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
const norm = (s: string) => s.toLowerCase().replace(/[ًٌٍَُِّْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').trim()

for (const root of document.querySelectorAll<HTMLElement>('[data-finder]')) {
  const scrim = root.querySelector<HTMLElement>('[data-scrim]')!
  const intl = dateLocale(root.dataset.intl || 'ar-IQ-u-nu-latn')
  let open: { field: HTMLButtonElement; pop: HTMLElement; form: HTMLElement } | null = null

  const popOf = (f: HTMLButtonElement) => document.getElementById(f.getAttribute('aria-controls') || '')
  const formOf = (el: HTMLElement) => el.closest<HTMLElement>('[data-form]')!
  const fieldsIn = (form: HTMLElement) => [...form.querySelectorAll<HTMLButtonElement>('[data-field]')]

  /* ── Filling a field ─────────────────────────────── */
  const setField = (field: HTMLButtonElement, label: string, value: string) => {
    const display = field.querySelector<HTMLElement>('[data-display]')!
    const input = field.parentElement!.querySelector<HTMLInputElement>('[data-input]')
    display.textContent = label
    if (input) input.value = value
    field.classList.remove('is-empty', 'is-missing', 'is-set')
    void field.offsetWidth // restart the value animation
    field.classList.add('is-set')
  }
  const clearField = (field: HTMLButtonElement) => {
    const display = field.querySelector<HTMLElement>('[data-display]')!
    const input = field.parentElement!.querySelector<HTMLInputElement>('[data-input]')
    display.textContent = display.dataset.hint || ''
    if (input) input.value = ''
    field.classList.remove('is-set')
    field.classList.add('is-empty')
  }

  /* ── Opening and closing panels ──────────────────── */
  const place = () => {
    if (!open) return
    const { field, pop, form } = open
    if (!desktop.matches) {
      pop.style.removeProperty('inset-inline-start')
      pop.style.removeProperty('top')
      return
    }
    const fr = form.getBoundingClientRect()
    const cell = (field.closest('.cell') as HTMLElement).getBoundingClientRect()
    const rtl = getComputedStyle(form).direction === 'rtl'
    const w = pop.offsetWidth
    let start = rtl ? fr.right - cell.right : cell.left - fr.left
    start = Math.max(0, Math.min(start, fr.width - w))
    pop.style.insetInlineStart = `${start}px`
    pop.style.top = `${cell.bottom - fr.top}px`
  }

  const close = (returnFocus = false) => {
    if (!open) return
    const { field, pop, form } = open
    field.setAttribute('aria-expanded', 'false')
    pop.hidden = true
    form.classList.remove('has-open')
    root.classList.remove('is-open')
    scrim.hidden = true
    document.documentElement.classList.remove('finder-lock', 'finder-open')
    open = null
    if (returnFocus) field.focus()
  }

  const openField = (field: HTMLButtonElement) => {
    const pop = popOf(field)
    if (!pop) return
    if (open?.field === field) return close(true)
    close()
    const form = formOf(field)
    open = { field, pop, form }
    field.setAttribute('aria-expanded', 'true')
    field.classList.remove('is-missing')
    form.classList.add('has-open')
    root.classList.add('is-open')
    scrim.hidden = false
    pop.hidden = false
    document.documentElement.classList.add('finder-open')
    if (!desktop.matches) document.documentElement.classList.add('finder-lock')
    if (field.dataset.field === 'dates') renderCal(pop)
    if (field.dataset.field === 'place') {
      const filter = pop.querySelector<HTMLInputElement>('[data-filter]')
      if (filter) {
        filter.value = ''
        runFilter(pop, '')
      }
    }
    place()
    const first = desktop.matches ? pop.querySelector<HTMLElement>('[data-filter], [data-option], .cal-day:not(:disabled), [data-dec]') : pop.querySelector<HTMLElement>('[data-close]')
    first?.focus({ preventScroll: true })
  }

  const next = (field: HTMLButtonElement) => {
    if (!field.hasAttribute('data-next')) return close(true)
    const list = fieldsIn(formOf(field))
    const n = list[list.indexOf(field) + 1]
    if (n) window.setTimeout(() => openField(n), reduce.matches ? 0 : 140)
    else close(true)
  }

  /* ── Place lists ─────────────────────────────────── */
  const runFilter = (pop: HTMLElement, q: string) => {
    const k = norm(q)
    let shown = 0
    for (const li of pop.querySelectorAll<HTMLElement>('[data-list] li')) {
      // Extra places (every eSIM country) only show for a search; data-hay adds other languages and nicknames.
      const hit = k ? norm(`${li.textContent || ''} ${li.dataset.hay ?? ''}`).includes(k) : !li.hasAttribute('data-extra')
      li.hidden = !hit
      if (hit) shown++
    }
    const empty = pop.querySelector<HTMLElement>('[data-empty]')
    if (empty) empty.hidden = shown > 0
    // "Popular now" only labels the starting list, not search results.
    const sub = pop.querySelector<HTMLElement>('.pop-sub')
    if (sub) sub.hidden = !!k
  }

  /* ── Calendar ────────────────────────────────────── */
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const cal = new WeakMap<HTMLElement, { offset: number; start: Date | null; end: Date | null }>()
  const fmtDay = new Intl.DateTimeFormat(intl, { day: 'numeric', month: 'short' })
  const fmtMonth = new Intl.DateTimeFormat(intl, { month: 'long', year: 'numeric' })
  const fmtWd = new Intl.DateTimeFormat(intl, { weekday: 'narrow' })
  const fmtFull = new Intl.DateTimeFormat(intl, { weekday: 'long', day: 'numeric', month: 'long' })
  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  const oneWay = (pop: HTMLElement) => formOf(pop).querySelector<HTMLInputElement>('[data-trip][value="oneway"]')?.checked ?? false
  const WEEK_START = 6 // Saturday, as in Iraq

  const renderCal = (pop: HTMLElement) => {
    const box = pop.querySelector<HTMLElement>('[data-cal]')!
    const st = cal.get(pop) ?? { offset: 0, start: null, end: null }
    cal.set(pop, st)
    const months = desktop.matches ? 2 : 3
    const rtl = getComputedStyle(pop).direction === 'rtl'
    let html = `<div class="cal-nav"><button type="button" class="cal-arrow" data-cal-prev aria-label="‹" ${st.offset === 0 ? 'disabled' : ''}>${arrow(rtl ? 'r' : 'l')}</button><button type="button" class="cal-arrow" data-cal-next aria-label="›" ${st.offset >= 10 ? 'disabled' : ''}>${arrow(rtl ? 'l' : 'r')}</button></div><div class="cal-months">`
    for (let m = 0; m < months; m++) {
      const first = new Date(today.getFullYear(), today.getMonth() + st.offset + m, 1)
      html += `<div><p class="cal-title">${fmtMonth.format(first)}</p><div class="cal-grid" role="grid">`
      for (let i = 0; i < 7; i++) html += `<span class="cal-wd" aria-hidden="true">${fmtWd.format(new Date(2024, 0, 7 + ((WEEK_START + i) % 7)))}</span>`
      const lead = (first.getDay() - WEEK_START + 7) % 7
      for (let i = 0; i < lead; i++) html += '<span></span>'
      const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
      for (let d = 1; d <= days; d++) {
        const date = new Date(first.getFullYear(), first.getMonth(), d)
        const t = date.getTime()
        const s = st.start?.getTime()
        const e = st.end?.getTime()
        const cls = ['cal-day', t === today.getTime() && 'is-today', t === s && 'is-start', t === e && 'is-end', s && e && e > s && (t === s || t === e) && 'has-range', s && e && t > s && t < e && 'in-range'].filter(Boolean).join(' ')
        html += `<button type="button" class="${cls}" data-day="${iso(date)}" aria-label="${fmtFull.format(date)}" aria-pressed="${t === s || t === e}" ${t < today.getTime() ? 'disabled' : ''}>${d}</button>`
      }
      html += '</div></div>'
    }
    box.innerHTML = html + '</div>'
  }
  const arrow = (dir: 'l' | 'r') => `<svg viewBox="0 0 256 256" class="size-5" fill="currentColor" aria-hidden="true"><path d="${ICONS[dir === 'l' ? 'chevronBack' : 'chevron'].d}"/></svg>`

  const pickDay = (pop: HTMLElement, value: string) => {
    const st = cal.get(pop)!
    const [y, m, d] = value.split('-').map(Number)
    const date = new Date(y, m - 1, d)
    const field = open!.field
    if (oneWay(pop)) {
      st.start = date
      st.end = null
      renderCal(pop)
      setField(field, fmtDay.format(date), value)
      return
    }
    if (!st.start || st.end || date <= st.start) {
      st.start = date
      st.end = null
      renderCal(pop)
      return
    }
    st.end = date
    renderCal(pop)
    setField(field, `${fmtDay.format(st.start)} – ${fmtDay.format(date)}`, `${iso(st.start)}_${value}`)
    // Stay open so the dates can be checked or changed; Done moves on to travellers.
  }

  /* ── Steppers ────────────────────────────────────── */
  const readPeople = (pop: HTMLElement) => {
    const n: Record<string, number> = {}
    for (const row of pop.querySelectorAll<HTMLElement>('[data-stepper]')) n[row.dataset.key!] = Number(row.querySelector('[data-n]')!.textContent)
    return n
  }
  const syncPeople = (pop: HTMLElement) => {
    for (const row of pop.querySelectorAll<HTMLElement>('[data-stepper]')) {
      const v = Number(row.querySelector('[data-n]')!.textContent)
      row.querySelector<HTMLButtonElement>('[data-dec]')!.disabled = v <= Number(row.dataset.min)
      row.querySelector<HTMLButtonElement>('[data-inc]')!.disabled = v >= Number(row.dataset.max)
    }
    const field = document.querySelector<HTMLButtonElement>(`[aria-controls="${pop.id}"]`)
    if (!field) return
    const n = readPeople(pop)
    const f = field.dataset
    if (pop.dataset.kind === 'flights') {
      const total = n.adults + n.children + n.infants
      const picked = pop.querySelector<HTMLElement>('[data-class][aria-pressed="true"]')
      const cls = picked?.dataset.class ?? ''
      const cabin = pop.closest('form')?.querySelector<HTMLInputElement>('[data-cabin]')
      if (cabin && picked) cabin.value = String([...pop.querySelectorAll('[data-class]')].indexOf(picked))
      setField(field, `${total} ${total === 1 ? f.one : f.many} · ${cls}`, `${n.adults}-${n.children}-${n.infants}`)
    } else {
      const guests = n.adults + n.children
      setField(field, `${guests} ${guests === 1 ? f.one : f.many} · ${n.rooms} ${n.rooms === 1 ? f.room : f.rooms}`, `${n.adults}-${n.children}-${n.rooms}`)
    }
  }
  for (const pop of root.querySelectorAll<HTMLElement>('.pop-people')) {
    for (const row of pop.querySelectorAll<HTMLElement>('[data-stepper]')) {
      const out = row.querySelector<HTMLElement>('[data-n]')!
      row.addEventListener('click', (e) => {
        const b = (e.target as HTMLElement).closest('button')
        if (!b || b.disabled) return
        const v = Number(out.textContent) + (b.hasAttribute('data-inc') ? 1 : b.hasAttribute('data-dec') ? -1 : 0)
        out.textContent = String(Math.max(Number(row.dataset.min), Math.min(Number(row.dataset.max), v)))
        syncPeople(pop)
      })
    }
    pop.querySelector('[data-classes]')?.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-class]')
      if (!b) return
      for (const c of pop.querySelectorAll('[data-class]')) c.setAttribute('aria-pressed', String(c === b))
      syncPeople(pop)
    })
    for (const row of pop.querySelectorAll<HTMLElement>('[data-stepper]')) {
      const v = Number(row.querySelector('[data-n]')!.textContent)
      row.querySelector<HTMLButtonElement>('[data-dec]')!.disabled = v <= Number(row.dataset.min)
    }
  }

  /* ── Swapping From and To ────────────────────────── */
  // The round button swaps them; so does dragging one city onto the other
  // (mouse: press and drag; touch: press and hold for a moment, then drag).
  const swapPair = (pair: HTMLElement) => {
    close()
    const [a, b] = [...pair.querySelectorAll<HTMLButtonElement>('[data-field]')]
    const read = (f: HTMLButtonElement) => ({ label: f.querySelector('[data-display]')!.textContent || '', value: f.parentElement!.querySelector<HTMLInputElement>('[data-input]')!.value })
    const ra = read(a)
    const rb = read(b)
    if (rb.value) setField(a, rb.label, rb.value)
    else clearField(a)
    if (ra.value) setField(b, ra.label, ra.value)
    else clearField(b)
    pair.querySelector('[data-swap]')?.classList.toggle('is-spun')
    pair.classList.remove('is-swapping')
    void pair.offsetWidth
    pair.classList.add('is-swapping')
    window.setTimeout(() => pair.classList.remove('is-swapping'), 400)
  }

  for (const pair of root.querySelectorAll<HTMLElement>('.pair')) {
    const cells = [...pair.querySelectorAll<HTMLElement>(':scope > .cell')]
    if (cells.length !== 2) continue
    type Drag = { id: number; x: number; y: number; cell: HTMLElement; live: boolean; timer: number; over: boolean }
    let drag: Drag | null = null
    let swallowClick = false
    const other = (c: HTMLElement) => (c === cells[0] ? cells[1] : cells[0])
    const isOver = (c: HTMLElement, x: number, y: number) => {
      const r = c.getBoundingClientRect()
      return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
    }
    const reset = () => {
      if (!drag) return
      window.clearTimeout(drag.timer)
      drag.cell.style.removeProperty('translate')
      for (const c of cells) c.classList.remove('is-lifted', 'is-target')
      pair.classList.remove('is-dragging')
      drag = null
    }
    const lift = () => {
      if (!drag) return
      drag.live = true
      close()
      pair.classList.add('is-dragging')
      drag.cell.classList.add('is-lifted')
      navigator.vibrate?.(8)
    }
    pair.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || drag) return
      const field = (e.target as HTMLElement).closest<HTMLElement>('[data-field]')
      if (!field) return
      const cell = field.closest<HTMLElement>('.cell')!
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, cell, live: false, timer: 0, over: false }
      if (e.pointerType !== 'mouse') drag.timer = window.setTimeout(lift, 260)
    })
    pair.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return
      const dx = e.clientX - drag.x
      const dy = e.clientY - drag.y
      if (!drag.live) {
        if (Math.hypot(dx, dy) < 8) return
        if (e.pointerType === 'mouse') {
          lift()
          pair.setPointerCapture?.(e.pointerId)
        } else return reset() // a finger moving before the hold is a page scroll
      }
      drag.cell.style.translate = `${dx}px ${dy}px`
      drag.over = isOver(other(drag.cell), e.clientX, e.clientY)
      other(drag.cell).classList.toggle('is-target', drag.over)
    })
    const finish = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      const { live, over } = drag
      reset()
      if (!live) return
      swallowClick = true
      window.setTimeout(() => (swallowClick = false), 0)
      if (over) swapPair(pair)
    }
    pair.addEventListener('pointerup', finish)
    pair.addEventListener('pointercancel', reset)
    pair.addEventListener('lostpointercapture', (e) => {
      if (drag?.live && drag.id === e.pointerId) finish(e)
    })
    // While a finger is dragging a city, the page must not scroll or open the long-press menu.
    pair.addEventListener('touchmove', (e) => {
      if (drag?.live) e.preventDefault()
    }, { passive: false })
    pair.addEventListener('contextmenu', (e) => {
      if (drag) e.preventDefault()
    })
    // The click that ends a drag must not open the city list.
    pair.addEventListener('click', (e) => {
      if (!swallowClick) return
      swallowClick = false
      e.stopPropagation()
      e.preventDefault()
    }, true)
  }

  /* ── Events ──────────────────────────────────────── */
  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement
    const hit = t.closest<HTMLButtonElement>('[data-field]')
    if (hit) return openField(hit)

    const swap = t.closest<HTMLButtonElement>('[data-swap]')
    if (swap) return swapPair(swap.closest<HTMLElement>('.pair')!)

    const quick = t.closest<HTMLElement>('[data-quick]')
    if (quick) {
      const f = document.getElementById(quick.dataset.quick!) as HTMLButtonElement | null
      if (!f) return
      setField(f, quick.dataset.label!, quick.dataset.value!)
      for (const q of root.querySelectorAll(`[data-quick="${quick.dataset.quick}"]`)) q.setAttribute('aria-pressed', String(q === quick))
      f.scrollIntoView({ block: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth' })
      return next(f)
    }

    if (!open) return
    const { pop, field } = open
    if (t.closest('[data-done]') && pop.querySelector('[data-cal]')) {
      const st = cal.get(pop)
      return st && (oneWay(pop) ? st.start : st.end) ? next(field) : close(true)
    }
    if (t.closest('[data-close]') || t.closest('[data-done]')) return close(true)
    const opt = t.closest<HTMLElement>('[data-option]')
    if (opt && pop.contains(opt)) {
      for (const o of pop.querySelectorAll('[data-option]')) o.setAttribute('aria-pressed', String(o === opt))
      setField(field, opt.dataset.label!, opt.dataset.value!)
      return next(field)
    }
    const day = t.closest<HTMLElement>('[data-day]')
    if (day) return pickDay(pop, day.dataset.day!)
    if (t.closest('[data-cal-prev], [data-cal-next]')) {
      const st = cal.get(pop)!
      st.offset = Math.max(0, st.offset + (t.closest('[data-cal-next]') ? 1 : -1))
      return renderCal(pop)
    }
  })
  scrim.addEventListener('click', () => close())
  root.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement
    if (t.matches('[data-filter]')) runFilter(t.closest('.pop')!, t.value)
  })
  root.addEventListener('keydown', (e) => {
    if (!open) return
    if (e.key === 'Escape') {
      e.preventDefault()
      return close(true)
    }
    if (e.key === 'Enter' && (e.target as HTMLElement).matches('[data-filter]')) {
      e.preventDefault()
      open.pop.querySelector<HTMLElement>('[data-list] li:not([hidden]) [data-option]')?.click()
      return
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const items = [...open.pop.querySelectorAll<HTMLElement>('[data-filter], [data-list] li:not([hidden]) [data-option]')]
      if (!items.length) return
      e.preventDefault()
      const i = items.indexOf(document.activeElement as HTMLElement)
      items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus()
    }
  })
  root.addEventListener('focusout', (e) => {
    if (!open || !desktop.matches) return
    const to = (e as FocusEvent).relatedTarget as Node | null
    if (to && !open.pop.contains(to) && to !== open.field && root.contains(to)) {
      if (!(to as HTMLElement).closest?.('[data-field]')) close()
    }
  })

  // Search: an empty "to"/destination/country field opens instead of sending an empty search.
  for (const form of root.querySelectorAll<HTMLFormElement>('[data-form]')) {
    form.addEventListener('submit', (e) => {
      const missing = fieldsIn(form).find((f) => f.classList.contains('is-empty'))
      if (!missing) return
      e.preventDefault()
      missing.classList.remove('is-missing')
      void missing.offsetWidth
      missing.classList.add('is-missing')
      openField(missing)
    })
  }

  // Which service is showing drives the quick picks under the frame.
  const tabs = [...root.querySelectorAll<HTMLElement>('[data-service-tab]')]
  const syncService = () => {
    const on = tabs.find((t) => t.getAttribute('aria-selected') === 'true')
    if (on && root.dataset.service !== on.dataset.serviceTab) {
      close()
      root.dataset.service = on.dataset.serviceTab
    }
  }
  new MutationObserver(syncService).observe(root, { attributes: true, attributeFilter: ['aria-selected'], subtree: true })

  window.addEventListener('resize', place, { passive: true })
  desktop.addEventListener('change', () => close())
}

export {}
