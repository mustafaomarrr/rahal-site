/**
 * Welcome pop-up copy (Dec 24 2026). LIVE = the wording on rahal.net. The rest is NEW MICROCOPY – review.
 * Kurdish is a DRAFT for a Sorani speaker to review (rahal.net shows no Kurdish pop-up).
 * {percent} is the discount, {max} the most the discount takes off, {to} the number or email that was typed.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  quick: 'سؤال سريع', // LIVE
  question: 'هل سبق أن حجزت مع رحّال؟', // LIVE
  no: 'لا، لم أحجز من قبل', // LIVE
  yes: 'نعم، حجزت من قبل', // LIVE
  offer: 'خصم {percent} على أول حجز لك مع رحّال', // LIVE
  back: 'أهلاً بعودتك!', // LIVE
  backLine: 'نرسل لك أفضل العروض المختارة لرحلتك القادمة.', // LIVE
  phone: 'رقم الموبايل', // LIVE
  phoneHint: '0770 123 4567',
  email: 'بريدك الإلكتروني', // LIVE
  emailHint: 'name@example.com',
  useEmail: 'أو استخدم الإيميل',
  usePhone: 'أو استخدم رقم الموبايل',
  badPhone: 'اكتب رقم موبايل صحيح، مثل 0770 123 4567.',
  badEmail: 'اكتب بريد إلكتروني صحيح، مثل name@example.com.',
  send: 'أرسلها لي', // LIVE
  cap: 'الخصم لحد {max} دينار، ويُستخدم برحّال داخل SuperQi.',
  consent: 'بالاشتراك، توافق على استلام رسائل من رحّال.', // LIVE
  done: 'تمام!',
  sentCode: 'كود الخصم بالطريق إلى {to}. استخدمه برحّال داخل SuperQi.',
  sentOffers: 'أفضل العروض توصلك على {to}.',
  preview: 'هذي نسخة تصميم: ما أرسلنا شي وما حفظنا {to}.',
  go: 'كمّل التصفح',
}

export type WelcomeCopy = typeof ar

const en: Localized<WelcomeCopy>['en'] = {
  quick: 'One quick question',
  question: 'Have you booked with Rahal before?',
  no: 'No, I haven’t booked before',
  yes: 'Yes, I’ve booked before',
  offer: '{percent} off your first booking with Rahal',
  back: 'Welcome back!',
  backLine: 'We’ll send you our best offers for your next trip.',
  phone: 'Mobile number',
  phoneHint: '0770 123 4567',
  email: 'Your email address',
  emailHint: 'name@example.com',
  useEmail: 'Or use your email',
  usePhone: 'Or use your mobile number',
  badPhone: 'Enter a valid mobile number, like 0770 123 4567.',
  badEmail: 'Enter a valid email, like name@example.com.',
  send: 'Send it to me',
  cap: 'Discount up to {max} IQD, for use in Rahal inside SuperQi.',
  consent: 'By subscribing you agree to receive messages from Rahal.',
  done: 'All set!',
  sentCode: 'Your code is on its way to {to}. Use it in Rahal inside SuperQi.',
  sentOffers: 'Our best offers will reach you at {to}.',
  preview: 'This is a design preview: nothing was sent and {to} wasn’t saved.',
  go: 'Keep browsing',
}

const ku: Localized<WelcomeCopy>['ku'] = {
  quick: 'پرسیارێکی خێرا',
  question: 'پێشتر لەگەڵ ڕەحاڵ حجزت کردووە؟',
  no: 'نەخێر، پێشتر حجزم نەکردووە',
  yes: 'بەڵێ، پێشتر حجزم کردووە',
  offer: '{percent} داشکاندن لەسەر یەکەم حجزت لەگەڵ ڕەحاڵ',
  back: 'بەخێربێیتەوە!',
  backLine: 'باشترین ئۆفەرەکانت بۆ گەشتی داهاتوو بۆ دەنێرین.',
  phone: 'ژمارەی مۆبایل',
  phoneHint: '0770 123 4567',
  email: 'ئیمەیڵەکەت',
  emailHint: 'name@example.com',
  useEmail: 'یان ئیمەیڵ بەکاربهێنە',
  usePhone: 'یان ژمارەی مۆبایل بەکاربهێنە',
  badPhone: 'ژمارەیەکی دروستی مۆبایل بنووسە، وەک 0770 123 4567.',
  badEmail: 'ئیمەیڵێکی دروست بنووسە، وەک name@example.com.',
  send: 'بۆم بنێرە',
  cap: 'داشکاندن تا {max} دینار، لە ڕەحاڵ لە ناو SuperQi بەکاردێت.',
  consent: 'بە بەشداریکردن، ڕازیت بە وەرگرتنی نامە لە ڕەحاڵ.',
  done: 'تەواو!',
  sentCode: 'کۆدی داشکاندنەکە بەڕێوەیە بۆ {to}. لە ڕەحاڵ لە ناو SuperQi بەکاری بهێنە.',
  sentOffers: 'باشترین ئۆفەرەکان دەگەنە {to}.',
  preview: 'ئەمە وەشانی دیزاینە: هیچمان نەناردووە و {to} پاشەکەوت نەکراوە.',
  go: 'بەردەوام بە لە گەڕان',
}

export const welcomePopup: Localized<WelcomeCopy> = { ar, en, ku }
