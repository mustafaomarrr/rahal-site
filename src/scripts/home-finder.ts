/**
 * Homepage search ("finder"), design pass 4.
 * Each field is a button that opens its panel: a place list with a filter, a two-month range calendar,
 * steppers, or day choices. Panels sit under the field on laptops and rise as a bottom sheet on phones,
 * with the page dimmed behind. Picking a value fills the field and moves on to the next one.
 * Works without JS as a plain form (hidden inputs keep their defaults).
 */
import { iconPath, iconSvg } from '../lib/icon-client'
import { waitIn } from './loader'
import { dateLocale } from '../lib/date-locale'
import { leadCells, monthDays, pageWeekStart, weekdayNames } from '../lib/calendar'
import { fold as norm } from '../lib/search'
const desktop = window.matchMedia('(min-width: 64rem)')
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
/** Most people one booking takes, and never more infants than adults (one lap each): the same rule as checkout. */
const MAX_PEOPLE = 9

for (const root of document.querySelectorAll<HTMLElement>('[data-finder]')) {
  const scrim = root.querySelector<HTMLElement>('[data-scrim]')!
  const intl = dateLocale(root.dataset.intl || 'ar-IQ-u-nu-latn')
  let open: { field: HTMLButtonElement; pop: HTMLElement; form: HTMLElement } | null = null

  const popOf = (f: HTMLButtonElement) => document.getElementById(f.getAttribute('aria-controls') || '')
  const formOf = (el: HTMLElement) => el.closest<HTMLElement>('[data-form]')!
  const fieldsIn = (form: HTMLElement) => [...form.querySelectorAll<HTMLButtonElement>('[data-field]')]

  /** A value too long for its field goes one size down before it is ever cut. */
  const tooLong = (el: HTMLElement) => el.scrollWidth > el.clientWidth
  /** The two days of a flight keep one size. */
  const fit = (...els: HTMLElement[]) => {
    for (const el of els) el.classList.remove('is-long')
    if (els.some(tooLong)) for (const el of els) el.classList.add('is-long')
  }
  const fitAll = () => {
    for (const field of root.querySelectorAll('[data-form].is-active [data-field]')) fit(...field.querySelectorAll<HTMLElement>('.field-value'))
  }
  void document.fonts?.ready.then(fitAll)
  addEventListener('resize', fitAll, { passive: true })

  /* ── Filling a field ─────────────────────────────── */
  const setField = (field: HTMLButtonElement, label: string, value: string) => {
    const display = field.querySelector<HTMLElement>('[data-display]')!
    const input = field.parentElement!.querySelector<HTMLInputElement>('[data-input]')
    display.textContent = label
    if (input) input.value = value
    fit(display)
    field.classList.remove('is-empty', 'is-missing', 'is-set')
    void field.offsetWidth // restart the value animation
    field.classList.add('is-set')
  }
  const clearField = (field: HTMLButtonElement) => {
    const display = field.querySelector<HTMLElement>('[data-display]')!
    const input = field.parentElement!.querySelector<HTMLInputElement>('[data-input]')
    display.textContent = display.dataset.hint || ''
    display.classList.remove('is-long')
    if (input) input.value = ''
    field.classList.remove('is-set')
    field.classList.add('is-empty')
  }

  /** The dates as they stand. Flights show both days side by side, the way back also when there is none; the search
   *  only takes them once they are complete. Hotels show one range. */
  type Stay = { offset: number; start: Date | null; end: Date | null; back?: Date | null }
  const showDates = (pop: HTMLElement, field: HTMLButtonElement, st: Stay) => {
    const ret = field.querySelector<HTMLElement>('[data-ret]')
    const one = oneWay(pop)
    const value = !st.start ? '' : one ? iso(st.start) : st.end ? `${iso(st.start)}_${iso(st.end)}` : ''
    if (value) setField(field, ret || !st.end ? fmtDay.format(st.start!) : rangeLabel(st.start!, st.end), value)
    // A new first day drops the old range, so an unfinished choice never searches with the old dates.
    else clearField(field)
    if (!ret) return
    const go = field.querySelector<HTMLElement>('[data-display]')!
    if (st.start) go.textContent = fmtDay.format(st.start)
    // With no day back, the words offer the other kind of trip.
    ret.textContent = (one ? ret.dataset.add : st.end ? fmtDay.format(st.end) : ret.dataset.or) ?? ''
    const name = field.querySelector<HTMLElement>('[data-ret-label]')!
    name.textContent = (one ? name.dataset.oneway : name.dataset.retName) ?? ''
    go.classList.toggle('is-soft', !st.start)
    ret.classList.toggle('is-act', !st.end)
    // Both days keep one size; where two long month names still don't fit, the months become numbers.
    fit(go, ret)
    if (![go, ret].some(tooLong)) return
    const short = (d: Date) => `${d.getDate()}/${d.getMonth() + 1}`
    if (st.start) go.textContent = short(st.start)
    if (st.end) ret.textContent = short(st.end)
    fit(go, ret)
  }

  /* ── Opening and closing panels ──────────────────── */
  const place = () => {
    if (!open) return
    const { field, pop, form } = open
    if (!desktop.matches) {
      pop.style.removeProperty('inset-inline-start')
      pop.style.removeProperty('top')
      pop.style.removeProperty('width')
      return
    }
    // The bar's own grid lines, measured from its start edge: where each field starts, and where the bar ends.
    const frame = field.closest<HTMLElement>('.frame')!
    const fr = frame.getBoundingClientRect()
    const rtl = getComputedStyle(form).direction === 'rtl'
    const from = (r: DOMRect) => (rtl ? fr.right - r.right : r.left - fr.left)
    const cells = [...frame.querySelectorAll<HTMLElement>('.cell')].map((c) => c.getBoundingClientRect())
    const starts = cells.map(from)
    const lines = [...starts.slice(1), from(cells.at(-1)!) + cells.at(-1)!.width, fr.width]
    const need = field.dataset.field === 'dates' ? 640 : 320
    // It starts under its field and ends on the first line that gives it room; at the far end it ends with the bar.
    let start = from(field.closest('.cell')!.getBoundingClientRect())
    let end = lines.find((x) => x >= start + need - 1)
    if (end === undefined) {
      end = fr.width
      start = starts.findLast((x) => x <= fr.width - need) ?? 0
    }
    pop.style.insetInlineStart = `${start}px`
    pop.style.width = `${end - start}px`
    pop.style.top = `${fr.bottom - form.getBoundingClientRect().top + 8}px`
  }

  /** Laptops: when the panel would end below the screen, the page moves up just enough, and never past the search bar. */
  const bring = () => {
    if (!open || !desktop.matches) return
    const below = open.pop.getBoundingClientRect().bottom + 16 - window.innerHeight
    if (below <= 0) return
    const head = document.querySelector('header')?.getBoundingClientRect().height ?? 0
    const room = open.field.closest<HTMLElement>('.frame')!.getBoundingClientRect().top - head - 12
    if (room > 0) window.scrollBy({ top: Math.min(below, room), behavior: reduce.matches ? 'auto' : 'smooth' })
  }

  /* ── Motion: exits run at about 70% of the entry, then the element hides; skipped under reduced motion ── */
  const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)'
  const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)'
  const exits = new WeakMap<HTMLElement, Animation>()
  const stopExit = (el: HTMLElement) => {
    exits.get(el)?.cancel()
    exits.delete(el)
    el.classList.remove('is-closing')
  }
  const leave = (el: HTMLElement, frames: Keyframe[], ms: number, then?: () => void) => {
    stopExit(el)
    if (reduce.matches || el.hidden || !el.animate) {
      el.hidden = true
      return then?.()
    }
    el.classList.add('is-closing')
    const a = el.animate(frames, { duration: ms, easing: EASE_IN, fill: 'forwards' })
    exits.set(el, a)
    a.finished
      .then(() => {
        if (exits.get(el) !== a) return
        el.hidden = true
        stopExit(el)
        then?.()
      })
      .catch(() => {})
  }

  const close = (returnFocus = false, instant = false) => {
    if (!open) return
    const { field, pop, form } = open
    field.setAttribute('aria-expanded', 'false')
    root.classList.remove('is-open')
    document.documentElement.classList.remove('finder-lock', 'finder-open')
    open = null
    const done = () => {
      if (open?.form !== form) form.classList.remove('has-open')
    }
    if (instant) {
      stopExit(pop)
      stopExit(scrim)
      pop.hidden = true
      scrim.hidden = true
      done()
    } else {
      const sheet = !desktop.matches
      leave(pop, sheet ? [{ transform: 'none' }, { transform: 'translateY(100%)' }] : [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-4px) scale(0.98)' }], sheet ? 200 : 130, done)
      leave(scrim, [{ opacity: 1 }, { opacity: 0 }], sheet ? 200 : 130)
    }
    if (returnFocus) field.focus()
  }

  const openField = (field: HTMLButtonElement) => {
    const pop = popOf(field)
    if (!pop) return
    if (open?.field === field) return close(true)
    // Moving from one field to the next swaps panels at once (the scrim is shown again in the same frame, so it doesn't flash).
    close(false, true)
    stopExit(pop)
    stopExit(scrim)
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
      const more = pop.querySelector<HTMLElement>('[data-list][data-more]')
      if (more) void loadMore(more)
    }
    place()
    const first = desktop.matches ? pop.querySelector<HTMLElement>('[data-filter], [data-option], [data-trip]:checked, .cal-day:not(:disabled), [data-dec]') : pop.querySelector<HTMLElement>('[data-close]')
    first?.focus({ preventScroll: true })
    bring()
  }

  const next = (field: HTMLButtonElement) => {
    if (!field.hasAttribute('data-next')) return close(true)
    const list = fieldsIn(formOf(field))
    const n = list[list.indexOf(field) + 1]
    // Dates that are already chosen don't open again after a city.
    if (n && !(n.dataset.field === 'dates' && !n.classList.contains('is-empty'))) window.setTimeout(() => openField(n), reduce.matches ? 0 : 140)
    else close(true)
  }

  /* ── Pictures of a place list ────────────────────── */
  // They load when someone reaches for the field, a moment before the list opens. Rows hidden until a search keep
  // waiting: the browser fetches those as they show.
  const warm = (field: HTMLButtonElement) => {
    for (const img of popOf(field)?.querySelectorAll<HTMLImageElement>('[data-list] > li:not([hidden]) img[loading="lazy"]') ?? []) img.loading = 'eager'
  }
  for (const field of root.querySelectorAll<HTMLButtonElement>('[data-field="place"]')) {
    field.addEventListener('pointerenter', () => warm(field), { once: true, passive: true })
    field.addEventListener('focus', () => warm(field), { once: true })
  }

  /* ── Place lists ─────────────────────────────────── */
  // The eSIM country list starts with the popular countries only; every other country and bundle (~190) comes
  // from a small JSON file the first time someone types, so the rows aren't in the HTML of every page.
  type MoreRow = [code: string, name: string, line: string, globe: 0 | 1, hay: string]
  const moreLoads = new WeakMap<HTMLElement, Promise<void>>()
  const loadMore = (list: HTMLElement) => {
    const url = list.dataset.more
    if (!url) return null
    let p = moreLoads.get(list)
    if (!p) {
      p = fetch(url)
        .then((r) => (r.ok ? (r.json() as Promise<MoreRow[]>) : []))
        .then((rows) => {
          const model = list.querySelector<HTMLElement>('li')
          if (!model) return
          const frag = document.createDocumentFragment()
          for (const [code, name, line, globe, hay] of rows) {
            // A copy of a server-made row keeps its markup and scoped-style attributes.
            const li = model.cloneNode(true) as HTMLElement
            li.hidden = true
            li.setAttribute('data-extra', '')
            li.dataset.hay = hay
            const opt = li.querySelector<HTMLElement>('[data-option]')!
            opt.dataset.value = code
            opt.dataset.label = name
            opt.removeAttribute('aria-pressed')
            const tile = li.querySelector<HTMLElement>('[data-tile]')
            if (tile && globe) tile.innerHTML = iconSvg('globe')
            else tile?.querySelector('img')?.setAttribute('src', `/flags/${code.toLowerCase()}.svg`)
            const set = (sel: string, text: string) => { const el = li.querySelector(sel); if (el) el.textContent = text }
            set('[data-opt-name]', name)
            set('[data-opt-line]', line)
            frag.append(li)
          }
          list.append(frag)
          delete list.dataset.more
        })
        .catch(() => {
          moreLoads.delete(list)
        })
      moreLoads.set(list, p)
    }
    return p
  }

  /** Each row's place in the starting list, to put the list back when the search is cleared. */
  const homeRow = new Map<HTMLElement, number>()
  /** What a row is found by, with a space between its parts so the end of one never joins the start of the next. */
  const rowWords = (li: HTMLElement) =>
    norm(['[data-opt-name]', '.opt-code', '[data-opt-line]'].map((sel) => li.querySelector(sel)?.textContent ?? '').concat(li.dataset.hay ?? '').join(' '))

  /** `again` is false for the second pass, after the longer list came or failed: a failed one is only asked for on the next letter. */
  const runFilter = (pop: HTMLElement, q: string, again = true) => {
    const k = norm(q)
    const more = pop.querySelector<HTMLElement>('[data-list][data-more]')
    const load = k && more && again ? loadMore(more) : null
    if (load) {
      const input = pop.querySelector<HTMLInputElement>('[data-filter]')!
      const done = waitIn(input.closest<HTMLElement>('[data-search-box]') ?? pop, 'end')
      void load.then(() => {
        done()
        if (norm(input.value) === k) runFilter(pop, input.value, false)
      })
    }
    const list = pop.querySelector<HTMLElement>('[data-list]')
    const rows = [...(list?.querySelectorAll<HTMLElement>(':scope > li') ?? [])]
    const rank = new Map<HTMLElement, number>()
    let shown = 0
    for (const li of rows) {
      if (!homeRow.has(li)) homeRow.set(li, homeRow.size)
      // Extra places (every eSIM country) only show for a search; data-hay adds other languages and nicknames.
      const words = k ? rowWords(li) : ''
      const hit = k ? words.includes(k) : !li.hasAttribute('data-extra')
      // Names that begin with what was typed come first: "ba" gives Baku and Bali before Dubai.
      rank.set(li, !k || words.startsWith(k) ? 0 : words.includes(` ${k}`) ? 1 : 2)
      li.hidden = !hit
      if (hit) shown++
    }
    list?.append(...rows.sort((x, y) => rank.get(x)! - rank.get(y)! || homeRow.get(x)! - homeRow.get(y)!))
    const empty = pop.querySelector<HTMLElement>('[data-empty]')
    if (empty) empty.hidden = shown > 0 || !!load
    // "Popular now" only labels the starting list, not search results.
    const sub = pop.querySelector<HTMLElement>('.pop-sub')
    if (sub) sub.hidden = !!k
  }

  /* ── Calendar ────────────────────────────────────── */
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const cal = new WeakMap<HTMLElement, Stay>()
  const fmtDay = new Intl.DateTimeFormat(intl, { day: 'numeric', month: 'short' })
  const fmtMonth = new Intl.DateTimeFormat(intl, { month: 'long', year: 'numeric' })
  const fmtFull = new Intl.DateTimeFormat(intl, { weekday: 'long', day: 'numeric', month: 'long' })
  /** "14 – 18 Jan" inside one month, "28 Jan – 3 Feb" across two. */
  const rangeLabel = (a: Date, b: Date) => `${a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear() ? a.getDate() : fmtDay.format(a)} – ${fmtDay.format(b)}`
  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  const oneWay = (pop: HTMLElement) => formOf(pop).querySelector<HTMLInputElement>('[data-trip][value="oneway"]')?.checked ?? false
  const WEEK_START = pageWeekStart()

  /** `focus`: the day or month arrow that was pressed. The grid is rebuilt, so the keyboard goes back to it. */
  const renderCal = (pop: HTMLElement, focus?: string) => {
    const box = pop.querySelector<HTMLElement>('[data-cal]')!
    const st = cal.get(pop) ?? { offset: 0, start: null, end: null }
    cal.set(pop, st)
    const months = desktop.matches ? 2 : 3
    const rtl = getComputedStyle(pop).direction === 'rtl'
    let html = `<div class="cal-nav"><button type="button" class="cal-arrow" data-cal-prev aria-label="${box.dataset.prev ?? ''}" ${st.offset === 0 ? 'disabled' : ''}>${arrow(rtl ? 'r' : 'l')}</button><button type="button" class="cal-arrow" data-cal-next aria-label="${box.dataset.next ?? ''}" ${st.offset >= 10 ? 'disabled' : ''}>${arrow(rtl ? 'l' : 'r')}</button></div><div class="cal-months">`
    for (let m = 0; m < months; m++) {
      const first = new Date(today.getFullYear(), today.getMonth() + st.offset + m, 1)
      html += `<div><p class="cal-title">${fmtMonth.format(first)}</p><div class="cal-grid" role="group" aria-label="${fmtMonth.format(first)}">`
      for (const w of weekdayNames(document.documentElement.lang)) html += `<span class="cal-wd" aria-hidden="true">${w}</span>`
      const lead = leadCells(first, WEEK_START)
      for (let i = 0; i < lead; i++) html += '<span></span>'
      const days = monthDays(first)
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
    if (!focus) return
    const again = focus === 'prev' || focus === 'next' ? box.querySelector<HTMLButtonElement>(`[data-cal-${focus}]:not(:disabled)`) : box.querySelector<HTMLButtonElement>(`[data-day="${focus}"]`)
    ;(again ?? box.querySelector<HTMLButtonElement>('.cal-arrow:not(:disabled)'))?.focus({ preventScroll: true })
  }
  const arrow = (dir: 'l' | 'r') => `<svg viewBox="0 0 256 256" class="size-5" fill="currentColor" aria-hidden="true"><path d="${iconPath(dir === 'l' ? 'chevronBack' : 'chevron')}"/></svg>`

  const pickDay = (pop: HTMLElement, value: string) => {
    const st = cal.get(pop)!
    const [y, m, d] = value.split('-').map(Number)
    const date = new Date(y, m - 1, d)
    const field = open!.field
    if (oneWay(pop)) {
      st.start = date
      st.end = null
      renderCal(pop, value)
      showDates(pop, field, st)
      return
    }
    if (!st.start || st.end || date <= st.start) {
      st.start = date
      st.end = null
      showDates(pop, field, st)
      renderCal(pop, value)
      return
    }
    st.end = date
    renderCal(pop, value)
    showDates(pop, field, st)
    // Stay open so the dates can be checked or changed; Done moves on to travellers.
  }

  /* ── Steppers ────────────────────────────────────── */
  const readPeople = (pop: HTMLElement) => {
    const n: Record<string, number> = {}
    for (const row of pop.querySelectorAll<HTMLElement>('[data-stepper]')) n[row.dataset.key!] = Number(row.querySelector('[data-n]')!.textContent)
    return n
  }
  const syncPeople = (pop: HTMLElement, fill = true) => {
    const have = readPeople(pop)
    const infantRow = pop.querySelector<HTMLElement>('[data-stepper][data-key="infants"] [data-n]')
    if (infantRow && pop.dataset.kind === 'flights' && have.infants > have.adults) {
      have.infants = have.adults
      infantRow.textContent = String(have.adults)
    }
    const everyone = have.adults + have.children + (have.infants ?? 0)
    for (const row of pop.querySelectorAll<HTMLElement>('[data-stepper]')) {
      const key = row.dataset.key!
      const v = have[key]
      row.querySelector<HTMLButtonElement>('[data-dec]')!.disabled = v <= Number(row.dataset.min)
      row.querySelector<HTMLButtonElement>('[data-inc]')!.disabled =
        v >= Number(row.dataset.max) || (key !== 'rooms' && everyone >= MAX_PEOPLE) || (key === 'infants' && pop.dataset.kind === 'flights' && v >= have.adults)
    }
    if (!fill) return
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
    } else if (pop.dataset.kind === 'visa') {
      const total = n.adults + n.children + n.infants
      setField(field, `${total} ${total === 1 ? f.one : f.many}`, `${n.adults}-${n.children}-${n.infants}`)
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
    syncPeople(pop, false)
  }

  /* ── Round trip or one way ───────────────────────── */
  for (const radio of root.querySelectorAll<HTMLInputElement>('[data-trip]')) {
    radio.addEventListener('change', () => {
      const form = formOf(radio)
      const pop = form.querySelector<HTMLElement>('.pop-dates')
      const field = form.querySelector<HTMLButtonElement>('[data-field="dates"]')
      if (!pop || !field) return
      const st: Stay = cal.get(pop) ?? { offset: 0, start: null, end: null }
      cal.set(pop, st)
      // One way keeps the day out and remembers the day back; a round trip brings it back, or asks for it.
      if (oneWay(pop)) {
        st.back = st.end
        st.end = null
      } else if (st.start && st.back && st.back > st.start) st.end = st.back
      showDates(pop, field, st)
      if (open?.pop === pop) renderCal(pop)
    })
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
    // "or one way" and "add return" in the bar: pick that kind of trip, with the calendar open on it.
    if (hit && t.closest('[data-ret].is-act')) {
      const pop = popOf(hit)
      const other = pop?.querySelector<HTMLInputElement>('[data-trip]:not(:checked)')
      if (open?.field !== hit) openField(hit)
      other?.click()
      if (desktop.matches) other?.focus({ preventScroll: true })
      return
    }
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
      const fwd = Boolean(t.closest('[data-cal-next]'))
      st.offset = Math.max(0, st.offset + (fwd ? 1 : -1))
      return renderCal(pop, fwd ? 'next' : 'prev')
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
    // Phones: the panel is a sheet over a dimmed page, so Tab stays inside it.
    if (e.key === 'Tab' && !desktop.matches) {
      const f = [...open.pop.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input')].filter((el) => el.offsetParent !== null)
      const [first, last] = [f[0], f[f.length - 1]]
      if (first && e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (first && !e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
      return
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
      // From and To can't be the same place: ask for the destination again.
      const at = (n: string) => form.querySelector<HTMLInputElement>(`input[name="${n}"]`)?.value
      if (at('from') && at('from') === at('to')) clearField(form.querySelector<HTMLButtonElement>('#fld-to')!)
      const missing = fieldsIn(form).find((f) => f.classList.contains('is-empty'))
      // Visas: each country has its own page, so the search goes straight there.
      const slug = form.dataset.path && form.querySelector<HTMLInputElement>('input[name="visa"]')?.value
      if (slug) form.action = `${form.dataset.path}/${slug}`
      if (!missing) return
      e.preventDefault()
      missing.classList.remove('is-missing')
      void missing.offsetWidth
      missing.classList.add('is-missing')
      openField(missing)
    })
  }

  // Which service is showing drives the quick picks under the frame.
  // Switching services morphs the search bar: each field glides from where the same slot sat in the
  // service before (FLIP with transforms), its text fades in, slots that are new rise in, and the
  // quick picks follow. Nothing changes size by animation, so no layout shift; off under reduced motion.
  const tabs = [...root.querySelectorAll<HTMLElement>('[data-service-tab]')]
  const activeForm = () => root.querySelector<HTMLElement>('[data-form].is-active')
  const slotsOf = (form: HTMLElement) => [...form.querySelectorAll<HTMLElement>('.frame .cell')]
  let before: { form: HTMLElement; slots: DOMRect[]; go?: DOMRect; at: number } | null = null
  const snapshot = () => {
    const form = activeForm()
    if (!form || reduce.matches) return
    before = { form, slots: slotsOf(form).map((c) => c.getBoundingClientRect()), go: form.querySelector('.go')?.getBoundingClientRect(), at: performance.now() }
  }
  const tablist = root.querySelector<HTMLElement>('[role="tablist"]')
  tablist?.addEventListener('pointerdown', snapshot, true)
  tablist?.addEventListener('keydown', snapshot, true)
  tablist?.addEventListener('click', () => before || snapshot(), true)

  const glide = (el: HTMLElement, from: DOMRect | undefined, delay = 0) => {
    const to = el.getBoundingClientRect()
    if (!from) {
      el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 220, delay, easing: EASE_OUT, fill: 'backwards' })
      return
    }
    const rtl = getComputedStyle(el).direction === 'rtl'
    const dx = rtl ? from.right - to.right : from.left - to.left
    const dy = from.top - to.top
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return
    el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 260, easing: EASE_OUT })
  }
  const morph = (form: HTMLElement) => {
    const old = before
    before = null
    if (!old || old.form === form || reduce.matches || !form.animate || performance.now() - old.at > 1500) return
    slotsOf(form).forEach((cell, i) => {
      glide(cell, old.slots[i], 40 * i)
      if (old.slots[i]) cell.querySelector('.field-text')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 60, easing: EASE_OUT, fill: 'backwards' })
    })
    const go = form.querySelector<HTMLElement>('.go')
    if (go) glide(go, old.go)
    for (const el of form.querySelectorAll<HTMLElement>('.swap')) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 80, easing: EASE_OUT, fill: 'backwards' })
    const svc = root.dataset.service
    root.querySelectorAll<HTMLElement>(`.quick [data-for="${svc}"]`).forEach((chip, i) =>
      chip.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 200, delay: Math.min(i, 5) * 30, easing: EASE_OUT, fill: 'backwards' }),
    )
  }

  const syncService = () => {
    const on = tabs.find((t) => t.getAttribute('aria-selected') === 'true')
    if (on && root.dataset.service !== on.dataset.serviceTab) {
      close(false, true)
      root.dataset.service = on.dataset.serviceTab
      const form = activeForm()
      fitAll()
      if (form) morph(form)
    }
  }
  new MutationObserver(syncService).observe(root, { attributes: true, attributeFilter: ['aria-selected'], subtree: true })

  /* ── Edit search ─────────────────────────────────── */
  // "Edit search" on the results pages brings the trip along (?from=…&dates=…): the fields open filled in.
  const q = new URLSearchParams(location.search)
  const day = (s?: string) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s ?? '')
    const d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : null
    return d && d >= today ? d : null
  }
  const form = activeForm()
  if (form && [...q.keys()].some((k) => form.querySelector(`input[name="${k}"]`))) {
    if (q.get('trip') === 'oneway') {
      const r = form.querySelector<HTMLInputElement>('[data-trip][value="oneway"]')
      const pop = r && formOf(r).querySelector<HTMLElement>('.pop-dates')
      const field = r && formOf(r).querySelector<HTMLButtonElement>('[data-field="dates"]')
      if (r) r.checked = true
      if (pop && field) showDates(pop, field, { offset: 0, start: null, end: null })
    }
    for (const field of fieldsIn(form)) {
      const input = field.parentElement!.querySelector<HTMLInputElement>('[data-input]')
      const pop = popOf(field)
      const v = input && q.get(input.name)
      if (!input || !pop || !v) continue
      if (field.dataset.field === 'dates') {
        const [a, b] = v.split('_')
        const [start, end] = [day(a), day(b)]
        if (!start || (!end && !oneWay(pop))) continue
        const back = oneWay(pop) ? null : end
        const st: Stay = { offset: Math.max(0, Math.min(10, (start.getFullYear() - today.getFullYear()) * 12 + start.getMonth() - today.getMonth())), start, end: back }
        cal.set(pop, st)
        showDates(pop, field, st)
      } else if (field.dataset.field === 'people') {
        const n = v.split('-').map(Number)
        pop.querySelectorAll<HTMLElement>('[data-stepper]').forEach((row, i) => {
          if (!Number.isInteger(n[i])) return
          row.querySelector('[data-n]')!.textContent = String(Math.max(Number(row.dataset.min), Math.min(Number(row.dataset.max), n[i])))
        })
        const cabin = Number(q.get('cabin')) || 0
        pop.querySelectorAll('[data-class]').forEach((c, i, all) => c.setAttribute('aria-pressed', String(i === (cabin < all.length ? cabin : 0))))
        syncPeople(pop)
      } else {
        const opt = [...pop.querySelectorAll<HTMLElement>('[data-option]')].find((o) => o.dataset.value === v)
        if (!opt) continue
        opt.setAttribute('aria-pressed', 'true')
        setField(field, opt.dataset.label!, v)
      }
    }
  }

  // The results page has other dates than the fields (its row of days, or none picked yet): the dates here follow, so the next search starts from them.
  document.addEventListener('finder:dates', (e) => {
    const { start, end } = (e as CustomEvent<{ start: Date; end: Date | null }>).detail
    const pop = activeForm()?.querySelector<HTMLElement>('.pop-dates')
    const field = activeForm()?.querySelector<HTMLButtonElement>('[data-field="dates"]')
    if (!pop || !field) return
    const radio = formOf(pop).querySelector<HTMLInputElement>(`[data-trip][value="${end ? 'round' : 'oneway'}"]`)
    if (radio) radio.checked = true
    const st: Stay = { offset: Math.max(0, Math.min(10, (start.getFullYear() - today.getFullYear()) * 12 + start.getMonth() - today.getMonth())), start, end }
    cal.set(pop, st)
    showDates(pop, field, st)
  })

  window.addEventListener('resize', place, { passive: true })
  desktop.addEventListener('change', () => close())
}

export {}
