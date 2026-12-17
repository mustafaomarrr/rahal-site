/**
 * /facts page copy (Dec 17 2026). Questions and page text are NEW – review (ku draft); the answers are the site's
 * existing live copy (about summary, services, payments, eSIM, homepage numbers, footer contact).
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: { title: 'رحّال بالمختصر: معلومات أساسية', description: 'معلومات قصيرة وواضحة عن رحّال: شنو نحجز، شلون تدفع بالدينار العراقي وبالأقساط، شرائح eSIM، وشلون توصلنا.' },
  title: 'رحّال بالمختصر',
  lead: 'أهم المعلومات عن رحّال بجمل قصيرة وواضحة.',
  crumb: 'معلومات أساسية',
  checked: 'آخر تحقق من هذه المعلومات على rahal.net: {date}',
  q: {
    what: 'شنو هو رحّال؟',
    book: 'شنو تكدر تحجز؟',
    pay: 'شلون تدفع؟',
    esim: 'شنو هي رحّال eSIM؟',
    numbers: 'رحّال بالأرقام',
    contact: 'شلون توصل لفريق رحّال؟',
  },
  contactLine: 'بغداد، العراق. تلفون: {phone}. إيميل: {email}.',
  more: 'تعرّف على رحّال أكثر',
}

export type FactsCopy = typeof ar

const en: Localized<FactsCopy>['en'] = {
  meta: { title: 'Rahal key facts', description: 'Short, plain facts about Rahal: what you can book, paying in Iraqi dinars and in instalments, travel eSIM, and how to reach the team.' },
  title: 'Rahal key facts',
  lead: 'The main facts about Rahal in short, plain sentences.',
  crumb: 'Key facts',
  checked: 'These facts were last checked on rahal.net on {date}.',
  q: {
    what: 'What is Rahal?',
    book: 'What can you book?',
    pay: 'How do you pay?',
    esim: 'What is Rahal eSIM?',
    numbers: 'Rahal in numbers',
    contact: 'How do you reach the Rahal team?',
  },
  contactLine: 'Baghdad, Iraq. Phone: {phone}. Email: {email}.',
  more: 'More about Rahal',
}

const ku: Localized<FactsCopy>['ku'] = {
  meta: { title: 'ڕەحاڵ بە کورتی: زانیاری سەرەکی', description: 'زانیاری کورت و ڕوون دەربارەی ڕەحاڵ: چی حجز دەکەیت، پارەدان بە دیناری عێراقی و بە قیست، eSIM ی گەشت، و چۆن پەیوەندیمان پێوە دەکەیت.' },
  title: 'ڕەحاڵ بە کورتی',
  lead: 'گرنگترین زانیارییەکان دەربارەی ڕەحاڵ بە ڕستەی کورت و ڕوون.',
  crumb: 'زانیاری سەرەکی',
  checked: 'دوایین جار ئەم زانیارییانە لە rahal.net پشکنران: {date}',
  q: {
    what: 'ڕەحاڵ چییە؟',
    book: 'چی دەتوانیت حجز بکەیت؟',
    pay: 'چۆن پارە دەدەیت؟',
    esim: 'eSIM ی ڕەحاڵ چییە؟',
    numbers: 'ڕەحاڵ بە ژمارە',
    contact: 'چۆن دەگەیتە تیمی ڕەحاڵ؟',
  },
  contactLine: 'بەغدا، عێراق. تەلەفۆن: {phone}. ئیمەیڵ: {email}.',
  more: 'زیاتر دەربارەی ڕەحاڵ',
}

export const facts: Localized<FactsCopy> = { ar, en, ku }
