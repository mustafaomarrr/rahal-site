/**
 * eSIM install guide structure (Dec 17 2026). The words live in src/i18n/pages/esim-install.ts.
 * - Add a platform: one entry here + its copy under `platforms` in the copy file.
 * - `methods` order is the tab order; `start` is the method shown first.
 * - `ua` picks the platform tab from the visitor's browser (a hint only; they can switch).
 */
export type InstallMethod = 'direct' | 'qr' | 'manual'
export type InstallPlatformId = 'iphone' | 'samsung' | 'android'

export interface InstallPlatform {
  id: InstallPlatformId
  methods: InstallMethod[]
  start: InstallMethod
  /** Regex source tested against navigator.userAgent. */
  ua?: string
}

export const INSTALL_PLATFORMS: InstallPlatform[] = [
  { id: 'iphone', methods: ['direct', 'qr', 'manual'], start: 'direct', ua: 'iPhone|iPad' },
  { id: 'samsung', methods: ['qr', 'manual'], start: 'qr', ua: 'SM-[A-Z0-9]+|Samsung' },
  { id: 'android', methods: ['qr', 'manual'], start: 'qr', ua: 'Android' },
]

/** Where the steps come from (checked Dec 17 2026). */
export const INSTALL_SOURCES = [
  'https://support.apple.com/en-us/118669',
  'https://support.apple.com/en-us/109317',
  'https://www.samsung.com/uk/support/mobile-devices/how-to-use-an-esim-with-your-galaxy-phone/',
  'https://support.google.com/pixelphone/answer/9449293',
  'https://www.airalo.com/help/getting-started-with-airalo/E8DFWD88SHUX/how-do-i-install-an-esim-on-my-ios-device/3Z7U0CAC64GF',
  'https://esim.holafly.com/eSIM-installation-and-activation-instructions/',
  'https://www.nomadesim.com/help-center/en/articles/12927527-how-to-install-activate-esim-on-an-iphone',
] as const
