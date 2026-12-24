/**
 * eSIM install guide copy (Dec 17 2026). NEW MICROCOPY – review (ar, en, ku).
 * Steps follow Apple, Samsung and Google support pages and the install guides of Airalo, Holafly and Nomad,
 * written in our own words. Menu names in [brackets] are shown as chips, as they read on a phone set to
 * English (iOS has no Kurdish, and many phones in Iraq run in English); the page says so above the steps.
 * Which platform has which methods lives in src/data/esim-install.ts.
 */
import { bookingsName } from '../../data/bookings-name'
import type { Localized } from '../../lib/i18n'

type Method = { label: string; note: string; steps: string[] }
type Platform = {
  label: string
  methods: Partial<Record<'direct' | 'qr' | 'manual', Method>>
  after: string[]
  arrival: string[]
  note?: string
}

const ar = {
  meta: {
    title: 'شلون تنصّب eSIM على آيفون وأندرويد | رحّال',
    description: 'خطوات تنصيب eSIM رحّال على آيفون وسامسونج وبكسل: بضغطة وحدة، برمز QR، أو بكتابة الكود. نصّبها بالبيت وشغّلها أول ما توصل.',
  },
  crumb: 'طريقة التنصيب',
  title: 'نصّب الـ eSIM مالتك',
  lead: 'نصّبها بالبيت على الواي فاي قبل السفر بيوم، وشغّلها أول ما توصل. تاخذ تقريباً ٥ دقايق.',
  phases: [
    { id: 'before', title: 'جهّز تلفونك', body: 'تأكد إنه يدعم eSIM ومفتوح.' },
    { id: 'install', title: 'نصّب بالبيت', body: 'على الواي فاي، قبل السفر بيوم.' },
    { id: 'arrival', title: 'شغّل لما توصل', body: 'فعّل الخط والتجوال.' },
  ],
  before: {
    title: 'قبل ما تبدي',
    check: 'تأكد إن تلفونك يدعم eSIM.',
    items: [
      'تأكد إن تلفونك مفتوح (مو مقفول على شركة اتصالات). بالآيفون: [Settings] ← [General] ← [About] ← [Carrier Lock] لازم يكتب «No SIM restrictions».',
      'اتصل بواي فاي ثابت.',
      'خلّي رمز الـ QR على شاشة ثانية أو مطبوع، حتى تصوّره بنفس التلفون.',
    ],
    warn: { title: 'نصّبها مرة وحدة', body: 'رمز الـ QR عادةً يشتغل مرة وحدة بس. كمّل التنصيب للآخر، ولا تمسح الـ eSIM بعدين.' },
  },
  install: {
    title: 'نصّب الـ eSIM',
    lead: 'اختار تلفونك، وبعدين طريقة التنصيب.',
    phone: 'تلفونك',
    method: 'طريقة التنصيب',
    labels: 'أسماء القوائم مكتوبة مثل ما تطلع بالإنگليزي. إذا تلفونك بالعربي، دوّر على نفس الكلمة بالعربي (مثلاً Settings هي الإعدادات).',
    after: 'بعد التنصيب',
    recommended: 'الأسهل',
  },
  arrival: {
    title: 'لما توصل',
    lead: 'شغّل الـ eSIM بعد ما تنزل من الطيارة. ممكن ياخذ كم دقيقة حتى يتصل.',
    last: 'انتظر لما تطلع إشارة، وافتح أي صفحة حتى تتأكد إن النت يشتغل.',
  },
  trouble: {
    title: 'إذا ما اشتغلت',
    items: [
      { q: 'ماكو إشارة بعد ما وصلت', a: 'تأكد إن خط رحّال شغّال، ومختار للبيانات، والتجوال مفعّل. بعدين شغّل وطفّي وضع الطيران.' },
      { q: 'بعد كم دقيقة بعدها ماكو شي', a: 'طفّي التلفون وشغّله. وإذا بقت، طفّي اختيار الشبكة التلقائي واختار شبكة بإيدك.' },
      { q: 'أكو إشارة بس ماكو نت', a: `إذا تفاصيل الـ eSIM ب${bookingsName.ar} بيها APN، اكتبه بإعدادات شبكة البيانات مال خط رحّال.` },
      { q: 'يطلع «ما يمكن إضافة eSIM»', a: 'يمكن الـ eSIM منصّبة أصلاً. شوف آخر قائمة الشرائح قبل ما تحاول مرة ثانية.' },
      { q: 'رمز الـ QR ما ينقرا', a: 'كبّره على شاشة ثانية، أو نصّب بكتابة الكود بدال الرمز.' },
      { q: 'تفكر تمسحها وتنصّبها من جديد؟', a: 'لا تمسحها، لأن الكود عادةً يشتغل مرة وحدة. تواصل ويانا ونساعدك.' },
    ],
  },
  help: { title: 'بعدك محتار؟', body: 'فريق رحّال يساعدك بالتنصيب.', cta: 'تواصل ويانا' },
  platforms: {
    iphone: {
      label: 'آيفون',
      methods: {
        direct: {
          label: 'بضغطة وحدة',
          note: 'iOS 17.4 وطالع، من نفس الآيفون.',
          steps: [
            `افتح الـ eSIM من [${bookingsName.ar}] على نفس الآيفون واضغط [Install eSIM].`,
            'اضغط [Allow] على رسالة «Activate New eSIM».',
            'اضغط [Continue] وخلّيك بنفس الشاشة كم دقيقة.',
            'اضغط [Done] لما تنضاف الـ eSIM.',
          ],
        },
        qr: {
          label: 'رمز QR',
          note: 'صوّر الرمز من شاشة ثانية أو ورقة مطبوعة.',
          steps: [
            'افتح [Settings] ← [Cellular] (أو [Mobile Service]).',
            'اضغط [Add eSIM].',
            'اضغط [Use QR Code] وصوّر رمز رحّال.',
            'اضغط [Continue]، انتظر كم دقيقة، وبعدين [Done].',
          ],
        },
        manual: {
          label: 'كتابة الكود',
          note: `انسخ الكودات من ${bookingsName.ar}.`,
          steps: [
            'افتح [Settings] ← [Cellular] ← [Add eSIM].',
            'اضغط [Use QR Code]، وبعدين [Enter Details Manually].',
            `الصق [SM-DP+ Address] و[Activation Code] من ${bookingsName.ar}.`,
            'خلّي [Confirmation Code] فارغ، اضغط [Next]، انتظر، وبعدين [Done].',
          ],
        },
      },
      after: [
        'سمّي الخط الجديد، مثلاً «Rahal Türkiye».',
        'خلّي رقمك العراقي ([Primary]) للمكالمات والرسائل، وبـ [iMessage & FaceTime].',
        'بـ [Cellular Data] خلّي رقمك العراقي هسه، وطفّي [Allow Cellular Data Switching].',
      ],
      arrival: [
        'افتح [Settings] ← [Cellular] واضغط على خط رحّال.',
        'شغّل [Turn On This Line] و[Data Roaming].',
        'ارجع وخلّي [Cellular Data] على خط رحّال.',
        'طفّي [Data Roaming] على خطك العراقي حتى ما تنحسب عليك أجور.',
      ],
    },
    samsung: {
      label: 'سامسونج',
      methods: {
        qr: {
          label: 'رمز QR',
          note: 'صوّر الرمز من شاشة ثانية أو ورقة مطبوعة.',
          steps: [
            'افتح [Settings] ← [Connections] ← [SIM manager].',
            'اضغط [Add eSIM].',
            'اضغط [Scan QR code from service provider] وصوّر رمز رحّال.',
            'اضغط [Add] وانتظر كم دقيقة.',
          ],
        },
        manual: {
          label: 'كتابة الكود',
          note: `انسخ الكود من ${bookingsName.ar}.`,
          steps: [
            'افتح [Settings] ← [Connections] ← [SIM manager] ← [Add eSIM].',
            'اضغط [Scan QR code from service provider]، وبعدين [Enter activation code].',
            `الصق كود التفعيل كامل من ${bookingsName.ar} (يبدي بـ LPA:1$).`,
            'اضغط [Continue]، وبعدين [Add]، وانتظر كم دقيقة.',
          ],
        },
      },
      after: [
        'اضغط على الـ eSIM الجديدة بـ [SIM manager] وسمّيها، مثلاً «Rahal Türkiye».',
        'خلّي [Calls] و[Messages] على شريحتك العراقية.',
      ],
      arrival: [
        'افتح [Settings] ← [Connections] ← [SIM manager] وشغّل eSIM رحّال.',
        'تحت [Preferred SIMs]، خلّي [Mobile data] على eSIM رحّال.',
        'روح لـ [Connections] ← [Mobile networks] وشغّل [Data roaming].',
      ],
      note: 'بأجهزة گالكسي القديمة ممكن تختلف الأسماء شوية، مثل [SIM card manager] أو [Add mobile plan].',
    },
    android: {
      label: 'بكسل وأندرويد ثاني',
      methods: {
        qr: {
          label: 'رمز QR',
          note: 'صوّر الرمز من شاشة ثانية أو ورقة مطبوعة.',
          steps: [
            'افتح [Settings] ← [Network & internet] ← [SIMs].',
            'اضغط [Add SIM]، وبعدين [Download a SIM instead?] أو [Set up an eSIM].',
            'صوّر رمز رحّال.',
            'اضغط [Download] وانتظر كم دقيقة.',
          ],
        },
        manual: {
          label: 'كتابة الكود',
          note: `انسخ الكود من ${bookingsName.ar}.`,
          steps: [
            'افتح [Settings] ← [Network & internet] ← [SIMs] ← [Add SIM].',
            'اضغط [Download a SIM instead?]، وبشاشة التصوير اضغط [Need help?] ← [Enter it manually].',
            `الصق كود التفعيل من ${bookingsName.ar}.`,
            'اضغط [Continue]، وبعدين [Download]، وانتظر كم دقيقة.',
          ],
        },
      },
      after: [
        'سمّي الشريحة الجديدة من أيقونة القلم، مثلاً «Rahal Türkiye».',
        'خلّي [Calls] و[Texts] على شريحتك العراقية.',
      ],
      arrival: [
        'افتح [Settings] ← [Network & internet] ← [SIMs] واضغط على eSIM رحّال.',
        'شغّل [Use SIM] و[Roaming].',
        'بـ [Mobile data]، اختار eSIM رحّال.',
      ],
      note: 'بتلفونات أندرويد الثانية (شاومي، أوبو، هونر وغيرها) الخطوات تقريباً نفسها، تحت [Settings] ← [SIM cards] أو [Mobile network].',
    },
  } as Record<'iphone' | 'samsung' | 'android', Platform>,
}

export type EsimInstallCopy = typeof ar

const en: Localized<EsimInstallCopy>['en'] = {
  meta: {
    title: 'How to install an eSIM on iPhone and Android | Rahal',
    description: 'Install your Rahal eSIM on iPhone, Samsung or Pixel: one tap, QR code, or by entering the code. Install at home, turn it on when you land.',
  },
  crumb: 'Install guide',
  title: 'Install your eSIM',
  lead: 'Install it at home on Wi-Fi a day before you fly, then turn it on when you land. It takes about 5 minutes.',
  phases: [
    { id: 'before', title: 'Get your phone ready', body: 'Make sure it supports eSIM and is unlocked.' },
    { id: 'install', title: 'Install at home', body: 'On Wi-Fi, a day before you fly.' },
    { id: 'arrival', title: 'Turn it on when you land', body: 'Switch on the line and roaming.' },
  ],
  before: {
    title: 'Before you start',
    check: 'Make sure your phone supports eSIM.',
    items: [
      'Make sure your phone is unlocked (not tied to one carrier). On iPhone: [Settings] → [General] → [About] → [Carrier Lock] should say “No SIM restrictions”.',
      'Connect to stable Wi-Fi.',
      'Keep your QR code on a second screen or printed, so this phone can scan it.',
    ],
    warn: { title: 'Install it once', body: 'The QR code usually works only once. Finish the install in one go, and don’t delete the eSIM afterwards.' },
  },
  install: {
    title: 'Install the eSIM',
    lead: 'Pick your phone, then how you want to install.',
    phone: 'Your phone',
    method: 'Install with',
    labels: 'Menu names are shown as they read in English. If your phone is in another language, look for the same item there.',
    after: 'After installing',
    recommended: 'Easiest',
  },
  arrival: {
    title: 'When you land',
    lead: 'Turn the eSIM on after you land. It can take a few minutes to connect.',
    last: 'Wait for signal bars, then open any page to check the internet works.',
  },
  trouble: {
    title: 'If it doesn’t work',
    items: [
      { q: 'No signal after landing', a: 'Check that the Rahal line is on, picked for mobile data, and has data roaming on. Then turn airplane mode on and off.' },
      { q: 'Still nothing after a few minutes', a: 'Restart the phone. If that doesn’t help, turn off automatic network selection and pick a network by hand.' },
      { q: 'Signal but no internet', a: `If your eSIM details in ${bookingsName.en} list an APN, enter it in the Rahal line’s mobile data network settings.` },
      { q: '“eSIM cannot be added”', a: 'It may already be installed. Look at the bottom of your SIM list before you try again.' },
      { q: 'The QR code won’t scan', a: 'Show it bigger on another screen, or install by entering the code instead.' },
      { q: 'Thinking of deleting it and starting again?', a: 'Please don’t: the code usually works only once. Contact us and we’ll help.' },
    ],
  },
  help: { title: 'Still stuck?', body: 'The Rahal team can help you install it.', cta: 'Contact us' },
  platforms: {
    iphone: {
      label: 'iPhone',
      methods: {
        direct: {
          label: 'One tap',
          note: 'iOS 17.4 or later, on the same iPhone.',
          steps: [
            `Open your eSIM in [${bookingsName.en}] on this iPhone and tap [Install eSIM].`,
            'Tap [Allow] on the “Activate New eSIM” message.',
            'Tap [Continue] and stay on the screen for a few minutes.',
            'Tap [Done] when the eSIM is added.',
          ],
        },
        qr: {
          label: 'QR code',
          note: 'Scan it from a second screen or a printout.',
          steps: [
            'Open [Settings] → [Cellular] (or [Mobile Service]).',
            'Tap [Add eSIM].',
            'Tap [Use QR Code] and scan your Rahal QR code.',
            'Tap [Continue], wait a few minutes, then tap [Done].',
          ],
        },
        manual: {
          label: 'Enter the code',
          note: `Copy the codes from ${bookingsName.en}.`,
          steps: [
            'Open [Settings] → [Cellular] → [Add eSIM].',
            'Tap [Use QR Code], then [Enter Details Manually].',
            `Paste the [SM-DP+ Address] and the [Activation Code] from ${bookingsName.en}.`,
            'Leave [Confirmation Code] empty, tap [Next], wait, then tap [Done].',
          ],
        },
      },
      after: [
        'Name the new line, for example “Rahal Türkiye”.',
        'Keep your home number ([Primary]) for calls, messages and [iMessage & FaceTime].',
        'For [Cellular Data], keep your home number for now and turn off [Allow Cellular Data Switching].',
      ],
      arrival: [
        'Open [Settings] → [Cellular] and tap your Rahal line.',
        'Turn on [Turn On This Line] and [Data Roaming].',
        'Go back and set [Cellular Data] to your Rahal line.',
        'Turn off [Data Roaming] on your home line, so your home carrier doesn’t charge you.',
      ],
    },
    samsung: {
      label: 'Samsung',
      methods: {
        qr: {
          label: 'QR code',
          note: 'Scan it from a second screen or a printout.',
          steps: [
            'Open [Settings] → [Connections] → [SIM manager].',
            'Tap [Add eSIM].',
            'Tap [Scan QR code from service provider] and scan your Rahal QR code.',
            'Tap [Add] and wait a few minutes.',
          ],
        },
        manual: {
          label: 'Enter the code',
          note: `Copy the code from ${bookingsName.en}.`,
          steps: [
            'Open [Settings] → [Connections] → [SIM manager] → [Add eSIM].',
            'Tap [Scan QR code from service provider], then [Enter activation code].',
            `Paste the full activation code from ${bookingsName.en} (it starts with LPA:1$).`,
            'Tap [Continue], then [Add], and wait a few minutes.',
          ],
        },
      },
      after: [
        'Tap the new eSIM in [SIM manager] and name it, for example “Rahal Türkiye”.',
        'Keep [Calls] and [Messages] on your home SIM.',
      ],
      arrival: [
        'Open [Settings] → [Connections] → [SIM manager] and turn on your Rahal eSIM.',
        'Under [Preferred SIMs], set [Mobile data] to your Rahal eSIM.',
        'Go to [Connections] → [Mobile networks] and turn on [Data roaming].',
      ],
      note: 'On older Galaxy phones the names can differ a little, like [SIM card manager] or [Add mobile plan].',
    },
    android: {
      label: 'Pixel and other Android',
      methods: {
        qr: {
          label: 'QR code',
          note: 'Scan it from a second screen or a printout.',
          steps: [
            'Open [Settings] → [Network & internet] → [SIMs].',
            'Tap [Add SIM], then [Download a SIM instead?] or [Set up an eSIM].',
            'Scan your Rahal QR code.',
            'Tap [Download] and wait a few minutes.',
          ],
        },
        manual: {
          label: 'Enter the code',
          note: `Copy the code from ${bookingsName.en}.`,
          steps: [
            'Open [Settings] → [Network & internet] → [SIMs] → [Add SIM].',
            'Tap [Download a SIM instead?], then on the scan screen [Need help?] → [Enter it manually].',
            `Paste the activation code from ${bookingsName.en}.`,
            'Tap [Continue], then [Download], and wait a few minutes.',
          ],
        },
      },
      after: [
        'Name the new SIM with the pencil icon, for example “Rahal Türkiye”.',
        'Keep [Calls] and [Texts] on your home SIM.',
      ],
      arrival: [
        'Open [Settings] → [Network & internet] → [SIMs] and tap your Rahal eSIM.',
        'Turn on [Use SIM] and [Roaming].',
        'Under [Mobile data], choose your Rahal eSIM.',
      ],
      note: 'On other Android phones (Xiaomi, OPPO, Honor and more) the steps are about the same, under [Settings] → [SIM cards] or [Mobile network].',
    },
  },
}

const ku: Localized<EsimInstallCopy>['ku'] = {
  meta: {
    title: 'چۆن eSIM لەسەر ئایفۆن و ئەندرۆید دابمەزرێنیت | ڕەحاڵ',
    description: 'eSIMی ڕەحاڵ لەسەر ئایفۆن، سامسۆنگ یان پیکسڵ دابمەزرێنە: بە یەک کرتە، کۆدی QR، یان بە نووسینی کۆد. لە ماڵەوە دایبمەزرێنە و کاتێک گەیشتیت هەڵیبکە.',
  },
  crumb: 'ڕێنمایی دامەزراندن',
  title: 'eSIMەکەت دابمەزرێنە',
  lead: 'ڕۆژێک پێش گەشت لە ماڵەوە لەسەر وای فای دایبمەزرێنە، و کاتێک گەیشتیت هەڵیبکە. نزیکەی ٥ خولەک دەخایەنێت.',
  phases: [
    { id: 'before', title: 'مۆبایلەکەت ئامادە بکە', body: 'دڵنیابە پشتگیری eSIM دەکات و کراوەیە.' },
    { id: 'install', title: 'لە ماڵەوە دایبمەزرێنە', body: 'لەسەر وای فای، ڕۆژێک پێش گەشت.' },
    { id: 'arrival', title: 'کاتێک گەیشتیت هەڵیبکە', body: 'هێڵەکە و ڕۆمینگ هەڵبکە.' },
  ],
  before: {
    title: 'پێش دەستپێکردن',
    check: 'دڵنیابە مۆبایلەکەت پشتگیری eSIM دەکات.',
    items: [
      'دڵنیابە مۆبایلەکەت کراوەیە (بە کۆمپانیایەکی پەیوەندییەوە نەبەستراوە). لە ئایفۆن: [Settings] ← [General] ← [About] ← [Carrier Lock] دەبێت بڵێت «No SIM restrictions».',
      'بە وای فایەکی جێگیر پەیوەندی بکە.',
      'کۆدی QR لەسەر شاشەیەکی تر یان چاپکراو دابنێ، بۆ ئەوەی بە هەمان مۆبایل وێنەی بگریت.',
    ],
    warn: { title: 'تەنها یەک جار دایبمەزرێنە', body: 'کۆدی QR زۆرجار تەنها یەک جار کار دەکات. دامەزراندنەکە تا کۆتایی تەواو بکە و دواتر eSIMەکە مەسڕەوە.' },
  },
  install: {
    title: 'eSIM دابمەزرێنە',
    lead: 'مۆبایلەکەت هەڵبژێرە، پاشان ڕێگای دامەزراندن.',
    phone: 'مۆبایلەکەت',
    method: 'دامەزراندن بە',
    labels: 'ناوی لیستەکان وەک ئینگلیزی نووسراون. ئەگەر مۆبایلەکەت بە زمانێکی ترە، بەدوای هەمان شتدا بگەڕێ (بۆ نموونە Settings واتە ڕێکخستنەکان).',
    after: 'دوای دامەزراندن',
    recommended: 'ئاسانترین',
  },
  arrival: {
    title: 'کاتێک گەیشتیت',
    lead: 'دوای دابەزین لە فڕۆکە eSIMەکە هەڵبکە. لەوانەیە چەند خولەکێک بخایەنێت تا پەیوەندی دەکات.',
    last: 'چاوەڕێ بکە تا هێڵی ئیشارە دەردەکەوێت، پاشان هەر پەڕەیەک بکەرەوە بۆ ئەوەی دڵنیابیت ئینتەرنێت کار دەکات.',
  },
  trouble: {
    title: 'ئەگەر کاری نەکرد',
    items: [
      { q: 'دوای گەیشتن ئیشارە نییە', a: 'دڵنیابە هێڵی ڕەحاڵ هەڵکراوە، بۆ داتا هەڵبژێردراوە، و ڕۆمینگی داتا هەڵکراوە. پاشان دۆخی فڕۆکە هەڵبکە و بیکوژێنەوە.' },
      { q: 'دوای چەند خولەکێک هێشتا هیچ نییە', a: 'مۆبایلەکە بکوژێنەوە و هەڵیبکەرەوە. ئەگەر سوودی نەبوو، هەڵبژاردنی خۆکاری تۆڕ بکوژێنەوە و تۆڕێک بە دەست هەڵبژێرە.' },
      { q: 'ئیشارە هەیە بەڵام ئینتەرنێت نییە', a: `ئەگەر لە زانیارییەکانی eSIM لە ${bookingsName.ku} APN هەبوو، لە ڕێکخستنی تۆڕی داتای هێڵی ڕەحاڵ بینووسە.` },
      { q: '«eSIM زیاد ناکرێت»', a: 'لەوانەیە پێشتر دامەزرابێت. پێش هەوڵدانەوە سەیری خوارەوەی لیستی سیمەکان بکە.' },
      { q: 'کۆدی QR ناخوێندرێتەوە', a: 'لەسەر شاشەیەکی تر گەورەی بکە، یان بە نووسینی کۆد دایبمەزرێنە.' },
      { q: 'بیر لە سڕینەوە و دووبارە دامەزراندن دەکەیتەوە؟', a: 'تکایە مەیسڕەوە، چونکە کۆدەکە زۆرجار تەنها یەک جار کار دەکات. پەیوەندیمان پێوە بکە و یارمەتیت دەدەین.' },
    ],
  },
  help: { title: 'هێشتا گیرت خواردووە؟', body: 'تیمی ڕەحاڵ یارمەتیت دەدات لە دامەزراندن.', cta: 'پەیوەندیمان پێوە بکە' },
  platforms: {
    iphone: {
      label: 'ئایفۆن',
      methods: {
        direct: {
          label: 'بە یەک کرتە',
          note: 'iOS 17.4 و سەرووتر، لە هەمان ئایفۆن.',
          steps: [
            `eSIMەکەت لە [${bookingsName.ku}] لەسەر هەمان ئایفۆن بکەرەوە و [Install eSIM] دابگرە.`,
            'لەسەر پەیامی «Activate New eSIM» [Allow] دابگرە.',
            '[Continue] دابگرە و چەند خولەکێک لەسەر هەمان شاشە بمێنەوە.',
            'کاتێک eSIMەکە زیاد کرا [Done] دابگرە.',
          ],
        },
        qr: {
          label: 'کۆدی QR',
          note: 'لە شاشەیەکی تر یان کاغەزێکی چاپکراو وێنەی بگرە.',
          steps: [
            '[Settings] ← [Cellular] (یان [Mobile Service]) بکەرەوە.',
            '[Add eSIM] دابگرە.',
            '[Use QR Code] دابگرە و وێنەی کۆدی ڕەحاڵ بگرە.',
            '[Continue] دابگرە، چەند خولەکێک چاوەڕێ بکە، پاشان [Done].',
          ],
        },
        manual: {
          label: 'نووسینی کۆد',
          note: `کۆدەکان لە ${bookingsName.ku} کۆپی بکە.`,
          steps: [
            '[Settings] ← [Cellular] ← [Add eSIM] بکەرەوە.',
            '[Use QR Code] دابگرە، پاشان [Enter Details Manually].',
            `[SM-DP+ Address] و [Activation Code] لە ${bookingsName.ku} بلکێنە.`,
            '[Confirmation Code] بە بەتاڵی جێبهێڵە، [Next] دابگرە، چاوەڕێ بکە، پاشان [Done].',
          ],
        },
      },
      after: [
        'ناوێک بۆ هێڵە نوێیەکە دابنێ، بۆ نموونە «Rahal Türkiye».',
        'ژمارە عێراقییەکەت ([Primary]) بۆ پەیوەندی، نامە و [iMessage & FaceTime] بهێڵەرەوە.',
        'لە [Cellular Data] بۆ ئێستا ژمارە عێراقییەکەت بهێڵەرەوە و [Allow Cellular Data Switching] بکوژێنەوە.',
      ],
      arrival: [
        '[Settings] ← [Cellular] بکەرەوە و هێڵی ڕەحاڵ دابگرە.',
        '[Turn On This Line] و [Data Roaming] هەڵبکە.',
        'بگەڕێوە و [Cellular Data] بخە سەر هێڵی ڕەحاڵ.',
        '[Data Roaming] لەسەر هێڵە عێراقییەکەت بکوژێنەوە، بۆ ئەوەی کرێت لێ نەبڕدرێت.',
      ],
    },
    samsung: {
      label: 'سامسۆنگ',
      methods: {
        qr: {
          label: 'کۆدی QR',
          note: 'لە شاشەیەکی تر یان کاغەزێکی چاپکراو وێنەی بگرە.',
          steps: [
            '[Settings] ← [Connections] ← [SIM manager] بکەرەوە.',
            '[Add eSIM] دابگرە.',
            '[Scan QR code from service provider] دابگرە و وێنەی کۆدی ڕەحاڵ بگرە.',
            '[Add] دابگرە و چەند خولەکێک چاوەڕێ بکە.',
          ],
        },
        manual: {
          label: 'نووسینی کۆد',
          note: `کۆدەکە لە ${bookingsName.ku} کۆپی بکە.`,
          steps: [
            '[Settings] ← [Connections] ← [SIM manager] ← [Add eSIM] بکەرەوە.',
            '[Scan QR code from service provider] دابگرە، پاشان [Enter activation code].',
            `کۆدی چالاککردن بە تەواوی لە ${bookingsName.ku} بلکێنە (بە LPA:1$ دەست پێدەکات).`,
            '[Continue] دابگرە، پاشان [Add]، و چەند خولەکێک چاوەڕێ بکە.',
          ],
        },
      },
      after: [
        'لە [SIM manager] eSIMە نوێیەکە دابگرە و ناوی لێ بنێ، بۆ نموونە «Rahal Türkiye».',
        '[Calls] و [Messages] لەسەر سیمە عێراقییەکەت بهێڵەرەوە.',
      ],
      arrival: [
        '[Settings] ← [Connections] ← [SIM manager] بکەرەوە و eSIMی ڕەحاڵ هەڵبکە.',
        'لە ژێر [Preferred SIMs]، [Mobile data] بخە سەر eSIMی ڕەحاڵ.',
        'بڕۆ بۆ [Connections] ← [Mobile networks] و [Data roaming] هەڵبکە.',
      ],
      note: 'لە مۆبایلە کۆنەکانی گالاکسی ناوەکان کەمێک جیاوازن، وەک [SIM card manager] یان [Add mobile plan].',
    },
    android: {
      label: 'پیکسڵ و ئەندرۆیدی تر',
      methods: {
        qr: {
          label: 'کۆدی QR',
          note: 'لە شاشەیەکی تر یان کاغەزێکی چاپکراو وێنەی بگرە.',
          steps: [
            '[Settings] ← [Network & internet] ← [SIMs] بکەرەوە.',
            '[Add SIM] دابگرە، پاشان [Download a SIM instead?] یان [Set up an eSIM].',
            'وێنەی کۆدی ڕەحاڵ بگرە.',
            '[Download] دابگرە و چەند خولەکێک چاوەڕێ بکە.',
          ],
        },
        manual: {
          label: 'نووسینی کۆد',
          note: `کۆدەکە لە ${bookingsName.ku} کۆپی بکە.`,
          steps: [
            '[Settings] ← [Network & internet] ← [SIMs] ← [Add SIM] بکەرەوە.',
            '[Download a SIM instead?] دابگرە، پاشان لە شاشەی وێنەگرتن [Need help?] ← [Enter it manually].',
            `کۆدی چالاککردن لە ${bookingsName.ku} بلکێنە.`,
            '[Continue] دابگرە، پاشان [Download]، و چەند خولەکێک چاوەڕێ بکە.',
          ],
        },
      },
      after: [
        'بە ئایکۆنی قەڵەمەکە ناوێک بۆ سیمە نوێیەکە دابنێ، بۆ نموونە «Rahal Türkiye».',
        '[Calls] و [Texts] لەسەر سیمە عێراقییەکەت بهێڵەرەوە.',
      ],
      arrival: [
        '[Settings] ← [Network & internet] ← [SIMs] بکەرەوە و eSIMی ڕەحاڵ دابگرە.',
        '[Use SIM] و [Roaming] هەڵبکە.',
        'لە [Mobile data]، eSIMی ڕەحاڵ هەڵبژێرە.',
      ],
      note: 'لە مۆبایلەکانی تری ئەندرۆید (شاومی، ئۆپۆ، هۆنەر و هیتر) هەنگاوەکان نزیکەی هەمانن، لە ژێر [Settings] ← [SIM cards] یان [Mobile network].',
    },
  },
}

export const esimInstall: Localized<EsimInstallCopy> = { ar, en, ku }
