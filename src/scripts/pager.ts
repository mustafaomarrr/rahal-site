/**
 * Page numbers under a long list (components/astro/Pager.astro).
 *   const pager = createPager(nav, { size: 12, top: list })
 *   pager.show(cards)        a list already on the page: shows one page of these elements and hides the others
 *   pager.count(total)       a list drawn by a script: draw items pager.from to pager.to, again in onPage
 *   pager.reveal(card)       opens the page a card is on
 * A new list starts on page 1; pass keep = true when the same list was only refreshed. Turning a page brings the top of
 * the list back into view when it has scrolled away, and keeps the focus on the page numbers.
 */
import { formatPageNumber } from '../lib/i18n'
import { iconSvg } from '../lib/icon-client'

interface Options { size: number; top?: HTMLElement | null; onPage?: (page: number) => void }

/** The numbers to print, 0 = a gap: first, last, and the ones around the open page. Always the same count, so buttons don't move. */
export const pageNumbers = (page: number, pages: number, slots = 7): number[] => {
  if (pages <= slots) return Array.from({ length: pages }, (_, i) => i + 1)
  const mid = slots - 4 // numbers between the two ends when both sides have a gap
  if (page <= mid + 1) return [...Array.from({ length: slots - 2 }, (_, i) => i + 1), 0, pages]
  if (page >= pages - mid) return [1, 0, ...Array.from({ length: slots - 2 }, (_, i) => pages - slots + 3 + i)]
  return [1, 0, ...Array.from({ length: mid }, (_, i) => page - Math.floor(mid / 2) + i), 0, pages]
}

export function createPager(nav: HTMLElement, { size, top, onPage }: Options) {
  const ul = nav.querySelector<HTMLElement>('[data-pager-list]')!
  const status = nav.querySelector<HTMLElement>('[data-pager-say]')!
  const narrow = window.matchMedia('(max-width: 29.99rem)')
  let page = 1
  let total = 0
  let items: HTMLElement[] | null = null
  const pages = () => Math.max(1, Math.ceil(total / size))
  const words = (s = '', n = page) => s.replace('{n}', formatPageNumber(n)).replace('{total}', formatPageNumber(pages()))

  const button = (to: number, label: string, html: string, cls = '') => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = cls
    b.innerHTML = html
    b.setAttribute('aria-label', label)
    b.disabled = to < 1 || to > pages()
    b.addEventListener('click', () => turn(to, b.classList.contains('step') ? b.dataset.step! : ''))
    return b
  }
  const draw = () => {
    page = Math.min(Math.max(1, page), pages())
    const last = pages()
    nav.hidden = last < 2
    items?.forEach((el, i) => el.classList.toggle('is-off-page', i < (page - 1) * size || i >= page * size))
    if (nav.hidden) return ul.replaceChildren()
    const prev = button(page - 1, nav.dataset.prev!, iconSvg('chevronBack', 'size-5'), 'step')
    const next = button(page + 1, nav.dataset.next!, iconSvg('chevron', 'size-5'), 'step')
    prev.dataset.step = 'prev'
    next.dataset.step = 'next'
    const numbers = pageNumbers(page, last, narrow.matches ? 5 : 7).map((n) => {
      if (!n) {
        const gap = document.createElement('span')
        gap.className = 'gap'
        gap.textContent = '…'
        gap.setAttribute('aria-hidden', 'true')
        return gap
      }
      const b = button(n, words(nav.dataset.page, n), formatPageNumber(n))
      if (n === page) b.setAttribute('aria-current', 'page')
      return b
    })
    ul.replaceChildren(...[prev, ...numbers, next].map((el) => {
      const li = document.createElement('li')
      li.append(el)
      return li
    }))
  }
  const turn = (to: number, step = '') => {
    page = to
    draw()
    onPage?.(page)
    const at = (step && ul.querySelector<HTMLButtonElement>(`[data-step="${step}"]:not(:disabled)`)) || ul.querySelector<HTMLButtonElement>('[aria-current]')
    at?.focus({ preventScroll: true })
    status.textContent = words(nav.dataset.at)
    const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) * 16 || 72
    const y = top?.getBoundingClientRect().top
    if (y !== undefined && y < head) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: window.scrollY + y - head - 24, behavior: calm ? 'auto' : 'smooth' })
    }
  }
  narrow.addEventListener('change', draw)

  return {
    get page() { return page },
    get from() { return (page - 1) * size },
    get to() { return Math.min(page * size, total) },
    show(list: HTMLElement[], keep = false) {
      items?.forEach((el) => el.classList.remove('is-off-page'))
      items = list
      total = list.length
      if (!keep) page = 1
      draw()
    },
    count(n: number, keep = false) {
      total = n
      if (!keep) page = 1
      draw()
    },
    reveal(el: HTMLElement) {
      const i = items?.indexOf(el) ?? -1
      if (i < 0) return
      page = Math.floor(i / size) + 1
      draw()
    },
  }
}
