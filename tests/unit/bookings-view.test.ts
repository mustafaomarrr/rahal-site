import { describe, expect, it } from 'vitest'
import { readView, writeView } from '../../src/lib/bookings-view'

describe('My bookings view in the address', () => {
  it('starts with every kind and the current list', () => {
    expect(readView('')).toEqual({ kind: '', list: 'current' })
    expect(readView('?kind=boat&tab=nope')).toEqual({ kind: '', list: 'current' })
  })
  it('reads a kind and a list', () => {
    expect(readView('?kind=hotel&tab=past')).toEqual({ kind: 'hotel', list: 'past' })
  })
  it('opens eSIMs from older links', () => {
    expect(readView('?tab=esims')).toEqual({ kind: 'esim', list: 'current' })
  })
  it('writes only what differs from the start and keeps the rest', () => {
    expect(writeView('?just=flight&ref=RH-1', { kind: 'flight', list: 'drafts' })).toBe('?just=flight&ref=RH-1&kind=flight&tab=drafts')
    expect(writeView('?kind=flight&tab=drafts', { kind: '', list: 'current' })).toBe('')
    expect(writeView('?tab=esims', { kind: 'esim', list: 'current' })).toBe('?kind=esim')
  })
  it('reads back what it wrote', () => {
    const view = { kind: 'visa', list: 'requests' } as const
    expect(readView(writeView('', view))).toEqual(view)
  })
})
