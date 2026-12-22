/**
 * "Where to go this month" row on the homepage (src/data/where-to-go.ts). NEW MICROCOPY – review.
 * Kurdish: DRAFT (Sorani), needs review by a native speaker. {month} = month name.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'وين تسافر بشهر {month}',
  lead: 'وجهات جوّها حلو هالشهر، ويا دليل كامل لكل وحدة.',
  why: {
    sun: 'شمس ودفا بالشتا',
    mild: 'جو معتدل',
    cool: 'أبرد من العراق',
    beach: 'موسم البحر',
    snow: 'ثلج وتزلّج',
    bloom: 'موسم الورد والربيع',
  },
}

export type WhereToGoCopy = typeof ar

const en: Localized<WhereToGoCopy>['en'] = {
  title: 'Where to go in {month}',
  lead: 'Places with good weather this month, each with a full travel guide.',
  why: {
    sun: 'Warm winter sun',
    mild: 'Mild weather',
    cool: 'Cooler than Iraq',
    beach: 'Beach season',
    snow: 'Snow and skiing',
    bloom: 'Spring blossom season',
  },
}

const ku: Localized<WhereToGoCopy>['ku'] = {
  title: 'لە {month} بۆ کوێ گەشت بکەیت',
  lead: 'شوێنانێک کە ئەم مانگە کەشوهەوایان خۆشە، هەر یەکەیان ڕێبەرێکی تەواوی هەیە.',
  why: {
    sun: 'خۆر و گەرمی لە زستاندا',
    mild: 'کەشوهەوای مامناوەند',
    cool: 'فێنکتر لە عێراق',
    beach: 'وەرزی دەریا',
    snow: 'بەفر و خلیسکێن',
    bloom: 'وەرزی گوڵ و بەهار',
  },
}

export const whereToGo: Localized<WhereToGoCopy> = { ar, en, ku }
