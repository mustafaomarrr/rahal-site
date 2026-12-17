/**
 * Travel guide browser (Dec 17 2026): search, region chips, visa type, sort, and a cards / list view switch.
 * Both views hold the same items ([data-item] with data-name, data-region, data-visa, data-km, data-sort,
 * data-az), so the filters apply to both. Without JS every guide shows as cards and the tools stay hidden.
 * The globe's region chips send a "guide:region" event so the list below follows the region picked there.
 */
const root = document.querySelector<HTMLElement>('[data-browse]')

if (root) {
  const q = root.querySelector<HTMLInputElement>('[data-browse-q]')
  const clear = root.querySelector<HTMLButtonElement>('[data-browse-clear]')
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-browse-region]')]
  const visa = root.querySelector<HTMLSelectElement>('[data-browse-visa]')
  const sort = root.querySelector<HTMLSelectElement>('[data-browse-sort]')
  const views = [...root.querySelectorAll<HTMLButtonElement>('[data-browse-view]')]
  const lists = [...root.querySelectorAll<HTMLElement>('[data-view]')]
  const count = root.querySelector<HTMLElement>('[data-browse-count]')
  const empty = root.querySelector<HTMLElement>('[data-browse-empty]')
  const collator = new Intl.Collator(document.documentElement.lang || undefined)
  const norm = (s: string) => s.toLocaleLowerCase().replace(/[ًٌٍَُِّْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim()

  let region = 'all'

  function apply(animate = true) {
    const term = norm(q?.value ?? '')
    const v = visa?.value ?? 'all'
    let shown = 0
    for (const list of lists) {
      const items = [...list.querySelectorAll<HTMLElement>('[data-item]')]
      const by = sort?.value ?? 'featured'
      items.sort((a, b) =>
        by === 'near' ? Number(a.dataset.km) - Number(b.dataset.km) : by === 'az' ? collator.compare(a.dataset.az ?? '', b.dataset.az ?? '') : Number(a.dataset.sort) - Number(b.dataset.sort),
      )
      list.append(...items)
      let n = 0
      for (const it of items) {
        const ok = (region === 'all' || it.dataset.region === region) && (v === 'all' || it.dataset.visa === v) && (!term || norm(it.dataset.name ?? '').includes(term))
        it.hidden = !ok
        if (ok) {
          n++
          if (animate) {
            it.classList.remove('is-shown')
            void it.offsetWidth
            it.classList.add('is-shown')
            it.style.setProperty('--i', String(Math.min(n, 12)))
          }
        }
      }
      if (!list.hidden) shown = n
    }
    if (count) count.textContent = new Intl.NumberFormat(document.documentElement.lang === 'ar' ? 'ar-IQ-u-nu-latn' : undefined).format(shown)
    if (empty) empty.hidden = shown > 0
    if (clear) clear.hidden = !q?.value
  }

  function setRegion(r: string, animate = true) {
    region = chips.some((c) => c.dataset.browseRegion === r) ? r : 'all'
    for (const c of chips) c.setAttribute('aria-pressed', String(c.dataset.browseRegion === region))
    apply(animate)
  }

  function setView(name: string) {
    for (const b of views) b.setAttribute('aria-pressed', String(b.dataset.browseView === name))
    for (const l of lists) l.hidden = l.dataset.view !== name
    try {
      localStorage.setItem('rahal-guide-view', name)
    } catch {
      /* ignore */
    }
    apply(true)
  }

  for (const c of chips) c.addEventListener('click', () => setRegion(c.dataset.browseRegion ?? 'all'))
  for (const b of views) b.addEventListener('click', () => setView(b.dataset.browseView ?? 'cards'))
  q?.addEventListener('input', () => apply(false))
  visa?.addEventListener('change', () => apply())
  sort?.addEventListener('change', () => apply())
  clear?.addEventListener('click', () => {
    if (q) q.value = ''
    apply()
    q?.focus()
  })
  document.addEventListener('guide:region', (e) => setRegion((e as CustomEvent<string>).detail, false))

  let saved = 'cards'
  try {
    saved = localStorage.getItem('rahal-guide-view') === 'list' ? 'list' : 'cards'
  } catch {
    /* ignore */
  }
  for (const b of views) b.setAttribute('aria-pressed', String(b.dataset.browseView === saved))
  for (const l of lists) l.hidden = l.dataset.view !== saved
  apply(false)
}

export {}
