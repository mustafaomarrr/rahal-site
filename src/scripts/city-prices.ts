/** "Hotels in …" cards: today's lowest price, so a card and the results page it opens always agree (src/lib/city-price.ts). */
import { cityFromPrice } from '../lib/city-price'
import { formatPageNumber } from '../lib/i18n'

for (const el of document.querySelectorAll<HTMLElement>('[data-city-price]')) {
  el.textContent = (el.textContent ?? '').replace(/\d[\d,.]*/, formatPageNumber(cityFromPrice(el.dataset.cityPrice!)))
}
