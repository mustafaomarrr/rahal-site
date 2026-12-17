/** eSIM plan page: names the country from the results query and carries the query to checkout and other plans. */
import { carryQuery, setText, tripBase } from './detail-common'

export function initEsimPlan() {
  const root = document.querySelector<HTMLElement>('[data-esim-plan]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.esimPlan!) as { names: Record<string, string>; plan: number; price: number }
  const q = new URLSearchParams(location.search)
  const code = q.get('country') ?? 'TR'
  const name = cfg.names[code]
  if (name) setText(root, '[data-country]', name)
  carryQuery(root)
  tripBase(cfg.price)
}
