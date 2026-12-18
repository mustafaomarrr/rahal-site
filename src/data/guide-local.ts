/**
 * Travel guide v6 (Dec 17 2026), from the ChatGPT mockups the user made: real photos, a main city per country,
 * best months, trip styles and plug types for the filters and the facts strip, and the "travel like a local"
 * layer for Istanbul.
 *
 * Photos: free Unsplash photos (Unsplash License, no attribution needed), hotlinked from images.unsplash.com by
 * photo id. Sources are logged in the task's working notes. Best months, trip styles and plugs are general travel
 * knowledge (draft tags for the design, to check with the Rahal team). Istanbul's local layer is written only from
 * Rahal's own live Türkiye guide (src/data/guides.json): its local friend's picks, its tourist-vs-local notes, its
 * daily rhythm and its FAQ. Nothing here invents prices.
 */

export type Style = 'family' | 'honeymoon' | 'budget' | 'shopping' | 'nature'
export type Season = 'spring' | 'summer' | 'autumn' | 'winter'
type T3 = { ar: string; en: string; ku?: string }

export interface GuideExtra {
  photo: string
  /** A second photo for the "why go" block. */
  photo2: string
  city: T3
  /** Best months, as [from, to] ranges (1–12, may wrap the year). */
  best: [number, number][]
  styles: Style[]
  plug: string
  currency: string
  /** BCP 47 language code of the main language. */
  lang: string
}

const X = (photo: string, photo2: string, city: T3, best: [number, number][], styles: Style[], plug: string, currency: string, lang: string): GuideExtra => ({ photo, photo2, city, best, styles, plug, currency, lang })

export const EXTRAS: Record<string, GuideExtra> = {
  turkiye: X('1564407727371-3eece6c58961', '1623439844752-524658b16ce6', { ar: 'إسطنبول', en: 'Istanbul', ku: 'ئیستانبوڵ' }, [[4, 6], [9, 11]], ['family', 'honeymoon', 'shopping', 'budget'], 'F', 'TRY', 'tr'),
  'united-arab-emirates': X('1512453979798-5ea266f8880c', '1580674684081-7617fbf3d745', { ar: 'دبي', en: 'Dubai', ku: 'دوبەی' }, [[11, 3]], ['family', 'shopping', 'honeymoon'], 'G', 'AED', 'ar'),
  egypt: X('1600520611035-84157ad4084d', '1541769740-098e80269166', { ar: 'القاهرة', en: 'Cairo', ku: 'قاهیرە' }, [[10, 4]], ['family', 'budget'], 'C, F', 'EGP', 'ar'),
  georgia: X('1784889760780-4a1aa7de9251', '1603350576276-24747f7bbf40', { ar: 'تبليسي', en: 'Tbilisi', ku: 'تبلیسی' }, [[5, 6], [9, 10]], ['budget', 'nature', 'honeymoon'], 'C, F', 'GEL', 'ka'),
  azerbaijan: X('1596306499300-0b7b1689b9f6', '1596306499398-8d88944a5ec4', { ar: 'باكو', en: 'Baku', ku: 'باکۆ' }, [[4, 6], [9, 10]], ['budget', 'family', 'nature'], 'C, F', 'AZN', 'az'),
  malaysia: X('1546273300-70f00c0fc1a0', '1760256995594-387bb28d7960', { ar: 'كوالالمبور', en: 'Kuala Lumpur', ku: 'کوالالەمپوور' }, [[12, 3]], ['family', 'honeymoon', 'nature', 'shopping'], 'G', 'MYR', 'ms'),
  lebanon: X('1641304009599-e994aba69b5a', '1587572706902-0573be1f210a', { ar: 'بيروت', en: 'Beirut', ku: 'بەیروت' }, [[4, 6], [9, 10]], ['family', 'nature'], 'C, D, G', 'LBP', 'ar'),
  jordan: X('1580834341580-8c17a3a630ca', '1579606032821-4e6161c81bd3', { ar: 'عمّان', en: 'Amman', ku: 'عەممان' }, [[3, 5], [9, 11]], ['family', 'nature', 'budget'], 'C, D, F, G, J', 'JOD', 'ar'),
  'saudi-arabia': X('1784637729389-f24e1d2a8b22', '1694018359679-49465b4c0d61', { ar: 'الرياض', en: 'Riyadh', ku: 'ڕیاز' }, [[11, 2]], ['family', 'shopping'], 'G', 'SAR', 'ar'),
  qatar: X('1766858667583-4a95a30cac12', '1770308515495-0c30f917cc11', { ar: 'الدوحة', en: 'Doha', ku: 'دۆحە' }, [[11, 3]], ['family', 'shopping'], 'D, G', 'QAR', 'ar'),
  bahrain: X('1611331225468-4d1055df92de', '1748066768504-99532da7d1e9', { ar: 'المنامة', en: 'Manama', ku: 'مەنامە' }, [[11, 3]], ['family', 'shopping', 'budget'], 'G', 'BHD', 'ar'),
  syria: X('1580310219243-dbad8c44e576', '1562457764-1daac1f3a4e6', { ar: 'دمشق', en: 'Damascus', ku: 'دیمەشق' }, [[4, 6], [9, 10]], ['budget', 'family', 'shopping'], 'C, E, L', 'SYP', 'ar'),
  iran: X('1794220656546-b390968aab98', '1761919237028-7bdb266f41b6', { ar: 'طهران', en: 'Tehran', ku: 'تاران' }, [[3, 5], [9, 11]], ['budget', 'family', 'shopping'], 'C, F', 'IRR', 'fa'),
  india: X('1564507592333-c60657eea523', '1548013146-72479768bada', { ar: 'نيودلهي', en: 'New Delhi', ku: 'نیودەلهی' }, [[10, 3]], ['budget', 'nature', 'shopping'], 'C, D, M', 'INR', 'hi'),
  thailand: X('1563492065599-3520f775eeed', '1528181304800-259b08848526', { ar: 'بانكوك', en: 'Bangkok', ku: 'بانکۆک' }, [[11, 2]], ['budget', 'honeymoon', 'nature', 'shopping'], 'A, B, C, O', 'THB', 'th'),
  indonesia: X('1537996194471-e657df975ab4', '1555400038-63f5ba517a47', { ar: 'بالي', en: 'Bali', ku: 'باڵی' }, [[4, 10]], ['honeymoon', 'nature', 'budget'], 'C, F', 'IDR', 'id'),
  maldives: X('1514282401047-d79a71a590e8', '1573843981267-be1999ff37cd', { ar: 'ماليه', en: 'Malé', ku: 'مالێ' }, [[11, 4]], ['honeymoon', 'nature'], 'D, G', 'MVR', 'dv'),
  japan: X('1545569341-9eb8b30979d9', '1558862107-d49ef2a04d72', { ar: 'طوكيو', en: 'Tokyo', ku: 'تۆکیۆ' }, [[3, 5], [10, 11]], ['family', 'shopping', 'nature'], 'A, B', 'JPY', 'ja'),
  russia: X('1591607508170-4a3e8007f4b4', '1662679790388-e7b60d008ea0', { ar: 'موسكو', en: 'Moscow', ku: 'مۆسکۆ' }, [[5, 9]], ['family', 'shopping'], 'C, F', 'RUB', 'ru'),
  'united-kingdom': X('1513635269975-59663e0ac1ad', '1533929736458-ca588d08c8be', { ar: 'لندن', en: 'London', ku: 'لەندەن' }, [[5, 9]], ['family', 'shopping'], 'G', 'GBP', 'en'),
  france: X('1502602898657-3e91760cbb34', '1511739001486-6bfe10ce785f', { ar: 'باريس', en: 'Paris', ku: 'پاریس' }, [[4, 6], [9, 10]], ['honeymoon', 'shopping', 'family'], 'C, E', 'EUR', 'fr'),
  italy: X('1552832230-c0197dd311b5', '1515542622106-78bda8ba0e5b', { ar: 'روما', en: 'Rome', ku: 'ڕۆما' }, [[4, 6], [9, 10]], ['honeymoon', 'family', 'shopping'], 'C, F, L', 'EUR', 'it'),
  spain: X('1786780410540-6a2ef442f192', '1583422409516-2895a77efded', { ar: 'برشلونة', en: 'Barcelona', ku: 'بەرشەلۆنە' }, [[4, 6], [9, 10]], ['family', 'nature', 'honeymoon'], 'C, F', 'EUR', 'es'),
  portugal: X('1585208798174-6cedd86e019a', '1558102400-72da9fdbecae', { ar: 'لشبونة', en: 'Lisbon', ku: 'لیشبۆنە' }, [[3, 5], [9, 10]], ['budget', 'honeymoon', 'nature'], 'C, F', 'EUR', 'pt'),
  germany: X('1771943540976-15e47409c369', '1785591355736-890840aaed99', { ar: 'برلين', en: 'Berlin', ku: 'بەرلین' }, [[5, 9]], ['family', 'shopping'], 'C, F', 'EUR', 'de'),
  netherlands: X('1534351590666-13e3e96b5017', '1584003564911-a7a321c84e1c', { ar: 'أمستردام', en: 'Amsterdam', ku: 'ئەمستردام' }, [[4, 5], [9, 9]], ['family', 'nature'], 'C, F', 'EUR', 'nl'),
  sweden: X('1588653818221-2651ec1a6423', '1509356843151-3e7d96241e11', { ar: 'ستوكهولم', en: 'Stockholm', ku: 'ستۆکهۆڵم' }, [[6, 8]], ['nature', 'family'], 'C, F', 'SEK', 'sv'),
  greece: X('1570077188670-e3a8d69ac5ff', '1613395877344-13d4a8e0d49e', { ar: 'أثينا', en: 'Athens', ku: 'ئەسینا' }, [[4, 6], [9, 10]], ['honeymoon', 'nature', 'family'], 'C, F', 'EUR', 'el'),
  morocco: X('1597212618440-806262de4f6b', '1653323792487-6ecc6217040b', { ar: 'مراكش', en: 'Marrakesh', ku: 'مەراکیش' }, [[3, 5], [9, 11]], ['budget', 'honeymoon', 'nature', 'shopping'], 'C, E', 'MAD', 'ar'),
  'cape-verde': X('1592761684665-92bc9aacf340', '1586724596969-bb771d938d70', { ar: 'برايا', en: 'Praia', ku: 'پرایا' }, [[11, 6]], ['nature', 'honeymoon'], 'C, F', 'CVE', 'pt'),
  usa: X('1499092346589-b9b6be3e94b2', '1485871981521-5b1fd3805eee', { ar: 'نيويورك', en: 'New York', ku: 'نیویۆرک' }, [[4, 6], [9, 11]], ['shopping', 'family'], 'A, B', 'USD', 'en'),
  canada: X('1517935706615-2717063c2225', '1786394973121-b68df861e2e7', { ar: 'تورونتو', en: 'Toronto', ku: 'تۆرۆنتۆ' }, [[6, 9]], ['nature', 'family'], 'A, B', 'CAD', 'en'),
  mexico: X('1787581078174-8df3b2487f19', '1547686669-9a8cb1a22d91', { ar: 'مكسيكو سيتي', en: 'Mexico City', ku: 'مەکسیکۆ سیتی' }, [[11, 4]], ['nature', 'budget'], 'A, B', 'MXN', 'es'),
  argentina: X('1589909202802-8f4aadce1849', '1612294037637-ec328d0e075e', { ar: 'بوينس آيرس', en: 'Buenos Aires', ku: 'بوێنس ئایرێس' }, [[3, 5], [9, 11]], ['nature', 'budget'], 'C, I', 'ARS', 'es'),
}

export const STYLES: Style[] = ['family', 'honeymoon', 'budget', 'shopping', 'nature']
export const SEASONS: Season[] = ['spring', 'summer', 'autumn', 'winter']
const SEASON_MONTHS: Record<Season, number[]> = { spring: [3, 4, 5], summer: [6, 7, 8], autumn: [9, 10, 11], winter: [12, 1, 2] }

/** Every month a [from, to] list covers. */
export function bestMonths(best: [number, number][]): number[] {
  const out = new Set<number>()
  for (const [a, b] of best) for (let m = a; ; m = (m % 12) + 1) { out.add(m); if (m === b) break }
  return [...out]
}

export const seasonsOf = (best: [number, number][]): Season[] => {
  const ms = bestMonths(best)
  return SEASONS.filter((s) => SEASON_MONTHS[s].some((m) => ms.includes(m)))
}

export const photoUrl = (id: string, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`
export const photoSet = (id: string, widths = [480, 800, 1200]) => widths.map((w) => `${photoUrl(id, w)} ${w}w`).join(', ')

/** Curated trips row on the landing page. Only Istanbul has a day-by-day plan so far. */
export const CURATED: { slug: string; plan?: number }[] = [
  { slug: 'turkiye', plan: 5 },
  { slug: 'united-arab-emirates' },
  { slug: 'egypt' },
  { slug: 'georgia' },
  { slug: 'azerbaijan' },
  { slug: 'malaysia' },
]

/* ---------------------------------------------------------------------------------------------------------- */
/* Istanbul: the "travel like a local" layer. Every line comes from Rahal's live Türkiye guide.               */
/* ---------------------------------------------------------------------------------------------------------- */

type Item = { name: T3; line: T3; photo?: string; tag?: T3 }

export interface LocalCity {
  why: T3
  /** Who the local picks come from (the live guide says: a friend who lives in Istanbul). */
  host: { name: T3; line: T3 }
  areas: Item[]
  food: Item[]
  plan: T3[]
  swaps: { tourist: T3; local: T3 }[]
  day: { when: T3; what: T3 }[]
  flight?: T3
}

/* Istanbul's Sorani lines (Dec 18 2026) are DRAFT ku: the Rahal team should review them before launch. */
export const LOCAL: Record<string, LocalCity> = {
  turkiye: {
    why: {
      ar: 'مدينة على قارتين يفصلهن البوسفور، أكثر من 16 مليون إنسان، والعراقي يوصلها برحلة مباشرة بأقل من ثلاث ساعات. السائح يعرف تقسيم والجسر، بس حياة أهلها الحقيقية بالعبّارة الصباحية، والچاي اللي ما يوگف، وسوگ الخضرة الأسبوعي.',
      en: 'A city on two continents split by the Bosphorus, home to over 16 million people, and under three hours from Iraq on a direct flight. Tourists know Taksim and the bridge; locals live by the morning ferry, tea that never stops and the weekly market.',
      ku: 'شارێک لەسەر دوو کیشوەر کە بۆسفۆڕ لێکیان جیا دەکاتەوە، زیاتر لە 16 ملیۆن کەسی تێدا دەژی، و لە عێراقەوە بە فڕینێکی ڕاستەوخۆ کەمتر لە سێ کاتژمێر دوورە. گەشتیار تەقسیم و پردەکە دەناسێت، بەڵام ژیانی ڕاستەقینەی خەڵکەکەی لە بەلەمی بەیانیان، چای بێ پشوو و بازاڕی هەفتانەدایە.',
    },
    host: {
      name: { ar: 'صديقتنا بإسطنبول', en: 'Our friend in Istanbul', ku: 'هاوڕێکەمان لە ئەستەنبوڵ' },
      line: {
        ar: 'عايشة بإسطنبول، وهاي الأماكن اختارتها توازن بين المعلم اللي لازم تشوفه والمكان اللي يعرفه أهل المدينة بس.',
        en: 'She lives in Istanbul and picked these to balance the sights you must see with places only locals know.',
        ku: 'لە ئەستەنبوڵ دەژی و ئەم شوێنانەی هەڵبژاردووە تا هاوسەنگییەک هەبێت لە نێوان ئەو شوێنانەی دەبێت بیانبینیت و ئەوانەی تەنها خەڵکی شارەکە دەیانناسن.',
      },
    },
    areas: [
      {
        name: { ar: 'السلطان أحمد', en: 'Sultanahmet', ku: 'سوڵتان ئەحمەد' },
        line: { ar: 'المسجد الأزرق وصهريج البازيليك تحت الأرض، والسوگ المسگوف (الغراند بازار) على مشي.', en: 'The Blue Mosque and the underground Basilica Cistern, with the Grand Bazaar a walk away.', ku: 'مزگەوتی شین و حەوزی ژێرزەوینی بازیلیکا، و بازاڕی گەورە بە پیاسەیەک نزیکە.' },
        photo: '1560856311-69382e596cd4',
      },
      {
        name: { ar: 'كاراكوي وغلطة', en: 'Karaköy and Galata', ku: 'کاراکۆی و گەلەتە' },
        line: { ar: 'على البحر بالجانب الأوروبي، وبيها كاراكوي گولوأوغلو، أشهر بقلاوة بالمدينة.', en: 'On the water on the European side, home of Karaköy Güllüoğlu and the city’s best-known baklava.', ku: 'لە کەناری ئاو لە لای ئەوروپی، شوێنی کاراکۆی گوللوئۆغڵو و ناودارترین بەقڵاوەی شارەکە.' },
        photo: '1524231757912-21f4fe3a7200',
      },
      {
        name: { ar: 'قاضي كوي', en: 'Kadıköy', ku: 'قازی کۆی' },
        line: { ar: 'الجانب الآسيوي اللي يسكنه أهل المدينة: أهدأ وأرخص، وقريب منه شارع بغداد للمشي والتسوق.', en: 'The Asian side where locals live: calmer, cheaper, and close to Bağdat Caddesi for a walk and shopping.', ku: 'ئەو لایە ئاسیاییەی خەڵکی شارەکە تێیدا دەژین: ئارامتر و هەرزانتر، و نزیکە لە شەقامی بەغدا بۆ پیاسە و بازاڕکردن.' },
        photo: '1667744954153-6660326a90ae',
      },
    ],
    food: [
      {
        name: { ar: 'كاراكوي گولوأوغلو', en: 'Karaköy Güllüoğlu', ku: 'کاراکۆی گوللوئۆغڵو' },
        line: { ar: 'بقلاوة ينصح بيها أهل المدينة قبل السياح.', en: 'Baklava locals recommend before tourists do.', ku: 'بەقڵاوەیەک کە خەڵکی شارەکە پێش گەشتیاران پێشنیاری دەکەن.' },
        tag: { ar: 'حلويات', en: 'Sweets', ku: 'شیرینی' },
        photo: '1761828122856-8703baac8e86',
      },
      {
        name: { ar: 'الكهڤالتي', en: 'Kahvaltı', ku: 'کەهڤاڵتی' },
        line: { ar: 'ريوگ الويكند: أجبان، زيتون، بيض بالسجق، عسل وگيمر، وچاي ما يخلص.', en: 'The weekend breakfast: cheese, olives, eggs with sucuk, honey and kaymak, and endless tea.', ku: 'نانی بەیانی کۆتایی هەفتە: پەنیر، زەیتوون، هێلکە لەگەڵ سوجوق، هەنگوین و قەیماغ، و چای بێ کۆتایی.' },
        tag: { ar: 'ريوگ', en: 'Breakfast', ku: 'نانی بەیانی' },
        photo: '1768319920501-2d124ccfd8dc',
      },
      {
        name: { ar: 'سميت على العبّارة', en: 'Simit on the ferry', ku: 'سیمیت لەسەر بەلەم' },
        line: { ar: 'بجولة أورتاكوي البحرية، خذ سميت وطعّم النوارس.', en: 'On the Ortaköy boat tour, buy a simit and feed the gulls.', ku: 'لە گەشتی بەلەمی ئۆرتاکۆی، سیمیتێک بکڕە و نان بدە بە باڵندە دەریاییەکان.' },
        tag: { ar: 'على الطريق', en: 'On the go', ku: 'لە ڕێگا' },
        photo: '1785398606165-4b8f011d70d0',
      },
      {
        name: { ar: 'چاي بأكواب التوليب', en: 'Tea in tulip glasses', ku: 'چا لە پەرداخی لاڵەیی' },
        line: { ar: 'ينشرب بكل وقت وكل مكان، وإذا انعرض عليك، قبوله مجاملة حلوة.', en: 'Drunk at every hour, everywhere. If you are offered one, saying yes is good manners.', ku: 'لە هەموو کات و هەموو شوێنێک دەخورێتەوە. ئەگەر پێشکەشت کرا، وەرگرتنی ڕەوشتێکی جوانە.' },
        tag: { ar: 'طول اليوم', en: 'All day', ku: 'هەموو ڕۆژ' },
        photo: '1785816093172-38d1a18a6362',
      },
    ],
    plan: [
      { ar: 'السلطان أحمد: صهريج البازيليك، المسجد الأزرق، والسوگ المسگوف.', en: 'Sultanahmet: the Basilica Cistern, the Blue Mosque and the Grand Bazaar.', ku: 'سوڵتان ئەحمەد: حەوزی بازیلیکا، مزگەوتی شین و بازاڕی گەورە.' },
      { ar: 'عبّارة الصبح للجانب الآسيوي: قاضي كوي وشارع بغداد.', en: 'Morning ferry to the Asian side: Kadıköy and Bağdat Caddesi.', ku: 'بەلەمی بەیانی بۆ لای ئاسیایی: قازی کۆی و شەقامی بەغدا.' },
      { ar: 'جولة بحرية من أورتاكوي تحت جسر البوسفور، وبعدها قهوة بببك.', en: 'A boat tour from Ortaköy under the Bosphorus bridge, then coffee in Bebek.', ku: 'گەشتی بەلەم لە ئۆرتاکۆیەوە بە ژێر پردی بۆسفۆڕدا، دواتر قاوە لە بێبێک.' },
      { ar: 'غدا ببرج العذراء بنص البوسفور، وبقلاوة بكاراكوي.', en: 'Lunch at the Maiden’s Tower mid-Bosphorus, then baklava in Karaköy.', ku: 'نانی نیوەڕۆ لە بورجی کچان لە ناوەڕاستی بۆسفۆڕ، دواتر بەقڵاوە لە کاراکۆی.' },
      { ar: 'تسوق بإستينيه بارك أو كانيون، ومشي يم البحر بطرابيا قبل الرجعة.', en: 'Shopping at İstinye Park or Kanyon, and a seaside walk in Tarabya before you fly home.', ku: 'بازاڕکردن لە ئیستینیە پارک یان کانیۆن، و پیاسە لە کەناری دەریا لە تارابیا پێش ئەوەی بگەڕێیتەوە.' },
    ],
    swaps: [
      { tourist: { ar: 'جولة بحرية سياحية بأضعاف السعر', en: 'A tourist “cruise” at several times the price', ku: 'گەشتێکی دەریایی گەشتیاری بە چەند هێندەی نرخ' }, local: { ar: 'الڤابور العادي بين القارتين بسعر تذكرة', en: 'The regular ferry between continents for a normal fare', ku: 'بەلەمی ئاسایی نێوان دوو کیشوەرەکە بە نرخی بلیتێکی ئاسایی' } },
      { tourist: { ar: 'دونر المناطق السياحية', en: 'Döner in the tourist areas', ku: 'دۆنەر لە ناوچە گەشتیارییەکان' }, local: { ar: 'غدا باللوكانتا: أكل بيتي يومي بسعر معقول', en: 'Lunch at a lokanta: daily home cooking at fair prices', ku: 'نانی نیوەڕۆ لە لۆکانتا: چێشتی ماڵانەی ڕۆژانە بە نرخی گونجاو' } },
      { tourist: { ar: 'تقسيم', en: 'Taksim', ku: 'تەقسیم' }, local: { ar: 'قاضي كوي وأسكودار بالجانب الآسيوي', en: 'Kadıköy and Üsküdar on the Asian side', ku: 'قازی کۆی و ئوسکودار لە لای ئاسیایی' } },
      { tourist: { ar: 'خضرة وفواكه من السوبرماركت', en: 'Fruit and veg from the supermarket', ku: 'میوە و سەوزە لە سوپەرمارکێت' }, local: { ar: 'البازار الأسبوعي، أرخص من أي سوبرماركت', en: 'The weekly bazaar, cheaper than any supermarket', ku: 'بازاڕی هەفتانە، لە هەر سوپەرمارکێتێک هەرزانترە' } },
      { tourist: { ar: 'تصريف الدولار بالمطار', en: 'Changing dollars at the airport', ku: 'گۆڕینەوەی دۆلار لە فڕۆکەخانە' }, local: { ar: 'تصريفه جوة المدينة، فرق السعر واضح', en: 'Changing them in the city, where the rate is clearly better', ku: 'گۆڕینەوەی لە ناو شار، کە نرخەکەی بە ئاشکرا باشترە' } },
    ],
    day: [
      { when: { ar: 'الصبح', en: 'Morning', ku: 'بەیانی' }, what: { ar: 'العبّارة للدوام بين القارتين، وبالويكند كهڤالتي عائلية تاخذ ساعتين وثلاث.', en: 'The ferry to work across continents; at weekends, a family kahvaltı that lasts two or three hours.', ku: 'بەلەم بۆ سەر کار لە نێوان دوو کیشوەر؛ لە کۆتایی هەفتەدا، کەهڤاڵتییەکی خێزانی کە دوو بۆ سێ کاتژمێر دەخایەنێت.' } },
      { when: { ar: 'الظهر', en: 'Midday', ku: 'نیوەڕۆ' }, what: { ar: 'غدا باللوكانتا: فاصوليا، رز، شوربة عدس، خضار باللحم.', en: 'Lunch at a lokanta: beans, rice, lentil soup, vegetables with meat.', ku: 'نانی نیوەڕۆ لە لۆکانتا: فاسۆلیا، برنج، شۆربای نیسک، سەوزە لەگەڵ گۆشت.' } },
      { when: { ar: 'طول اليوم', en: 'All day', ku: 'هەموو ڕۆژ' }, what: { ar: 'چاي بأكواب صغيرة، وبالشغل أكو شخص وظيفته يوزع الاستكانات.', en: 'Tea in small glasses; at work someone’s whole job is handing them round.', ku: 'چا لە پەرداخی بچووک؛ لە شوێنی کار کەسێک هەیە تەنها ئیشی دابەشکردنی چایە.' } },
      { when: { ar: 'المسا', en: 'Evening', ku: 'ئێوارە' }, what: { ar: 'العشا بحدود 7 إلى 8، أبكر مننا بشوية، ومشي يم البحر.', en: 'Dinner around 7 to 8 pm, a little earlier than in Iraq, and a walk by the sea.', ku: 'نانی ئێوارە نزیکەی 7 بۆ 8، کەمێک زووتر لە عێراق، و پیاسەیەک لە کەناری دەریا.' } },
    ],
    flight: { ar: '2.5 إلى 3 ساعات', en: '2.5 to 3 hours', ku: '2.5 بۆ 3 کاتژمێر' },
  },
}

const INTL: Record<string, string> = { ar: 'ar', en: 'en-GB', ku: 'ckb' }
export const intlTag = (locale: string) => INTL[locale] ?? 'ar'

/** "April – June, September – November" in the page language. */
export function bestLabel(best: [number, number][], locale: string): string {
  const fmt = new Intl.DateTimeFormat(intlTag(locale), { month: 'long', timeZone: 'UTC' })
  const m = (n: number) => fmt.format(new Date(Date.UTC(2026, n - 1, 15)))
  const sep = locale === 'en' ? ', ' : '، '
  return best.map(([a, b]) => (a === b ? m(a) : `${m(a)} – ${m(b)}`)).join(sep)
}

/** Visa ease for the filters: no visa, an easy one (on arrival or online), or one to apply for. */
export type Ease = 'free' | 'easy' | 'needed'
export const easeOf = (kind: string): Ease => (kind === 'free' ? 'free' : kind === 'voa' || kind === 'evisa' ? 'easy' : 'needed')

/** Currency and language names in the page language (Intl), e.g. "الليرة التركية (TRY)". */
export function currencyName(code: string, locale: string): string {
  try {
    const n = new Intl.DisplayNames([intlTag(locale)], { type: 'currency' }).of(code)
    return n && n !== code ? `${n} (${code})` : code
  } catch {
    return code
  }
}
export function languageName(code: string, locale: string): string {
  try {
    return new Intl.DisplayNames([intlTag(locale)], { type: 'language' }).of(code) ?? code
  } catch {
    return code
  }
}
