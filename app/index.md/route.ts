import { buildSiteMarkdown } from '@/lib/siteMarkdown'

export const dynamic = 'force-static'

// The homepage as Markdown. next.config.ts serves it at `/` when a client sends `Accept: text/markdown`.
export function GET(): Response {
  return new Response(buildSiteMarkdown(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
