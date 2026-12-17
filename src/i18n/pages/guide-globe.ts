/**
 * Copy for the travel guide globe (Dec 17 2026). The price line is a sample from the user's design, not a fare:
 * real "from" prices come later. Flight times are estimates from the great-circle distance, not timetables.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  hint: 'مرّر على أي مدينة أو دوس عليها',
  hours: { one: 'حوالي ساعة طيران من بغداد', two: 'حوالي ساعتين طيران من بغداد', few: 'حوالي {n} ساعات طيران من بغداد', many: 'حوالي {n} ساعة طيران من بغداد' },
  priceSample: 'من {n} د.ع',
  flights: 'طيران',
  hotels: 'فنادق',
  esim: 'eSIM',
  book: 'احجز {city}',
  close: 'سكّر',
}

export const guideGlobe: Localized<typeof ar> = {
  ar,
  en: {
    hint: 'Hover or tap any city',
    hours: { one: 'About 1 hour from Baghdad', two: 'About 2 hours from Baghdad', few: 'About {n} hours from Baghdad', many: 'About {n} hours from Baghdad' },
    priceSample: 'From IQD {n}',
    flights: 'Flights',
    hotels: 'Hotels',
    esim: 'eSIM',
    book: 'Book {city}',
    close: 'Close',
  },
  ku: {
    hint: 'دەست لە هەر شارێک بدە',
    hours: { one: 'نزیکەی کاتژمێرێک فڕین لە بەغداوە', two: 'نزیکەی 2 کاتژمێر فڕین لە بەغداوە', few: 'نزیکەی {n} کاتژمێر فڕین لە بەغداوە', many: 'نزیکەی {n} کاتژمێر فڕین لە بەغداوە' },
    priceSample: 'لە {n} د.ع',
    flights: 'فڕین',
    hotels: 'هوتێل',
    esim: 'eSIM',
    book: '{city} حجز بکە',
    close: 'داخستن',
  },
}
