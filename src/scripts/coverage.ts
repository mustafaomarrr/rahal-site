/**
 * eSIM coverage search (§5.5). [data-coverage] carries the countries as a packed string
 * ("CC\tName\tkeyword|keyword…" per line). Type 1+ letters → up to 6 matches; picking one (or a
 * popular chip) shows the honest result (190+ is confirmed; per-country bundles live in the app)
 * and arms the handoff CTA with the country. Pins on the dotted map light up for guide countries.
 */
import { score } from '../lib/search'

for (const root of document.querySelectorAll<HTMLElement>('[data-coverage]')) {
  const input = root.querySelector<HTMLInputElement>('[data-cov-input]')!
  const list = root.querySelector<HTMLUListElement>('[data-cov-results]')!
  const none = root.querySelector<HTMLElement>('[data-cov-none]')!
  const panel = root.querySelector<HTMLElement>('[data-cov-result]')!
  const nameOut = root.querySelector<HTMLElement>('[data-cov-name]')!
  const cta = root.querySelector<HTMLAnchorElement>('[data-cov-cta]')!
  const clear = root.querySelector<HTMLButtonElement>('[data-cov-clear]')
  const pins = [...root.querySelectorAll<HTMLElement>('[data-pin]')]
  const countries = (root.dataset.countries ?? '')
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      const [cc, name, kw] = line.split('\t')
      return { cc, name, kw: [name, ...(kw ?? '').split('|')] }
    })
  const byCc = new Map(countries.map((c) => [c.cc, c]))

  const hideList = () => {
    list.hidden = true
    list.replaceChildren()
    none.hidden = true
    input.setAttribute('aria-expanded', 'false')
  }

  const select = (cc: string) => {
    const c = byCc.get(cc)
    if (!c) return
    input.value = c.name
    hideList()
    nameOut.textContent = c.name
    cta.dataset.handoffDetail = cc.toLowerCase()
    cta.dataset.handoffTitle = c.name
    panel.hidden = false
    pins.forEach((p) => p.classList.toggle('is-on', p.dataset.pin === cc))
    root.querySelectorAll<HTMLButtonElement>('[data-cov-pick]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.covPick === cc)))
  }

  input.addEventListener('input', () => {
    const q = input.value.trim()
    if (!q) return hideList()
    const hits = countries
      .map((c) => ({ c, s: score(q, c.kw) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || a.c.name.length - b.c.name.length)
      .slice(0, 6)
    list.replaceChildren(
      ...hits.map(({ c }) => {
        const li = document.createElement('li')
        const b = document.createElement('button')
        b.type = 'button'
        b.className = 'flex min-h-12 w-full items-center px-4 text-start font-bold hover:bg-mint focus-visible:bg-mint'
        b.textContent = c.name
        b.addEventListener('click', () => {
          select(c.cc)
          cta.focus()
        })
        li.append(b)
        return li
      }),
    )
    list.hidden = hits.length === 0
    none.hidden = hits.length > 0
    input.setAttribute('aria-expanded', String(hits.length > 0))
  })

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      const first = list.querySelector<HTMLButtonElement>('button')
      if (first) {
        e.preventDefault()
        first.focus()
      }
    } else if (e.key === 'Escape') hideList()
  })
  list.addEventListener('keydown', (e) => {
    const items = [...list.querySelectorAll<HTMLButtonElement>('button')]
    const i = items.indexOf(document.activeElement as HTMLButtonElement)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const next = e.key === 'ArrowDown' ? Math.min(items.length - 1, i + 1) : i - 1
      if (next < 0) input.focus()
      else items[next].focus()
    } else if (e.key === 'Escape') {
      hideList()
      input.focus()
    }
  })

  root.querySelectorAll<HTMLButtonElement>('[data-cov-pick]').forEach((b) => b.addEventListener('click', () => select(b.dataset.covPick!)))
  clear?.addEventListener('click', () => {
    input.value = ''
    hideList()
    panel.hidden = true
    pins.forEach((p) => p.classList.remove('is-on'))
    root.querySelectorAll<HTMLButtonElement>('[data-cov-pick]').forEach((b) => b.setAttribute('aria-pressed', 'false'))
    input.focus()
  })
}

export {}
