/**
 * Rahal date field: replaces the browser's own date input (English "mm/dd/yyyy" and a grey Chrome calendar on
 * an Arabic page) with a calendar in the site's language and colours. Markup:
 *   <div data-date-field data-range="past|future"><input data-date-input … /></div>
 * The input shows the date in words ("12 نيسان 1990") and keeps the ISO date in data-iso. "past" = date of birth
 * (no future days, opens about 30 years back); "future" = passport expiry (no past days). Month and year are
 * pickers in the header so a birth year is two taps away. Set from code with a `date:set` event (detail = ISO).
 */
import { iconPath } from '../lib/icon-client'
import type { IconName } from '../lib/icons'
import { dateLocale } from '../lib/date-locale'
import { leadCells, weekdayNames, weekStart } from '../lib/calendar'

const lang = (document.documentElement.lang || 'ar').split('-')[0]
const base = lang === 'en' ? 'en-GB' : lang === 'ckb' || lang === 'ku' ? 'ckb-IQ' : 'ar-IQ'
const loc = dateLocale(base)
const T = {
  ar: { pick: 'اختار التاريخ', prev: 'الشهر السابق', next: 'الشهر التالي', month: 'الشهر', year: 'السنة', clear: 'امسح', close: 'سكّر' },
  en: { pick: 'Select date', prev: 'Previous month', next: 'Next month', month: 'Month', year: 'Year', clear: 'Clear', close: 'Close' },
  ckb: { pick: 'بەروار هەڵبژێرە', prev: 'مانگی پێشوو', next: 'مانگی داهاتوو', month: 'مانگ', year: 'ساڵ', clear: 'سڕینەوە', close: 'داخستن' },
}[lang === 'en' ? 'en' : lang === 'ckb' || lang === 'ku' ? 'ckb' : 'ar']!

const full = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', year: 'numeric' })
const monthName = new Intl.DateTimeFormat(loc, { month: 'long' })
const wdName = new Intl.DateTimeFormat(loc, { weekday: lang === 'en' ? 'short' : 'narrow' })
const nf = new Intl.NumberFormat(`${loc.split('-u-')[0]}-u-nu-latn`, { useGrouping: false })
const ws = weekStart(lang)
const svg = (name: IconName, cls: string) =>
  `<svg viewBox="0 0 256 256" class="${cls}" fill="currentColor" aria-hidden="true"><path d="${iconPath(name)}"/></svg>`

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const parse = (s: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s)
  return m ? new Date(+m[1], +m[2] - 1, +m[3], 12) : null
}
const today = new Date()
today.setHours(12, 0, 0, 0)

let openPanel: (() => void) | null = null
document.addEventListener('pointerdown', (e) => {
  if (openPanel && !(e.target as Element).closest('[data-date-field]')) openPanel()
})

document.querySelectorAll<HTMLElement>('[data-date-field]').forEach((root, n) => {
  const input = root.querySelector<HTMLInputElement>('[data-date-input]')!
  const past = root.dataset.range === 'past'
  const min = past ? new Date(today.getFullYear() - 110, 0, 1, 12) : today
  const max = past ? today : new Date(today.getFullYear() + 20, 11, 31, 12)
  input.readOnly = true
  input.placeholder = T.pick
  input.setAttribute('aria-haspopup', 'dialog')
  input.setAttribute('aria-expanded', 'false')

  const panel = document.createElement('div')
  panel.className = 'dp-panel'
  panel.hidden = true
  panel.setAttribute('role', 'dialog')
  panel.setAttribute('aria-label', root.querySelector('label')?.textContent || T.pick)
  const pid = `dp-${n}`
  panel.id = pid
  input.setAttribute('aria-controls', pid)
  root.append(panel)

  let view = new Date(past ? today.getFullYear() - 30 : today.getFullYear(), today.getMonth(), 1, 12)
  const selected = () => parse(input.dataset.iso || '')

  function set(d: Date | null) {
    input.dataset.iso = d ? iso(d) : ''
    input.value = d ? full.format(d) : ''
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }

  function render() {
    const y = view.getFullYear()
    const m = view.getMonth()
    const years: number[] = []
    for (let yy = max.getFullYear(); yy >= min.getFullYear(); yy--) years.push(yy)
    const sel = selected()
    const first = new Date(y, m, 1, 12)
    const lead = leadCells(first, ws)
    const days = new Date(y, m + 1, 0).getDate()
    const wd = weekdayNames(wdName, ws)
    const prevOff = new Date(y, m, 0, 12) < min
    const nextOff = new Date(y, m + 1, 1, 12) > max
    let cells = ''
    for (let i = 0; i < lead; i++) cells += '<span></span>'
    for (let d = 1; d <= days; d++) {
      const date = new Date(y, m, d, 12)
      const off = date < min || date > max
      const isSel = sel && iso(sel) === iso(date)
      const isToday = iso(date) === iso(today)
      cells += `<button type="button" class="dp-day${isSel ? ' is-sel' : ''}${isToday ? ' is-today' : ''}" data-d="${iso(date)}"${off ? ' disabled' : ''}${isSel ? ' aria-pressed="true"' : ''} aria-label="${full.format(date)}">${nf.format(d)}</button>`
    }
    panel.innerHTML = `
      <div class="dp-head">
        <button type="button" class="dp-arrow" data-nav="-1" aria-label="${T.prev}"${prevOff ? ' disabled' : ''}>${svg('chevronBack', 'size-5 rtl:-scale-x-100')}</button>
        <label class="dp-sel"><span class="sr-only">${T.month}</span><select data-m>${Array.from({ length: 12 }, (_, i) => `<option value="${i}"${i === m ? ' selected' : ''}>${monthName.format(new Date(2024, i, 1, 12))}</option>`).join('')}</select>${svg('chevronDown', 'size-4')}</label>
        <label class="dp-sel"><span class="sr-only">${T.year}</span><select data-y>${years.map((yy) => `<option value="${yy}"${yy === y ? ' selected' : ''}>${nf.format(yy)}</option>`).join('')}</select>${svg('chevronDown', 'size-4')}</label>
        <button type="button" class="dp-arrow" data-nav="1" aria-label="${T.next}"${nextOff ? ' disabled' : ''}>${svg('chevronBack', 'size-5 -scale-x-100 rtl:scale-x-100')}</button>
      </div>
      <div class="dp-grid">${wd.map((w) => `<span class="dp-wd">${w}</span>`).join('')}${cells}</div>
      <div class="dp-foot"><button type="button" class="dp-link" data-clear>${T.clear}</button><button type="button" class="dp-link" data-close>${T.close}</button></div>`
  }

  function open(on: boolean) {
    if (on) {
      if (openPanel && openPanel !== close) openPanel()
      const s = selected()
      if (s) view = new Date(s.getFullYear(), s.getMonth(), 1, 12)
      render()
      openPanel = close
    } else if (openPanel === close) openPanel = null
    panel.hidden = !on
    root.classList.toggle('is-open', on)
    input.setAttribute('aria-expanded', String(on))
    if (on) (panel.querySelector<HTMLButtonElement>('.dp-day.is-sel, .dp-day.is-today:not(:disabled)') ?? panel.querySelector<HTMLSelectElement>('[data-y]'))?.focus({ preventScroll: true })
    if (on) requestAnimationFrame(reveal)
  }
  // On phones the field can sit near the bottom, under the fixed total bar: scroll the whole panel into view.
  function reveal() {
    // Inside a sheet the sheet's own body scrolls, not the page.
    const sheet = panel.closest<HTMLElement>('dialog [data-body]')
    if (sheet) { panel.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return }
    const r = panel.getBoundingClientRect()
    const bar = document.querySelector<HTMLElement>('.mbar')
    const floor = window.innerHeight - (bar && getComputedStyle(bar).display !== 'none' ? bar.offsetHeight : 0) - 12
    const over = r.bottom - floor
    if (over > 0) window.scrollBy({ top: Math.min(over, r.top - 80), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  function close() { open(false) }

  input.addEventListener('click', () => open(panel.hidden === true))
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); open(true) }
    if (e.key === 'Backspace' || e.key === 'Delete') set(null)
  })
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); input.focus() }
  })
  panel.addEventListener('change', (e) => {
    const t = e.target as HTMLSelectElement
    if (t.matches('[data-m]')) view.setMonth(+t.value)
    if (t.matches('[data-y]')) view.setFullYear(+t.value)
    if (view < new Date(min.getFullYear(), min.getMonth(), 1, 12)) view = new Date(min.getFullYear(), min.getMonth(), 1, 12)
    if (view > max) view = new Date(max.getFullYear(), max.getMonth(), 1, 12)
    render()
    panel.querySelector<HTMLSelectElement>(t.matches('[data-m]') ? '[data-m]' : '[data-y]')?.focus()
  })
  panel.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button')
    if (!b || b.disabled) return
    if (b.dataset.nav) { view = new Date(view.getFullYear(), view.getMonth() + +b.dataset.nav, 1, 12); render(); panel.querySelector<HTMLButtonElement>(`[data-nav="${b.dataset.nav}"]`)?.focus(); return }
    if (b.dataset.d) { set(parse(b.dataset.d)); close(); input.focus(); return }
    if (b.hasAttribute('data-clear')) { set(null); render(); return }
    if (b.hasAttribute('data-close')) { close(); input.focus() }
  })
  input.addEventListener('date:set', (e) => set(parse((e as CustomEvent<string>).detail)))
})
