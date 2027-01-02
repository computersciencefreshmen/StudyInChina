import type { NextConfig } from 'next'
import universities from './content/data/universities.json'
import programs from './content/data/programs.json'
import { publicScholarshipDetails } from './src/lib/data/scholarship-public-details'

// Inline just the approved public slugs in both router and renderer. Importing
// university profiles in the proxy would load them on unrelated page visits.
const programSchoolSlugs = universities
  .filter(school => school.status === 'verified' && /^[a-z0-9-]+$/.test(school.slug))
  .map(school => school.slug).sort()

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''} https://challenges.cloudflare.com https://cdn.paddle.com`,
  "style-src 'self' 'unsafe-inline' https://cdn.paddle.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://challenges.cloudflare.com https://*.vercel-insights.com https://*.paddle.com",
  "frame-src https://challenges.cloudflare.com https://*.paddle.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ')

const nextConfig: NextConfig = {
  env: {
    ATLAS_PUBLIC_SCHOLARSHIP_DETAILS: publicScholarshipDetails()
      .map(({ slug, through }) => slug + ':' + through).join(','),
    ATLAS_PUBLIC_PROGRAM_SCHOOLS: programSchoolSlugs.join(','),
    ATLAS_PUBLIC_PROGRAM_DETAILS: programs
      .filter(program => program.status === 'verified' && /^[a-z0-9-]+$/.test(program.slug))
      .map(program => program.slug).join(','),
  },
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingIncludes: {
    // Scoped official names are checked against immutable server-side receipts.
    // Their ledger-provided paths cannot be reliably inferred by static tracing.
    '/*': [
      './quality/minimum-one/*/*/identity-import-receipt.json',
      './quality/maintenance/batches/*/identity-receipt.json',
      './quality/reviewed-nenu-2027-20261116/identity-receipt.json',
    ],
    '/api/v1/minimax-verification': ['./content/verification/minimax.json'],
  },
  // These files belong to the local executor and must never enter website bundles.
  outputFileTracingExcludes: {
    '/*': ['./.official-harvest/**/*', './.pipeline-build/**/*', './.tmp/**/*', './.env*', './.vercel/**/*', './mobile/**/*'],
  },
  experimental: {
    globalNotFound: true,
  },
  turbopack: {
    root: process.cwd(),
  },
  async headers() {
    return [
      {
        source: '/ocr/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/.well-known/assetlinks.json',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=3600' },
        ],
      },
      {
        source: '/.well-known/apple-app-site-association',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=3600' },
        ],
      },
      {
        source: '/(.*)',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: contentSecurityPolicy },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ]
  },
}

export default nextConfig
