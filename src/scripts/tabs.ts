/**
 * Accessible tabs for static sections: [data-tabs] > [role=tablist] > [role=tab] + [role=tabpanel].
 * Without JS every panel is visible (html.js hides the inactive ones before first paint, so no shift).
 * Arrow keys follow the reading direction; a small pill slides behind the active tab.
 */
for (const root of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
  const list = root.querySelector<HTMLElement>('[role="tablist"]')
  if (!list) continue
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')]
  const pill = list.querySelector<HTMLElement>('[data-tab-pill]')
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls') || ''))
  const place = (t: HTMLElement) => {
    if (!pill) return
    const rtl = getComputedStyle(list).direction === 'rtl'
    const lr = list.getBoundingClientRect()
    const tr = t.getBoundingClientRect()
    pill.style.insetInlineStart = `${rtl ? lr.right - tr.right : tr.left - lr.left}px`
    pill.style.width = `${tr.width}px`
    pill.style.opacity = '1'
  }
  const select = (i: number, focus = false) => {
    tabs.forEach((t, k) => {
      const on = k === i
      t.setAttribute('aria-selected', String(on))
      t.tabIndex = on ? 0 : -1
      panels[k]?.classList.toggle('is-active', on)
    })
    place(tabs[i])
    if (focus) tabs[i].focus()
  }
  tabs.forEach((t, i) => t.addEventListener('click', () => select(i)))
  list.addEventListener('keydown', (e) => {
    const i = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')
    const rtl = getComputedStyle(list).direction === 'rtl'
    const next = { [rtl ? 'ArrowLeft' : 'ArrowRight']: (i + 1) % tabs.length, [rtl ? 'ArrowRight' : 'ArrowLeft']: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    // A click, so pages that keep two tab sets on the same choice (the install guide) follow the keyboard too
    tabs[next].click()
    tabs[next].focus()
  })
  const start = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'))
  select(start)
  // Tabs can change width (screen size, rotation, the font loading), so the pill follows the list's size.
  new ResizeObserver(() => place(tabs[tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')])).observe(list)
}

export {}
