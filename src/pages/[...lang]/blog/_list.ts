/**
 * Topic filter on the blog's list pages (_List.astro). "All" shows the lead stories and the rows under them; a topic
 * hides the leads and shows every matching post as a row. The choice is kept in the address (?topic=esim), so a
 * filtered list can be shared and survives the back button. The rows come ten to a page. The leading underscore keeps this file out of routing.
 */
import { formatPageNumber } from '../../../lib/i18n'
import { createPager } from '../../../scripts/pager'

const root = document.querySelector<HTMLElement>('[data-blog]')
const select = root?.querySelector<HTMLSelectElement>('[data-blog-topic]')
if (root) {
  const leads = root.querySelector<HTMLElement>('[data-blog-leads]')
  const restTitle = root.querySelector<HTMLElement>('[data-blog-rest-title]')
  const rows = [...root.querySelectorAll<HTMLElement>('[data-blog-rows] > li')]
  const nav = root.querySelector<HTMLElement>('[data-pager]')
  const pager = nav && createPager(nav, { size: 10, top: rows[0]?.parentElement })
  const status = root.querySelector<HTMLElement>('[data-blog-status]')

  const say = (n: number) => {
    if (!status) return
    const rule = document.documentElement.lang === 'ar' ? new Intl.PluralRules('ar').select(n) : n === 1 ? 'one' : 'other'
    const form = status.dataset[rule] ?? status.dataset.other ?? ''
    status.textContent = form.replace('{n}', formatPageNumber(n))
  }
  const apply = (topic: string, byHand: boolean) => {
    if (leads) leads.hidden = topic !== ''
    if (restTitle) restTitle.hidden = topic !== ''
    let n = 0
    for (const li of rows) {
      const lead = 'lead' in li.dataset
      const on = topic === '' ? !lead : (li.dataset.topics ?? '').split(' ').includes(topic)
      li.hidden = !on
      li.classList.toggle('is-new', on && byHand)
      if (on || (lead && topic === '')) n++
    }
    pager?.show(rows.filter((li) => !li.hidden))
    if (byHand) say(n)
  }

  select?.addEventListener('change', () => {
    const url = new URL(location.href)
    if (select.value) url.searchParams.set('topic', select.value)
    else url.searchParams.delete('topic')
    history.replaceState(history.state, '', url)
    apply(select.value, true)
  })

  const wanted = new URLSearchParams(location.search).get('topic') ?? ''
  if (select && wanted && [...select.options].some((o) => o.value === wanted)) {
    select.value = wanted
    apply(wanted, false)
  } else apply('', false)
}

export {}
