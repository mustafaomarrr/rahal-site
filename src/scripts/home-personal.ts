/**
 * Homepage "Welcome back" block (src/components/astro/sections/HomePersonal.astro). Reads only this browser's
 * own storage: recent searches, viewed pages and the picked city. Shows nothing to a first-time visitor.
 */
import { cityFromSearches, clearViewed, readHomeCity, readViewed, saveHomeCity, type Viewed } from '../lib/viewed'

type Cfg = { origins: string[]; recentKey: string; popular: boolean; kinds: Record<Viewed['kind'], string> }

export function initHomePersonal() {
  const root = document.querySelector<HTMLElement>('[data-personal]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.personal ?? '{}') as Cfg
  const lang = document.documentElement.lang || 'ar'

  let store: Storage
  try {
    store = localStorage
  } catch {
    return // storage off: nothing saved, nothing to show
  }

  const recentHrefs = (): string[] => {
    if (!cfg.recentKey) return []
    try {
      const v = JSON.parse(store.getItem(`${cfg.recentKey}:${lang}`) ?? '[]')
      return Array.isArray(v) ? v.map((r) => r?.href).filter((h): h is string => typeof h === 'string') : []
    } catch {
      return []
    }
  }

  const viewed = readViewed(store, lang)
  const picked = readHomeCity(store, cfg.origins)
  const searches = recentHrefs()
  // First visit: keep the homepage clean. With the city list off, only viewed pages are worth a row.
  if (cfg.popular ? !viewed.length && !picked && !searches.length : !viewed.length) return

  root.hidden = false

  // Recently viewed
  const box = root.querySelector<HTMLElement>('[data-viewed-box]')!
  const list = box.querySelector<HTMLElement>('[data-viewed-list]')!
  const renderViewed = (items: Viewed[]) => {
    list.replaceChildren(...items.map((v) => {
      const li = document.createElement('li')
      li.className = 'row-item'
      const a = document.createElement('a')
      a.className = 'seen'
      a.href = v.href
      const ic = document.createElement('span')
      ic.className = 'seen-ic'
      ic.setAttribute('aria-hidden', 'true')
      const tpl = box.querySelector<HTMLTemplateElement>(`template[data-icon="${v.kind}"]`)
      if (tpl) ic.append(tpl.content.cloneNode(true))
      const text = document.createElement('span')
      text.className = 'min-w-0 flex-1'
      const kind = document.createElement('span')
      kind.className = 'seen-kind'
      kind.textContent = [cfg.kinds[v.kind], v.place].filter(Boolean).join(' · ')
      const title = document.createElement('span')
      title.className = 'block truncate font-bold'
      title.textContent = v.title
      text.append(kind, title)
      a.append(ic, text)
      li.append(a)
      return li
    }))
    box.hidden = items.length === 0
    if (!cfg.popular) root.hidden = box.hidden
    // Let the row's arrows measure the new cards.
    list.dispatchEvent(new Event('scroll'))
  }
  renderViewed(viewed)
  box.querySelector('[data-viewed-clear]')?.addEventListener('click', () => {
    clearViewed(store, lang)
    renderViewed([])
    const said = box.querySelector<HTMLElement>('[data-viewed-said]')
    if (said) said.textContent = said.dataset.viewedSaid ?? ''
    root.querySelector<HTMLElement>('[data-home-city][aria-pressed="true"]')?.focus()
  })

  // Popular from your city: the picked city, else the last flight search's departure, else the first city.
  const show = (code: string) => {
    for (const el of root.querySelectorAll<HTMLElement>('[data-pop]')) el.hidden = el.dataset.pop !== code
    for (const el of root.querySelectorAll<HTMLElement>('[data-pop-title]')) el.hidden = el.dataset.popTitle !== code
    for (const b of root.querySelectorAll<HTMLButtonElement>('[data-home-city]')) b.setAttribute('aria-pressed', String(b.dataset.homeCity === code))
  }
  show(picked ?? cityFromSearches(searches, cfg.origins) ?? cfg.origins[0])
  for (const b of root.querySelectorAll<HTMLButtonElement>('[data-home-city]')) {
    b.addEventListener('click', () => {
      const code = b.dataset.homeCity ?? ''
      saveHomeCity(store, code)
      show(code)
    })
  }

  // Back button: show what was viewed since.
  window.addEventListener('pageshow', (e) => { if (e.persisted) renderViewed(readViewed(store, lang)) })
}
