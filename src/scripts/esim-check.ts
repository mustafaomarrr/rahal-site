/**
 * eSIM phone checker behaviour (see components/astro/EsimChecker.astro).
 * Combobox: type → up to 8 matches (Arrow keys, Enter, Esc). Brand chip → that brand's models, newest first.
 * Pick → answer card; the input keeps the model name and ?phone= is written to the URL for sharing.
 */
import { brandFromQuery, prepare, search } from '../lib/esim-match'
import { ESIM_PHONE_KEY } from '../lib/esim-phone'

type Support = 'yes' | 'regional' | 'no'
type Row = [brand: string, model: string, support: Support, note: string, year: number, source: string, aliases: string[]]
type Device = { brand: string; model: string; support: Support; note: string; year: number; source: string; aliases: string[] }
type Payload = {
  /** Static JSON with the phone list (Row[]); fetched on first use, not inlined in the page. */
  devicesUrl: string
  brands: Record<string, { fallback: Support; note: string; names: string[] }>
  sources: Record<string, { url: string; host: string }>
  notes: Record<string, string>
  t: {
    status: Record<Support, string>
    verdict: Record<Support, string>
    sure: string
    cta: string
    noAdvice: string
    another: string
    change: string
    source: string
    notFound: { title: string; body: string; brand: string }
    more: string
    detect: { iphone: string; ipad: string; android: string; confirm: string; iphoneList: string }
    empty: string
    done: string
    live: { found: string; one: string; none: string; picked: string }
  }
  plansHref: string
  guides: Record<string, { href: string; label: string; brands: string[] }>
  sheet?: boolean
  /** Heading level for the answer and not-found boxes. */
  sub: 'h2' | 'h3'
}

const BRAND_LIMIT = 12

/** One fetch per page, shared by every checker on it (inline one and pop-up). Retries after a failure. */
let rowsLoad: Promise<Row[]> | null = null
function loadRows(url: string) {
  rowsLoad ??= fetch(url).then((r) => {
    if (!r.ok) throw new Error(`esim devices ${r.status}`)
    return r.json() as Promise<Row[]>
  })
  rowsLoad.catch(() => (rowsLoad = null))
  return rowsLoad
}

for (const root of document.querySelectorAll<HTMLElement>('[data-esim-check]')) init(root)

function init(root: HTMLElement) {
  const data = JSON.parse(root.querySelector('[data-esim-data]')?.textContent ?? '{}') as Payload
  const names = Object.fromEntries(Object.entries(data.brands).map(([b, v]) => [b, v.names]))
  let devices: Device[] = []
  let index: ReturnType<typeof prepare<Device>> | null = null
  /** Load the phone list once, when the checker is used or comes near the screen. */
  let loading: Promise<void> | null = null
  function ready(): Promise<void> {
    if (index) return Promise.resolve()
    loading ??= loadRows(data.devicesUrl)
      .then((rows) => {
        devices = rows.map(([brand, model, support, note, year, source, aliases]) => ({ brand, model, support, note, year, source, aliases }))
        index = prepare(devices, names)
      })
      .catch(() => {
        loading = null
      })
    return loading
  }
  const whenReady = (fn: () => void) => (index ? fn() : void ready().then(() => index && fn()))
  const t = data.t

  const $ = <T extends Element>(sel: string) => root.querySelector<T>(sel)!
  const input = $<HTMLInputElement>('[data-esim-q]')
  const clear = $<HTMLButtonElement>('[data-esim-clear]')
  const results = $<HTMLElement>('[data-esim-results]')
  const list = $<HTMLUListElement>('[data-esim-list]')
  const more = $<HTMLButtonElement>('[data-esim-more]')
  const answer = $<HTMLElement>('[data-esim-answer]')
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-esim-brand]')]
  const detect = $<HTMLElement>('[data-esim-detect]')
  const detectText = $<HTMLElement>('[data-esim-detect-text]')
  const detectGo = $<HTMLButtonElement>('[data-esim-detect-go]')
  const status = $<HTMLElement>('[data-esim-status]')
  const tplOption = root.parentElement!.querySelector<HTMLTemplateElement>('[data-esim-tpl-option]')!
  const tplAnswer = root.parentElement!.querySelector<HTMLTemplateElement>('[data-esim-tpl-answer]')!
  $<HTMLElement>('[data-esim-js]').hidden = false

  let shown: Device[] = []
  let active = -1
  let brand: string | null = null
  let expanded = false
  /** Where focus is in the options: 'input' (combobox, aria-activedescendant) or 'list' (brand list, real focus). */
  let mode: 'input' | 'list' = 'input'
  let lastSaid = ''
  let sayTimer = 0

  const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '')
  const brandLabel = (b: string) => b.replace('Nokia/HMD', 'Nokia / HMD')

  /** Short polite announcement; repeats of the same words are skipped, typing is debounced. */
  function say(text: string, wait = 0) {
    clearTimeout(sayTimer)
    sayTimer = window.setTimeout(() => {
      if (text === lastSaid) return
      lastSaid = text
      status.textContent = text
    }, wait)
  }
  const countText = (n: number) => (n === 1 ? t.live.one : fill(t.live.found, { n: new Intl.NumberFormat(document.documentElement.lang || undefined).format(n) }))

  function setActive(i: number) {
    active = i
    const opts = [...list.children] as HTMLElement[]
    opts.forEach((o, n) => o.setAttribute('aria-selected', String(n === i)))
    if (i >= 0 && opts[i]) {
      if (mode === 'list') {
        input.removeAttribute('aria-activedescendant')
        opts[i].focus()
      } else input.setAttribute('aria-activedescendant', opts[i].id)
      opts[i].scrollIntoView({ block: 'nearest' })
    } else input.removeAttribute('aria-activedescendant')
  }

  function renderList(items: Device[], moreCount = 0) {
    shown = items
    list.replaceChildren()
    items.forEach((d, i) => {
      const li = tplOption.content.firstElementChild!.cloneNode(true) as HTMLLIElement
      li.id = `${list.id}-${i}`
      li.querySelector('[data-model]')!.textContent = d.model
      li.querySelector('[data-brand]')!.textContent = brandLabel(d.brand)
      const pill = li.querySelector<HTMLElement>('[data-pill]')!
      pill.dataset.status = d.support
      pill.querySelector('[data-pill-text]')!.textContent = t.status[d.support]
      li.addEventListener('mousedown', (e) => {
        if (mode === 'input') e.preventDefault()
      })
      li.addEventListener('click', () => choose(d, { focus: mode === 'list' }))
      list.append(li)
    })
    results.hidden = items.length === 0
    input.setAttribute('aria-expanded', String(items.length > 0))
    more.hidden = moreCount === 0
    if (moreCount && brand) more.textContent = fill(t.more, { brand: brandLabel(brand) })
    setActive(-1)
  }

  function closeList() {
    results.hidden = true
    input.setAttribute('aria-expanded', 'false')
    setActive(-1)
    mode = 'input'
  }

  function pressChip(b: string | null) {
    brand = b
    expanded = false
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.esimBrand === b)))
  }

  function showBrand(b: string) {
    const all = devices.filter((d) => d.brand === b).sort((x, y) => y.year - x.year)
    const cut = expanded ? all : all.slice(0, BRAND_LIMIT)
    renderList(cut, all.length - cut.length)
  }

  function runSearch() {
    const q = input.value
    clear.hidden = !q
    answer.replaceChildren()
    if (!q.trim()) {
      if (brand) showBrand(brand)
      else closeList()
      return
    }
    pressChip(null)
    mode = 'input'
    const hits = search(index!, q)
    renderList(hits)
    if (!hits.length && q.trim().length >= 2) {
      notFound(q)
      say(t.live.none, 400)
    } else if (hits.length) say(countText(hits.length), 400)
  }

  function notFound(q: string) {
    const b = brandFromQuery(q, names)
    const box = document.createElement('div')
    box.className = 'esim-pop mt-5 rounded-card border-2 border-grey-200 bg-paper p-5 sm:p-6'
    const h = document.createElement(data.sub)
    h.className = 'text-h3 font-bold'
    h.textContent = t.notFound.title
    const p = document.createElement('p')
    p.className = 'mt-2 text-soft'
    p.textContent = t.notFound.body
    box.append(h, p)
    if (b) {
      const info = data.brands[b]
      const line = document.createElement('p')
      line.className = 'mt-4 flex flex-wrap items-center gap-2'
      line.dataset.status = info.fallback
      const pill = document.createElement('span')
      pill.className = 'esim-pill inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-micro font-bold'
      pill.dataset.status = info.fallback
      pill.textContent = t.status[info.fallback]
      const txt = document.createElement('span')
      txt.textContent = `${fill(t.notFound.brand, { brand: brandLabel(b) })} ${data.notes[info.note] ?? ''}`
      line.append(pill, txt)
      box.append(line)
    }
    const sure = document.createElement('p')
    sure.className = 'mt-4 rounded-chip bg-grey-50 p-3.5 text-small'
    sure.textContent = t.sure
    box.append(sure)
    answer.replaceChildren(box)
  }

  function choose(d: Device, opts: { scroll?: boolean; url?: boolean; focus?: boolean } = {}) {
    input.value = d.model
    clear.hidden = false
    closeList()
    pressChip(null)
    const card = tplAnswer.content.firstElementChild!.cloneNode(true) as HTMLElement
    card.dataset.status = d.support
    card.querySelectorAll<HTMLElement>('[data-icon]').forEach((el) => (el.hidden = el.dataset.icon !== d.support))
    const pill = card.querySelector<HTMLElement>('[data-pill]')!
    pill.dataset.status = d.support
    card.querySelector('[data-pill-text]')!.textContent = t.status[d.support]
    const verdict = card.querySelector<HTMLElement>('[data-verdict]')!
    const [before, after] = t.verdict[d.support].split('{model}')
    const name = document.createElement('bdi')
    name.textContent = d.model
    verdict.replaceChildren(before ?? '', name, after ?? '')
    const note = data.notes[d.note] ?? ''
    card.querySelector('[data-note]')!.textContent = d.support === 'no' ? `${note} ${t.noAdvice}` : note
    const sure = card.querySelector<HTMLElement>('[data-sure]')!
    sure.hidden = d.support === 'no'
    sure.querySelector('[data-sure-text]')!.textContent = t.sure
    const cta = card.querySelector<HTMLAnchorElement>('[data-cta]')!
    const again = card.querySelector<HTMLButtonElement>('[data-again]')!
    again.textContent = t.another
    if (d.support === 'no') {
      cta.remove()
      again.className = 'btn btn-primary'
    } else if (data.sheet) {
      const done = document.createElement('button')
      done.type = 'button'
      done.className = cta.className
      done.textContent = t.done
      done.dataset.esimSheetClose = ''
      cta.replaceWith(done)
    } else {
      cta.href = data.plansHref
      cta.textContent = t.cta
    }
    const guideRow = card.querySelector<HTMLElement>('[data-guide-row]')!
    const guide = Object.values(data.guides ?? {}).find((g) => g.brands.includes(d.brand)) ?? data.guides?.android
    if (d.support === 'no' || !guide) guideRow.remove()
    else {
      guideRow.querySelector<HTMLAnchorElement>('[data-guide]')!.href = guide.href
      guideRow.querySelector('[data-guide-text]')!.textContent = guide.label
    }
    again.addEventListener('click', reset)
    const src = data.sources[d.source]
    const srcEl = card.querySelector<HTMLElement>('[data-source]')!
    if (src) {
      const a = document.createElement('a')
      a.href = src.url
      a.target = '_blank'
      a.rel = 'noopener nofollow'
      a.className = 'underline underline-offset-4'
      a.textContent = src.host
      a.dir = 'ltr'
      srcEl.append(`${t.source}: `, a)
    }
    const change = card.querySelector<HTMLButtonElement>('[data-change]')!
    change.textContent = t.change
    change.addEventListener('click', () => {
      input.select()
      input.focus()
      runSearch()
    })
    answer.replaceChildren(card)
    const picked = { model: d.model, support: d.support }
    try {
      sessionStorage.setItem(ESIM_PHONE_KEY, JSON.stringify(picked))
    } catch {
      /* private mode: the pop-up triggers just won't remember */
    }
    root.dispatchEvent(new CustomEvent('esim:checked', { bubbles: true, detail: picked }))
    if (opts.url !== false) say(fill(t.live.picked, { model: d.model, status: t.status[d.support] }))
    if (opts.focus) verdict.focus({ preventScroll: true })
    if (opts.url !== false && !data.sheet) {
      const url = new URL(location.href)
      url.searchParams.set('phone', d.model)
      history.replaceState(history.state, '', url)
    }
    if (opts.scroll !== false) card.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  function reset() {
    input.value = ''
    clear.hidden = true
    answer.replaceChildren()
    pressChip(null)
    closeList()
    if (!data.sheet) {
      const url = new URL(location.href)
      url.searchParams.delete('phone')
      history.replaceState(history.state, '', url)
    }
    input.focus()
  }

  input.addEventListener('input', () => whenReady(runSearch))
  input.addEventListener('focus', () => {
    void ready()
    if (input.value.trim() && !answer.firstElementChild) whenReady(runSearch)
  })
  // Start the download as soon as someone reaches for the checker, or it scrolls near the screen
  root.addEventListener('pointerdown', () => void ready(), { passive: true, once: true })
  root.addEventListener('focusin', () => void ready(), { once: true })
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect()
        void ready()
      }
    }, { rootMargin: '200px' })
    io.observe(root)
  }
  input.addEventListener('keydown', (e) => {
    const n = shown.length
    if (e.key === 'ArrowDown' && n) {
      e.preventDefault()
      if (results.hidden) renderList(shown)
      setActive((active + 1) % n)
    } else if (e.key === 'ArrowUp' && n) {
      e.preventDefault()
      setActive(active <= 0 ? n - 1 : active - 1)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const pick = shown[active >= 0 ? active : 0]
      if (pick && !results.hidden) choose(pick)
    } else if (e.key === 'Escape' && !results.hidden) {
      // Close only the list; a second Escape reaches the page (or closes the pop-up around the checker).
      e.preventDefault()
      e.stopPropagation()
      root.dataset.escAt = String(Date.now())
      closeList()
    }
  })
  input.addEventListener('blur', () => {
    if (!brand) setTimeout(() => mode === 'input' && closeList(), 120)
  })
  // Brand list: real focus moves through the options (Arrow keys, Home/End, Enter/Space picks, Esc back to the chip)
  list.addEventListener('keydown', (e) => {
    if (mode !== 'list') return
    const n = shown.length
    if (e.key === 'ArrowDown') setActive((active + 1) % n)
    else if (e.key === 'ArrowUp') setActive(active <= 0 ? n - 1 : active - 1)
    else if (e.key === 'Home') setActive(0)
    else if (e.key === 'End') setActive(n - 1)
    else if ((e.key === 'Enter' || e.key === ' ') && shown[active]) choose(shown[active], { focus: true })
    else if (e.key === 'Escape') {
      e.stopPropagation()
      root.dataset.escAt = String(Date.now())
      const chip = chips.find((c) => c.dataset.esimBrand === brand)
      pressChip(null)
      closeList()
      chip?.focus()
    } else return
    e.preventDefault()
  })
  list.addEventListener('focusin', (e) => {
    const i = [...list.children].indexOf(e.target as HTMLElement)
    if (mode === 'list' && i >= 0 && i !== active) {
      active = i
      ;[...list.children].forEach((o, k) => o.setAttribute('aria-selected', String(k === i)))
    }
  })
  clear.addEventListener('click', reset)
  more.addEventListener('click', () => {
    expanded = true
    const from = shown.length
    if (!brand) return
    mode = 'list'
    showBrand(brand)
    // Move focus to the first new model before the button goes away
    setActive(Math.min(from, shown.length - 1))
    more.hidden = true
  })
  for (const c of chips) {
    c.addEventListener('click', () => whenReady(() => {
      const b = c.dataset.esimBrand!
      const off = brand === b
      input.value = ''
      clear.hidden = true
      answer.replaceChildren()
      pressChip(off ? null : b)
      if (off) closeList()
      else {
        mode = 'list'
        showBrand(b)
        say(countText(devices.filter((d) => d.brand === b).length))
        setActive(0)
      }
    }))
  }

  // Shared link: ?phone=<model>
  const fromUrl = data.sheet ? null : new URL(location.href).searchParams.get('phone')
  if (fromUrl)
    whenReady(() => {
      const linked = devices.find((d) => d.model.toLowerCase() === fromUrl.toLowerCase())
      if (linked) choose(linked, { scroll: false, url: false })
      else void hint()
    })
  else void hint()

  /** What the browser says about the device. Never a verdict by itself: the person confirms. */
  async function hint() {
    const ua = navigator.userAgent
    const isIpad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
    if (/iPhone/.test(ua) || isIpad) {
      detectText.textContent = isIpad ? t.detect.ipad : t.detect.iphone
      detect.hidden = false
      // Offer the Apple list instead of pressing the Apple chip with no list showing
      detectGo.textContent = t.detect.iphoneList
      detectGo.hidden = false
      detectGo.addEventListener('click', () => {
        input.focus()
        detect.hidden = true
        chips.find((c) => c.dataset.esimBrand === 'Apple')?.click()
      })
      return
    }
    if (!/Android/.test(ua)) return
    let model = ''
    const uaData = (navigator as Navigator & { userAgentData?: { getHighEntropyValues?: (h: string[]) => Promise<{ model?: string }> } }).userAgentData
    try {
      model = (await uaData?.getHighEntropyValues?.(['model']))?.model ?? ''
    } catch {
      model = ''
    }
    if (!model) model = ua.match(/Android [^;)]+; ([^;)]+?)(?: Build\/|\))/)?.[1]?.trim() ?? ''
    if (!model || model === 'K' || /^wv$/i.test(model)) return
    // Android with a model name: matching needs the list, so wait until the checker is used or in view
    await new Promise<void>((done) => whenReady(done))
    const hit = search(index!, model, 1)[0]
    const name = document.createElement('bdi')
    name.textContent = hit ? `${hit.model} (${model})` : model
    detectText.replaceChildren(`${t.detect.android} `, name)
    detect.hidden = false
    detectGo.hidden = false
    detectGo.addEventListener('click', () => {
      // Move focus on before the hint (and this button) goes away
      if (hit) choose(hit, { focus: true })
      else {
        input.value = model
        input.focus()
        runSearch()
      }
      detect.hidden = true
    })
  }
}
