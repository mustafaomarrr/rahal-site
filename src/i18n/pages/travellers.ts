/**
 * Saved travellers: the page (/travellers), its form, and the picker at checkout. Field names and the passport messages
 * come from account.ts (checkout.travellers), so both forms say the same. The Arabic title, empty state and add buttons are
 * the words of Rahal's own app. NEW MICROCOPY – review.
 * Kurdish (ku) is a DRAFT for review.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'قائمة المسافرين',
  add: 'إضافة مسافر',
  addMore: 'إضافة مسافر جديد',
  options: 'خيارات {name}',
  del: 'حذف',
  empty: 'لا يوجد مسافرون!',
  emptyLine: 'أضف مسافرًا لتجعل حجزك القادم أسرع وأسهل',
  full: 'وصلت الحد: {n} مسافرين.',
  types: { adult: 'بالغ', child: 'طفل', infant: 'رضيع' },
  passport: 'جواز {n}',
  noPassport: 'بدون جواز',
  expired: 'الجواز منتهي',
  formAdd: 'مسافر جديد',
  formEdit: 'بيانات المسافر',
  passportHint: 'الجواز اختياري هسه، ونحتاجه لمن تحجز طيران.',
  badName: 'اكتب الاسم بالحروف الإنجليزية.',
  badDob: 'اختار تاريخ ميلاد قبل اليوم.',
  badExpiry: 'اختار تاريخ انتهاء بعد اليوم.',
  save: 'احفظ',
  remove: 'احذف المسافر',
  saved: 'انحفظ {name}',
  removed: 'انحذف {name}',
  undo: 'تراجع',
  demo: 'نسخة تصميم: الأسماء والجوازات بالبداية تجريبية. اللي تضيفه يبقى بهذي النافذة بس وينمسح لمن تسكّرها، وما نرسل أي شي.',
  checkout: {
    pick: 'اختار من المسافرين المحفوظين',
    count: 'اخترت {n} من {m}',
    edit: 'تعديل',
    save: 'احفظه ويا المسافرين للحجز الجاي',
    update: 'احفظ التعديل ويا المسافرين',
    ageOff: 'العمر ما يناسب هذا الحجز',
  },
}
type Copy = typeof ar

const en: Copy = {
  title: 'Travellers',
  add: 'Add a traveller',
  addMore: 'Add a new traveller',
  options: 'Options for {name}',
  del: 'Delete',
  empty: 'No travellers yet',
  emptyLine: 'Add a traveller to make your next booking faster and easier',
  full: 'You’ve reached the limit of {n} travellers.',
  types: { adult: 'Adult', child: 'Child', infant: 'Infant' },
  passport: 'Passport {n}',
  noPassport: 'No passport yet',
  expired: 'Passport expired',
  formAdd: 'New traveller',
  formEdit: 'Traveller details',
  passportHint: 'You can add the passport later. Flights need it.',
  badName: 'Use English letters only.',
  badDob: 'Pick a birth date before today.',
  badExpiry: 'Pick an expiry date after today.',
  save: 'Save',
  remove: 'Remove traveller',
  saved: '{name} saved',
  removed: '{name} removed',
  undo: 'Undo',
  demo: 'Design preview: the names and passports you start with are made up. What you add stays in this tab only, is gone when you close it, and is never sent.',
  checkout: {
    pick: 'Choose from your saved travellers',
    count: '{n} of {m} chosen',
    edit: 'Edit',
    save: 'Save this traveller for next time',
    update: 'Save the change to my travellers',
    ageOff: 'Age doesn’t fit this booking',
  },
}

// DRAFT – Kurdish (Sorani) for review.
const ku: Copy = {
  title: 'لیستی گەشتیاران',
  add: 'گەشتیارێک زیاد بکە',
  addMore: 'گەشتیاری نوێ زیاد بکە',
  options: 'هەڵبژاردەکانی {name}',
  del: 'سڕینەوە',
  empty: 'هیچ گەشتیارێک نییە!',
  emptyLine: 'گەشتیارێک زیاد بکە بۆ ئەوەی حجزی داهاتووت خێراتر و ئاسانتر بێت',
  full: 'گەیشتیتە سنوور: {n} گەشتیار.',
  types: { adult: 'گەورە', child: 'منداڵ', infant: 'ساوا' },
  passport: 'پاسپۆرت {n}',
  noPassport: 'بێ پاسپۆرت',
  expired: 'پاسپۆرتەکە بەسەرچووە',
  formAdd: 'گەشتیاری نوێ',
  formEdit: 'زانیاریی گەشتیار',
  passportHint: 'دەتوانیت پاسپۆرتەکە دواتر زیاد بکەیت. بۆ حجزی فڕین پێویستە.',
  badName: 'تەنها پیتی ئینگلیزی بەکاربهێنە.',
  badDob: 'ڕێکەوتێکی لەدایکبوون پێش ئەمڕۆ هەڵبژێرە.',
  badExpiry: 'ڕێکەوتێکی بەسەرچوون دوای ئەمڕۆ هەڵبژێرە.',
  save: 'پاشەکەوت بکە',
  remove: 'گەشتیارەکە لاببە',
  saved: '{name} پاشەکەوت کرا',
  removed: '{name} لابرا',
  undo: 'گەڕانەوە',
  demo: 'وەشانی دیزاین: ناو و پاسپۆرتەکانی سەرەتا نموونەن. ئەوەی زیادی دەکەیت تەنها لەم پەنجەرەیەدا دەمێنێتەوە و کە دایدەخەیت دەسڕێتەوە، و هیچ شتێک نانێردرێت.',
  checkout: {
    pick: 'لە گەشتیارە پاشەکەوتکراوەکان هەڵبژێرە',
    count: '{n} لە {m} هەڵبژێردراوە',
    edit: 'دەستکاری',
    save: 'ئەم گەشتیارە بۆ جاری داهاتوو پاشەکەوت بکە',
    update: 'گۆڕانکارییەکە لە گەشتیارەکاندا پاشەکەوت بکە',
    ageOff: 'تەمەنەکەی لەگەڵ ئەم حجزە ناگونجێت',
  },
}

export const travellersCopy: Localized<Copy> = { ar, en, ku }
