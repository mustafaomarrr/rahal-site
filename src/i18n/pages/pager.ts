/** Page numbers under long lists (components/astro/Pager.astro). DRAFT SORANI: needs review by the Rahal team. */
import type { Localized } from '../../lib/i18n'

interface PagerCopy { label: string; prev: string; next: string; page: string; at: string }

export const pager: Localized<PagerCopy> = {
  ar: { label: 'الصفحات', prev: 'الصفحة السابقة', next: 'الصفحة التالية', page: 'صفحة {n}', at: 'صفحة {n} من {total}' },
  en: { label: 'Pages', prev: 'Previous page', next: 'Next page', page: 'Page {n}', at: 'Page {n} of {total}' },
  ku: { label: 'لاپەڕەکان', prev: 'لاپەڕەی پێشوو', next: 'لاپەڕەی دواتر', page: 'لاپەڕەی {n}', at: 'لاپەڕەی {n} لە {total}' },
}
