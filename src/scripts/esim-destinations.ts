/**
 * eSIM destinations page: search across every country and bundle (Arabic, English, Kurdish, aliases),
 * 24 to a page, and ?tab= / ?q= deep links.
 */
import { fold, score } from '../lib/search'
import { createPager } from './pager'

const form = document.querySelector<HTMLFormElement>('[data-dst-form]')
const input = document.querySelector<HTMLInputElement>('[data-dst-q]')
const clear = document.querySelector<HTMLButtonElement>('[data-dst-clear]')
const results = document.querySelector<HTMLElement>('[data-dst-results]')
const browse = document.querySelector<HTMLElement>('[data-dst-browse]')
const countEl = document.querySelector<HTMLElement>('[data-dst-count]')
const empty = document.querySelector<HTMLElement>('[data-dst-empty]')
const rows = [...document.querySelectorAll<HTMLLIElement>('[data-dst-list] > li')]
const all = document.querySelector<HTMLElement>('[data-dst-all]')
const pagerOf = (name: string) => document.querySelector<HTMLElement>(`[data-pager="${name}"]`)!

if (form && input && results && browse && countEl && empty) {
  const lang = document.documentElement.lang || 'ar'
  const nf = new Intl.NumberFormat(`${lang === 'ckb' ? 'ckb' : lang}-u-nu-latn`)
  // Count wording comes from the page ("{n} results").
  const template = (n: number) => (countEl.dataset.tpl ?? '{n}').replace('{n}', nf.format(n))
  const found = createPager(pagerOf('found'), { size: 24, top: results })
  const hay = rows.map((li) => (li.dataset.hay ?? '').split('|'))
  const isRegion = rows.map((li) => li.hasAttribute('data-region'))
  // Screen readers hear a short count once typing pauses, and "not found" once, not on every key
  const status = document.querySelector<HTMLElement>('[data-dst-status]')
  let said = ''
  let sayTimer = 0
  const say = (text: string) => {
    clearTimeout(sayTimer)
    sayTimer = window.setTimeout(() => {
      if (!status || text === said) return
      said = text
      status.textContent = text
    }, 450)
  }

  const run = (raw: string, keepUrl = false) => {
    const q = fold(raw)
    clear!.hidden = !raw
    if (!keepUrl) {
      const url = new URL(location.href)
      if (raw) url.searchParams.set('q', raw)
      else url.searchParams.delete('q')
      history.replaceState(null, '', url)
    }
    if (!q) {
      results.hidden = true
      browse.hidden = false
      said = ''
      clearTimeout(sayTimer)
      return
    }
    // Rank: better match first; a country before a bundle with the same score; then page order (A–Z).
    const ranked = rows
      .map((li, i) => ({ li, i, s: score(raw, hay[i]) * 2 + (isRegion[i] ? 0 : 1) }))
      .filter((x) => x.s > 1)
      .sort((a, b) => b.s - a.s || a.i - b.i)
    for (const li of rows) li.hidden = true
    ranked.forEach((x, k) => {
      x.li.hidden = false
      x.li.style.order = String(k)
    })
    found.show(ranked.map((x) => x.li))
    results.hidden = false
    browse.hidden = true
    empty.hidden = ranked.length > 0
    countEl.textContent = ranked.length ? template(ranked.length) : ''
    say(ranked.length ? template(ranked.length) : (status?.dataset.none ?? ''))
  }

  input.addEventListener('input', () => run(input.value))
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && input.value) {
      e.preventDefault()
      input.value = ''
      run('')
    }
  })
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const first = rows.find((li) => !li.hidden)?.querySelector('a')
    if (first && input.value.trim()) first.focus()
  })
  clear?.addEventListener('click', () => {
    input.value = ''
    run('')
    input.focus()
  })

  const params = new URLSearchParams(location.search)
  const q0 = params.get('q')
  if (q0) {
    input.value = q0
    run(q0, true)
  }
  const tab = params.get('tab')
  if (tab) document.querySelector<HTMLButtonElement>(`[data-dst-tab="${CSS.escape(tab)}"]`)?.click()
}

if (all) createPager(pagerOf('countries'), { size: 24, top: all }).show([...all.children] as HTMLElement[])

export {}
