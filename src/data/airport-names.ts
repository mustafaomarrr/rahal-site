/**
 * Names for the airports' live flights (/flights/baghdad-airport and the rest). The sources send codes and rough English names
 * ("I A W", "Arbil"); the page shows these instead. A code that isn't here shows the source's own name, so nothing is lost.
 *  - Cities the search boxes already know come from src/data/places.ts; only the others are listed here.
 *  - `country` = its flag in public/flags.
 *  - `logo` = an airline id from site.json partners.airlines. Without one the row shows the airline's code.
 * Kurdish: DRAFT (Sorani), needs review by a native speaker.
 */
type Names = { ar: string; en: string; ku: string }

export const AIRPORT_CITIES: Record<string, Names & { country: string }> = {
  MED: { country: 'SA', ar: 'المدينة المنورة', en: 'Medina', ku: 'مەدینە' },
  JED: { country: 'SA', ar: 'جدة', en: 'Jeddah', ku: 'جەددە' },
  RUH: { country: 'SA', ar: 'الرياض', en: 'Riyadh', ku: 'ڕیاز' },
  DMM: { country: 'SA', ar: 'الدمام', en: 'Dammam', ku: 'دەمام' },
  SHJ: { country: 'AE', ar: 'الشارقة', en: 'Sharjah', ku: 'شارقە' },
  AUH: { country: 'AE', ar: 'أبوظبي', en: 'Abu Dhabi', ku: 'ئەبوزەبی' },
  MCT: { country: 'OM', ar: 'مسقط', en: 'Muscat', ku: 'مەسقەت' },
  KWI: { country: 'KW', ar: 'الكويت', en: 'Kuwait', ku: 'کوەیت' },
  DAM: { country: 'SY', ar: 'دمشق', en: 'Damascus', ku: 'دیمەشق' },
  SSH: { country: 'EG', ar: 'شرم الشيخ', en: 'Sharm el-Sheikh', ku: 'شەرم ئەلشێخ' },
  SAW: { country: 'TR', ar: 'إسطنبول', en: 'Istanbul', ku: 'ئەستەنبوڵ' },
  ESB: { country: 'TR', ar: 'أنقرة', en: 'Ankara', ku: 'ئەنقەرە' },
  AYT: { country: 'TR', ar: 'أنطاليا', en: 'Antalya', ku: 'ئەنتالیا' },
  SZF: { country: 'TR', ar: 'سامسون', en: 'Samsun', ku: 'سامسون' },
  TZX: { country: 'TR', ar: 'طرابزون', en: 'Trabzon', ku: 'ترابزۆن' },
  THR: { country: 'IR', ar: 'طهران', en: 'Tehran', ku: 'تاران' },
  MHD: { country: 'IR', ar: 'مشهد', en: 'Mashhad', ku: 'مەشهەد' },
  BER: { country: 'DE', ar: 'برلين', en: 'Berlin', ku: 'بەرلین' },
  FRA: { country: 'DE', ar: 'فرانكفورت', en: 'Frankfurt', ku: 'فرانکفۆرت' },
  DUS: { country: 'DE', ar: 'دوسلدورف', en: 'Düsseldorf', ku: 'دوسڵدۆرف' },
  CPH: { country: 'DK', ar: 'كوبنهاغن', en: 'Copenhagen', ku: 'کۆپنهاگن' },
  ARN: { country: 'SE', ar: 'ستوكهولم', en: 'Stockholm', ku: 'ستۆکهۆڵم' },
  VKO: { country: 'RU', ar: 'موسكو', en: 'Moscow', ku: 'مۆسکۆ' },
  DEL: { country: 'IN', ar: 'نيودلهي', en: 'New Delhi', ku: 'نیودەلهی' },
  BOM: { country: 'IN', ar: 'مومباي', en: 'Mumbai', ku: 'مومبای' },
  LHE: { country: 'PK', ar: 'لاهور', en: 'Lahore', ku: 'لاهۆر' },
  KHI: { country: 'PK', ar: 'كراتشي', en: 'Karachi', ku: 'کەراچی' },
  ISB: { country: 'PK', ar: 'إسلام آباد', en: 'Islamabad', ku: 'ئیسلام ئاباد' },
  CAN: { country: 'CN', ar: 'غوانزو', en: 'Guangzhou', ku: 'گوانگژو' },
  MUC: { country: 'DE', ar: 'ميونخ', en: 'Munich', ku: 'میونشن' },
  HAM: { country: 'DE', ar: 'هامبورغ', en: 'Hamburg', ku: 'هامبۆرگ' },
  HAJ: { country: 'DE', ar: 'هانوفر', en: 'Hannover', ku: 'هانۆڤەر' },
  CGN: { country: 'DE', ar: 'كولن', en: 'Cologne', ku: 'کۆڵن' },
  VIE: { country: 'AT', ar: 'فيينا', en: 'Vienna', ku: 'ڤیەننا' },
  ADB: { country: 'TR', ar: 'إزمير', en: 'Izmir', ku: 'ئیزمیر' },
  ADA: { country: 'TR', ar: 'أضنة', en: 'Adana', ku: 'ئەدەنە' },
  IFN: { country: 'IR', ar: 'أصفهان', en: 'Isfahan', ku: 'ئەسفەهان' },
  SYZ: { country: 'IR', ar: 'شيراز', en: 'Shiraz', ku: 'شیراز' },
}

/** The airports with a page of their own, in the order of the switch. Slugs come from src/data/route-pages.ts. */
export const LIVE_AIRPORTS = ['BGW', 'EBL', 'NJF', 'BSR', 'ISU'] as const

/** Sources that send no airport code: other spellings of a city's English name (its own name above is found too). */
export const CITY_BY_NAME: Record<string, string> = { Istanbul: 'IST', Arbil: 'EBL', Basrah: 'BSR', Basra: 'BSR', 'Al-Najaf': 'NJF', Sulaimaniyah: 'ISU', Tehran: 'IKA', 'Hamburg-Fuhlsbuettel': 'HAM', Dusseldorf: 'DUS', Duesseldorf: 'DUS', Madinah: 'MED', Mashad: 'MHD', Mashhad: 'MHD', Copenhagen: 'CPH' }

export const AIRPORT_AIRLINES: Record<string, Names & { logo?: string }> = {
  IA: { ar: 'الخطوط الجوية العراقية', en: 'Iraqi Airways', ku: 'هێڵی ئاسمانی عێراقی', logo: 'iraqi-airways' },
  IF: { ar: 'فلاي بغداد', en: 'Fly Baghdad', ku: 'فلای بەغداد', logo: 'fly-baghdad' },
  UD: { ar: 'أور للطيران', en: 'UR Airlines', ku: 'هێڵی ئاسمانی ئوور' },
  BB: { ar: 'فلاي أربيل', en: 'Fly Erbil', ku: 'فلای هەولێر', logo: 'fly-erbil' },
  IG: { ar: 'غلوبال للطيران', en: 'Global Aviation', ku: 'گلۆباڵ ئەڤیەیشن' },
  FZ: { ar: 'فلاي دبي', en: 'flydubai', ku: 'فلای دوبەی', logo: 'flydubai' },
  EK: { ar: 'طيران الإمارات', en: 'Emirates', ku: 'هێڵی ئاسمانی ئیمارات', logo: 'emirates' },
  EY: { ar: 'الاتحاد للطيران', en: 'Etihad Airways', ku: 'هێڵی ئاسمانی ئیتیحاد', logo: 'etihad' },
  G9: { ar: 'العربية للطيران', en: 'Air Arabia', ku: 'ئێر ئەرەبیا', logo: 'air-arabia' },
  QR: { ar: 'الخطوط القطرية', en: 'Qatar Airways', ku: 'هێڵی ئاسمانی قەتەر', logo: 'qatar-airways' },
  RJ: { ar: 'الملكية الأردنية', en: 'Royal Jordanian', ku: 'هێڵی شاهانەی ئوردن', logo: 'royal-jordanian' },
  ME: { ar: 'طيران الشرق الأوسط', en: 'Middle East Airlines', ku: 'هێڵی ئاسمانی ڕۆژهەڵاتی ناوەڕاست', logo: 'middle-east-airlines' },
  MS: { ar: 'مصر للطيران', en: 'Egyptair', ku: 'هێڵی ئاسمانی میسر', logo: 'egyptair' },
  NP: { ar: 'النيل للطيران', en: 'Nile Air', ku: 'نایل ئێر' },
  SM: { ar: 'إير كايرو', en: 'Air Cairo', ku: 'ئێر کایرۆ', logo: 'air-cairo' },
  OV: { ar: 'طيران السلام', en: 'SalamAir', ku: 'سەلام ئێر', logo: 'salam-air' },
  WY: { ar: 'الطيران العُماني', en: 'Oman Air', ku: 'هێڵی ئاسمانی عومان', logo: 'oman-air' },
  TK: { ar: 'الخطوط التركية', en: 'Turkish Airlines', ku: 'هێڵی ئاسمانی تورکیا', logo: 'turkish-airlines' },
  PC: { ar: 'بيغاسوس', en: 'Pegasus', ku: 'پێگاسۆس', logo: 'pegasus' },
  VF: { ar: 'أيه جيت', en: 'AJet', ku: 'ئەیجێت' },
  OS: { ar: 'الخطوط النمساوية', en: 'Austrian Airlines', ku: 'هێڵی ئاسمانی نەمسا', logo: 'austrian-airlines' },
  EW: { ar: 'يورو وينغز', en: 'Eurowings', ku: 'یورۆوینگز' },
  LH: { ar: 'لوفتهانزا', en: 'Lufthansa', ku: 'لوفتهانزا', logo: 'lufthansa' },
  XY: { ar: 'طيران ناس', en: 'flynas', ku: 'فلای ناس', logo: 'flynas' },
  F3: { ar: 'طيران أديل', en: 'flyadeal', ku: 'فلای ئەدیل', logo: 'flyadeal' },
  SV: { ar: 'الخطوط السعودية', en: 'Saudia', ku: 'هێڵی ئاسمانی سعوودیە', logo: 'saudia' },
  GF: { ar: 'طيران الخليج', en: 'Gulf Air', ku: 'گەڵف ئێر', logo: 'gulf-air' },
  KU: { ar: 'الخطوط الكويتية', en: 'Kuwait Airways', ku: 'هێڵی ئاسمانی کوەیت', logo: 'kuwait-airways' },
  J9: { ar: 'طيران الجزيرة', en: 'Jazeera Airways', ku: 'هێڵی ئاسمانی جەزیرە', logo: 'jazeera-airways' },
  J2: { ar: 'الخطوط الأذربيجانية', en: 'Azerbaijan Airlines', ku: 'هێڵی ئاسمانی ئازەربایجان', logo: 'azerbaijan-airlines' },
  IR: { ar: 'إيران إير', en: 'Iran Air', ku: 'ئێران ئێر', logo: 'iran-air' },
  W5: { ar: 'ماهان إير', en: 'Mahan Air', ku: 'ماهان ئێر', logo: 'mahan-air' },
}
