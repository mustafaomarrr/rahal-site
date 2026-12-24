/** Names and passport numbers as printed on the travel document. Pure checks, shared by the account and checkout. */
import { toLatinDigits } from './digits'

const NAME = /^[A-Za-z][A-Za-z' -]{0,39}$/

/** Upper-case Latin letters, spaces, hyphens and apostrophes only. */
export const cleanName = (s: string) => s.toUpperCase().replace(/\s+/g, ' ').trim()
export const validName = (s: string) => NAME.test(s)

/** Copied numbers often carry invisible direction marks. */
export const tidy = (s: string) => toLatinDigits(s).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim()

export const cleanPassport = (s: string) => tidy(s).replace(/\s/g, '').toUpperCase()
/** 6 to 9 English letters and digits, with at least one digit. */
export const validPassport = (raw: string) => /^(?=.*\d)[A-Z0-9]{6,9}$/.test(cleanPassport(raw))

/** True once a letter that isn't A to Z was typed (Arabic, Kurdish, accented): a passport's own line never has one. */
export const notLatin = (s: string) => /(?![A-Za-z])\p{L}/u.test(s)
