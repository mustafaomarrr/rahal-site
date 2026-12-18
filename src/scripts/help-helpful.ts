/**
 * "Was this helpful?" on help answers (/help/[slug]). The answer is kept in this browser only (localStorage,
 * one key per article) so the buttons show the reader's choice when they come back. Nothing is sent or tracked.
 */
const KEY = 'rahal:help:helpful:'

document.querySelectorAll<HTMLElement>('[data-helpful]').forEach((box) => {
  const slug = box.dataset.helpful || ''
  const buttons = [...box.querySelectorAll<HTMLButtonElement>('[data-vote]')]
  const msg = box.querySelector<HTMLElement>('[data-helpful-msg]')
  const show = (vote: string | null, announce: boolean) => {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.vote === vote))
    if (!msg) return
    msg.replaceChildren()
    const tpl = vote ? box.querySelector<HTMLTemplateElement>(`template[data-msg="${vote}"]`) : null
    if (tpl && (announce || vote === 'no')) msg.append(tpl.content.cloneNode(true))
  }
  let saved: string | null = null
  try { saved = localStorage.getItem(KEY + slug) } catch { /* storage off */ }
  if (saved === 'yes' || saved === 'no') show(saved, false)
  for (const b of buttons) {
    b.addEventListener('click', () => {
      const vote = b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.vote || null
      try {
        if (vote) localStorage.setItem(KEY + slug, vote)
        else localStorage.removeItem(KEY + slug)
      } catch { /* storage off */ }
      show(vote, true)
    })
  }
})
