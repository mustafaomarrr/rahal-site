/** Visa page: the picked type and the number of travellers set the total and the checkout link (VisaBook.astro). */
const box = document.querySelector<HTMLElement>('[data-visa-book]')
if (box) {
  const nf = new Intl.NumberFormat(box.dataset.intl)
  const max = Number(box.dataset.max)
  const [a, c, i] = (new URLSearchParams(location.search).get('people') ?? '1-0-0').split('-').map((n) => Math.max(0, Math.floor(Number(n)) || 0))
  let children = Math.min(max - 1, c ?? 0)
  let infants = Math.min(max - 1 - children, i ?? 0)
  let adults = Math.min(max - children - infants, Math.max(1, a))
  const set = (sel: string, text: string) => document.querySelectorAll(sel).forEach((el) => (el.textContent = text))
  const less = box.querySelector<HTMLButtonElement>('[data-less]')!
  const more = box.querySelector<HTMLButtonElement>('[data-more]')!
  const render = () => {
    const type = box.querySelector<HTMLInputElement>('input:checked')!
    const n = adults + children + infants
    box.querySelector('[data-n]')!.textContent = nf.format(n)
    less.disabled = n <= 1
    more.disabled = n >= max
    set('[data-visa-type]', type.dataset.label!)
    set('[data-visa-people]', `${nf.format(n)} ${n === 1 ? box.dataset.one : box.dataset.many}`)
    set('[data-visa-total]', `${nf.format(Number(type.dataset.price) * n)} ${box.dataset.currency}`)
    document.querySelectorAll<HTMLAnchorElement>('[data-visa-go]').forEach((el) => {
      const u = new URL(el.href)
      u.searchParams.set('type', type.value)
      u.searchParams.set('people', `${adults}-${children}-${infants}`)
      el.href = u.pathname + u.search
    })
  }
  box.addEventListener('change', render)
  less.addEventListener('click', () => {
    // One adult always stays: after the other adults, minus takes off the infants, then the children.
    if (adults > 1) adults--
    else if (infants > 0) infants--
    else if (children > 0) children--
    render()
  })
  more.addEventListener('click', () => { adults++; render() })
  // Back from checkout: the page opens on what was picked.
  const back = new URLSearchParams(location.search).get('type')
  const was = back && box.querySelector<HTMLInputElement>(`input[value="${CSS.escape(back)}"]`)
  if (was) was.checked = true
  render()
}
export {}
