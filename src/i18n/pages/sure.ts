/**
 * The question before something is removed (src/scripts/sure.ts). Each one names the thing and what goes with it, and its
 * two buttons say what they do. {name} and {n} are filled in. NEW MICROCOPY – review. Kurdish (ku) is a DRAFT for review.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  rest: 'باقي حجزك يبقى مثل ما هو.',
  last: 'هذا آخر شي بحجزك، وبعده يصير فارغ.',
  flight: { title: 'تحذف الرحلة من حجزك؟', yes: 'احذف الرحلة', no: 'لا، خلّيها' },
  hotel: { title: 'تحذف الفندق من حجزك؟', yes: 'احذف الفندق', no: 'لا، خلّيه' },
  esim: { title: 'تحذف شريحة eSIM من حجزك؟', yes: 'احذف الشريحة', no: 'لا، خلّيها' },
  visa: { title: 'تحذف التأشيرة من حجزك؟', yes: 'احذف التأشيرة', no: 'لا، خلّيها' },
  traveller: { title: 'تحذف {name}؟', line: 'تنحذف بيانات الجواز من قائمتك همين.', yes: 'احذف المسافر', no: 'لا، رجوع' },
  countries: { title: 'تحذف كل البلدان؟', line: 'عندك {n} مختارة، وراح تبدي من جديد.', yes: 'احذف الكل', no: 'لا، خلّيها' },
  data: { title: 'تمسح بياناتك من هذا المتصفح؟', line: 'ينمسح المسافرون المحفوظون والإعدادات وآخر عمليات البحث، وما ترجع بعدها.', yes: 'امسح بياناتي', no: 'لا، خلّيها' },
}

export type SureCopy = typeof ar
export type SureKind = Exclude<keyof SureCopy, 'rest' | 'last'>

const en: SureCopy = {
  rest: 'The rest of your booking stays as it is.',
  last: 'It’s the last thing in your booking. Nothing will be left after it.',
  flight: { title: 'Remove the flight from your booking?', yes: 'Remove flight', no: 'No, keep it' },
  hotel: { title: 'Remove the hotel from your booking?', yes: 'Remove hotel', no: 'No, keep it' },
  esim: { title: 'Remove the eSIM from your booking?', yes: 'Remove eSIM', no: 'No, keep it' },
  visa: { title: 'Remove the visa from your booking?', yes: 'Remove visa', no: 'No, keep it' },
  traveller: { title: 'Remove {name}?', line: 'The passport details go from your list too.', yes: 'Remove traveller', no: 'No, keep' },
  countries: { title: 'Remove all countries?', line: 'You picked {n}, and you’d start again.', yes: 'Remove all', no: 'No, keep them' },
  data: { title: 'Delete your data from this browser?', line: 'Saved travellers, settings and recent searches are deleted, and they can’t be brought back.', yes: 'Delete my data', no: 'No, keep it' },
}

const ku: SureCopy = {
  rest: 'باقی حجزەکەت وەک خۆی دەمێنێتەوە.',
  last: 'ئەمە دوا شتە لە حجزەکەتدا، دوای ئەوە هیچ نامێنێت.',
  flight: { title: 'گەشتەکە لە حجزەکەت لادەبەیت؟', yes: 'گەشتەکە لاببە', no: 'نەخێر، با بمێنێت' },
  hotel: { title: 'هوتێلەکە لە حجزەکەت لادەبەیت؟', yes: 'هوتێلەکە لاببە', no: 'نەخێر، با بمێنێت' },
  esim: { title: 'eSIM لە حجزەکەت لادەبەیت؟', yes: 'eSIM لاببە', no: 'نەخێر، با بمێنێت' },
  visa: { title: 'ڤیزاکە لە حجزەکەت لادەبەیت؟', yes: 'ڤیزاکە لاببە', no: 'نەخێر، با بمێنێت' },
  traveller: { title: '{name} لادەبەیت؟', line: 'زانیاری پاسپۆرتەکەش لە لیستەکەت دەسڕێتەوە.', yes: 'گەشتیارەکە لاببە', no: 'نەخێر، با بمێنێت' },
  countries: { title: 'هەموو وڵاتەکان لادەبەیت؟', line: '{n} وڵاتت هەڵبژاردووە، لە سەرەتاوە دەست پێ دەکەیتەوە.', yes: 'هەمووی لاببە', no: 'نەخێر، با بمێنن' },
  data: { title: 'زانیارییەکانت لەم وێبگەڕەدا دەسڕیتەوە؟', line: 'گەشتیارە پاشەکەوتکراوەکان، ڕێکخستنەکان و دوایین گەڕانەکانت دەسڕێنەوە و ناگەڕێنەوە.', yes: 'زانیارییەکانم بسڕەوە', no: 'نەخێر، با بمێنن' },
}

export const sureCopy: Localized<SureCopy> = { ar, en, ku }
