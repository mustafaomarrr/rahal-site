/**
 * Real hotels, eight for each city with hotel search. Facts only: name, star class, place, nearest metro.
 *  - Names, coordinates, areas, metro stations, airports and city centres: © OpenStreetMap contributors (ODbL),
 *    read from the same OpenFreeMap tiles the site's maps use. The maps carry the credit.
 *  - Star class: as listed by large booking sites (Dec 2026). Left out where none was found.
 *  - No guest scores, reviews or amenities: those come with a hotel supplier (see src/lib/hotels.ts).
 * Prices and room offers are samples and live in search-sample.ts.
 * Order matters: a hotel's place in this list is its number in links (/hotel/12). Add new cities at the end.
 */
export type Named = { en: string; ar: string }
export type LngLat = [number, number]
export type HotelFacts = {
  /** City code, as in places.ts. */
  city: string
  name: Named
  stars?: 3 | 4 | 5
  /** [longitude, latitude] */
  at: LngLat
  area?: Named
  metro?: Named & { km: number }
}

/** City centre as OpenStreetMap marks it, and the city's main airport. */
export const hotelCities: Record<string, { centre: LngLat; airport: LngLat }> = {
  IST: { centre: [28.9758, 41.0064], airport: [28.733, 41.2721] },
  DXB: { centre: [55.2924, 25.2647], airport: [55.3673, 25.252] },
  CAI: { centre: [31.2358, 30.0444], airport: [31.4126, 30.1146] },
  BEY: { centre: [35.4785, 33.8959], airport: [35.4897, 33.8215] },
  AMM: { centre: [35.9239, 31.9516], airport: [35.9966, 31.724] },
  DOH: { centre: [51.5264, 25.2856], airport: [51.6045, 25.2729] },
  TBS: { centre: [44.8015, 41.6935], airport: [44.9553, 41.669] },
  GYD: { centre: [49.8328, 40.3756], airport: [50.0442, 40.4686] },
  KUL: { centre: [101.6943, 3.1517], airport: [101.7057, 2.7387] },
  LHR: { centre: [-0.1278, 51.5075], airport: [-0.458, 51.4697] },
  BKK: { centre: [100.4935, 13.7525], airport: [100.7507, 13.6842] },
  BAH: { centre: [50.5823, 26.2235], airport: [50.6334, 26.2704] },
  AQJ: { centre: [35.4801, 30.3217], airport: [35.019, 29.6113] },
  DPS: { centre: [115.2177, -8.6654], airport: [115.1659, -8.7469] },
  IKA: { centre: [51.3896, 35.6892], airport: [51.1491, 35.4162] },
  MLE: { centre: [73.5107, 4.178], airport: [73.5301, 4.1941] },
}

type Row = [en: string, ar: string, stars: 3 | 4 | 5 | 0, lng: number, lat: number, area?: string, metro?: string, km?: number]
/** 'English|العربية' */
const two = (s: string): Named => {
  const [en, ar] = s.split('|')
  return { en: en!, ar: ar ?? en! }
}

const rows: Record<string, Row[]> = {
  IST: [
    ['Hilton Istanbul Bosphorus', 'هيلتون إسطنبول البوسفور', 5, 28.98957, 41.04452, 'Harbiye|حربية', 'Taksim|تقسيم', 0.79],
    ['Pera Palace Hotel', 'فندق بيرا بالاس', 5, 28.97347, 41.03104, 'Asmalı Mescit|أسمالي مسجد', 'Şişhane|شيشهانة', 0.31],
    ['Titanic City Taksim', 'تيتانيك سيتي تقسيم', 4, 28.98401, 41.04067, 'Talimhane|تعليم خانة', 'Taksim|تقسيم', 0.32],
    ['The Marmara Pera', 'ذا مرمرة بيرا', 4, 28.9741, 41.03111, 'Asmalı Mescit|أسمالي مسجد', 'Şişhane|شيشهانة', 0.34],
    ['Çırağan Palace Kempinski Istanbul', 'قصر شيراغان كمبنسكي إسطنبول', 5, 29.01663, 41.04444, 'Çırağan|شيراغان', 'Yıldız|يلدز', 1.22],
    ['Hotel Gritti Pera', 'فندق غريتي بيرا', 3, 28.97457, 41.03022, 'Asmalı Mescit|أسمالي مسجد', 'Şişhane|شيشهانة', 0.27],
    ['Mukarnas Pera Hotel', 'فندق مقرنص بيرا', 3, 28.97678, 41.03376, 'Tepebaşı|تيبي باشي', 'Şişhane|شيشهانة', 0.7],
    ['Grand Hyatt Istanbul', 'غراند حياة إسطنبول', 5, 28.98847, 41.04101, 'Taşkışla|تاشكيشلا', 'Taksim|تقسيم', 0.41],
  ],
  DXB: [
    ['Hotel Indigo Dubai Downtown', 'فندق إنديغو دبي داون تاون', 5, 55.28677, 25.1927, undefined, 'Burj Khalifa / Dubai Mall|برج خليفة / دبي مول', 1.99],
    ['Fairmont Dubai', 'فيرمونت دبي', 5, 55.28415, 25.2265, 'Trade Centre|المركز التجاري', 'World Trade Centre|المركز التجاري العالمي', 0.21],
    ['Courtyard by Marriott World Trade Centre', 'كورتيارد ماريوت المركز التجاري العالمي', 4, 55.2831, 25.2282, 'Trade Centre|المركز التجاري', 'World Trade Centre|المركز التجاري العالمي', 0.43],
    ['Rove City Walk', 'روف سيتي ووك', 3, 55.26801, 25.20544, 'Al Wasl|الوصل', 'Burj Khalifa / Dubai Mall|برج خليفة / دبي مول', 0.47],
    ['Shangri-La Dubai', 'شانغريلا دبي', 5, 55.27198, 25.20814, 'Trade Centre|المركز التجاري', 'Financial Centre|المركز المالي', 0.47],
    ['Grand Mercure Business Bay', 'غراند ميركيور الخليج التجاري', 4, 55.2748, 25.18262, 'Business Bay|الخليج التجاري', 'Business Bay|الخليج التجاري', 1.74],
    ['Gevora Hotel', 'فندق جيفورا', 4, 55.27715, 25.21237, 'Trade Centre|المركز التجاري', 'Financial Centre|المركز المالي', 0.22],
    ['Residence Inn Sheikh Zayed Road', 'ريزيدنس إن شارع الشيخ زايد', 4, 55.27515, 25.20948, 'Trade Centre|المركز التجاري', 'Financial Centre|المركز المالي', 0.15],
  ],
  CAI: [
    ['Four Seasons Hotel Cairo at Nile Plaza', 'فور سيزونز القاهرة نايل بلازا', 5, 31.22937, 30.03623, undefined, 'Opera|الأوبرا', 0.76],
    ['Ramses Hilton', 'رمسيس هيلتون', 5, 31.23183, 30.05055, undefined, 'Maspero|ماسبيرو', 0.55],
    ['Novotel Cairo El Borg', 'نوفوتيل القاهرة البرج', 4, 31.22661, 30.04455, 'Gezira|الجزيرة', 'Opera|الأوبرا', 0.32],
    ['Golden Tulip Flamenco Hotel', 'غولدن توليب فلامنكو', 4, 31.21599, 30.06588, 'Zamalek|الزمالك', 'Kit Kat|الكيت كات', 0.31],
    ['InterContinental Cairo Semiramis', 'إنتركونتيننتال سميراميس القاهرة', 5, 31.23226, 30.04287, 'Bab al-Luq|باب اللوق', 'Sadat|السادات', 0.32],
    ['Cosmopolitan Hotel', 'فندق كوزموبوليتان', 3, 31.24034, 30.0477, 'Bab al-Luq|باب اللوق', 'Mohamed Naguib|محمد نجيب', 0.46],
    ['Cleopatra Hotel', 'فندق كليوباترا', 3, 31.23535, 30.0463, 'Bab al-Luq|باب اللوق', 'Sadat|السادات', 0.26],
    ['Fairmont Nile City, Cairo', 'فيرمونت نايل سيتي القاهرة', 5, 31.22788, 30.07195, undefined, 'Safaa Hegazy|صفاء حجازي', 1.18],
  ],
  BEY: [
    ['InterContinental Phoenicia Beirut', 'إنتركونتيننتال فينيسيا بيروت', 5, 35.49489, 33.90057, 'Mina al-Husn|ميناء الحصن'],
    ['Gefinor Rotana', 'جفينور روتانا', 5, 35.48794, 33.8981, 'Janbulat|جنبلاط'],
    ['Bayview Hotel Beirut', 'فندق بيفيو بيروت', 4, 35.49106, 33.90158, 'Ain el-Mreisseh|عين المريسة'],
    ['35 Rooms', '35 رومز', 4, 35.48443, 33.89458, 'Hamra|الحمرا'],
    ['Radisson Blu Martinez Beirut', 'راديسون بلو مارتينيز بيروت', 5, 35.49258, 33.90012, 'Qantari|القنطاري'],
    ['Midtown Hotel & Suites', 'فندق ميدتاون وأجنحة', 4, 35.48343, 33.8971, 'Hamra|الحمرا'],
    ['The Parisian Hotel', 'فندق باريزيان', 4, 35.49192, 33.9001, 'Ain el-Mreisseh|عين المريسة'],
    ['O Monot Boutique Hotel', 'فندق أو مونو', 5, 35.50741, 33.89193, 'Saifi|الصيفي'],
  ],
  AMM: [
    ['InterContinental Amman', 'إنتركونتيننتال عمّان', 5, 35.91388, 31.95369, 'Jabal Amman|جبل عمّان'],
    ['Grand Hyatt Amman', 'غراند حياة عمّان', 5, 35.90954, 31.95584, 'Zahran|زهران'],
    ['Toledo Amman Hotel', 'فندق توليدو عمّان', 4, 35.91762, 31.96078, 'Abdali|العبدلي'],
    ['Mena Tyche Hotel Amman', 'فندق مينا تايكي عمّان', 4, 35.89176, 31.96303, 'Shmeisani|الشميساني'],
    ['Four Seasons Hotel Amman', 'فور سيزونز عمّان', 5, 35.88098, 31.9617, 'Umm Uthaina|أم أذينة'],
    ['Hotel Philosophy', 'فندق فيلوسوفي', 3, 35.92887, 31.95202, 'Jabal Al-Weibdeh|جبل اللويبدة'],
    ['The Ritz-Carlton, Amman', 'الريتز كارلتون عمّان', 5, 35.88193, 31.96097, 'Umm Uthaina|أم أذينة'],
    ['DoubleTree by Hilton Amman', 'دبل تري من هيلتون عمّان', 5, 35.88711, 31.94572, 'Abdoun|عبدون'],
  ],
  DOH: [
    ['Rixos Gulf Hotel Doha', 'ريكسوس الخليج الدوحة', 5, 51.56239, 25.28688, 'Al Khulaifat|الخليفات', 'Ras Bu Abboud|راس بو عبود', 1.2],
    ['Marriott Marquis City Center Doha', 'ماريوت ماركيز سيتي سنتر الدوحة', 5, 51.52812, 25.32499, 'Al Dafna|الدفنة', 'DECC|مركز المعارض', 0.18],
    ['Hampton by Hilton Doha Old Town', 'هامبتون من هيلتون الدوحة القديمة', 3, 51.54593, 25.28918, 'As Salatah|السلطة', 'National Museum|المتحف الوطني', 0.61],
    ['Golden Ocean Hotel', 'فندق غولدن أوشن', 3, 51.54451, 25.28597, 'As Salatah|السلطة', 'National Museum|المتحف الوطني', 0.51],
    ['Four Seasons Hotel Doha', 'فور سيزونز الدوحة', 5, 51.53919, 25.3244, 'West Bay|الخليج الغربي', 'DECC|مركز المعارض', 1.09],
    ['Premier Inn Doha Airport', 'بريمير إن مطار الدوحة', 3, 51.55055, 25.28126, 'Umm Ghuwailina|أم غويلينا', 'National Museum|المتحف الوطني', 0.4],
    ['Park Hyatt Doha', 'بارك حياة الدوحة', 5, 51.52779, 25.28423, 'Msheireb|مشيرب', 'Msheireb|مشيرب', 0.27],
    ['JW Marriott Marquis City Center Doha', 'جي دبليو ماريوت ماركيز سيتي سنتر الدوحة', 5, 51.53371, 25.32465, 'West Bay|الخليج الغربي', 'DECC|مركز المعارض', 0.55],
  ],
  TBS: [
    ['The Biltmore Tbilisi', 'ذا بيلتمور تبليسي', 5, 44.79464, 41.70242, undefined, 'Rustaveli|روستافيلي', 0.43],
    ['Sheraton Grand Tbilisi Metechi Palace', 'شيراتون غراند تبليسي ميتيخي بالاس', 5, 44.82331, 41.68885, 'Metekhi|ميتيخي', '300 Aragveli|300 أراغفيلي', 0.26],
    ['Mercure Tbilisi Old Town', 'ميركيور تبليسي البلدة القديمة', 4, 44.81344, 41.6885, 'Metekhi|ميتيخي', 'Avlabari|أفلاباري', 0.46],
    ['Bricks Hotel', 'فندق بريكس', 4, 44.8134, 41.69198, 'Avlabari|أفلاباري', 'Avlabari|أفلاباري', 0.2],
    ['The Telegraph Hotel', 'فندق ذا تلغراف', 5, 44.79376, 41.70295, undefined, 'Rustaveli|روستافيلي', 0.35],
    ['New Tiflis Hotel', 'فندق نيو تفليس', 4, 44.79864, 41.70815, 'Chughureti|تشوغوريتي', 'Marjanishvili|مارجانيشفيلي', 0.21],
    ['History of Tbilisi', 'فندق هيستوري أوف تبليسي', 3, 44.80391, 41.70769, 'Chughureti|تشوغوريتي', 'Marjanishvili|مارجانيشفيلي', 0.58],
    ['Holiday Inn Tbilisi', 'هوليداي إن تبليسي', 4, 44.7777, 41.71912, undefined, 'Technical University|الجامعة التقنية', 0.16],
  ],
  GYD: [
    ['Fairmont Baku, Flame Towers', 'فيرمونت باكو أبراج اللهب', 5, 49.82677, 40.35944, undefined, 'Icherisheher|إيتشري شهر', 0.83],
    ['Four Seasons Hotel Baku', 'فور سيزونز باكو', 5, 49.835, 40.3635, undefined, 'Icherisheher|إيتشري شهر', 0.39],
    ['Holiday Inn Baku', 'هوليداي إن باكو', 4, 49.85844, 40.37574, undefined, 'Jafar Jabbarly|جعفر جبارلي', 0.91],
    ['Courtyard by Marriott Baku', 'كورتيارد ماريوت باكو', 4, 49.83537, 40.3768, undefined, 'Nizami|نظامي', 0.53],
    ['Hilton Baku', 'هيلتون باكو', 5, 49.84959, 40.37211, undefined, 'Sahil|ساحل', 0.43],
    ['Ibis Baku City', 'إيبيس باكو سيتي', 3, 49.87494, 40.38273, undefined, 'Shah Ismail Khatai|شاه إسماعيل خطائي', 0.24],
    ['Sultan Inn Boutique Hotel', 'فندق سلطان إن', 3, 49.83632, 40.36632, undefined, 'Icherisheher|إيتشري شهر', 0.4],
    ['JW Marriott Absheron Baku', 'جي دبليو ماريوت أبشرون باكو', 5, 49.85651, 40.37445, undefined, 'Jafar Jabbarly|جعفر جبارلي', 0.86],
  ],
  KUL: [
    ['The Ritz-Carlton, Kuala Lumpur', 'الريتز كارلتون كوالالمبور', 5, 101.71534, 3.14697, 'Bukit Bintang|بوكيت بينتانغ', 'Bukit Bintang|بوكيت بينتانغ', 0.49],
    ['Grand Hyatt Kuala Lumpur', 'غراند حياة كوالالمبور', 5, 101.71214, 3.15361, 'Bukit Bintang|بوكيت بينتانغ', 'Conlay|كونلاي', 0.74],
    ['Concorde Hotel Kuala Lumpur', 'فندق كونكورد كوالالمبور', 4, 101.70596, 3.15571, undefined, 'Bukit Bintang|بوكيت بينتانغ', 1.17],
    ['Ibis Kuala Lumpur City Centre', 'إيبيس كوالالمبور سيتي سنتر', 4, 101.71456, 3.16334, undefined, 'Ampang Park|أمبانغ بارك', 0.42],
    ['Banyan Tree Kuala Lumpur', 'بانيان تري كوالالمبور', 5, 101.71384, 3.15023, 'Bukit Bintang|بوكيت بينتانغ', 'Conlay|كونلاي', 0.5],
    ['Holiday Inn Express Kuala Lumpur City Centre', 'هوليداي إن إكسبرس كوالالمبور سيتي سنتر', 3, 101.70866, 3.15079, 'Bukit Bintang|بوكيت بينتانغ', 'Bukit Bintang|بوكيت بينتانغ', 0.55],
    ['InnB Park Hotel', 'فندق إن بي بارك', 3, 101.71387, 3.14496, 'Bukit Bintang|بوكيت بينتانغ', 'Bukit Bintang|بوكيت بينتانغ', 0.36],
    ['Park Hyatt Kuala Lumpur', 'بارك حياة كوالالمبور', 5, 101.70083, 3.14191, undefined, 'Merdeka|مرديكا', 0.19],
  ],
  LHR: [
    ['The Londoner', 'ذا لندنر', 5, -0.13045, 51.50966, 'Soho|سوهو', 'Leicester Square|ليستر سكوير', 0.25],
    ['The Waldorf Hilton, London', 'والدورف هيلتون لندن', 5, -0.11906, 51.51279, 'Covent Garden|كوفنت غاردن', 'Covent Garden|كوفنت غاردن', 0.36],
    ['The Trafalgar St. James London', 'ترافالغار سانت جيمس لندن', 5, -0.1295, 51.50736, "St. James's|سانت جيمس", 'Charing Cross|تشارينغ كروس', 0.23],
    ['The Landmark London', 'ذا لاندمارك لندن', 5, -0.16283, 51.5218, 'Marylebone|مارليبون', 'Marylebone|مارليبون', 0.07],
    ['The Marylebone', 'ذا مارليبون', 5, -0.15019, 51.51802, 'Marylebone|مارليبون', 'Bond Street|بوند ستريت', 0.45],
    ['NYX Hotel London Holborn', 'فندق نيكس لندن هولبورن', 5, -0.12109, 51.51936, 'Holborn|هولبورن', 'Holborn|هولبورن', 0.26],
    ['Hyatt Regency London Blackfriars', 'حياة ريجنسي لندن بلاكفرايرز', 5, -0.10463, 51.51228, 'Blackfriars|بلاكفرايرز', 'Blackfriars|بلاكفرايرز', 0.1],
    ['The Biltmore Mayfair', 'ذا بيلتمور مايفير', 5, -0.15117, 51.51057, 'Mayfair|مايفير', 'Bond Street|بوند ستريت', 0.4],
  ],
  BKK: [
    ['Millennium Hilton Bangkok', 'ميلينيوم هيلتون بانكوك', 5, 100.51097, 13.72868, 'Khlong San|خلونغ سان', 'Saphan Taksin|سافان تاكسين', 1.16],
    ['Novotel Bangkok Sukhumvit 20', 'نوفوتيل بانكوك سوخومفيت 20', 4, 100.56428, 13.73152, 'Sukhumvit|سوخومفيت', 'Phrom Phong|فروم فونغ', 0.6],
    ['Baiyoke Sky Hotel', 'فندق بايوك سكاي', 4, 100.5404, 13.75455, 'Phaya Thai|فايا تاي', 'Phaya Thai|فايا تاي', 0.76],
    ['The Peninsula Bangkok', 'ذا بينينسولا بانكوك', 5, 100.51036, 13.72322, 'Khlong San|خلونغ سان', 'Saphan Taksin|سافان تاكسين', 0.65],
    ['Park Hyatt Bangkok', 'بارك حياة بانكوك', 5, 100.54714, 13.7439, undefined, 'Phloen Chit|بلون تشيت', 0.22],
    ['The Okura Prestige Bangkok', 'ذا أوكورا بريستيج بانكوك', 5, 100.54765, 13.74261, undefined, 'Phloen Chit|بلون تشيت', 0.15],
    ['Rosewood Bangkok', 'روزوود بانكوك', 5, 100.54899, 13.74353, undefined, 'Phloen Chit|بلون تشيت', 0.05],
    ['Eastin Grand Hotel Phayathai', 'إيستن غراند فايا تاي', 5, 100.53238, 13.75679, 'Phaya Thai|فايا تاي', 'Phaya Thai|فايا تاي', 0.16],
  ],
  BAH: [
    ['Hilton Bahrain', 'هيلتون البحرين', 5, 50.60929, 26.22351, 'Al Fateh|الفاتح'],
    ['Downtown Rotana', 'داون تاون روتانا', 5, 50.57683, 26.23527],
    ['Sheraton Bahrain Hotel', 'شيراتون البحرين', 5, 50.58348, 26.23921, 'Ras Rumman|رأس رمان'],
    ['Golden Tulip Bahrain', 'غولدن توليب البحرين', 5, 50.58479, 26.24017, 'Ras Rumman|رأس رمان'],
    ['The Domain Bahrain', 'ذا دومين البحرين', 5, 50.59052, 26.24011, 'Diplomatic Area|المنطقة الدبلوماسية'],
    ['The Westin City Centre Bahrain', 'ويستن سيتي سنتر البحرين', 5, 50.55263, 26.23252, 'Seef|السيف'],
    ['The Ritz-Carlton, Bahrain', 'الريتز كارلتون البحرين', 5, 50.53839, 26.24416, 'Seef|السيف'],
    ['Hilton Bahrain City Centre', 'هيلتون البحرين سيتي سنتر', 5, 50.55558, 26.23554, 'Seef|السيف'],
  ],
  AQJ: [
    ['Mövenpick Resort Petra', 'منتجع موفنبيك البتراء', 0, 35.46941, 30.32544, 'Wadi Musa|وادي موسى'],
    ['Petra Marriott Hotel', 'فندق ماريوت البتراء', 0, 35.46358, 30.30459, 'Wadi Musa|وادي موسى'],
    ['Petra Guest House', 'بترا جيست هاوس', 0, 35.46717, 30.3234, 'Wadi Musa|وادي موسى'],
    ['Petra Moon Hotel', 'فندق بترا مون', 0, 35.4691, 30.32624, 'Wadi Musa|وادي موسى'],
    ['Petra Palace Hotel', 'فندق قصر البتراء', 0, 35.47197, 30.32534, 'Wadi Musa|وادي موسى'],
    ['La Maison', 'لا ميزون', 0, 35.47021, 30.32602, 'Wadi Musa|وادي موسى'],
    ['Petra Boutique Hotel', 'فندق بترا بوتيك', 0, 35.4713, 30.32527, 'Wadi Musa|وادي موسى'],
    ['Edom Hotel', 'فندق إيدوم', 0, 35.47084, 30.32591, 'Wadi Musa|وادي موسى'],
  ],
  DPS: [
    ['Sheraton Bali Kuta Resort', 'منتجع شيراتون بالي كوتا', 0, 115.16952, -8.71774, 'Kuta|كوتا'],
    ['Padma Resort Legian', 'منتجع بادما ليجيان', 0, 115.16649, -8.70494, 'Legian|ليجيان'],
    ['Mercure Bali Legian', 'ميركيور بالي ليجيان', 0, 115.17289, -8.70797, 'Legian|ليجيان'],
    ['Ibis Bali Kuta', 'إيبيس بالي كوتا', 0, 115.17761, -8.73368, 'Kuta|كوتا'],
    ['Four Points by Sheraton Bali, Kuta', 'فور بوينتس شيراتون بالي كوتا', 0, 115.17188, -8.71391, 'Legian|ليجيان'],
    ['Holiday Inn Resort Baruna Bali', 'منتجع هوليداي إن بارونا بالي', 0, 115.16347, -8.73675, 'Tuban|توبان'],
    ['Ibis Styles Bali Legian', 'إيبيس ستايلز بالي ليجيان', 0, 115.16862, -8.70362, 'Legian|ليجيان'],
    ['Fairfield by Marriott Bali Legian', 'فيرفيلد ماريوت بالي ليجيان', 0, 115.17135, -8.6995, 'Legian|ليجيان'],
  ],
  IKA: [
    ['Espinas International Hotel', 'فندق إسبيناس الدولي', 0, 51.40145, 35.70934, 'Keshavarz|كشاورز', 'Vali-e Asr Square|ساحة ولي عصر', 0.56],
    ['Laleh Hotel', 'فندق لاله', 0, 51.39373, 35.71523, 'Fatemi|فاطمي', 'Kargar|كارغر', 0.38],
    ['Tehran Homa Hotel', 'فندق هما طهران', 0, 51.40525, 35.76193, 'Vanak|ونك', 'Shahid Haghani|الشهيد حقاني', 1.97],
    ['Parsian Enghelab Hotel', 'فندق بارسيان انقلاب', 0, 51.40864, 35.7069, 'Vali-e Asr|ولي عصر', 'Vali-e Asr Square|ساحة ولي عصر', 0.54],
    ['Simorgh Hotel', 'فندق سيمرغ', 0, 51.41193, 35.73144, 'Yusef Abad|يوسف آباد', 'Mirza-ye Shirazi|ميرزا الشيرازي', 0.61],
    ['Howeyzeh Hotel', 'فندق هويزة', 0, 51.41574, 35.70705, 'Vali-e Asr|ولي عصر', 'Ferdowsi|فردوسي', 0.69],
    ['Atana Hotel', 'فندق أتانا', 0, 51.40231, 35.70649, undefined, 'Teatr-e Shahr|مسرح المدينة', 0.64],
    ['Tehran Grand Hotel 2', 'فندق طهران غراند 2', 0, 51.41627, 35.71128, 'Vali-e Asr|ولي عصر', 'Maryam-e Moghaddas|مريم المقدسة', 0.47],
  ],
  MLE: [
    ['Hulhulé Island Hotel', 'فندق جزيرة هولهولي', 0, 73.52612, 4.19444, 'Hulhulé|هولهولي'],
    ['JEN Maldives Malé', 'جين المالديف ماليه', 0, 73.51359, 4.17802],
    ['Maagiri Hotel', 'فندق ماجيري', 0, 73.51709, 4.17743],
    ['Barceló Nasandhura Malé', 'بارسيلو ناساندورا ماليه', 0, 73.51648, 4.17772],
    ['Somerset Inn', 'سومرست إن', 0, 73.50541, 4.17708],
    ['Mookai Hotel', 'فندق موكاي', 0, 73.51701, 4.17712],
    ['Samann Grand', 'سامان غراند', 0, 73.51759, 4.17581],
    ['Champa Central Hotel', 'فندق تشامبا سنترال', 0, 73.51032, 4.17421],
  ],
}

export const hotelFacts: HotelFacts[] = Object.entries(rows).flatMap(([city, list]) =>
  list.map(([en, ar, stars, lng, lat, area, metro, km]) => ({
    city,
    name: { en, ar },
    stars: stars || undefined,
    at: [lng, lat] as LngLat,
    area: area ? two(area) : undefined,
    metro: metro ? { ...two(metro), km: km! } : undefined,
  })),
)
