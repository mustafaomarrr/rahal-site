/**
 * Homepage: the two banners for Maktab Rahal and careers (components/astro/sections/HomeTeam.astro). Arabic and English
 * from the design team's 3D prototype (Dec 2026), which took them from rahal.net. DRAFT SORANI: needs review by the Rahal team.
 */
import type { Localized } from '../../lib/i18n'

interface HomeTeamCopy { title: string; maktab: string; careers: string }

export const homeTeam: Localized<HomeTeamCopy> = {
  ar: { title: 'تعال ابنِ رحّال ويانا', maktab: 'البرنامج التدريبي والإرشادي لشركة رحّال. هنا نگدر نصنع الفرق!', careers: 'نبحث عن ناس عدهم طاقة ويريدون يبنون شي حقيقي للمسافر العراقي.' },
  en: { title: 'Build Rahal with us', maktab: "Rahal's training and mentorship programme. This is where we make the difference!", careers: 'We want people with energy who want to build something real for the Iraqi traveller.' },
  ku: { title: 'وەرە لەگەڵمان ڕەحاڵ دروست بکە', maktab: 'پڕۆگرامی ڕاهێنان و ڕێنمایی ڕەحاڵ. لێرە جیاوازی دروست دەکەین!', careers: 'بەدوای کەسانێکدا دەگەڕێین کە وزەیان هەیە و دەیانەوێت شتێکی ڕاستەقینە بۆ گەشتیاری عێراقی دروست بکەن.' },
}
