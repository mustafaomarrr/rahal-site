/**
 * The questions the homepage shows (ids from src/data/faq.json, in this order). Edit here to change them.
 * The homepage carries the FAQPage schema for these six; their help answer pages (/help/[slug]) and blog posts show
 * them without schema, so each question and answer is marked up once on the whole site (Google’s FAQ guideline).
 * Service pages and /app show faq.json questions without schema for the same reason.
 */
export const HOME_FAQ_IDS = [
  'bbbbbbbb-0001-0001-0001-000000000001', // What is Rahal?
  'bbbbbbbb-0001-0001-0001-000000000004', // How do I book a ticket?
  'bbbbbbbb-0001-0001-0001-000000000007', // Payment methods
  'what-is-rahal-esim-1', // How do I buy a Rahal eSIM?
  'what-is-rahal-esim-2', // When can I activate the eSIM?
  'bbbbbbbb-0001-0001-0001-000000000010', // How can I contact support?
] as const
