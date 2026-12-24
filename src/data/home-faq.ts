/**
 * The questions the homepage shows (ids from src/data/faq.json, in this order). Edit here to change them.
 * Three since Dec 24 2026, the ones that hold people back before they pay: how do I pay, can I change it, do I get my
 * money back. The others are on /help. The homepage carries the FAQPage schema for these; their help answer pages
 * (/help/[slug]) and blog posts show them without schema, so each question and answer is marked up once on the whole
 * site (Google’s FAQ guideline). Service pages and /app show faq.json questions without schema for the same reason.
 */
export const HOME_FAQ_IDS = [
  'bbbbbbbb-0001-0001-0001-000000000007', // Payment methods
  'bbbbbbbb-0001-0001-0001-000000000005', // Can I change my booking?
  'bbbbbbbb-0001-0001-0001-000000000009', // How do refunds work?
] as const
