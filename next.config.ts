import type { NextConfig } from 'next'

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const agentLinks = [
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</llms.txt>; rel="describedby"; type="text/plain"',
].join(', ')

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
  },
  async rewrites() {
    return {
      // beforeFiles, because the `/` page exists and would win over a later rewrite.
      beforeFiles: [
        {
          source: '/',
          has: [{ type: 'header', key: 'accept', value: '(?:.*[,\\s])?[Tt][Ee][Xx][Tt]/[Mm][Aa][Rr][Kk][Dd][Oo][Ww][Nn](?:\\s*[;,].*)?' }],
          destination: '/index.md',
        },
      ],
      afterFiles: [{ source: '/favicon.ico', destination: '/icon' }],
      fallback: [],
    }
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      {
        source: '/',
        headers: [
          { key: 'Link', value: agentLinks },
          { key: 'Vary', value: 'Accept' },
        ],
      },
    ]
  },
}

export default nextConfig
