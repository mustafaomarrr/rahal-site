// Real QR code of the Rahal-in-SuperQi link for the design boards (uqr is already a project dependency).
import { renderSVG } from 'uqr'
import { writeFileSync } from 'node:fs'
const url = 'https://link.qi.iq/app/3488020199034012/h5/' + encodeURIComponent('/index.html?utm_source=website_board')
writeFileSync('design/boards/assets/qr-superqi.svg', renderSVG(url, { border: 1, blackColor: '#003e2b', whiteColor: '#ffffff' }))
console.log('qr for', url)
