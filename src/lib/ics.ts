/**
 * Calendar files (.ics, RFC 5545) for bookings: all-day events, so a flight day or a hotel stay shows on the
 * right days whatever the phone's time zone. Google Calendar, Apple Calendar and Outlook open these files.
 */
export type CalEvent = { uid: string; title: string; from: Date; to: Date; info: string }

const ymd = (x: Date) => `${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, '0')}${String(x.getDate()).padStart(2, '0')}`
/** The day after (the end of an all-day event is the first day it no longer covers). */
export const nextDay = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate() + 1)
const esc = (t: string) => t.replace(/[\u2066-\u2069]/g, '').replace(/\\/g, '\\\\').replace(/[;,]/g, (m) => `\\${m}`).replace(/\n/g, '\\n')

/** Lines over 75 bytes fold onto the next line; Arabic and Sorani letters take 2 bytes each. */
function fold(line: string) {
  const enc = new TextEncoder()
  const out: string[] = []
  let cur = ''
  for (const ch of line) {
    if (enc.encode(cur + ch).length > (out.length ? 74 : 75)) {
      out.push(cur)
      cur = ''
    }
    cur += ch
  }
  out.push(cur)
  return out.join('\r\n ')
}

export function buildIcs(events: CalEvent[]): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rahal//Booking//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH']
  for (const e of events) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${e.uid}@rahal.net`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(e.from)}`,
      `DTEND;VALUE=DATE:${ymd(e.to)}`,
      `SUMMARY:${esc(e.title)}`,
      `DESCRIPTION:${esc(e.info)}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    )
  }
  lines.push('END:VCALENDAR')
  return lines.map(fold).join('\r\n') + '\r\n'
}

/** Saves the file through a temporary link (the phone then offers to add it to a calendar). */
export function downloadIcs(filename: string, text: string) {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([text], { type: 'text/calendar;charset=utf-8' })), download: filename })
  document.body.append(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(a.href), 4000)
}
