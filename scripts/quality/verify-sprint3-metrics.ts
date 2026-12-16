import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import Module, { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { DataBundle } from '../../src/lib/data/types'
import type { ThirdPartyProgram } from '../../src/lib/third-party-programs'

function stubServerOnlyForCli() {
  const require = createRequire(import.meta.url)
  const serverOnlyPath = require.resolve('server-only')
  require.cache[serverOnlyPath] = {
    id: serverOnlyPath,
    filename: serverOnlyPath,
    loaded: true,
    exports: {},
  } as NodeJS.Module

  const nodeModule = Module as unknown as {
    registerHooks?: (hooks: {
      load?: (url: string, context: unknown, nextLoad: (u: string, c: unknown) => unknown) => unknown
    }) => void
  }
  if (typeof nodeModule.registerHooks === 'function') {
    const serverOnlyUrl = pathToFileURL(serverOnlyPath).href
    nodeModule.registerHooks({
      load(url, context, nextLoad) {
        if (url === serverOnlyUrl) {
          return { format: 'commonjs', source: 'module.exports = {};', shortCircuit: true }
        }
        return nextLoad(url, context)
      },
    })
  }
}

type RecoveryStats = {
  totalRecords: number
  sicasExtracted: number
  withdrawnSkipped: number
  beforePresent: number
  beforeMissing: number
  recoveredTotal: number
  recoveredByRule: Record<string, number>
  recoveredByDegree: Record<string, number>
  afterPresent: number
  remainingMissing: number
}

type RecoveryModule = {
  readFeedFromGitRef: (repoDir: string, gitRef: string) => {
    manifest: { revision: string; counts?: { capturedCount?: number; programCount?: number } }
    records: ThirdPartyProgram[]
  }
  recoverFeedDegrees: (records: ThirdPartyProgram[]) => {
    records: ThirdPartyProgram[]
    stats: RecoveryStats
    recoveredIds: string[]
  }
}

type PolicyModule = {
  programWithdrawalReason: (record: unknown) => string | null
}

const BASIC_FIELDS = [
  'degree',
  'language',
  'duration',
  'startDate',
  'deadline',
  'tuition',
  'applicationFee',
  'providerServiceFee',
] as const

function projectBasicFields(record: ThirdPartyProgram): ThirdPartyProgram {
  const fields: ThirdPartyProgram['fields'] = {}
  for (const key of BASIC_FIELDS) {
    if (record.fields[key] !== undefined) {
      fields[key] = record.fields[key]
    }
  }
  return { ...record, fields }
}

function loadRawBundle(repoRoot: string): DataBundle {
  const readJson = (name: string): unknown =>
    JSON.parse(readFileSync(resolve(repoRoot, 'content/data', `${name}.json`), 'utf8'))
  return {
    sources: readJson('sources'),
    cities: readJson('cities'),
    universities: readJson('universities'),
    programs: readJson('programs'),
    admissionCycles: readJson('admission-cycles'),
    scholarships: readJson('scholarships'),
  } as DataBundle
}

function resolveFeedGitRef(repoRoot: string): string {
  const candidates = ['origin/catalog-program-feed', 'catalog-program-feed']
  for (const ref of candidates) {
    try {
      execFileSync('git', ['-C', repoRoot, 'rev-parse', '--verify', ref], { stdio: 'ignore' })
      return ref
    } catch {
      // Try next candidate
    }
  }
  throw new Error('catalog-program-feed git ref not found locally; run git fetch origin catalog-program-feed')
}

export type MetricRow = {
  label: string
  baseline: string
  afterFullFeed: string
  afterLocalFallback: string
  notes: string
}

async function computeMetrics(today: string, repoRoot: string) {
  stubServerOnlyForCli()

  const [
    { bundleSchema },
    { getPublicCatalogSnapshot },
    { classifyProgramField },
    { readIdentityAcceptances },
    { selectArchivedOfficialPrograms, selectUnifiedOfficialBundle },
    { parseProgramCatalogFilters, selectProgramCatalogItems },
    { combineProgramRecords, queryUnifiedProgramData },
    { expandedStudentMatchCatalog, studentMatchCatalog },
    { buildStudentMatches },
  ] = await Promise.all([
    import('../../src/lib/data/schema'),
    import('../../src/lib/catalog/public-snapshot'),
    import('../../src/lib/data/fields'),
    import('../../src/lib/data/identity-acceptance-store'),
    import('../../src/lib/data/publication'),
    import('../../src/lib/program-catalog'),
    import('../../src/lib/unified-programs'),
    import('../../src/lib/student-matching-data'),
    import('../../src/lib/student-matching'),
  ])

  const policy = (await import(
    pathToFileURL(resolve(repoRoot, 'src/lib/program-publication-policy.mjs')).href
  )) as PolicyModule

  const recovery = (await import(
    pathToFileURL(resolve(repoRoot, 'scripts/harvest/sicas-degree-recovery.mjs')).href
  )) as RecoveryModule

  const rawBundle = bundleSchema.parse(loadRawBundle(repoRoot))
  const strictDirectory = getPublicCatalogSnapshot(rawBundle, today).directory
  const identities = [...readIdentityAcceptances(resolve(repoRoot, 'content/data'), { strictProjection: true })]
  Object.freeze(identities)
  const unifiedBundle = Object.freeze(selectUnifiedOfficialBundle(rawBundle, today, identities))
  const archivedOfficial = selectArchivedOfficialPrograms(rawBundle, today)

  const englishNeedsRefreshWithDiscovery = unifiedBundle.programs.filter(
    (program) => program.needsRefresh && 'discovery' in program && program.teachingLanguages.includes('English'),
  )
  const scienceNeedsRefreshWithDiscovery = unifiedBundle.programs.filter(
    (program) => program.needsRefresh && 'discovery' in program && classifyProgramField(program) === 'natural-sciences',
  )
  const selectedEnglishNeedsRefresh = selectProgramCatalogItems(unifiedBundle, parseProgramCatalogFilters({ language: 'English' }), today)
    .filter((item) => item.program.needsRefresh && 'discovery' in item.program)
  const selectedScienceNeedsRefresh = selectProgramCatalogItems(unifiedBundle, parseProgramCatalogFilters({ discipline: 'science' }), today)
    .filter((item) => item.program.needsRefresh && 'discovery' in item.program)
  if (englishNeedsRefreshWithDiscovery.length === 0 || selectedEnglishNeedsRefresh.length < englishNeedsRefreshWithDiscovery.length) {
    throw new Error(`English needsRefresh programs with discovery metadata were dropped: ${selectedEnglishNeedsRefresh.length}/${englishNeedsRefreshWithDiscovery.length}`)
  }
  if (scienceNeedsRefreshWithDiscovery.length === 0 || selectedScienceNeedsRefresh.length < scienceNeedsRefreshWithDiscovery.length) {
    throw new Error(`Science needsRefresh programs with discovery metadata were dropped: ${selectedScienceNeedsRefresh.length}/${scienceNeedsRefreshWithDiscovery.length}`)
  }

  const gitRef = resolveFeedGitRef(repoRoot)
  const feedData = recovery.readFeedFromGitRef(repoRoot, gitRef)
  const { records: recoveredRecords, stats: recoveryStats } = recovery.recoverFeedDegrees(feedData.records)
  const visibleFullFeed = recoveredRecords
    .filter((record) => record.status === 'extracted' && !policy.programWithdrawalReason(record))
    .map(projectBasicFields)

  const localDetailsRaw = JSON.parse(
    readFileSync(resolve(repoRoot, 'content/third-party/details.json'), 'utf8'),
  ) as { programs: ThirdPartyProgram[] }
  const visibleLocalFeed = localDetailsRaw.programs
    .filter((record) => record.status === 'extracted' && !policy.programWithdrawalReason(record))
    .map(projectBasicFields)

  const fullCombined = combineProgramRecords(unifiedBundle, visibleFullFeed, today, `full-${feedData.manifest.revision}`)
  const localCombined = combineProgramRecords(unifiedBundle, visibleLocalFeed, today, 'local-fallback')

  const qFull = (params: Record<string, string>) =>
    queryUnifiedProgramData(unifiedBundle, visibleFullFeed, parseProgramCatalogFilters(params), today, `full-${feedData.manifest.revision}`, fullCombined)
  const qLocal = (params: Record<string, string>) =>
    queryUnifiedProgramData(unifiedBundle, visibleLocalFeed, parseProgramCatalogFilters(params), today, 'local-fallback', localCombined)

  const fullAll = qFull({})
  const localAll = qLocal({})
  const fullBachelor = qFull({ degree: 'bachelor' })
  const localBachelor = qLocal({ degree: 'bachelor' })
  const fullMaster = qFull({ degree: 'master' })
  const localMaster = qLocal({ degree: 'master' })
  const fullDoctorate = qFull({ degree: 'doctorate' })
  const localDoctorate = qLocal({ degree: 'doctorate' })
  const fullMasterEngComp = qFull({ degree: 'master', language: 'English', discipline: 'computing-data' })
  const localMasterEngComp = qLocal({ degree: 'master', language: 'English', discipline: 'computing-data' })
  const fullScholarship = qFull({ scholarship: 'linked' })
  const localScholarship = qLocal({ scholarship: 'linked' })
  const fullOpen = qFull({ applicationState: 'open' })
  const localOpen = qLocal({ applicationState: 'open' })
  const fullAutumn = qFull({ intake: 'autumn' })
  const localAutumn = qLocal({ intake: 'autumn' })
  const fullTuitionAsc = qFull({ sort: 'tuition-asc' })
  const localTuitionAsc = qLocal({ sort: 'tuition-asc' })
  const fullDeadlineSort = qFull({ sort: 'deadline' })
  const localDeadlineSort = qLocal({ sort: 'deadline' })
  const fullQsRanked = qFull({ qsRankMax: 'ranked' })
  const localQsRanked = qLocal({ qsRankMax: 'ranked' })
  const fullQsUnverified = qFull({ qsRankMax: 'unverified' })
  const localQsUnverified = qLocal({ qsRankMax: 'unverified' })
  const fullCityBeijing = qFull({ city: 'beijing' })
  const localCityBeijing = qLocal({ city: 'beijing' })
  const fullCityShanghai = qFull({ city: 'shanghai' })
  const localCityShanghai = qLocal({ city: 'shanghai' })
  const fullSnMandarin = qFull({ q: 'SN Mandarin' })
  const localSnMandarin = qLocal({ q: 'SN Mandarin' })

  const unmatchedFull = fullCombined.items.filter((item) => !item.university)
  const unmatchedFullNames = new Set(unmatchedFull.map((item) => ('collected' in item ? item.collected.schoolName : '')))
  const unmatchedLocal = localCombined.items.filter((item) => !item.university)
  const unmatchedLocalNames = new Set(unmatchedLocal.map((item) => ('collected' in item ? item.collected.schoolName : '')))

  const mergedOfficialSourcesFull = fullCombined.items.filter((item) => !('collected' in item) && (item.sources?.length ?? 0) > 0).length
  const crossSourceDedupedFull = visibleFullFeed.length - fullCombined.items.filter((item) => 'collected' in item).length - mergedOfficialSourcesFull

  const fullMatchVerified = studentMatchCatalog(strictDirectory, 'en', today)
  const fullMatchExpanded = expandedStudentMatchCatalog(unifiedBundle, visibleFullFeed, 'en', today, `full-${feedData.manifest.revision}`)
  const localMatchExpanded = expandedStudentMatchCatalog(unifiedBundle, visibleLocalFeed, 'en', today, 'local-fallback')

  const csProfile = { education: 'bachelor', language: 'English', budget: '', intake: '', degree: 'master', field: 'computing-data' }
  const fullCsMatch = buildStudentMatches(csProfile, fullMatchExpanded)
  const localCsMatch = buildStudentMatches(csProfile, localMatchExpanded)
  const fullCsMatchedTotal = fullCsMatch.confirmedMatches.length + fullCsMatch.needsVerification.length
  const localCsMatchedTotal = localCsMatch.confirmedMatches.length + localCsMatch.needsVerification.length

  const freshVerifiedCount = unifiedBundle.programs.filter((p) => !p.needsRefresh && p.status === 'verified').length
  const revivedNeedsRefreshCount = unifiedBundle.programs.filter((p) => p.needsRefresh).length
  const revivedExpiredVerifiedCount = unifiedBundle.programs.filter((p) => p.status === 'verified' && p.needsRefresh).length
  const cycleClosedCount = unifiedBundle.programs.filter((p) => p.lifecycleState === 'cycle_closed' || p.lifecycleState === 'paused').length

  const fullCollectedWithTuition = fullCombined.items.filter((item) => 'collected' in item && item.sourceDeclared?.annualTuitionCny !== null).length
  const fullCollectedWithDeadline = fullCombined.items.filter((item) => 'collected' in item && item.sourceDeclared?.deadline !== null).length

  const rows: MetricRow[] = [
    {
      label: 'Total catalog records (`all`)',
      baseline: '23,324',
      afterFullFeed: fullAll.total.toLocaleString('en-US'),
      afterLocalFallback: localAll.total.toLocaleString('en-US'),
      notes: `Unified official (${unifiedBundle.programs.length.toLocaleString('en-US')}) + collected (${(fullAll.total - unifiedBundle.programs.length).toLocaleString('en-US')}); merged w/ official: ${mergedOfficialSourcesFull}, cross-source deduped: ${crossSourceDedupedFull}`,
    },
    {
      label: 'Active verified programs (strict directory)',
      baseline: '135',
      afterFullFeed: String(strictDirectory.programs.length),
      afterLocalFallback: String(strictDirectory.programs.length),
      notes: `Strict \`getPublicCatalogSnapshot().directory\` preserved (${freshVerifiedCount} fresh verified raw)`,
    },
    {
      label: 'Revived `needsRefresh` official programs',
      baseline: '0 (1,055 expired + 1,255 stale hidden)',
      afterFullFeed: revivedNeedsRefreshCount.toLocaleString('en-US'),
      afterLocalFallback: revivedNeedsRefreshCount.toLocaleString('en-US'),
      notes: `${revivedExpiredVerifiedCount.toLocaleString('en-US')} expired \`verified\` + ${(revivedNeedsRefreshCount - revivedExpiredVerifiedCount).toLocaleString('en-US')} \`stale\` revived w/ \`Needs refresh\``,
    },
    {
      label: 'SICAS records with recovered `degree`',
      baseline: `154 / ${recoveryStats.sicasExtracted.toLocaleString('en-US')} (0.70%)`,
      afterFullFeed: `${recoveryStats.afterPresent.toLocaleString('en-US')} / ${(recoveryStats.sicasExtracted - recoveryStats.withdrawnSkipped).toLocaleString('en-US')} (${(((recoveryStats.afterPresent) / (recoveryStats.sicasExtracted - recoveryStats.withdrawnSkipped)) * 100).toFixed(2)}%)`,
      afterLocalFallback: 'N/A (0 SICAS in bundled fallback)',
      notes: `+${recoveryStats.recoveredTotal.toLocaleString('en-US')} recovered (${recoveryStats.remainingMissing.toLocaleString('en-US')} remaining w/o degree evidence -> \`partialItems\`)`,
    },
    {
      label: '`degree=bachelor`',
      baseline: '1,107 (`unknown: 21,955`)',
      afterFullFeed: `${fullBachelor.total.toLocaleString('en-US')} (+${fullBachelor.partialTotal.toLocaleString('en-US')} partial)`,
      afterLocalFallback: `${localBachelor.total.toLocaleString('en-US')} (+${localBachelor.partialTotal.toLocaleString('en-US')} partial)`,
      notes: `\`sourceConditionsUnknown: ${fullBachelor.sourceConditionsUnknown.toLocaleString('en-US')}\`; paginated in \`partialItems\` (\`学位待核实\`)`,
    },
    {
      label: '`degree=master`',
      baseline: '155 (`unknown: 21,955`)',
      afterFullFeed: `${fullMaster.total.toLocaleString('en-US')} (+${fullMaster.partialTotal.toLocaleString('en-US')} partial)`,
      afterLocalFallback: `${localMaster.total.toLocaleString('en-US')} (+${localMaster.partialTotal.toLocaleString('en-US')} partial)`,
      notes: `\`sourceConditionsUnknown: ${fullMaster.sourceConditionsUnknown.toLocaleString('en-US')}\``,
    },
    {
      label: '`degree=doctorate`',
      baseline: '4 (`unknown: 21,955`)',
      afterFullFeed: `${fullDoctorate.total.toLocaleString('en-US')} (+${fullDoctorate.partialTotal.toLocaleString('en-US')} partial)`,
      afterLocalFallback: `${localDoctorate.total.toLocaleString('en-US')} (+${localDoctorate.partialTotal.toLocaleString('en-US')} partial)`,
      notes: `\`sourceConditionsUnknown: ${fullDoctorate.sourceConditionsUnknown.toLocaleString('en-US')}\``,
    },
    {
      label: '`master + English + computing-data`',
      baseline: '3 (`unknown: 224`)',
      afterFullFeed: `${fullMasterEngComp.total.toLocaleString('en-US')} (+${fullMasterEngComp.partialTotal.toLocaleString('en-US')} partial)`,
      afterLocalFallback: `${localMasterEngComp.total.toLocaleString('en-US')} (+${localMasterEngComp.partialTotal.toLocaleString('en-US')} partial)`,
      notes: `\`sourceConditionsUnknown: ${fullMasterEngComp.sourceConditionsUnknown.toLocaleString('en-US')}\``,
    },
    {
      label: '`scholarship=linked`',
      baseline: '5 (`unknown: 23,189`)',
      afterFullFeed: fullScholarship.total.toLocaleString('en-US'),
      afterLocalFallback: localScholarship.total.toLocaleString('en-US'),
      notes: 'University-scoped eligible scholarships (zero CSC wildcard, zero cross-province mismatch)',
    },
    {
      label: '`applicationState=open`',
      baseline: '72 (`partial: 23,189`, cap `24`)',
      afterFullFeed: `${fullOpen.total.toLocaleString('en-US')} (+${fullOpen.partialTotal.toLocaleString('en-US')} partial, ${fullOpen.partialPageCount} pages)`,
      afterLocalFallback: `${localOpen.total.toLocaleString('en-US')} (+${localOpen.partialTotal.toLocaleString('en-US')} partial, ${localOpen.partialPageCount} pages)`,
      notes: 'Parsed source deadlines (`来源声明·待官网核验`); 24-item cap removed (`partialPage` paginated)',
    },
    {
      label: '`intake=autumn`',
      baseline: '108 (`partial: 23,189`, cap `24`)',
      afterFullFeed: `${fullAutumn.total.toLocaleString('en-US')} (+${fullAutumn.partialTotal.toLocaleString('en-US')} partial, ${fullAutumn.partialPageCount} pages)`,
      afterLocalFallback: `${localAutumn.total.toLocaleString('en-US')} (+${localAutumn.partialTotal.toLocaleString('en-US')} partial, ${localAutumn.partialPageCount} pages)`,
      notes: 'Parsed `startDate` months (`Aug–Oct -> autumn`)',
    },
    {
      label: '`sort=tuition-asc`',
      baseline: '23,324 (collected unsorted)',
      afterFullFeed: `${fullTuitionAsc.total.toLocaleString('en-US')} (${fullCollectedWithTuition.toLocaleString('en-US')} collected w/ annual CNY)`,
      afterLocalFallback: `${localTuitionAsc.total.toLocaleString('en-US')}`,
      notes: 'Collected items sorted by `parseAnnualTuitionCny()`; missing sinks last',
    },
    {
      label: '`sort=deadline`',
      baseline: '23,324 (collected unsorted)',
      afterFullFeed: `${fullDeadlineSort.total.toLocaleString('en-US')} (${fullCollectedWithDeadline.toLocaleString('en-US')} collected w/ parsed date)`,
      afterLocalFallback: `${localDeadlineSort.total.toLocaleString('en-US')}`,
      notes: 'Future deadlines ascending, past deadlines descending, missing last',
    },
    {
      label: '`qsRankMax=ranked`',
      baseline: '2,478',
      afterFullFeed: fullQsRanked.total.toLocaleString('en-US'),
      afterLocalFallback: localQsRanked.total.toLocaleString('en-US'),
      notes: 'Includes revived official + mapped alias ranked universities',
    },
    {
      label: '`qsRankMax=unverified`',
      baseline: '16,611',
      afterFullFeed: fullQsUnverified.total.toLocaleString('en-US'),
      afterLocalFallback: localQsUnverified.total.toLocaleString('en-US'),
      notes: 'Now retains `!university` collected items instead of silently dropping them',
    },
    {
      label: '`qsRankMax=ranked + unverified`',
      baseline: '19,089',
      afterFullFeed: `${(fullQsRanked.total + fullQsUnverified.total).toLocaleString('en-US')}`,
      afterLocalFallback: `${(localQsRanked.total + localQsUnverified.total).toLocaleString('en-US')}`,
      notes: 'Exact partition of total catalog (`ranked + unverified === total`)',
    },
    {
      label: '`city=beijing`',
      baseline: '2,755',
      afterFullFeed: fullCityBeijing.total.toLocaleString('en-US'),
      afterLocalFallback: localCityBeijing.total.toLocaleString('en-US'),
      notes: 'Includes revived official + alias/external Beijing universities',
    },
    {
      label: '`city=shanghai`',
      baseline: '1,865',
      afterFullFeed: fullCityShanghai.total.toLocaleString('en-US'),
      afterLocalFallback: localCityShanghai.total.toLocaleString('en-US'),
      notes: 'Includes revived official + alias/external Shanghai universities',
    },
    {
      label: '`/en/match` verified pool (`studentMatchCatalog`)',
      baseline: '151',
      afterFullFeed: String(fullMatchVerified.length),
      afterLocalFallback: String(fullMatchVerified.length),
      notes: 'Strict active verified cycles preserved for `confirmedMatches`',
    },
    {
      label: '`/en/match` expanded pool (`expandedStudentMatchCatalog`)',
      baseline: '23,340 (`CS Master+EN: 3`)',
      afterFullFeed: `${fullMatchExpanded.length.toLocaleString('en-US')} (CS Master+EN: ${fullCsMatchedTotal.toLocaleString('en-US')} [confirmed: ${fullCsMatch.confirmedMatches.length}, needsVerification: ${fullCsMatch.needsVerification.length}])`,
      afterLocalFallback: `${localMatchExpanded.length.toLocaleString('en-US')} (CS Master+EN: ${localCsMatchedTotal.toLocaleString('en-US')})`,
      notes: 'Includes recovered degrees/intakes/states; `needsRefresh` in `needsVerification`; `archived`/`withdrawn` excluded',
    },
    {
      label: '`SN Mandarin` noise records',
      baseline: '6',
      afterFullFeed: String(fullSnMandarin.total),
      afterLocalFallback: String(localSnMandarin.total),
      notes: 'Blocked in `programWithdrawalReason()` (`withdrawn`, HTTP 410)',
    },
    {
      label: 'Unmatched `schoolName` records',
      baseline: '4,235 (196 names)',
      afterFullFeed: `${unmatchedFull.length.toLocaleString('en-US')} (${unmatchedFullNames.size} distinct names)`,
      afterLocalFallback: `${unmatchedLocal.length.toLocaleString('en-US')} (${unmatchedLocalNames.size} distinct names)`,
      notes: 'Alias + MOE-accredited external university mapping recovery',
    },
    {
      label: '`archived` official programs',
      baseline: '1 (invisible/404)',
      afterFullFeed: `${archivedOfficial.length} (excluded from catalog; HTTP 200 + \`noindex\` + 3 active alternatives)`,
      afterLocalFallback: `${archivedOfficial.length}`,
      notes: `${cycleClosedCount} \`cycle_closed\` official programs render HTTP 200 + prior-cycle reference + alert capture`,
    },
  ]

  return {
    today,
    gitRef,
    feedRevision: feedData.manifest.revision,
    recoveryStats,
    rows,
    summary: {
      fullAllTotal: fullAll.total,
      localAllTotal: localAll.total,
      strictDirectoryCount: strictDirectory.programs.length,
      unifiedOfficialCount: unifiedBundle.programs.length,
      revivedNeedsRefreshCount,
      revivedExpiredVerifiedCount,
      archivedCount: archivedOfficial.length,
      cycleClosedCount,
      unmatchedFullCount: unmatchedFull.length,
      unmatchedFullDistinct: unmatchedFullNames.size,
      snMandarinFull: fullSnMandarin.total,
      mergedOfficialSourcesFull,
      crossSourceDedupedFull,
    },
  }
}

function renderMarkdown(result: Awaited<ReturnType<typeof computeMetrics>>): string {
  const lines: string[] = [
    '# StudyInChina Sprint-3 Before / After Metrics Comparison',
    '',
    `- **Evaluated Date (\`today\`)**: \`${result.today}\` (\`Asia/Shanghai\`)`,
    `- **Feed Snapshot Evaluated**: \`${result.gitRef}\` (manifest revision \`${result.feedRevision}\`)`,
    `- **SICAS Degree Recovery**: \`${result.recoveryStats.beforePresent}\` -> \`${result.recoveryStats.afterPresent}\` (\`+${result.recoveryStats.recoveredTotal}\` recovered; \`${result.recoveryStats.remainingMissing}\` genuinely lacking degree evidence; \`${result.recoveryStats.withdrawnSkipped}\` withdrawn skipped)`,
    '',
    '## 1. Before / After Acceptance Metrics',
    '',
    '| Metric / Query | 2026-12-14 Baseline | After Sprint 3 (Full Feed + Recovery) | After Sprint 3 (Local Bundled Fallback) | Notes |',
    '| --- | --- | --- | --- | --- |',
    ...result.rows.map(
      (row) => `| ${row.label} | ${row.baseline} | **${row.afterFullFeed}** | ${row.afterLocalFallback} | ${row.notes} |`,
    ),
    '',
    '## 2. SICAS Degree Recovery Breakdown',
    '',
    `- **By rule**: ${Object.entries(result.recoveryStats.recoveredByRule).map(([k, v]) => `\`${k}\`: ${v.toLocaleString('en-US')}`).join(', ')}`,
    `- **By degree**: ${Object.entries(result.recoveryStats.recoveredByDegree).map(([k, v]) => `\`${k}\`: ${v.toLocaleString('en-US')}`).join(', ')}`,
    '',
  ]
  return lines.join('\n')
}

async function main() {
  const args = process.argv.slice(2)
  const option = (flag: string) => {
    const idx = args.indexOf(flag)
    return idx >= 0 && args[idx + 1] && !args[idx + 1]!.startsWith('--') ? args[idx + 1] : undefined
  }
  const today = option('--today') ?? '2026-12-14'
  const writeMarkdown = option('--write-markdown')
  const asJson = args.includes('--json')
  const repoRoot = resolve('.')

  const result = await computeMetrics(today, repoRoot)
  const markdown = renderMarkdown(result)

  if (writeMarkdown) {
    const outPath = resolve(writeMarkdown)
    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, `${markdown}\n`, 'utf8')
  }

  if (asJson) {
    console.log(JSON.stringify(result, null, 2))
  } else {
    console.log(markdown)
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
