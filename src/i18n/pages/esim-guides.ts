/**
 * eSIM install and help guides (Dec 18 2026): words for /services/esim/install/<phone> and
 * /services/esim/help/<topic>. Structure and slugs: src/data/esim-guides.ts. The install steps for iPhone,
 * Samsung and Pixel come from src/i18n/pages/esim-install.ts; `other` holds the steps for other Android phones.
 * NEW MICROCOPY – review (ar, en). Kurdish (ku): DRAFT – Kurdish (Sorani) for team review.
 * Menu names in [brackets] show as chips, as they read on a phone set to English (the page says so).
 * Steps follow Apple, Samsung and Google support pages and Airalo's help centre, in our own words.
 * Placeholders: {phone} {n}.
 */
import { bookingsName } from '../../data/bookings-name'
import type { Localized } from '../../lib/i18n'
import type { GuideId, HelpId } from '../../data/esim-guides'

type Method = { label: string; note: string; steps: string[] }
type Platform = { methods: Partial<Record<'direct' | 'qr' | 'manual', Method>>; after: string[]; arrival: string[]; note?: string }
type QA = { q: string; a: string }
type Meta = { title: string; description: string }
type StepsTopic = { title: string; short: string; lead: string; meta: Meta; steps: Record<GuideId, string[]>; warn: { title: string; body: string }; faq: QA[] }
type FixTopic = { title: string; short: string; lead: string; meta: Meta; fixes: { q: string; steps: string[] }[]; faq: QA[] }

const ar = {
  meta: {
    title: 'شلون تنصّب eSIM على {phone} | رحّال',
    description: 'خطوات تنصيب eSIM رحّال على {phone}، وشلون تشغّلها لما توصل، وحلول للمشاكل الشائعة.',
  },
  crumb: 'طريقة التنصيب',
  helpCrumb: 'مساعدة eSIM',
  title: 'نصّب eSIM على {phone}',
  lead: 'خطوات قصيرة من البيت لحد ما توصل. التنصيب ياخذ تقريباً ٥ دقايق.',
  phones: { iphone: 'آيفون', samsung: 'سامسونج گالكسي', pixel: 'گوگل بكسل', android: 'أندرويد ثاني' },
  phonesTitle: 'اختار تلفونك',
  phonesLead: 'لكل تلفون دليل خطوة بخطوة.',
  phonesNav: 'أدلة التنصيب حسب التلفون',
  current: 'الدليل الحالي',
  before: 'قبل ما تبدي',
  install: 'نصّب الـ eSIM',
  method: 'طريقة التنصيب',
  labels: 'أسماء القوائم مكتوبة مثل ما تطلع بالإنگليزي. إذا تلفونك بالعربي، دوّر على نفس الكلمة بالعربي.',
  recommended: 'الأسهل',
  shot: 'صورة الشاشة {n}',
  after: 'بعد التنصيب',
  arrival: 'لما توصل',
  arrivalLead: 'شغّل الـ eSIM بعد ما تنزل من الطيارة. ممكن ياخذ كم دقيقة حتى يتصل.',
  last: 'انتظر لما تطلع إشارة، وافتح أي صفحة حتى تتأكد إن النت يشتغل.',
  helpTitle: 'مساعدة سريعة',
  helpLead: 'أكثر شي يسألون عنه المسافرين.',
  faqTitle: 'أسئلة عن {phone}',
  helpFaq: 'أسئلة شائعة',
  overview: 'دليل التنصيب لكل التلفونات',
  stuck: { title: 'بعدك محتار؟', body: 'فريق رحّال يساعدك بالتنصيب والتشغيل.', cta: 'تواصل ويانا' },
  links: { guide: 'دليل التنصيب على {phone}', guides: 'أدلة التنصيب', help: 'الـ eSIM ما تشتغل؟' },
  other: {
    methods: {
      qr: {
        label: 'رمز QR',
        note: 'صوّر الرمز من شاشة ثانية أو ورقة مطبوعة.',
        steps: [
          'افتح [Settings] واكتب «eSIM» أو «SIM» بمربع البحث.',
          'افتح قائمة الشرائح (مثلاً [SIM cards & mobile networks] أو [Mobile network]).',
          'اختار [Add eSIM] أو [Download eSIM] وصوّر رمز رحّال.',
          'وافق على التنزيل وانتظر كم دقيقة.',
        ],
      },
      manual: {
        label: 'كتابة الكود',
        note: `انسخ الكود من ${bookingsName.ar}.`,
        steps: [
          'افتح قائمة الشرائح وابدي بإضافة eSIM مثل طريقة الـ QR.',
          'بشاشة التصوير، دوّر على [Enter manually] أو [Enter activation code].',
          `الصق كود التفعيل كامل من ${bookingsName.ar} (يبدي بـ LPA:1$).`,
          'وافق على التنزيل وانتظر كم دقيقة.',
        ],
      },
    },
    after: ['سمّي الشريحة الجديدة، مثلاً «Rahal Türkiye».', 'خلّي المكالمات والرسائل على شريحتك العراقية.'],
    arrival: [
      'افتح قائمة الشرائح وشغّل eSIM رحّال.',
      'اختار eSIM رحّال لبيانات الهاتف ([Mobile data]).',
      'شغّل التجوال ([Data roaming]) على خط رحّال.',
    ],
    note: 'أسماء القوائم تختلف بين شاومي وأوبو وهونر وغيرها. إذا ما لگيت القائمة، دوّر بالإعدادات على «eSIM».',
  } as Platform,
  faq: {
    iphone: [
      { q: 'رقمي العراقي يبقى شغّال للواتساب؟', a: 'إي. الواتساب يبقى على رقمك ويشتغل على أي خط بيه نت، فتگدر تستخدم نت رحّال ويبقى نفس الحساب.' },
      { q: 'كم eSIM يتحمّل الآيفون؟', a: 'الآيفون يخزّن ٨ شرائح eSIM أو أكثر، ويشغّل خطّين بنفس الوقت.' },
      { q: 'ليش ما يطلعلي التنصيب بضغطة وحدة؟', a: 'هالطريقة تحتاج iOS 17.4 أو أحدث. حدّث الآيفون، أو نصّب برمز الـ QR.' },
    ],
    samsung: [
      { q: 'ما ألگى [Add eSIM] بالقائمة', a: 'بعض موديلات گالكسي المبيوعة ببعض البلدان ما بيها eSIM. افحص موديلك بفاحص التلفون مالتنا.' },
      { q: 'أگدر أخلّي شريحتي العراقية ويا الـ eSIM؟', a: 'إي. خلّي شريحتك العراقية للمكالمات والرسائل، وeSIM رحّال للنت.' },
      { q: 'الأسماء بتلفوني غير', a: 'بأجهزة گالكسي القديمة ممكن تكون [SIM card manager] أو [Add mobile plan]. نفس الخطوات.' },
    ],
    pixel: [
      { q: 'كل تلفونات بكسل تدعم eSIM؟', a: 'أغلب بكسل من بكسل 3 وطالع تدعم eSIM، بس بعض الموديلات المبيوعة من شركات اتصالات أو ببعض البلدان تختلف. افحص موديلك قبل الشراء.' },
      { q: 'وين قائمة الشرائح ببكسل؟', a: '[Settings] ← [Network & internet] ← [SIMs].' },
      { q: 'أگدر أشغّل خطّين سوا؟', a: 'إي، بكسل يشغّل شريحتين سوا: خلّي العراقية للمكالمات وeSIM رحّال للنت.' },
    ],
    android: [
      { q: 'وين قائمة الـ eSIM؟', a: 'تختلف حسب الشركة. افتح الإعدادات واكتب «eSIM» أو «SIM» بالبحث.' },
      { q: 'تلفوني شاومي أو أوبو، يدعم eSIM؟', a: 'يعتمد على الموديل والبلد اللي انشترى منه. افحصه بفاحص التلفون مالتنا قبل الشراء.' },
      { q: 'إذا ما لگيت طريقة كتابة الكود؟', a: 'نصّب برمز الـ QR من شاشة ثانية، أو تواصل ويانا ونساعدك.' },
    ],
  } as Record<GuideId, QA[]>,
  help: {
    'data-roaming': {
      title: 'شغّل التجوال لخط رحّال',
      short: 'تشغيل التجوال',
      lead: 'الـ eSIM تتصل بشبكات محلية، فلازم التجوال يكون شغّال على خط رحّال حتى يشتغل النت.',
      meta: { title: 'شلون تشغّل تجوال البيانات لـ eSIM رحّال | رحّال', description: 'خطوات تشغيل تجوال البيانات على خط eSIM رحّال بآيفون وسامسونج وبكسل وأندرويد، بدون ما يشتغل على خطك العراقي.' },
      steps: {
        iphone: ['افتح [Settings] ← [Cellular] واضغط على خط رحّال.', 'شغّل [Data Roaming].', 'ارجع وخلّي [Cellular Data] على خط رحّال.', 'افتح خطك العراقي وطفّي [Data Roaming] عليه.'],
        samsung: ['افتح [Settings] ← [Connections] ← [SIM manager] وخلّي [Mobile data] على eSIM رحّال.', 'ارجع لـ [Connections] ← [Mobile networks].', 'شغّل [Data roaming].'],
        pixel: ['افتح [Settings] ← [Network & internet] ← [SIMs].', 'اختار خط رحّال وشغّل [Mobile data] و[Roaming].', 'افتح خطك العراقي وطفّي [Roaming] عليه.'],
        android: ['افتح الإعدادات واكتب «roaming» أو «تجوال» بالبحث.', 'شغّل تجوال البيانات لخط رحّال.', 'خلّي خط رحّال هو خط البيانات.'],
      },
      warn: { title: 'التجوال لخط رحّال بس', body: 'إذا التجوال شغّال على خطك العراقي، ممكن شركتك العراقية تحسب عليك أجور.' },
      faq: [
        { q: 'ليش الـ eSIM تحتاج تجوال؟', a: 'لأنها تتصل عن طريق شبكات شريكة بالبلد اللي رايح له، فالتلفون يحسبها تجوال.' },
        { q: 'التجوال على خط رحّال يكلّفني زيادة؟', a: 'لا من رحّال. النت ينحسب من باقتك. الأجور تجي بس من خطك العراقي إذا تجواله شغّال.' },
        { q: 'لما أرجع أطفّيه؟', a: 'إي، رجّع البيانات لخطك العراقي وطفّي خط رحّال.' },
      ],
    } as StepsTopic,
    'switch-lines': {
      title: 'بدّل بين خطك العراقي وخط رحّال',
      short: 'تبديل الخطوط',
      lead: 'خلّي النت على رحّال، ورقمك العراقي للمكالمات والرسائل والواتساب.',
      meta: { title: 'شلون تبدّل خط البيانات لـ eSIM رحّال وتخلّي رقمك العراقي | رحّال', description: 'خلّي النت على eSIM رحّال ورقمك العراقي للمكالمات والرسائل، بخطوات لآيفون وسامسونج وبكسل وأندرويد.' },
      steps: {
        iphone: ['افتح [Settings] ← [Cellular] ← [Cellular Data] واختار خط رحّال.', 'طفّي [Allow Cellular Data Switching].', 'بـ [Default Voice Line] خلّي رقمك العراقي.'],
        samsung: ['افتح [Settings] ← [Connections] ← [SIM manager].', 'تحت [Preferred SIMs]، خلّي [Mobile data] على eSIM رحّال.', 'خلّي [Calls] و[Messages] على شريحتك العراقية.'],
        pixel: ['افتح [Settings] ← [Network & internet] ← [SIMs].', 'اختار خط رحّال وشغّل [Mobile data].', 'بـ [Calls preference] و[SMS preference] اختار شريحتك العراقية.'],
        android: ['افتح إعدادات الشرائح (Dual SIM).', 'خلّي البيانات على خط رحّال.', 'خلّي المكالمات والرسائل على شريحتك العراقية.'],
      },
      warn: { title: 'خلّي خطّك العراقي شغّال', body: 'إذا طفّيته ما توصلك مكالماته ورسائله. وأي مكالمة برّا العراق ممكن تكلّف حسب شركتك.' },
      faq: [
        { q: 'توصلني مكالمات ورسائل رقمي العراقي؟', a: 'إي، إذا خطك العراقي شغّال. المكالمات والرسائل برّا العراق تمشي عن طريق تجوال شركتك وممكن تكلّف، اسأل شركتك.' },
        { q: 'الواتساب يبقى على رقمي؟', a: 'إي. الواتساب يبقى على نفس الرقم ويشتغل على نت رحّال.' },
        { q: 'شلون أرجّع كل شي لما أرجع؟', a: 'رجّع البيانات لخطك العراقي وطفّي خط رحّال.' },
      ],
    } as StepsTopic,
    'not-working': {
      title: 'الـ eSIM ما تشتغل؟',
      short: 'الـ eSIM ما تشتغل',
      lead: 'أغلب المشاكل تنحل بخطوة أو خطوتين. ابدي من فوق.',
      meta: { title: 'eSIM رحّال ما تشتغل؟ حلول سريعة | رحّال', description: 'ماكو إشارة، أكو إشارة بس ماكو نت، الـ QR ما ينقرا، أو ما تنضاف الـ eSIM: حلول خطوة بخطوة.' },
      fixes: [
        { q: 'ماكو إشارة بعد ما وصلت', steps: ['تأكد إن خط رحّال شغّال ومختار للبيانات.', 'شغّل التجوال على خط رحّال.', 'شغّل وضع الطيران وطفّيه بعد ١٠ ثواني.'] },
        { q: 'أكو إشارة بس ماكو نت', steps: ['تأكد إن التجوال شغّال على خط رحّال.', `إذا تفاصيل الـ eSIM ب${bookingsName.ar} بيها APN، اكتبه بإعدادات شبكة البيانات مال خط رحّال.`, 'طفّي التلفون وشغّله.'] },
        { q: 'بعد كم دقيقة بعدها ماكو شي', steps: ['طفّي اختيار الشبكة التلقائي.', 'اختار شبكة من القائمة بإيدك.', 'إذا ما اشتغلت، جرّب شبكة ثانية.'] },
        { q: 'يطلع «ما يمكن إضافة eSIM»', steps: ['شوف قائمة الشرائح: يمكن الـ eSIM منصّبة أصلاً.', 'تأكد إن تلفونك مفتوح (مو مقفول على شركة).', 'افحص موديلك بفاحص التلفون.'] },
        { q: 'رمز الـ QR ما ينقرا', steps: ['كبّر الرمز على شاشة ثانية وخفّف الإضاءة.', 'أو نصّب بكتابة الكود بدال الرمز.'] },
        { q: 'النت بطيء', steps: ['جرّب شبكة ثانية من القائمة بإيدك.', 'شغّل وضع الطيران وطفّيه.'] },
      ],
      faq: [
        { q: 'أمسحها وأنصّبها من جديد؟', a: 'لا، لأن الكود عادةً يشتغل مرة وحدة. تواصل ويانا قبل ما تمسحها.' },
        { q: 'مسحتها بالغلط، شسوي؟', a: 'تواصل ويانا ويا رقم الحجز حتى نشوف الحل.' },
        { q: 'الإنترنت خلص قبل نهاية السفرة', a: `اشحن من شرائح eSIM ب${bookingsName.ar}، وما تحتاج تنصّب من جديد.` },
      ],
    } as FixTopic,
  },
}

export type EsimGuidesCopy = typeof ar

const en: EsimGuidesCopy = {
  meta: {
    title: 'How to install an eSIM on {phone} | Rahal',
    description: 'Steps to install a Rahal eSIM on {phone}, turn it on when you land, and fix the common problems.',
  },
  crumb: 'Install guide',
  helpCrumb: 'eSIM help',
  title: 'Install an eSIM on {phone}',
  lead: 'Short steps from home to landing. Installing takes about 5 minutes.',
  phones: { iphone: 'iPhone', samsung: 'Samsung Galaxy', pixel: 'Google Pixel', android: 'Other Android' },
  phonesTitle: 'Pick your phone',
  phonesLead: 'Each phone has its own step-by-step guide.',
  phonesNav: 'Install guides by phone',
  current: 'This guide',
  before: 'Before you start',
  install: 'Install the eSIM',
  method: 'How to install',
  labels: 'Menu names are shown as they read on a phone set to English.',
  recommended: 'Easiest',
  shot: 'Screenshot {n}',
  after: 'After installing',
  arrival: 'When you land',
  arrivalLead: 'Turn the eSIM on after you get off the plane. It can take a few minutes to connect.',
  last: 'Wait for signal, then open any page to check the internet works.',
  helpTitle: 'Quick help',
  helpLead: 'What travellers ask about most.',
  faqTitle: '{phone} questions',
  helpFaq: 'Common questions',
  overview: 'Install guide for all phones',
  stuck: { title: 'Still stuck?', body: 'The Rahal team can help you install and turn it on.', cta: 'Contact us' },
  links: { guide: 'How to install on {phone}', guides: 'Install guides', help: 'eSIM not working?' },
  other: {
    methods: {
      qr: {
        label: 'QR code',
        note: 'Scan the code from another screen or a printout.',
        steps: [
          'Open [Settings] and search for “eSIM” or “SIM”.',
          'Open the SIM menu (for example [SIM cards & mobile networks] or [Mobile network]).',
          'Choose [Add eSIM] or [Download eSIM] and scan the Rahal code.',
          'Confirm the download and wait a few minutes.',
        ],
      },
      manual: {
        label: 'Enter the code',
        note: `Copy the code from ${bookingsName.en}.`,
        steps: [
          'Open the SIM menu and start adding an eSIM, as for the QR code.',
          'On the scan screen, look for [Enter manually] or [Enter activation code].',
          `Paste the full activation code from ${bookingsName.en} (it starts with LPA:1$).`,
          'Confirm the download and wait a few minutes.',
        ],
      },
    },
    after: ['Name the new line, for example “Rahal Türkiye”.', 'Keep calls and texts on your Iraqi SIM.'],
    arrival: ['Open the SIM menu and turn on the Rahal eSIM.', 'Choose the Rahal eSIM for [Mobile data].', 'Turn on [Data roaming] for the Rahal line.'],
    note: 'Menu names differ on Xiaomi, OPPO, Honor and others. If you can’t find the menu, search Settings for “eSIM”.',
  },
  faq: {
    iphone: [
      { q: 'Will WhatsApp keep my Iraqi number?', a: 'Yes. WhatsApp stays on your number and works on any line with internet, so you can use Rahal data with the same account.' },
      { q: 'How many eSIMs can my iPhone hold?', a: 'An iPhone stores 8 or more eSIMs and uses two lines at the same time.' },
      { q: 'Why don’t I see the one-tap install?', a: 'It needs iOS 17.4 or later. Update your iPhone, or install with the QR code.' },
    ],
    samsung: [
      { q: 'I can’t find [Add eSIM]', a: 'Some Galaxy models sold in some countries have no eSIM. Check your model with our phone checker.' },
      { q: 'Can I keep my Iraqi SIM with the eSIM?', a: 'Yes. Keep your Iraqi SIM for calls and texts, and the Rahal eSIM for data.' },
      { q: 'My menus have other names', a: 'On older Galaxy phones they may read [SIM card manager] or [Add mobile plan]. The steps are the same.' },
    ],
    pixel: [
      { q: 'Do all Pixel phones support eSIM?', a: 'Most Pixel phones from the Pixel 3 on do, but some models sold by carriers or in some countries differ. Check your model before you buy.' },
      { q: 'Where is the SIM menu on a Pixel?', a: '[Settings] → [Network & internet] → [SIMs].' },
      { q: 'Can I use two lines at once?', a: 'Yes. Keep your Iraqi SIM for calls and the Rahal eSIM for data.' },
    ],
    android: [
      { q: 'Where is the eSIM menu?', a: 'It depends on the maker. Open Settings and search for “eSIM” or “SIM”.' },
      { q: 'Does my Xiaomi or OPPO support eSIM?', a: 'It depends on the model and where it was bought. Check it with our phone checker before you buy.' },
      { q: 'What if I can’t find where to type the code?', a: 'Install with the QR code from another screen, or contact us and we’ll help.' },
    ],
  },
  help: {
    'data-roaming': {
      title: 'Turn on roaming for the Rahal line',
      short: 'Turn on roaming',
      lead: 'The eSIM connects through local networks, so roaming has to be on for the Rahal line to get internet.',
      meta: { title: 'How to turn on data roaming for your Rahal eSIM | Rahal', description: 'Steps to turn on data roaming for the Rahal eSIM on iPhone, Samsung, Pixel and Android, without turning it on for your Iraqi line.' },
      steps: {
        iphone: ['Open [Settings] → [Cellular] and tap the Rahal line.', 'Turn on [Data Roaming].', 'Go back and set [Cellular Data] to the Rahal line.', 'Open your Iraqi line and turn off [Data Roaming] there.'],
        samsung: ['Open [Settings] → [Connections] → [SIM manager] and set [Mobile data] to the Rahal eSIM.', 'Go back to [Connections] → [Mobile networks].', 'Turn on [Data roaming].'],
        pixel: ['Open [Settings] → [Network & internet] → [SIMs].', 'Pick the Rahal line and turn on [Mobile data] and [Roaming].', 'Open your Iraqi line and turn off [Roaming] there.'],
        android: ['Open Settings and search for “roaming”.', 'Turn on data roaming for the Rahal line.', 'Make the Rahal line your data line.'],
      },
      warn: { title: 'Roaming on the Rahal line only', body: 'If roaming is on for your Iraqi line, your Iraqi network may charge you.' },
      faq: [
        { q: 'Why does the eSIM need roaming?', a: 'It connects through partner networks in the country you visit, so your phone counts it as roaming.' },
        { q: 'Does roaming on the Rahal line cost extra?', a: 'Not from Rahal. Data comes out of your plan. Charges only come from your Iraqi line if its roaming is on.' },
        { q: 'Should I turn it off when I’m back?', a: 'Yes. Set data back to your Iraqi line and turn the Rahal line off.' },
      ],
    },
    'switch-lines': {
      title: 'Switch between your Iraqi line and Rahal',
      short: 'Switch lines',
      lead: 'Keep data on Rahal, and your Iraqi number for calls, texts and WhatsApp.',
      meta: { title: 'How to switch your data line to the Rahal eSIM and keep your number | Rahal', description: 'Keep data on the Rahal eSIM and your Iraqi number for calls and texts, with steps for iPhone, Samsung, Pixel and Android.' },
      steps: {
        iphone: ['Open [Settings] → [Cellular] → [Cellular Data] and pick the Rahal line.', 'Turn off [Allow Cellular Data Switching].', 'Under [Default Voice Line], keep your Iraqi number.'],
        samsung: ['Open [Settings] → [Connections] → [SIM manager].', 'Under [Preferred SIMs], set [Mobile data] to the Rahal eSIM.', 'Keep [Calls] and [Messages] on your Iraqi SIM.'],
        pixel: ['Open [Settings] → [Network & internet] → [SIMs].', 'Pick the Rahal line and turn on [Mobile data].', 'Under [Calls preference] and [SMS preference], pick your Iraqi SIM.'],
        android: ['Open the SIM settings (Dual SIM).', 'Set data to the Rahal line.', 'Keep calls and texts on your Iraqi SIM.'],
      },
      warn: { title: 'Keep your Iraqi line on', body: 'If you turn it off, its calls and texts won’t reach you. Calls abroad may cost, depending on your network.' },
      faq: [
        { q: 'Will I get calls and texts on my Iraqi number?', a: 'Yes, if your Iraqi line is on. Calls and texts abroad go through your network’s roaming and may cost, so check with your network.' },
        { q: 'Does WhatsApp keep my number?', a: 'Yes. WhatsApp stays on the same number and works on Rahal data.' },
        { q: 'How do I switch everything back?', a: 'Set data back to your Iraqi line and turn the Rahal line off.' },
      ],
    },
    'not-working': {
      title: 'eSIM not working?',
      short: 'eSIM not working',
      lead: 'Most problems are fixed in a step or two. Start from the top.',
      meta: { title: 'Rahal eSIM not working? Quick fixes | Rahal', description: 'No signal, signal but no internet, the QR code won’t scan, or the eSIM can’t be added: step-by-step fixes.' },
      fixes: [
        { q: 'No signal after landing', steps: ['Check the Rahal line is on and picked for data.', 'Turn on roaming for the Rahal line.', 'Turn airplane mode on, then off after 10 seconds.'] },
        { q: 'Signal but no internet', steps: ['Check roaming is on for the Rahal line.', `If the eSIM details in ${bookingsName.en} list an APN, enter it in the Rahal line’s mobile network settings.`, 'Restart your phone.'] },
        { q: 'Still nothing after a few minutes', steps: ['Turn off automatic network selection.', 'Pick a network from the list yourself.', 'If it doesn’t work, try another network.'] },
        { q: '“Unable to add eSIM”', steps: ['Look at your SIM list: the eSIM may already be installed.', 'Check your phone is unlocked (not tied to a network).', 'Check your model with the phone checker.'] },
        { q: 'The QR code won’t scan', steps: ['Make the code bigger on another screen and lower the brightness.', 'Or install by entering the code instead.'] },
        { q: 'Slow internet', steps: ['Try another network from the list.', 'Turn airplane mode on and off.'] },
      ],
      faq: [
        { q: 'Should I delete it and install it again?', a: 'No, the code usually works only once. Contact us before you delete it.' },
        { q: 'I deleted it by mistake. What now?', a: 'Contact us with your booking reference and we’ll look into it.' },
        { q: 'My data ran out before the trip ended', a: `Top up from My eSIMs in ${bookingsName.en}. You don’t need to install again.` },
      ],
    },
  },
}

const ku: EsimGuidesCopy = {
  meta: {
    title: 'چۆن eSIM لەسەر {phone} دابمەزرێنیت | ڕەحاڵ',
    description: 'هەنگاوەکانی دامەزراندنی eSIMی ڕەحاڵ لەسەر {phone}، چالاککردنی کاتێک دەگەیت، و چارەسەری کێشە باوەکان.',
  },
  crumb: 'ڕێبەری دامەزراندن',
  helpCrumb: 'یارمەتی eSIM',
  title: 'eSIM لەسەر {phone} دابمەزرێنە',
  lead: 'هەنگاوی کورت لە ماڵەوە تا گەیشتن. دامەزراندن نزیکەی ٥ خولەک دەخایەنێت.',
  phones: { iphone: 'ئایفۆن', samsung: 'سامسۆنگ گالاکسی', pixel: 'گووگڵ پیکسڵ', android: 'ئەندرۆیدی تر' },
  phonesTitle: 'مۆبایلەکەت هەڵبژێرە',
  phonesLead: 'هەر مۆبایلێک ڕێبەری هەنگاو بە هەنگاوی خۆی هەیە.',
  phonesNav: 'ڕێبەرەکانی دامەزراندن بەپێی مۆبایل',
  current: 'ئەم ڕێبەرە',
  before: 'پێش دەستپێکردن',
  install: 'eSIMەکە دابمەزرێنە',
  method: 'ڕێگای دامەزراندن',
  labels: 'ناوی لیستەکان وەک لە مۆبایلێکی ئینگلیزی دەردەکەون نووسراون.',
  recommended: 'ئاسانترین',
  shot: 'وێنەی شاشە {n}',
  after: 'دوای دامەزراندن',
  arrival: 'کاتێک دەگەیت',
  arrivalLead: 'دوای دابەزینت لە فڕۆکە eSIMەکە چالاک بکە. لەوانەیە چەند خولەکێک بخایەنێت تا پەیوەندی بگرێت.',
  last: 'چاوەڕێی ئیشارە بکە، پاشان هەر پەڕەیەک بکەرەوە بۆ ئەوەی دڵنیابیت ئینتەرنێت کار دەکات.',
  helpTitle: 'یارمەتی خێرا',
  helpLead: 'ئەوەی گەشتیاران زیاتر پرسیاری لێ دەکەن.',
  faqTitle: 'پرسیارەکان دەربارەی {phone}',
  helpFaq: 'پرسیارە باوەکان',
  overview: 'ڕێبەری دامەزراندن بۆ هەموو مۆبایلەکان',
  stuck: { title: 'هێشتا ئاڵۆزە؟', body: 'تیمی ڕەحاڵ یارمەتیت دەدات لە دامەزراندن و چالاککردن.', cta: 'پەیوەندیمان پێوە بکە' },
  links: { guide: 'چۆن لەسەر {phone} دابمەزرێنیت', guides: 'ڕێبەرەکانی دامەزراندن', help: 'eSIMەکە کار ناکات؟' },
  other: {
    methods: {
      qr: {
        label: 'کۆدی QR',
        note: 'کۆدەکە لە شاشەیەکی تر یان کاغەزێکی چاپکراوەوە سکان بکە.',
        steps: [
          '[Settings] بکەرەوە و بەدوای «eSIM» یان «SIM»دا بگەڕێ.',
          'لیستی سیمەکان بکەرەوە (بۆ نموونە [SIM cards & mobile networks] یان [Mobile network]).',
          '[Add eSIM] یان [Download eSIM] هەڵبژێرە و کۆدی ڕەحاڵ سکان بکە.',
          'دابەزاندنەکە پەسەند بکە و چەند خولەکێک چاوەڕێ بکە.',
        ],
      },
      manual: {
        label: 'نووسینی کۆد',
        note: `کۆدەکە لە ${bookingsName.ku}ەوە کۆپی بکە.`,
        steps: [
          'لیستی سیمەکان بکەرەوە و وەک ڕێگای QR دەست بە زیادکردنی eSIM بکە.',
          'لە شاشەی سکان، بەدوای [Enter manually] یان [Enter activation code]دا بگەڕێ.',
          `کۆدی چالاککردنی تەواو لە ${bookingsName.ku}ەوە دابنێ (بە LPA:1$ دەست پێدەکات).`,
          'دابەزاندنەکە پەسەند بکە و چەند خولەکێک چاوەڕێ بکە.',
        ],
      },
    },
    after: ['ناوێک بۆ هێڵە نوێیەکە دابنێ، بۆ نموونە «Rahal Türkiye».', 'پەیوەندی و نامەکان لەسەر سیمە عێراقییەکەت بهێڵەوە.'],
    arrival: ['لیستی سیمەکان بکەرەوە و eSIMی ڕەحاڵ چالاک بکە.', 'eSIMی ڕەحاڵ بۆ [Mobile data] هەڵبژێرە.', '[Data roaming] بۆ هێڵی ڕەحاڵ چالاک بکە.'],
    note: 'ناوی لیستەکان لە شاومی و ئۆپۆ و هۆنەر و ئەوانی تر جیاوازە. ئەگەر لیستەکەت نەدۆزییەوە، لە ڕێکخستنەکاندا بەدوای «eSIM»دا بگەڕێ.',
  },
  faq: {
    iphone: [
      { q: 'واتسئەپ ژمارە عێراقییەکەم دەهێڵێتەوە؟', a: 'بەڵێ. واتسئەپ لەسەر ژمارەکەت دەمێنێتەوە و لەسەر هەر هێڵێکی ئینتەرنێتدار کار دەکات.' },
      { q: 'ئایفۆن چەند eSIM هەڵدەگرێت؟', a: 'ئایفۆن ٨ eSIM یان زیاتر هەڵدەگرێت و دوو هێڵ لە یەک کاتدا بەکاردەهێنێت.' },
      { q: 'بۆچی دامەزراندنی بە یەک کرتە نابینم؟', a: 'پێویستی بە iOS 17.4 یان نوێترە. ئایفۆنەکەت نوێ بکەرەوە، یان بە کۆدی QR دایبمەزرێنە.' },
    ],
    samsung: [
      { q: '[Add eSIM] نادۆزمەوە', a: 'هەندێک مۆدێلی گالاکسی کە لە هەندێک وڵات فرۆشراون eSIMیان نییە. مۆدێلەکەت بە پشکنەری مۆبایل بپشکنە.' },
      { q: 'دەتوانم سیمە عێراقییەکەم لەگەڵ eSIM بهێڵمەوە؟', a: 'بەڵێ. سیمە عێراقییەکەت بۆ پەیوەندی و نامە، و eSIMی ڕەحاڵ بۆ ئینتەرنێت.' },
      { q: 'ناوی لیستەکانم جیاوازن', a: 'لە گالاکسییە کۆنەکاندا لەوانەیە [SIM card manager] یان [Add mobile plan] بن. هەنگاوەکان هەمان شتن.' },
    ],
    pixel: [
      { q: 'هەموو پیکسڵەکان eSIM پشتگیری دەکەن؟', a: 'زۆربەی پیکسڵەکان لە پیکسڵ 3 بەدواوە دەیکەن، بەڵام هەندێک مۆدێل جیاوازن. پێش کڕین مۆدێلەکەت بپشکنە.' },
      { q: 'لیستی سیمەکان لە پیکسڵ لە کوێیە؟', a: '[Settings] ← [Network & internet] ← [SIMs].' },
      { q: 'دەتوانم دوو هێڵ پێکەوە بەکاربهێنم؟', a: 'بەڵێ. سیمە عێراقییەکەت بۆ پەیوەندی و eSIMی ڕەحاڵ بۆ ئینتەرنێت.' },
    ],
    android: [
      { q: 'لیستی eSIM لە کوێیە؟', a: 'بەپێی کۆمپانیاکە جیاوازە. ڕێکخستنەکان بکەرەوە و بەدوای «eSIM» یان «SIM»دا بگەڕێ.' },
      { q: 'شاومی یان ئۆپۆکەم eSIM پشتگیری دەکات؟', a: 'بەپێی مۆدێل و ئەو وڵاتەی لێی کڕدراوە. پێش کڕین بە پشکنەری مۆبایل بیپشکنە.' },
      { q: 'ئەگەر شوێنی نووسینی کۆدەکەم نەدۆزییەوە؟', a: 'بە کۆدی QR لە شاشەیەکی ترەوە دایبمەزرێنە، یان پەیوەندیمان پێوە بکە.' },
    ],
  },
  help: {
    'data-roaming': {
      title: 'ڕۆمینگ بۆ هێڵی ڕەحاڵ چالاک بکە',
      short: 'چالاککردنی ڕۆمینگ',
      lead: 'eSIMەکە لە ڕێگەی تۆڕە ناوخۆییەکانەوە پەیوەندی دەگرێت، بۆیە دەبێت ڕۆمینگ بۆ هێڵی ڕەحاڵ چالاک بێت.',
      meta: { title: 'چۆن ڕۆمینگی داتا بۆ eSIMی ڕەحاڵ چالاک بکەیت | ڕەحاڵ', description: 'هەنگاوەکانی چالاککردنی ڕۆمینگی داتا بۆ eSIMی ڕەحاڵ لە ئایفۆن و سامسۆنگ و پیکسڵ و ئەندرۆید.' },
      steps: {
        iphone: ['[Settings] ← [Cellular] بکەرەوە و هێڵی ڕەحاڵ هەڵبژێرە.', '[Data Roaming] چالاک بکە.', 'بگەڕێوە و [Cellular Data] بخەرە سەر هێڵی ڕەحاڵ.', 'هێڵە عێراقییەکەت بکەرەوە و [Data Roaming]ی لێ بکوژێنەوە.'],
        samsung: ['[Settings] ← [Connections] ← [SIM manager] بکەرەوە و [Mobile data] بخەرە سەر eSIMی ڕەحاڵ.', 'بگەڕێوە بۆ [Connections] ← [Mobile networks].', '[Data roaming] چالاک بکە.'],
        pixel: ['[Settings] ← [Network & internet] ← [SIMs] بکەرەوە.', 'هێڵی ڕەحاڵ هەڵبژێرە و [Mobile data] و [Roaming] چالاک بکە.', 'هێڵە عێراقییەکەت بکەرەوە و [Roaming]ی لێ بکوژێنەوە.'],
        android: ['ڕێکخستنەکان بکەرەوە و بەدوای «roaming»دا بگەڕێ.', 'ڕۆمینگی داتا بۆ هێڵی ڕەحاڵ چالاک بکە.', 'هێڵی ڕەحاڵ بکە بە هێڵی داتا.'],
      },
      warn: { title: 'ڕۆمینگ تەنها بۆ هێڵی ڕەحاڵ', body: 'ئەگەر ڕۆمینگ بۆ هێڵە عێراقییەکەت چالاک بێت، لەوانەیە کۆمپانیا عێراقییەکەت پارەت لێ وەربگرێت.' },
      faq: [
        { q: 'بۆچی eSIMەکە پێویستی بە ڕۆمینگە؟', a: 'چونکە لە ڕێگەی تۆڕە هاوبەشەکانی ئەو وڵاتەوە پەیوەندی دەگرێت، بۆیە مۆبایلەکەت بە ڕۆمینگی دادەنێت.' },
        { q: 'ڕۆمینگ لەسەر هێڵی ڕەحاڵ پارەی زیاتری دەوێت؟', a: 'نەخێر لە ڕەحاڵەوە. داتا لە پاکێجەکەت دەبڕدرێت. پارە تەنها لە هێڵە عێراقییەکەتەوە دێت ئەگەر ڕۆمینگی چالاک بێت.' },
        { q: 'کاتێک گەڕامەوە بیکوژێنمەوە؟', a: 'بەڵێ. داتا بگەڕێنەوە بۆ هێڵە عێراقییەکەت و هێڵی ڕەحاڵ بکوژێنەوە.' },
      ],
    },
    'switch-lines': {
      title: 'لە نێوان هێڵە عێراقییەکەت و ڕەحاڵدا بگۆڕە',
      short: 'گۆڕینی هێڵ',
      lead: 'داتا لەسەر ڕەحاڵ بهێڵەوە، و ژمارە عێراقییەکەت بۆ پەیوەندی و نامە و واتسئەپ.',
      meta: { title: 'چۆن هێڵی داتا بگۆڕیت بۆ eSIMی ڕەحاڵ و ژمارەکەت بهێڵیتەوە | ڕەحاڵ', description: 'داتا لەسەر eSIMی ڕەحاڵ و ژمارە عێراقییەکەت بۆ پەیوەندی و نامە، بە هەنگاو بۆ ئایفۆن و سامسۆنگ و پیکسڵ و ئەندرۆید.' },
      steps: {
        iphone: ['[Settings] ← [Cellular] ← [Cellular Data] بکەرەوە و هێڵی ڕەحاڵ هەڵبژێرە.', '[Allow Cellular Data Switching] بکوژێنەوە.', 'لە [Default Voice Line] ژمارە عێراقییەکەت بهێڵەوە.'],
        samsung: ['[Settings] ← [Connections] ← [SIM manager] بکەرەوە.', 'لە ژێر [Preferred SIMs]، [Mobile data] بخەرە سەر eSIMی ڕەحاڵ.', '[Calls] و [Messages] لەسەر سیمە عێراقییەکەت بهێڵەوە.'],
        pixel: ['[Settings] ← [Network & internet] ← [SIMs] بکەرەوە.', 'هێڵی ڕەحاڵ هەڵبژێرە و [Mobile data] چالاک بکە.', 'لە [Calls preference] و [SMS preference] سیمە عێراقییەکەت هەڵبژێرە.'],
        android: ['ڕێکخستنەکانی سیم (Dual SIM) بکەرەوە.', 'داتا بخەرە سەر هێڵی ڕەحاڵ.', 'پەیوەندی و نامە لەسەر سیمە عێراقییەکەت بهێڵەوە.'],
      },
      warn: { title: 'هێڵە عێراقییەکەت چالاک بهێڵەوە', body: 'ئەگەر بیکوژێنیتەوە، پەیوەندی و نامەکانی پێت ناگەن. پەیوەندی لە دەرەوە لەوانەیە پارەی بوێت.' },
      faq: [
        { q: 'پەیوەندی و نامەی ژمارە عێراقییەکەم پێم دەگەن؟', a: 'بەڵێ، ئەگەر هێڵە عێراقییەکەت چالاک بێت. لە دەرەوە لە ڕێگەی ڕۆمینگی کۆمپانیاکەتەوە دەڕۆن و لەوانەیە پارەیان بوێت.' },
        { q: 'واتسئەپ ژمارەکەم دەهێڵێتەوە؟', a: 'بەڵێ. واتسئەپ لەسەر هەمان ژمارە دەمێنێتەوە و لەسەر داتای ڕەحاڵ کار دەکات.' },
        { q: 'چۆن هەموو شتێک بگەڕێنمەوە؟', a: 'داتا بگەڕێنەوە بۆ هێڵە عێراقییەکەت و هێڵی ڕەحاڵ بکوژێنەوە.' },
      ],
    },
    'not-working': {
      title: 'eSIMەکە کار ناکات؟',
      short: 'eSIM کار ناکات',
      lead: 'زۆربەی کێشەکان بە هەنگاوێک یان دوو چارەسەر دەبن. لە سەرەوە دەست پێبکە.',
      meta: { title: 'eSIMی ڕەحاڵ کار ناکات؟ چارەسەری خێرا | ڕەحاڵ', description: 'ئیشارە نییە، ئیشارە هەیە بەڵام ئینتەرنێت نییە، QR سکان نابێت، یان eSIM زیاد نابێت: چارەسەری هەنگاو بە هەنگاو.' },
      fixes: [
        { q: 'دوای گەیشتن ئیشارە نییە', steps: ['دڵنیابە هێڵی ڕەحاڵ چالاکە و بۆ داتا هەڵبژێردراوە.', 'ڕۆمینگ بۆ هێڵی ڕەحاڵ چالاک بکە.', 'دۆخی فڕۆکە چالاک بکە، پاش ١٠ چرکە بیکوژێنەوە.'] },
        { q: 'ئیشارە هەیە بەڵام ئینتەرنێت نییە', steps: ['دڵنیابە ڕۆمینگ بۆ هێڵی ڕەحاڵ چالاکە.', `ئەگەر وردەکاری eSIMەکە لە ${bookingsName.ku} APNی تێدایە، لە ڕێکخستنی تۆڕی هێڵی ڕەحاڵ بینووسە.`, 'مۆبایلەکەت دابگیرسێنەوە.'] },
        { q: 'دوای چەند خولەکێک هێشتا هیچ', steps: ['هەڵبژاردنی خۆکاری تۆڕ بکوژێنەوە.', 'خۆت تۆڕێک لە لیستەکە هەڵبژێرە.', 'ئەگەر کاری نەکرد، تۆڕێکی تر تاقی بکەرەوە.'] },
        { q: '«ناتوانرێت eSIM زیاد بکرێت»', steps: ['سەیری لیستی سیمەکانت بکە: لەوانەیە eSIMەکە پێشتر دامەزرابێت.', 'دڵنیابە مۆبایلەکەت کراوەیە (بە کۆمپانیایەکەوە نەبەستراوە).', 'مۆدێلەکەت بە پشکنەری مۆبایل بپشکنە.'] },
        { q: 'کۆدی QR سکان نابێت', steps: ['کۆدەکە لەسەر شاشەیەکی تر گەورە بکە و ڕووناکی کەم بکەرەوە.', 'یان بە نووسینی کۆدەکە دایبمەزرێنە.'] },
        { q: 'ئینتەرنێت خاوە', steps: ['تۆڕێکی تر لە لیستەکە تاقی بکەرەوە.', 'دۆخی فڕۆکە چالاک بکە و بیکوژێنەوە.'] },
      ],
      faq: [
        { q: 'بیسڕمەوە و دووبارە دایبمەزرێنمەوە؟', a: 'نەخێر، کۆدەکە زۆرجار تەنها یەکجار کار دەکات. پێش سڕینەوە پەیوەندیمان پێوە بکە.' },
        { q: 'بە هەڵە سڕیمەوە. چی بکەم؟', a: 'بە ژمارەی حجزەکەتەوە پەیوەندیمان پێوە بکە و سەیری دەکەین.' },
        { q: 'داتاکەم پێش کۆتایی گەشت تەواو بوو', a: `لە eSIMەکانم لە ${bookingsName.ku} پڕی بکەرەوە. پێویست ناکات دووبارە دایبمەزرێنیت.` },
      ],
    },
  },
}

export const esimGuides: Localized<EsimGuidesCopy> = { ar, en, ku }
export type { HelpId }
