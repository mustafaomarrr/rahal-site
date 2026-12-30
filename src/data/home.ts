/**
 * Homepage set-up: what each row shows and how many. Banners are in src/data/home-banners.ts,
 * places in src/data/places.ts.
 */

/**
 * Homepage sections that can be switched off here (true = shown):
 *  - whereToGo: "Where to go in {month}" guides row (src/data/where-to-go.ts). Off = the fixed destinations row below.
 *  - airports: Iraq's airports, live (AirportWidget.astro) · teamBanners: Maktab Rahal and careers (HomeTeam.astro), both Dec 30
 *  - app: the Rahal in SuperQi app block (QR frame and store buttons, links to /app).
 *  - trustStrip: the four facts under the search (IATA, SuperQi, 0% fees, dinar; src/data/trust-strip.ts).
 * Off since Dec 24 to keep the homepage short; each has a page of its own or lives in the footer:
 *  - how: three booking steps · why: four reasons · blog: three newest posts · team: WhatsApp contacts
 *  - partner: the business line · routes: popular flights from Baghdad · newsletter: the email form (design only)
 *  - esimPhoto: the photo beside the eSIM title.
 * Off since later on Dec 24, when the homepage became four parts (services, deals, where to go, questions):
 *  - quickPlaces: popular places under the search (To opens with the same list) · hotels: hotels by city (/services/hotels)
 *  - esim: the eSIM band and countries (/services/esim) · visa: visas by country (/visa; the visa is now on each
 *    destination card) · app: the SuperQi block (/app) · numbers: 500,000+ hotels … (/why-rahal, /facts)
 *  - airlines: partner logos (/services/flights)
 */
export const HOME_SECTIONS = {
  whereToGo: true,
  airports: true,
  teamBanners: true,
  app: false,
  quickPlaces: false,
  hotels: false,
  esim: false,
  visa: false,
  numbers: false,
  airlines: false,
  trustStrip: false,
  how: false,
  why: false,
  blog: false,
  team: false,
  partner: false,
  routes: false,
  newsletter: false,
  esimPhoto: false,
}

/** Destination cards (used when whereToGo is off), in order: place codes from src/data/places.ts. */
export const HOME_DESTINATIONS = ['IST', 'DXB', 'CAI', 'DOH', 'BEY', 'AQJ', 'DPS', 'LHR'] as const

/** How many cities the hotels row shows (src/lib/city-hotels.ts) and how many eSIM countries sit under the eSIM band. */
export const HOME_HOTEL_CARDS = 8
export const HOME_ESIM_CARDS = 6

/** Airline logos in the partners row (from src/data/site.json, in that order). */
export const HOME_AIRLINES = 12

/** "Why Rahal" icons, in the order of home-layout why.points. */
export const HOME_WHY_ICONS = ['person', 'chat', 'shield', 'smartphone'] as const

// The homepage FAQ list lives in src/data/home-faq.ts.

/**
 * The soft picture behind the headline and the search on the homepage. Files in src/assets/live/hero/ (a wide one for
 * laptops, a tall one for phones), already lightened and softened, so the dark green headline reads on them with no
 * layer on top. null = the plain light zone. Sources and licences: docs/photo-sources.md.
 *  - baghdad-morning: Baghdad and the Tigris in the morning, a plane in the sky
 */
export const HERO_PHOTO: 'baghdad-morning' | null = 'baghdad-morning'
