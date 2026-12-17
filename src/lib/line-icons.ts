/**
 * Line icons in the style of Rahal Corporate (corporate.rahal.net): thin forest outlines with one soft
 * mint fill. Drawn for this site (32×32 grid, 1.6 stroke), not copied files. `a` marks the mint part.
 * Pure data so Astro components and vanilla scripts can both draw them.
 */
export const LINE_ICONS = {
  flight:
    '<path class="a" d="M13 15.6 9.2 9.4h2.9l7.9 4.1M15.4 18.6l3.2 6h-3l-6.1-4.1"/><path d="M4.4 19.6 22 12.3c2.1-.9 5-.9 6 .6.7 1-1 2.5-3.1 3.3L8.3 22.6c-1.3.5-2.6.2-3.2-.6Z"/><path d="M13 15.6 9.2 9.4h2.9l7.9 4.1M15.4 18.6l3.2 6h-3l-6.1-4.1M6.4 19 3.8 14.6H6l3.3 3.1"/>',
  hotel:
    '<rect x="6" y="7" width="20" height="9" rx="2"/><rect class="a" x="9" y="11" width="6" height="4" rx="1.2"/><rect class="a" x="17" y="11" width="6" height="4" rx="1.2"/><rect x="4" y="16" width="24" height="7" rx="1.6"/><path d="M4 19.5h24M6.5 23v3M25.5 23v3"/>',
  visa:
    '<rect x="8" y="4" width="16" height="24" rx="2.5"/><circle class="a" cx="16" cy="13" r="4.6"/><path d="M11.4 13h9.2M16 8.4c-2 2.6-2 6.6 0 9.2 2-2.6 2-6.6 0-9.2M12 21.5h8M13.5 24.5h5"/>',
  transfer:
    '<rect class="a" x="9" y="12" width="5" height="4" rx="1"/><rect class="a" x="16" y="12" width="6.5" height="4" rx="1"/><path d="M4.8 22.5H3.6c-.4 0-.6-.3-.6-.6V15c0-2.2 1.6-4.4 3.8-5h15c2 0 3.5 1.1 4.4 3l2 4c.4.8.6 1.6.6 2.4v2.5c0 .3-.3.6-.6.6h-1.3M9.5 22.5h9.5"/><circle cx="7.2" cy="22.6" r="2.3"/><circle cx="21.6" cy="22.6" r="2.3"/>',
  lounge:
    '<rect class="a" x="6" y="10" width="13" height="8" rx="2.5"/><rect x="6" y="10" width="13" height="8" rx="2.5"/><rect x="3.5" y="15" width="4" height="7.5" rx="1.6"/><rect x="17.5" y="15" width="4" height="7.5" rx="1.6"/><path d="M7.5 18.5h10M7.5 22.5h10M5.5 22.5V25M19.5 22.5V25"/><path class="a" d="m23.5 8.5 1-4.5h3l1 4.5Z"/><path d="m23.5 8.5 1-4.5h3l1 4.5ZM26 8.5V25.5M23.5 25.5h5"/>',
  esim:
    '<path d="M10.5 5h8.5l5 5v16c0 1.1-.9 2-2 2H10.5c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2Z"/><rect class="a" x="12" y="13.5" width="8.5" height="10" rx="1.6"/><path d="M16.2 13.5v10M12 18.5h8.5"/><path d="M23 2.6a5 5 0 0 1 4.4 4.4M23.3 5.4a2.2 2.2 0 0 1 1.3 1.3"/>',
  card:
    '<rect x="3" y="8" width="26" height="17" rx="2.6"/><rect class="a" x="3.8" y="11.5" width="24.4" height="3.5"/><path d="M3 11.5h26M3 15h26M7 20.5h6M22 20.5h3"/>',
  wallet:
    '<path d="M8 9.5 20.3 5.3c1-.3 2 .4 2 1.5v2.7"/><rect x="4" y="9.5" width="24" height="16" rx="2.6"/><rect class="a" x="19" y="14.5" width="9" height="6" rx="1.6"/><circle cx="22.5" cy="17.5" r="1"/>',
  bank:
    '<path class="a" d="m4 12.5 12-6.5 12 6.5Z"/><path d="m4 12.5 12-6.5 12 6.5ZM7.5 15v7.5M12.8 15v7.5M19.2 15v7.5M24.5 15v7.5M4 25.5h24"/>',
  instalments:
    '<rect x="5" y="7" width="22" height="19" rx="2.6"/><path d="M5 12.5h22M11 4.5v5M21 4.5v5"/><rect class="a" x="8.5" y="16" width="4" height="3.5" rx=".8"/><rect x="14" y="16" width="4" height="3.5" rx=".8"/><rect x="19.5" y="16" width="4" height="3.5" rx=".8"/>',
  phone:
    '<rect x="9.5" y="3" width="13" height="26" rx="2.8"/><rect class="a" x="12" y="6.5" width="8" height="16" rx="1"/><path d="M14.5 25.6h3"/>',
  message:
    '<path class="a" d="M6 6.5h20c1.1 0 2 .9 2 2v11c0 1.1-.9 2-2 2H13l-5.5 4.5v-4.5H6c-1.1 0-2-.9-2-2v-11c0-1.1.9-2 2-2Z"/><path d="M6 6.5h20c1.1 0 2 .9 2 2v11c0 1.1-.9 2-2 2H13l-5.5 4.5v-4.5H6c-1.1 0-2-.9-2-2v-11c0-1.1.9-2 2-2ZM10.5 14h.01M16 14h.01M21.5 14h.01"/>',
  shield:
    '<path class="a" d="M16 3.5 26 7.5v7c0 6.3-4.2 11.3-10 13.3-5.8-2-10-7-10-13.3v-7Z"/><path d="M16 3.5 26 7.5v7c0 6.3-4.2 11.3-10 13.3-5.8-2-10-7-10-13.3v-7ZM11.5 15.5l3.1 3.1 6-6.2"/>',
  bag:
    '<rect x="7" y="10" width="18" height="16" rx="2.6"/><rect class="a" x="7.8" y="15" width="16.4" height="3.2"/><path d="M12.5 10V6.6c0-.9.7-1.6 1.6-1.6h3.8c.9 0 1.6.7 1.6 1.6V10M7 15h18M7 18.2h18"/><circle cx="11.5" cy="28" r="1.2"/><circle cx="20.5" cy="28" r="1.2"/>',
  seat:
    '<path class="a" d="M10.5 4.5h5c1.1 0 2 .9 2 2V18h5c1.1 0 2 .9 2 2v3H10.5c-1.1 0-2-.9-2-2V6.5c0-1.1.9-2 2-2Z"/><path d="M10.5 4.5h5c1.1 0 2 .9 2 2V18h5c1.1 0 2 .9 2 2v3H10.5c-1.1 0-2-.9-2-2V6.5c0-1.1.9-2 2-2ZM12 23v4.5M21.5 23v4.5M9 27.5h15.5"/>',
  person:
    '<circle class="a" cx="16" cy="11" r="5"/><circle cx="16" cy="11" r="5"/><path d="M6 27c0-5 4.5-8 10-8s10 3 10 8"/>',
  done:
    '<circle class="a" cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="12"/><path d="m10.6 16.4 3.8 3.8 7.2-7.7"/>',
} as const

export type LineIconName = keyof typeof LINE_ICONS

export function lineIconSvg(name: LineIconName, cls = 'size-8') {
  return `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" class="line-icon ${cls}">${LINE_ICONS[name]}</svg>`
}
