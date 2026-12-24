/**
 * Hotel cards by city (/services/hotels and the homepage): "Hotels in Istanbul" with the lowest price a visitor finds
 * when the card opens (sample hotels, the results page's own default week, taxes and fees included). The page is built
 * once and prices move with the dates, so src/scripts/city-prices.ts writes today's price over the built one.
 */
import { places, say } from '../data/places'
import { hotelCityCentres } from '../data/search-sample'
import { homeLayout } from '../i18n/pages/home-layout'
import { searchCopy } from '../i18n/pages/search'
import { cityFromPrice } from './city-price'
import { formatNumber, localePath, pick, type Locale } from './i18n'

export type CityHotelCard = { code: string; title: string; price: string; href: string }

/** The first `count` cities that have hotel results, in the order of src/data/places.ts. */
export function cityHotelCards(locale: Locale, count = 8): CityHotelCard[] {
  const s = pick(searchCopy, locale, 'search')
  const from = pick(homeLayout, locale, 'home-layout').esim.from
  return places
    .filter((p) => p.kind === 'city' && p.code in hotelCityCentres)
    .slice(0, count)
    .map((p) => ({
      code: p.code,
      title: `${s.hotels.in} ${say(p.name, locale)}`,
      price: `${from} ${formatNumber(cityFromPrice(p.code), locale)} ${s.currency} ${s.v2.dates.perNight}`,
      href: localePath(locale, `/search/hotels?dest=${p.code}`),
    }))
}
