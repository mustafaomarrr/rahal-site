import { describe, expect, it } from 'vitest'
import { digitsOnly, nationalNumber, toLatinDigits } from '../../src/lib/digits'

describe('digits', () => {
  it('Arabic and Persian digits read as 0-9, the rest stays', () => {
    expect(toLatinDigits('٠١٢٣٤٥٦٧٨٩')).toBe('0123456789')
    expect(toLatinDigits('۰۱۲۳۴۵۶۷۸۹')).toBe('0123456789')
    expect(toLatinDigits('HELLO٢٧')).toBe('HELLO27')
    expect(digitsOnly('٠٧٧٠ ۱۲۳-4567')).toBe('07701234567')
  })
  it('a pasted number keeps the national part', () => {
    const dials = ['+964', '+90', '+971', '+44']
    for (const raw of ['+964 770 123 4567', '00964 770 123 4567', '9647701234567', '0770 123 4567', '770 123 4567', '+964 0770 123 4567', '٠٧٧٠١٢٣٤٥٦٧', '\u202a+964 770 123 4567\u202c']) {
      expect(nationalNumber(raw, '+964', dials)).toEqual({ dial: '+964', digits: '7701234567' })
    }
    expect(nationalNumber('+90 532 123 45 67', '+964', dials)).toEqual({ dial: '+90', digits: '5321234567' })
    expect(nationalNumber('971501234567', '+971', dials)).toEqual({ dial: '+971', digits: '501234567' })
  })
  it('typing one key at a time lands on the same number', () => {
    for (const keys of ['07701234567', '009647701234567', '+9647701234567']) {
      let v = ''
      for (const c of keys) v = nationalNumber(v + c, '+964', ['+964']).digits
      expect(v).toBe('7701234567')
    }
  })
})
