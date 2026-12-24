/**
 * Help centre search (src/components/astro/HelpSearch.astro). Matches every typed word against each article's
 * question, topic and answer, with the same spelling folds as the site search (src/lib/search.ts), so "اسطنبول",
 * "الأقساط" and "Installments" find what you mean. Runs only in the browser; nothing is sent anywhere.
 */
import { formatPageNumber } from '../lib/i18n'
import { fold } from '../lib/search'

type Item = { h: string; q: string; t: string; x: string }
const MAX = 8

const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch] as string)

// Word variants: Arabic "ال" prefix and simple English plurals, so "الأقساط" finds "أقساط", "refunds" finds "refund".
const variants = (w: string) => {
  const out = [w]
  if (w.length > 4 && w.startsWith('ال')) out.push(w.slice(2))
  if (w.length > 4 && /[a-z]s$/.test(w)) out.push(w.slice(0, -1))
  return out
}

function rank(items: (Item & { fq: string; ft: string; fx: string })[], query: string) {
  // Copy is in British spelling; people type both.
  const words = fold(query).replace(/\binstallm/g, 'instalm').replace(/\btravele/g, 'travelle').split(' ').filter((w) => w.length > 1 || /\d/.test(w))
  if (!words.length) return []
  const scored: { it: Item; s: number }[] = []
  for (const it of items) {
    let s = 0
    let all = true
    for (const w of words) {
      const vs = variants(w)
      const inQ = vs.some((v) => it.fq.includes(v))
      const startQ = vs.some((v) => ` ${it.fq}`.includes(` ${v}`))
      const inT = vs.some((v) => it.ft.includes(v))
      const inX = vs.some((v) => it.fx.includes(v))
      if (!inQ && !inT && !inX) { all = false; break }
      s += startQ ? 4 : inQ ? 3 : inT ? 2 : 1
    }
    if (all) scored.push({ it, s })
  }
  return scored.sort((a, b) => b.s - a.s).slice(0, MAX).map((r) => r.it)
}

function init(root: HTMLElement) {
  const input = root.querySelector<HTMLInputElement>('[data-help-input]')
  const clear = root.querySelector<HTMLButtonElement>('[data-help-clear]')
  const panel = root.querySelector<HTMLElement>('[data-help-panel]')
  const list = root.querySelector<HTMLUListElement>('[data-help-results]')
  const empty = root.querySelector<HTMLElement>('[data-help-empty]')
  const status = root.querySelector<HTMLElement>('[data-help-status]')
  const data = root.querySelector('script[data-help-index]')
  if (!input || !panel || !list || !empty || !status || !data) return
  let items: (Item & { fq: string; ft: string; fx: string })[] = []
  try {
    items = (JSON.parse(data.textContent || '[]') as Item[]).map((it) => ({ ...it, fq: fold(it.q), ft: fold(it.t), fx: fold(it.x) }))
  } catch {
    return
  }
  let timer = 0
  let said = 0
  // The count is read out once typing pauses, so a screen reader doesn't announce every keystroke.
  const say = (text: string) => {
    clearTimeout(said)
    if (!text) { status.textContent = ''; return }
    said = window.setTimeout(() => { status.textContent = text }, 600)
  }
  const render = () => {
    const q = input.value.trim()
    clear?.classList.toggle('hidden', !q)
    clear?.classList.toggle('grid', Boolean(q))
    if (!q) {
      panel.classList.add('hidden')
      list.innerHTML = ''
      say('')
      return
    }
    const hits = rank(items, q)
    panel.classList.remove('hidden')
    empty.classList.toggle('hidden', hits.length > 0)
    list.innerHTML = hits
      .map(
        (it) => `<li><a href="${esc(it.h)}" class="block min-h-12 px-5 py-4"><span class="block font-bold"><bdi>${esc(it.q)}</bdi></span><span class="mt-1 block text-micro font-bold text-soft"><bdi>${esc(it.t)}</bdi></span><span class="mt-1 line-clamp-2 block text-small text-soft"><bdi>${esc(it.x)}</bdi></span></a></li>`,
      )
      .join('')
    say(hits.length ? `${root.dataset.count}: ${formatPageNumber(hits.length)}` : root.dataset.none || '')
  }
  input.addEventListener('input', () => {
    clearTimeout(timer)
    timer = window.setTimeout(render, 120)
  })
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && input.value) {
      input.value = ''
      render()
    } else if (e.key === 'ArrowDown') {
      const first = list.querySelector<HTMLAnchorElement>('a')
      if (first) { e.preventDefault(); first.focus() }
    } else if (e.key === 'Enter') {
      const first = list.querySelector<HTMLAnchorElement>('a')
      if (first) { e.preventDefault(); first.click() }
    }
  })
  list.addEventListener('keydown', (e) => {
    const links = [...list.querySelectorAll<HTMLAnchorElement>('a')]
    const i = links.indexOf(document.activeElement as HTMLAnchorElement)
    if (i < 0) return
    if (e.key === 'ArrowDown') { e.preventDefault(); links[Math.min(i + 1, links.length - 1)]?.focus() }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (i === 0 ? input : links[i - 1])?.focus() }
    else if (e.key === 'Escape') { input.focus() }
  })
  clear?.addEventListener('click', () => {
    input.value = ''
    render()
    input.focus()
  })
  // ?q= in the address fills the field (shareable searches, and the browser's back button keeps it).
  const pre = new URLSearchParams(location.search).get('q')
  if (pre) { input.value = pre; render() }
  else if (input.value) render()
}

document.querySelectorAll<HTMLElement>('[data-help-search]').forEach(init)
