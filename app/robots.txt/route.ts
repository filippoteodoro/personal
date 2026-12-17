import { content } from '@/lib/content'

export const dynamic = 'force-static'

// A route handler, because Next's robots metadata type has no Content-Signal field (contentsignals.org).
// ai-train is left out on purpose: the site states no preference on model training.
const robotsText = `User-Agent: *
Content-Signal: search=yes, ai-input=yes
Allow: /

Sitemap: ${content.url}/sitemap.xml
`

export function GET(): Response {
  return new Response(robotsText, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
