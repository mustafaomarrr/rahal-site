/**
 * Hotel cards by city (/services/hotels and the homepage): "Hotels in Istanbul", from the cheapest sample hotel.
 * The price is worked out like a card on the results page (room rounded to 1,000, taxes and fees added, rounded to
 * 250) at the plain sample price, without the price curve that moves it with the dates. The sample hotels are the
 * same in every city, so every card shows the same price until the booking API brings real ones per city.
 */
import { places, say } from '../data/places'
import { hotelCityCentres, sampleHotels } from '../data/search-sample'
import { homeLayout } from '../i18n/pages/home-layout'
import { searchCopy } from '../i18n/pages/search'
import { round1000 } from './day-price'
import { formatNumber, localePath, pick, type Locale } from './i18n'

export type CityHotelCard = { code: string; title: string; price: string; href: string }

/** One room for one night, taxes and fees included. */
const nightly = (h: (typeof sampleHotels)[number]) => {
  const room = round1000(h.price)
  return room + Math.round((room * h.tax) / 100 / 250) * 250
}

/** The first `count` cities that have hotel results, in the order of src/data/places.ts. */
export function cityHotelCards(locale: Locale, count = 8): CityHotelCard[] {
  const s = pick(searchCopy, locale, 'search')
  const from = pick(homeLayout, locale, 'home-layout').esim.from
  const cheapest = Math.min(...sampleHotels.map(nightly))
  return places
    .filter((p) => p.kind === 'city' && p.code in hotelCityCentres)
    .slice(0, count)
    .map((p) => ({
      code: p.code,
      title: `${s.hotels.in} ${say(p.name, locale)}`,
      price: `${from} ${formatNumber(cheapest, locale)} ${s.currency} ${s.v2.dates.perNight}`,
      href: localePath(locale, `/search/hotels?dest=${p.code}`),
    }))
}
