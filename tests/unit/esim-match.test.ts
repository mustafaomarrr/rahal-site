import { describe, expect, it } from 'vitest'
import { ESIM_BRANDS, ESIM_DEVICES } from '../../src/data/esim-devices'
import { brandFromQuery, editDistance, prepare, search } from '../../src/lib/esim-match'

const names = Object.fromEntries(Object.entries(ESIM_BRANDS).map(([b, v]) => [b, v.names]))
const list = prepare(ESIM_DEVICES, names)
const first = (q: string) => search(list, q)[0]?.model

describe('eSIM device data', () => {
  it('has one row per brand + model', () => {
    const keys = ESIM_DEVICES.map((d) => `${d.brand}|${d.model}`)
    expect(new Set(keys).size).toBe(keys.length)
  })
  it('only uses known brands', () => {
    for (const d of ESIM_DEVICES) expect(ESIM_BRANDS[d.brand]).toBeTruthy()
  })
})

describe('eSIM phone search', () => {
  it('finds exact names first', () => {
    expect(first('iPhone 15')).toBe('iPhone 15')
    expect(first('iphone 15 pro max')).toBe('iPhone 15 Pro Max')
    expect(first('galaxy s24 ultra')).toBe('Galaxy S24 Ultra')
    expect(first('pixel 8')).toBe('Pixel 8')
  })
  it('never swaps model numbers', () => {
    expect(search(list, 'iphone 15').every((d) => !d.model.includes('16'))).toBe(true)
  })
  it('tolerates typos and one-go typing', () => {
    expect(first('iphnoe 13')).toBe('iPhone 13')
    expect(first('galxy s23')).toBe('Galaxy S23')
    expect(first('iphone15promax')).toBe('iPhone 15 Pro Max')
    expect(first('s24 ultra')).toBe('Galaxy S24 Ultra')
    expect(first('a54')).toBe('Galaxy A54 5G')
    expect(first('S24+')).toBe('Galaxy S24+')
  })
  it('reads Arabic and Kurdish names and digits', () => {
    expect(first('ايفون ١٤ برو')).toBe('iPhone 14 Pro')
    expect(first('سامسونج s23 الترا')).toBe('Galaxy S23 Ultra')
    expect(first('ئایفۆن 16')).toBe('iPhone 16')
  })
  it('matches Samsung model codes from the browser', () => {
    expect(first('SM-S918B')).toBe('Galaxy S23 Ultra')
  })
  it('knows the newest iPhones', () => {
    expect(first('ايفون 18 برو ماكس')).toBe('iPhone 18 Pro Max')
    expect(first('iphone duo')).toBe('iPhone Duo')
    expect(first('iphone fold')).toBe('iPhone Duo')
  })
  it('shows phones before tablets and watches, and nothing for a made-up name', () => {
    expect(first('apple')).toMatch(/^iPhone/)
    expect(first('ipad air')).toMatch(/^iPad Air/)
    expect(search(list, 'zzphone 9')).toHaveLength(0)
  })
  it('names the brand when the model is unknown', () => {
    expect(brandFromQuery('تكنو بوب 9', names)).toBe('Tecno')
    expect(brandFromQuery('zzz', names)).toBeUndefined()
  })
  it('measures typos', () => {
    expect(editDistance('galxy', 'galaxy')).toBe(1)
    expect(editDistance('iphnoe', 'iphone')).toBe(1)
  })
})
