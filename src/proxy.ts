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

  if (pathLocale && isPublicLocale(pathLocale)) return NextResponse.next()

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

export const config = { matcher: ['/((?!api|admin(?:/|$)|minimax(?:/|$)|themes(?:/|$)|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)'] }
