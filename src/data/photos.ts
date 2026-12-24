/**
 * Every card and page photo on the site (Dec 23 2026). This file is the only place to change them:
 * pages and components ask for a photo by place, hotel, post or page, and never carry an id themselves.
 *
 *  - Swap a photo: change its `id` (the part after "photo-" in an images.unsplash.com address), or use `src`
 *    with a file under src/assets/live/ ('live/...') for Rahal's own pictures. Change `alt` with it.
 *  - Destination photos live with the travel guides (EXTRAS in src/data/guide-local.ts), so a place shows the same
 *    picture on its card and its guide. CITY_PHOTOS below only holds cities whose guide photo shows another place.
 *  - Hotel photos are stand-ins for the design: generic rooms, pools and lobbies, not hotels Rahal sells.
 *    The booking API's own photos replace HOTEL_GALLERIES later.
 *
 * Sources and licences: docs/photo-sources.md. Unsplash photos are free under the Unsplash License and hotlinked
 * for now, like the travel guide's; download and self-host them before the site goes live.
 * ku lines are DRAFT Sorani, for the Rahal team to review.
 */
import { EXTRAS } from './guide-local'

type Alt = { ar: string; en: string; ku?: string }
export interface SitePhoto {
  /** Unsplash photo id. */
  id?: string
  /** Rahal's own picture, a path under src/assets/ ('live/...'). Used instead of `id`. */
  src?: string
  alt: Alt
  /** Which part stays in view when the frame crops the photo. */
  pos?: 'object-top' | 'object-bottom' | 'object-left' | 'object-right' | 'object-[20%_50%]'
}

const P = (id: string, ar: string, en: string, ku: string, pos?: SitePhoto['pos']): SitePhoto => ({ id, alt: { ar, en, ku }, pos })
const own = (src: string, ar: string, en: string, ku: string, pos?: SitePhoto['pos']): SitePhoto => ({ src, alt: { ar, en, ku }, pos })

/* ── Destinations ─────────────────────────────────────── */

/** City code (src/data/places.ts) → its travel guide, when the guide's photo shows that same city or place. */
const CITY_GUIDE: Record<string, string> = {
  IST: 'turkiye', DXB: 'united-arab-emirates', CAI: 'egypt', BEY: 'lebanon', DOH: 'qatar', TBS: 'georgia', GYD: 'azerbaijan',
  KUL: 'malaysia', DPS: 'indonesia', LHR: 'united-kingdom', BAH: 'bahrain', BKK: 'thailand', MLE: 'maldives',
}

/** Cities with a photo of their own: the Iraqi cities people fly from, each by a landmark, and cities whose country's
 *  guide photo shows another place (Petra from above for Jordan, Isfahan for Iran). */
const CITY_PHOTOS: Record<string, SitePhoto> = {
  BGW: P('1737314417275-92a2657112c8', 'نصب الشهيد ببغداد', 'The Martyr Monument in Baghdad', 'مۆنۆمێنتی شەهید لە بەغدا'),
  EBL: P('1564810253189-5ad91b0b5b57', 'بوابة قلعة أربيل', 'The gate of the Erbil Citadel', 'دەروازەی قەڵای هەولێر'),
  BSR: P('1711611490014-985ba5bf209d', 'الجسر المعلّق فوق الماي بالبصرة', 'The cable-stayed bridge over the water in Basra', 'پردی هەڵواسراو لە بەسرە'),
  NJF: P('1700469520191-005d1eaa5dbb', 'قبة ومنارة العتبة العلوية بالنجف', 'The golden dome and minaret of the Imam Ali Shrine in Najaf', 'گومەز و منارەی ئاڵتوونی مەزارگەی ئیمام عەلی لە نەجەف'),
  ISU: P('1751656921974-8c34996c5159', 'قبة الجامع الكبير بالسليمانية', 'The dome of the Great Mosque in Sulaymaniyah', 'گومەزی مزگەوتی گەورەی سلێمانی'),
  AMM: P('1679781872171-17d2a618f0a6', 'جبل القلعة وعلم الأردن فوق عمّان', 'The Citadel and the Jordanian flag above Amman', 'قەڵا و ئاڵای ئوردن لەسەر عەممان'),
  IKA: P('1629573649283-837662c759a1', 'برج آزادي وحديقته بطهران', 'The Azadi Tower and its garden in Tehran', 'بورجی ئازادی و باخەکەی لە تاران'),
  AQJ: P('1615811648503-479d06197ff3', 'الخزنة المنحوتة بالصخر في البتراء', 'The Treasury carved into the rock at Petra', 'خەزنەی هەڵکۆڵراو لە بەرد لە پێترا'),
}

const placeAlt = (city: Alt): Alt => ({ ar: `صورة من ${city.ar}`, en: `Photo of ${city.en}`, ku: `وێنەی ${city.ku ?? city.ar}` })

/** Guide photos that show a place other than the guide's main city. */
const GUIDE_PLACE: Record<string, Alt> = {
  jordan: { ar: 'البتراء', en: 'Petra', ku: 'پێترا' },
  iran: { ar: 'ميدان نقش جهان بأصفهان', en: 'Naqsh-e Jahan Square in Isfahan', ku: 'گۆڕەپانی نەقشی جیهان لە ئەسفەهان' },
  india: { ar: 'تاج محل بأگرا', en: 'the Taj Mahal in Agra', ku: 'تاج مەحەل لە ئاگرا' },
  greece: { ar: 'سانتوريني', en: 'Santorini', ku: 'سانتۆرینی' },
  japan: { ar: 'كيوتو', en: 'Kyoto', ku: 'کیۆتۆ' },
}

/** Photo of a travel guide's country (slug from src/data/guides.json). */
export function guidePhoto(slug: string): SitePhoto | undefined {
  const x = EXTRAS[slug]
  return x && { id: x.photo, alt: placeAlt(GUIDE_PLACE[slug] ?? x.city) }
}
/** Photo of a city (code from src/data/places.ts). */
export const cityPhoto = (code: string): SitePhoto | undefined => CITY_PHOTOS[code] ?? guidePhoto(CITY_GUIDE[code] ?? '')

/* ── Hotels (generic stand-ins) ───────────────────────── */

const H = {
  // Outside
  palms: P('1607320895054-c5c543e9a069', 'مبنى فندق أبيض وحديقة نخل', 'A white hotel building in a palm garden', 'باڵەخانەیەکی هوتێلی سپی لە باخێکی دارخورمادا'),
  facade: P('1671683886944-6478e6c84cbc', 'واجهة فندق ببلكونات وشبابيك خضراء', 'A hotel front with balconies and green shutters', 'ڕووکاری هوتێلێک بە باڵکۆن و پەنجەرەی سەوز'),
  modern: P('1757840357512-eaeb60d4d353', 'فندق حديث وقدّامه نخل وخضرة', 'A modern hotel with palms and greenery in front', 'هوتێلێکی مۆدێرن بە دارخورما و سەوزایی لە پێشیدا'),
  // Pools
  poolPalms: P('1623718649591-311775a30c43', 'مسبح فندق بين النخل', 'A hotel pool among palm trees', 'مەلەوانگەی هوتێل لە نێوان دارخورماکاندا'),
  poolCourt: P('1623812058330-ccfa078cffb3', 'مسبح فندق ومظلات بنهار مشمس', 'A hotel pool with sunshades on a bright day', 'مەلەوانگەی هوتێل بە چەترەوە لە ڕۆژێکی خۆرەتاودا'),
  poolWhite: P('1606819422797-74627f4dac0b', 'مسبح فندق جنب بيوت بيضاء وورد وردي', 'A hotel pool by white walls and pink flowers', 'مەلەوانگەی هوتێل لەپاڵ دیواری سپی و گوڵی پەمەییدا'),
  poolSea: P('1582719508461-905c673771fd', 'كراسي استرخاء على مسبح يطل عالبحر', 'Lounge chairs by a pool that looks over the sea', 'کورسی پشوودان لەسەر مەلەوانگەیەک بەرامبەر دەریا'),
  poolLagoon: P('1520250497591-112f2f40a3f4', 'مسبح منتجع بين الأشجار ووراه جبل', 'A resort pool among trees with a mountain behind', 'مەلەوانگەی هاوینەهەوارێک لە نێوان دارەکاندا و چیایەک لە پشتیەوە'),
  poolGarden: P('1731080647266-85cf1bc27162', 'مسبح طويل وسط حديقة ومظلات بيضاء', 'A long pool in a garden with white sunshades', 'مەلەوانگەیەکی درێژ لەناو باخێکدا بە چەتری سپی'),
  poolLoungers: P('1687834618283-1b9e12de54a7', 'صف كراسي استرخاء على حافة المسبح', 'A row of lounge chairs beside a pool', 'ڕیزێک کورسی پشوودان لە کەناری مەلەوانگە'),
  poolIndoor: P('1604579247281-53ad1526b2d6', 'مسبح داخلي بالفندق', 'An indoor hotel pool', 'مەلەوانگەی ناوەوەی هوتێل'),
  // Rooms
  roomKing: P('1618773928121-c32242e63f39', 'غرفة فندق بسرير كبير وإضاءة دافئة', 'A hotel room with a king bed and warm lamps', 'ژوورێکی هوتێل بە جێگەیەکی گەورە و ڕووناکی گەرم'),
  roomBright: P('1631049307264-da0ec9d70304', 'غرفة فندق مضيئة بسرير كبير', 'A bright hotel room with a large bed', 'ژوورێکی ڕووناکی هوتێل بە جێگەیەکی گەورە'),
  roomMarble: P('1778205015308-1ed324aea202', 'غرفة واسعة وحائط من الرخام', 'A spacious room with a marble wall', 'ژوورێکی فراوان بە دیواری مەڕمەڕ'),
  roomSofa: P('1631049552057-403cdb8f0658', 'غرفة فندق بيها قنفة وشباك كبير', 'A hotel room with a sofa and a wide window', 'ژوورێکی هوتێل بە قەنەفە و پەنجەرەیەکی پان'),
  roomBlue: P('1566665797739-1674de7a421a', 'غرفة فندق بسرير كبير ومخدات بيضاء', 'A hotel room with a large bed and white pillows', 'ژوورێکی هوتێل بە جێگەیەکی گەورە و سەرینی سپی'),
  roomSunny: P('1582719478250-c89cae4dc85b', 'غرفة خشب تدخلها الشمس', 'A wooden room with sunlight coming in', 'ژوورێکی دار کە تیشکی خۆری تێدەچێت'),
  roomSuite: P('1590490360182-c33d57733427', 'جناح فندق بيه قنفة وسرير', 'A hotel suite with a sofa and a bed', 'سوێتێکی هوتێل بە قەنەفە و جێگە'),
  roomSimple: P('1631049421450-348ccd7f8949', 'غرفة فندق بسيطة ومرتبة', 'A simple, tidy hotel room', 'ژوورێکی هوتێلی سادە و ڕێکخراو'),
  roomWhite: P('1512918728675-ed5a9ecdebfd', 'غرفة نوم بيضاء ومضيئة', 'A white, sunny bedroom', 'ژوورێکی نوستنی سپی و ڕووناک'),
  twinGrey: P('1648383228240-6ed939727ad6', 'غرفة فندق بسريرين وقنفة', 'A hotel room with two beds and a sofa', 'ژوورێکی هوتێل بە دوو جێگە و قەنەفە'),
  twinWood: P('1619128395560-8a749ac9926d', 'سريرين ومخدات بيضاء بغرفة فندق', 'Two beds with white pillows in a hotel room', 'دوو جێگە بە سەرینی سپی لە ژوورێکی هوتێلدا'),
  twinSea: P('1779870458288-95fd59cd2c5b', 'غرفة مضيئة بسريرين وإطلالة عالبحر', 'A bright room with two beds and a sea view', 'ژوورێکی ڕووناک بە دوو جێگە و دیمەنی دەریا'),
  familyLarge: P('1741506131058-533fcf894483', 'غرفة عائلية بسريرين كبار', 'A family room with two large beds', 'ژوورێکی خێزانی بە دوو جێگەی گەورە'),
  familyGarden: P('1776500587913-6e55907a738e', 'غرفة واسعة بسريرين تفتح عالحديقة', 'A wide room with two beds that opens to a garden', 'ژوورێکی پان بە دوو جێگە کە بەسەر باخدا دەکرێتەوە'),
  // Lobby, food, bathroom, gym
  lobbyWarm: P('1782890790046-2aefb0b503cb', 'لوبي فندق هادي بألوان دافئة', 'A calm hotel lobby in warm colours', 'لۆبی هوتێلێکی ئارام بە ڕەنگی گەرم'),
  lobbyWood: P('1621293954908-907159247fc8', 'لوبي فندق بكراسي وحائط خشب', 'A hotel lobby with armchairs and a wooden wall', 'لۆبی هوتێل بە کورسی و دیواری دار'),
  lobbyMarble: P('1758448500688-3ababa93fd67', 'استقبال فندق من الرخام والخشب', 'A marble and wood hotel reception', 'پێشوازی هوتێل لە مەڕمەڕ و دار'),
  breakfastTerrace: P('1728051104003-aa16971b44b3', 'ريوگ وعصير على طاولة جنب المسبح', 'Breakfast and juice on a table by the pool', 'نانی بەیانی و شەربەت لەسەر مێزێک لای مەلەوانگە'),
  breakfastWhite: P('1687877465639-80d9ff030890', 'ريوگ فندق: فواكه ومعجنات وعصير', 'Hotel breakfast: fruit, pastries and juice', 'نانی بەیانی هوتێل: میوە و هەویرکاری و شەربەت'),
  buffet: P('1722477936580-84aa10762b0b', 'بوفيه ريوگ بالفندق', 'A hotel breakfast buffet', 'بوفێی نانی بەیانی هوتێل'),
  restaurant: P('1551632436-cbf8dd35adfa', 'مطعم فندق مضيء بشبابيك عالية', 'A bright hotel restaurant with tall windows', 'چێشتخانەی هوتێلێکی ڕووناک بە پەنجەرەی بەرز'),
  cafe: P('1695094411862-0e047fbddcb1', 'كراسي وطاولات بمطعم الفندق', 'Tables and chairs in a hotel restaurant', 'مێز و کورسی لە چێشتخانەی هوتێل'),
  terrace: P('1559339352-11d035aa65de', 'مطعم بتراس يطل عالماي', 'A restaurant terrace over the water', 'تەراسی چێشتخانەیەک بەسەر ئاودا'),
  bathShower: P('1584622650111-993a426fbf0a', 'حمام حديث بدوش ومغسلة', 'A modern bathroom with a shower and vanity', 'گەرماوێکی مۆدێرن بە دوش و دەستشۆر'),
  bathTub: P('1507652313519-d4e9174996dd', 'بانيو أبيض ونباتات', 'A white bathtub with plants', 'حەوزی گەرماوی سپی لەگەڵ ڕووەک'),
  bathMarble: P('1564540583246-934409427776', 'مغسلتين وحائط رخام أبيض', 'Two basins against white marble', 'دوو دەستشۆر لەبەر مەڕمەڕی سپی'),
  bathWindow: P('1646974400439-8472d58bb19e', 'بانيو جنب شباك كبير', 'A bathtub beside a large window', 'حەوزی گەرماو لای پەنجەرەیەکی گەورە'),
  bathStone: P('1776525433347-13ffc965601a', 'حمام واسع ببانيو ودوش', 'A large bathroom with a bathtub and shower', 'گەرماوێکی گەورە بە حەوز و دوش'),
  gymWood: P('1662386392805-573808794a21', 'صالة رياضة بالفندق وأجهزة ركض', 'A hotel gym with treadmills', 'هۆڵی وەرزشی هوتێل بە ئامێری ڕاکردن'),
  gymWindow: P('1649068618811-9f3547ef98fc', 'صالة رياضة بشبابيك كبيرة', 'A gym with large windows', 'هۆڵێکی وەرزشی بە پەنجەرەی گەورە'),
} satisfies Record<string, SitePhoto>

/** Hotel cards on the homepage and on /services/hotels, in order. */
export const HOME_HOTEL_PHOTOS: SitePhoto[] = [H.poolPalms, H.roomBright, H.palms, H.lobbyWarm, H.poolWhite, H.roomMarble, H.facade, H.poolGarden]
export const HOTELS_PAGE_PHOTOS: SitePhoto[] = [H.poolSea, H.roomKing, H.poolCourt, H.lobbyWood, H.roomWhite, H.poolLagoon, H.roomBlue, H.poolLoungers]

/**
 * Sample photos for the hotels, one set for each place in a city's list (Hotel.slot in src/lib/hotels.ts). The hotels
 * are real and these aren't photos of them, so only rooms, lobbies, breakfast and bathrooms: no pool, sea view, gym or
 * building that a hotel may not have. The results page swipes through the first four, the hotel page shows all seven.
 */
export const HOTEL_GALLERIES: SitePhoto[][] = [
  [H.roomKing, H.lobbyMarble, H.bathStone, H.breakfastWhite, H.roomSofa, H.cafe, H.bathShower],
  [H.lobbyWarm, H.roomBright, H.bathShower, H.cafe, H.roomSofa, H.bathMarble, H.buffet],
  [H.roomMarble, H.lobbyWood, H.bathMarble, H.breakfastWhite, H.roomSimple, H.twinWood, H.cafe],
  [H.lobbyWood, H.roomSunny, H.buffet, H.bathWindow, H.familyLarge, H.roomBlue, H.bathTub],
  [H.roomBright, H.lobbyMarble, H.bathTub, H.buffet, H.roomBlue, H.roomMarble, H.lobbyWarm],
  [H.lobbyMarble, H.roomSimple, H.bathShower, H.twinGrey, H.breakfastWhite, H.roomWhite, H.bathStone],
  [H.roomSuite, H.lobbyWarm, H.bathWindow, H.cafe, H.familyLarge, H.roomKing, H.bathMarble],
  [H.roomWhite, H.lobbyWood, H.bathStone, H.buffet, H.roomSuite, H.twinGrey, H.bathTub],
]
export const hotelGallery = (i: number): SitePhoto[] => HOTEL_GALLERIES[i % HOTEL_GALLERIES.length]!

/** Photo choices per room type (ids from sampleRooms in src/data/detail-sample.ts); hotels take turns. */
const ROOM_PHOTOS: Record<string, SitePhoto[]> = {
  standard: [H.roomSimple, H.roomWhite, H.roomBright, H.roomSofa],
  twin: [H.twinGrey, H.twinWood],
  deluxe: [H.roomMarble, H.roomSuite, H.roomKing, H.roomBlue],
  family: [H.familyLarge],
}
export function roomPhoto(room: string, hotel: number): SitePhoto | undefined {
  const list = ROOM_PHOTOS[room]
  return list?.[hotel % list.length]
}

/* ── Travel moments (services, steps, page tops) ──────── */

const T = {
  planeClouds: P('1436491865332-7a61a109cc05', 'طيارة تطير فوق الغيوم', 'A plane flying above the clouds', 'فڕۆکەیەک لەسەر هەورەکانەوە دەفڕێت'),
  wing: P('1526870916906-cb9e571f8c69', 'جناح طيارة فوق غيوم بيضاء', 'A plane wing above white clouds', 'باڵی فڕۆکە لەسەر هەوری سپی'),
  windowSeat: P('1488085061387-422e29b40080', 'السماء من شباك الطيارة وقت الغروب', 'The sky from a plane window at golden hour', 'ئاسمان لە پەنجەرەی فڕۆکەوە لە کاتی خۆرئاوابووندا'),
  planeSunset: P('1542296332-2e4473faf563', 'طيارة واقفة بالمطار وقت الغروب', 'A plane at the airport at sunset', 'فڕۆکەیەک لە فڕۆکەخانە لە کاتی خۆرئاوابووندا'),
  gate: P('1530521954074-e64f6810b32d', 'مسافر وجنطته يباوع على طيارة من صالة المطار', 'A traveller with a suitcase watching a plane from the lounge', 'گەشتیارێک و جانتاکەی لە هۆڵی فڕۆکەخانە سەیری فڕۆکەیەک دەکات'),
  board: P('1653795163859-9ee39ecc6d62', 'مسافرين بصالة المطار', 'Travellers in an airport hall', 'گەشتیاران لە هۆڵی فڕۆکەخانە'),
  hall: P('1527007622069-3a0241e1cd8c', 'صالة المغادرة بالمطار', 'An airport departures hall', 'هۆڵی بەڕێکەوتنی فڕۆکەخانە'),
  phoneSea: P('1748368541691-2b61a45f225f', 'إيد تستعمل موبايل والبحر والمدينة بالخلف', 'Hands on a phone with the sea and a city behind', 'دەستێک تەلەفۆن بەکاردەهێنێت و دەریا و شار لە پشتەوە', 'object-[20%_50%]'),
  phoneTap: P('1617348016197-bd031e297ce3', 'إيد تضغط على شاشة موبايل', 'A finger tapping a phone screen', 'پەنجەیەک لە شاشەی تەلەفۆن دەدات'),
  phoneCity: P('1546402500-a0a8235ee68b', 'مسافر يستعمل موبايله بشارع بلندن', 'A traveller using a phone on a London street', 'گەشتیارێک لە شەقامێکی لەندەن تەلەفۆن بەکاردەهێنێت'),
  pay: P('1628527304948-06157ee3c8a6', 'إيد تدفع بالبطاقة على جهاز الدفع', 'A hand paying by card at a terminal', 'دەستێک بە کارت پارە دەدات'),
  erbil: P('1608925086961-dbcd276a0e71', 'نوافير وسط أربيل من فوق القلعة', 'The fountains of central Erbil seen from the citadel', 'فوارەکانی ناوەندی هەولێر لە قەڵاوە'),
} satisfies Record<string, SitePhoto>

/** Wide photo at the top of a page (PageHero, laptops only). */
export const PAGE_PHOTOS = {
  services: T.gate,
  payments: T.pay,
  app: T.phoneSea,
  about: T.erbil,
  careers: T.planeClouds,
  maktab: T.planeSunset,
  blog: guidePhoto('turkiye')!,
  offers: H.poolSea,
  'travel-tips': guidePhoto('indonesia')!,
  news: T.board,
} satisfies Record<string, SitePhoto>

/** A traveller with an Iraqi passport (Rahal's own picture, from the live Turkey visa guide). */
export const VISA_PHOTO = own('live/visa/traveller.webp', 'مسافر يحمل جوازه بصالة المطار', 'A traveller holding a passport in an airport hall', 'گەشتیارێک پاسپۆرتەکەی بە دەستەوەیە لە هۆڵی فڕۆکەخانە')
/** The four service cards on /services. */
export const SERVICE_PHOTOS = { flights: T.planeClouds, hotels: H.poolSea, esim: T.phoneCity, visa: VISA_PHOTO } satisfies Record<string, SitePhoto>
/** "How it works" steps, in order. Homepage: only the third step (the first two show the app). */
export const HOME_STEP_PHOTO = T.gate
export const HOME_APP_PHOTO = T.phoneSea
export const FLIGHT_STEP_PHOTOS: SitePhoto[] = [T.phoneTap, T.windowSeat, T.pay, T.gate]
export const FLIGHT_CHANGES_PHOTO = T.board
export const ESIM_STEP_PHOTOS: SitePhoto[] = [T.phoneSea, T.phoneTap, T.phoneCity]

/* ── Blog and offers ──────────────────────────────────── */

/**
 * One photo per post or offer (slug from posts.json / offers.json), used on its card and at the top of the article.
 * Rahal's own photo where the post has a clean one, otherwise a photo that fits the subject; the designed covers
 * carry text that a card would cut off.
 */
const POST_PHOTOS: Record<string, SitePhoto | undefined> = {
  'rahal-november-draw-win-million-dinar': T.wing,
  'new-year-travel-destinations-iraqis': own('live/cards/new-year-travel-destinations-iraqis.webp', 'ألعاب نارية على برج خليفة بدبي', 'Fireworks on the Burj Khalifa in Dubai', 'یاری ئاگرین لەسەر بورج خەلیفە لە دوبەی', 'object-top'),
  'giza-pyramids-secrets': own('live/cards/giza-pyramids-secrets.webp', 'مسافر گاعد گبال أهرامات الجيزة', 'A traveller sitting in front of the Giza pyramids', 'گەشتیارێک لەبەردەم ئەهرامەکانی گیزە دانیشتووە'),
  'cairo-tourist-places': guidePhoto('egypt'),
  'rahal-payday40-promo-code': guidePhoto('azerbaijan'),
  'istanbul-tourist-places': guidePhoto('turkiye'),
  'best-budget-airlines-from-iraq': T.planeSunset,
  'family-travel-from-iraq': own('live/cards/family-travel-from-iraq.webp', 'عائلة تنتظر رحلتها بالمطار', 'A family waiting for their flight at the airport', 'خێزانێک لە فڕۆکەخانە چاوەڕێی گەشتەکەیان دەکەن'),
  'cheapest-travel-destinations-iraqis-2026': guidePhoto('georgia'),
  'what-is-rahal-esim': T.phoneCity,
  'summer-shakar-latin-america-rahal-ambassador': own('live/posts/summer-shakar-latin-america-rahal-ambassador.webp', 'سفراء رحّال يسبحون بالبحر بأمريكا اللاتينية', 'Rahal’s ambassadors swimming in the sea in Latin America', 'باڵیۆزەکانی ڕەحاڵ لە دەریادا مەلە دەکەن لە ئەمریکای لاتین', 'object-bottom'),
  'installments-with-zero-fees': guidePhoto('greece'),
  'rahal-welcome-promo-code': T.planeClouds,
  'rahal-guide-best-destinations-from-iraq-may': own('live/posts/rahal-guide-best-destinations-from-iraq-may.webp', 'مروج خضراء وجبال بالربيع', 'Green meadows and mountains in spring', 'مێرگی سەوز و چیا لە بەهاردا'),
  'bali-travel-tips-samar-rahal': own('live/posts/bali-travel-tips-samar-rahal.webp', 'عائلة بملابس محلية في بالي', 'A family in local dress in Bali', 'خێزانێک بە جلی ناوخۆیی لە باڵی', 'object-right'),
  'iraqi-travel-advisory-2026': T.board,
  'qimastercard-rahal-campaign': T.pay,
  'budget-travel-for-iraqis-2026': own('live/posts/budget-travel-for-iraqis-2026.webp', 'بطاقة صعود من مطار أربيل إلى بغداد', 'A boarding pass from Erbil to Baghdad', 'کارتی سواربوون لە هەولێرەوە بۆ بەغدا'),
  'rahal-flash-hotel-deal-40-off': H.poolLagoon,
  'rahal-payday-travel-offer': guidePhoto('indonesia'),
  'rahal-world-cup-esim': T.phoneSea,
  'rahal-careem-door-to-door-airport-pickup': T.hall,
  'rahal-free-world-cup-ticket': guidePhoto('usa'),
  'rahal-eid-travel-discount': guidePhoto('maldives'),
  'rahal-get-free-esim': T.phoneTap,
  'cashback-rahal-qicard': guidePhoto('portugal'),
  'khasm-25-qi-card-mastercard-rahal': guidePhoto('netherlands'),
}
/** A post's photo; a new post without a line above gets the plane wing until someone picks one. */
export const postPhoto = (slug: string): SitePhoto => POST_PHOTOS[slug] ?? T.wing
