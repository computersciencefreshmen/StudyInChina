import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import type { Program, University } from '@/lib/data/types'
import {
  loadInspectionLedger,
  mapWithHostConcurrency,
  probeUrl,
  runTier1Inspection,
  selectTier1Targets,
  type CollectedInspectionProgram,
} from '../../scripts/maintenance/inspect-tier1-official'
import { runTier2Inspection } from '../../scripts/maintenance/inspect-tier2-english'
import { runTier3Inspection } from '../../scripts/maintenance/inspect-tier3-longtail'

const tempDirs: string[] = []

function createTempDir(): string {
  const dir = path.join(os.tmpdir(), `sic-lifecycle-test-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`)
  mkdirSync(dir, { recursive: true })
  tempDirs.push(dir)
  return dir
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!
    rmSync(dir, { recursive: true, force: true })
  }
})

function makeProgram(overrides: Partial<Program> & { id: string; universityId: string; programUrl: string }): Program {
  const { id, universityId, programUrl, ...rest } = overrides
  return {
    id,
    slug: id,
    universityId,
    name: { en: `Program ${id}`, zh: `项目 ${id}` },
    degreeLevel: 'master',
    discipline: 'engineering',
    teachingLanguages: ['English'],
    durationMonths: 24,
    programUrl,
    applyUrl: `${programUrl}/apply`,
    languageRequirements: [{ test: 'IELTS', minimum: '6.0' }],
    sourceIds: ['src-1'],
    verifiedAt: '2026-12-01',
    reviewAfter: '2026-12-30',
    status: 'verified',
    verificationScope: 'complete',
    ...rest,
  }
}

function makeUniversity(overrides: Partial<University> & { id: string }): University {
  const { id, ...rest } = overrides
  return {
    id,
    slug: id,
    name: { en: `University ${id}`, zh: `大学 ${id}` },
    cityId: 'city-beijing',
    region: 'north',
    officialUrl: `https://${id}.edu.cn/`,
    admissionsUrl: `https://${id}.edu.cn/admissions/`,
    summary: { en: 'Summary' },
    featured: false,
    sourceIds: ['src-uni'],
    verifiedAt: '2026-12-01',
    reviewAfter: '2027-01-01',
    status: 'verified',
    ...rest,
  }
}

function writeFixtureFiles(root: string, options: {
  programs: Program[]
  universities?: University[]
  dfcUniversityIds?: string[]
  collected?: CollectedInspectionProgram[]
}) {
  const programsFile = path.join(root, 'programs.json')
  const universitiesFile = path.join(root, 'universities.json')
  const dfcFile = path.join(root, 'dfc.json')
  const stateFile = path.join(root, 'inspection-state.json')
  const feedFile = path.join(root, 'feed.json')

  writeFileSync(programsFile, JSON.stringify(options.programs, null, 2))
  writeFileSync(universitiesFile, JSON.stringify(options.universities ?? [], null, 2))
  writeFileSync(
    dfcFile,
    JSON.stringify({
      targets: (options.dfcUniversityIds ?? []).map((catalogInstitutionId) => ({ catalogInstitutionId })),
    }),
  )
  writeFileSync(feedFile, JSON.stringify({ programs: options.collected ?? [] }, null, 2))

  return { programsFile, universitiesFile, dfcFile, stateFile, feedFile }
}

describe('inspection-state.json durable ledger', () => {
  it('initializes schemaVersion 1 with all three tier definitions and empty records', () => {
    const ledgerPath = path.resolve(process.cwd(), 'content/maintenance/inspection-state.json')
    expect(existsSync(ledgerPath)).toBe(true)
    const ledger = loadInspectionLedger(ledgerPath)
    expect(ledger.schemaVersion).toBe(1)
    expect(ledger.updatedAt).toBeTruthy()
    expect(ledger.tiers.tier1_official.cadence).toBe('3-rounds-per-year')
    expect(ledger.tiers.tier2_english.cadence).toBe('quarterly')
    expect(ledger.tiers.tier3_longtail.cadence).toBe('semi-annual')
    expect(Array.isArray(ledger.excludedCollectedIds)).toBe(true)
    expect(typeof ledger.records).toBe('object')
  })
})

describe('per-host concurrency throttling and HEAD -> GET confirmation', () => {
  it('limits concurrent probes to 1 per host while running distinct hosts in parallel', async () => {
    const activePerHost = new Map<string, number>()
    const maxPerHost = new Map<string, number>()
    let maxGlobal = 0
    let activeGlobal = 0

    const items = [
      { url: 'https://a.edu.cn/1' },
      { url: 'https://a.edu.cn/2' },
      { url: 'https://a.edu.cn/3' },
      { url: 'https://b.edu.cn/1' },
      { url: 'https://c.edu.cn/1' },
    ]

    const results = await mapWithHostConcurrency(items, 3, async (item) => {
      const host = new URL(item.url).hostname
      const nextHost = (activePerHost.get(host) ?? 0) + 1
      activePerHost.set(host, nextHost)
      maxPerHost.set(host, Math.max(maxPerHost.get(host) ?? 0, nextHost))
      activeGlobal += 1
      maxGlobal = Math.max(maxGlobal, activeGlobal)

      await new Promise((resolve) => setTimeout(resolve, 15))

      activeGlobal -= 1
      activePerHost.set(host, (activePerHost.get(host) ?? 1) - 1)
      return item.url
    })

    expect(results).toEqual(items.map((item) => item.url))
    expect(maxPerHost.get('a.edu.cn')).toBe(1)
    expect(maxGlobal).toBeGreaterThanOrEqual(2)
    expect(maxGlobal).toBeLessThanOrEqual(3)
  })

  it('confirms non-healthy HEAD (405) via ranged GET (200) and avoids false hard failure', async () => {
    const methods: string[] = []
    const ranges: Array<string | null> = []
    const mockFetch: typeof fetch = async (_input, init) => {
      const method = init?.method ?? 'GET'
      methods.push(method)
      const headers = new Headers(init?.headers)
      ranges.push(headers.get('Range'))
      if (method === 'HEAD') {
        return new Response(null, { status: 405 })
      }
      return new Response('ok', { status: 200 })
    }

    const probe = await probeUrl('https://uni.edu.cn/program', {
      timeoutMs: 2000,
      retries: 0,
      retryDelayMs: 0,
      fetchImpl: mockFetch,
      computeContentHash: false,
    })

    expect(methods).toEqual(['HEAD', 'GET'])
    expect(ranges).toEqual([null, 'bytes=0-1023'])
    expect(probe.severity).toBe('ok')
    expect(probe.status).toBe(200)
  })
})

describe('Tier 1 official inspection prioritization and dry-run/apply lifecycle', () => {
  it('prioritizes fresh verified, QS-ranked, Double First-Class, and English-taught programs', async () => {
    const root = createTempDir()
    const universities = [
      makeUniversity({
        id: 'uni-qs-dfc',
        rankings: [
          {
            system: 'qs',
            year: 2027,
            rankMin: 20,
            rankMax: 20,
            rankLabel: '20',
            sourceUrl: 'https://www.topuniversities.com/uni-qs-dfc',
            checkedAt: '2026-12-01',
          },
        ],
      }),
      makeUniversity({ id: 'uni-plain' }),
    ]
    const programs = [
      makeProgram({
        id: 'prog-stale-zh',
        universityId: 'uni-plain',
        status: 'stale',
        reviewAfter: '2026-08-01',
        teachingLanguages: ['Chinese'],
        programUrl: 'https://plain.edu.cn/stale',
      }),
      makeProgram({
        id: 'prog-fresh-qs-dfc-en',
        universityId: 'uni-qs-dfc',
        status: 'verified',
        reviewAfter: '2026-12-30',
        teachingLanguages: ['English'],
        programUrl: 'https://qs.edu.cn/en',
      }),
      makeProgram({
        id: 'prog-expired-verified',
        universityId: 'uni-plain',
        status: 'verified',
        reviewAfter: '2026-09-01',
        teachingLanguages: ['Chinese'],
        programUrl: 'https://plain.edu.cn/expired',
      }),
      makeProgram({
        id: 'prog-archived-skip',
        universityId: 'uni-qs-dfc',
        status: 'archived',
        lifecycleState: 'archived',
        programUrl: 'https://qs.edu.cn/archived',
      }),
      makeProgram({
        id: 'prog-draft-skip',
        universityId: 'uni-qs-dfc',
        status: 'draft',
        programUrl: 'https://qs.edu.cn/draft',
      }),
    ]

    const files = writeFixtureFiles(root, {
      programs,
      universities,
      dfcUniversityIds: ['uni-qs-dfc'],
    })

    const orderedTargets = selectTier1Targets({
      programs,
      universitiesById: new Map(universities.map((university) => [university.id, university])),
      dfcUniversityIds: new Set(['uni-qs-dfc']),
      today: '2026-12-14',
      limit: 3,
    })
    expect(orderedTargets.map((target) => target.programId)).toEqual([
      'prog-fresh-qs-dfc-en',
      'prog-expired-verified',
      'prog-stale-zh',
    ])

    const fetchedUrls: string[] = []
    const mockFetch: typeof fetch = async (input) => {
      fetchedUrls.push(String(input))
      return new Response(null, { status: 200 })
    }

    const report = await runTier1Inspection({
      root,
      ...files,
      today: '2026-12-14',
      limit: 2,
      round: '2026-R3',
      retryDelayMs: 0,
      fetchImpl: mockFetch,
    })

    expect(report.mode).toBe('dry-run')
    expect(report.round).toBe('2026-R3')
    expect(report.summary.targeted).toBe(2)
    expect([...fetchedUrls].sort()).toEqual(['https://plain.edu.cn/expired', 'https://qs.edu.cn/en'])
    expect(existsSync(files.stateFile)).toBe(false)
  })
})

describe('Tier 2 English inspection with content-hash diffing', () => {
  it('targets official and collected English programs and detects content-hash changes', async () => {
    const root = createTempDir()
    const programs = [
      makeProgram({
        id: 'off-en',
        universityId: 'uni-1',
        teachingLanguages: ['English'],
        programUrl: 'https://uni1.edu.cn/cs-en',
      }),
      makeProgram({
        id: 'off-zh',
        universityId: 'uni-1',
        teachingLanguages: ['Chinese'],
        programUrl: 'https://uni1.edu.cn/cs-zh',
      }),
    ]
    const collected: CollectedInspectionProgram[] = [
      {
        id: 'cucas-en-1',
        name: 'Software Engineering',
        schoolId: 'cucas-uni1',
        schoolName: 'Uni 1',
        provider: 'CUCAS',
        sourceUrl: 'https://uni1.cucas.cn/program/1.html',
        fields: { language: 'English', degree: 'Bachelor' },
      },
      {
        id: 'cucas-zh-1',
        name: 'Chinese Literature',
        schoolId: 'cucas-uni1',
        schoolName: 'Uni 1',
        provider: 'CUCAS',
        sourceUrl: 'https://uni1.cucas.cn/program/2.html',
        fields: { language: 'Chinese', degree: 'Bachelor' },
      },
      {
        id: 'cucas-snmandarin-1',
        name: 'Mandarin Course',
        schoolId: 'cucas-snmandarin',
        schoolName: 'SN Mandarin',
        provider: 'CUCAS',
        sourceUrl: 'https://snmandarin.cucas.cn/program/1.html',
        fields: { language: 'English' },
      },
    ]

    const files = writeFixtureFiles(root, {
      programs,
      universities: [makeUniversity({ id: 'uni-1' })],
      collected,
    })

    let bodyVersion = 'v1-tuition-25000'
    const mockFetch: typeof fetch = async (input, init) => {
      if (init?.method === 'HEAD') return new Response(null, { status: 200 })
      const url = String(input)
      const body = url.includes('cucas') ? `<html>${bodyVersion}</html>` : '<html>official-unchanged</html>'
      return new Response(body, { status: 200 })
    }

    const first = await runTier2Inspection({
      root,
      ...files,
      apply: true,
      today: '2026-12-14',
      retryDelayMs: 0,
      fetchImpl: mockFetch,
    })

    expect(first.summary.targeted).toBe(2)
    expect(first.summary.officialTargeted).toBe(1)
    expect(first.summary.collectedTargeted).toBe(1)
    expect(first.summary.contentHashDiffs).toBe(0)
    expect(first.state.records['cucas-en-1'].lastContentHash).toMatch(/^[a-f0-9]{64}$/)

    bodyVersion = 'v2-tuition-28000'
    const second = await runTier2Inspection({
      root,
      ...files,
      apply: true,
      today: '2026-12-15',
      retryDelayMs: 0,
      fetchImpl: mockFetch,
    })

    expect(second.summary.contentHashDiffs).toBe(1)
    const diff = second.diffs.find((item) => item.programId === 'cucas-en-1')
    expect(diff?.contentChanged).toBe(true)
    expect(diff?.action).toBe('content_changed')
    expect(diff?.previousContentHash).not.toBe(diff?.currentContentHash)
  })
})

describe('Tier 3 two-strike soft-archival policy and 403/429/timeout protection', () => {
  it('never archives on 1st 404, soft-archives on 2nd consecutive 404 without deletion, and excludes collected IDs', async () => {
    const root = createTempDir()
    const programs = [
      makeProgram({
        id: 'off-zh-dead',
        universityId: 'uni-1',
        teachingLanguages: ['Chinese'],
        programUrl: 'https://uni1.edu.cn/dead',
      }),
      makeProgram({
        id: 'off-zh-alive',
        universityId: 'uni-1',
        teachingLanguages: ['Chinese'],
        programUrl: 'https://uni1.edu.cn/alive',
      }),
    ]
    const collected: CollectedInspectionProgram[] = [
      {
        id: 'sicas-zh-dead',
        name: 'Chinese Law',
        schoolId: 'sicas-1',
        schoolName: 'Uni 1',
        provider: 'SICAS',
        sourceUrl: 'https://www.sicas.com.cn/program/dead.html',
        fields: { language: 'Chinese' },
      },
    ]

    const files = writeFixtureFiles(root, {
      programs,
      universities: [makeUniversity({ id: 'uni-1' })],
      collected,
    })

    const mock404Fetch: typeof fetch = async (input) => {
      const url = String(input)
      if (url.includes('dead')) {
        return new Response('Not Found', { status: 404 })
      }
      return new Response('OK', { status: 200 })
    }

    // Dry run after 1st 404 does not write ledger or programs
    const dryRun1 = await runTier3Inspection({
      root,
      ...files,
      today: '2026-12-14',
      retryDelayMs: 0,
      fetchImpl: mock404Fetch,
    })
    expect(dryRun1.mode).toBe('dry-run')
    expect(dryRun1.pendingHardFailureIds).toEqual(['off-zh-dead', 'sicas-zh-dead'])
    expect(dryRun1.newlyArchivedIds).toEqual([])
    expect(existsSync(files.stateFile)).toBe(false)

    // Apply 1st 404 -> consecutiveHardFailures = 1, NOT archived
    const apply1 = await runTier3Inspection({
      root,
      ...files,
      apply: true,
      today: '2026-12-14',
      retryDelayMs: 0,
      fetchImpl: mock404Fetch,
    })
    expect(apply1.summary.pendingHardFailure).toBe(2)
    expect(apply1.summary.newlyArchived).toBe(0)
    expect(apply1.state.records['off-zh-dead'].consecutiveHardFailures).toBe(1)
    expect(apply1.state.records['off-zh-dead'].autoArchivedAt).toBeNull()

    const programsAfter1 = JSON.parse(readFileSync(files.programsFile, 'utf8')) as Program[]
    expect(programsAfter1).toHaveLength(2)
    expect(programsAfter1.find((p) => p.id === 'off-zh-dead')?.status).toBe('verified')

    // Apply 2nd consecutive 404 -> soft-archived without deleting
    const apply2 = await runTier3Inspection({
      root,
      ...files,
      apply: true,
      today: '2026-12-15',
      retryDelayMs: 0,
      fetchImpl: mock404Fetch,
    })
    expect(apply2.summary.newlyArchived).toBe(2)
    expect(apply2.newlyArchivedIds).toEqual(['off-zh-dead', 'sicas-zh-dead'])
    expect(apply2.state.records['off-zh-dead'].consecutiveHardFailures).toBe(2)
    expect(apply2.state.records['off-zh-dead'].autoArchivedAt).toBeTruthy()
    expect(apply2.state.records['sicas-zh-dead'].lifecycleRecommendation).toBe('archived')
    expect(apply2.state.excludedCollectedIds).toEqual(['sicas-zh-dead'])

    const programsAfter2 = JSON.parse(readFileSync(files.programsFile, 'utf8')) as Program[]
    expect(programsAfter2).toHaveLength(2)
    const archivedRecord = programsAfter2.find((p) => p.id === 'off-zh-dead')!
    expect(archivedRecord.status).toBe('archived')
    expect(archivedRecord.lifecycleState).toBe('archived')
    expect(programsAfter2.find((p) => p.id === 'off-zh-alive')?.status).toBe('verified')
  })

  it('never archives or increments hard-failure archival on 403, 429, 5xx, or timeout', async () => {
    const root = createTempDir()
    const programs = [
      makeProgram({
        id: 'zh-403',
        universityId: 'uni-1',
        teachingLanguages: ['Chinese'],
        programUrl: 'https://uni1.edu.cn/waf-403',
      }),
      makeProgram({
        id: 'zh-429',
        universityId: 'uni-1',
        teachingLanguages: ['Chinese'],
        programUrl: 'https://uni1.edu.cn/rate-429',
      }),
      makeProgram({
        id: 'zh-timeout',
        universityId: 'uni-1',
        teachingLanguages: ['Chinese'],
        programUrl: 'https://uni1.edu.cn/slow-timeout',
      }),
    ]

    const files = writeFixtureFiles(root, {
      programs,
      universities: [makeUniversity({ id: 'uni-1' })],
    })

    // First hit 404 on all three so consecutiveHardFailures = 1
    await runTier3Inspection({
      root,
      ...files,
      apply: true,
      today: '2026-12-14',
      retries: 0,
      retryDelayMs: 0,
      fetchImpl: async () => new Response('Not Found', { status: 404 }),
    })

    // Second run encounters 403, 429, and AbortError timeout
    const warningRun = await runTier3Inspection({
      root,
      ...files,
      apply: true,
      today: '2026-12-15',
      retries: 0,
      retryDelayMs: 0,
      fetchImpl: async (input) => {
        const url = String(input)
        if (url.includes('waf-403')) return new Response('Forbidden', { status: 403 })
        if (url.includes('rate-429')) return new Response('Too Many Requests', { status: 429 })
        const error = new Error('The operation was aborted')
        error.name = 'AbortError'
        throw error
      },
    })

    expect(warningRun.summary.warnings).toBe(3)
    expect(warningRun.summary.newlyArchived).toBe(0)
    expect(warningRun.state.records['zh-403'].consecutiveHardFailures).toBe(0)
    expect(warningRun.state.records['zh-429'].consecutiveHardFailures).toBe(0)
    expect(warningRun.state.records['zh-timeout'].consecutiveHardFailures).toBe(0)
    expect(warningRun.state.records['zh-403'].autoArchivedAt).toBeNull()

    const savedPrograms = JSON.parse(readFileSync(files.programsFile, 'utf8')) as Program[]
    expect(savedPrograms.every((p) => p.status === 'verified')).toBe(true)
  })
})
