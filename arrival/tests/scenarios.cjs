/*
 * Sample trips (failure cases from the scoping page). All people, eSIMs and hotels are made up.
 * Times are UTC (Baghdad is UTC+3). Each scenario covers one failure case
 * from the scoping page and says what the engine should do (expect).
 */
(function (root, factory) {
  const data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.RahalScenarios = data;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const user = (id, opt = true) => ({ id, notify_opt_in: opt, inbox_token: opt, language: 'ar' });
  const ICC = n => '894453853200816' + String(n).padStart(4, '0');

  return [
    {
      id: 'istanbul',
      title: 'وصل إسطنبول العصر',
      en: 'Simple arrival',
      covers: 'الحالة العادية',
      story: 'باقة تركيا، طار من بغداد الصبح ونزل بإسطنبول العصر. ما عنده فندق من رحّال.',
      seed: {
        users: [user('u1')],
        esims: [{ iccid: ICC(1), user_id: 'u1', plan_name: 'تركيا ١٠ جيجا', plan_countries: ['TR'] }],
        trips: [{ id: 't1', iccid: ICC(1), user_id: 'u1', fly_date: '2026-12-20' }]
      },
      webhooks: [{ provider: 'esimgo', id: 'wh-a1', at: '2026-12-20T11:40:00Z', iccid: ICC(1), country: 'TR', countryName: 'Turkey' }],
      expect: [['arrival', 'TR', 'offer']]
    },
    {
      id: 'doha-dubai',
      title: 'ترانزيت بالدوحة، فندق بدبي',
      en: 'Transit stop, known destination',
      covers: 'محطة ترانزيت',
      story: 'باقة الخليج تشتغل بقطر والإمارات. الشريحة اتصلت بالدوحة وقت الترانزيت، وبعدين بدبي. عنده فندق من رحّال بدبي.',
      seed: {
        users: [user('u2')],
        esims: [{ iccid: ICC(2), user_id: 'u2', plan_name: 'الخليج ٥ جيجا', plan_countries: ['AE', 'QA', 'SA', 'JO'] }],
        trips: [{ id: 't2', iccid: ICC(2), user_id: 'u2', fly_date: '2026-12-21' }],
        orders: [{ id: 'h2', user_id: 'u2', product: 'hotel', country: 'AE', city_ar: 'دبي', check_in: '2026-12-21', check_out: '2026-12-25' }]
      },
      webhooks: [
        { provider: 'esimgo', id: 'wh-b1', at: '2026-12-21T06:10:00Z', iccid: ICC(2), country: 'QA', countryName: 'Qatar' },
        { provider: 'esimgo', id: 'wh-b2', at: '2026-12-21T10:30:00Z', iccid: ICC(2), country: 'AE', countryName: 'United Arab Emirates' }
      ],
      expect: [['arrival', 'AE', 'hotel']]
    },
    {
      id: 'istanbul-berlin',
      title: 'باقة أوروبا، ترانزيت بإسطنبول',
      en: 'Transit stop, unknown destination',
      covers: 'ترانزيت والوجهة مو معروفة',
      story: 'باقة أوروبا وتركيا، وما ندري وين رايح. الشريحة اتصلت بإسطنبول، وبعد ساعتين ونص بألمانيا.',
      seed: {
        users: [user('u3')],
        esims: [{ iccid: ICC(3), user_id: 'u3', plan_name: 'أوروبا ٢٠ جيجا', plan_countries: ['TR', 'DE', 'FR', 'AT', 'IT', 'GB'] }],
        trips: [{ id: 't3', iccid: ICC(3), user_id: 'u3', fly_date: '2026-12-22' }]
      },
      webhooks: [
        { provider: 'esimgo', id: 'wh-c1', at: '2026-12-22T05:00:00Z', iccid: ICC(3), country: 'TR', countryName: 'Turkey' },
        { provider: 'esimgo', id: 'wh-c2', at: '2026-12-22T07:40:00Z', iccid: ICC(3), country: 'DE', countryName: 'Germany' }
      ],
      expect: [['arrival', 'DE', 'offer']]
    },
    {
      id: 'dubai-night',
      title: 'نزل دبي الساعة ٢:٣٠ بالليل',
      en: 'Night landing',
      covers: 'رسالة بالليل',
      story: 'باقة الإمارات. الطيارة نزلت بعد نص الليل بتوقيت دبي.',
      seed: {
        users: [user('u4')],
        esims: [{ iccid: ICC(4), user_id: 'u4', plan_name: 'الإمارات ٥ جيجا', plan_countries: ['AE'] }],
        trips: [{ id: 't4', iccid: ICC(4), user_id: 'u4', fly_date: '2026-12-22' }]
      },
      webhooks: [{ provider: 'esimgo', id: 'wh-d1', at: '2026-12-22T22:30:00Z', iccid: ICC(4), country: 'AE', countryName: 'United Arab Emirates' }],
      expect: [['arrival', 'AE', 'morning']]
    },
    {
      id: 'duplicates',
      title: 'إشعار مكرر، تكرار يومي، وطلب مزوّر',
      en: 'Retries, daily repeats, a forged call',
      covers: 'تكرار الإشعار',
      story: 'باقة تركيا. المزوّد يعيد نفس الإشعار بعد دقيقة، ويعيد البلد بعد ٢٤ ساعة، وواحد يحاول يرسل طلب مزوّر.',
      seed: {
        users: [user('u5')],
        esims: [{ iccid: ICC(5), user_id: 'u5', plan_name: 'تركيا ١٠ جيجا', plan_countries: ['TR'] }],
        trips: [{ id: 't5', iccid: ICC(5), user_id: 'u5', fly_date: '2026-12-20' }]
      },
      webhooks: [
        { provider: 'esimgo', id: 'wh-e1', at: '2026-12-20T13:05:00Z', iccid: ICC(5), country: 'TR', countryName: 'Turkey' },
        { provider: 'esimgo', id: 'wh-e1', at: '2026-12-20T13:06:00Z', iccid: ICC(5), country: 'TR', countryName: 'Turkey' },
        { provider: 'esimgo', id: 'wh-e9', at: '2026-12-20T15:00:00Z', iccid: ICC(5), country: 'TR', countryName: 'Turkey', forged: true },
        { provider: 'esimgo', id: 'wh-e2', at: '2026-12-21T13:05:00Z', iccid: ICC(5), country: 'TR', countryName: 'Turkey' }
      ],
      expect: [['arrival', 'TR', 'offer']]
    },
    {
      id: 'tbilisi-late',
      title: 'تلفونه ظل مطفي، اتصل بعد يومين',
      en: 'Late connection (network-event provider)',
      covers: 'اتصال متأخر',
      story: 'باقة جورجيا من مزوّد يرسل كل تسجيل على الشبكة مع رمز البلد (MCC). أول محاولة انرفضت، وبعدين اتصل بعد يومين من السفر.',
      seed: {
        users: [user('u6')],
        esims: [{ iccid: ICC(6), user_id: 'u6', plan_name: 'جورجيا ٣ جيجا', plan_countries: ['GE'] }],
        trips: [{ id: 't6', iccid: ICC(6), user_id: 'u6', fly_date: '2026-12-20' }]
      },
      webhooks: [
        { provider: 'connectedyou', at: '2026-12-22T06:58:00Z', iccid: ICC(6), country: 'GE', status: 'REJECTED' },
        { provider: 'connectedyou', at: '2026-12-22T07:00:00Z', iccid: ICC(6), country: 'GE' },
        { provider: 'connectedyou', at: '2026-12-22T07:20:00Z', iccid: ICC(6), country: 'GE', mnc: '02' }
      ],
      expect: [['arrival', 'GE', 'data_on']]
    },
    {
      id: 'home',
      title: 'رجع لبغداد',
      en: 'Coming home',
      covers: 'الرجوع للعراق',
      story: 'باقة الشرق الأوسط تشتغل بالعراق هم. عنده فندق من رحّال بأنطاليا. بعد ٥ أيام رجع لبغداد والشريحة اتصلت بالعراق.',
      seed: {
        users: [user('u7')],
        esims: [{ iccid: ICC(7), user_id: 'u7', plan_name: 'الشرق الأوسط ١٠ جيجا', plan_countries: ['TR', 'JO', 'AE', 'IQ'] }],
        trips: [{ id: 't7', iccid: ICC(7), user_id: 'u7', fly_date: '2026-12-20' }],
        orders: [{ id: 'h7', user_id: 'u7', product: 'hotel', country: 'TR', city_ar: 'أنطاليا', check_in: '2026-12-20', check_out: '2026-12-25' }]
      },
      webhooks: [
        { provider: 'esimgo', id: 'wh-g1', at: '2026-12-20T10:15:00Z', iccid: ICC(7), country: 'TR', countryName: 'Turkey' },
        { provider: 'esimgo', id: 'wh-g2', at: '2026-12-25T16:40:00Z', iccid: ICC(7), country: 'IQ', countryName: 'Iraq' }
      ],
      expect: [['arrival', 'TR', 'hotel']]
    },
    {
      id: 'no-optin',
      title: 'ما وافق على الرسائل',
      en: 'Notifications not allowed',
      covers: 'بدون موافقة',
      story: 'باقة الأردن. وقت الشراء ما وافق على رسائل الرحلة بـ SuperQi.',
      seed: {
        users: [user('u8', false)],
        esims: [{ iccid: ICC(8), user_id: 'u8', plan_name: 'الأردن ٥ جيجا', plan_countries: ['JO'] }],
        trips: [{ id: 't8', iccid: ICC(8), user_id: 'u8', fly_date: '2026-12-23' }]
      },
      webhooks: [{ provider: 'esimgo', id: 'wh-h1', at: '2026-12-23T08:20:00Z', iccid: ICC(8), country: 'JO', countryName: 'Jordan' }],
      expect: []
    },
    {
      id: 'europe-tour',
      title: 'جولة أوروبا: ٤ بلدان',
      en: 'Multi-country plan and the daily cap',
      covers: 'باقة لأكثر من بلد',
      story: 'باقة أوروبا وما ندري الوجهة. يومين بألمانيا، وبعدين بنفس اليوم فرنسا، النمسا، وإيطاليا.',
      seed: {
        users: [user('u9')],
        esims: [{ iccid: ICC(9), user_id: 'u9', plan_name: 'أوروبا ٢٠ جيجا', plan_countries: ['DE', 'FR', 'AT', 'IT', 'GB'] }],
        trips: [{ id: 't9', iccid: ICC(9), user_id: 'u9', fly_date: '2026-12-26' }]
      },
      webhooks: [
        { provider: 'esimgo', id: 'wh-i1', at: '2026-12-26T09:00:00Z', iccid: ICC(9), country: 'DE', countryName: 'Germany' },
        { provider: 'esimgo', id: 'wh-i2', at: '2026-12-28T07:00:00Z', iccid: ICC(9), country: 'FR', countryName: 'France' },
        { provider: 'esimgo', id: 'wh-i3', at: '2026-12-28T11:00:00Z', iccid: ICC(9), country: 'AT', countryName: 'Austria' },
        { provider: 'esimgo', id: 'wh-i4', at: '2026-12-28T15:30:00Z', iccid: ICC(9), country: 'IT', countryName: 'Italy' }
      ],
      expect: [['arrival', 'DE', 'offer'], ['next_country', 'FR', 'offer'], ['next_country', 'AT', 'offer']]
    }
  ];
});
