/**
 * Committed review copies of the board screenshots (docs/design/REVIEW.md links them).
 *   node scripts/assemble-review-jpgs.mjs [in=docs/design/assemble] [out=docs/design/assemble/review]
 * Run after assemble-shots.mjs. The full-size PNGs stay local (gitignored); this writes JPEGs of the 390 and 1440
 * shots, full page and first screen, at quality 72, at most 1440px wide.
 */
import { mkdirSync, readdirSync } from 'node:fs'
import sharp from 'sharp'

const [inDir = 'docs/design/assemble', outDir = 'docs/design/assemble/review'] = process.argv.slice(2)
mkdirSync(outDir, { recursive: true })
const files = readdirSync(inDir).filter((f) => /^[a-z]+-(390|1440)(-fold)?\.png$/.test(f))
for (const f of files) {
  await sharp(`${inDir}/${f}`)
    .resize({ width: 1440, withoutEnlargement: true })
    .jpeg({ quality: 72, mozjpeg: true })
    .toFile(`${outDir}/${f.replace(/\.png$/, '.jpg')}`)
}
console.log(`✓ ${files.length} review JPEGs in ${outDir}`)
