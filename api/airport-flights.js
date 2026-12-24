// Vercel function: Baghdad airport's live flights for /flights/baghdad-airport. The logic lives in /airport/feed.js.
import { createFeed } from '../airport/feed.js'

let handle

export const GET = () => {
  handle ||= createFeed({ env: process.env })
  return handle()
}
export const HEAD = GET
