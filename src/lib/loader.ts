/**
 * The Rahal loader's drawing: always the whole logo, رحال. The wordmark is made of ribbons, so the loader writes it
 * from right to left: the ح with the long stroke under the word, up the alef, down and round the ل. It leaves the same way.
 * The colour runs on lines through the middle of the strokes and is cut by the real logo shapes (clip paths that
 * scripts/loader.ts puts on the page once), so what shows is always the logo itself, never a redrawn one.
 * Colours: --rl-ink (default currentColor) and --rl-track. Motion: styles/loader.css.
 */
import { LOGO_BOX, LOGO_HA, LOGO_LAM, LOGO_ROAD } from './logo-paths'

/** Middle line of each stroke, drawn from right to left. Their lengths are in styles/loader.css. */
const LINES = {
  loop: 'M53.6 7.1C48.6 7.3 46 5.9 43.4 4.5C41.6 3.5 40.2 3 38.6 3C35.2 3 33.2 5.8 32.3 10.2',
  base: 'M53.4 7.3C48.6 7.2 45.6 8.1 42.2 9.8C38.4 11.7 32.8 15 27.8 15C23.8 15 21.7 12.4 21.7 8.4V-.6',
  road: 'M53.2 13.6C48.6 12.9 45.6 14 41.8 15.8C37.6 17.8 31.4 21.2 26 21.2C22.6 21.2 20.6 20 18.4 17.6',
  lam: 'M16.4 -.6V10.6C16.4 13 15.9 14.7 14.6 16.2C13 18 10.6 19.7 7.9 19.7C4.4 19.7 1.7 16.9 1.7 13.6C1.7 10 4.6 7.7 8.9 7.2',
}
const line = (k: keyof typeof LINES, clip: string) => `<g clip-path="url(#rl-${clip})"><path class="rl-run rl-${k}" d="${LINES[k]}"/></g>`

/** The logo shapes that cut the ribbons. Put on the page once, by scripts/loader.ts. */
export const LOADER_CLIPS = `<clipPath id="rl-ha"><path d="${LOGO_HA}"/></clipPath><clipPath id="rl-lam"><path d="${LOGO_LAM}"/></clipPath><clipPath id="rl-road"><path d="${LOGO_ROAD}"/></clipPath>`

/** A search shows the loader until the name has been written once (it is whole at 56% of a round), however fast the results are. */
export const SEARCH_SHOWS = 900
/** Where the page that sends a search tells the results page when it began (sessionStorage). */
export const SEARCH_BEGAN = 'rahal-search-began'

export const LOADER_SVG = `<svg viewBox="${LOGO_BOX}" fill="none" aria-hidden="true" focusable="false"><path class="rl-track" d="${LOGO_HA}${LOGO_LAM}${LOGO_ROAD}"/>${line('road', 'road')}${line('loop', 'ha')}${line('base', 'ha')}${line('lam', 'lam')}</svg>`
