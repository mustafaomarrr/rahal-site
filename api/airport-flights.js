// Vercel function: live flights at Iraq's airports, /api/airport-flights?airport=EBL. The logic lives in /airport/feed.js.
import { createFeed } from '../airport/feed.js'

let handle

/** @param {Request} request */
export const GET = (request) => {
  handle ||= createFeed({ env: process.env })
  return handle(new URL(request.url).searchParams.get('airport'))
}
export const HEAD = GET
