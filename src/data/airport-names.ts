/**
 * Names for Baghdad airport's live flights (/flights/baghdad-airport). The feed sends codes and rough English names
 * ("I A W", "Arbil"); the page shows these instead. A code that isn't here shows the feed's own name, so nothing is lost.
 *  - Cities the search boxes already know come from src/data/places.ts; only the others are listed here.
 *  - `logo` = an airline id from site.json partners.airlines. Without one the row shows the airline's code.
 * Kurdish: DRAFT (Sorani), needs review by a native speaker.
 */
type Names = { ar: string; en: string; ku: string }

export const AIRPORT_CITIES: Record<string, Names> = {
  MED: { ar: 'المدينة المنورة', en: 'Medina', ku: 'مەدینە' },
  JED: { ar: 'جدة', en: 'Jeddah', ku: 'جەددە' },
  RUH: { ar: 'الرياض', en: 'Riyadh', ku: 'ڕیاز' },
  DMM: { ar: 'الدمام', en: 'Dammam', ku: 'دەمام' },
  SHJ: { ar: 'الشارقة', en: 'Sharjah', ku: 'شارقە' },
  AUH: { ar: 'أبوظبي', en: 'Abu Dhabi', ku: 'ئەبوزەبی' },
  MCT: { ar: 'مسقط', en: 'Muscat', ku: 'مەسقەت' },
  KWI: { ar: 'الكويت', en: 'Kuwait', ku: 'کوەیت' },
  DAM: { ar: 'دمشق', en: 'Damascus', ku: 'دیمەشق' },
  SSH: { ar: 'شرم الشيخ', en: 'Sharm el-Sheikh', ku: 'شەرم ئەلشێخ' },
  SAW: { ar: 'إسطنبول', en: 'Istanbul', ku: 'ئەستەنبوڵ' },
  ESB: { ar: 'أنقرة', en: 'Ankara', ku: 'ئەنقەرە' },
  AYT: { ar: 'أنطاليا', en: 'Antalya', ku: 'ئەنتالیا' },
  SZF: { ar: 'سامسون', en: 'Samsun', ku: 'سامسون' },
  TZX: { ar: 'طرابزون', en: 'Trabzon', ku: 'ترابزۆن' },
  THR: { ar: 'طهران', en: 'Tehran', ku: 'تاران' },
  MHD: { ar: 'مشهد', en: 'Mashhad', ku: 'مەشهەد' },
  BER: { ar: 'برلين', en: 'Berlin', ku: 'بەرلین' },
  FRA: { ar: 'فرانكفورت', en: 'Frankfurt', ku: 'فرانکفۆرت' },
  DUS: { ar: 'دوسلدورف', en: 'Düsseldorf', ku: 'دوسڵدۆرف' },
  CPH: { ar: 'كوبنهاغن', en: 'Copenhagen', ku: 'کۆپنهاگن' },
  ARN: { ar: 'ستوكهولم', en: 'Stockholm', ku: 'ستۆکهۆڵم' },
  VKO: { ar: 'موسكو', en: 'Moscow', ku: 'مۆسکۆ' },
  DEL: { ar: 'نيودلهي', en: 'New Delhi', ku: 'نیودەلهی' },
  BOM: { ar: 'مومباي', en: 'Mumbai', ku: 'مومبای' },
  LHE: { ar: 'لاهور', en: 'Lahore', ku: 'لاهۆر' },
  KHI: { ar: 'كراتشي', en: 'Karachi', ku: 'کەراچی' },
  ISB: { ar: 'إسلام آباد', en: 'Islamabad', ku: 'ئیسلام ئاباد' },
  CAN: { ar: 'غوانزو', en: 'Guangzhou', ku: 'گوانگژو' },
}

/** Some rows come without an airport code; the feed's English city name finds it. */
export const CITY_BY_NAME: Record<string, string> = { Istanbul: 'IST', Dubai: 'DXB', Beirut: 'BEY', Amman: 'AMM', Cairo: 'CAI', Doha: 'DOH', Arbil: 'EBL', Erbil: 'EBL', Basrah: 'BSR', Najaf: 'NJF', Sulaymaniyah: 'ISU', Medina: 'MED', Tehran: 'IKA', Berlin: 'BER' }

export const AIRPORT_AIRLINES: Record<string, Names & { logo?: string }> = {
  IA: { ar: 'الخطوط الجوية العراقية', en: 'Iraqi Airways', ku: 'هێڵی ئاسمانی عێراقی', logo: 'iraqi-airways' },
  IF: { ar: 'فلاي بغداد', en: 'Fly Baghdad', ku: 'فلای بەغداد', logo: 'fly-baghdad' },
  UD: { ar: 'أور للطيران', en: 'UR Airlines', ku: 'هێڵی ئاسمانی ئوور' },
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
