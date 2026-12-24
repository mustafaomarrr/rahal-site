/**
 * Homepage set-up: what each row shows and how many. Banners are in src/data/home-banners.ts,
 * places in src/data/places.ts.
 */

/**
 * Homepage sections that can be switched off here (true = shown):
 *  - whereToGo: "Where to go in {month}" guides row (src/data/where-to-go.ts). Off = the fixed destinations row below.
 *  - app: the Rahal in SuperQi app block (QR frame and store buttons, links to /app).
 *  - trustStrip: the four facts under the search (IATA, SuperQi, 0% fees, dinar; src/data/trust-strip.ts).
 */
export const HOME_SECTIONS = { whereToGo: true, app: true, trustStrip: false }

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
