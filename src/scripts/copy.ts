/** Copy-code buttons: <button data-copy="CODE" data-copied-label="…"><span data-label>…</span></button> */
document.addEventListener('click', (e) => {
  const btn = (e.target as Element | null)?.closest?.('[data-copy]') as HTMLButtonElement | null
  if (!btn) return
  const code = btn.dataset.copy || ''
  navigator.clipboard?.writeText(code).catch(() => {})
  const label = btn.querySelector<HTMLElement>('[data-label]')
  const before = label?.textContent ?? ''
  if (label) label.textContent = btn.dataset.copiedLabel || '✓'
  btn.classList.add('is-copied')
  navigator.vibrate?.(12)
  window.setTimeout(() => {
    btn.classList.remove('is-copied')
    if (label) label.textContent = before
  }, 2200)
})

export {}
