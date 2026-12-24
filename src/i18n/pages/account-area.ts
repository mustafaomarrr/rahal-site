/**
 * Account area copy (design pass Dec 18 2026): settings, sign-out and the way to saved travellers (travellers.ts).
 * Demo only: nothing is sent. NEW MICROCOPY – review. Kurdish (ku) is a DRAFT for review.
 * Names of countries come from src/data/glossary.ts.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'حسابي',
  lead: 'المسافرين المحفوظين والإعدادات، بمكان واحد.',
  demo: 'نسخة تصميم: الإعدادات تنحفظ بهذا المتصفح، والمسافرين ينمسحون لمن تسكّر النافذة. ما نرسل أي شي.',
  signedIn: 'داخل برقم',
  notSigned: 'انت مو مسجّل دخول',
  notSignedLine: 'تكدر تضيف مسافرين وتغيّر الإعدادات حتى بدون دخول.',
  signIn: 'سجّل دخولك',
  nav: 'أقسام الحساب',
  travellersLine: 'الناس اللي تسافر وياهم، تختارهم بضغطة وقت الحجز.',
  settings: {
    title: 'الإعدادات',
    language: 'اللغة',
    languageLine: 'تتغيّر اللغة للموقع كله.',
    currency: 'عرض العملة',
    currencyLine: 'الدفع دائماً بالدينار. هذا الاختيار ينحفظ بس، والأسعار بهذي النسخة تبقى بالدينار.',
    currencies: { IQD: 'دينار عراقي (IQD)', USD: 'دولار أمريكي (USD)' },
    notify: 'الإشعارات',
    notifyLine: 'تجريبي: المفاتيح تنحفظ هنا بس، وما نرسل أي إشعار.',
    demoTag: 'تجريبي',
    notifications: {
      trip: { name: 'تحديثات الرحلة', line: 'تغيير موعد الرحلة، البوابة وتذكير الدخول للفندق.' },
      deals: { name: 'العروض', line: 'عروض رحّال وخصومات الموسم.' },
      prices: { name: 'تنبيهات الأسعار', line: 'لمن ينزل سعر رحلة بحثت عنها.' },
    },
    savedNote: 'انحفظت الإعدادات',
  },
  out: {
    title: 'تسجيل الخروج',
    line: 'تطلع من حسابك بهذا المتصفح.',
    button: 'سجّل خروج',
    done: 'طلعت من حسابك.',
    clear: 'امسح بياناتي من هذا المتصفح',
    clearLine: 'يمسح المسافرين المحفوظين والإعدادات.',
    cleared: 'انمسحت البيانات من هذا المتصفح.',
  },
  header: 'حسابي',
  goAccount: 'روح لحسابي',
}

type Copy = typeof ar

const en: Copy = {
  title: 'Your account',
  lead: 'Saved travellers and settings, in one place.',
  demo: 'Design preview: settings stay in this browser, travellers are gone when you close the tab. Nothing is sent.',
  signedIn: 'Signed in with',
  notSigned: "You're not signed in",
  notSignedLine: 'You can add travellers and change settings without signing in.',
  signIn: 'Sign in',
  nav: 'Account sections',
  travellersLine: 'The people you travel with, ready to pick when you book.',
  settings: {
    title: 'Settings',
    language: 'Language',
    languageLine: 'Changes the language for the whole site.',
    currency: 'Currency display',
    currencyLine: 'You always pay in Iraqi dinar. This choice is saved only; prices in this preview stay in dinar.',
    currencies: { IQD: 'Iraqi dinar (IQD)', USD: 'US dollar (USD)' },
    notify: 'Notifications',
    notifyLine: 'Demo: the switches are saved here only, and nothing is sent.',
    demoTag: 'Demo',
    notifications: {
      trip: { name: 'Trip updates', line: 'Schedule changes, gates and hotel check-in reminders.' },
      deals: { name: 'Offers', line: 'Rahal offers and seasonal discounts.' },
      prices: { name: 'Price alerts', line: 'When a trip you searched for gets cheaper.' },
    },
    savedNote: 'Settings saved',
  },
  out: {
    title: 'Sign out',
    line: 'Signs you out in this browser.',
    button: 'Sign out',
    done: "You're signed out.",
    clear: 'Delete my data from this browser',
    clearLine: 'Removes saved travellers and settings.',
    cleared: 'Your data was deleted from this browser.',
  },
  header: 'Account',
  goAccount: 'Go to your account',
}

// DRAFT – Kurdish (Sorani) for review.
const ku: Copy = {
  title: 'هەژمارەکەم',
  lead: 'گەشتیارە پاشەکەوتکراوەکان و ڕێکخستنەکان، لە یەک شوێن.',
  demo: 'وەشانی دیزاین: ڕێکخستنەکان لەم وێبگەڕەدا دەمێننەوە، و گەشتیارەکان کە پەنجەرەکە دادەخەیت دەسڕێنەوە. هیچ شتێک نانێردرێت.',
  signedIn: 'چوویتە ژوورەوە بە ژمارەی',
  notSigned: 'نەچوویتە ژوورەوە',
  notSignedLine: 'دەتوانیت بەبێ چوونەژوورەوەش گەشتیار زیاد بکەیت و ڕێکخستنەکان بگۆڕیت.',
  signIn: 'چوونەژوورەوە',
  nav: 'بەشەکانی هەژمار',
  travellersLine: 'ئەو کەسانەی لەگەڵیان گەشت دەکەیت، ئامادەن بۆ هەڵبژاردن لە کاتی حجزدا.',
  settings: {
    title: 'ڕێکخستنەکان',
    language: 'زمان',
    languageLine: 'زمانی هەموو ماڵپەڕەکە دەگۆڕێت.',
    currency: 'پیشاندانی دراو',
    currencyLine: 'پارەدان هەمیشە بە دیناری عێراقییە. ئەم هەڵبژاردنە تەنها پاشەکەوت دەکرێت و نرخەکانی ئەم وەشانە بە دینار دەمێننەوە.',
    currencies: { IQD: 'دیناری عێراقی (IQD)', USD: 'دۆلاری ئەمریکی (USD)' },
    notify: 'ئاگادارکردنەوەکان',
    notifyLine: 'تاقیکاری: سویچەکان تەنها لێرە پاشەکەوت دەکرێن و هیچ ئاگادارییەک نانێردرێت.',
    demoTag: 'تاقیکاری',
    notifications: {
      trip: { name: 'نوێکاری گەشت', line: 'گۆڕانی کات، دەروازە و بیرخستنەوەی چوونە ناو هوتێل.' },
      deals: { name: 'ئۆفەرەکان', line: 'ئۆفەرەکانی ڕەحاڵ و داشکاندنی وەرز.' },
      prices: { name: 'ئاگاداری نرخ', line: 'کاتێک نرخی گەشتێک کە گەڕاویت بۆی دادەبەزێت.' },
    },
    savedNote: 'ڕێکخستنەکان پاشەکەوت کران',
  },
  out: {
    title: 'چوونە دەرەوە',
    line: 'لەم وێبگەڕەدا لە هەژمارەکەت دەچیتە دەرەوە.',
    button: 'چوونە دەرەوە',
    done: 'لە هەژمارەکەت چوویتە دەرەوە.',
    clear: 'زانیارییەکانم لەم وێبگەڕەدا بسڕەوە',
    clearLine: 'گەشتیارە پاشەکەوتکراوەکان و ڕێکخستنەکان دەسڕێتەوە.',
    cleared: 'زانیارییەکانت لەم وێبگەڕەدا سڕانەوە.',
  },
  header: 'هەژمار',
  goAccount: 'بڕۆ بۆ هەژمارەکەم',
}

export const accountArea: Localized<Copy> = { ar, en, ku }
