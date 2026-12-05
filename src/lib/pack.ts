/**
 * Compact transport for long option lists passed to islands (places, countries).
 * Astro serialises object props with type tags, roughly doubling their size in the HTML; one
 * tab/newline-separated string costs almost nothing. Fields never contain tabs or newlines.
 */
export type PlaceOption = { id: string; iata?: string; name: string; country: string; thumb?: string; popular?: boolean; keywords: string[] }

const clean = (s: string | undefined) => (s ?? '').replace(/[\t\n|]/g, ' ')

export function packPlaces(list: PlaceOption[]): string {
  return list.map((p) => [p.id, p.iata, p.name, p.country, p.thumb, p.popular ? '1' : '', p.keywords.map(clean).join('|')].map((f) => (f === undefined ? '' : String(f).replace(/[\t\n]/g, ' '))).join('\t')).join('\n')
}

export function unpackPlaces(packed: string): PlaceOption[] {
  if (!packed) return []
  return packed.split('\n').map((line) => {
    const [id, iata, name, country, thumb, popular, keywords] = line.split('\t')
    return { id, iata: iata || undefined, name, country, thumb: thumb || undefined, popular: popular === '1', keywords: keywords ? keywords.split('|').filter(Boolean) : [] }
  })
}
