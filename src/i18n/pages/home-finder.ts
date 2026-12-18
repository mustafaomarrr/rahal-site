/**
 * Homepage search ("finder") copy, Dec 17 2026 design pass 4.
 * Field labels follow what travellers expect from booking sites (from, to, dates, travellers...).
 * Airports and cities are UI defaults for the design; prices and plans come later. NEW MICROCOPY – review.
 */
import { searchLists } from '../../data/glossary'
import type { Localized } from '../../lib/i18n'

const ar = {
  sub: 'احجز طيرانك وفندقك وeSIM بمكان واحد، وادفع كاش أو بالأقساط.', // LIVE (old hero)
  trip: { round: 'ذهاب وعودة', oneway: 'ذهاب فقط' },
  swap: 'بدّل بين المدينتين',
  swapTip: 'اسحب مدينة على الثانية حتى تبدّلهن',
  close: 'سكّر',
  done: 'تم',
  prevMonth: 'الشهر السابق',
  nextMonth: 'الشهر الجاي',
  type: 'اكتب للبحث',
  popular: 'رائج الحين',
  quick: 'وجهات رائجة',
  noMatch: 'ما لكينا نتيجة، جرّب اسم ثاني.',
  flights: {
    from: { label: 'من', value: 'بغداد (BGW)', hint: 'من وين؟' },
    to: { label: 'إلى', hint: 'وين رايح؟' },
    dates: { label: 'المغادرة والعودة', hint: 'اختار التاريخ' },
    people: { label: 'المسافرين والدرجة', one: 'مسافر', many: 'مسافرين' },
    button: 'دوّر على رحلات',
  },
  hotels: {
    dest: { label: 'الوجهة', hint: 'مدينة أو فندق' },
    dates: { label: 'الدخول والخروج', hint: 'اختار التاريخ' },
    people: { label: 'الضيوف والغرف', one: 'ضيف', many: 'ضيوف', room: 'غرفة', rooms: 'غرف' },
    button: 'دوّر على فنادق',
  },
  esim: {
    country: { label: 'الدولة', hint: 'وين مسافر؟' },
    days: { label: 'مدة السفر', value: '7 أيام' },
    button: 'شوف الباقات',
    all: 'كل الدول والمناطق',
  },
  people: {
    adults: { label: 'بالغين', line: '12 سنة وأكثر' },
    children: { label: 'أطفال', line: 'من 2 لـ 11 سنة' },
    infants: { label: 'رضّع', line: 'أقل من سنتين' },
    rooms: { label: 'غرف', line: '' },
    classTitle: 'الدرجة',
    classes: ['سياحية', 'بزنس', 'أولى'],
    less: 'قلّل',
    more: 'زيد',
  },
  days: ['3 أيام', '7 أيام', '15 يوم', '30 يوم'],
  daysTitle: 'كم يوم مسافر؟',
}

export const homeFinder: Localized<typeof ar> = {
  ar,
  en: {
    sub: 'Book flights, hotels and eSIM in one place, and pay in cash or instalments.',
    trip: { round: 'Round trip', oneway: 'One way' },
    swap: 'Swap cities',
    swapTip: 'Drag one city onto the other to swap them',
    close: 'Close',
    done: 'Done',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    type: 'Type to search',
    popular: 'Popular now',
    quick: 'Trending',
    noMatch: 'No results. Try another name.',
    flights: {
      from: { label: 'From', value: 'Baghdad (BGW)', hint: 'Where from?' },
      to: { label: 'To', hint: 'Where to?' },
      dates: { label: 'Depart and return', hint: 'Pick dates' },
      people: { label: 'Travellers and class', one: 'traveller', many: 'travellers' },
      button: 'Search flights',
    },
    hotels: {
      dest: { label: 'Destination', hint: 'City or hotel' },
      dates: { label: 'Check-in and check-out', hint: 'Pick dates' },
      people: { label: 'Guests and rooms', one: 'guest', many: 'guests', room: 'room', rooms: 'rooms' },
      button: 'Search hotels',
    },
    esim: {
      country: { label: 'Country', hint: 'Where are you going?' },
      days: { label: 'Trip length', value: '7 days' },
      button: 'See plans',
      all: 'All countries and regions',
    },
    people: {
      adults: { label: 'Adults', line: '12 and over' },
      children: { label: 'Children', line: '2 to 11' },
      infants: { label: 'Infants', line: 'Under 2' },
      rooms: { label: 'Rooms', line: '' },
      classTitle: 'Class',
      classes: ['Economy', 'Business', 'First'],
      less: 'Fewer',
      more: 'More',
    },
    days: ['3 days', '7 days', '15 days', '30 days'],
    daysTitle: 'How long is your trip?',
  },
  ku: {
    // Sorani names: drafts in the glossary, for Rahal team review.
    ...searchLists('ku'),
    sub: 'فڕین، هوتێل و eSIM لە یەک شوێندا حجز بکە، و بە کاش یان قیست پارە بدە.',
    trip: { round: 'چوون و گەڕانەوە', oneway: 'تەنها چوون' },
    swap: 'شارەکان بگۆڕەوە',
    swapTip: 'شارێک ڕابکێشە سەر ئەوی تر بۆ گۆڕینەوە',
    close: 'داخستن',
    done: 'تەواو',
    prevMonth: 'مانگی پێشوو',
    nextMonth: 'مانگی داهاتوو',
    type: 'بنووسە بۆ گەڕان',
    popular: 'ئێستا باوە',
    quick: 'شوێنە باوەکان',
    noMatch: 'هیچ ئەنجامێک نییە، ناوێکی تر تاقی بکەرەوە.',
    flights: {
      from: { label: 'لە', value: 'بەغدا (BGW)', hint: 'لە کوێوە؟' },
      to: { label: 'بۆ', hint: 'بۆ کوێ دەچیت؟' },
      dates: { label: 'چوون و گەڕانەوە', hint: 'ڕێکەوت هەڵبژێرە' },
      people: { label: 'گەشتیاران و پلە', one: 'گەشتیار', many: 'گەشتیار' },
      button: 'بگەڕێ بۆ فڕین',
    },
    hotels: {
      dest: { label: 'مەبەست', hint: 'شار یان هوتێل' },
      dates: { label: 'هاتنە ژوورەوە و دەرچوون', hint: 'ڕێکەوت هەڵبژێرە' },
      people: { label: 'میوان و ژوور', one: 'میوان', many: 'میوان', room: 'ژوور', rooms: 'ژوور' },
      button: 'بگەڕێ بۆ هوتێل',
    },
    esim: {
      country: { label: 'وڵات', hint: 'بۆ کوێ دەچیت؟' },
      days: { label: 'ماوەی گەشت', value: '7 ڕۆژ' },
      button: 'پاکێجەکان ببینە',
      all: 'هەموو وڵات و ناوچەکان',
    },
    people: {
      adults: { label: 'گەورە', line: '12 ساڵ و زیاتر' },
      children: { label: 'منداڵ', line: '2 تا 11 ساڵ' },
      infants: { label: 'کۆرپە', line: 'کەمتر لە 2 ساڵ' },
      rooms: { label: 'ژوور', line: '' },
      classTitle: 'پلە',
      classes: ['ئابووری', 'بزنس', 'یەکەم'],
      less: 'کەمتر',
      more: 'زیاتر',
    },
    days: ['3 ڕۆژ', '7 ڕۆژ', '15 ڕۆژ', '30 ڕۆژ'],
    daysTitle: 'چەند ڕۆژ گەشت دەکەیت؟',
  },
}
