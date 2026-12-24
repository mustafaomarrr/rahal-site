/**
 * Where each airport really is, for distances and flight times (src/lib/route-legs.ts).
 * Positions: OurAirports open data (ourairports.com/data, public domain), taken Dec 24 2026. [latitude, longitude]
 * To add an airport: one line with its code, its position from that file and its time zone.
 * `city`: an airport that shares a city with another code, so it shows that city's name.
 */
export type Airport = { at: [number, number]; tz: string; city?: string }

export const airports: Record<string, Airport> = {
  BGW: { at: [33.2625, 44.2346], tz: 'Asia/Baghdad' },
  EBL: { at: [36.236, 43.9466], tz: 'Asia/Baghdad' },
  BSR: { at: [30.5491, 47.6621], tz: 'Asia/Baghdad' },
  NJF: { at: [31.9911, 44.405], tz: 'Asia/Baghdad' },
  ISU: { at: [35.5605, 45.3151], tz: 'Asia/Baghdad' },
  IST: { at: [41.2749, 28.7321], tz: 'Europe/Istanbul' },
  SAW: { at: [40.8986, 29.3092], tz: 'Europe/Istanbul', city: 'IST' },
  DXB: { at: [25.2498, 55.371], tz: 'Asia/Dubai' },
  CAI: { at: [30.1115, 31.3967], tz: 'Africa/Cairo' },
  BEY: { at: [33.8198, 35.4874], tz: 'Asia/Beirut' },
  AMM: { at: [31.7226, 35.9932], tz: 'Asia/Amman' },
  DOH: { at: [25.2731, 51.6081], tz: 'Asia/Qatar' },
  TBS: { at: [41.6692, 44.9547], tz: 'Asia/Tbilisi' },
  GYD: { at: [40.4728, 50.0509], tz: 'Asia/Baku' },
  KUL: { at: [2.7456, 101.71], tz: 'Asia/Kuala_Lumpur' },
  AQJ: { at: [29.6116, 35.0181], tz: 'Asia/Amman' },
  DPS: { at: [-8.7484, 115.1671], tz: 'Asia/Makassar' },
  LHR: { at: [51.4707, -0.4599], tz: 'Europe/London' },
  IKA: { at: [35.4161, 51.1522], tz: 'Asia/Tehran' },
  BAH: { at: [26.2673, 50.6376], tz: 'Asia/Bahrain' },
  BKK: { at: [13.6811, 100.747], tz: 'Asia/Bangkok' },
  MLE: { at: [4.1918, 73.5291], tz: 'Indian/Maldives' },
}

/** Where each airline changes planes. Airlines not listed here are based in Iraq and only fly direct. */
export const airlineHubs: Record<string, string> = {
  'turkish-airlines': 'IST',
  pegasus: 'SAW',
  flydubai: 'DXB',
  emirates: 'DXB',
  'qatar-airways': 'DOH',
  'royal-jordanian': 'AMM',
}
