/** Installment chips: one purchase splits into N chips on a timeline when you pick 3 / 5 / 10 months. No amounts are invented. */
for (const root of document.querySelectorAll<HTMLElement>('[data-installments]')) {
  const chips = root.querySelector<HTMLElement>('[data-chips]')
  const tpl = root.querySelector<HTMLTemplateElement>('template[data-chip]')
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-months]')]
  if (!chips || !tpl) continue
  const render = (n: number) => {
    chips.innerHTML = ''
    for (let i = 0; i < n; i++) {
      const node = tpl.content.firstElementChild!.cloneNode(true) as HTMLElement
      node.style.setProperty('--i', String(i))
      const num = node.querySelector('[data-n]')
      if (num) num.textContent = String(i + 1)
      chips.appendChild(node)
    }
    chips.dataset.chips = String(n)
    root.querySelectorAll<HTMLElement>('[data-months-label]').forEach((el) => (el.textContent = el.dataset[`m${n}`] ?? el.textContent))
  }
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
      render(Number(b.dataset.months))
    }),
  )
}

export {}
