/**
 * Deal alert sign-up copy (Dec 17 2026; design phase). NEW MICROCOPY – review.
 * Service names come from home-layout.ts (search.tabs). {from}/{to} = city names on route pages.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'خلّي العروض توصلك',
  line: 'اختار شنو يهمك ووين ناوي تسافر، ونبلغك من ينزل عرض أو يقل السعر.',
  routeTitle: 'تنبيه سعر: {from} – {to}',
  routeLine: 'نبلغك من يقل سعر هذا الخط.',
  interests: 'شنو يهمك؟',
  where: 'وين؟',
  anywhere: 'أي مكان',
  email: 'بريدك الإلكتروني',
  placeholder: 'name@example.com',
  cta: 'فعّل التنبيهات',
  pickOne: 'اختار شي واحد على الأقل.',
  badEmail: 'اكتب بريد إلكتروني صحيح، مثل name@example.com.',
  done: 'تم تفعيل التنبيه',
  note: 'نسخة تجريبية: ما ينرسل شي هسه.',
}

export type DealAlertCopy = typeof ar

const en: Localized<DealAlertCopy>['en'] = {
  title: 'Get deal alerts',
  line: 'Pick what you care about and where you want to go, and we’ll let you know when a deal drops or a price falls.',
  routeTitle: 'Price alert: {from} to {to}',
  routeLine: 'We’ll let you know when this route gets cheaper.',
  interests: 'What are you after?',
  where: 'Where to?',
  anywhere: 'Anywhere',
  email: 'Your email',
  placeholder: 'name@example.com',
  cta: 'Turn on alerts',
  pickOne: 'Pick at least one.',
  badEmail: 'Enter a valid email, like name@example.com.',
  done: 'Your alert is on',
  note: 'Preview only: nothing is sent yet.',
}

const ku: Localized<DealAlertCopy>['ku'] = {
  title: 'ئاگاداری ئۆفەرەکان وەربگرە',
  line: 'ئەوەی گرنگە بۆت و شوێنی گەشتەکەت هەڵبژێرە، کاتێک ئۆفەرێک دێت یان نرخ دادەبەزێت ئاگادارت دەکەینەوە.',
  routeTitle: 'ئاگاداری نرخ: {from} بۆ {to}',
  routeLine: 'کاتێک ئەم هێڵە هەرزانتر بوو ئاگادارت دەکەینەوە.',
  interests: 'چیت دەوێت؟',
  where: 'بۆ کوێ؟',
  anywhere: 'هەر شوێنێک',
  email: 'ئیمەیڵەکەت',
  placeholder: 'name@example.com',
  cta: 'ئاگادارکردنەوە چالاک بکە',
  pickOne: 'لانیکەم یەکێک هەڵبژێرە.',
  badEmail: 'ئیمەیڵێکی دروست بنووسە، وەک name@example.com.',
  done: 'ئاگادارکردنەوە چالاک کرا',
  note: 'تەنها نموونەیە: هێشتا هیچ شتێک نانێردرێت.',
}

export const dealAlertCopy: Localized<DealAlertCopy> = { ar, en, ku }
