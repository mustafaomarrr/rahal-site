/**
 * Digits as people type them here: Arabic (٠١٢) and Persian/Kurdish (۰۱۲) keyboards count the same as 012.
 * Run toLatinDigits() before any check or \D strip, or those digits are thrown away.
 */

/** Same text with every Arabic-Indic and Persian digit written 0-9 (the length never changes). */
export const toLatinDigits = (s: string) => s.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) & 0xf))

/** Only the digits, written 0-9. */
export const digitsOnly = (s: string) => toLatinDigits(s).replace(/\D/g, '')

/**
 * The national number and dial code inside whatever was typed or pasted beside a country picker:
 * "+964 770 123 4567", "00964770…", "9647701234567" and "0770…" all give 770 123 4567. A pasted number from another
 * listed country switches the dial code. At most 10 digits come back, without the leading 0.
 */
export function nationalNumber(raw: string, dial: string, dials: string[]): { dial: string; digits: string } {
  const s = toLatinDigits(raw).replace(/[^\d+]/g, '')
  let digits = s.replace(/\D/g, '')
  let out = dial
  if (/^(\+|00)/.test(s)) {
    digits = digits.replace(/^00/, '')
    const found = dials.filter((d) => digits.startsWith(d.slice(1))).sort((a, b) => b.length - a.length)[0]
    if (found) { out = found; digits = digits.slice(found.length - 1) }
  } else if (digits.length > 10 && digits.startsWith(dial.slice(1))) digits = digits.slice(dial.length - 1)
  return { dial: out, digits: digits.replace(/^0+/, '').slice(0, 10) }
}
