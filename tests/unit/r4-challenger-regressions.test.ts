import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))
vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  }
})
vi.mock('next/navigation', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/navigation')>()
  return {
    ...actual,
    notFound: vi.fn(() => {
      throw new Error('NEXT_NOT_FOUND')
    }),
  }
})

import sources from '../../content/data/sources.json'
import cities from '../../content/data/cities.json'
import universities from '../../content/data/universities.json'
import programs from '../../content/data/programs.json'
import scholarships from '../../content/data/scholarships.json'
import admissionCycles from '../../content/data/admission-cycles.json'
import thirdPartyDetails from '../../content/third-party/details.json'
import { bundleSchema } from '@/lib/data/schema'
import type { DataBundle } from '@/lib/data/types'
import type { ThirdPartyProgram } from '@/lib/third-party-programs'
import { POST as feedbackPost } from '@/app/api/feedback/route'
import { POST as certaintyInquiryPost } from '@/app/api/certainty/inquiry/route'
import { GET as cscCsvGet } from '@/app/api/collections/csc-2027-deadlines/csv/route'
import { csvEscape } from '@/lib/collections/csc-deadlines-csv'
import { clearLocalFeedbackInquiries, listLocalFeedbackInquiries } from '@/lib/feedback/inquiry-log'
import { createMemoryDurableLedger, getDurableLedger, type DurableLedger } from '@/lib/billing/ledger'
import { buildStudentMatches } from '@/lib/student-matching'
import { expandedStudentMatchCatalog } from '@/lib/student-matching-data'
import { parseProgramCatalogFilters } from '@/lib/program-catalog'
import { combineProgramRecords, queryUnifiedProgramData } from '@/lib/unified-programs'
import {
  evaluateAgencyTypeHelper,
  evaluateEligibilitySelfCheck,
  getCscaSubjectMapping,
  getHskDualThreshold,
  type CscaMajorCluster,
  type EligibilityCitizenship,
  type EligibilityFundingTrack,
  type EligibilityHighestDegree,
  type EligibilityLanguageProficiency,
  type EligibilityTargetDegree,
  type HskDegreeLevel,
  type HskMajorCluster,
  type HskTeachingLanguage,
} from '@/lib/tools/decision-helpers'
import { getToolsCopy } from '@/i18n/tools'
import { launchLocales } from '@/i18n/config'
import SeaCountryTrackPage, { generateMetadata as seaMetadata } from '@/app/[locale]/countries/[slug]/page'

const TODAY = '2026-12-11'
const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

const hoisted = vi.hoisted(() => ({
  ledgerOverride: null as DurableLedger | null,
}))

vi.mock('@/lib/billing/ledger', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/billing/ledger')>()
  return {
    ...actual,
    getDurableLedger: (env?: NodeJS.ProcessEnv) => hoisted.ledgerOverride ?? actual.getDurableLedger(env),
  }
})

function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value)
    for (const child of Object.values(value as Record<string, unknown>)) {
      deepFreeze(child)
    }
  }
  return value
}

function parseRfc4180Csv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let inQuotes = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        cell += ch
      }
    } else if (ch === '"') {
      inQuotes = true
    } else if (ch === ',') {
      row.push(cell)
      cell = ''
    } else if (ch === '\r' && text[i + 1] === '\n') {
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
      i++
    } else if (ch === '\n') {
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else {
      cell += ch
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell)
    rows.push(row)
  }
  return rows
}

function makeFeedbackRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://atlas.example/api/feedback', {
    method: 'POST',
    headers: {
      Origin: 'https://atlas.example',
      'Content-Type': 'application/json',
      'x-forwarded-for': '198.51.100.1',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

function makeCertaintyRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://atlas.example/api/certainty/inquiry', {
    method: 'POST',
    headers: {
      Origin: 'https://atlas.example',
      'Content-Type': 'application/json',
      'x-forwarded-for': '203.0.113.50',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

beforeEach(() => {
  vi.clearAllMocks()
  hoisted.ledgerOverride = createMemoryDurableLedger()
  clearLocalFeedbackInquiries()
  vi.stubEnv('NODE_ENV', 'test')
  vi.stubEnv('VERCEL_ENV', '')
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://atlas.example')
  vi.stubEnv('UPSTASH_REDIS_REST_URL', '')
  vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', '')
  vi.stubEnv('RATE_LIMIT_SALT', '')
  vi.stubEnv('TURNSTILE_SECRET_KEY', '')
  vi.stubEnv('RESEND_API_KEY', '')
  vi.stubEnv('RESEND_FROM', '')
  vi.stubEnv('CONTACT_RECIPIENT', '')
  vi.stubEnv('STUDENT_WORKSPACE_SECRET', '')
  vi.stubEnv('TURSO_DATABASE_URL', '')
  vi.stubEnv('TURSO_AUTH_TOKEN', '')
  vi.stubEnv('NEON_HTTP_URL', '')
})

afterEach(() => {
  hoisted.ledgerOverride = null
  clearLocalFeedbackInquiries()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('Gate 2 Probe 1: Boundary & Negative API Probes', () => {
  it('POST /api/feedback enforces foreign Origin 403, honeypot 202 no-op, validation 400, next start 202, VERCEL_ENV=production 502, and 6th-request 429', async () => {
    // 1. Foreign Origin -> 403
    const foreignRes = await feedbackPost(
      makeFeedbackRequest(
        {
          category: 'other',
          message: 'Hello',
          pageUrl: 'https://atlas.example/en/contact',
          consent: true,
        },
        { Origin: 'https://evil.example', 'x-forwarded-for': '198.51.100.101' },
      ),
    )
    expect(foreignRes.status).toBe(403)

    // 2. Honeypot -> 202 without side effects (no inquiry logged, no rate limit consumed)
    const fetchSpy = vi.fn<typeof fetch>()
    vi.stubGlobal('fetch', fetchSpy)
    for (let i = 0; i < 6; i++) {
      const botRes = await feedbackPost(
        makeFeedbackRequest(
          {
            category: 'other',
            message: 'Spam message',
            pageUrl: 'https://atlas.example/en/contact',
            consent: true,
            website: 'https://spam-bot.example',
          },
          { 'x-forwarded-for': '198.51.100.102' },
        ),
      )
      expect(botRes.status).toBe(202)
      await expect(botRes.json()).resolves.toEqual({ ok: true })
    }
    expect(listLocalFeedbackInquiries()).toHaveLength(0)
    expect(fetchSpy).not.toHaveBeenCalled()

    // 3. Invalid email / URL / missing consent -> 400
    const badEmailRes = await feedbackPost(
      makeFeedbackRequest(
        {
          category: 'other',
          message: 'Bad email',
          replyEmail: 'not-an-email',
          pageUrl: 'https://atlas.example/en/contact',
          consent: true,
        },
        { 'x-forwarded-for': '198.51.100.103' },
      ),
    )
    expect(badEmailRes.status).toBe(400)

    const badSourceUrlRes = await feedbackPost(
      makeFeedbackRequest(
        {
          category: 'other',
          message: 'Bad URL',
          sourceUrl: 'javascript:alert(1)',
          pageUrl: 'https://atlas.example/en/contact',
          consent: true,
        },
        { 'x-forwarded-for': '198.51.100.103' },
      ),
    )
    expect(badSourceUrlRes.status).toBe(400)

    const badPageUrlRes = await feedbackPost(
      makeFeedbackRequest(
        {
          category: 'other',
          message: 'Bad page URL',
          pageUrl: 'ftp://atlas.example/en/contact',
          consent: true,
        },
        { 'x-forwarded-for': '198.51.100.103' },
      ),
    )
    expect(badPageUrlRes.status).toBe(400)

    // 4. next start (NODE_ENV=production, VERCEL_ENV unset) -> 202 delivered: false, stored: true
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('VERCEL_ENV', '')
    const nextStartRes = await feedbackPost(
      makeFeedbackRequest(
        {
          category: 'other',
          message: 'Next start inquiry',
          replyEmail: 'user@example.com',
          pageUrl: 'https://atlas.example/en/contact',
          consent: true,
        },
        { 'x-forwarded-for': '198.51.100.104' },
      ),
    )
    expect(nextStartRes.status).toBe(202)
    await expect(nextStartRes.json()).resolves.toEqual({ ok: true, delivered: false, stored: true })

    // 5. Rate-limit 6th request -> 429 with Retry-After
    for (let i = 2; i <= 5; i++) {
      const okRes = await feedbackPost(
        makeFeedbackRequest(
          {
            category: 'other',
            message: `Inquiry #${i}`,
            pageUrl: 'https://atlas.example/en/contact',
            consent: true,
          },
          { 'x-forwarded-for': '198.51.100.104' },
        ),
      )
      expect(okRes.status).toBe(202)
    }
    const sixthRes = await feedbackPost(
      makeFeedbackRequest(
        {
          category: 'other',
          message: 'Inquiry #6',
          pageUrl: 'https://atlas.example/en/contact',
          consent: true,
        },
        { 'x-forwarded-for': '198.51.100.104' },
      ),
    )
    expect(sixthRes.status).toBe(429)
    expect(Number(sixthRes.headers.get('Retry-After'))).toBeGreaterThanOrEqual(1)

    // 6. VERCEL_ENV=production without Resend/Upstash -> 502
    vi.stubEnv('VERCEL_ENV', 'production')
    const prodMissingRes = await feedbackPost(
      makeFeedbackRequest(
        {
          category: 'other',
          message: 'Prod unconfigured',
          pageUrl: 'https://atlas.example/en/contact',
          consent: true,
        },
        { 'x-forwarded-for': '198.51.100.105' },
      ),
    )
    expect(prodMissingRes.status).toBe(502)
  })

  it('POST /api/certainty/inquiry validates consent, tierId, escapes XSS in email, skips honeypot, allows no-secret next start, and survives concurrent bursts across Memory & SqlDurableLedger', async () => {
    // 1. consentNoGuarantee: false -> 400
    const noConsent = await certaintyInquiryPost(
      makeCertaintyRequest({
        tierId: 'certainty_shortlist_report',
        email: 'a@example.com',
        locale: 'en',
        consentNoGuarantee: false,
      }),
    )
    expect(noConsent.status).toBe(400)

    // 2. unknown tierId -> 400
    const badTier = await certaintyInquiryPost(
      makeCertaintyRequest({
        tierId: 'certainty_vip_guarantee',
        email: 'a@example.com',
        locale: 'en',
        consentNoGuarantee: true,
      }),
    )
    expect(badTier.status).toBe(400)

    // 3. honeypot -> 202 without persisting
    const botRes = await certaintyInquiryPost(
      makeCertaintyRequest({
        tierId: 'certainty_shortlist_report',
        email: 'bot@example.com',
        locale: 'en',
        consentNoGuarantee: true,
        website: 'http://bot.example',
      }),
    )
    expect(botRes.status).toBe(202)
    expect(await hoisted.ledgerOverride!.listCertaintyInquiries()).toHaveLength(0)

    // 4. XSS / javascript: payload in notes & targetTrackOrPrograms -> safely stored & HTML-escaped in email
    vi.stubEnv('RESEND_API_KEY', 're_test_probe')
    vi.stubEnv('RESEND_FROM', 'Atlas <noreply@atlas.example>')
    vi.stubEnv('CONTACT_RECIPIENT', 'team@atlas.example')

    let capturedResendBody: { html?: string; text?: string } | null = null
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string | URL | Request, init?: RequestInit) => {
        capturedResendBody = JSON.parse(String(init?.body ?? '{}')) as { html?: string; text?: string }
        return new Response(JSON.stringify({ id: 'msg_1' }), { status: 200 })
      }),
    )

    const xssPayload = '<script>alert("xss")</script> javascript:alert(1) <img onerror="alert(1)" src=x>'
    const xssRes = await certaintyInquiryPost(
      makeCertaintyRequest(
        {
          tierId: 'certainty_csc_review',
          email: 'xss-test@example.com',
          locale: 'en',
          targetTrackOrPrograms: 'javascript:alert(1) "Tsinghua"',
          notes: xssPayload,
          consentNoGuarantee: true,
        },
        { 'x-forwarded-for': '203.0.113.51' },
      ),
    )
    expect(xssRes.status).toBe(200)
    const sentEmail = capturedResendBody as { html?: string; text?: string } | null
    expect(sentEmail?.html).toBeDefined()
    expect(sentEmail?.html).not.toContain('<script>')
    expect(sentEmail?.html).not.toContain('<img')
    expect(sentEmail?.html).toContain('&lt;script&gt;')
    expect(sentEmail?.html).toContain('&quot;Tsinghua&quot;')

    // 5. NODE_ENV=production without STUDENT_WORKSPACE_SECRET -> 200 with emailEnc: null
    vi.stubEnv('RESEND_API_KEY', '')
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('VERCEL_ENV', '')
    vi.stubEnv('STUDENT_WORKSPACE_SECRET', '')

    const noSecretRes = await certaintyInquiryPost(
      makeCertaintyRequest(
        {
          tierId: 'certainty_shortlist_report',
          email: 'nosecret@example.com',
          locale: 'en',
          consentNoGuarantee: true,
        },
        { 'x-forwarded-for': '203.0.113.52' },
      ),
    )
    expect(noSecretRes.status).toBe(200)
    const entriesAfterNoSecret = await hoisted.ledgerOverride!.listCertaintyInquiries()
    expect(entriesAfterNoSecret[0]?.emailEnc).toBeNull()

    // 6. Concurrent bursts against MemoryDurableLedger -> 429 after limit (8) without crash
    const burstResponses = await Promise.all(
      Array.from({ length: 12 }, (_, idx) =>
        certaintyInquiryPost(
          makeCertaintyRequest(
            {
              tierId: 'certainty_consult_1v1',
              email: `burst-${idx}@example.com`,
              locale: 'en',
              consentNoGuarantee: true,
            },
            { 'x-forwarded-for': '203.0.113.53' },
          ),
        ),
      ),
    )
    const burstStatuses = burstResponses.map((r) => r.status)
    expect(burstStatuses.filter((s) => s === 200)).toHaveLength(8)
    expect(burstStatuses.filter((s) => s === 429)).toHaveLength(4)
    for (const limited of burstResponses.filter((r) => r.status === 429)) {
      expect(Number(limited.headers.get('Retry-After'))).toBeGreaterThanOrEqual(1)
    }

    // 7. Concurrent bursts against SqlDurableLedger (Turso HTTP mock) without crash
    hoisted.ledgerOverride = null
    vi.stubEnv('TURSO_DATABASE_URL', 'https://turso-mock.example')
    vi.stubEnv('TURSO_AUTH_TOKEN', 'turso-mock-token')
    const sqlInserted: unknown[] = []
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string | URL | Request, init?: RequestInit) => {
        const body = JSON.parse(String(init?.body ?? '{}')) as {
          requests?: Array<{ type: string; stmt?: { sql: string; args: Array<{ value?: string }> } }>
        }
        for (const req of body.requests ?? []) {
          if (req.stmt?.sql.includes('INSERT INTO certainty_inquiries')) {
            sqlInserted.push(req.stmt.args)
          }
        }
        return new Response(
          JSON.stringify({
            results: (body.requests ?? [])
              .filter((r) => r.type === 'execute')
              .map(() => ({
                type: 'ok',
                response: { result: { cols: [], rows: [], affected_row_count: 1 } },
              })),
          }),
          { status: 200 },
        )
      }),
    )

    const sqlLedger = getDurableLedger()
    expect(sqlLedger.kind).toBe('turso')
    const sqlBurst = await Promise.all(
      Array.from({ length: 12 }, (_, idx) =>
        certaintyInquiryPost(
          makeCertaintyRequest(
            {
              tierId: 'certainty_csc_coaching',
              email: `sqlburst-${idx}@example.com`,
              locale: 'en',
              consentNoGuarantee: true,
            },
            { 'x-forwarded-for': '203.0.113.54' },
          ),
        ),
      ),
    )
    expect(sqlBurst.filter((r) => r.status === 200)).toHaveLength(8)
    expect(sqlBurst.filter((r) => r.status === 429)).toHaveLength(4)
    expect(sqlInserted).toHaveLength(8)
  })

  it('GET /api/collections/csc-2027-deadlines/csv obeys RFC 4180, formula neutralization, and zero forbidden branding', async () => {
    expect(csvEscape('a,b"c\nd')).toBe('"a,b""c\nd"')
    expect(csvEscape('=SUM(A1,A2)')).toBe('"\'=SUM(A1,A2)"')
    expect(csvEscape('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)")
    expect(csvEscape('+1+1')).toBe("'+1+1")
    expect(csvEscape('-cmd')).toBe("'-cmd")
    expect(csvEscape('@SUM(1)')).toBe("'@SUM(1)")
    expect(csvEscape('\t=1')).toBe("'\t=1")
    expect(csvEscape('\r=1')).toBe('"\'\r=1"')

    const res = await cscCsvGet(new Request('https://studyinchinaatlas.com/api/collections/csc-2027-deadlines/csv'))
    expect(res.status).toBe(200)
    const csvText = await res.text()
    expect(csvText).not.toMatch(FORBIDDEN_BRANDING)

    const parsed = parseRfc4180Csv(csvText.trimEnd())
    expect(parsed.length).toBeGreaterThan(1)
    const headerLen = parsed[0]!.length
    expect(headerLen).toBe(12)
    for (const row of parsed.slice(1)) {
      expect(row).toHaveLength(headerLen)
      for (const cell of row) {
        expect(cell).not.toMatch(/^[=+\-@\t\r]/)
      }
    }
  }, 20_000)
})

describe('Gate 2 Probe 2: Match Pool & Explorer Edge Cases', () => {
  it('expandedStudentMatchCatalog handles empty/malformed tuition, non-HTTPS sourceUrl, >135 items, and keeps confirmedMatches strictly verified-only', () => {
    const data = deepFreeze(bundleSchema.parse({ sources, cities, universities, programs, scholarships, admissionCycles }))
    const baseFeed = thirdPartyDetails.programs as unknown as ThirdPartyProgram[]

    const edgeFeed: ThirdPartyProgram[] = [
      ...baseFeed,
      {
        id: 'edge-http-perfect',
        sourceId: 'src-edge-1',
        schoolId: 'edge-uni',
        schoolName: 'Edge University',
        provider: 'CUCAS',
        name: 'Computer Science Edge',
        sourceUrl: 'http://insecure.example/cs',
        fetchedAt: '2026-11-17T00:00:00Z',
        status: 'extracted',
        official: false,
        admissionYear: null,
        fields: { degree: 'Bachelor', language: 'English', tuition: '18000 CNY/year' },
      },
      {
        id: 'edge-js-xss',
        sourceId: 'src-edge-2',
        schoolId: 'edge-uni',
        schoolName: 'Edge University',
        provider: 'CUCAS',
        name: 'XSS Engineering',
        sourceUrl: 'javascript:alert(1)',
        fetchedAt: '2026-11-17T00:00:00Z',
        status: 'extracted',
        official: false,
        admissionYear: null,
        fields: { degree: 'Bachelor', language: 'English', tuition: '15000 CNY/year' },
      },
      {
        id: 'edge-malformed-tuition',
        sourceId: 'src-edge-3',
        schoolId: 'edge-uni',
        schoolName: 'Edge University',
        provider: 'SICAS',
        name: 'Applied Physics',
        sourceUrl: 'https://edge.sicas.cn/physics',
        fetchedAt: '2026-11-17T00:00:00Z',
        status: 'extracted',
        official: false,
        admissionYear: null,
        fields: { degree: 'Bachelor', language: 'English', tuition: 'TBD / 0 CNY/year / 10000-20000 CNY/year' },
      },
      {
        id: 'edge-empty-tuition-100pct',
        sourceId: 'src-edge-4',
        schoolId: 'edge-uni',
        schoolName: 'Edge University',
        provider: 'CUCAS',
        name: 'Software Engineering Perfect Signal',
        sourceUrl: 'https://edge.cucas.cn/se',
        fetchedAt: '2026-11-17T00:00:00Z',
        status: 'extracted',
        official: false,
        admissionYear: null,
        fields: { degree: 'Bachelor', language: 'English', tuition: 'RMB 18,000 Per Year' },
      },
    ]

    const catalog = expandedStudentMatchCatalog(data, edgeFeed, 'en', TODAY, 'edge-probe')
    expect(catalog.length).toBeGreaterThan(135)

    const httpRow = catalog.find((r) => r.id === 'edge-http-perfect')
    expect(httpRow).toBeDefined()
    expect(httpRow?.degree).toBeNull()
    expect(httpRow?.language).toBeNull()
    expect(httpRow?.budget).toBeNull()

    const jsRow = catalog.find((r) => r.id === 'edge-js-xss')
    expect(jsRow).toBeDefined()
    expect(jsRow?.degree).toBeNull()
    expect(jsRow?.budget).toBeNull()

    const malformedRow = catalog.find((r) => r.id === 'edge-malformed-tuition')
    expect(malformedRow?.budget).toBeNull()

    const perfectCollected = catalog.find((r) => r.id === 'edge-empty-tuition-100pct')!
    expect(perfectCollected.verificationTier).toBe('collected_third_party')
    expect(perfectCollected.budget?.value).toBe(18000)

    const matches = buildStudentMatches(
      { education: '', language: 'English', budget: '20000', intake: '', degree: 'bachelor', field: 'computing-data', focusKeywords: ['Perfect Signal'] },
      catalog,
    )
    expect(matches.confirmedMatches.every((m) => !m.row.verificationTier || m.row.verificationTier === 'verified')).toBe(true)
    expect(matches.confirmedMatches.some((m) => m.row.id === 'edge-empty-tuition-100pct')).toBe(false)
    expect(matches.needsVerification.some((m) => m.row.id === 'edge-empty-tuition-100pct')).toBe(true)

    const isolatedMatches = buildStudentMatches(
      { education: '', language: 'English', budget: '20000', intake: '', degree: 'bachelor', field: 'computing-data' },
      [perfectCollected],
    )
    expect(isolatedMatches.confirmedMatches).toHaveLength(0)
    expect(isolatedMatches.needsVerification).toHaveLength(1)
    expect(isolatedMatches.needsVerification[0]?.row.id).toBe('edge-empty-tuition-100pct')
  })

  it('queryUnifiedProgramData keeps partialItems empty unless narrowing filters are active and never mutates or duplicates items', () => {
    const data = deepFreeze(bundleSchema.parse({ sources, cities, universities, programs, scholarships, admissionCycles })) as DataBundle
    const feed = thirdPartyDetails.programs as unknown as ThirdPartyProgram[]
    const combined = combineProgramRecords(data, feed, TODAY, 'rev-probe')
    const beforeIds = combined.items.map((item) => ('collected' in item ? item.collected.id : item.program.id))

    for (const nonNarrowing of [
      {},
      { discipline: 'engineering', scholarship: 'linked' },
      { q: 'computer', qsRankMax: '100' },
    ]) {
      const res = queryUnifiedProgramData(
        data,
        feed,
        parseProgramCatalogFilters(nonNarrowing),
        TODAY,
        'rev-probe',
        combined,
      )
      expect(res.partialItems).toEqual([])
      expect(res.partialTotal).toBe(0)
    }

    // `degree` is now a narrowing filter: collected records still lacking degree evidence route to partialItems ("学位待核实" fallback)
    const feedWithUnknownDegree: ThirdPartyProgram[] = [
      ...feed,
      {
        id: 'sicas-missing-degree-probe',
        sourceId: 'missing-degree-probe',
        schoolId: 'sicas-probe',
        schoolName: 'Probe University',
        provider: 'SICAS',
        name: 'Applied Statistics',
        sourceUrl: 'https://probe.sicas.cn/stats',
        fetchedAt: '2026-11-17T00:00:00Z',
        status: 'extracted',
        official: false,
        admissionYear: null,
        fields: { language: 'English' },
      },
    ]
    const degreeFiltered = queryUnifiedProgramData(
      data,
      feedWithUnknownDegree,
      parseProgramCatalogFilters({ degree: 'master', language: 'English' }),
      TODAY,
      'rev-probe-deg',
    )
    expect(degreeFiltered.partialItems.some((item) => 'collected' in item && item.collected.id === 'sicas-missing-degree-probe')).toBe(true)
    expect(degreeFiltered.partialTotal).toBeGreaterThanOrEqual(degreeFiltered.partialItems.length)

    const narrowed = queryUnifiedProgramData(
      data,
      feed,
      parseProgramCatalogFilters({ tuition: 'under-20000', language: 'English' }),
      TODAY,
      'rev-probe',
      combined,
    )
    expect(narrowed.partialItems.length).toBeGreaterThan(0)
    expect(narrowed.partialTotal).toBeGreaterThanOrEqual(narrowed.partialItems.length)

    const primaryIds = new Set(narrowed.items.map((item) => ('collected' in item ? item.collected.id : item.program.id)))
    for (const pItem of narrowed.partialItems) {
      const pid = 'collected' in pItem ? pItem.collected.id : pItem.program.id
      expect(primaryIds.has(pid)).toBe(false)
    }

    const afterIds = combined.items.map((item) => ('collected' in item ? item.collected.id : item.program.id))
    expect(afterIds).toEqual(beforeIds)
  })
})

describe('Gate 2 Probe 3: Decision Tools & SEA English-Only Probes', () => {
  it('handles all parameter combinations and special inputs in decision helpers without missing i18n keys', () => {
    const citizenships: EligibilityCitizenship[] = ['foreign_passport', 'former_chinese_or_dual']
    const highestDegrees: EligibilityHighestDegree[] = ['high_school', 'bachelor', 'master']
    const targetDegrees: EligibilityTargetDegree[] = ['bachelor', 'master', 'doctorate', 'chinese_language']
    const langs: EligibilityLanguageProficiency[] = ['english_certified', 'english_pending', 'hsk_4', 'hsk_5_plus', 'hsk_below_4']
    const fundings: EligibilityFundingTrack[] = ['csc_full', 'provincial_or_uni', 'self_funded_budget', 'self_funded_flexible']

    for (const citizenship of citizenships) {
      for (const highestDegree of highestDegrees) {
        for (const targetDegree of targetDegrees) {
          for (const languageProficiency of langs) {
            for (const fundingTrack of fundings) {
              const res = evaluateEligibilitySelfCheck({
                citizenship,
                highestDegree,
                targetDegree,
                languageProficiency,
                fundingTrack,
              })
              expect(res.recommendedRoutes.length).toBeGreaterThan(0)
              for (const locale of launchLocales) {
                const copy = getToolsCopy(locale)
                expect(copy.eligibility.verdicts[res.verdict]).toBeDefined()
                for (const route of res.recommendedRoutes) {
                  expect(copy.eligibility.routeLabels[route]).toBeDefined()
                }
                for (const flag of res.flags) {
                  expect(copy.eligibility.flagLabels[flag]).toBeDefined()
                }
              }
            }
          }
        }
      }
    }

    // Special regex characters, empty query, Chinese name, and university match
    const specialQuery = evaluateAgencyTypeHelper({
      trackChoice: 'unsure',
      degreeLevel: 'master',
      countryOrRegion: 'other',
      universityQuery: '(.*+?^${}|[]\\)',
    })
    expect(specialQuery.matchedUniversities).toEqual([])

    const blankQuery = evaluateAgencyTypeHelper({
      trackChoice: 'type_b',
      degreeLevel: 'doctorate',
      countryOrRegion: 'indonesia',
      universityQuery: '   ',
    })
    expect(blankQuery.matchedUniversities.length).toBe(8)

    const zhMatch = evaluateAgencyTypeHelper({
      trackChoice: 'type_a',
      degreeLevel: 'bachelor',
      countryOrRegion: 'thailand',
      universityQuery: '清华大学',
    })
    expect(zhMatch.matchedUniversities[0]?.slug).toBe('tsinghua-university')

    const clusters: CscaMajorCluster[] = ['stem_engineering_cs', 'medicine_life_sciences', 'economics_business', 'humanities_arts_law']
    for (const majorCluster of clusters) {
      for (const teachingLanguage of ['English', 'Chinese'] as const) {
        for (const fundingTrack of ['csc_undergrad', 'self_funded_undergrad'] as const) {
          const csca = getCscaSubjectMapping({ majorCluster, teachingLanguage, fundingTrack })
          expect(csca.mandatorySubjects.length).toBeGreaterThan(0)
          expect(csca.electiveOrTrackSubjects.length).toBeGreaterThan(0)
          for (const locale of launchLocales) {
            const copy = getToolsCopy(locale)
            for (const s of [...csca.mandatorySubjects, ...csca.electiveOrTrackSubjects]) {
              expect(copy.csca.subjectLabels[s]).toBeDefined()
            }
          }
        }
      }
    }

    const hskDegrees: HskDegreeLevel[] = ['bachelor', 'master', 'doctorate']
    const hskLangs: HskTeachingLanguage[] = ['Chinese', 'English', 'Bilingual']
    const hskClusters: HskMajorCluster[] = ['stem_engineering_cs', 'medicine_mbbs', 'humanities_arts_law_business', 'chinese_language_tcsol']
    for (const degreeLevel of hskDegrees) {
      for (const teachingLanguage of hskLangs) {
        for (const majorCluster of hskClusters) {
          const hsk = getHskDualThreshold({ degreeLevel, teachingLanguage, majorCluster })
          for (const locale of launchLocales) {
            const copy = getToolsCopy(locale)
            expect(copy.hsk.notes[hsk.admissionThreshold.noteKey]).toBeDefined()
            expect(copy.hsk.notes[hsk.graduationThreshold.noteKey]).toBeDefined()
            expect(copy.hsk.warnings[hsk.warningKey]).toBeDefined()
          }
        }
      }
    }
  })

  it('publishes canonical English country pages and rejects unsupported locales and invalid slugs', async () => {
    for (const locale of ['zh', 'ru', 'de', 'fr', 'es', 'th', 'vi', 'id']) {
      await expect(seaMetadata({ params: Promise.resolve({ locale, slug: 'thailand' }) })).resolves.toEqual({})
      await expect(SeaCountryTrackPage({ params: Promise.resolve({ locale, slug: 'thailand' }) })).rejects.toThrow('NEXT_NOT_FOUND')
    }

    for (const slug of ['pakistan', 'malaysia']) {
      const metadata = await seaMetadata({ params: Promise.resolve({ locale: 'en', slug }) })
      expect(metadata.alternates?.canonical).toBe(`/en/countries/${slug}`)
      await expect(seaMetadata({ params: Promise.resolve({ locale: 'ru', slug }) })).resolves.toEqual({})
      await expect(SeaCountryTrackPage({ params: Promise.resolve({ locale: 'ru', slug }) })).rejects.toThrow('NEXT_NOT_FOUND')
    }

    for (const invalidSlug of ['not-a-country', '../etc', 'malaysia/extra', '']) {
      await expect(seaMetadata({ params: Promise.resolve({ locale: 'en', slug: invalidSlug }) })).resolves.toEqual({})
      await expect(SeaCountryTrackPage({ params: Promise.resolve({ locale: 'en', slug: invalidSlug }) })).rejects.toThrow('NEXT_NOT_FOUND')
    }
  })
})

describe('Gate 2 Probe 4: R4 Invariant Scan across git-changed & untracked files', () => {
  it('finds zero leaked raw secrets across all git-changed and untracked files', () => {
    const root = process.cwd()
    const rawList = execFileSync('git', ['status', '--porcelain'], { cwd: root, encoding: 'utf8' })
    const files = rawList
      .split(/\r?\n/)
      .filter(Boolean)
      .map((line) => line.slice(3).trim())
      .filter((rel) => rel && rel !== 'tests/unit/r4-challenger-regressions.test.ts' && existsSync(path.join(root, rel)) && !statSync(path.join(root, rel)).isDirectory())

    const secretPattern = /(?:sk_live_|sk_test_|re_[A-Za-z0-9]{12,}|Bearer\s+[A-Za-z0-9._-]{16,})/
    for (const rel of files) {
      if (rel.startsWith('tests/')) continue
      const content = readFileSync(path.join(root, rel), 'utf8')
      expect(content, `${rel} must not contain raw secret tokens`).not.toMatch(secretPattern)
    }
  })
})
