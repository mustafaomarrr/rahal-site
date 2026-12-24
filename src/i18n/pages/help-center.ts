/**
 * Help centre copy (Dec 17). The page title, lead and contact lines stay in company.ts (`help`); article answers come
 * from src/data/faq.json and live page copy (src/lib/help.ts). Everything here is NEW MICROCOPY – review.
 * Kurdish: drafts, need review by a Sorani speaker (Q20).
 */
import { bookingsName } from '../../data/bookings-name'
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: { title: 'مركز المساعدة | رحّال', description: 'دوّر على جواب سؤالك عن الطيران والفنادق وeSIM والدفع والأقساط وحجوزاتك، أو تواصل ويا فريق رحّال.' },
  title: 'شلون نكدر نساعدك؟',
  search: {
    label: 'دوّر بمركز المساعدة',
    placeholder: 'مثلاً: الأقساط، تفعيل eSIM، تعديل الحجز',
    clear: 'امسح البحث',
    count: 'النتائج',
    none: 'ما لكينا جواب لهذا البحث. جرّب كلمة ثانية، أو تواصل ويانا.',
    hint: 'اكتب كلمة أو أكثر',
  },
  topicsTitle: 'تصفّح حسب الموضوع',
  topics: { flights: 'الطيران', hotels: 'الفنادق', esim: 'eSIM', payments: 'الدفع وأقساطي', bookings: bookingsName.ar, account: 'الحساب وعن رحّال' },
  topicLines: {
    flights: 'الحجز والوثائق',
    hotels: 'اختيار الفندق والدفع',
    esim: 'الشراء والتفعيل',
    payments: 'طرق الدفع والأقساط',
    bookings: 'التعديل والاسترداد والطوارئ',
    account: 'عن رحّال والدعم والشراكة',
  },
  articles: 'مقالات',
  popular: 'الأكثر قراءة',
  article: {
    helpful: 'هل فادك هذا الجواب؟',
    yes: 'إي',
    no: 'لا',
    thanks: 'شكراً على رأيك.',
    sorry: 'آسفين إن الجواب ما كفّى. فريقنا يكدر يساعدك.',
    local: 'اختيارك ينحفظ على هذا الجهاز بس.',
    related: 'مقالات ذات صلة',
    more: 'كل مقالات {topic}',
    back: 'رجوع لمركز المساعدة',
    still: 'بعدك تحتاج مساعدة؟',
    fromPost: 'هذا الجواب من مقالنا، اقراه كامل',
  },
  topicCta: {
    flights: 'دوّر على رحلة',
    hotels: 'دوّر على فندق',
    esim: 'شوف باقات eSIM',
    payments: 'شوف الدفع والأقساط',
    bookings: `روح ل${bookingsName.ar}`,
    account: 'تعرّف على رحّال',
  },
  // Questions for the articles built from live page copy (src/lib/help.ts)
  questions: {
    pickHotel: 'شلون أختار الفندق المناسب؟',
    hotelInstalments: 'أكدر أدفع حجز الفندق بالأقساط؟',
    aqsatiHow: 'شلون تشتغل الأقساط بدون فوائد؟',
    aqsatiWho: 'منو يكدر يدفع بالأقساط؟',
    aqsatiCancel: 'أكدر ألغي حجز مدفوع بالأقساط؟',
  },
}

export type HelpCenterCopy = typeof ar

const en: Localized<HelpCenterCopy>['en'] = {
  meta: { title: 'Help centre | Rahal', description: 'Find answers about flights, hotels, eSIM, payments and instalments, and your bookings, or contact the Rahal team.' },
  title: 'How can we help?',
  search: {
    label: 'Search the help centre',
    placeholder: 'For example: instalments, activate eSIM, change a booking',
    clear: 'Clear search',
    count: 'Results',
    none: 'We found no answer for this search. Try another word, or contact us.',
    hint: 'Type a word or more',
  },
  topicsTitle: 'Browse by topic',
  topics: { flights: 'Flights', hotels: 'Hotels', esim: 'eSIM', payments: 'Payments and Aqsati', bookings: bookingsName.en, account: 'Account and Rahal' },
  topicLines: {
    flights: 'Booking and documents',
    hotels: 'Choosing a hotel and paying',
    esim: 'Buying and activating',
    payments: 'Ways to pay and instalments',
    bookings: 'Changes, refunds and emergencies',
    account: 'About Rahal, support and partners',
  },
  articles: 'articles',
  popular: 'Most read',
  article: {
    helpful: 'Was this helpful?',
    yes: 'Yes',
    no: 'No',
    thanks: 'Thanks for telling us.',
    sorry: 'Sorry this didn’t answer it. Our team can help.',
    local: 'Your answer is kept on this device only.',
    related: 'Related articles',
    more: 'All {topic} articles',
    back: 'Back to the help centre',
    still: 'Still need help?',
    fromPost: 'This answer comes from our article. Read it in full',
  },
  topicCta: {
    flights: 'Search flights',
    hotels: 'Search hotels',
    esim: 'See eSIM plans',
    payments: 'See payments and instalments',
    bookings: `Go to ${bookingsName.en}`,
    account: 'About Rahal',
  },
  questions: {
    pickHotel: 'How do I choose the right hotel?',
    hotelInstalments: 'Can I pay for a hotel in instalments?',
    aqsatiHow: 'How do interest-free instalments work?',
    aqsatiWho: 'Who can pay in instalments?',
    aqsatiCancel: 'Can I cancel a booking paid in instalments?',
  },
}

// Kurdish: drafts for review.
const ku: Localized<HelpCenterCopy>['ku'] = {
  meta: { title: 'ناوەندی یارمەتی | ڕەحاڵ', description: 'وەڵامی پرسیارەکانت دەربارەی فڕین، هوتێل، eSIM، پارەدان و قیست و حجزەکانت بدۆزەوە، یان پەیوەندی بە تیمی ڕەحاڵەوە بکە.' },
  title: 'چۆن یارمەتیت بدەین؟',
  search: {
    label: 'لە ناوەندی یارمەتیدا بگەڕێ',
    placeholder: 'بۆ نموونە: قیست، چالاککردنی eSIM، گۆڕینی حجز',
    clear: 'گەڕانەکە بسڕەوە',
    count: 'ئەنجامەکان',
    none: 'وەڵامێکمان بۆ ئەم گەڕانە نەدۆزییەوە. وشەیەکی تر تاقی بکەرەوە، یان پەیوەندیمان پێوە بکە.',
    hint: 'وشەیەک یان زیاتر بنووسە',
  },
  topicsTitle: 'بەپێی بابەت بگەڕێ',
  topics: { flights: 'فڕین', hotels: 'هوتێل', esim: 'eSIM', payments: 'پارەدان و قیست', bookings: bookingsName.ku, account: 'هەژمار و ڕەحاڵ' },
  topicLines: {
    flights: 'حجز و بەڵگەنامەکان',
    hotels: 'هەڵبژاردنی هوتێل و پارەدان',
    esim: 'کڕین و چالاککردن',
    payments: 'ڕێگاکانی پارەدان و قیست',
    bookings: 'گۆڕین، گەڕاندنەوەی پارە و فریاکەوتن',
    account: 'دەربارەی ڕەحاڵ، پشتگیری و هاوبەشی',
  },
  articles: 'وتار',
  popular: 'زۆرترین خوێندراو',
  article: {
    helpful: 'ئەم وەڵامە سوودی هەبوو؟',
    yes: 'بەڵێ',
    no: 'نەخێر',
    thanks: 'سوپاس بۆ ڕاکەت.',
    sorry: 'ببورە کە وەڵامەکە بەس نەبوو. تیمەکەمان دەتوانێت یارمەتیت بدات.',
    local: 'هەڵبژاردنەکەت تەنها لەسەر ئەم ئامێرە هەڵدەگیرێت.',
    related: 'وتاری پەیوەندیدار',
    more: 'هەموو وتارەکانی {topic}',
    back: 'گەڕانەوە بۆ ناوەندی یارمەتی',
    still: 'هێشتا پێویستت بە یارمەتییە؟',
    fromPost: 'ئەم وەڵامە لە وتارەکەمانەوەیە، بە تەواوی بیخوێنەوە',
  },
  topicCta: {
    flights: 'بەدوای گەشتدا بگەڕێ',
    hotels: 'بەدوای هوتێلدا بگەڕێ',
    esim: 'پاکێجەکانی eSIM ببینە',
    payments: 'پارەدان و قیست ببینە',
    bookings: `بڕۆ بۆ ${bookingsName.ku}`,
    account: 'ڕەحاڵ بناسە',
  },
  questions: {
    pickHotel: 'چۆن هوتێلی گونجاو هەڵبژێرم؟',
    hotelInstalments: 'دەتوانم پارەی هوتێل بە قیست بدەم؟',
    aqsatiHow: 'قیستی بێ سوود چۆن کار دەکات؟',
    aqsatiWho: 'کێ دەتوانێت بە قیست پارە بدات؟',
    aqsatiCancel: 'دەتوانم حجزێک هەڵبوەشێنمەوە کە بە قیست پارەم داوە؟',
  },
}

export const helpCenter: Localized<HelpCenterCopy> = { ar, en, ku }
