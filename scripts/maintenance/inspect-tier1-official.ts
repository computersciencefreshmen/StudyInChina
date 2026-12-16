import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'
import { getTodayDate } from '../../src/lib/data/freshness'
import type { Program, University } from '../../src/lib/data/types'
import { programWithdrawalReason } from '../../src/lib/program-publication-policy.mjs'

export const DEFAULT_TIMEOUT_MS = 10_000
export const DEFAULT_RETRIES = 2
export const DEFAULT_RETRY_DELAY_MS = 250
export const DEFAULT_CONCURRENCY = 6
export const DEFAULT_TIER1_LIMIT = 1500
export const MAX_HASH_BODY_BYTES = 2_000_000
export const HARD_FAILURE_ARCHIVE_THRESHOLD = 2
export const USER_AGENT =
  'StudyInChina-LifecycleInspection/1.0 (+https://github.com/computersciencefreshmen/StudyInChina)'

export type InspectionTierId = 'tier1_official' | 'tier2_english' | 'tier3_longtail'
export type ProbeSeverity = 'ok' | 'hard' | 'warning'
export type InspectionOutcome = 'ok' | 'hard_failure' | 'warning'

export type InspectionRecordState = {
  programId: string
  sourceKind: 'official' | 'collected'
  tier: InspectionTierId
  url: string
  consecutiveHardFailures: number
  lastHttpStatus: number | null
  lastCheckedAt: string | null
  lastOutcome: InspectionOutcome
  lastWarningReason: string | null
  lastContentHash: string | null
  autoArchivedAt: string | null
  lifecycleRecommendation: 'archived' | null
}

export type InspectionSummary = {
  targeted: number
  officialTargeted: number
  collectedTargeted: number
  uniqueUrlsChecked: number
  ok: number
  hardFailures: number
  warnings: number
  statusDiffs: number
  contentHashDiffs: number
  pendingHardFailure: number
  newlyArchived: number
  newlyArchivedOfficial: number
  newlyArchivedCollected: number
}

export type InspectionTierMeta = {
  cadence: string
  targetDescription: string
  lastRunAt: string | null
  lastDryRunAt: string | null
  lastAppliedAt: string | null
  lastRound: string | null
  lastSummary: InspectionSummary | null
}

export type InspectionStateLedger = {
  schemaVersion: 1
  updatedAt: string
  tiers: Record<InspectionTierId, InspectionTierMeta>
  excludedCollectedIds: string[]
  records: Record<string, InspectionRecordState>
}

export type CollectedInspectionProgram = {
  id: string
  name: string
  schoolId: string
  schoolName: string
  provider: string
  sourceUrl: string
  status?: string
  fields?: {
    language?: string
    degree?: string
  }
}

export type InspectionTarget = {
  programId: string
  sourceKind: 'official' | 'collected'
  title: string
  schoolName: string
  url: string
  priorityScore: number
  currentStatus?: string
  currentLifecycleState?: string
  needsRefresh?: boolean
  teachingLanguages?: string[]
}

export type ProbeResult = {
  url: string
  severity: ProbeSeverity
  method: 'HEAD' | 'GET'
  status: number | null
  finalUrl: string | null
  reason: string | null
  contentHash: string | null
  durationMs: number
  attempts: number
}

export type InspectionDiffItem = {
  programId: string
  sourceKind: 'official' | 'collected'
  title: string
  schoolName: string
  url: string
  previousStatus: number | null
  currentStatus: number | null
  previousOutcome: InspectionOutcome | null
  currentOutcome: InspectionOutcome
  previousConsecutiveHardFailures: number
  consecutiveHardFailures: number
  contentChanged: boolean
  previousContentHash: string | null
  currentContentHash: string | null
  action: 'none' | 'hard_failure_pending' | 'soft_archived' | 'recovered' | 'content_changed' | 'warning'
  reason: string | null
}

export type InspectionReport = {
  tier: InspectionTierId
  cadence: string
  round: string
  mode: 'dry-run' | 'apply'
  evaluatedAt: string
  today: string
  configuration: {
    limit: number | null
    timeoutMs: number
    retries: number
    concurrency: number
    perHostConcurrency: 1
    computeContentHash: boolean
    archiveThreshold: number
  }
  summary: InspectionSummary
  newlyArchivedIds: string[]
  pendingHardFailureIds: string[]
  diffs: InspectionDiffItem[]
  state: InspectionStateLedger
  markdown: string
}

export type BaseInspectionOptions = {
  root?: string
  apply?: boolean
  limit?: number
  round?: string
  today?: string
  now?: Date
  timeoutMs?: number
  retries?: number
  retryDelayMs?: number
  concurrency?: number
  programsFile?: string
  universitiesFile?: string
  dfcFile?: string
  stateFile?: string
  feedFile?: string
  feedGitRef?: string
  jsonPath?: string
  markdownPath?: string
  fetchImpl?: typeof fetch
  collectedPrograms?: CollectedInspectionProgram[]
}

type RequestAttemptResult = {
  kind: 'response' | 'timeout' | 'network'
  status: number | null
  finalUrl: string | null
  contentHash: string | null
  durationMs: number
  error?: string
}

type DoubleFirstClassTargets = {
  targets?: Array<{ catalogInstitutionId?: string }>
}

export function createDefaultInspectionLedger(updatedAt = '2026-12-14T00:00:00.000Z'): InspectionStateLedger {
  return {
    schemaVersion: 1,
    updatedAt,
    tiers: {
      tier1_official: {
        cadence: '3-rounds-per-year',
        targetDescription:
          'Top 1,000-2,000 official verified / prior-cycle programs prioritized by fresh verified, QS rank, Double First-Class, and English-taught',
        lastRunAt: null,
        lastDryRunAt: null,
        lastAppliedAt: null,
        lastRound: null,
        lastSummary: null,
      },
      tier2_english: {
        cadence: 'quarterly',
        targetDescription:
          'English-taught official and collected feed programs with HTTP and content-hash diff inspection',
        lastRunAt: null,
        lastDryRunAt: null,
        lastAppliedAt: null,
        lastRound: null,
        lastSummary: null,
      },
      tier3_longtail: {
        cadence: 'semi-annual',
        targetDescription:
          'Long-tail Chinese-taught official and collected feed programs with dead-link confirmation and 2-strike soft archival',
        lastRunAt: null,
        lastDryRunAt: null,
        lastAppliedAt: null,
        lastRound: null,
        lastSummary: null,
      },
    },
    excludedCollectedIds: [],
    records: {},
  }
}

export function loadInspectionLedger(stateFilePath: string): InspectionStateLedger {
  if (!existsSync(stateFilePath)) {
    return createDefaultInspectionLedger()
  }
  const parsed = JSON.parse(readFileSync(stateFilePath, 'utf8')) as Partial<InspectionStateLedger>
  const defaults = createDefaultInspectionLedger(parsed.updatedAt ?? '2026-12-14T00:00:00.000Z')
  return {
    schemaVersion: 1,
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : defaults.updatedAt,
    tiers: {
      tier1_official: { ...defaults.tiers.tier1_official, ...(parsed.tiers?.tier1_official ?? {}) },
      tier2_english: { ...defaults.tiers.tier2_english, ...(parsed.tiers?.tier2_english ?? {}) },
      tier3_longtail: { ...defaults.tiers.tier3_longtail, ...(parsed.tiers?.tier3_longtail ?? {}) },
    },
    excludedCollectedIds: Array.isArray(parsed.excludedCollectedIds)
      ? [...new Set(parsed.excludedCollectedIds.filter((id): id is string => typeof id === 'string'))].sort()
      : [],
    records: parsed.records && typeof parsed.records === 'object' ? structuredClone(parsed.records) : {},
  }
}

export function writeJsonAtomic(filePath: string, data: unknown): void {
  const absolutePath = path.resolve(filePath)
  mkdirSync(path.dirname(absolutePath), { recursive: true })
  writeFileSync(absolutePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
}

export function writeTextOutput(filePath: string, contents: string): void {
  const absolutePath = path.resolve(filePath)
  mkdirSync(path.dirname(absolutePath), { recursive: true })
  writeFileSync(absolutePath, contents, 'utf8')
}

export function isEnglishLanguageLabel(value: string | undefined | null): boolean {
  if (!value) return false
  return /\b(?:english|bilingual)\b|英文|双语/i.test(value)
}

export function isOfficialProgramActiveOrNeedsRefresh(program: Program): boolean {
  if (program.status === 'draft' || program.status === 'archived') return false
  if (program.lifecycleState === 'archived' || program.lifecycleState === 'withdrawn') return false
  if (programWithdrawalReason({
    id: program.id,
    name: program.name.en || program.name.zh || '',
    schoolId: program.universityId,
    provider: 'official',
  })) {
    return false
  }
  return Boolean(program.programUrl)
}

export function defaultTier1Round(today: string): string {
  const year = today.slice(0, 4)
  const month = Number.parseInt(today.slice(5, 7), 10)
  const roundNumber = month <= 4 ? 1 : month <= 8 ? 2 : 3
  return `${year}-R${roundNumber}`
}

export function defaultQuarterlyRound(today: string): string {
  const year = today.slice(0, 4)
  const month = Number.parseInt(today.slice(5, 7), 10)
  const quarter = Math.ceil(month / 3)
  return `${year}-Q${quarter}`
}

export function defaultSemiAnnualRound(today: string): string {
  const year = today.slice(0, 4)
  const month = Number.parseInt(today.slice(5, 7), 10)
  const half = month <= 6 ? 1 : 2
  return `${year}-H${half}`
}

function hostKeyForUrl(url: string): string {
  try {
    return new URL(url).hostname.toLowerCase() || '__invalid__'
  } catch {
    return '__invalid__'
  }
}

/**
 * Mirrors scripts/check-links.mjs `mapWithConcurrency`:
 * enforces per-host concurrency of 1 while allowing up to `concurrency`
 * distinct hosts in flight simultaneously.
 */
export async function mapWithHostConcurrency<T extends { url: string }, R>(
  items: ReadonlyArray<T>,
  concurrency: number,
  mapper: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  if (!Number.isInteger(concurrency) || concurrency < 1) {
    throw new Error('concurrency must be a positive integer')
  }
  if (items.length === 0) return []

  const results = new Array<R>(items.length)
  const groups = new Map<string, number[]>()
  items.forEach((item, index) => {
    const host = hostKeyForUrl(item.url)
    const queue = groups.get(host) ?? []
    queue.push(index)
    groups.set(host, queue)
  })

  const ready = [...groups.values()]
  const running = new Map<number[], Promise<{ queue: number[]; index: number; result: R }>>()

  while (ready.length > 0 || running.size > 0) {
    while (ready.length > 0 && running.size < concurrency) {
      const queue = ready.shift()!
      const index = queue.shift()!
      const task = Promise.resolve()
        .then(() => mapper(items[index], index))
        .then((result) => ({ queue, index, result }))
      running.set(queue, task)
    }
    const { queue, index, result } = await Promise.race(running.values())
    results[index] = result
    running.delete(queue)
    if (queue.length > 0) {
      ready.push(queue)
    }
  }

  return results
}

function delay(ms: number): Promise<void> {
  if (ms <= 0) return Promise.resolve()
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function shouldRetryAttempt(result: RequestAttemptResult): boolean {
  return (
    result.kind === 'timeout' ||
    result.kind === 'network' ||
    result.status === 429 ||
    (typeof result.status === 'number' && result.status >= 500)
  )
}

function isHealthyStatus(result: RequestAttemptResult): boolean {
  return (
    result.kind === 'response' &&
    typeof result.status === 'number' &&
    result.status >= 200 &&
    result.status < 400
  )
}

export function normalizeBodyForHash(body: string): string {
  return body.replace(/\r\n/g, '\n').replace(/[ \t]+/g, ' ').trim()
}

export function hashResponseBody(body: string): string {
  return createHash('sha256').update(normalizeBodyForHash(body)).digest('hex')
}

async function readBoundedText(response: Response, maxBytes: number): Promise<string> {
  if (!response.body) {
    const text = await response.text()
    return text.slice(0, maxBytes)
  }
  const reader = response.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (!value) continue
      const remaining = maxBytes - total
      if (remaining <= 0) {
        await reader.cancel().catch(() => undefined)
        break
      }
      if (value.byteLength > remaining) {
        chunks.push(value.subarray(0, remaining))
        total += remaining
        await reader.cancel().catch(() => undefined)
        break
      }
      chunks.push(value)
      total += value.byteLength
    }
  } finally {
    reader.releaseLock()
  }
  return Buffer.concat(chunks).toString('utf8')
}

async function requestOnce(
  url: string,
  method: 'HEAD' | 'GET',
  timeoutMs: number,
  fetchImpl: typeof fetch,
  needBody: boolean,
): Promise<RequestAttemptResult> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  const startedAt = Date.now()

  try {
    const headers: Record<string, string> = {
      Accept: '*/*',
      'User-Agent': USER_AGENT,
    }
    if (method === 'GET' && !needBody) {
      headers.Range = 'bytes=0-1023'
    }

    const response = await fetchImpl(url, {
      method,
      headers,
      redirect: 'follow',
      signal: controller.signal,
    })

    let contentHash: string | null = null
    if (method === 'GET' && needBody && response.status >= 200 && response.status < 400) {
      const text = await readBoundedText(response, MAX_HASH_BODY_BYTES)
      contentHash = hashResponseBody(text)
    } else if (method === 'GET' && response.body) {
      void response.body.cancel().catch(() => undefined)
    }

    return {
      kind: 'response',
      status: response.status,
      finalUrl: response.url || url,
      contentHash,
      durationMs: Date.now() - startedAt,
    }
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'AbortError'
    const message = error instanceof Error ? error.message : String(error)
    return {
      kind: timedOut ? 'timeout' : 'network',
      status: null,
      finalUrl: null,
      contentHash: null,
      durationMs: Date.now() - startedAt,
      error: timedOut ? `Timed out after ${timeoutMs} ms` : message,
    }
  } finally {
    clearTimeout(timer)
  }
}

async function requestWithRetries(
  url: string,
  method: 'HEAD' | 'GET',
  options: { timeoutMs: number; retries: number; retryDelayMs: number; fetchImpl: typeof fetch; needBody: boolean },
): Promise<{ result: RequestAttemptResult; attempts: number }> {
  let attempts = 0
  for (let attempt = 0; attempt <= options.retries; attempt += 1) {
    attempts += 1
    const result = await requestOnce(url, method, options.timeoutMs, options.fetchImpl, options.needBody)
    if (!shouldRetryAttempt(result) || attempt === options.retries) {
      return { result, attempts }
    }
    await delay(options.retryDelayMs * 2 ** attempt)
  }
  throw new Error('Unreachable retry state')
}

function describeWarning(result: RequestAttemptResult): string {
  if (result.kind === 'timeout') {
    return result.error ?? 'Request timed out'
  }
  if (result.kind === 'network') {
    return `Network error: ${result.error ?? 'unknown'}`
  }
  if (result.status === 403) {
    return 'HTTP 403; official site may block automated checks'
  }
  if (result.status === 429) {
    return 'HTTP 429; official site rate-limited the check'
  }
  return `HTTP ${result.status}; verify manually`
}

export async function probeUrl(
  url: string,
  options: {
    timeoutMs: number
    retries: number
    retryDelayMs: number
    fetchImpl: typeof fetch
    computeContentHash: boolean
  },
): Promise<ProbeResult> {
  const startedAt = Date.now()
  let parsedUrl: URL | null = null
  try {
    parsedUrl = new URL(url)
  } catch {
    parsedUrl = null
  }
  if (!parsedUrl || (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:')) {
    return {
      url,
      severity: 'warning',
      method: 'HEAD',
      status: null,
      finalUrl: null,
      reason: 'Invalid HTTP(S) URL',
      contentHash: null,
      durationMs: 0,
      attempts: 0,
    }
  }

  const head = await requestWithRetries(url, 'HEAD', {
    timeoutMs: options.timeoutMs,
    retries: options.retries,
    retryDelayMs: options.retryDelayMs,
    fetchImpl: options.fetchImpl,
    needBody: false,
  })

  if (isHealthyStatus(head.result) && !options.computeContentHash) {
    return {
      url,
      severity: 'ok',
      method: 'HEAD',
      status: head.result.status,
      finalUrl: head.result.finalUrl,
      reason: null,
      contentHash: null,
      durationMs: Date.now() - startedAt,
      attempts: head.attempts,
    }
  }

  // Always confirm non-healthy HEAD with GET (or fetch full body when hashing content).
  const get = await requestWithRetries(url, 'GET', {
    timeoutMs: options.timeoutMs,
    retries: options.retries,
    retryDelayMs: options.retryDelayMs,
    fetchImpl: options.fetchImpl,
    needBody: options.computeContentHash,
  })

  const totalAttempts = head.attempts + get.attempts
  if (isHealthyStatus(get.result)) {
    return {
      url,
      severity: 'ok',
      method: 'GET',
      status: get.result.status,
      finalUrl: get.result.finalUrl,
      reason: null,
      contentHash: get.result.contentHash,
      durationMs: Date.now() - startedAt,
      attempts: totalAttempts,
    }
  }

  const isHardFailure =
    get.result.kind === 'response' && (get.result.status === 404 || get.result.status === 410)

  return {
    url,
    severity: isHardFailure ? 'hard' : 'warning',
    method: 'GET',
    status: get.result.status,
    finalUrl: get.result.finalUrl,
    reason: isHardFailure
      ? `Confirmed HTTP ${get.result.status} after HEAD and GET`
      : describeWarning(get.result),
    contentHash: null,
    durationMs: Date.now() - startedAt,
    attempts: totalAttempts,
  }
}

export function loadOfficialProgramsAndUniversities(options: {
  root: string
  programsFile?: string
  universitiesFile?: string
  dfcFile?: string
}): {
  programsPath: string
  programs: Program[]
  universitiesById: Map<string, University>
  dfcUniversityIds: Set<string>
} {
  const programsPath = path.resolve(options.root, options.programsFile ?? 'content/data/programs.json')
  const universitiesPath = path.resolve(options.root, options.universitiesFile ?? 'content/data/universities.json')
  const dfcPath = path.resolve(
    options.root,
    options.dfcFile ?? 'content/source-manifests/double-first-class/targets.v1.json',
  )

  const programs = JSON.parse(readFileSync(programsPath, 'utf8')) as Program[]
  const universities = existsSync(universitiesPath)
    ? (JSON.parse(readFileSync(universitiesPath, 'utf8')) as University[])
    : []
  const dfcData = existsSync(dfcPath)
    ? (JSON.parse(readFileSync(dfcPath, 'utf8')) as DoubleFirstClassTargets)
    : { targets: [] }

  const universitiesById = new Map(universities.map((university) => [university.id, university]))
  const dfcUniversityIds = new Set(
    (dfcData.targets ?? [])
      .map((target) => target.catalogInstitutionId)
      .filter((id): id is string => typeof id === 'string' && id.length > 0),
  )

  return { programsPath, programs, universitiesById, dfcUniversityIds }
}

function batchGitJson(repoDir: string, specs: string[]): unknown[] {
  if (specs.length === 0) return []
  const input = `${specs.join('\n')}\n`
  const res = spawnSync('git', ['-C', repoDir, 'cat-file', '--batch'], {
    input,
    maxBuffer: 256 * 1024 * 1024,
  })
  if (res.status !== 0) {
    throw new Error(`git_cat_file_failed:${res.stderr?.toString('utf8') || String(res.status)}`)
  }
  const buf = res.stdout
  const out: unknown[] = []
  let offset = 0
  for (let index = 0; index < specs.length; index += 1) {
    const newline = buf.indexOf(10, offset)
    if (newline < 0) throw new Error(`git_cat_file_truncated:${specs[index]}`)
    const header = buf.subarray(offset, newline).toString('utf8')
    offset = newline + 1
    if (header.endsWith(' missing')) throw new Error(`git_object_missing:${specs[index]}`)
    const size = Number.parseInt(header.split(' ')[2] ?? '', 10)
    const body = buf.subarray(offset, offset + size).toString('utf8')
    offset += size + 1
    out.push(JSON.parse(body))
  }
  return out
}

export function loadCollectedFeedPrograms(options: {
  root: string
  feedFile?: string
  feedGitRef?: string
  collectedPrograms?: CollectedInspectionProgram[]
}): CollectedInspectionProgram[] {
  let rawPrograms: CollectedInspectionProgram[] = []

  if (options.collectedPrograms) {
    rawPrograms = options.collectedPrograms
  } else if (options.feedGitRef) {
    const repoRoot = path.resolve(options.root)
    const manifest = JSON.parse(
      execFileSync('git', ['-C', repoRoot, 'show', `${options.feedGitRef}:manifest.json`], {
        maxBuffer: 20 * 1024 * 1024,
        encoding: 'utf8',
      }),
    ) as {
      indexShards?: Array<{ path: string }>
      publication?: { indexShards?: Array<{ path: string }> }
    }
    const shardsMeta = manifest.publication?.indexShards ?? manifest.indexShards ?? []
    const shards = batchGitJson(
      repoRoot,
      shardsMeta.map((shard) => `${options.feedGitRef}:${shard.path}`),
    ) as Array<{ programs?: CollectedInspectionProgram[] }>
    for (const shard of shards) {
      for (const row of shard.programs ?? []) {
        if (row.status === 'extracted') {
          rawPrograms.push(row)
        }
      }
    }
  } else {
    const feedPath = path.resolve(options.root, options.feedFile ?? 'content/third-party/details.json')
    if (existsSync(feedPath)) {
      const parsed = JSON.parse(readFileSync(feedPath, 'utf8')) as
        | CollectedInspectionProgram[]
        | { programs?: CollectedInspectionProgram[] }
      rawPrograms = Array.isArray(parsed) ? parsed : (parsed.programs ?? [])
    }
  }

  return rawPrograms.filter(
    (record) =>
      Boolean(record?.id) &&
      Boolean(record?.sourceUrl) &&
      !programWithdrawalReason({
        id: record.id,
        name: record.name,
        schoolId: record.schoolId,
        schoolName: record.schoolName,
        provider: record.provider,
      }),
  )
}

export function scoreTier1OfficialProgram(
  program: Program,
  university: University | undefined,
  dfcUniversityIds: ReadonlySet<string>,
  today: string,
): number {
  let score = 0
  if (program.status === 'verified' && program.reviewAfter >= today) {
    score += 1000
  } else if (program.status === 'verified') {
    score += 600
  } else if (program.status === 'stale') {
    score += 300
  }

  const qsRanking = university?.rankings?.find((ranking) => ranking.system === 'qs')
  if (qsRanking) {
    score += 200
    score += Math.max(0, 100 - Math.floor(qsRanking.rankMin / 20))
  }

  if (dfcUniversityIds.has(program.universityId)) {
    score += 150
  }

  if ((program.teachingLanguages ?? []).some((language) => isEnglishLanguageLabel(language))) {
    score += 100
  }

  if (program.verificationScope === 'complete') {
    score += 50
  } else if (program.verificationScope === 'facts') {
    score += 25
  }

  return score
}

export function selectTier1Targets(options: {
  programs: ReadonlyArray<Program>
  universitiesById: ReadonlyMap<string, University>
  dfcUniversityIds: ReadonlySet<string>
  today: string
  limit?: number
}): InspectionTarget[] {
  const candidates: InspectionTarget[] = []
  for (const program of options.programs) {
    if (!isOfficialProgramActiveOrNeedsRefresh(program)) continue
    const university = options.universitiesById.get(program.universityId)
    candidates.push({
      programId: program.id,
      sourceKind: 'official',
      title: program.name.en || program.name.zh || program.slug,
      schoolName: university?.name.en || university?.name.zh || program.universityId,
      url: program.programUrl,
      priorityScore: scoreTier1OfficialProgram(program, university, options.dfcUniversityIds, options.today),
      currentStatus: program.status,
      currentLifecycleState: program.lifecycleState,
      needsRefresh: program.reviewAfter < options.today || program.status === 'stale',
      teachingLanguages: program.teachingLanguages,
    })
  }

  candidates.sort((left, right) =>
    right.priorityScore - left.priorityScore || left.programId.localeCompare(right.programId),
  )

  const limit = options.limit ?? DEFAULT_TIER1_LIMIT
  return limit > 0 ? candidates.slice(0, limit) : candidates
}

function markdownCell(value: unknown): string {
  return String(value ?? '—').replaceAll('|', '\\|').replaceAll('\n', ' ')
}

export function renderInspectionMarkdown(report: Omit<InspectionReport, 'markdown'>): string {
  const archivedRows = report.diffs.filter((diff) => diff.action === 'soft_archived')
  const pendingRows = report.diffs.filter((diff) => diff.action === 'hard_failure_pending')
  const changedRows = report.diffs.filter((diff) => diff.action === 'content_changed')
  const warningRows = report.diffs.filter((diff) => diff.action === 'warning')

  const renderSection = (title: string, rows: InspectionDiffItem[]): string => {
    if (rows.length === 0) return `## ${title}\n\n_None._\n`
    const tableRows = rows.slice(0, 100).map(
      (item) =>
        `| ${markdownCell(item.programId)} | ${markdownCell(item.sourceKind)} | ${markdownCell(item.previousStatus)} -> ${markdownCell(item.currentStatus)} | ${item.consecutiveHardFailures} | ${markdownCell(item.reason ?? (item.contentChanged ? 'content hash changed' : item.action))} |`,
    )
    if (rows.length > 100) {
      tableRows.push(`\n_Showing 100 of ${rows.length} rows. See JSON report for full list._`)
    }
    return [
      `## ${title}`,
      '',
      '| Program ID | Source | HTTP Status | Consecutive 404/410 | Detail |',
      '| --- | --- | --- | ---: | --- |',
      ...tableRows,
      '',
    ].join('\n')
  }

  return [
    `# Lifecycle Inspection Report (${report.tier})`,
    '',
    `- **Cadence:** ${report.cadence}`,
    `- **Round:** ${report.round}`,
    `- **Mode:** ${report.mode}`,
    `- **Evaluated At:** ${report.evaluatedAt}`,
    `- **Catalog Date:** ${report.today}`,
    '',
    '| Targeted | Official | Collected | Unique URLs | Healthy | Hard Failures (404/410) | Warnings (403/429/timeout) | Content Diffs | Newly Soft-Archived |',
    '| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    `| ${report.summary.targeted} | ${report.summary.officialTargeted} | ${report.summary.collectedTargeted} | ${report.summary.uniqueUrlsChecked} | ${report.summary.ok} | ${report.summary.hardFailures} | ${report.summary.warnings} | ${report.summary.contentHashDiffs} | ${report.summary.newlyArchived} |`,
    '',
    renderSection('Soft-Archived (2+ consecutive 404/410)', archivedRows),
    renderSection('Pending Hard Failures (1st confirmed 404/410 — NOT archived)', pendingRows),
    renderSection('Content Hash Diffs', changedRows),
    renderSection('Warnings (403 / 429 / 5xx / timeout — never archived)', warningRows),
  ].join('\n')
}

export async function executeTierInspection(params: {
  tier: InspectionTierId
  cadence: string
  round: string
  computeContentHash: boolean
  targets: InspectionTarget[]
  programsPath: string
  programs: Program[]
  options: BaseInspectionOptions
}): Promise<InspectionReport> {
  const root = params.options.root ?? process.cwd()
  const apply = params.options.apply === true
  const now = params.options.now ?? new Date()
  const nowIso = now.toISOString()
  const today = params.options.today ?? getTodayDate(now)
  const timeoutMs = params.options.timeoutMs ?? DEFAULT_TIMEOUT_MS
  const retries = params.options.retries ?? DEFAULT_RETRIES
  const retryDelayMs = params.options.retryDelayMs ?? DEFAULT_RETRY_DELAY_MS
  const concurrency = params.options.concurrency ?? DEFAULT_CONCURRENCY
  const fetchImpl = params.options.fetchImpl ?? fetch
  const statePath = path.resolve(root, params.options.stateFile ?? 'content/maintenance/inspection-state.json')

  const ledger = loadInspectionLedger(statePath)
  const excludedCollected = new Set(ledger.excludedCollectedIds)

  const uniqueUrls = [...new Set(params.targets.map((target) => target.url))].sort()
  const urlItems = uniqueUrls.map((url) => ({ url }))
  const probeResults = await mapWithHostConcurrency(urlItems, concurrency, (item) =>
    probeUrl(item.url, {
      timeoutMs,
      retries,
      retryDelayMs,
      fetchImpl,
      computeContentHash: params.computeContentHash,
    }),
  )
  const probeByUrl = new Map(probeResults.map((result) => [result.url, result]))

  const programIndexById = new Map(params.programs.map((program, index) => [program.id, index]))
  const updatedPrograms = apply ? structuredClone(params.programs) : params.programs

  const diffs: InspectionDiffItem[] = []
  const newlyArchivedIds: string[] = []
  const pendingHardFailureIds: string[] = []

  let okCount = 0
  let hardFailureCount = 0
  let warningCount = 0
  let statusDiffs = 0
  let contentHashDiffs = 0
  let newlyArchivedOfficial = 0
  let newlyArchivedCollected = 0

  for (const target of params.targets) {
    const probe = probeByUrl.get(target.url)
    if (!probe) continue

    const prev = ledger.records[target.programId]
    const prevConsecutive = prev?.consecutiveHardFailures ?? 0
    const prevStatus = prev?.lastHttpStatus ?? null
    const prevOutcome = prev?.lastOutcome ?? null
    const prevHash = prev?.lastContentHash ?? null

    let nextConsecutive = 0
    let currentOutcome: InspectionOutcome = 'ok'
    let contentChanged = false
    let nextHash = prevHash
    let autoArchivedAt = prev?.autoArchivedAt ?? null
    let lifecycleRecommendation: 'archived' | null = prev?.lifecycleRecommendation ?? null
    let action: InspectionDiffItem['action'] = 'none'

    if (probe.severity === 'ok') {
      okCount += 1
      currentOutcome = 'ok'
      nextConsecutive = 0
      if (probe.contentHash) {
        contentChanged = Boolean(prevHash && prevHash !== probe.contentHash)
        nextHash = probe.contentHash
      }
      if (prevConsecutive > 0 || prevOutcome === 'hard_failure') {
        action = 'recovered'
      } else if (contentChanged) {
        action = 'content_changed'
      }
    } else if (probe.severity === 'hard') {
      hardFailureCount += 1
      currentOutcome = 'hard_failure'
      nextConsecutive = prevConsecutive + 1
      if (nextConsecutive >= HARD_FAILURE_ARCHIVE_THRESHOLD) {
        const alreadyArchived =
          Boolean(prev?.autoArchivedAt) ||
          target.currentStatus === 'archived' ||
          target.currentLifecycleState === 'archived'
        autoArchivedAt = prev?.autoArchivedAt ?? nowIso
        if (!alreadyArchived) {
          newlyArchivedIds.push(target.programId)
          if (target.sourceKind === 'official') {
            newlyArchivedOfficial += 1
            const idx = programIndexById.get(target.programId)
            if (apply && idx !== undefined) {
              updatedPrograms[idx].status = 'archived'
              updatedPrograms[idx].lifecycleState = 'archived'
            }
          } else {
            newlyArchivedCollected += 1
          }
        }
        if (target.sourceKind === 'collected') {
          lifecycleRecommendation = 'archived'
          excludedCollected.add(target.programId)
        }
        action = 'soft_archived'
      } else {
        pendingHardFailureIds.push(target.programId)
        action = 'hard_failure_pending'
      }
    } else {
      // Warning: 403, 429, 5xx, timeout, or network error.
      // Never increment hard-failure archival; reset consecutive counter so
      // archival requires uninterrupted consecutive 404/410 confirmations.
      warningCount += 1
      currentOutcome = 'warning'
      nextConsecutive = 0
      action = 'warning'
    }

    if (prevStatus !== probe.status && (prevStatus !== null || probe.severity !== 'ok')) {
      statusDiffs += 1
    }
    if (contentChanged) {
      contentHashDiffs += 1
    }

    ledger.records[target.programId] = {
      programId: target.programId,
      sourceKind: target.sourceKind,
      tier: params.tier,
      url: target.url,
      consecutiveHardFailures: nextConsecutive,
      lastHttpStatus: probe.status,
      lastCheckedAt: nowIso,
      lastOutcome: currentOutcome,
      lastWarningReason: probe.severity === 'warning' ? probe.reason : null,
      lastContentHash: nextHash,
      autoArchivedAt,
      lifecycleRecommendation,
    }

    if (action !== 'none' || (prevStatus !== null && prevStatus !== probe.status)) {
      diffs.push({
        programId: target.programId,
        sourceKind: target.sourceKind,
        title: target.title,
        schoolName: target.schoolName,
        url: target.url,
        previousStatus: prevStatus,
        currentStatus: probe.status,
        previousOutcome: prevOutcome,
        currentOutcome,
        previousConsecutiveHardFailures: prevConsecutive,
        consecutiveHardFailures: nextConsecutive,
        contentChanged,
        previousContentHash: prevHash,
        currentContentHash: nextHash,
        action,
        reason: probe.reason,
      })
    }
  }

  const summary: InspectionSummary = {
    targeted: params.targets.length,
    officialTargeted: params.targets.filter((target) => target.sourceKind === 'official').length,
    collectedTargeted: params.targets.filter((target) => target.sourceKind === 'collected').length,
    uniqueUrlsChecked: uniqueUrls.length,
    ok: okCount,
    hardFailures: hardFailureCount,
    warnings: warningCount,
    statusDiffs,
    contentHashDiffs,
    pendingHardFailure: pendingHardFailureIds.length,
    newlyArchived: newlyArchivedIds.length,
    newlyArchivedOfficial,
    newlyArchivedCollected,
  }

  ledger.updatedAt = nowIso
  ledger.excludedCollectedIds = [...excludedCollected].sort()
  ledger.tiers[params.tier] = {
    ...ledger.tiers[params.tier],
    cadence: params.cadence,
    lastRunAt: nowIso,
    lastDryRunAt: apply ? ledger.tiers[params.tier].lastDryRunAt : nowIso,
    lastAppliedAt: apply ? nowIso : ledger.tiers[params.tier].lastAppliedAt,
    lastRound: params.round,
    lastSummary: summary,
  }

  if (apply) {
    writeJsonAtomic(statePath, ledger)
    if (newlyArchivedOfficial > 0 && existsSync(params.programsPath)) {
      writeJsonAtomic(params.programsPath, updatedPrograms)
    }
  }

  const baseReport: Omit<InspectionReport, 'markdown'> = {
    tier: params.tier,
    cadence: params.cadence,
    round: params.round,
    mode: apply ? 'apply' : 'dry-run',
    evaluatedAt: nowIso,
    today,
    configuration: {
      limit: params.options.limit ?? null,
      timeoutMs,
      retries,
      concurrency,
      perHostConcurrency: 1,
      computeContentHash: params.computeContentHash,
      archiveThreshold: HARD_FAILURE_ARCHIVE_THRESHOLD,
    },
    summary,
    newlyArchivedIds,
    pendingHardFailureIds,
    diffs,
    state: ledger,
  }

  const report: InspectionReport = {
    ...baseReport,
    markdown: renderInspectionMarkdown(baseReport),
  }

  if (params.options.jsonPath) {
    writeJsonAtomic(params.options.jsonPath, report)
  }
  if (params.options.markdownPath) {
    writeTextOutput(params.options.markdownPath, `${report.markdown}\n`)
  }

  return report
}

export async function runTier1Inspection(options: BaseInspectionOptions = {}): Promise<InspectionReport> {
  const root = options.root ?? process.cwd()
  const now = options.now ?? new Date()
  const today = options.today ?? getTodayDate(now)
  const round = options.round ?? defaultTier1Round(today)

  const { programsPath, programs, universitiesById, dfcUniversityIds } = loadOfficialProgramsAndUniversities({
    root,
    programsFile: options.programsFile,
    universitiesFile: options.universitiesFile,
    dfcFile: options.dfcFile,
  })

  const targets = selectTier1Targets({
    programs,
    universitiesById,
    dfcUniversityIds,
    today,
    limit: options.limit ?? DEFAULT_TIER1_LIMIT,
  })

  return executeTierInspection({
    tier: 'tier1_official',
    cadence: '3-rounds-per-year',
    round,
    computeContentHash: false,
    targets,
    programsPath,
    programs,
    options: {
      ...options,
      root,
      today,
      now,
      limit: options.limit ?? DEFAULT_TIER1_LIMIT,
    },
  })
}

export function parseInspectionCliArgs(
  argv: string[],
  defaults: { defaultLimit?: number; scriptName: string; description: string },
): BaseInspectionOptions {
  const options: BaseInspectionOptions = {
    apply: false,
    limit: defaults.defaultLimit,
  }

  const usage = () => `Usage: tsx scripts/maintenance/${defaults.scriptName} [options]

${defaults.description}

Options:
  --dry-run                   Simulate inspection without writing ledger or data files (default)
  --apply                     Persist inspection-state.json (and soft-archive >=2 consecutive 404/410s)
  --limit <count>             Maximum programs to inspect${defaults.defaultLimit ? ` (default: ${defaults.defaultLimit})` : ''}
  --round <label>             Inspection cycle/round identifier (e.g. 2026-R1, 2026-Q4)
  --today <YYYY-MM-DD>        Override evaluation calendar date
  --state-file <path>         Path to inspection-state.json
  --programs-file <path>      Path to programs.json
  --universities-file <path>  Path to universities.json
  --dfc-file <path>           Path to Double First-Class registry JSON
  --feed-file <path>          Path to collected feed JSON (Tier 2/3)
  --feed-git-ref <ref>        Git ref for collected feed (e.g. origin/catalog-program-feed)
  --json <path>               Write JSON report to file
  --markdown <path>           Write Markdown report to file
  --timeout <ms>              Per-request HTTP timeout (default: ${DEFAULT_TIMEOUT_MS})
  --retries <count>           Retries for 429/5xx/timeout (default: ${DEFAULT_RETRIES})
  --concurrency <count>       Max concurrent hosts (default: ${DEFAULT_CONCURRENCY}, always 1/host)
  --help                      Show this help
`

  const parsePositiveInt = (raw: string, flag: string, allowZero = false): number => {
    const parsed = Number.parseInt(raw, 10)
    const min = allowZero ? 0 : 1
    if (!Number.isInteger(parsed) || parsed < min) {
      throw new Error(`${flag} must be an integer >= ${min}`)
    }
    return parsed
  }

  let sawApply = false
  let sawDryRun = false

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    const nextValue = () => {
      index += 1
      if (index >= argv.length) {
        throw new Error(`${arg} requires a value`)
      }
      return argv[index]
    }

    switch (arg) {
      case '--dry-run':
        sawDryRun = true
        options.apply = false
        break
      case '--apply':
        sawApply = true
        options.apply = true
        break
      case '--limit':
        options.limit = parsePositiveInt(nextValue(), arg)
        break
      case '--round':
        options.round = nextValue()
        break
      case '--today':
        options.today = nextValue()
        break
      case '--state-file':
        options.stateFile = nextValue()
        break
      case '--programs-file':
        options.programsFile = nextValue()
        break
      case '--universities-file':
        options.universitiesFile = nextValue()
        break
      case '--dfc-file':
        options.dfcFile = nextValue()
        break
      case '--feed-file':
        options.feedFile = nextValue()
        break
      case '--feed-git-ref':
        options.feedGitRef = nextValue()
        break
      case '--json':
        options.jsonPath = nextValue()
        break
      case '--markdown':
        options.markdownPath = nextValue()
        break
      case '--timeout':
        options.timeoutMs = parsePositiveInt(nextValue(), arg)
        break
      case '--retries':
        options.retries = parsePositiveInt(nextValue(), arg, true)
        break
      case '--concurrency':
        options.concurrency = parsePositiveInt(nextValue(), arg)
        break
      case '--help':
      case '-h':
        process.stdout.write(usage())
        process.exit(0)
        break
      default:
        throw new Error(`Unknown argument: ${arg}\n\n${usage()}`)
    }
  }

  if (sawApply && sawDryRun) {
    throw new Error('Cannot pass both --apply and --dry-run')
  }

  return options
}

async function main() {
  const options = parseInspectionCliArgs(process.argv.slice(2), {
    defaultLimit: DEFAULT_TIER1_LIMIT,
    scriptName: 'inspect-tier1-official.ts',
    description:
      'Tier 1 official program inspection (top 1,000-2,000 verified/prior-cycle programs, 3 rounds/year).',
  })
  const report = await runTier1Inspection(options)
  process.stdout.write(`${report.markdown}\n`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    process.stderr.write(`Tier 1 inspection failed: ${error instanceof Error ? error.stack ?? error.message : String(error)}\n`)
    process.exitCode = 1
  })
}
