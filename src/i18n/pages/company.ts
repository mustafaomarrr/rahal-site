/**
 * Copy for the help and company pages: /help, /about, /app, /maktab-rahal, /careers, /privacy and the 404.
 * Sources, marked per group:
 *   LIVE  = from live rahal.net in that locale (docs/inventory/{ar,en,ku}/<page>.md), shortened where long
 *   NEW   = new microcopy for the design phase – review (Kurdish = draft)
 *   PH    = placeholder text for the layout, to be replaced by the Rahal team
 */
import type { Localized } from '../../lib/i18n'

export type CompanyCopy = typeof ar

const ar = {
  // NEW (placeholder frame labels)
  ph: { image: 'صورة', screen: 'شاشة من التطبيق', team: 'صورة الفريق', office: 'صورة من المكتب' },

  help: {
    // NEW
    meta: { title: 'المساعدة والأسئلة الشائعة', description: 'أجوبة لأكثر الأسئلة عن الحجز والدفع وeSIM، وطرق التواصل ويا فريق رحّال.' },
    lead: 'أجوبة لأكثر الأسئلة تكراراً، وإذا تحتاج أكثر فريقنا وياك.',
    topics: 'تصفّح حسب الموضوع',
    categories: { booking: 'الحجز', payments: 'الدفع', esim: 'eSIM', account: 'عن رحّال', travel: 'السفر' },
    contact: {
      title: 'تواصل معنا',
      // LIVE (app showcase support line)
      lead: 'فريقنا متاح 24/7 عبر الواتساب والتطبيق',
      whatsapp: 'واتساب',
      whatsappLine: 'أسرع طريقة توصلنا بيها',
      phone: 'اتصل بينا',
      email: 'البريد الإلكتروني',
      office: 'مكتبنا',
      officeLine: 'العراق',
    },
  },

  about: {
    meta: { title: 'من نحن', description: 'تعرّف على رحّال، تطبيق السفر داخل SuperQi ووكيل السفر المعتمد من IATA في بغداد: قصتنا، رسالتنا، رؤيتنا، وركائزنا الأربع.' },
    // LIVE
    title: 'رحلتنا بدأت بخطوة أولى',
    lead: 'رحّال هو تطبيق السفر الكامل جوّا SuperQi. كل شي يخص سفرتك من الطيارة للفندق لشريحة eSIM بمكان واحد وبضغطة وحدة.',
    // GEO summary (Dec 17): facts from the live footer (name, IATA, SuperQi, Baghdad), services and contact.
    summary: {
      title: 'شنو هو رحّال؟',
      body: 'رحّال (رحّال للسياحة والسفر) تطبيق سفر عراقي ووكيل سفر معتمد من IATA، مقرّه بغداد، وجزء من منظومة SuperQi. من داخل تطبيق SuperQi تحجز تذاكر الطيران والفنادق، وتشتري باقات eSIM للسفر، وتدفع بالدينار العراقي بالبطاقة أو المحفظة أو بالأقساط بدون فوائد (0%).',
      facts: [
        { label: 'المقر', value: 'بغداد، العراق' },
        { label: 'الاعتماد', value: 'وكيل معتمد من IATA' },
        { label: 'جزء من', value: 'منظومة SuperQi' },
        { label: 'الخدمات', value: 'طيران، فنادق، eSIM، دفع بالأقساط' },
      ],
    },
    story: {
      eyebrow: 'القصة',
      title: 'لأن الحاجة إلى التنقل لا تتوقف',
      body: [
        'الحاجة إلى الوصول لا تتوقف حين يصعب العالم، بل تكبر. كل شخص يحاول المساعدة، لكن لم يُبنَ شيء للمسافر العراقي، بجواز سفره وسياقه ولغته، الذي يحتاج ببساطة جواباً واضحاً وشخصاً يبقى بجانبه حتى يصل.',
        'رحّال بُني لهذا: رفيقك الذي يصلك بالعالم بضغطة واحدة، داخل SuperQi.',
      ],
      nameTitle: 'كلمةٌ تعني أكثر من مجرّد مسافر',
      name: 'الرحّال من جعل الحركةَ نهجَ حياة؛ من يخرج إلى العالم لا هروباً، بل وصولاً وتعلّماً وعودةً مختلفاً. سمّينا هذه المنصة باسم كلّهم.',
    },
    // NEW (section title) + nav labels from ui.ts for the cards
    services: { title: 'شنو نقدّم', lead: 'كل خدمات سفرتك بمكان واحد.' },
    // LIVE
    mission: {
      title: 'نبني رفيق السفر الأكثر ثقة بالمنطقة',
      missionLabel: 'رسالتنا',
      mission: 'نطمح نصير رفيق السفر الأكثر ثقة بالشرق الأوسط، التطبيق اللي تلجأله جوّا SuperQi، واللي يربط الملايين بالعالم بضغطة وحدة.',
      visionLabel: 'رؤيتنا',
      vision: 'نتصوّر منطقة يكون بيها السفر مو رفاهية، إنما أسلوب حياة: بمتناول الجميع، وبسيط، ومدعوم بابتكار محلي.',
    },
    pillars: {
      title: 'أربع ركائز نبني عليها',
      items: [
        { title: 'البساطة', body: 'يعرفك زين؛ الأسعار بالدينار العراقي بس، تضيف تفاصيلك مرة وحدة، وحجز سريع وبسيط.' },
        { title: 'أسعار بمتناولك', body: 'صديق جيبك؛ أسعار صافية منافسة، ودفع بالتقسيط للمؤهّلين، وباقات سفر مدروسة بكل تفاصيلها.' },
        { title: 'موثوقية', body: 'جوّا SuperQi؛ بياناتك محمية، ودفعاتك آمنة.' },
        { title: 'كلشي بمكان واحد', body: 'طيران، فنادق، شرائح eSIM، مواصلات وتأمين تذاكر، تأمين صحي للسفر، وباقات سفر.' },
      ],
      iata: 'وكيل معتمد من IATA',
    },
    // NEW
    join: {
      title: 'اشتغل ويانا',
      careersTitle: 'الوظائف',
      careersBody: 'شوف الوظائف المفتوحة بفريق رحّال.',
      careersCta: 'شوف الوظائف',
      maktabTitle: 'مكتب رحّال',
      maktabBody: 'برنامجنا التدريبي للطاقات الشبابية العراقية.',
      maktabCta: 'اعرف عن البرنامج',
    },
    // LIVE
    closing: 'رحلتك تبدي بخطوة. وإحنا وياك بكل خطوة.',
  },

  app: {
    meta: { title: 'تطبيق رحّال', description: 'احصل على رحّال داخل تطبيق SuperQi واحجز بأقل من دقيقتين: دفع آمن بالدينار العراقي أو بالأقساط، وكل تفاصيل رحلتك بجيبك دائماً.' },
    // LIVE
    title: 'احصل على رحّال داخل تطبيق SuperQi',
    lead: 'حمل تطبيق رحّال داخل SuperQi وأحجز في اقل من دقيقتين.',
    features: {
      title: 'رحلتك بجيبك دائما',
      items: [
        { title: 'دفع آمن بالدينار العراقي', body: 'ادفع بصورة مباشرة من داخل تطبيق SuperQi بكل سهولة. أو اختار ميزة الدفع بالاقساط!' },
        { title: 'تذكرتك بدون طباعة', body: 'معلوماتك تكتبها مرة وحدة وبس' },
        { title: 'دعم على مدار الساعة', body: 'فريقنا متاح 24/7 عبر الواتساب والتطبيق' },
      ],
    },
    // NEW (titles) + BRIEF steps from ui.ts handoff.steps
    steps: {
      title: 'تبدي بثلاث خطوات',
      lines: ['نزّل تطبيق SuperQi من المتجر إذا ما عندك.', 'افتح رحّال من داخل SuperQi.', 'اختار رحلتك وادفع بالدينار.'],
      // LIVE (/openapp/rahal)
      note: 'التطبيق يشتغل على التلفون مو على الكومبيوتر. صوّر الرمز بكاميرا تلفونك وراح ينفتح التطبيق مباشرة.',
    },
    faqTitle: 'أسئلة عن التطبيق',
    ctaTitle: 'جاهز تبدي؟',
  },

  maktab: {
    meta: { title: 'مكتب رحّال', description: 'مكتب رحّال: برنامج تدريبي للطاقات الشبابية العراقية، تشتغل بيدك من أول يوم ويا فريق رحّال.' },
    // LIVE
    lead: 'البرنامج صممناه خصيصاً للطاقات الشبابية العراقية الي تطمح تتعلم، تبدع، وتنتج ويا فريق من الخبراء بمختلف المجالات.',
    applyCta: 'قدّم هسّه',
    what: {
      title: 'شنو هو مكتب رحّال؟',
      body: [
        'بهذا البرنامج، انسى المحاضرات النظرية المملة الي ما بيها تطبيق عملي!',
        'ويانا راح تشتغل بيدك من أول يوم؛ راح تنتج، تصمم، وتكون جزء أساسي من فريق عنده أهداف حقيقية يشتغل حتى يحققها كل شهر.',
        'وبالنهاية؟ راح تتخرج وعندك مجموعة أعمال تقوي بيها الـ CV مالتك.',
      ],
      quote: 'تدريبنا بمكتب رحّال بالضبط يشبه موسم البرتقال.',
      quoteBody: 'فترة متروسة طاقة وحيوية، وممكن تحس بيها بشوية فوضى وتحديات بالبداية. بس من توصل للنهاية وتحصد الي زرعته، راح تتأكد إنو كل لحظة چانت تستاهل.',
    },
    get: {
      title: 'شنو راح تسوي بهذا البرنامج؟',
      items: [
        { title: 'تكتشف رحّال عن قرب', body: 'راح تشوف شغلنا اليومي بعينك، وتعرف أهدافنا، وشلون نطبق قيمنا على أرض الواقع.' },
        { title: 'تاخذ جولة بالأقسام', body: 'راح تتعرف على كل أقسام الشركة، وتفهم شلون تتكامل وتشتغل ويا بعضها.' },
        { title: 'تتخصص وتنتج', body: 'كل متدرب راح يركز بقسم معين، يشتغل بي بيده، ويطلع إنتاج حقيقي.' },
        { title: 'تشتغل بروح الفريق', body: 'راح تتعاون ويا متدربين مثلك بالبرنامج، تتشاركون الأفكار وتتدربون سوية.' },
        { title: 'تحل المشاكل الحقيقية', body: 'راح تعيش تحديات ومشاكل الشغل الفعلية، وتتعلم شلون تفكر وتحلها.' },
        { title: 'تعيش أجواء الشركات', body: 'راح تداوم ويانا بالمكتب، وتشوف طبيعة بيئة العمل الاحترافية بشكل يومي.' },
      ],
    },
    who: {
      title: 'هذا البرنامج المن؟',
      items: [
        { title: 'للطلاب والخريجين العراقيين', body: 'الي عدهم الوقت والالتزام للدوام 3 أيام من المكتب، ويومين أونلاين.' },
        { title: 'للي يدورون خبرة حقيقية', body: 'سواء چنت خريج جديد تدور خبرة عملية، أو عندك خبرة بسيطة وتريد تطورها.' },
        { title: 'لأصحاب الطاقة العالية', body: 'الناس الي عدهم شغف وحماس للشغل، بس بعدهم ملاگين المكان الصح.' },
        { title: 'للي ما يخافون من الغلط', body: 'ندور على ناس مستعدة تغلط حتى تتعلم، تحاول، تبدع، وتكتشف الحلول بنفسها.' },
      ],
    },
    criteria: {
      title: 'معايير القبول',
      items: [
        { label: 'العمر', body: 'من 18 إلى 25 سنة، سواء چنت طالب أو خريج.' },
        { label: 'الموقع', body: 'من العراق، بشرط تكون عندك إمكانية الحضور الفعلي لمكتبنا ببغداد، أو تشارك بالشغل الميداني وقت الحملات.' },
        { label: 'الخبرة', body: 'تمتلك خبرة عملية بسيطة وتطمح تطورها.' },
        { label: 'اللغة', body: 'تگدر تتواصل وتحجي عربي وإنجليزي بصورة مفهومة. مو شرط بطلاقة.' },
        { label: 'التفرغ', body: 'عندك وقت كافي وتفرغ يخليك تستفاد من كل تفصيلة بالبرنامج.' },
        { label: 'الشخصية', body: 'ندور على شخص مهذب، محترف، يحترم قوانين العمل، وعنده استعداد كامل للتعلم.' },
      ],
    },
    apply: {
      title: 'قدّم هسّه',
      // LIVE (form intro, split into steps)
      steps: ['املأ الاستمارة', 'أرفق سيرتك الذاتية (PDF)', 'فريقنا راح يتواصل ويّاك'],
      // NEW
      note: 'استمارة التقديم تنضاف هنا قريباً. لحد ذاك الوقت، تواصل ويانا.',
      cta: 'تواصل معنا',
      // LIVE
      closing: 'رحّال موجود حتى ينطي راحة البال للمسافر العراقي. ومكتب رحّال هو المكان الي بيه هذا الوعد يصير حقيقة. جيب همّتك وقدّم هسه.',
    },
    faqTitle: 'الأسئلة الشائعة',
    faq: [
      { q: 'منو يكدر يقدّم؟', a: 'الطلاب والخرّيجين العراقيين، اللي عدهم طاقة، وتفكيرهم يدوّر عالحلول، ومستعدين يتعبون على شغل حقيقي.' },
      { q: 'الشغل عن بُعد؟', a: 'لا، مو كامل عن بُعد. الدوام 3 أيام بالمكتب ويومين أونلاين، ولازم تكون تگدر تحضر لمكتبنا ببغداد، أو تشارك بالشغل الميداني وقت الحملات.' },
    ],
  },

  careers: {
    meta: { title: 'الوظائف', description: 'الوظائف المفتوحة بفريق رحّال، والقيم اللي نشتغل بيها كل يوم. إذا ما لكيت شي يناسبك اليوم، ارجع باچر، الفريق يكبر.' },
    // LIVE
    lead: 'كل وظيفة مفتوحة تلكاها هنا. إذا ما لكيت شي يناسبك اليوم، ارجع باچر، الفريق يكبر.',
    rolesCta: 'شوف الوظائف',
    values: {
      title: 'شنو يمثّل رحّال؟',
      lead: 'هاي مو شعارات. هاي الطريقة اللي نشتغل بيها كل يوم.',
      items: [
        { title: 'المسافر همّنا الأول', body: 'قبل أي قرار، نسأل: شنو يفيد المسافر؟' },
        { title: 'نشتغل كأنها شركتنا', body: 'ماكو عدنا "مو شغلي"... كلنا ناخذ المبادرة ونتحمّل المسؤولية' },
        { title: 'نخلّيها تصير', body: 'ما نعرف "ما يصير"... نوصّلها للنهاية مهما صار' },
        { title: 'نحجي بالأرقام، مو بالتخمين', body: 'قراراتنا مبنية على حقائق، مو على "أحس" و"يمكن"' },
        { title: 'نبتكر ونبسّط', body: 'عدنا أحسن حل هو أبسط حل' },
        { title: 'كلنا إيد وحدة', body: 'ماكو "قسمي وقسمك"... هدفنا واحد ونوصله سوية' },
        { title: 'نختار الزين... ونسوّيه أزين', body: 'نعيّن على القيم والقابلية، ونطوّر بلا توقف' },
        { title: 'نفكّر كفريق، مو كأفراد', body: 'نناقش الفكرة، مو الشخص... وبكل احترام' },
      ],
    },
    roles: {
      title: 'الوظائف المفتوحة',
      // PH
      sample: 'أمثلة للتصميم. الوظائف الحقيقية تنضاف لاحقاً.',
      role: 'اسم الوظيفة',
      team: 'الفريق',
      details: 'التفاصيل',
      // LIVE (empty state)
      empty: 'ماكو وظائف مفتوحة هسّه',
      emptyBody: 'الفريق يكبر، ارجع وشوفنا قريب.',
    },
    // NEW
    cv: { title: 'ما لگيت وظيفة تناسبك؟', body: 'دز سيرتك الذاتية على بريدنا، ونتواصل وياك من تنفتح وظيفة تناسبك.' },
    maktab: { title: 'تدور تدريب؟', body: 'مكتب رحّال برنامجنا التدريبي للطلاب والخريجين.', cta: 'اعرف عن مكتب رحّال' },
  },

  privacy: {
    meta: { title: 'سياسة الخصوصية', description: 'سياسة الخصوصية في رحّال: شلون نجمع بياناتك ونستخدمها ونخزنها ونحميها لما تستخدم موقعنا وتطبيقنا وخدماتنا. مصمّم للمسافرين العراقيين.' },
    // LIVE
    eyebrow: 'خصوصيتك أولاً',
    lead: 'مصمّم للمسافرين العراقيين. نحمي خصوصيتك لنمنحك راحة البال.',
    // NEW
    toc: 'بهذه الصفحة',
    datePending: 'يُضاف التاريخ لاحقاً',
    // LIVE
    sections: [
      { id: 'commitment', title: 'التزامنا', body: 'تلتزم رحّال بحماية خصوصيتك واحترام بياناتك الشخصية. نوضح هنا كيف نقوم بجمع بياناتك واستخدامها وتخزينها وحمايتها عند استخدامك لموقعنا أو تطبيقنا أو خدماتنا. تم تصميم خدماتنا خصيصاً للمسافرين العراقيين، ونعمل وفق أفضل الممارسات العالمية لحماية البيانات.' },
      { id: 'collect', title: 'ماذا نجمع؟', body: 'قد نقوم بجمع بيانات مثل الاسم، البريد الإلكتروني، رقم الهاتف، تفاصيل الحجوزات، بيانات المسافرين، معلومات الدفع (عبر مزودي خدمات آمنين)، بالإضافة إلى بيانات الاستخدام مثل نوع الجهاز وعنوان IP، والمراسلات التي تتم عبر واتساب أو البريد الإلكتروني أو داخل التطبيق.' },
      { id: 'use', title: 'كيف نستخدم بياناتك؟', body: 'نستخدم هذه البيانات لإدارة الحجوزات، تقديم الدعم، تحسين تجربتك، تخصيص الخدمات، إرسال تحديثات وعروض مناسبة، وضمان أمان المنصة ومنع أي استخدام غير مشروع.' },
      { id: 'sharing', title: 'مشاركة البيانات', body: 'قد نشارك البيانات مع شركاء موثوقين مثل شركات الطيران والفنادق، مزودي خدمات التأشيرات، مزودي الدفع، وشركاء التقنية، وذلك فقط لتقديم الخدمة المطلوبة. نحن لا نقوم ببيع بياناتك.' },
      { id: 'transfer', title: 'نقل البيانات', body: 'نظراً لطبيعة خدمات السفر، قد يتم نقل البيانات خارج بلد إقامتك، مع الالتزام بإجراءات حماية مناسبة وفق المعايير الدولية.' },
      { id: 'retention', title: 'الاحتفاظ بالبيانات', body: 'نحتفظ بالبيانات فقط للمدة اللازمة لتقديم الخدمة، والالتزام بالمتطلبات القانونية، وتحسين الأداء.' },
      { id: 'rights', title: 'حقوقك', body: 'يحق لك الوصول إلى بياناتك، تعديلها، طلب حذفها عند الإمكان، أو الاعتراض على بعض الاستخدامات. يمكنك التواصل معنا عبر البريد الإلكتروني لأي طلب أو استفسار.' },
      { id: 'security', title: 'الأمن والحماية', body: 'نطبق إجراءات أمنية وتقنية لحماية بياناتك من الوصول غير المصرح به أو الفقدان أو سوء الاستخدام.' },
      { id: 'cookies', title: 'ملفات تعريف الارتباط', body: 'نستخدم ملفات تعريف الارتباط لتحسين الأداء وفهم سلوك المستخدم وتطوير الخدمات، ويمكنك التحكم بها عبر إعدادات المتصفح.' },
      { id: 'links', title: 'روابط خارجية', body: 'قد يحتوي الموقع على روابط خارجية، ونحن غير مسؤولين عن سياسات الخصوصية الخاصة بها.' },
      { id: 'updates', title: 'تحديث الإشعار', body: 'قد نقوم بتحديث هذا النص من وقت لآخر بما يتناسب مع تطوير خدماتنا.' },
      { id: 'contact', title: 'للتواصل', body: 'لأي استفسار بخصوص الخصوصية، يمكنك مراسلتنا عبر' },
    ],
    closing: 'نحن هنا لحماية رحلتك، تبدأ من بياناتك.',
  },

  // NEW
  notFound: {
    title: 'الصفحة غير موجودة',
    headline: 'ما لگينا هالصفحة',
    lead: 'يمكن الرابط تغيّر أو انحذف. دوّر على رحلتك من هنا، أو روح لصفحة ثانية.',
    elsewhere: 'أو روح إلى',
    home: 'الرئيسية',
    services: 'خدماتنا',
    help: 'المساعدة',
    image: 'صورة توضيحية',
  },
}

const en: Localized<CompanyCopy>['en'] = {
  ph: { image: 'Image', screen: 'App screen', team: 'Team photo', office: 'Office photo' },

  help: {
    meta: { title: 'Help and FAQ', description: 'Answers to common questions about booking, payments and eSIM, and how to reach the Rahal team.' },
    lead: 'Answers to the questions we hear most. Need more? Our team is here.',
    topics: 'Browse by topic',
    categories: { booking: 'Booking', payments: 'Payments', esim: 'eSIM', account: 'About Rahal', travel: 'Travel' },
    contact: {
      title: 'Contact us',
      lead: 'Our team is available 24/7 via WhatsApp and the app',
      whatsapp: 'WhatsApp',
      whatsappLine: 'The fastest way to reach us',
      phone: 'Call us',
      email: 'Email',
      office: 'Our office',
      officeLine: 'Iraq',
    },
  },

  about: {
    meta: { title: 'About Us', description: 'Learn about Rahal, the travel app inside SuperQi and an IATA accredited agent in Baghdad: our story, mission, vision and four pillars.' },
    title: 'Our journey started with the first step',
    lead: 'Rahal is your everything travel app inside SuperQi. Everything for your trip — flights, hotels, eSIM — in one place, one tap away.',
    summary: {
      title: 'What is Rahal?',
      body: 'Rahal (Rahal Tourism & Travel) is an Iraqi travel app and an IATA accredited travel agent based in Baghdad, part of the SuperQi ecosystem. Inside the SuperQi app you can book flights and hotels, buy travel eSIM bundles, and pay in Iraqi dinars by card or wallet, or in 0% installments.',
      facts: [
        { label: 'Based in', value: 'Baghdad, Iraq' },
        { label: 'Accreditation', value: 'IATA accredited agent' },
        { label: 'Part of', value: 'The SuperQi ecosystem' },
        { label: 'Services', value: 'Flights, hotels, eSIM, installments' },
      ],
    },
    story: {
      eyebrow: 'The Story',
      title: 'Because the need to move never stops',
      body: [
        "The need to arrive doesn't stop when the world gets hard. It grows. Everyone tries to help, but nothing was ever built for the Iraqi traveler - with their passport, their context, their language - who simply needs a clear answer and someone who stays beside them until they arrive.",
        'Rahal was built for exactly this: your companion that connects you to the world with one tap, inside SuperQi.',
      ],
      nameTitle: 'A word that means more than “traveler”',
      name: 'A Rahal is someone who made movement a way of life - who goes out into the world not to escape, but to arrive, to learn, and to return changed. We named this platform after all of them.',
    },
    services: { title: 'What we offer', lead: 'Everything for your trip in one place.' },
    mission: {
      title: "Building the region's most trusted travel companion",
      missionLabel: 'Mission',
      mission: "To become the Middle East's most trusted travel companion, the go-to app inside SuperQi that connects millions to the world with one tap.",
      visionLabel: 'Vision',
      vision: 'A region where travel is no longer a luxury but a way of life: affordable, effortless, and powered by local innovation.',
    },
    pillars: {
      title: 'Four pillars we build on',
      items: [
        { title: 'Simplicity', body: 'Knows you well; IQD-only pricing, add your details once, fast and simple booking.' },
        { title: 'Affordability', body: 'Pocket-friendly; competitive net rates, BNPL for eligible users, and travel packages with every detail thought through.' },
        { title: 'Trustworthy', body: 'Inside SuperQi; your data is safe, your payments are safe.' },
        { title: 'Convenient', body: 'All in one place; flights, hotels, eSIM, transfers and ticket insurance, travel health insurance, and packages.' },
      ],
      iata: 'IATA Accredited Agent',
    },
    join: {
      title: 'Work with us',
      careersTitle: 'Careers',
      careersBody: 'See the open roles on the Rahal team.',
      careersCta: 'See open roles',
      maktabTitle: 'Maktab Rahal',
      maktabBody: 'Our training programme for young Iraqis.',
      maktabCta: 'About the programme',
    },
    closing: "Your journey starts with one step. And we're with you every step.",
  },

  app: {
    meta: { title: 'Rahal App', description: 'Get Rahal inside the SuperQi app and book in less than two minutes: secure payment in Iraqi dinars or in instalments, and every detail of your trip always in your pocket.' },
    title: 'Get Rahal inside the SuperQi app',
    lead: 'Get Rahal inside SuperQi and book in less than two minutes.',
    features: {
      title: 'Your journey always in your pocket',
      items: [
        { title: 'Secure payment in Iraqi dinars', body: 'Pay directly inside the SuperQi app with ease, or choose to pay in instalments.' },
        { title: 'Your ticket, no printing', body: 'You enter your details once, and that is it.' },
        { title: '24/7 support', body: 'Our team is available 24/7 on WhatsApp and in the app.' },
      ],
    },
    steps: {
      title: 'Start in three steps',
      lines: ["Download SuperQi from your store if you don't have it.", 'Open Rahal inside SuperQi.', 'Pick your trip and pay in IQD.'],
      note: "The app works on your phone, not on a computer. Scan the code with your phone's camera and the app opens straight away.",
    },
    faqTitle: 'Questions about the app',
    ctaTitle: 'Ready to start?',
  },

  maktab: {
    meta: { title: 'Maktab Rahal', description: 'Maktab Rahal: a training programme for young Iraqis. Work hands-on from day one with the Rahal team.' },
    lead: 'We built it for young Iraqis who want to learn, create, and produce alongside a team of experts across every discipline.',
    applyCta: 'Apply now',
    what: {
      title: 'What is Maktab Rahal?',
      body: [
        'Forget theory lectures with nothing practical in them.',
        'You work with your hands from day one. You produce, you design, and you become a real part of a team with actual targets it has to hit every month.',
        'And at the end? You graduate with a body of work that strengthens your CV.',
      ],
      quote: 'Training at Maktab Rahal is exactly like orange season.',
      quoteBody: 'A stretch full of energy, a bit chaotic and demanding at the start. But once you reach the end and harvest what you planted, you will know every moment was worth it.',
    },
    get: {
      title: 'What you will do',
      items: [
        { title: 'See Rahal up close', body: 'Watch our daily work with your own eyes, learn our goals, and see how we put our values into practice.' },
        { title: 'Tour the departments', body: 'Get to know every part of the company and how they fit together.' },
        { title: 'Specialise and produce', body: 'Every trainee focuses on one department, works in it directly, and ships real output.' },
        { title: 'Work as a team', body: 'Collaborate with the other trainees, share ideas, and learn together.' },
        { title: 'Solve real problems', body: 'Live through the actual challenges of the work and learn how to think them through.' },
        { title: 'Experience a real workplace', body: 'You will be in the office with us, seeing a professional environment day to day.' },
      ],
    },
    who: {
      title: 'Who this is for',
      items: [
        { title: 'Iraqi students and graduates', body: 'Who have the time and the commitment for 3 days in the office and 2 days online.' },
        { title: 'People after real experience', body: 'Whether you are a fresh graduate looking for practical experience, or you already have a little and want to sharpen it.' },
        { title: 'People with high energy', body: 'Those with drive and enthusiasm who have not yet found the right place to spend it.' },
        { title: 'People who are not afraid to be wrong', body: 'We are looking for people ready to make mistakes in order to learn, to try, to create, and to find the answers themselves.' },
      ],
    },
    criteria: {
      title: 'Entry criteria',
      items: [
        { label: 'Age', body: '18 to 25, student or graduate.' },
        { label: 'Location', body: 'Iraq, on the condition that you can attend our office in Baghdad in person, or join the on-ground work during campaigns.' },
        { label: 'Experience', body: 'You have some practical experience and want to develop it.' },
        { label: 'Language', body: 'You can communicate in Arabic and English well enough to be understood. Not fluency.' },
        { label: 'Availability', body: 'You have enough time and focus to get something out of every part of the programme.' },
        { label: 'Character', body: 'We are looking for someone polite and professional, who respects how work is done and is genuinely ready to learn.' },
      ],
    },
    apply: {
      title: 'Apply now',
      steps: ['Fill in the form', 'Attach your CV (PDF)', 'Our team will be in touch'],
      note: 'The application form will be added here soon. Until then, get in touch with us.',
      cta: 'Contact us',
      closing: 'Rahal exists to give the Iraqi traveller peace of mind. Maktab Rahal is where that promise is made real. Bring your energy and apply now.',
    },
    faqTitle: 'FAQ',
    faq: [
      { q: 'Who can apply?', a: 'Iraqi students and graduates with energy, a solutions mindset, and the readiness to get stuck in with real work.' },
      { q: 'Is it remote?', a: 'Not fully. It is 3 days in the office and 2 online, and you need to be able to attend our office in Baghdad, or join the on-ground work during campaigns.' },
    ],
  },

  careers: {
    meta: { title: 'Careers', description: 'Open roles on the Rahal team, and the values we work by every day. Nothing that fits today? Check back soon. The team is growing.' },
    lead: 'Every open role is listed here. Nothing that fits today? Check back soon. The team is growing.',
    rolesCta: 'See open roles',
    values: {
      title: 'What does Rahal stand for?',
      lead: "These aren't slogans. They're how we work, every day.",
      items: [
        { title: 'The Traveler Comes First', body: 'Before any decision, we ask: what helps the traveler?' },
        { title: 'We Work Like Owners', body: 'There\'s no "not my job" here... we all take initiative and own the outcome' },
        { title: 'Make It Happen', body: 'We don\'t know "can\'t be done"... we take it to the finish line, no matter what' },
        { title: 'We Talk Numbers, Not Hunches', body: 'Our decisions are built on facts, not "I feel" and "maybe"' },
        { title: 'Invent and Simplify', body: 'For us, the best solution is the simplest one' },
        { title: 'One Team, One Goal', body: 'No "my department and yours"... one goal, and we reach it together' },
        { title: 'Hire the Best, Make Them Better', body: 'We hire for values and potential, and we never stop growing' },
        { title: 'Think as a Team, Not Individuals', body: 'We debate the idea, not the person... with full respect' },
      ],
    },
    roles: {
      title: 'Open roles',
      sample: 'Examples for the design. Real roles will be added later.',
      role: 'Role title',
      team: 'Team',
      details: 'Details',
      empty: 'No open roles right now',
      emptyBody: 'The team is growing. Check back soon.',
    },
    cv: { title: "Didn't find a role that fits?", body: "Send your CV to our email and we'll reach out when a role that fits you opens." },
    maktab: { title: 'Looking for training?', body: 'Maktab Rahal is our training programme for students and graduates.', cta: 'About Maktab Rahal' },
  },

  privacy: {
    meta: { title: 'Privacy Policy', description: 'Rahal privacy policy: how we collect, use, store and protect your data when you use our website, app or services. Designed for Iraqi travelers.' },
    eyebrow: 'Privacy First',
    lead: 'Designed for Iraqi travelers. We protect your privacy to give you peace of mind.',
    toc: 'On this page',
    datePending: 'Date to be added',
    sections: [
      { id: 'commitment', title: 'Our Commitment', body: 'Rahal is committed to protecting your privacy and respecting your personal data. Here we explain how we collect, use, store, and protect your data when you use our website, application, or services. Our services are specifically designed for Iraqi travelers, and we operate according to global best practices for data protection.' },
      { id: 'collect', title: 'What Do We Collect?', body: 'We may collect data such as name, email, phone number, booking details, traveler data, payment information (via secure service providers), in addition to usage data such as device type and IP address, and correspondence via WhatsApp, email, or within the app.' },
      { id: 'use', title: 'How Do We Use Your Data?', body: 'We use this data to manage bookings, provide support, improve your experience, personalize services, send updates and appropriate offers, and ensure the security of the platform and prevent any illegal use.' },
      { id: 'sharing', title: 'Data Sharing', body: 'We may share data with trusted partners such as airlines, hotels, visa service providers, payment providers, and technology partners, only to provide the requested service. We do not sell your data.' },
      { id: 'transfer', title: 'Data Transfer', body: 'Due to the nature of travel services, data may be transferred outside your country of residence, with commitment to appropriate protection procedures according to international standards.' },
      { id: 'retention', title: 'Data Retention', body: 'We retain data only for the period necessary to provide the service, comply with legal requirements, and improve performance.' },
      { id: 'rights', title: 'Your Rights', body: 'You have the right to access your data, modify it, request its deletion when possible, or object to certain uses. You can contact us via email for any request or inquiry.' },
      { id: 'security', title: 'Security and Protection', body: 'We implement security and technical procedures to protect your data from unauthorized access, loss, or misuse.' },
      { id: 'cookies', title: 'Cookies', body: 'We use cookies to improve performance, understand user behavior, and develop services. You can control them via browser settings.' },
      { id: 'links', title: 'External Links', body: 'The site may contain external links, and we are not responsible for their privacy policies.' },
      { id: 'updates', title: 'Notice Update', body: 'We may update this text from time to time to suit the development of our services.' },
      { id: 'contact', title: 'Contact', body: 'For any inquiry regarding privacy, you can email us at' },
    ],
    closing: 'We are here to protect your journey, starting with your data.',
  },

  notFound: {
    title: 'Page not found',
    headline: "We couldn't find this page",
    lead: 'The link may have changed or been removed. Search for your trip here, or go somewhere else.',
    elsewhere: 'Or go to',
    home: 'Home',
    services: 'Services',
    help: 'Help',
    image: 'Illustration',
  },
}

/** Kurdish: LIVE where the live /ku site has the text; the rest are drafts for review (Q20). */
const ku: Localized<CompanyCopy>['ku'] = {
  ph: { image: 'وێنە', screen: 'شاشەی ئەپ', team: 'وێنەی تیم', office: 'وێنەی ئۆفیس' },

  help: {
    meta: { title: 'یارمەتی و پرسیارە باوەکان', description: 'وەڵامی پرسیارە باوەکان دەربارەی حجز و پارەدان و eSIM، و چۆنیەتی پەیوەندیکردن بە تیمی ڕەحاڵ.' },
    lead: 'وەڵامی ئەو پرسیارانەی زۆرتر دەکرێن. پێویستت بە زیاتر هەیە؟ تیمەکەمان لەگەڵتە.',
    topics: 'بەپێی بابەت بگەڕێ',
    categories: { booking: 'حجز', payments: 'پارەدان', esim: 'eSIM', account: 'دەربارەی ڕەحاڵ', travel: 'گەشت' },
    contact: {
      title: 'پەیوەندیمان پێوە بکە',
      lead: 'تیمی ئێمە 24 کاتژمێر لە 7 ڕۆژدا لە ڕێگەی واتساپ و ئەپەکە ئامادەی یارمەتیدانە.',
      whatsapp: 'واتساپ',
      whatsappLine: 'خێراترین ڕێگا بۆ گەیشتن بە ئێمە',
      phone: 'پەیوەندی بکە',
      email: 'ئیمەیڵ',
      office: 'ئۆفیسەکەمان',
      officeLine: 'عێراق',
    },
  },

  about: {
    meta: { title: 'دەربارەمان', description: 'ڕەحاڵ بناسە، ئەپی گەشت لە ناو SuperQi و بریکاری بڕوانامەدار لە IATA لە بەغدا: چیرۆکەکەمان، ئەرک، دید و چوار ستوونەکەمان.' },
    title: 'گەشتەکەمان دەستی پێکرد بە هەنگاوی یەکەم',
    lead: 'ڕەحاڵ ئەپی هەموو پێویستییەکانی گەشتە لە ناو SuperQi. هەموو شتێک بۆ گەشتەکەت — فڕین، هوتێل، eSIM — هەمووی لە یەک شوێن، تەنها بە یەک کرتە لەبەردەستن.',
    // Kurdish summary: draft for review (Q20), from the Kurdish footer and services strings.
    summary: {
      title: 'ڕەحاڵ چییە؟',
      body: 'ڕەحاڵ (ڕەحاڵ بۆ گەشت و گوزار) ئەپێکی گەشتی عێراقی و بریکاری گەشتی بڕوانامەدار لە IATA یە، بارەگاکەی لە بەغدایە و بەشێکە لە سیستەمی SuperQi. لە ناو ئەپی SuperQi بلیتی فڕۆکە و هوتێل حجز دەکەیت، پاکێجی eSIM ی گەشت دەکڕیت، و بە دیناری عێراقی بە کارت یان جزدان، یان بێ سوود بە قیست (0%) پارە دەدەیت.',
      facts: [
        { label: 'بارەگا', value: 'بەغدا، عێراق' },
        { label: 'بڕوانامە', value: 'بریکاری بڕوانامەدار لە IATA' },
        { label: 'بەشێک لە', value: 'سیستەمی SuperQi' },
        { label: 'خزمەتگوزارییەکان', value: 'فڕین، هوتێل، eSIM، قیست' },
      ],
    },
    story: {
      eyebrow: 'چیرۆکەکە',
      title: 'چونکە پێویستی بە گواستنەوە هەرگیز ناوەستێت',
      body: [
        'پێویستی بە گەیشتن ناوەستێت کاتێک جیهان سەخت دەبێت. بەڵکو زیاتر دەبێت. هەمووان هەوڵی یارمەتیدان دەدەن، بەڵام هەرگیز شتێک بۆ گەشتیاری عێراقی دروست نەکرابووە؛ بە پاسپۆرتەکەی، دۆخەکەی، و زمانەکەی، کە تەنها وەڵامێکی ڕوون و کەسێکی دەوێت لەگەڵیدا بمێنێتەوە تا بگاتە شوێنی مەبەست.',
        'ڕەحاڵ بۆ هەر ئەمە دروست کراوە: هاوڕێی گەشتەکەت کە بە یەک کرتە لە ناو SuperQi، بە جیهانەوەت دەبەستێتەوە.',
      ],
      nameTitle: 'وشەیەک کە واتایەکی زیاتر لە «گەشتیار» هەیە',
      name: 'ڕەحاڵ کەسێکە کە گەشتکردنی کردووە بە شێوازی ژیان؛ کە دەچێتە دەرەوەی جیهان نەک بۆ هەڵهاتن، بەڵکو بۆ گەیشتن، فێربوون، و گەڕانەوە بە مرۆڤێکی گۆڕاو. ئێمە ناوی ئەم پلاتفۆرمەمان لەسەر هەموو ئەوانە ناو ناوە.',
    },
    services: { title: 'چی پێشکەش دەکەین', lead: 'هەموو شتێک بۆ گەشتەکەت لە یەک شوێن.' },
    mission: {
      title: 'بنیادنانی متمانەپێکراوترین هاوڕێی گەشت لە ناوچەکە',
      missionLabel: 'ئەرک',
      mission: 'ئامانجی ئێمە ئەوەیە ببینە متمانەپێکراوترین هاوڕێی گەشت لە ڕۆژهەڵاتی ناوەڕاست؛ ئەپی سەرەکی لە ناو SuperQi کە بە یەک کرتە ملیۆنان کەس بە جیهان دەبەستێتەوە.',
      visionLabel: 'دیدمان',
      vision: 'ناوچەیەک کە تێیدا گەشتکردن چیتر لوکس نەبێت، بەڵکو ببێتە شێوازێکی ژیان؛ بە نرخێکی گونجاو، بە ئاسانی، و بەهێزی نوێکاریی ناوخۆ.',
    },
    pillars: {
      title: 'چوار ستوون کە بنیاتی خۆمانی لەسەر دەنێین',
      items: [
        { title: 'سادەیی', body: 'باش دەزانێت کێیت؛ نرخەکان تەنها بە دیناری عێراقی، تەنها یەک جار زانیارییەکانت داخڵ بکە، و حجزێکی خێرا و سادە ئەنجام بدە.' },
        { title: 'بە نرخی گونجاو', body: 'گونجاو بۆ گیرفانەکەت؛ نرخی پێشبرکێکارانە، پارەدان بە قست بۆ بەکارهێنەرانی شیاو، و پاکێجی گەشت کە هەموو وردەکارییەکانی بە وردی بۆ بیر لێکراوەتەوە.' },
        { title: 'متمانەپێکراو', body: 'لە ناو SuperQi؛ زانیارییەکانت پارێزراون و پارەدانەکانیشت بە سەلامەتین.' },
        { title: 'ئاسان و گونجاو', body: 'هەموو شتێک لە یەک شوێن؛ فڕین، هوتێل، eSIM، گواستنەوە و بیمەی تیکەت، بیمەی تەندروستی گەشت، و پاکێجەکان.' },
      ],
      iata: 'بریکاری بڕوانامەدار لە IATA',
    },
    join: {
      title: 'لەگەڵمان کار بکە',
      careersTitle: 'هەلی کار',
      careersBody: 'هەلی کارە کراوەکانی تیمی ڕەحاڵ ببینە.',
      careersCta: 'هەلی کارەکان ببینە',
      maktabTitle: 'مەکتەبی ڕەحاڵ',
      maktabBody: 'پڕۆگرامی ڕاهێنانمان بۆ لاوانی عێراقی.',
      maktabCta: 'دەربارەی پڕۆگرامەکە',
    },
    closing: 'گەشتەکەت بە یەک هەنگاو دەست پێدەکات. و ئێمە لەگەڵتین لە هەموو هەنگاوێکدا.',
  },

  app: {
    meta: { title: 'ئەپی ڕەحاڵ', description: 'ڕەحاڵ لە ناو ئەپی SuperQi بەدەست بهێنە و لە کەمتر لە دوو خولەکدا حجز بکە: پارەدانی پارێزراو بە دیناری عێراقی یان بە قیست، و هەموو وردەکارییەکانی گەشتەکەت هەمیشە لە گیرفانتدان.' },
    title: 'ڕەحاڵ لەناو ئەپی SuperQi',
    lead: 'ڕەحاڵ لە ناو SuperQi بەدەست بهێنە و لە ماوەی کەمتر لە دوو خولەکدا گەشتەکەت حجز بکە.',
    features: {
      title: 'گەشتەکەت هەمیشە لە گیرفانتدایە',
      items: [
        { title: 'پارەدانێکی پارێزراو بە دیناری عێراقی', body: 'بە ئاسانی ڕاستەوخۆ لە ناو ئەپی SuperQi پارە بدە، یان پارەدان بە قیست هەڵبژێرە.' },
        { title: 'بلیتەکەت بەبێ چاپکردن', body: 'زانیارییەکانت تەنها یەک جار دەنووسیت.' },
        { title: 'پشتیوانی 24 کاتژمێر لە 7 ڕۆژدا', body: 'تیمی ئێمە 24 کاتژمێر لە 7 ڕۆژدا لە ڕێگەی واتساپ و ئەپەکە ئامادەی یارمەتیدانە.' },
      ],
    },
    steps: {
      title: 'بە سێ هەنگاو دەست پێبکە',
      lines: ['ئەگەر SuperQi لەسەر مۆبایلەکەت نییە، لە ستۆرەکە دایبەزێنە.', 'ڕەحاڵ لە ناو SuperQi بکەرەوە.', 'گەشتەکەت هەڵبژێرە و بە دینار پارە بدە.'],
      note: 'ئەپەکە لەسەر مۆبایل کار دەکات نەک کۆمپیوتەر. کۆدەکە بە کامێرای مۆبایلەکەت سکان بکە و ئەپەکە ڕاستەوخۆ دەکرێتەوە.',
    },
    faqTitle: 'پرسیار دەربارەی ئەپەکە',
    ctaTitle: 'ئامادەیت دەست پێبکەیت؟',
  },

  maktab: {
    meta: { title: 'مەکتەبی ڕەحاڵ', description: 'مەکتەبی ڕەحاڵ: پڕۆگرامی ڕاهێنان بۆ لاوانی عێراقی. لە ڕۆژی یەکەمەوە لەگەڵ تیمی ڕەحاڵ کار بکە.' },
    lead: 'بۆ لاوانی عێراقی دروستمان کردووە کە دەیانەوێت فێربن، داهێنان بکەن و بەرهەم بهێنن لەگەڵ تیمێکی شارەزا لە هەموو بوارەکاندا.',
    applyCta: 'ئێستا پێشکەش بکە',
    what: {
      title: 'مەکتەبی ڕەحاڵ چییە؟',
      body: [
        'وانە تیۆرییە بێزارکەرەکان کە هیچ جێبەجێکردنێکی پراکتیکییان تێدا نییە لەبیر بکە.',
        'لەگەڵمان لە ڕۆژی یەکەمەوە بە دەستی خۆت کار دەکەیت. بەرهەم دەهێنیت، دیزاین دەکەیت، و دەبیتە بەشێکی سەرەکی لە تیمێک کە ئامانجی ڕاستەقینەی هەیە و هەموو مانگێک دەبێت بیانپێکێت.',
        'لە کۆتاییدا؟ بە کۆمەڵێک کاری ڕاستەقینەوە دەردەچیت کە CVەکەت بەهێز دەکات.',
      ],
      quote: 'ڕاهێنان لە مەکتەبی ڕەحاڵ وەک وەرزی پرتەقاڵە.',
      quoteBody: 'ماوەیەکی پڕ لە وزە و چالاکی، لەوانەیە لە سەرەتادا هەندێک شڵەژاوی و ئاڵنگاری هەبێت. بەڵام کاتێک دەگەیتە کۆتایی و ئەوەی چاندووتە دەیدروێنیت، دڵنیا دەبیتەوە کە هەموو ساتێکی شایانی بوو.',
    },
    get: {
      title: 'چی دەکەیت لەم پڕۆگرامەدا؟',
      items: [
        { title: 'ڕەحاڵ لە نزیکەوە دەناسیت', body: 'کاری ڕۆژانەمان بە چاوی خۆت دەبینیت، ئامانجەکانمان دەزانیت، و دەبینیت چۆن بەهاکانمان جێبەجێ دەکەین.' },
        { title: 'بەشەکان دەگەڕێیت', body: 'لەگەڵ هەموو بەشەکانی کۆمپانیا ئاشنا دەبیت و تێدەگەیت چۆن پێکەوە کار دەکەن.' },
        { title: 'پسپۆڕ دەبیت و بەرهەم دەهێنیت', body: 'هەر ڕاهێنەرێک لە بەشێک چڕ دەبێتەوە، بە دەستی خۆی تێیدا کار دەکات، و بەرهەمێکی ڕاستەقینە دەردەکات.' },
        { title: 'بە ڕۆحی تیم کار دەکەیت', body: 'لەگەڵ ڕاهێنەرانی وەک خۆت هاوکاری دەکەیت، بیرۆکە هاوبەش دەکەن و پێکەوە فێر دەبن.' },
        { title: 'کێشە ڕاستەقینەکان چارەسەر دەکەیت', body: 'ئاڵنگاری و کێشەی ڕاستەقینەی کار دەژیت و فێر دەبیت چۆن بیریان لێبکەیتەوە.' },
        { title: 'کەشی کۆمپانیا دەژیت', body: 'لەگەڵمان لە ئۆفیس دەبیت و ژینگەیەکی کاری پیشەیی بە شێوەی ڕۆژانە دەبینیت.' },
      ],
    },
    who: {
      title: 'ئەم پڕۆگرامە بۆ کێیە؟',
      items: [
        { title: 'بۆ خوێندکار و دەرچووە عێراقییەکان', body: 'ئەوانەی کات و پابەندییان هەیە بۆ 3 ڕۆژ لە ئۆفیس و 2 ڕۆژ ئۆنلاین.' },
        { title: 'بۆ ئەوانەی بەدوای ئەزموونی ڕاستەقینەن', body: 'جا دەرچووی نوێ بیت بەدوای ئەزموونی پراکتیکی، یان ئەزموونێکی کەمت هەیە و دەتەوێت گەشەی پێ بدەیت.' },
        { title: 'بۆ خاوەن وزە بەرزەکان', body: 'ئەوانەی حەز و گەرمییان بۆ کار هەیە، بەڵام هێشتا شوێنی گونجاویان نەدۆزیوەتەوە.' },
        { title: 'بۆ ئەوانەی لە هەڵە ناترسن', body: 'بەدوای کەسانێکدا دەگەڕێین کە ئامادەن هەڵە بکەن بۆ ئەوەی فێر بن، هەوڵ بدەن، داهێنان بکەن و خۆیان چارەسەرەکان بدۆزنەوە.' },
      ],
    },
    criteria: {
      title: 'مەرجەکانی وەرگرتن',
      items: [
        { label: 'تەمەن', body: 'لە 18 بۆ 25 ساڵ، جا خوێندکار بیت یان دەرچوو.' },
        { label: 'شوێن', body: 'لە عێراق، بەمەرجێک بتوانیت بە خۆت ئامادەی ئۆفیسەکەمان ببیت لە بەغدا، یان بەشداری کاری مەیدانی بکەیت لە کاتی هەڵمەتەکاندا.' },
        { label: 'ئەزموون', body: 'ئەزموونێکی پراکتیکی کەمت هەیە و دەتەوێت گەشەی پێ بدەیت.' },
        { label: 'زمان', body: 'دەتوانیت بە عەرەبی و ئینگلیزی پەیوەندی بکەیت بە شێوەیەک تێبگەیت. پێویست ناکات بە ڕوانی بێت.' },
        { label: 'بەردەستبوون', body: 'کاتی پێویستت هەیە بۆ ئەوەی لە هەموو وردەکارییەکی پڕۆگرامەکە سوود وەربگریت.' },
        { label: 'کەسایەتی', body: 'بەدوای کەسێکی بەڕێز و پیشەییدا دەگەڕێین کە ڕێز لە یاساکانی کار دەگرێت و بە تەواوی ئامادەیە فێر بێت.' },
      ],
    },
    apply: {
      title: 'ئێستا پێشکەش بکە',
      steps: ['فۆڕمەکە پڕ بکەرەوە', 'CVـەکەت هاوپێچ بکە (PDF)', 'تیمەکەمان پەیوەندیت پێوە دەکات'],
      note: 'فۆڕمی پێشکەشکردن بەم زووانە لێرە زیاد دەکرێت. تا ئەو کاتە پەیوەندیمان پێوە بکە.',
      cta: 'پەیوەندیمان پێوە بکە',
      closing: 'ڕەحاڵ بۆ ئەوە هەیە کە دڵنیایی بداتە گەشتیاری عێراقی. و مەکتەبی ڕەحاڵ ئەو شوێنەیە کە ئەم بەڵێنە تێیدا دەبێتە ڕاستی. وزەکەت بهێنە و ئێستا پێشکەش بکە.',
    },
    faqTitle: 'پرسیارە باوەکان',
    faq: [
      { q: 'کێ دەتوانێت پێشکەش بکات؟', a: 'خوێندکار و دەرچووە عێراقییەکان، ئەوانەی وزەیان هەیە، بیرکردنەوەیان بەدوای چارەسەرەکاندایە، و ئامادەن بۆ کاری ڕاستەقینە ماندوو ببن.' },
      { q: 'کارەکە لە دوورەوەیە؟', a: 'نەخێر، بە تەواوی لە دوورەوە نییە. 3 ڕۆژ لە ئۆفیس و 2 ڕۆژ ئۆنلاین، و پێویستە بتوانیت ئامادەی ئۆفیسەکەمان ببیت لە بەغدا، یان بەشداری کاری مەیدانی بکەیت لە کاتی هەڵمەتەکاندا.' },
    ],
  },

  careers: {
    meta: { title: 'هەلی کار', description: 'هەلی کارە کراوەکانی تیمی ڕەحاڵ، و ئەو بەهایانەی هەموو ڕۆژێک کاری پێدەکەین.' },
    lead: 'هەموو هەلێکی کراوەی کار لێرە دەیدۆزیتەوە. ئەگەر ئەمڕۆ شتێکت نەدۆزییەوە کە لەگەڵت بگونجێت، سبەینێ بگەڕێوە، تیمەکە گەورە دەبێت.',
    rolesCta: 'هەلی کارەکان ببینە',
    values: {
      title: 'ڕەحاڵ چی دەنوێنێت؟',
      lead: 'ئەمانە دروشم نین. ئەمە ئەو شێوازەیە کە هەموو ڕۆژێک کاری پێدەکەین.',
      items: [
        { title: 'گەشتیار یەکەم خەممانە', body: 'پێش هەر بڕیارێک، دەپرسین: چی سوودی بۆ گەشتیار هەیە؟' },
        { title: 'وەک خاوەن کار دەکەین', body: 'لای ئێمە "کاری من نییە" بوونی نییە... هەموومان دەستپێشخەری دەکەین و بەرپرسیارێتی هەڵدەگرین' },
        { title: 'دەیهێنینە دی', body: '"نابێت" ناناسین... دەیگەیەنینە کۆتایی هەرچۆنێک بێت' },
        { title: 'بە ژمارە قسە دەکەین، نەک بە خەمڵاندن', body: 'بڕیارەکانمان لەسەر ڕاستییەکان بنیاتنراون، نەک لەسەر "هەست دەکەم" و "لەوانەیە"' },
        { title: 'داهێنان دەکەین و سادەی دەکەینەوە', body: 'لای ئێمە باشترین چارەسەر سادەترین چارەسەرە' },
        { title: 'هەموومان یەک دەستین', body: '"بەشی من و بەشی تۆ" بوونی نییە... ئامانجمان یەکە و پێکەوە پێی دەگەین' },
        { title: 'باشەکە هەڵدەبژێرین... و باشتری دەکەین', body: 'لەسەر بەها و توانا دادەمەزرێنین، و بێ وچان گەشە پێدەدەین' },
        { title: 'وەک تیم بیر دەکەینەوە، نەک وەک تاک', body: 'گفتوگۆ لەسەر بیرۆکەکە دەکەین، نەک کەسەکە... و بە ڕێزەوە' },
      ],
    },
    roles: {
      title: 'هەلی کارە کراوەکان',
      sample: 'نموونە بۆ دیزاین. هەلی کارە ڕاستەقینەکان دواتر زیاد دەکرێن.',
      role: 'ناوی کار',
      team: 'تیم',
      details: 'وردەکاری',
      empty: 'ئێستا هیچ هەلی کارێکی کراوە نییە',
      emptyBody: 'تیمەکە گەورە دەبێت، بەم زووانە سەردانمان بکەرەوە.',
    },
    cv: { title: 'کارێکی گونجاوت نەدۆزییەوە؟', body: 'CVـەکەت بۆ ئیمەیڵەکەمان بنێرە، کاتێک کارێکی گونجاو کرایەوە پەیوەندیت پێوە دەکەین.' },
    maktab: { title: 'بەدوای ڕاهێناندا دەگەڕێیت؟', body: 'مەکتەبی ڕەحاڵ پڕۆگرامی ڕاهێنانمانە بۆ خوێندکار و دەرچووان.', cta: 'دەربارەی مەکتەبی ڕەحاڵ' },
  },

  privacy: {
    meta: { title: 'سیاسەتی تایبەتمەندی', description: 'سیاسەتی تایبەتمەندی ڕەحاڵ: چۆن زانیارییەکانت کۆدەکەینەوە و بەکاریان دەهێنین و دەیانپارێزین کاتێک ماڵپەڕ، ئەپ یان خزمەتگوزارییەکانمان بەکاردەهێنیت.' },
    eyebrow: 'تایبەتمەندیت لە پێشەوەیە',
    lead: 'بۆ گەشتیارانی عێراقی دیزاینکراوە. تایبەتمەندیت دەپارێزین بۆ ئەوەی دڵنیا بیت.',
    toc: 'لەم لاپەڕەیەدا',
    datePending: 'بەروار دواتر زیاد دەکرێت',
    sections: [
      { id: 'commitment', title: 'پابەندبوونمان', body: 'ڕەحاڵ پابەندە بە پاراستنی تایبەتمەندیت و ڕێزگرتن لە زانیارییە کەسییەکانت. لێرەدا ڕوون دەکەینەوە چۆن زانیارییەکانت کۆدەکەینەوە و بەکاریان دەهێنین و هەڵیان دەگرین و دەیانپارێزین کاتێک وێبسایت یان ئەپ یان خزمەتگوزارییەکانمان بەکاردەهێنیت. خزمەتگوزارییەکانمان بە تایبەتی بۆ گەشتیارانی عێراقی دیزاینکراون، و بەپێی باشترین ڕێوشوێنە جیهانییەکانی پاراستنی زانیاری کار دەکەین.' },
      { id: 'collect', title: 'چی کۆدەکەینەوە؟', body: 'لەوانەیە زانیاری وەک ناو، ئیمەیڵ، ژمارەی تەلەفۆن، وردەکاری حجزەکان، زانیاری گەشتیاران، زانیاری پارەدان (لە ڕێگەی دابینکەرانی خزمەتگوزاری پارێزراوەوە)، هەروەها زانیاری بەکارهێنان وەک جۆری ئامێر و ناونیشانی IP، و ئەو نامانەی لە ڕێگەی واتسئاپ یان ئیمەیڵ یان ناو ئەپەکەوە دەکرێن کۆبکەینەوە.' },
      { id: 'use', title: 'چۆن زانیارییەکانت بەکاردەهێنین؟', body: 'ئەم زانیاریانە بەکاردەهێنین بۆ بەڕێوەبردنی حجزەکان، پێشکەشکردنی پشتگیری، باشترکردنی ئەزموونەکەت، تایبەتکردنی خزمەتگوزارییەکان، ناردنی نوێکاری و ئۆفەری گونجاو، و دڵنیابوون لە ئاسایشی پلاتفۆڕمەکە و ڕێگرتن لە هەر بەکارهێنانێکی نایاسایی.' },
      { id: 'sharing', title: 'هاوبەشکردنی زانیاری', body: 'لەوانەیە زانیاری لەگەڵ هاوبەشە متمانەپێکراوەکان هاوبەش بکەین وەک کۆمپانیاکانی فڕۆکەوانی و هوتێلەکان، دابینکەرانی خزمەتگوزاری ڤیزا، دابینکەرانی پارەدان، و هاوبەشە تەکنیکییەکان، ئەویش تەنیا بۆ پێشکەشکردنی خزمەتگوزارییە داواکراوەکە. ئێمە زانیارییەکانت نافرۆشین.' },
      { id: 'transfer', title: 'گواستنەوەی زانیاری', body: 'بەهۆی سروشتی خزمەتگوزارییەکانی گەشتەوە، لەوانەیە زانیاری بگوازرێتەوە دەرەوەی وڵاتی نیشتەجێبوونت، لەگەڵ پابەندبوون بە ڕێوشوێنی پاراستنی گونجاو بەپێی ستانداردە نێودەوڵەتییەکان.' },
      { id: 'retention', title: 'هەڵگرتنی زانیاری', body: 'زانیارییەکان تەنیا بۆ ئەو ماوەیە هەڵدەگرین کە پێویستە بۆ پێشکەشکردنی خزمەتگوزارییەکە، و پابەندبوون بە پێداویستییە یاساییەکان، و باشترکردنی کارایی.' },
      { id: 'rights', title: 'مافەکانت', body: 'مافت هەیە دەستت بگات بە زانیارییەکانت، دەستکارییان بکەیت، داوای سڕینەوەیان بکەیت کاتێک دەکرێت، یان ناڕەزایی دەرببڕیت لە هەندێک بەکارهێنان. دەتوانیت لە ڕێگەی ئیمەیڵەوە پەیوەندیمان پێوە بکەیت بۆ هەر داواکاری یان پرسیارێک.' },
      { id: 'security', title: 'ئاسایش و پاراستن', body: 'ڕێوشوێنی ئاسایشی و تەکنیکی جێبەجێ دەکەین بۆ پاراستنی زانیارییەکانت لە دەستگەیشتنی بێ مۆڵەت یان لەدەستدان یان خراپ بەکارهێنان.' },
      { id: 'cookies', title: 'کووکیز', body: 'کووکیز بەکاردەهێنین بۆ باشترکردنی کارایی و تێگەیشتن لە ڕەفتاری بەکارهێنەر و پەرەپێدانی خزمەتگوزارییەکان، و دەتوانیت لە ڕێگەی ڕێکخستنەکانی وێبگەڕەکەتەوە کۆنترۆڵیان بکەیت.' },
      { id: 'links', title: 'بەستەری دەرەکی', body: 'لەوانەیە وێبسایتەکە بەستەری دەرەکی تێدابێت، و ئێمە بەرپرس نین لە سیاسەتی تایبەتمەندی ئەوان.' },
      { id: 'updates', title: 'نوێکردنەوەی ئاگادارییەکە', body: 'لەوانەیە ئەم دەقە لە کاتێکەوە بۆ کاتێکی تر نوێ بکەینەوە بەپێی پەرەپێدانی خزمەتگوزارییەکانمان.' },
      { id: 'contact', title: 'بۆ پەیوەندی', body: 'بۆ هەر پرسیارێک دەربارەی تایبەتمەندی، دەتوانیت نامەمان بۆ بنێریت لە' },
    ],
    // NEW (draft; the live /ku page shows this line in Arabic)
    closing: 'ئێمە لێرەین بۆ پاراستنی گەشتەکەت، لە زانیارییەکانتەوە دەست پێدەکات.',
  },

  notFound: {
    title: 'لاپەڕەکە نەدۆزرایەوە',
    headline: 'ئەم لاپەڕەیەمان نەدۆزییەوە',
    /* DRAFT SORANI – needs review */
    lead: 'لەوانەیە بەستەرەکە گۆڕابێت یان سڕابێتەوە. لێرەوە بۆ گەشتەکەت بگەڕێ، یان بڕۆ بۆ لاپەڕەیەکی تر.',
    elsewhere: 'یان بڕۆ بۆ',
    home: 'سەرەتا',
    services: 'خزمەتگوزارییەکان',
    help: 'یارمەتی',
    image: 'وێنەی ڕوونکەرەوە',
  },
}

export const company: Localized<CompanyCopy> = { ar, en, ku }
