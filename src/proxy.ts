import { NextResponse, type NextRequest } from 'next/server'
import {
  defaultLocale,
  isLocale,
  isPreviewLocale,
  isPublicLocale,
  localizePathname,
  pathnameLocale,
} from './i18n/config'
import { resolveProgramRouteLifecycle } from './lib/program-lifecycle-redirects'
import { publicSection } from './lib/catalog/public-routes'
import { isPublicDetail } from './lib/catalog/public-details'
import { expiredProgramDestination, programSection } from './lib/catalog/program-variants'
import { observeProgramRoute } from './lib/catalog/program-observations'
import { createSnapshotAdmission } from './lib/catalog/snapshot-admission'
import { getTodayDate } from './lib/data/freshness'
import { isContentPreviewEnabled } from './lib/data/preview'

const admitSnapshot = createSnapshotAdmission()

function publicPage(request: NextRequest, locale: string) {
  const url = request.nextUrl
  const segment = url.pathname.slice(locale.length + 1).replace(/^\//, '')
  // Visitors cannot select an old calendar date or create arbitrary ISR keys.
  if (segment === 'catalog-snapshot' || segment.startsWith('catalog-snapshot/')) {
    return new NextResponse(null, { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  const detail = /^(programs|universities|scholarships)\/([^/]+)$/.exec(segment)
  const now = new Date()
  const day = getTodayDate(now)
  const section = detail && isPublicDetail(detail[1], detail[2], day) ? segment : publicSection(segment)
  if (!section || !['GET', 'HEAD'].includes(request.method)
    || isContentPreviewEnabled(process.env)
    || request.headers.has('authorization') || request.headers.has('next-action')
    || request.headers.has('x-vercel-protection-bypass')
    || request.cookies.has('__prerender_bypass') || request.cookies.has('__next_preview_data')
    || request.cookies.has('__Host-studyin-student-session') || request.cookies.has('studyin-student-session')) {
    if (section === 'programs') observeProgramRoute('bypass', request.headers)
    return NextResponse.next()
  }
  let target: string = section
  if (section === 'programs') {
    if (!request.headers.has('rsc') && !url.searchParams.has('_rsc')) {
      const clean = expiredProgramDestination(url.searchParams, day)
      if (clean) {
        const destination = url.clone()
        destination.search = clean.toString()
        destination.hash = 'catalog-reset'
        observeProgramRoute('retired', request.headers)
        return NextResponse.redirect(destination, 308)
      }
    }
    const variant = programSection(url.searchParams, day)
    if (!variant) {
      observeProgramRoute('dynamic', request.headers)
      return NextResponse.next()
    }
    target = variant
  } else {
    for (const key of url.searchParams.keys()) {
      if (key !== '_rsc') return NextResponse.next()
    }
  }
  // Do not start an ISR render in the final minute of the admission day.
  if (getTodayDate(new Date(now.getTime() + 60_000)) !== day) {
    if (section === 'programs') observeProgramRoute('midnight', request.headers)
    return NextResponse.next()
  }
  if (!admitSnapshot(locale, day, target, now.getTime())) {
    if (section === 'programs') observeProgramRoute('sparse', request.headers)
    return NextResponse.next()
  }
  const destination = url.clone()
  destination.pathname = `/${locale}/catalog-snapshot/${day}/${target}`
  if (section === 'programs') {
    const campaign = [...url.searchParams.keys()].some(key => key !== '_rsc')
    observeProgramRoute(target.startsWith('programs-r') ? 'reset'
      : target !== section ? 'variant' : campaign ? 'campaign' : 'plain', request.headers)
    // The visible URL retains its query. Never strip the navigation transport
    // discriminator when normalizing the internal destination.
    const transport = url.searchParams.get('_rsc')
    destination.search = ''
    if (transport !== null) destination.searchParams.set('_rsc', transport)
  }
  return NextResponse.rewrite(destination)
}

function preferredLocale(request: NextRequest) {
  const saved = request.cookies.get('studycn-locale')?.value
  if (saved && isPublicLocale(saved)) return saved

  const accepted = request.headers.get('accept-language') || ''
  for (const entry of accepted.split(',')) {
    const language = entry.trim().split(';')[0]?.split('-')[0]?.toLowerCase()
    if (language && isPublicLocale(language)) return language
  }
  return defaultLocale
}

const CANONICAL_SITE_ORIGIN = 'https://studyinchinaatlas.com'
const LEGACY_VERCEL_HOSTS = new Set(['studyinchina.vercel.app'])

function configuredCanonicalOrigin(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim() || CANONICAL_SITE_ORIGIN
  try {
    return new URL(configured)
  } catch {
    return new URL(CANONICAL_SITE_ORIGIN)
  }
}

function incomingHostname(request: NextRequest): string {
  const raw = request.headers.get('x-forwarded-host')
    || request.headers.get('host')
    || request.nextUrl.hostname
  return raw.split(',')[0]?.trim().split(':')[0]?.toLowerCase() ?? ''
}

function extractProgramRouteSlug(pathname: string): { localePrefix: string | null; slug: string } | null {
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length === 2 && segments[0] === 'programs' && segments[1]) {
    return { localePrefix: null, slug: segments[1] }
  }
  if (segments.length === 3 && segments[1] === 'programs' && segments[2]) {
    const normalizedLocale = segments[0]!.toLowerCase()
    if (isLocale(normalizedLocale)) {
      return { localePrefix: normalizedLocale, slug: segments[2] }
    }
  }
  return null
}

export function proxy(request: NextRequest) {
  const canonicalOrigin = configuredCanonicalOrigin()
  const host = incomingHostname(request)
  if (
    LEGACY_VERCEL_HOSTS.has(host)
    && canonicalOrigin.hostname.toLowerCase() !== host
    && !request.headers.has('x-vercel-protection-bypass')
  ) {
    const target = new URL(`${request.nextUrl.pathname}${request.nextUrl.search}`, canonicalOrigin.origin)
    return NextResponse.redirect(target, 301)
  }

  const { pathname } = request.nextUrl
  const programRoute = extractProgramRouteSlug(pathname)
  if (programRoute) {
    const lifecycle = resolveProgramRouteLifecycle(programRoute.slug)
    if (lifecycle?.kind === 'withdrawn') {
      return new NextResponse(null, { status: 410 })
    }
    if (lifecycle?.kind === 'redirect') {
      const targetLocale = programRoute.localePrefix && isPublicLocale(programRoute.localePrefix)
        ? programRoute.localePrefix
        : programRoute.localePrefix && isPreviewLocale(programRoute.localePrefix)
          ? defaultLocale
          : preferredLocale(request)
      const targetUrl = request.nextUrl.clone()
      targetUrl.pathname = `/${targetLocale}/programs/${encodeURIComponent(lifecycle.replacementSlug)}`
      return NextResponse.redirect(targetUrl, 301)
    }
  }

  const pathLocale = pathnameLocale(pathname)

  if (pathLocale && isPublicLocale(pathLocale)) return publicPage(request, pathLocale)

  const url = request.nextUrl.clone()
  // The public landing address always opens English, including returning visitors.
  // Explicit language URLs and preferences on other unlocalized paths still work.
  // Preview routes are not public yet. Redirect directly to the same English
  // path so /pt/programs never becomes the misleading /en/pt/programs.
  const locale = pathname === '/' || (pathLocale && isPreviewLocale(pathLocale))
    ? defaultLocale
    : preferredLocale(request)
  url.pathname = localizePathname(pathname, locale)
  return NextResponse.redirect(url)
}

// Localized pages without a rewrite or programme lifecycle check can go
// directly to Next. Keep the legacy host redirect for every original page.
// Next requires literal matchers so it can compile them at build time.
export const config = {
  matcher: [
    '/((?!api|admin(?:/|$)|minimax(?:/|$)|themes(?:/|$)|_next/static|_next/image|.*\\..*|(?:en|zh|ru|fr|es|de)/(?!(?:programs|universities|scholarships|catalog-snapshot)(?:/|$)|(?:cities|contact)/?$).+).*)',
    {
      source: '/((?!api|admin(?:/|$)|minimax(?:/|$)|themes(?:/|$)|_next/static|_next/image|.*\\..*).*)',
      has: [{ type: 'host', value: 'studyinchina\\.vercel\\.app' }],
    },
    {
      source: '/((?!api|admin(?:/|$)|minimax(?:/|$)|themes(?:/|$)|_next/static|_next/image|.*\\..*).*)',
      has: [{ type: 'header', key: 'x-forwarded-host', value: 'studyinchina\\.vercel\\.app' }],
    },
  ],
}
