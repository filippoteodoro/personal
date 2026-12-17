import { buildSiteMarkdown } from '@/lib/siteMarkdown'

export const dynamic = 'force-static'

export function GET(): Response {
  return new Response(buildSiteMarkdown(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
