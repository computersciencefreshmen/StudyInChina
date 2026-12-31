import { NextRequest } from 'next/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { proxy } from '@/proxy'
import { visibleCatalogPath } from '@/lib/catalog/public-routes'

function createRequest(path: string, headers: HeadersInit = {}) {
  return new NextRequest(`https://studyinchina.example${path}`, { headers })
}

describe('anonymous catalogue snapshots', () => {
  afterEach(() => { vi.useRealTimers(); vi.unstubAllEnvs() })
  const rewrite = (path: string, headers: HeadersInit = {}) =>
    proxy(createRequest(path, headers)).headers.get('x-middleware-rewrite')

  it.each([
    ['/en', 'home'], ['/zh/programs', 'programs'], ['/de/cities', 'cities'],
    ['/fr/universities', 'universities'], ['/ru/scholarships', 'scholarships'], ['/en/contact', 'contact'],
  ])('serves %s under the Shanghai date with the public navigation path', (path, section) => {
    vi.useFakeTimers().setSystemTime(new Date('2026-12-31T15:58:59Z'))
    const target = new URL(rewrite(path)!)
    expect(target.pathname).toBe(`/${path.split('/')[1]}/catalog-snapshot/2026-12-31/${section}`)
    expect(visibleCatalogPath(target.pathname)).toBe(path)
    vi.setSystemTime(new Date('2026-12-31T15:59:00Z'))
    expect(rewrite(path)).toBeNull()
    vi.setSystemTime(new Date('2026-12-31T16:00:00Z'))
    expect(rewrite(path)).toContain('/2027-01-01/')
  })

  it('preserves navigation transport parameters but never ignores real filters', () => {
    vi.useFakeTimers().setSystemTime(new Date('2026-12-31T09:00:00Z'))
    expect(rewrite('/es/programs?_rsc=abc', { rsc: '1' })).toContain('/programs?_rsc=abc')
    for (const path of ['/en/programs?q=arts', '/zh/programs?page=2&_rsc=x', '/en/universities?city=beijing',
      '/en/cities?unknown=', '/fr/scholarships?cursor=previous', '/de/programs?utm_source=x',
      '/en/contact?program=example', '/en/contact?plan=single', '/zh/contact?service=application-writing',
      '/en/match', '/en/pricing', '/en/favorites', '/en/notifications', '/en/programs/some-course']) {
      expect(rewrite(path)).toBeNull()
    }
  })

  it('keeps preview, private sessions, actions and direct internal addresses out', () => {
    vi.useFakeTimers().setSystemTime(new Date('2026-12-31T09:00:00Z'))
    for (const cookie of ['__Host-studyin-student-session=a', 'studyin-student-session=a', '__prerender_bypass=1', '__next_preview_data=x']) {
      expect(rewrite('/en/programs', { cookie })).toBeNull()
    }
    expect(rewrite('/en', { authorization: 'Bearer test' })).toBeNull()
    expect(rewrite('/en/programs', { 'next-action': 'test' })).toBeNull()
    expect(proxy(new NextRequest('https://studyinchina.example/en', { method: 'POST' })).headers.get('x-middleware-rewrite')).toBeNull()
    expect(proxy(createRequest('/en/catalog-snapshot/2026-12-31/programs')).status).toBe(404)
    vi.stubEnv('CONTENT_PREVIEW', 'true')
    vi.stubEnv('VERCEL_ENV', 'preview')
    expect(rewrite('/en/programs')).toBeNull()
  })
})

describe('locale proxy', () => {
  it('passes public locale routes through unchanged', () => {
    const response = proxy(createRequest('/de/about'))

    expect(response.headers.get('x-middleware-next')).toBe('1')
  })

  it('redirects preview locale paths directly to the equivalent English path', () => {
    const response = proxy(createRequest('/pt/programs?degree=master'))

    expect(response.status).toBe(307)
    expect(response.headers.get('location')).toBe('https://studyinchina.example/en/programs?degree=master')
  })

  it('does not nest a bare preview locale beneath English', () => {
    const response = proxy(createRequest('/ar'))

    expect(response.headers.get('location')).toBe('https://studyinchina.example/en')
  })

  it('ignores preview language preferences and chooses the next public language', () => {
    const response = proxy(createRequest('/programs', {
      'accept-language': 'pt-BR,pt;q=0.9,de-DE;q=0.8',
    }))

    expect(response.headers.get('location')).toBe('https://studyinchina.example/de/programs')
  })

  it('honors a saved public locale for unlocalized paths', () => {
    const response = proxy(createRequest('/cities', {
      cookie: 'studycn-locale=ru',
    }))

    expect(response.headers.get('location')).toBe('https://studyinchina.example/ru/cities')
  })
})
