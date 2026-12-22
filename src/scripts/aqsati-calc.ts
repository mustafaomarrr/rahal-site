/**
 * /aqsati calculator: type an amount, pick 3, 5 or 10 months, and the schedule redraws with the same maths as the
 * checkout (src/lib/aqsati.ts). Reads Arabic-Indic and Persian digits too, and ignores spaces and separators.
 * Nothing is saved or sent.
 */
import { instalments } from '../lib/aqsati'

type Cfg = { locale: string; currency: string; payment: string; max: number }

const toLatin = (s: string) => s.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))

for (const form of document.querySelectorAll<HTMLFormElement>('[data-aqsati-calc]')) {
  const cfg = JSON.parse(form.dataset.cfg || '{}') as Cfg
  const section = form.closest('section')!
  const nf = new Intl.NumberFormat(cfg.locale)
  const money = (n: number) => `${nf.format(n)} ${cfg.currency}`
  const input = form.querySelector<HTMLInputElement>('input[name="amount"]')!
  const err = form.querySelector<HTMLElement>('[data-err]')!
  const first = section.querySelector<HTMLElement>('[data-aq-first]')!
  const list = section.querySelector<HTMLOListElement>('[data-aq-list]')!
  const total = section.querySelector<HTMLElement>('[data-aq-total]')!
  const msgs = { invalid: err.dataset.invalid || '', tooBig: err.dataset.tooBig || '' }
  let lastOk = ''

  const showError = (msg: string) => {
    err.textContent = msg
    err.hidden = !msg
    input.setAttribute('aria-invalid', msg ? 'true' : 'false')
  }

  const render = () => {
    const raw = toLatin(input.value).replace(/[\s,.،٬'’]/g, '')
    const months = Number(form.querySelector<HTMLInputElement>('input[name="months"]:checked')?.value || 3)
    if (!raw) return showError('')
    if (!/^\d+$/.test(raw) || Number(raw) <= 0) return showError(msgs.invalid)
    const amount = Number(raw)
    if (amount > cfg.max) return showError(msgs.tooBig)
    showError('')
    const key = `${amount}:${months}`
    if (key === lastOk) return
    lastOk = key
    const plan = instalments(amount, months)
    first.textContent = money(plan[0])
    total.textContent = money(amount)
    list.replaceChildren(
      ...plan.map((amt, i) => {
        const li = document.createElement('li')
        const label = document.createElement('span')
        label.textContent = cfg.payment.replace('{n}', nf.format(i + 1))
        const value = document.createElement('b')
        value.className = 'tabular-nums'
        value.textContent = money(amt)
        li.append(label, value)
        return li
      }),
    )
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    render()
  })
  input.addEventListener('input', render)
  form.querySelectorAll('input[name="months"]').forEach((r) => r.addEventListener('change', render))
}
