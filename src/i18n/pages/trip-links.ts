/**
 * "Plan this trip" box and destination links (src/lib/trip-links.ts). {country}, {city} = names in each language.
 * NEW – review (ku draft).
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'خطّط لسفرتك إلى {country}',
  line: 'طيران وفندق وشريحة eSIM لنفس الوجهة، كلها ويا رحّال.',
  flights: 'طيران إلى {city}',
  hotels: 'فنادق في {city}',
  esim: 'eSIM {country}',
  guide: 'دليل السفر: {country}',
}

export type TripLinksCopy = typeof ar

const en: Localized<TripLinksCopy>['en'] = {
  title: 'Plan your trip to {country}',
  line: 'Flights, a hotel and an eSIM for the same place, all with Rahal.',
  flights: 'Flights to {city}',
  hotels: 'Hotels in {city}',
  esim: 'eSIM for {country}',
  guide: 'Travel guide: {country}',
}

const ku: Localized<TripLinksCopy>['ku'] = {
  title: 'گەشتەکەت بۆ {country} ڕێکبخە',
  line: 'فڕین، هوتێل و eSIM بۆ هەمان شوێن، هەمووی لەگەڵ ڕەحاڵ.',
  flights: 'فڕین بۆ {city}',
  hotels: 'هوتێل لە {city}',
  esim: 'eSIM بۆ {country}',
  guide: 'ڕێبەری گەشت: {country}',
}

export const tripLinks: Localized<TripLinksCopy> = { ar, en, ku }
