/**
 * Hotel cards by city (/services/hotels and the homepage): "Hotels in Istanbul" with the lowest price a visitor finds
 * when the card opens (sample hotels, the results page's own default week, taxes and fees included). The page is built
 * once and prices move with the dates, so src/scripts/city-prices.ts writes today's price over the built one.
 */
import { places, say } from '../data/places'
import { hotelCities } from '../data/hotels'
import { homeLayout } from '../i18n/pages/home-layout'
import { searchCopy } from '../i18n/pages/search'
import { cityFromPrice } from './city-price'
import { cheapestIn } from './hotels'
import { formatNumber, localePath, pick, type Locale } from './i18n'

/** `key`: what src/scripts/city-prices.ts needs to redraw the price (see cityFromPrice). */
export type CityHotelCard = { key: string; title: string; price: string; href: string }

/** The first `count` cities that have hotel results, in the order of src/data/places.ts. */
export function cityHotelCards(locale: Locale, count = 8): CityHotelCard[] {
  const s = pick(searchCopy, locale, 'search')
  const from = pick(homeLayout, locale, 'home-layout').esim.from
  return places
    .filter((p) => p.kind === 'city' && p.code in hotelCities)
    .slice(0, count)
    .map((p) => ({ ...p, low: cheapestIn(p.code) }))
    .map((p) => ({ ...p, key: `${p.code}:${p.low.price}:${p.low.tax}` }))
    .map((p) => ({
      key: p.key,
      title: `${s.hotels.in} ${say(p.name, locale)}`,
      price: `${from} ${formatNumber(cityFromPrice(p.key), locale)} ${s.currency} ${s.v2.dates.perNight}`,
      href: localePath(locale, `/search/hotels?dest=${p.code}`),
    }))
}
