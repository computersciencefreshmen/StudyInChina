import { NextRequest } from 'next/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { proxy } from '@/proxy'
import { visibleCatalogPath } from '@/lib/catalog/public-routes'
import { createSnapshotAdmission } from '@/lib/catalog/snapshot-admission'
import { programSection, programVariantParams } from '@/lib/catalog/program-variants'
import { PROGRAM_FIELD_KEYS } from '@/lib/data/program-field-keys'

function createRequest(path: string, headers: HeadersInit = {}) {
  return new NextRequest(`https://studyinchina.example${path}`, { headers })
}

describe('anonymous catalogue snapshots', () => {
  afterEach(() => { vi.useRealTimers(); vi.unstubAllEnvs() })
  const rewrite = (path: string, headers: HeadersInit = {}) =>
    proxy(createRequest(path, headers)).headers.get('x-middleware-rewrite')

  it('persists sparse pages only on local repeat demand, bounded by time, size, day and language', () => {
    for (const target of ['programs-s1', 'programs-s1-2', 'programs-f89-4', 'scholarships/public-award']) {
      const admit = createSnapshotAdmission()
      expect(admit('en', '2027-01-01', 'programs-v14', 0)).toBe(true)
      expect(admit('en', '2027-01-01', target, 0)).toBe(false)
      expect(admit('zh', '2027-01-01', target, 1)).toBe(false)
      expect(admit('en', '2027-01-02', target, 1)).toBe(false)
      expect(admit('en', '2027-01-01', target, 59_999)).toBe(true)
      expect(admit('en', '2027-01-01', target, 119_999)).toBe(false)
      for (let i = 10; i < 522; i++) admit('en', '2027-01-01', 'programs-s' + i, 120_000)
      expect(admit('en', '2027-01-01', target, 120_001)).toBe(false)
    }
  })

  it('limits public details to exact canonical records and keeps authentication out of snapshots', async () => {
    vi.stubEnv('ATLAS_PUBLIC_PROGRAM_SCHOOLS', 'public-university')
    vi.stubEnv('ATLAS_PUBLIC_PROGRAM_DETAILS', 'public-degree')
    vi.stubEnv('ATLAS_PUBLIC_SCHOLARSHIP_DETAILS', 'public-award:2027-01-01')
    vi.resetModules()
    const { proxy: route } = await import('@/proxy')
    const target = (path: string, headers: HeadersInit = {}) =>
      route(createRequest(path, headers)).headers.get('x-middleware-rewrite')
    vi.useFakeTimers().setSystemTime(new Date('2027-01-01T09:55:00Z'))
    for (const path of ['/de/programs/public-degree', '/zh/universities/public-university', '/fr/scholarships/public-award']) {
      if (path.includes('scholarships/')) {
        expect(target(path, { cookie: 'studyin-student-session=token' })).toBeNull()
        expect(target(path)).toBeNull()
      }
      const internal = new URL(target(path)!).pathname
      expect(internal).toContain('/catalog-snapshot/2027-01-01/')
      expect(visibleCatalogPath(internal)).toBe(path)
      expect(route(createRequest(internal)).status).toBe(404)
      for (const cookie of ['__Host-studyin-student-session=token', 'studyin-student-session=token',
        '__prerender_bypass=preview', '__next_preview_data=preview']) expect(target(path, { cookie })).toBeNull()
      expect(target(path, { authorization: 'Bearer private' })).toBeNull()
      expect(target(path, { 'next-action': 'private' })).toBeNull()
      expect(target(path + '?draft=1')).toBeNull()
      expect(target(path + '?_rsc=abc', { rsc: '1' })).toContain(internal + '?_rsc=abc')
    }
    expect(target('/en/programs/cucas-59613')).toBeNull()
    expect(target('/en/universities/unknown')).toBeNull()
    expect(target('/en/scholarships/exp-unknown')).toBeNull()
    for (const path of ['/de/programs/public-degree', '/zh/universities/public-university']) {
      vi.setSystemTime(new Date('2027-01-01T15:58:59Z'))
      const beforeMidnight = new URL(target(path)!).pathname
      expect(beforeMidnight).toContain('/catalog-snapshot/2027-01-01/')
      vi.setSystemTime(new Date('2027-01-01T15:59:00Z'))
      expect(target(path)).toBeNull()
      vi.setSystemTime(new Date('2027-01-01T16:00:00Z'))
      expect(new URL(target(path)!).pathname).toBe(beforeMidnight.replace('2027-01-01', '2027-01-02'))
      expect(route(createRequest(beforeMidnight)).status).toBe(404)
    }
    expect(target('/fr/scholarships/public-award')).toBeNull()
    vi.resetModules()
  })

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
    for (const path of ['/en/programs?q=arts', '/zh/programs?page=4&_rsc=x', '/en/universities?city=beijing',
      '/en/cities?unknown=', '/fr/scholarships?cursor=previous', '/de/programs?utm_source=x&revision=old',
      '/en/contact?program=example', '/en/contact?plan=single', '/zh/contact?service=application-writing',
      '/en/match', '/en/pricing', '/en/favorites', '/en/notifications', '/en/programs/some-course']) {
      expect(rewrite(path)).toBeNull()
    }
  })

  it('normalizes public variants without mixing languages, pages, metadata or RSC', () => {
    vi.useFakeTimers().setSystemTime(new Date('2026-12-31T09:00:00Z'))
    const standard = rewrite('/en/programs?degree=master')!
    const second = rewrite('/en/programs?page=2&degree=master')!
    expect(standard).toMatch(/\/programs-v\d+$/)
    expect(rewrite('/en/programs?q=&degree=master&sort=default&institution=&page=1&utm_source=x')).toBe(standard)
    expect(rewrite('/en/programs?degree=master&_rsc=abc', { rsc: '1' })).toBe(standard + '?_rsc=abc')
    expect(rewrite('/en/programs?degree=master&page=2')).toBe(second)
    expect(second).not.toBe(standard)
    expect(rewrite('/en/programs?degree=bachelor')).not.toBe(standard)
    expect(rewrite('/zh/programs?degree=master')).not.toBe(standard)
    expect(rewrite('/de/programs?utm_source=x')).toBe(rewrite('/de/programs'))
    expect(rewrite('/en/programs?q=')).not.toBe(rewrite('/en/programs'))
    expect(visibleCatalogPath(new URL(second).pathname)).toBe('/en/programs')
    expect(programVariantParams(new URL(second).pathname.split('/').at(-1)!)).toEqual({ degree: 'master', page: '2' })
    expect(proxy(createRequest(new URL(second).pathname)).status).toBe(404)
    for (const key of PROGRAM_FIELD_KEYS) {
      const section = programSection(new URLSearchParams({ discipline: key }))!
      expect(programVariantParams(section)).toEqual({ discipline: key })
    }
    expect(programVariantParams('programs-v999999999')).toBeUndefined()
  })

  it('redirects retired public offsets to a stable first page without starting a render', () => {
    vi.useFakeTimers().setSystemTime(new Date('2027-01-02T09:00:00Z'))
    const base = '/en/programs?revision=' + 'a'.repeat(64)
    const location = (url: string, headers: HeadersInit = {}) => proxy(createRequest(url, headers)).headers.get('location')
    expect(location(base + '&page=200')).toBe('https://studyinchina.example/en/programs?page=1#catalog-reset')
    const full = base + '&page=3&degree=master&partialPage=9&institution=school&language=English'
    expect(proxy(createRequest(full)).status).toBe(308)
    const destination = location(full)!
    expect(destination).toBe('https://studyinchina.example/en/programs?degree=master&institution=school&language=English#catalog-reset')
    expect(location(new URL(destination).pathname + new URL(destination).search)).toBeNull()
    expect(location(base + '&utm_source=google')).toContain('utm_source=google')
    for (const school of ['university of science', '北京大学', 'cucas:123']) {
      const result = new URL(location(base + '&institution=' + encodeURIComponent(school))!)
      expect(result.searchParams.get('institution')).toBe(school)
      expect(result.searchParams.has('revision')).toBe(false)
      expect(programSection(result.searchParams)).toBeUndefined()
    }
    expect(location(base.replace('a'.repeat(64), '2027-01-02.' + 'a'.repeat(64)))).toBeNull()
    for (const extra of ['q=private', 'unknown=x', 'page=1&page=2', 'revision=x', 'cursor=x', 'page=2.5', '_rsc=a']) {
      expect(location(base + '&' + extra)).toBeNull()
    }
    const bypassHeaders: HeadersInit[] = [{ authorization: 'Bearer session' }, { cookie: 'studyin-student-session=private' }, { rsc: '1' }]
    for (const headers of bypassHeaders) {
      expect(location(base, headers)).toBeNull()
    }
  })

  it('collapses expired RSC navigations without redirecting the transport request', () => {
    const rewrite = (path: string, headers: HeadersInit = {}) =>
      proxy(createRequest(path, { rsc: '1', ...headers })).headers.get('x-middleware-rewrite')
    vi.useFakeTimers().setSystemTime(new Date('2026-12-31T15:58:00Z'))
    const digest = 'a'.repeat(64)
    const dated = '2026-12-31.' + digest
    const path = '/en/programs?degree=master&language=English&tuition=under-20000&revision='
    expect(rewrite(path + digest)).toBeNull()
    expect(rewrite(path + dated)).toBeNull()
    const past = '2026-12-30.' + digest
    const first = rewrite(path + past)!
    expect(first).toMatch(/\/2026-12-31\/programs-r\d+-\d+$/)
    expect(visibleCatalogPath(new URL(first).pathname)).toBe('/en/programs')
    expect(programVariantParams(new URL(first).pathname.split('/').at(-1)!)).toEqual({
      degree: 'master', language: 'English', tuition: 'under-20000', revision: 'expired',
    })
    expect(rewrite(path + past + '&partialPage=38&page=341')).toBe(first)
    expect(rewrite(path + past + '&_rsc=ok', { rsc: '1' })).toBe(first + '?_rsc=ok')
    expect(rewrite(path + past + '&utm_source=google&sort=default')).toBe(first)
    expect(rewrite(path + past + '&utm_campaign=private')).toBeNull()
    expect(rewrite(path + past + '&utm_id=123')).toBeNull()
    expect(rewrite(path.replace('master', 'bachelor') + past)).not.toBe(first)
    expect(proxy(createRequest(new URL(first).pathname)).status).toBe(404)
    vi.setSystemTime(new Date('2026-12-31T15:59:01Z'))
    expect(rewrite(path + past)).toBeNull()
    vi.setSystemTime(new Date('2026-12-31T16:00:00Z'))
    const after = rewrite(path + digest + '&page=15')!
    expect(after).toContain('/2027-01-01/programs-r')
    expect(rewrite(path + dated + '&page=5&partialPage=2')).toBe(after)
    expect(rewrite(path + '2027-01-01.' + digest)).toBeNull()
    expect(rewrite(path + '2027-01-02.' + digest)).toBeNull()
    for (const extra of ['q=free', 'page=2&page=3', 'partialPage=2.5', 'degree=master',
      'institution=any', 'cursor=', 'revision=' + digest, 'city=beijing', 'other=x']) {
      expect(rewrite(path + dated + '&' + extra), extra).toBeNull()
    }
    expect(rewrite(path + dated, { cookie: '__Host-studyin-student-session=test' })).toBeNull()
    expect(rewrite(path + dated, { authorization: 'Bearer test' })).toBeNull()
    expect(programVariantParams('programs-r0-9000')).toBeUndefined()
    expect(programVariantParams('programs-r1')).toBeUndefined()
  })

  it('round-trips expired public entry filters without dropping any of them', () => {
    const revision = '2026-12-01.' + 'b'.repeat(64)
    const sections = new Set()
    const entries: Record<string, string>[] = [{}, { degree: 'master' }, ...PROGRAM_FIELD_KEYS.map(discipline => ({ discipline }))]
    const presets: Record<string, string>[] = [{}, { language: 'English', applicationState: 'open', scholarship: 'linked' }]
    for (const filters of entries) {
      for (const quick of presets) {
        const selection = { ...filters, ...quick }
        const query = new URLSearchParams({ ...selection, revision, page: '7' })
        const target = programSection(query, '2026-12-31')!
        expect(target).toMatch(/^programs-r/)
        expect(sections.has(target)).toBe(false)
        sections.add(target)
        expect(programVariantParams(target)).toEqual({
          ...(Object.keys(selection).length ? selection : { page: '1' }), revision: 'expired',
        })
      }
    }
  })

  it('rejects anything outside the finite public table, even with another cacheable filter', () => {
    vi.useFakeTimers().setSystemTime(new Date('2026-12-31T09:00:00Z'))
    for (const extra of ['degree=bachelor', 'page=2junk', 'page=4', 'partialPage=2', 'page=2&page=2',
      'cursor=', 'cursorHistory=foo', 'nextCursor=foo', 'revision=a', 'revision=' + 'c'.repeat(64),
      'q=finance', 'institution=school', 'city=beijing', 'rank=2', 'qsRankMax=500',
      'unknown', 'dateStatus=open', 'sort=other', '__proto__=value', 'language=English&sort=deadline']) {
      expect(rewrite('/en/programs?degree=master&' + extra), extra).toBeNull()
    }
    const privateHeaders: HeadersInit[] = [{ cookie: '__Host-studyin-student-session=a' }, { cookie: '__prerender_bypass=a' },
      { 'x-vercel-protection-bypass': 'a' }, { authorization: 'Bearer a' }, { 'next-action': 'a' }]
    for (const headers of privateHeaders) {
      expect(rewrite('/en/programs?degree=master', headers)).toBeNull()
    }
    expect(proxy(new NextRequest('https://example.org/en/programs?degree=master', { method: 'POST' })).headers.get('x-middleware-rewrite')).toBeNull()
  })

  it('only shares school landing pages from the public build list', async () => {
    vi.stubEnv('ATLAS_PUBLIC_PROGRAM_SCHOOLS', 'school-a,school-b')
    vi.resetModules()
    const { programSection, programVariantParams } = await import('@/lib/catalog/program-variants')
    const lookup = (query: string) => programSection(new URLSearchParams(query), '2027-01-01')
    const base = 'institution=school-b'
    const normal = lookup(base)!
    const retired = lookup(base + '&revision=' + 'd'.repeat(64) + '&page=2&partialPage=8')!
    expect(normal).toBe('programs-s1')
    expect(retired).toBe('programs-rs1')
    expect(programVariantParams(normal)).toEqual({ institution: 'school-b' })
    expect(programVariantParams(retired)).toEqual({ institution: 'school-b', revision: 'expired' })
    expect(programVariantParams('programs-s2')).toBeUndefined()
    expect(visibleCatalogPath('/en/catalog-snapshot/2027-01-01/' + retired)).toBe('/en/programs')
    const combined = lookup(base + '&degree=master')!
    expect(programVariantParams(combined)).toEqual({ institution: 'school-b', degree: 'master' })
    expect(visibleCatalogPath('/en/catalog-snapshot/2027-01-01/' + combined)).toBe('/en/programs')
    for (const query of ['institution=other', base + '&institution=school-b', base + '&degree=bad',
      base + '&q=history', base + '&page=2', base + '&revision=2027-01-01.' + 'd'.repeat(64)]) {
      expect(lookup(query)).toBeUndefined()
    }
    vi.resetModules()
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
