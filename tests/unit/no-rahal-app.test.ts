import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

/**
 * Rahal has no app of its own, only the mini app inside SuperQi. Posts come from the importer, so a new import can
 * bring the old words back: this test says so. "Rahal in SuperQi" / "رحّال داخل سوبركي" is the wording to use.
 */
describe('posts never speak of a Rahal app', () => {
  const posts = readFileSync('src/data/posts.json', 'utf8')
  it.each([/تطبيق[\s*"[]*رح[ّ]?ال/, /Rahal\**\s+app\b/, /ئەپ(ی|ڵیکەیشنی)[\s*]*ڕەحاڵ/, /حمل التطبيق|Download the app/])('%s', (words) => {
    expect(posts.match(words)?.[0]).toBeUndefined()
  })
})
