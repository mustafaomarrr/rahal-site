// Build design/boards/icons/sprite.svg from the Lucide sources (stroke colour/width come from CSS).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
const dir = 'design/boards/icons/src'
const symbols = readdirSync(dir).filter((f) => f.endsWith('.svg')).map((f) => {
  const inner = readFileSync(`${dir}/${f}`, 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim()
  return `<symbol id="${f.replace('.svg', '')}" viewBox="0 0 24 24"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</g></symbol>`
})
writeFileSync('design/boards/icons/sprite.svg', `<svg xmlns="http://www.w3.org/2000/svg"><!-- Lucide 1.88.0, ISC (see LICENSE.txt) -->\n${symbols.join('\n')}\n</svg>\n`)
console.log('sprite symbols:', symbols.length)
