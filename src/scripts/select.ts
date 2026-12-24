/**
 * Opens a <select> as Rahal's own list instead of the phone's or browser's menu (markup: src/components/astro/Select.astro).
 * A button takes the select's place and look. The select itself stays, out of sight, and keeps the value: page scripts go
 * on reading it, setting it and listening for `change`, and autofill still reaches it.
 *
 * The list is a modal <dialog> made when it opens, so it also works on top of another open window. Keyboard as in a
 * native menu: arrows, Home, End, Enter, Escape, and typing to find a row (in the search box when there is one).
 */
import { iconSvg } from '../lib/icon-client'
import { filterRows, type Row } from '../lib/select-rows'
import { fold } from '../lib/search'

type Words = { find: string; none: string; close: string }

/** Lists longer than this get a search box. */
const SEARCH_OVER = 10
const wide = matchMedia('(min-width: 48rem) and (min-height: 30rem)')
const calm = matchMedia('(prefers-reduced-motion: reduce)')
let count = 0

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = '') => {
  const e = document.createElement(tag)
  if (cls) e.className = cls
  if (text) e.textContent = text
  return e
}
const picture = (src: string) => {
  const img = el('img')
  img.src = src
  img.alt = ''
  img.decoding = 'async'
  return img
}

for (const box of document.querySelectorAll<HTMLElement>('[data-rs]')) {
  const select = box.querySelector('select')!
  const words = JSON.parse(box.dataset.rs!) as Words
  const id = `rs-${++count}`

  /* ── The closed field ─────────────────────────────── */
  const button = el('button', `rs-btn ${select.className}`)
  button.type = 'button'
  button.id = `${id}-btn`
  // The page's scoped styles find the button the way they found the select.
  for (const a of select.attributes) if (a.name.startsWith('data-astro-cid') || a.name === 'dir') button.setAttribute(a.name, a.value)
  button.setAttribute('aria-haspopup', 'listbox')
  button.setAttribute('aria-expanded', 'false')
  const value = el('span', 'rs-value')
  value.id = `${id}-value`
  const labels = [...select.labels]
  const title = (select.getAttribute('aria-label') ?? labels.map((l) => l.textContent.trim()).join(' ')).trim()
  labels.forEach((l, i) => {
    l.id ||= `${id}-label${i || ''}`
    l.htmlFor = button.id
  })
  if (labels.length) button.setAttribute('aria-labelledby', [...labels.map((l) => l.id), value.id].join(' '))
  select.before(button)
  select.classList.add('rs-native')
  select.tabIndex = -1
  select.setAttribute('aria-hidden', 'true')
  select.addEventListener('focus', () => button.focus())

  const sync = () => {
    const o = select.selectedOptions[0] as HTMLOptionElement | undefined
    value.textContent = o?.dataset.short ?? o?.dataset.label ?? o?.text ?? ''
    if (!labels.length) button.setAttribute('aria-label', `${title}: ${value.textContent}`)
    button.replaceChildren(...(o?.dataset.flag ? [picture(o.dataset.flag)] : []), value)
  }
  // Page scripts set the value directly, which fires no event: the field follows every way of setting it.
  for (const key of ['value', 'selectedIndex'] as const) {
    const own = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, key)!
    Object.defineProperty(select, key, { configurable: true, get: () => own.get!.call(select), set: (v) => { own.set!.call(select, v); sync() } })
  }
  select.addEventListener('change', sync)
  select.form?.addEventListener('reset', () => setTimeout(sync))
  addEventListener('pageshow', sync)
  sync()

  /* ── The open list ────────────────────────────────── */
  const open = () => {
    const rows: Row[] = [...select.options].map((o, index) => ({
      index,
      name: o.dataset.label ?? o.text,
      flag: o.dataset.flag,
      note: o.dataset.note,
      value: o.value,
      hay: o.dataset.hay ?? '',
      group: o.parentElement instanceof HTMLOptGroupElement ? o.parentElement.label : '',
    }))
    const flags = rows.some((r) => r.flag)
    const pop = el('dialog', 'rs-pop')
    pop.setAttribute('aria-label', title)
    const inner = el('div', 'rs-in')
    const head = el('div', 'rs-head')
    const x = el('button', 'rs-x')
    x.type = 'button'
    x.setAttribute('aria-label', words.close)
    x.innerHTML = iconSvg('close')
    head.append(el('p', 'rs-title', title), x)
    const list = el('div', 'rs-list')
    list.id = `${id}-list`
    list.tabIndex = -1
    list.setAttribute('role', 'listbox')
    list.setAttribute('aria-label', title)
    const none = el('p', 'rs-none')
    none.setAttribute('role', 'status')
    none.hidden = true

    let find: HTMLInputElement | null = null
    inner.append(head)
    if (rows.length > SEARCH_OVER) {
      find = el('input')
      find.type = 'search'
      find.placeholder = words.find
      find.autocomplete = 'off'
      find.spellcheck = false
      for (const [k, v] of Object.entries({ role: 'combobox', 'aria-label': words.find, 'aria-expanded': 'true', 'aria-autocomplete': 'list', 'aria-controls': list.id })) find.setAttribute(k, v)
      const wrap = el('div', 'rs-find')
      wrap.append(find)
      inner.append(wrap)
    }
    inner.append(list, none)
    pop.append(inner)
    document.body.append(pop)

    let on: HTMLElement | undefined
    const options = () => [...list.querySelectorAll<HTMLElement>('[role="option"]')]
    const setOn = (o: HTMLElement | undefined, block: ScrollLogicalPosition | null = 'nearest') => {
      on?.classList.remove('is-on')
      on = o
      for (const holder of [list, find]) if (o) holder?.setAttribute('aria-activedescendant', o.id); else holder?.removeAttribute('aria-activedescendant')
      o?.classList.add('is-on')
      if (o && block) o.scrollIntoView({ block })
    }
    const draw = (q: string) => {
      const shown = filterRows(rows, q)
      const parts: HTMLElement[] = []
      let group: HTMLElement | null = null
      let last = ''
      for (const r of shown) {
        const o = el('div', 'rs-opt')
        o.id = `${id}-o${r.index}`
        o.dataset.i = String(r.index)
        const chosen = r.index === select.selectedIndex || (!!q && r.value === select.value)
        o.setAttribute('role', 'option')
        o.setAttribute('aria-selected', String(chosen))
        if (flags) {
          const pic = el('span', 'rs-pic')
          if (r.flag) {
            const img = picture(r.flag)
            img.loading = 'lazy'
            pic.append(img)
          } else pic.innerHTML = iconSvg('globe')
          o.append(pic)
        }
        o.append(el('span', 'rs-name', r.name))
        if (r.note) {
          const note = el('bdi', 'rs-note', r.note)
          note.dir = 'ltr'
          o.append(note)
        }
        const tick = el('span', 'rs-tick')
        if (chosen) tick.innerHTML = iconSvg('check')
        o.append(tick)
        if (r.group && !q) {
          if (r.group !== last || !group) {
            group = el('div')
            group.setAttribute('role', 'group')
            group.setAttribute('aria-label', r.group)
            const h = el('div', 'rs-group', r.group)
            h.setAttribute('aria-hidden', 'true')
            group.append(h)
            parts.push(group)
          }
          group.append(o)
        } else parts.push(o)
        last = r.group
      }
      list.replaceChildren(...parts)
      list.hidden = !shown.length
      none.hidden = !!shown.length
      none.textContent = shown.length ? '' : words.none
      setOn(options()[0], null)
      list.scrollTop = 0
    }

    const place = () => {
      if (!wide.matches) return
      const b = button.getBoundingClientRect()
      const W = document.documentElement.clientWidth
      const H = innerHeight
      const width = Math.min(Math.max(b.width, 240), W - 16)
      const below = H - b.bottom - 16
      const above = b.top - 16
      const up = below < Math.min(260, inner.scrollHeight) && above > below
      // A list wider than its field grows toward the middle of the page, so it stays in line with the column.
      const left = Math.max(8, Math.min((b.left + b.right) / 2 > W / 2 ? b.right - width : b.left, W - width - 8))
      Object.assign(pop.style, { width: `${width}px`, left: `${left}px`, maxHeight: `${Math.min(26 * 16, up ? above : below)}px`, top: up ? 'auto' : `${b.bottom + 6}px`, bottom: up ? `${H - b.top + 6}px` : 'auto' })
    }
    /** Phones: the sheet stays above the on-screen keyboard. */
    const vv = window.visualViewport
    const follow = () => {
      if (wide.matches || !vv) return
      pop.style.setProperty('--vh', `${vv.height}px`)
      pop.style.setProperty('--kb', `${Math.max(0, innerHeight - vv.height - vv.offsetTop)}px`)
    }

    const gone = () => {
      vv?.removeEventListener('resize', follow)
      vv?.removeEventListener('scroll', follow)
      wide.removeEventListener('change', drop)
      removeEventListener('resize', place)
      button.setAttribute('aria-expanded', 'false')
      pop.remove()
    }
    pop.addEventListener('close', gone)
    let leaving = false
    const close = (atOnce = false) => {
      if (leaving && !atOnce) return
      leaving = true
      if (atOnce || calm.matches) pop.close()
      else {
        pop.classList.add('is-closing')
        const sheet = !wide.matches
        pop.animate(sheet ? [{ transform: 'none' }, { transform: 'translateY(100%)' }] : [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-4px)' }], { duration: sheet ? 200 : 120, easing: 'cubic-bezier(0.4,0,1,1)', fill: 'forwards' }).finished.then(() => pop.close(), () => pop.close())
      }
    }
    const drop = () => close(true)
    const choose = (o: HTMLElement | undefined) => {
      if (!o || leaving) return
      const i = Number(o.dataset.i)
      close()
      if (i === select.selectedIndex) return
      select.selectedIndex = i
      select.dispatchEvent(new Event('input', { bubbles: true }))
      select.dispatchEvent(new Event('change', { bubbles: true }))
    }

    x.addEventListener('click', () => close())
    pop.addEventListener('cancel', (e) => { e.preventDefault(); close() })
    pop.addEventListener('click', (e) => {
      // A press on the dimmed page lands on the dialog itself, outside its box.
      if (e.target !== pop) return
      const r = pop.getBoundingClientRect()
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close()
    })
    list.addEventListener('click', (e) => choose((e.target as Element).closest<HTMLElement>('[role="option"]') ?? undefined))
    list.addEventListener('pointermove', (e) => {
      const o = (e.target as Element).closest<HTMLElement>('[role="option"]')
      if (e.pointerType === 'mouse' && o && o !== on) setOn(o, null)
    })
    find?.addEventListener('input', () => draw(find.value))

    let typed = ''
    let timer = 0
    pop.addEventListener('keydown', (e) => {
      if (e.isComposing) return
      const all = options()
      const at = on ? all.indexOf(on) : -1
      const inFind = e.target === find
      const to = { ArrowDown: at + 1, ArrowUp: at - 1, PageDown: at + 6, PageUp: at - 6, ...(inFind ? {} : { Home: 0, End: all.length - 1 }) }[e.key]
      if (to !== undefined) {
        e.preventDefault()
        pop.classList.add('is-keys')
        setOn(all[Math.max(0, Math.min(all.length - 1, to))])
      } else if (e.target === x) return
      else if (e.key === 'Enter' || (e.key === ' ' && !inFind)) {
        e.preventDefault()
        choose(on)
      } else if (e.key === 'Tab' && wide.matches) close(true) // on to the next field, as a native menu does
      else if (!inFind && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault()
        if (find) {
          find.focus()
          find.value += e.key
          return draw(find.value)
        }
        typed += e.key
        clearTimeout(timer)
        timer = window.setTimeout(() => (typed = ''), 600)
        const k = fold(typed)
        const hit = all.find((o) => fold(o.querySelector('.rs-name')!.textContent).startsWith(k))
        if (hit) { pop.classList.add('is-keys'); setOn(hit) }
      }
    })

    draw('')
    button.setAttribute('aria-expanded', 'true')
    pop.showModal()
    follow()
    place()
    // The sheet keeps its height while a search makes the list shorter.
    if (!wide.matches && find) pop.style.height = `${pop.offsetHeight}px`
    setOn(options().find((o) => o.getAttribute('aria-selected') === 'true') ?? options()[0], 'center')
    // On phones the keyboard waits until someone presses the search box.
    ;(find && wide.matches ? find : list).focus({ preventScroll: true })
    vv?.addEventListener('resize', follow)
    vv?.addEventListener('scroll', follow)
    wide.addEventListener('change', drop)
    addEventListener('resize', place)
  }

  button.addEventListener('click', open)
  button.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open() }
  })
}
