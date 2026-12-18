/**
 * /services/esim copy (v4 layout, Dec 17 2026; design phase). Sources:
 * - LIVE-POST  = rahal.net/blog/what-is-rahal-esim (same locale)
 * - LIVE-SVC   = rahal.net/services/esim body (live API servicePages.esim, same locale)
 * - EDU – review = general phone settings text (Apple, Samsung, Google support); menu names differ by phone.
 * - everything else = NEW MICROCOPY – review. Plans and prices are placeholders.
 * Country names come from src/i18n/pages/home-finder.ts (the shared search).
 * FAQ entries come from src/data/faq.json (LIVE-POST) plus the two EDU entries below.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: {
    title: 'رحّال eSIM | إنترنت يسبقك إلى وجهتك', // LIVE-SVC
    description: 'شريحة رحّال eSIM: باقات إنترنت للسفر بأكثر من 190 دولة، تشتريها من موقع رحّال وتدفع بالدينار العراقي.', // NEW MICROCOPY – review (was LIVE-POST: promised calls and messages; plans are data only)
  },
  hero: {
    title: 'شنو هي شريحة رحّال eSIM؟', // LIVE-POST
    lead: 'شريحة إلكترونية مدمجة توفرلك باقات إنترنت للسفر تشتغل بأي مكان بالعالم تقريباً.', // NEW MICROCOPY – review (was LIVE-POST, data only)
  },
  // GEO answer block (Dec 17): short, self-contained facts for search and AI answers. LIVE-META = live
  // rahal.net/services/esim meta description; the rest joins LIVE-POST and LIVE-SVC sentences.
  answer: {
    title: 'شنو هي الـ eSIM وشلون تشتغل رحّال eSIM؟',
    short: 'شريحة eSIM للسفر تعمل في أكثر من 190 دولة وتُفعّل خلال دقائق، بدون شريحة مادية.', // LIVE-META
    body: [
      'الـ eSIM شريحة إلكترونية مدمجة بتلفونك، ما تحتاج قطعة بلاستيكية ولا تطلّع شريحتك الأصلية. رحّال eSIM توفرلك باقات إنترنت للسفر بأكثر من 190 دولة.', // LIVE-SVC + LIVE-POST, edited: data only
      'تشتري الباقة هنا من موقع رحّال وتدفع بالدينار العراقي بالطريقة اللي تناسبك، ومنها سوبركي (SuperQi). تمسح رمز الـ QR حتى تتثبت الشريحة بجهازك، وأول ما تهبط تفعّلها وتكون عالإنترنت. ورقمك العراقي يبقى شغّال للمكالمات.', // LIVE-POST + LIVE-SVC
    ],
    facts: [
      { label: 'التغطية', value: 'أكثر من 190 دولة' }, // LIVE-META
      { label: 'التفعيل', value: 'خلال دقائق، بدون شريحة مادية' }, // LIVE-META
      { label: 'الدفع', value: 'بالدينار العراقي، بالبطاقة أو سوبركي أو غيرها' }, // NEW MICROCOPY – review (bought on the site)
    ],
  },
  countries: {
    title: 'تغطية عالمية، باقات تناسب كل رحلة', // LIVE-SVC
    lead: 'اختار البلد وشوف الباقات المتاحة.',
    from: 'يبدأ من',
  },
  how: {
    title: 'شلون تشتغل؟',
    lead: 'تشتري الباقة قبل سفرك، وتنشّطها حين تحتاجها، وتصل وأنت متصل.', // LIVE-SVC
    steps: [
      { title: 'اختار الباقة', body: 'اختار وجهتك والباقة اللي تناسبك، وادفع بالدينار العراقي.' }, // NEW (LIVE facts)
      { title: 'تمسح رمز الـ QR', body: 'تمسح رمز الـ QR حتى تتثبت الشريحة بجهازك.' }, // LIVE-POST
      { title: 'تهبط وتتصل', body: 'أول ما تهبط طيارتك، تفعّل الشريحة وتكون عالإنترنت فوراً. ورقمك العراقي يبقى شغّال.' }, // LIVE-POST + LIVE-SVC
    ],
  },
  device: {
    title: 'تلفونك يدعم eSIM؟',
    lead: 'معظم التلفونات الحديثة تدعمها. تأكد بخطوة وحدة:', // LIVE-SVC (first half)
    items: [
      { title: 'آيفون', body: 'الإعدادات ← الخلوي. إذا لگيت «إضافة eSIM»، تلفونك يدعمها.' }, // EDU – review
      { title: 'أندرويد', body: 'الإعدادات ← الاتصالات ← مدير بطاقات SIM. إذا لگيت «إضافة eSIM»، تلفونك يدعمها.' }, // EDU – review
      { title: 'أي تلفون', body: 'اطلب ‎*#06#‎، وإذا طلع رقم EID فهو يدعمها.' }, // EDU – review
    ],
    dual: 'تلفونك يشغّل الشريحتين بنفس الوقت: رقمك العراقي للمكالمات، والـ eSIM للإنترنت بالخارج.', // LIVE-SVC
    note: 'أسماء القوائم تختلف شوية حسب نوع التلفون ونسخة النظام.', // EDU – review
    help: 'محتاج مساعدة؟',
  },
  faq: {
    title: 'أسئلة متكررة عن رحّال eSIM',
    help: 'كل الأسئلة',
    edu: [
      { q: 'شلون أعرف إذا تلفوني يدعم eSIM؟', a: 'افتح الإعدادات ← الخلوي (آيفون) أو الاتصالات ← مدير بطاقات SIM (أندرويد). إذا لگيت «إضافة eSIM»، تلفونك يدعمها. أو اطلب ‎*#06#‎ وإذا طلع رقم EID فهو يدعمها.' }, // EDU – review
      { q: 'رقمي العراقي يبقى شغّال؟', a: 'إي. تلفونك يشغّل الشريحتين بنفس الوقت: رقمك العراقي للمكالمات، والـ eSIM للإنترنت بالخارج.' }, // LIVE-SVC
    ],
  },
  ph: { image: 'صورة' },
}

export type EsimPageCopy = typeof ar

const en: Localized<EsimPageCopy>['en'] = {
  meta: { title: 'Rahal eSIM | Internet that gets there before you do', // shortened for search results (was 67 characters)
    description: 'Rahal eSIM: travel data plans in 190+ countries, bought on Rahal and paid in Iraqi dinars.' },
  hero: { title: 'What is a Rahal eSIM?', lead: 'A built-in digital SIM that gives you travel data plans that work almost anywhere in the world.' },
  answer: {
    title: 'What is an eSIM, and how does Rahal eSIM work?',
    short: 'Travel eSIM that works in 190+ countries and activates in minutes - no physical SIM needed.',
    body: [
      'An eSIM is a digital SIM built into your phone: no piece of plastic, and no need to take out your original SIM. Rahal eSIM gives you travel data plans in 190+ countries.',
      'You buy the plan right here on Rahal and pay in Iraqi dinars the way that suits you, SuperQi included. Scan the QR code to install it on your phone, then switch it on as soon as you land and you are online. Your Iraqi number keeps working for calls.',
    ],
    facts: [
      { label: 'Coverage', value: '190+ countries' },
      { label: 'Activation', value: 'In minutes, no physical SIM' },
      { label: 'Payment', value: 'In Iraqi dinars, by card, SuperQi and more' },
    ],
  },
  countries: { title: 'Global coverage, bundles for every trip', lead: 'Pick a country and see the available bundles.', from: 'From' },
  how: {
    title: 'How does it work?',
    lead: 'You buy the bundle before you fly, activate it when you need it, and land already connected.',
    steps: [
      { title: 'Pick a bundle', body: 'Choose your destination and the bundle that suits you, and pay in Iraqi dinars.' },
      { title: 'Scan the QR code', body: 'Scan the QR code to install the eSIM on your device.' },
      { title: 'Land and connect', body: 'As soon as your plane touches down, switch the eSIM on and you are online. Your Iraqi number keeps working.' },
    ],
  },
  device: {
    title: 'Does your phone support eSIM?',
    lead: 'Most recent phones do. Check in one step:',
    items: [
      { title: 'iPhone', body: 'Settings → Cellular. If you see “Add eSIM”, your phone supports it.' },
      { title: 'Android', body: 'Settings → Connections → SIM manager. If you see “Add eSIM”, your phone supports it.' },
      { title: 'Any phone', body: 'Dial *#06#. If an EID number appears, it supports eSIM.' },
    ],
    dual: 'Your phone runs both at once: your Iraqi number for calls, and the eSIM for data abroad.',
    note: 'Menu names differ a little between phones and OS versions.',
    help: 'Need help?',
  },
  faq: {
    title: 'Rahal eSIM questions',
    help: 'All questions',
    edu: [
      { q: 'How do I know if my phone supports eSIM?', a: 'Open Settings → Cellular (iPhone) or Connections → SIM manager (Android). If you see “Add eSIM”, your phone supports it. Or dial *#06#: if an EID number appears, it does.' },
      { q: 'Does my Iraqi number keep working?', a: 'Yes. Your phone runs both at once: your Iraqi number for calls, and the eSIM for data abroad.' },
    ],
  },
  ph: { image: 'Image' },
}

const ku: Localized<EsimPageCopy>['ku'] = {
  meta: { title: 'eSIM ی ڕەحاڵ | ئینتەرنێتێک کە پێش تۆ دەگاتە شوێنەکەت', description: 'eSIM ی ڕەحاڵ: پاکێجی ئینتەرنێتی گەشت لە زیاتر لە 190 وڵات، لە ماڵپەڕی ڕەحاڵ دەیکڕیت و بە دیناری عێراقی پارە دەدەیت.' },
  hero: { title: 'eSIM ی ڕەحاڵ چییە؟', lead: 'سیمکارتێکی ئەلیکترۆنی چەسپاوە کە پاکێجی ئینتەرنێتی گەشتت بۆ دابین دەکات و لە نزیکەی هەر شوێنێکی جیهاندا کار دەکات.' },
  // Kurdish answer: draft for review (Q20), built from the Kurdish LIVE-SVC and hero strings above.
  answer: {
    title: 'eSIM چییە و eSIM ی ڕەحاڵ چۆن کار دەکات؟',
    short: 'eSIM ی گەشت کە لە زیاتر لە 190 وڵات کار دەکات و لە چەند خولەکێکدا چالاک دەبێت، بەبێ سیمکارتی پلاستیک.',
    body: [
      'eSIM سیمکارتێکی ئەلیکترۆنییە کە لە ناو مۆبایلەکەت چەسپاوە و پێویستی بە پارچەیەکی پلاستیکی نییە. eSIM ی ڕەحاڵ پاکێجی ئینتەرنێتی گەشتت لە زیاتر لە 190 وڵات بۆ دابین دەکات.',
      'پاکێجەکە لێرە لە ماڵپەڕی ڕەحاڵ دەکڕیت و بە دیناری عێراقی بەو ڕێگایەی بۆت گونجاوە پارە دەدەیت، SuperQi ـیش لەوانە. کۆدی QR سکان دەکەیت بۆ دامەزراندنی لەسەر مۆبایلەکەت، و کاتی گەیشتن چالاکی دەکەیت. ژمارە عێراقییەکەت بۆ پەیوەندی کار دەکات.',
    ],
    facts: [
      { label: 'داپۆشین', value: 'زیاتر لە 190 وڵات' },
      { label: 'چالاککردن', value: 'لە چەند خولەکێکدا، بێ سیمکارتی پلاستیک' },
      { label: 'پارەدان', value: 'بە دیناری عێراقی، بە کارت، SuperQi و هیتر' },
    ],
  },
  countries: { title: 'داپۆشینی جیهانی، پاکێج بۆ هەموو گەشتێک', lead: 'وڵاتێک هەڵبژێرە و پاکێجە بەردەستەکان ببینە.', from: 'لە' },
  how: {
    title: 'چۆن کار دەکات؟',
    lead: 'پاکێجەکە پێش فڕین دەکڕیت، کاتێک پێویستت بوو چالاکی دەکەیت، و بە پەیوەندییەوە دادەبەزیت.',
    steps: [
      { title: 'پاکێج هەڵبژێرە', body: 'شوێنەکەت و ئەو پاکێجەی لەگەڵت دەگونجێت هەڵبژێرە، و بە دیناری عێراقی پارە بدە.' },
      { title: 'کۆدی QR سکان بکە', body: 'کۆدی QR سکان دەکەیت بۆ دامەزراندنی سیمکارتەکە لەسەر ئامێرەکەت.' },
      { title: 'دابەزە و پەیوەست بە', body: 'هەر کە فڕۆکەکەت نیشتەوە، سیمکارتەکە چالاک بکە و ڕاستەوخۆ سەرهێڵ بە. ژمارە عێراقییەکەت کار دەکات.' },
    ],
  },
  device: {
    title: 'مۆبایلەکەت پشتگیری eSIM دەکات؟',
    lead: 'زۆربەی مۆبایلە نوێیەکان دەیکەن. بە یەک هەنگاو دڵنیابە:',
    items: [
      { title: 'ئایفۆن', body: 'ڕێکخستنەکان ← داتای مۆبایل. ئەگەر «زیادکردنی eSIM» ـت بینی، پشتگیری دەکات.' },
      { title: 'ئەندرۆید', body: 'ڕێکخستنەکان ← پەیوەندییەکان ← بەڕێوەبەری SIM. ئەگەر «زیادکردنی eSIM» ـت بینی، پشتگیری دەکات.' },
      { title: 'هەر مۆبایلێک', body: '‎*#06#‎ لێبدە. ئەگەر ژمارەی EID دەرکەوت، پشتگیری دەکات.' },
    ],
    dual: 'مۆبایلەکەت هەردووکیان پێکەوە کار پێدەکات: ژمارە عێراقییەکەت بۆ پەیوەندی، و eSIM بۆ ئینتەرنێت لە دەرەوە.',
    note: 'ناوی لیستەکان کەمێک بەپێی جۆری مۆبایل و وەشانی سیستەم جیاوازە.',
    help: 'یارمەتیت پێویستە؟',
  },
  faq: {
    title: 'پرسیارەکان دەربارەی eSIM ی ڕەحاڵ',
    help: 'هەموو پرسیارەکان',
    edu: [
      { q: 'چۆن بزانم مۆبایلەکەم پشتگیری eSIM دەکات؟', a: 'ڕێکخستنەکان ← داتای مۆبایل (ئایفۆن) یان پەیوەندییەکان ← بەڕێوەبەری SIM (ئەندرۆید). ئەگەر «زیادکردنی eSIM» ـت بینی، پشتگیری دەکات. یان ‎*#06#‎ لێبدە: ئەگەر ژمارەی EID دەرکەوت، پشتگیری دەکات.' },
      { q: 'ژمارە عێراقییەکەم کار دەکات؟', a: 'بەڵێ. مۆبایلەکەت هەردووکیان پێکەوە کار پێدەکات: ژمارە عێراقییەکەت بۆ پەیوەندی، و eSIM بۆ ئینتەرنێت لە دەرەوە.' },
    ],
  },
  ph: { image: 'وێنە' },
}

export const esimPage: Localized<EsimPageCopy> = { ar, en, ku }
