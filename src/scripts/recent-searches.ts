/**
 * Recent searches under the homepage finder. Each search the finder sends is saved in this browser only
 * (localStorage, one list per language) and shown as chips that run it again. Settings: src/data/recent-searches.ts.
 */
type Service = 'flights' | 'hotels' | 'esim' | 'visa'
type Recent = { service: Service; href: string; label: string; detail: string }

for (const box of document.querySelectorAll<HTMLElement>('[data-recent]')) {
  const finder = box.closest<HTMLElement>('[data-finder]')
  if (!finder) continue
  const max = Number(box.dataset.max) || 4
  const key = `${box.dataset.key}:${document.documentElement.lang || 'ar'}`
  const list = box.querySelector<HTMLElement>('[data-recent-list]')!
  const again = box.dataset.again ?? ''

  const read = (): Recent[] => {
    try {
      const v = JSON.parse(localStorage.getItem(key) ?? '[]')
      return Array.isArray(v) ? v.filter((r) => r && typeof r.href === 'string' && r.href.startsWith('/')) : []
    } catch { return [] }
  }
  const write = (items: Recent[]) => {
    try {
      if (items.length) localStorage.setItem(key, JSON.stringify(items))
      else localStorage.removeItem(key)
    } catch { /* storage off: skip */ }
  }

  const render = () => {
    const items = read().slice(0, max)
    list.replaceChildren(...items.map((r) => {
      const li = document.createElement('li')
      li.className = 'max-w-full'
      const a = document.createElement('a')
      li.append(a)
      a.className = 'chip recent-chip'
      a.href = r.href
      a.title = again
      const icon = box.querySelector<HTMLTemplateElement>(`template[data-icon="${r.service}"]`)
      if (icon) a.append(icon.content.cloneNode(true))
      const name = document.createElement('span')
      name.textContent = r.label
      a.append(name)
      if (r.detail) {
        const d = document.createElement('span')
        d.className = 'recent-detail'
        d.textContent = r.detail
        a.append(d)
      }
      return li
    }))
    box.hidden = items.length === 0
  }

  // A field's shown text, or '' while it still shows its hint.
  const shown = (form: HTMLFormElement, name: string) => {
    const input = form.querySelector<HTMLInputElement>(`input[name="${name}"]`)
    const cell = input?.parentElement
    const display = cell?.querySelector<HTMLElement>('[data-display]')
    if (!input?.value || !display) return ''
    const text = display.textContent?.trim() ?? ''
    return text === display.dataset.hint ? '' : text
  }
  const cityOnly = (s: string) => s.replace(/\s*\([A-Z]{3}\)\s*$/, '')

  for (const form of finder.querySelectorAll<HTMLFormElement>('[data-form]')) {
    form.addEventListener('submit', (e) => {
      if (e.defaultPrevented) return // the finder stopped an empty search
      const service = form.id.replace('svc-', '') as Service
      const params = new URLSearchParams()
      for (const [k, v] of new FormData(form)) if (typeof v === 'string' && v) params.set(k, v)
      const href = `${new URL(form.action, location.href).pathname}?${params}`
      let label: string
      let detail = shown(form, 'dates')
      if (service === 'flights') label = [shown(form, 'from'), shown(form, 'to')].filter(Boolean).map(cityOnly).join(' – ')
      else if (service === 'hotels') label = shown(form, 'dest')
      else if (service === 'visa') { label = shown(form, 'visa'); detail = shown(form, 'people') }
      else { label = shown(form, 'country'); detail = shown(form, 'days') }
      if (!label) return
      write([{ service, href, label, detail }, ...read().filter((r) => r.href !== href)].slice(0, max))
    })
  }

  // Announced after Clear, from a status line outside the row (the row itself hides).
  const said = finder.querySelector<HTMLElement>('[data-recent-said]')
  box.querySelector('[data-recent-clear]')?.addEventListener('click', () => {
    write([])
    render()
    if (said) said.textContent = said.dataset.recentSaid ?? ''
    finder.querySelector<HTMLElement>('[data-service-tab][aria-selected="true"]')?.focus()
  })

  render()
  // Coming back with the browser's back button shows the search just made.
  window.addEventListener('pageshow', (e) => { if (e.persisted) render() })
}

export {}
