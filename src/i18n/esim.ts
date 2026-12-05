/**
 * eSIM copy shared by the home teaser and /services/esim.
 * EDU – review: educational text written for V2 from manufacturer documentation (Apple, Samsung,
 * Google support pages listed in src/data/esim-devices.json). It never states Rahal-specific
 * behaviour that isn't on the live site (the live guide: choose plan → check phone → scan QR → activate on landing).
 */
import type { Localized } from '../lib/i18n'

const ar = {
  checker: {
    title: 'هل تلفونك يدعم eSIM؟', // BRIEF
    lead: 'اكتب اسم تلفونك وشوف الجواب.', // NEW MICROCOPY
    placeholder: 'مثلاً: iPhone 15',
    noResult: 'ما لگينا هالجهاز بالقائمة. تقدر تتأكد بنفسك بالخطوات تحت.',
    results: 'نتائج',
    yes: 'تلفونك يدعم eSIM',
    no: 'هالجهاز ما يدعم eSIM',
    region: 'يعتمد على نسخة تلفونك',
    regionBody: 'بعض النسخ تدعم eSIM وبعضها لا، حسب البلد اللي انشرى منه التلفون.',
    howTitle: 'شلون تتأكد من تلفونك',
    howIos: ['افتح الإعدادات', 'ادخل على الخلوي (أو البيانات الخلوية)', 'إذا شفت «إضافة eSIM»، تلفونك يدعمها'],
    howAndroid: ['افتح الإعدادات', 'ادخل على الاتصالات أو الشبكة والإنترنت', 'دوّر على «مدير بطاقات SIM» أو «إضافة eSIM»'],
    howDial: 'أو اطلب ‎*#06#‎: إذا ظهر رقم EID، تلفونك يدعم eSIM.',
    ios: 'آيفون',
    android: 'أندرويد',
    source: 'المصدر',
    reviewed: 'آخر مراجعة',
    disclaimer: 'القائمة إرشادية وتعتمد على وثائق الشركات المصنّعة.',
    cta: 'اشتريها بالتطبيق',
    clear: 'امسح',
  },
}

export type EsimCopy = typeof ar

const en: Localized<EsimCopy>['en'] = {
  checker: {
    title: 'Does your phone support eSIM?', lead: 'Type your phone model to see the answer.', placeholder: 'e.g. iPhone 15',
    noResult: "We couldn't find that device in the list. You can check it yourself with the steps below.", results: 'Results',
    yes: 'Your phone supports eSIM', no: "This device doesn't support eSIM", region: 'Depends on your phone version',
    regionBody: 'Some versions support eSIM and some don’t, depending on the country the phone was sold in.',
    howTitle: 'How to check your phone',
    howIos: ['Open Settings', 'Go to Cellular (or Mobile Data)', 'If you see “Add eSIM”, your phone supports it'],
    howAndroid: ['Open Settings', 'Go to Connections, or Network & internet', 'Look for “SIM manager” or “Add eSIM”'],
    howDial: 'Or dial *#06#: if an EID number appears, your phone supports eSIM.',
    ios: 'iPhone', android: 'Android', source: 'Source', reviewed: 'Last reviewed', disclaimer: 'This list is a guide based on manufacturers’ documentation.',
    cta: 'Buy it in the app', clear: 'Clear',
  },
}

const ku: Localized<EsimCopy>['ku'] = {
  checker: {
    title: 'ئایا مۆبایلەکەت پشتگیری eSIM دەکات؟', lead: 'ناوی مۆبایلەکەت بنووسە و وەڵامەکە ببینە.', placeholder: 'بۆ نموونە: iPhone 15',
    noResult: 'ئەم ئامێرەمان لە لیستەکەدا نەدۆزییەوە. دەتوانیت خۆت بە هەنگاوەکانی خوارەوە بپشکنیت.', results: 'ئەنجامەکان',
    yes: 'مۆبایلەکەت پشتگیری eSIM دەکات', no: 'ئەم ئامێرە پشتگیری eSIM ناکات', region: 'بەپێی وەشانی مۆبایلەکەت',
    regionBody: 'هەندێک وەشان پشتگیری eSIM دەکەن و هەندێکیان نا، بەپێی ئەو وڵاتەی مۆبایلەکەی لێ فرۆشراوە.',
    howTitle: 'چۆن مۆبایلەکەت بپشکنیت',
    howIos: ['ڕێکخستنەکان بکەرەوە', 'بچۆ بۆ داتای مۆبایل', 'ئەگەر «زیادکردنی eSIM» ـت بینی، پشتگیری دەکات'],
    howAndroid: ['ڕێکخستنەکان بکەرەوە', 'بچۆ بۆ پەیوەندییەکان یان تۆڕ و ئینتەرنێت', 'بەدوای «بەڕێوەبەری SIM» یان «زیادکردنی eSIM» بگەڕێ'],
    howDial: 'یان ‎*#06#‎ لێبدە: ئەگەر ژمارەی EID دەرکەوت، مۆبایلەکەت پشتگیری eSIM دەکات.',
    ios: 'ئایفۆن', android: 'ئەندرۆید', source: 'سەرچاوە', reviewed: 'دوایین پێداچوونەوە', disclaimer: 'ئەم لیستە ڕێنمایییە و پشت بە بەڵگەنامەکانی کۆمپانیا بەرهەمهێنەرەکان دەبەستێت.',
    cta: 'لە ئەپەکە بیکڕە', clear: 'سڕینەوە',
  },
}

export const esimCopy: Localized<EsimCopy> = { ar, en, ku }
