import { describe, expect, it } from 'vitest'
import { filterRows, type Row } from '../../src/lib/select-rows'
import { notLatin } from '../../src/lib/names'

const row = (index: number, name: string, value: string, hay = '', group = ''): Row => ({ index, name, value, hay, group })
const rows = [
  row(0, 'تركيا', 'TR', 'Türkiye Turkey تورکیا', 'popular'),
  row(1, 'الأردن', 'JO', 'Jordan ئوردن'),
  row(2, 'الإمارات', 'AE', 'UAE دبي'),
  row(3, 'أذربيجان', 'AZ', 'Azerbaijan'),
  row(4, 'تركيا', 'TR', 'Türkiye Turkey تورکیا'),
]
const found = (q: string) => filterRows(rows, q).map((r) => r.index)

describe('filterRows', () => {
  it('shows everything until something is typed', () => {
    expect(found('')).toEqual([0, 1, 2, 3, 4])
    expect(found('  ')).toEqual([0, 1, 2, 3, 4])
  })
  it('finds a name without its hamza or "ال", names that start with it first', () => {
    expect(found('اردن')).toEqual([1])
    expect(found('ا')[0]).toBe(1)
    expect(found('امارات')).toEqual([2])
  })
  it('finds a name in another language, and lists a repeated row once', () => {
    expect(found('turk')).toEqual([0])
    expect(found('دبي')).toEqual([2])
  })
  it('finds nothing for something else', () => expect(found('xyz')).toEqual([]))
})

describe('notLatin', () => {
  it('spots letters a passport line never has', () => {
    for (const s of ['HASSANيويو', 'علي', 'هەولێر', 'JOSÉ']) expect(notLatin(s)).toBe(true)
    for (const s of ['', 'ALI', "AL-O'BAIDI", 'Zainab Ali', 'A0٠١', ' ']) expect(notLatin(s)).toBe(false)
  })
})
