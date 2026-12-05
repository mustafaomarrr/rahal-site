/**
 * /services/esim copy (V2 §8 eSIM structure). Sources:
 * - LIVE-POST  = rahal.net/blog/what-is-rahal-esim (same locale)
 * - LIVE-SVC   = rahal.net/services/esim body (live API servicePages.esim, same locale)
 * - EDU – review = educational text from manufacturer documentation (Apple, Samsung, Google support);
 *   OS menu names are approximate and differ between phones and OS versions.
 * - everything else = NEW MICROCOPY – review.
 * The checker copy lives in src/i18n/esim.ts; FAQ entries come from src/data/faq.json (LIVE-POST).
 */
import type { Localized } from '../../lib/i18n'

type Step = { text: string; ui?: string; screen: 'list' | 'qr' | 'code' | 'done' }

const ar = {
  meta: {
    title: 'رحّال eSIM | إنترنت يسبقك إلى وجهتك', // LIVE-SVC title + desc
    description: 'شريحة رحّال eSIM: باقات إنترنت ومكالمات ورسائل دولية بأكثر من 190 دولة، تشتريها من تطبيق سوبركي وتدفع بالدينار العراقي.', // composed from LIVE-POST + LIVE home stat
  },
  hero: {
    eyebrow: 'رحّال eSIM', // LIVE
    title: 'شنو هي شريحة رحّال eSIM؟', // LIVE-POST h2
    lead: 'شريحة إلكترونية مدمجة توفرلك باقات إنترنت ومكالمات ورسائل دولية تشتغل بأي مكان بالعالم تقريباً.', // LIVE-POST
    stat: '190+', // LIVE (home)
    statLabel: 'دولة', // LIVE
    check: 'تأكد من تلفونك',
    get: 'اشتريها بالتطبيق',
    dualTitle: 'تلفونك يشغّل الشريحتين بنفس الوقت', // LIVE-SVC (shortened)
    iraqi: 'رقمك العراقي للمكالمات', // LIVE-SVC
    esim: 'eSIM للإنترنت بالخارج', // LIVE-SVC
  },
  how: {
    chapter: 'شلون تشتغل؟',
    title: 'شلون تشتغل؟', // BRIEF
    lead: 'تشتري الباقة قبل سفرك، وتنشّطها حين تحتاجها، وتصل وأنت متصل.', // LIVE-SVC
    beats: [
      { title: 'شريحة بدون شريحة', body: 'الـ eSIM شريحة اتصال مدمجة في هاتفك، ما تحتاج قطعة بلاستيكية.' }, // LIVE-SVC
      { title: 'تشتريها قبل ما تسافر', body: 'تختار وجهتك والباقة اللي تناسبك من داخل سوبركي، وتدفع بالدينار العراقي.' }, // LIVE-SVC + LIVE-POST
      { title: 'تمسح رمز الـ QR', body: 'تمسح رمز الـ QR حتى تتثبت الشريحة بجهازك.' }, // LIVE-POST
      { title: 'تهبط وتتصل', body: 'أول ما تهبط طيارتك، تفعّل الشريحة وتكون عالإنترنت فوراً. ورقمك العراقي يبقى شغّال.' }, // LIVE-POST + LIVE-SVC
    ],
    progress: 'الخطوة',
  },
  why: {
    chapter: 'ليش رحّال',
    title: 'ليش تختار رحّال eSIM لسفرتك الجاية؟', // LIVE-POST
    items: [
      { title: 'موجودة داخل تطبيق سوبركي', body: 'تكدر تحصل على الشريحة بضغطة زر وحدة من داخل التطبيق اللي تستخدمه يومياً.' }, // LIVE-POST
      { title: 'الدفع بالدينار العراقي', body: 'كل الباقات والأسعار معروضة وتدفعها بالدينار العراقي بكل سهولة.' }, // LIVE-POST
      { title: 'تفعيل فوري من تهبط الطيارة', body: 'أول ما توصل وتهبط طيارتك بالمطار، تكدر تفعّل الشريحة وتكون عالإنترنت فوراً.' }, // LIVE-POST
      { title: 'متابعة الصرف وإعادة الشحن', body: 'تكدر تعرف شوكت حتخلص باقتك، وتجددها أو تزيد رصيدها بكل سهولة من تلفونك.' }, // LIVE-POST
      { title: 'باقات متكاملة', body: 'الشغلة مو بس إنترنت، بهواية باقات اكو اتصال ورسائل همين حتى تبقى متواصل ويه أهلك.' }, // LIVE-POST
    ],
    human: 'وإذا واجهتك أي مشكلة بالتفعيل، فريق رحّال موجود. مو روبوت، إنسان يجاوبك.', // LIVE-SVC (dialect pass)
    labels: { app: 'رحّال', iqd: 'د.ع', topup: 'اشحن', calls: 'مكالمات', sms: 'رسائل', data: 'إنترنت', used: 'مستخدم' },
  },
  buy: {
    chapter: 'قبل الإقلاع',
    title: 'أربع خطوات قبل الإقلاع', // LIVE-SVC
    steps: [
      'تأكّد أن تلفونك يدعم الـ eSIM. معظم التلفونات الحديثة تدعمها.', // LIVE-SVC
      'افتح تطبيق SuperQi وادخل على رحّال eSIM.', // LIVE-SVC
      'اختر وجهتك والباقة اللي تناسبك من حيث الحجم والمدة.', // LIVE-SVC
      'أكمل الدفع من التطبيق وتوصلك تفاصيل التفعيل فوراً.', // LIVE-SVC
    ],
    note: 'هذا كل شيء. لا طوابير بالمطار، ولا دوخة تدوّر على محلات شرائح.', // LIVE-SVC (dialect pass)
    checkCta: 'تأكد من تلفونك',
  },
  checker: { chapter: 'تلفونك' },
  install: {
    chapter: 'التثبيت',
    title: 'شلون تثبّتها على تلفونك',
    lead: 'بعد الدفع توصلك تفاصيل التفعيل. هاي الخطوات العامة حسب نوع تلفونك.', // EDU – review
    devices: { ios: 'آيفون', android: 'أندرويد' },
    methods: { qr: 'بمسح رمز QR', manual: 'يدوياً' },
    methodsLabel: 'طريقة التثبيت',
    devicesLabel: 'نوع التلفون',
    screenLabel: 'واجهة توضيحية',
    codeFields: { smdp: 'عنوان SM-DP+', code: 'رمز التفعيل' },
    ios: {
      qr: [
        { text: 'افتح الإعدادات وادخل على «الخلوي».', ui: 'الخلوي', screen: 'list' },
        { text: 'اضغط «إضافة eSIM».', ui: 'إضافة eSIM', screen: 'list' },
        { text: 'اختر «استخدام رمز QR» وامسح الرمز اللي وصلك.', screen: 'qr' },
        { text: 'من توصل، شغّل البيانات على خط الـ eSIM وخلّي رقمك العراقي للمكالمات.', screen: 'done' },
      ] as Step[],
      manual: [
        { text: 'افتح الإعدادات وادخل على «الخلوي».', ui: 'الخلوي', screen: 'list' },
        { text: 'اضغط «إضافة eSIM» ثم «استخدام رمز QR».', ui: 'إضافة eSIM', screen: 'list' },
        { text: 'اختر «إدخال التفاصيل يدوياً» واكتب عنوان SM-DP+ ورمز التفعيل.', screen: 'code' },
        { text: 'من توصل، شغّل البيانات على خط الـ eSIM.', screen: 'done' },
      ] as Step[],
    },
    android: {
      qr: [
        { text: 'افتح الإعدادات وادخل على «الاتصالات» أو «الشبكة والإنترنت».', ui: 'الاتصالات', screen: 'list' },
        { text: 'ادخل على «مدير بطاقات SIM» واضغط «إضافة eSIM».', ui: 'إضافة eSIM', screen: 'list' },
        { text: 'اختر «مسح رمز QR» وامسح الرمز اللي وصلك.', screen: 'qr' },
        { text: 'من توصل، فعّل خط الـ eSIM للبيانات.', screen: 'done' },
      ] as Step[],
      manual: [
        { text: 'افتح الإعدادات وادخل على «الاتصالات» أو «الشبكة والإنترنت».', ui: 'الاتصالات', screen: 'list' },
        { text: 'ادخل على «مدير بطاقات SIM» واضغط «إضافة eSIM».', ui: 'إضافة eSIM', screen: 'list' },
        { text: 'اختر «إدخال رمز التفعيل» واكتب الرمز اللي وصلك.', screen: 'code' },
        { text: 'من توصل، فعّل خط الـ eSIM للبيانات.', screen: 'done' },
      ] as Step[],
    },
    note: 'أسماء القوائم تختلف شوية حسب نوع التلفون ونسخة النظام.', // EDU – review
  },
  coverage: {
    chapter: 'التغطية',
    title: 'تغطية عالمية، باقات تناسب كل رحلة', // LIVE-SVC
    lead: 'سواء مسافر لتركيا، الإمارات، إيران، السعودية، أوروبا أو أقاصي آسيا، اكو باقة تناسب مدة رحلتك.', // LIVE-SVC (dialect pass)
    label: 'وين مسافر؟',
    placeholder: 'اكتب اسم البلد',
    popular: 'وجهات مشهورة',
    resultLead: 'رحّال eSIM تشتغل بأكثر من 190 دولة.', // LIVE stat
    result: 'تأكد من باقات هالبلد وأسعارها داخل التطبيق.', // honest state (§5.5: per-country data is TODO_DATA)
    cta: 'شوف الباقات بالتطبيق',
    none: 'ما لگينا هالبلد. جرّب اسم ثاني، أو شوف كل الوجهات بالتطبيق.',
    clear: 'امسح',
  },
  compare: {
    chapter: 'المقارنة',
    title: 'الشريحة العادية ولا eSIM؟', // EDU – review
    cols: { what: 'المقارنة', sim: 'الشريحة العادية', esim: 'رحّال eSIM' },
    rows: [
      { what: 'شنو هي', sim: 'قطعة بلاستيك تنحط بالتلفون', esim: 'مدمجة بالتلفون، بدون قطعة' },
      { what: 'منين تشتريها', sim: 'من محل بالمطار أو بالبلد', esim: 'من سوبركي قبل ما تسافر' },
      { what: 'التثبيت', sim: 'تطلع شريحتك وتبدّلها', esim: 'تمسح رمز QR' },
      { what: 'رقمك العراقي', sim: 'يطفى لأن شلت الشريحة', esim: 'يبقى شغّال ويّاها' },
      { what: 'الدفع', sim: 'بعملة البلد', esim: 'بالدينار العراقي' },
    ],
    note: 'معلومات عامة للتوضيح.',
  },
  faq: {
    chapter: 'أسئلة',
    title: 'أسئلة متكررة عن رحّال eSIM',
    edu: [
      { q: 'شلون أعرف إذا تلفوني يدعم eSIM؟', a: 'افتح الإعدادات ← الخلوي (آيفون) أو الاتصالات ← مدير بطاقات SIM (أندرويد). إذا لگيت «إضافة eSIM»، تلفونك يدعمها. أو اطلب ‎*#06#‎ وإذا طلع رقم EID فهو يدعمها.' }, // EDU – review
      { q: 'رقمي العراقي يبقى شغّال؟', a: 'إي. تلفونك يشغّل الشريحتين بنفس الوقت: رقمك العراقي للمكالمات، والـ eSIM للإنترنت بالخارج.' }, // LIVE-SVC
    ],
  },
  band: {
    title: 'السفر يبدأ بخطوة. الاتصال ما لازم يكون العقبة الأولى', // LIVE-SVC (dialect pass)
    body: 'رحّال eSIM. متصل من اللحظة الأولى.', // LIVE-SVC
  },
}

export type EsimPageCopy = typeof ar

const en: Localized<EsimPageCopy>['en'] = {
  meta: { title: 'Rahal eSIM | Internet that reaches your destination before you do', description: 'Rahal eSIM: international data, call and messaging bundles in 190+ countries. Buy it in the SuperQi app and pay in Iraqi dinars.' },
  hero: {
    eyebrow: 'Rahal eSIM', title: 'What is a Rahal eSIM?',
    lead: 'A built-in digital SIM that gives you international data, call and messaging bundles that work almost anywhere in the world.',
    statLabel: 'countries', check: 'Check my phone', get: 'Get it in the app',
    dualTitle: 'Your phone runs both at once', iraqi: 'Your Iraqi number for calls', esim: 'eSIM for data abroad',
  },
  how: {
    chapter: 'How it works', title: 'How does it work?', lead: 'You buy the bundle before you fly, activate it when you need it, and land already connected.',
    beats: [
      { title: 'A SIM without a SIM', body: 'An eSIM is a connection chip built into your phone. No piece of plastic.' },
      { title: 'Buy it before you fly', body: 'Choose your destination and bundle inside SuperQi, and pay in Iraqi dinars.' },
      { title: 'Scan the QR code', body: 'Scan the QR code to install the eSIM on your device.' },
      { title: 'Land and connect', body: 'As soon as your plane touches down, switch the eSIM on and you are online. Your Iraqi number keeps working.' },
    ],
    progress: 'Step',
  },
  why: {
    chapter: 'Why Rahal', title: 'Why choose a Rahal eSIM for your next trip?',
    items: [
      { title: 'It is inside the SuperQi app', body: 'Get the eSIM in one tap, from the app you already use every day.' },
      { title: 'You pay in Iraqi dinars', body: 'Every bundle and price is shown and paid in IQD, with no currency conversion to worry about.' },
      { title: 'Instant activation when you land', body: 'As soon as your plane touches down, switch the eSIM on and you are online straight away.' },
      { title: 'Track usage and top up', body: 'See when your bundle is about to run out, then renew it or add credit from your phone.' },
      { title: 'Complete bundles', body: 'It is not only data. Many bundles include calls and messaging too.' },
    ],
    human: 'And if anything goes wrong with activation, the Rahal team is there. Not a bot. A person who answers you.',
    labels: { app: 'Rahal', iqd: 'IQD', topup: 'Top up', calls: 'Calls', sms: 'SMS', data: 'Data', used: 'used' },
  },
  buy: {
    chapter: 'Before takeoff', title: 'Four steps before takeoff',
    steps: ['Check that your phone supports eSIM. Most recent phones do.', 'Open the SuperQi app and go to Rahal eSIM.', 'Choose your destination and the bundle that suits you for size and duration.', 'Complete the payment in the app and your activation details arrive straight away.'],
    note: 'That is all of it. No queues at the airport, no hunting for a SIM shop.', checkCta: 'Check my phone',
  },
  checker: { chapter: 'Your phone' },
  install: {
    chapter: 'Install', title: 'How to install it on your phone', lead: 'After you pay, your activation details arrive. These are the general steps for your type of phone.',
    devices: { ios: 'iPhone', android: 'Android' }, methods: { qr: 'Scan a QR code', manual: 'Manually' }, methodsLabel: 'Install method', devicesLabel: 'Phone type', screenLabel: 'Illustrative screen',
    codeFields: { smdp: 'SM-DP+ address', code: 'Activation code' },
    ios: {
      qr: [
        { text: 'Open Settings and go to “Cellular”.', ui: 'Cellular', screen: 'list' },
        { text: 'Tap “Add eSIM”.', ui: 'Add eSIM', screen: 'list' },
        { text: 'Choose “Use QR Code” and scan the code you received.', screen: 'qr' },
        { text: 'When you land, turn on data for the eSIM line and keep your Iraqi number for calls.', screen: 'done' },
      ],
      manual: [
        { text: 'Open Settings and go to “Cellular”.', ui: 'Cellular', screen: 'list' },
        { text: 'Tap “Add eSIM”, then “Use QR Code”.', ui: 'Add eSIM', screen: 'list' },
        { text: 'Choose “Enter Details Manually” and type the SM-DP+ address and activation code.', screen: 'code' },
        { text: 'When you land, turn on data for the eSIM line.', screen: 'done' },
      ],
    },
    android: {
      qr: [
        { text: 'Open Settings and go to “Connections” or “Network & internet”.', ui: 'Connections', screen: 'list' },
        { text: 'Open “SIM manager” and tap “Add eSIM”.', ui: 'Add eSIM', screen: 'list' },
        { text: 'Choose “Scan QR code” and scan the code you received.', screen: 'qr' },
        { text: 'When you land, switch the eSIM line on for data.', screen: 'done' },
      ],
      manual: [
        { text: 'Open Settings and go to “Connections” or “Network & internet”.', ui: 'Connections', screen: 'list' },
        { text: 'Open “SIM manager” and tap “Add eSIM”.', ui: 'Add eSIM', screen: 'list' },
        { text: 'Choose “Enter activation code” and type the code you received.', screen: 'code' },
        { text: 'When you land, switch the eSIM line on for data.', screen: 'done' },
      ],
    },
    note: 'Menu names differ a little between phones and OS versions.',
  },
  coverage: {
    chapter: 'Coverage', title: 'Global coverage, bundles for every trip',
    lead: 'Whether you are travelling to Turkey, the UAE, Iran, Saudi Arabia, Europe or the far side of Asia, there is a bundle that fits how long you are going.',
    label: 'Where are you going?', placeholder: 'Type a country', popular: 'Popular destinations',
    resultLead: 'Rahal eSIM works in 190+ countries.', result: 'Check the bundles and prices for this country in the app.', cta: 'See bundles in the app',
    none: 'We couldn’t find that country. Try another name, or see every destination in the app.', clear: 'Clear',
  },
  compare: {
    chapter: 'Compare', title: 'Regular SIM or eSIM?', cols: { what: 'Compare', sim: 'Regular SIM', esim: 'Rahal eSIM' },
    rows: [
      { what: 'What it is', sim: 'A plastic card in your phone', esim: 'Built into your phone, no card' },
      { what: 'Where you buy it', sim: 'A shop at the airport or abroad', esim: 'In SuperQi, before you fly' },
      { what: 'Installing', sim: 'Take your SIM out and swap', esim: 'Scan a QR code' },
      { what: 'Your Iraqi number', sim: 'Off, because the SIM is out', esim: 'Keeps working alongside it' },
      { what: 'Paying', sim: 'In local currency', esim: 'In Iraqi dinars' },
    ],
    note: 'General information for illustration.',
  },
  faq: {
    chapter: 'Questions', title: 'Rahal eSIM questions',
    edu: [
      { q: 'How do I know if my phone supports eSIM?', a: 'Open Settings → Cellular (iPhone) or Connections → SIM manager (Android). If you see “Add eSIM”, your phone supports it. Or dial *#06#: if an EID number appears, it does.' },
      { q: 'Does my Iraqi number keep working?', a: 'Yes. Your phone runs both at once: your Iraqi number for calls, and the eSIM for data abroad.' },
    ],
  },
  band: { title: 'Travel starts with a step. Staying connected should not be the first obstacle', body: 'Rahal eSIM. Connected from the very first moment.' },
}

const ku: Localized<EsimPageCopy>['ku'] = {
  meta: { title: 'eSIM ی ڕەحاڵ | ئینتەرنێتێک کە پێش تۆ دەگاتە شوێنەکەت', description: 'eSIM ی ڕەحاڵ: پاکێجی ئینتەرنێت و پەیوەندی و نامەی نێودەوڵەتی لە زیاتر لە 190 وڵات. لە ئەپی SuperQi بیکڕە و بە دیناری عێراقی پارە بدە.' },
  hero: {
    eyebrow: 'eSIM ی ڕەحاڵ', title: 'eSIM ی ڕەحاڵ چییە؟',
    lead: 'سیمکارتێکی ئەلیکترۆنی چەسپاوە کە پاکێجی ئینتەرنێت و پەیوەندی و نامەی نێودەوڵەتیت بۆ دابین دەکات و لە نزیکەی هەر شوێنێکی جیهاندا کار دەکات.',
    statLabel: 'وڵات', check: 'مۆبایلەکەم بپشکنە', get: 'لە ئەپەکە بیکڕە',
    dualTitle: 'مۆبایلەکەت هەردووکیان پێکەوە کار پێدەکات', iraqi: 'ژمارە عێراقییەکەت بۆ پەیوەندی', esim: 'eSIM بۆ ئینتەرنێت لە دەرەوە',
  },
  how: {
    chapter: 'چۆن کار دەکات', title: 'چۆن کار دەکات؟', lead: 'پاکێجەکە پێش فڕین دەکڕیت، کاتێک پێویستت بوو چالاکی دەکەیت، و بە پەیوەندییەوە دادەبەزیت.',
    beats: [
      { title: 'سیمکارتێک بەبێ سیمکارت', body: 'eSIM چیپێکی پەیوەندییە کە لە ناو مۆبایلەکەت چەسپاوە، پێویستی بە پارچەی پلاستیک نییە.' },
      { title: 'پێش گەشت بیکڕە', body: 'شوێنەکەت و پاکێجەکە لە ناو SuperQi هەڵبژێرە و بە دیناری عێراقی پارە بدە.' },
      { title: 'کۆدی QR سکان بکە', body: 'کۆدی QR سکان دەکەیت بۆ دامەزراندنی سیمکارتەکە لەسەر ئامێرەکەت.' },
      { title: 'دابەزە و پەیوەست بە', body: 'هەر کە فڕۆکەکەت نیشتەوە، سیمکارتەکە چالاک بکە و ڕاستەوخۆ سەرهێڵ بە. ژمارە عێراقییەکەت کار دەکات.' },
    ],
    progress: 'هەنگاو',
  },
  why: {
    chapter: 'بۆچی ڕەحاڵ', title: 'بۆچی eSIM ی ڕەحاڵ بۆ گەشتی داهاتووت هەڵبژێریت؟',
    items: [
      { title: 'لە ناو ئەپی SuperQi دایە', body: 'بە یەک کرتە لە ناو ئەو ئەپەی ڕۆژانە بەکاری دەهێنیت سیمکارتەکە وەردەگریت.' },
      { title: 'پارەدان بە دیناری عێراقی', body: 'هەموو پاکێج و نرخەکان بە دیناری عێراقی پیشان دەدرێن و بە ئاسانی پارەیان دەدەیت.' },
      { title: 'چالاککردنی دەستبەجێ کاتی نیشتنەوە', body: 'هەر کە فڕۆکەکەت نیشتەوە، دەتوانیت سیمکارتەکە چالاک بکەیت و ڕاستەوخۆ سەرهێڵ بیت.' },
      { title: 'بەدواداچوونی خەرجکردن و پڕکردنەوە', body: 'دەزانیت پاکێجەکەت کەی تەواو دەبێت، و بە ئاسانی نوێی دەکەیتەوە یان باڵانسی بۆ زیاد دەکەیت.' },
      { title: 'پاکێجی تەواو', body: 'تەنها ئینتەرنێت نییە، زۆرێک لە پاکێجەکان پەیوەندی و نامەشیان تێدایە.' },
    ],
    human: 'ئەگەر کێشەیەکت لە چالاککردندا ڕوویدا، تیمی ڕەحاڵ لەوێیە. بۆتێک نییە. مرۆڤێکە کە وەڵامت دەداتەوە.',
    labels: { app: 'ڕەحاڵ', iqd: 'د.ع', topup: 'پڕکردنەوە', calls: 'پەیوەندی', sms: 'نامە', data: 'ئینتەرنێت', used: 'بەکارهاتوو' },
  },
  buy: {
    chapter: 'پێش فڕین', title: 'چوار هەنگاو پێش فڕین',
    steps: ['دڵنیابە مۆبایلەکەت پشتگیری eSIM دەکات. زۆربەی مۆبایلە نوێیەکان دەیکەن.', 'ئەپی SuperQi بکەرەوە و بڕۆ بۆ eSIM ی ڕەحاڵ.', 'شوێنەکەت و ئەو پاکێجە هەڵبژێرە کە لە ڕووی قەبارە و ماوەوە لەگەڵت دەگونجێت.', 'پارەدانەکە لە ناو ئەپەکە تەواو بکە و وردەکاری چالاککردن دەستبەجێ بۆت دێت.'],
    note: 'هەر ئەوەندە. نە ڕیز لە فڕۆکەخانە، نە گەڕان بەدوای دوکانی سیمکارت.', checkCta: 'مۆبایلەکەم بپشکنە',
  },
  checker: { chapter: 'مۆبایلەکەت' },
  install: {
    chapter: 'دامەزراندن', title: 'چۆن لەسەر مۆبایلەکەت دایبمەزرێنیت', lead: 'دوای پارەدان وردەکاری چالاککردنت بۆ دێت. ئەمانە هەنگاوە گشتییەکانن بەپێی جۆری مۆبایلەکەت.',
    devices: { ios: 'ئایفۆن', android: 'ئەندرۆید' }, methods: { qr: 'بە سکانی QR', manual: 'بە دەست' }, methodsLabel: 'ڕێگای دامەزراندن', devicesLabel: 'جۆری مۆبایل', screenLabel: 'ڕووکاری ڕوونکەرەوە',
    codeFields: { smdp: 'ناونیشانی SM-DP+', code: 'کۆدی چالاککردن' },
    ios: {
      qr: [
        { text: 'ڕێکخستنەکان بکەرەوە و بچۆ بۆ «داتای مۆبایل».', ui: 'داتای مۆبایل', screen: 'list' },
        { text: 'لەسەر «زیادکردنی eSIM» دابگرە.', ui: 'زیادکردنی eSIM', screen: 'list' },
        { text: '«بەکارهێنانی کۆدی QR» هەڵبژێرە و کۆدەکە سکان بکە.', screen: 'qr' },
        { text: 'کاتێک گەیشتیت، داتا لەسەر هێڵی eSIM بکەرەوە.', screen: 'done' },
      ],
      manual: [
        { text: 'ڕێکخستنەکان بکەرەوە و بچۆ بۆ «داتای مۆبایل».', ui: 'داتای مۆبایل', screen: 'list' },
        { text: 'لەسەر «زیادکردنی eSIM» دابگرە.', ui: 'زیادکردنی eSIM', screen: 'list' },
        { text: '«نووسینی وردەکاری بە دەست» هەڵبژێرە و ناونیشانی SM-DP+ و کۆدی چالاککردن بنووسە.', screen: 'code' },
        { text: 'کاتێک گەیشتیت، داتا لەسەر هێڵی eSIM بکەرەوە.', screen: 'done' },
      ],
    },
    android: {
      qr: [
        { text: 'ڕێکخستنەکان بکەرەوە و بچۆ بۆ «پەیوەندییەکان».', ui: 'پەیوەندییەکان', screen: 'list' },
        { text: '«بەڕێوەبەری SIM» بکەرەوە و لەسەر «زیادکردنی eSIM» دابگرە.', ui: 'زیادکردنی eSIM', screen: 'list' },
        { text: '«سکانی کۆدی QR» هەڵبژێرە و کۆدەکە سکان بکە.', screen: 'qr' },
        { text: 'کاتێک گەیشتیت، هێڵی eSIM بۆ داتا چالاک بکە.', screen: 'done' },
      ],
      manual: [
        { text: 'ڕێکخستنەکان بکەرەوە و بچۆ بۆ «پەیوەندییەکان».', ui: 'پەیوەندییەکان', screen: 'list' },
        { text: '«بەڕێوەبەری SIM» بکەرەوە و لەسەر «زیادکردنی eSIM» دابگرە.', ui: 'زیادکردنی eSIM', screen: 'list' },
        { text: '«نووسینی کۆدی چالاککردن» هەڵبژێرە و کۆدەکە بنووسە.', screen: 'code' },
        { text: 'کاتێک گەیشتیت، هێڵی eSIM بۆ داتا چالاک بکە.', screen: 'done' },
      ],
    },
    note: 'ناوی لیستەکان کەمێک بەپێی جۆری مۆبایل و وەشانی سیستەم جیاوازە.',
  },
  coverage: {
    chapter: 'داپۆشین', title: 'داپۆشینی جیهانی، پاکێج بۆ هەموو گەشتێک',
    lead: 'جا گەشت بۆ تورکیا، ئیمارات، ئێران، عەرەبستانی سعودی، ئەورووپا یان دوورترین خاڵی ئاسیا بکەیت، پاکێجێک هەیە کە لەگەڵ ماوەی گەشتەکەت دەگونجێت.',
    label: 'بۆ کوێ دەچیت؟', placeholder: 'ناوی وڵات بنووسە', popular: 'شوێنە بەناوبانگەکان',
    resultLead: 'eSIM ی ڕەحاڵ لە زیاتر لە 190 وڵات کار دەکات.', result: 'پاکێج و نرخەکانی ئەم وڵاتە لە ناو ئەپەکە ببینە.', cta: 'پاکێجەکان لە ئەپەکە ببینە',
    none: 'ئەم وڵاتەمان نەدۆزییەوە. ناوێکی تر تاقی بکەرەوە، یان هەموو شوێنەکان لە ئەپەکە ببینە.', clear: 'سڕینەوە',
  },
  compare: {
    chapter: 'بەراوردکردن', title: 'سیمکارتی ئاسایی یان eSIM؟', cols: { what: 'بەراورد', sim: 'سیمکارتی ئاسایی', esim: 'eSIM ی ڕەحاڵ' },
    rows: [
      { what: 'چییە', sim: 'پارچەیەکی پلاستیکە لە مۆبایلدا', esim: 'لە مۆبایلدا چەسپاوە، بێ پارچە' },
      { what: 'لە کوێ دەیکڕیت', sim: 'دوکانێک لە فڕۆکەخانە یان لە دەرەوە', esim: 'لە SuperQi پێش گەشت' },
      { what: 'دامەزراندن', sim: 'سیمکارتەکەت دەردەهێنیت و دەیگۆڕیت', esim: 'کۆدی QR سکان دەکەیت' },
      { what: 'ژمارە عێراقییەکەت', sim: 'دەکوژێتەوە چونکە سیمکارتەکە دەرهێنراوە', esim: 'لەگەڵیدا کار دەکات' },
      { what: 'پارەدان', sim: 'بە دراوی ناوخۆیی', esim: 'بە دیناری عێراقی' },
    ],
    note: 'زانیاری گشتی بۆ ڕوونکردنەوە.',
  },
  faq: {
    chapter: 'پرسیارەکان', title: 'پرسیارەکان دەربارەی eSIM ی ڕەحاڵ',
    edu: [
      { q: 'چۆن بزانم مۆبایلەکەم پشتگیری eSIM دەکات؟', a: 'ڕێکخستنەکان ← داتای مۆبایل (ئایفۆن) یان پەیوەندییەکان ← بەڕێوەبەری SIM (ئەندرۆید). ئەگەر «زیادکردنی eSIM» ـت بینی، پشتگیری دەکات. یان ‎*#06#‎ لێبدە: ئەگەر ژمارەی EID دەرکەوت، پشتگیری دەکات.' },
      { q: 'ژمارە عێراقییەکەم کار دەکات؟', a: 'بەڵێ. مۆبایلەکەت هەردووکیان پێکەوە کار پێدەکات: ژمارە عێراقییەکەت بۆ پەیوەندی، و eSIM بۆ ئینتەرنێت لە دەرەوە.' },
    ],
  },
  band: { title: 'گەشت بە هەنگاوێک دەست پێدەکات. پەیوەندی نابێت یەکەم کۆسپ بێت', body: 'eSIM ی ڕەحاڵ. پەیوەستە لە یەکەم ساتەوە.' },
}

export const esimPage: Localized<EsimPageCopy> = { ar, en, ku }
