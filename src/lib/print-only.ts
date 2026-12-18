/**
 * Print just one part of a page (a receipt): right before printing, a copy of it goes into #rahal-print and
 * everything else is hidden (styles in components/astro/PrintOnly.astro). Ctrl+P works the same way.
 * `pick` returns the element to print, or null to print the page as usual.
 */
export function printOnly(pick: () => HTMLElement | null) {
  let box: HTMLElement | null = null
  window.addEventListener('beforeprint', () => {
    const el = pick()
    if (!el || box) return
    const copy = el.cloneNode(true) as HTMLElement
    copy.hidden = false
    copy.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'))
    copy.querySelectorAll('button, [data-no-print]').forEach((n) => n.remove())
    copy.removeAttribute('aria-labelledby')
    box = Object.assign(document.createElement('div'), { id: 'rahal-print' })
    box.dir = document.documentElement.dir
    box.append(copy)
    document.body.append(box)
    document.documentElement.classList.add('is-printing')
  })
  window.addEventListener('afterprint', () => {
    box?.remove()
    box = null
    document.documentElement.classList.remove('is-printing')
  })
}
