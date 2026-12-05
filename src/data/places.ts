/**
 * Places for the Trip Planner (V2 §5.1) and the departures board: one gateway city per travel-guide
 * country, plus cities on the live Baghdad departures board and common Iraqi destinations.
 * City names and IATA codes are public reference data (not Rahal facts). Kurdish city names are
 * drafts for review (Q20). Country names come from Intl.DisplayNames (ar / en / ckb).
 */
export type Place = {
  id: string
  iata: string
  name: { ar: string; en: string; ku: string }
  cc: string
  /** travel-guide slug when Rahal has a guide for the country */
  guide?: string
  popular?: boolean
}

export const IRAQI_AIRPORTS = [
  { id: 'BGW', iata: 'BGW', name: { ar: 'بغداد', en: 'Baghdad', ku: 'بەغدا' } },
  { id: 'EBL', iata: 'EBL', name: { ar: 'أربيل', en: 'Erbil', ku: 'هەولێر' } },
  { id: 'BSR', iata: 'BSR', name: { ar: 'البصرة', en: 'Basra', ku: 'بەسرە' } },
  { id: 'NJF', iata: 'NJF', name: { ar: 'النجف', en: 'Najaf', ku: 'نەجەف' } },
  /** Appears in the guides; flights from ISU are subject to availability in the app (Q13). */
  { id: 'ISU', iata: 'ISU', name: { ar: 'السليمانية', en: 'Sulaymaniyah', ku: 'سلێمانی' }, note: true },
] as const

export const PLACES: Place[] = [
  { id: 'istanbul', iata: 'IST', name: { ar: 'إسطنبول', en: 'Istanbul', ku: 'ئەستەنبوڵ' }, cc: 'TR', guide: 'turkiye', popular: true },
  { id: 'dubai', iata: 'DXB', name: { ar: 'دبي', en: 'Dubai', ku: 'دوبەی' }, cc: 'AE', guide: 'united-arab-emirates', popular: true },
  { id: 'amman', iata: 'AMM', name: { ar: 'عمّان', en: 'Amman', ku: 'عەممان' }, cc: 'JO', guide: 'jordan', popular: true },
  { id: 'beirut', iata: 'BEY', name: { ar: 'بيروت', en: 'Beirut', ku: 'بەیروت' }, cc: 'LB', guide: 'lebanon', popular: true },
  { id: 'cairo', iata: 'CAI', name: { ar: 'القاهرة', en: 'Cairo', ku: 'قاهیرە' }, cc: 'EG', guide: 'egypt', popular: true },
  { id: 'doha', iata: 'DOH', name: { ar: 'الدوحة', en: 'Doha', ku: 'دۆحە' }, cc: 'QA', guide: 'qatar', popular: true },
  { id: 'tehran', iata: 'IKA', name: { ar: 'طهران', en: 'Tehran', ku: 'تاران' }, cc: 'IR', guide: 'iran' },
  { id: 'baku', iata: 'GYD', name: { ar: 'باكو', en: 'Baku', ku: 'باکۆ' }, cc: 'AZ', guide: 'azerbaijan', popular: true },
  { id: 'tbilisi', iata: 'TBS', name: { ar: 'تبليسي', en: 'Tbilisi', ku: 'تبلیسی' }, cc: 'GE', guide: 'georgia' },
  { id: 'kuala-lumpur', iata: 'KUL', name: { ar: 'كوالالمبور', en: 'Kuala Lumpur', ku: 'کوالالامپور' }, cc: 'MY', guide: 'malaysia', popular: true },
  { id: 'bangkok', iata: 'BKK', name: { ar: 'بانكوك', en: 'Bangkok', ku: 'بانکۆک' }, cc: 'TH', guide: 'thailand' },
  { id: 'bali', iata: 'DPS', name: { ar: 'بالي', en: 'Bali', ku: 'بالی' }, cc: 'ID', guide: 'indonesia' },
  { id: 'male', iata: 'MLE', name: { ar: 'ماليه', en: 'Malé', ku: 'مالێ' }, cc: 'MV', guide: 'maldives' },
  { id: 'jeddah', iata: 'JED', name: { ar: 'جدة', en: 'Jeddah', ku: 'جەددە' }, cc: 'SA', guide: 'saudi-arabia' },
  { id: 'medina', iata: 'MED', name: { ar: 'المدينة المنورة', en: 'Medina', ku: 'مەدینە' }, cc: 'SA', guide: 'saudi-arabia' },
  { id: 'riyadh', iata: 'RUH', name: { ar: 'الرياض', en: 'Riyadh', ku: 'ڕیاز' }, cc: 'SA', guide: 'saudi-arabia' },
  { id: 'damascus', iata: 'DAM', name: { ar: 'دمشق', en: 'Damascus', ku: 'دیمەشق' }, cc: 'SY', guide: 'syria' },
  { id: 'manama', iata: 'BAH', name: { ar: 'المنامة', en: 'Manama', ku: 'مەنامە' }, cc: 'BH', guide: 'bahrain' },
  { id: 'muscat', iata: 'MCT', name: { ar: 'مسقط', en: 'Muscat', ku: 'مەسقەت' }, cc: 'OM' },
  { id: 'sharjah', iata: 'SHJ', name: { ar: 'الشارقة', en: 'Sharjah', ku: 'شارجە' }, cc: 'AE', guide: 'united-arab-emirates' },
  { id: 'antalya', iata: 'AYT', name: { ar: 'أنطاليا', en: 'Antalya', ku: 'ئەنتالیا' }, cc: 'TR', guide: 'turkiye' },
  { id: 'trabzon', iata: 'TZX', name: { ar: 'طرابزون', en: 'Trabzon', ku: 'ترابزۆن' }, cc: 'TR', guide: 'turkiye' },
  { id: 'london', iata: 'LHR', name: { ar: 'لندن', en: 'London', ku: 'لەندەن' }, cc: 'GB', guide: 'united-kingdom' },
  { id: 'paris', iata: 'CDG', name: { ar: 'باريس', en: 'Paris', ku: 'پاریس' }, cc: 'FR', guide: 'france' },
  { id: 'berlin', iata: 'BER', name: { ar: 'برلين', en: 'Berlin', ku: 'بەرلین' }, cc: 'DE', guide: 'germany' },
  { id: 'amsterdam', iata: 'AMS', name: { ar: 'أمستردام', en: 'Amsterdam', ku: 'ئەمستەردام' }, cc: 'NL', guide: 'netherlands' },
  { id: 'stockholm', iata: 'ARN', name: { ar: 'ستوكهولم', en: 'Stockholm', ku: 'ستۆکهۆڵم' }, cc: 'SE', guide: 'sweden' },
  { id: 'athens', iata: 'ATH', name: { ar: 'أثينا', en: 'Athens', ku: 'ئەسینا' }, cc: 'GR', guide: 'greece' },
  { id: 'rome', iata: 'FCO', name: { ar: 'روما', en: 'Rome', ku: 'ڕۆما' }, cc: 'IT', guide: 'italy' },
  { id: 'madrid', iata: 'MAD', name: { ar: 'مدريد', en: 'Madrid', ku: 'مادرید' }, cc: 'ES', guide: 'spain' },
  { id: 'lisbon', iata: 'LIS', name: { ar: 'لشبونة', en: 'Lisbon', ku: 'لیسبۆن' }, cc: 'PT', guide: 'portugal' },
  { id: 'moscow', iata: 'SVO', name: { ar: 'موسكو', en: 'Moscow', ku: 'مۆسکۆ' }, cc: 'RU', guide: 'russia' },
  { id: 'casablanca', iata: 'CMN', name: { ar: 'الدار البيضاء', en: 'Casablanca', ku: 'کازابلانکا' }, cc: 'MA', guide: 'morocco' },
  { id: 'delhi', iata: 'DEL', name: { ar: 'دلهي', en: 'Delhi', ku: 'دەلهی' }, cc: 'IN', guide: 'india' },
  { id: 'tokyo', iata: 'HND', name: { ar: 'طوكيو', en: 'Tokyo', ku: 'تۆکیۆ' }, cc: 'JP', guide: 'japan' },
  { id: 'new-york', iata: 'JFK', name: { ar: 'نيويورك', en: 'New York', ku: 'نیویۆرک' }, cc: 'US', guide: 'usa' },
  { id: 'toronto', iata: 'YYZ', name: { ar: 'تورنتو', en: 'Toronto', ku: 'تۆرۆنتۆ' }, cc: 'CA', guide: 'canada' },
  { id: 'mexico-city', iata: 'MEX', name: { ar: 'مكسيكو سيتي', en: 'Mexico City', ku: 'مەکسیکۆ سیتی' }, cc: 'MX', guide: 'mexico' },
  { id: 'buenos-aires', iata: 'EZE', name: { ar: 'بوينس آيرس', en: 'Buenos Aires', ku: 'بوینس ئایرس' }, cc: 'AR', guide: 'argentina' },
  { id: 'praia', iata: 'RAI', name: { ar: 'برايا', en: 'Praia', ku: 'پرایا' }, cc: 'CV', guide: 'cape-verde' },
]

/** Departures-board IATA → place id (SAW is Istanbul's second airport). Unknown codes fall back to the board's own city names. */
export const IATA_TO_PLACE: Record<string, string> = {
  ...Object.fromEntries(PLACES.map((p) => [p.iata, p.id])),
  SAW: 'istanbul',
}
