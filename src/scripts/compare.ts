import { iconSvg } from '../lib/icons'

/**
 * Compare tray for results pages (Booking / Skyscanner / Airalo style): tick up to 3 hotels, flights
 * or eSIM plans, then see them side by side. A bottom sheet on phones, a side panel on laptops.
 * Each card carries its own rows (data-cmp, already in the page language) and a name (data-cmp-name);
 * the price row is read live, so it follows the dates and the per night / whole stay switch.
 */

export type CompareLabels = {
  add: string
  title: string
  of: string
  chosen: string
  max: string
  needTwo: string
  remove: string
  cheapest: string
  added: string
  removed: string
  price: string
  select: string
}

type Opts = {
  root: HTMLElement
  /** Number locale of the page. */
  intl: string
  labels: CompareLabels
  say: (text: string) => void
  /** Price line for the table, with its unit. */
  priceText: (card: HTMLElement) => string
  /** Number used to find the cheapest. */
  price: (card: HTMLElement) => number
  /** Bring a card into view (closes the panel first). */
  show: (card: HTMLElement) => void
}

const MAX = 3

export function initCompare(o: Opts) {
  const { root, labels: l } = o
  const tray = root.querySelector<HTMLElement>('[data-cmp-tray]')
  const layer = root.querySelector<HTMLElement>('[data-cmp-layer]')
  const panel = root.querySelector<HTMLElement>('[data-cmp-panel]')
  const body = root.querySelector<HTMLElement>('[data-cmp-body]')
  const boxes = [...root.querySelectorAll<HTMLInputElement>('[data-compare]')]
  if (!tray || !layer || !panel || !body || !boxes.length) return

  const nCount = tray.querySelector<HTMLElement>('[data-cmp-n]')!
  const chips = tray.querySelector<HTMLElement>('[data-cmp-chips]')!
  const hint = tray.querySelector<HTMLElement>('[data-cmp-hint]')!
  const go = tray.querySelector<HTMLButtonElement>('[data-cmp-open]')!
  const nf = new Intl.NumberFormat(o.intl)
  let chosen: string[] = []
  let back: HTMLElement | null = null

  const card = (i: string) => root.querySelector<HTMLElement>(`[data-item][data-i="${i}"]`)
  const nameOf = (i: string) => card(i)?.dataset.cmpName ?? ''
  const box = (i: string) => boxes.find((b) => b.dataset.compare === i)

  const icon = () => iconSvg('close', 'size-4')

  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) => {
    const e = document.createElement(tag)
    if (cls) e.className = cls
    if (text !== undefined) e.textContent = text
    return e
  }

  const renderTray = () => {
    tray.hidden = chosen.length === 0
    root.classList.toggle('has-cmp', chosen.length > 0)
    nCount.textContent = nf.format(chosen.length)
    chips.replaceChildren(
      ...chosen.map((i) => {
        const li = el('li', 'cmp-chip')
        li.append(el('span', '', nameOf(i)))
        const rm = el('button')
        rm.type = 'button'
        rm.setAttribute('aria-label', `${l.remove} ${nameOf(i)}`)
        rm.innerHTML = icon()
        rm.addEventListener('click', () => toggle(i, false, true))
        li.append(rm)
        return li
      }),
    )
    const ready = chosen.length >= 2
    go.disabled = !ready
    hint.hidden = ready
  }

  const toggle = (i: string, on: boolean, fromTray = false) => {
    if (on && !chosen.includes(i)) {
      if (chosen.length >= MAX) {
        const b = box(i)
        if (b) b.checked = false
        o.say(l.max)
        hint.textContent = l.max
        hint.hidden = false
        return
      }
      chosen.push(i)
      o.say(`${l.added}: ${nameOf(i)}`)
    } else if (!on) {
      chosen = chosen.filter((x) => x !== i)
      o.say(`${l.removed}: ${nameOf(i)}`)
    }
    const b = box(i)
    if (b) b.checked = chosen.includes(i)
    hint.textContent = l.needTwo
    renderTray()
    if (!layer.hidden) {
      if (chosen.length < 2) close()
      else renderTable()
    }
    // Keep focus somewhere sensible after removing from the tray.
    if (fromTray && !tray.hidden) (chips.querySelector('button') ?? go).focus()
    else if (fromTray) b?.focus()
  }

  const renderTable = () => {
    const cards = chosen.map(card).filter(Boolean) as HTMLElement[]
    const rows = cards.map((c) => JSON.parse(c.dataset.cmp ?? '[]') as [string, string][])
    const cheapest = Math.min(...cards.map(o.price))
    const table = el('table')
    const cap = el('caption', 'sr-only', l.title)
    const head = el('thead')
    const hr = el('tr')
    hr.append(el('td', 'c-corner'))
    cards.forEach((c, n) => {
      const th = el('th')
      th.scope = 'col'
      const wrap = el('div', 'c-name')
      wrap.append(el('bdi', '', c.dataset.cmpName ?? ''))
      const rm = el('button', 'c-rm')
      rm.type = 'button'
      rm.setAttribute('aria-label', `${l.remove} ${c.dataset.cmpName ?? ''}`)
      rm.innerHTML = icon()
      rm.addEventListener('click', () => {
        const next = chosen[n + 1] ?? chosen[n - 1]
        toggle(chosen[n], false)
        if (!layer.hidden) body.querySelector<HTMLElement>(`[data-col="${next}"] .c-rm`)?.focus()
      })
      wrap.append(rm)
      th.dataset.col = chosen[n]
      th.append(wrap)
      hr.append(th)
    })
    head.append(hr)
    const tb = el('tbody')
    const priceRow = el('tr')
    const pth = el('th', '', l.price)
    pth.scope = 'row'
    priceRow.append(pth)
    cards.forEach((c) => {
      const td = el('td')
      td.append(el('bdi', 'c-price', o.priceText(c)))
      if (cards.length > 1 && o.price(c) === cheapest) td.append(el('span', 'c-best', l.cheapest))
      priceRow.append(td)
    })
    tb.append(priceRow)
    ;(rows[0] ?? []).forEach(([label], r) => {
      const tr = el('tr')
      const th = el('th', '', label)
      th.scope = 'row'
      tr.append(th)
      rows.forEach((cells) => {
        const td = el('td')
        td.append(el('bdi', '', cells[r]?.[1] ?? '—'))
        tr.append(td)
      })
      tb.append(tr)
    })
    const actRow = el('tr')
    const ath = el('th')
    ath.scope = 'row'
    ath.append(el('span', 'sr-only', l.select))
    actRow.append(ath)
    cards.forEach((c) => {
      const td = el('td')
      const b = el('button', 'btn btn-grey btn-sm c-go', l.select)
      b.type = 'button'
      b.setAttribute('aria-label', `${l.select} ${c.dataset.cmpName ?? ''}`)
      b.addEventListener('click', () => {
        close(false)
        o.show(c)
        c.querySelector<HTMLElement>('a.btn, [data-fare-open]')?.focus({ preventScroll: true })
      })
      td.append(b)
      actRow.append(td)
    })
    tb.append(actRow)
    table.append(cap, head, tb)
    body.replaceChildren(table)
  }

  const open = () => {
    if (chosen.length < 2) return
    back = document.activeElement as HTMLElement | null
    renderTable()
    layer.hidden = false
    document.documentElement.classList.add('cmp-lock')
    panel.focus({ preventScroll: true })
  }
  const close = (restore = true) => {
    if (layer.hidden) return
    layer.hidden = true
    document.documentElement.classList.remove('cmp-lock')
    if (restore) (back?.isConnected && !(back as HTMLButtonElement).disabled ? back : go.disabled ? boxes.find((b) => b.checked) ?? boxes[0] : go)?.focus({ preventScroll: true })
  }

  boxes.forEach((b) => b.addEventListener('change', () => toggle(b.dataset.compare!, b.checked)))
  go.addEventListener('click', open)
  tray.querySelector('[data-cmp-clear]')?.addEventListener('click', () => {
    chosen = []
    boxes.forEach((b) => (b.checked = false))
    renderTray()
    o.say(l.removed)
    boxes[0]?.focus({ preventScroll: true })
  })
  layer.querySelectorAll('[data-cmp-close]').forEach((b) => b.addEventListener('click', () => close()))
  layer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation()
      close()
      return
    }
    if (e.key !== 'Tab') return
    const f = [...panel.querySelectorAll<HTMLElement>('button, [href], [tabindex]')].filter((x) => x.tabIndex >= 0 && x.getClientRects().length > 0)
    if (!f.length) return
    const first = f[0]
    const last = f[f.length - 1]
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  })
  renderTray()
}
