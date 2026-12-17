/**
 * Alt text for the share pictures (src/data/share.ts). {place} = city or country name. NEW – review (ku draft).
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  home: 'جبال خضراء وبحيرة تحت سماء زرقاء',
  esim: 'مسافر يضحك وهو يحچي بالتلفون، وجنبه: انترنت فعّال من أول ثانية! ويا رحّال eSIM',
  place: 'صورة من {place}',
}

export type ShareCopy = typeof ar

const en: Localized<ShareCopy>['en'] = {
  home: 'Green mountains and a lake under a blue sky',
  esim: 'A traveller laughing on a phone call in a city',
  place: 'A photo of {place}',
}

const ku: Localized<ShareCopy>['ku'] = {
  home: 'چیای سەوز و دەریاچەیەک لە ژێر ئاسمانێکی شین',
  esim: 'گەشتیارێک لە شارێکدا بە تەلەفۆن قسە دەکات و پێدەکەنێت',
  place: 'وێنەیەک لە {place}',
}

export const share: Localized<ShareCopy> = { ar, en, ku }
