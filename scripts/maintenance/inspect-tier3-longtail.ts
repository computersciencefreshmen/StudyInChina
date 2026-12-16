import path from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'
import { getTodayDate } from '../../src/lib/data/freshness'
import type { Program, University } from '../../src/lib/data/types'
import {
  defaultSemiAnnualRound,
  executeTierInspection,
  isEnglishLanguageLabel,
  isOfficialProgramActiveOrNeedsRefresh,
  loadCollectedFeedPrograms,
  loadInspectionLedger,
  loadOfficialProgramsAndUniversities,
  parseInspectionCliArgs,
  scoreTier1OfficialProgram,
  type BaseInspectionOptions,
  type CollectedInspectionProgram,
  type InspectionReport,
  type InspectionStateLedger,
  type InspectionTarget,
} from './inspect-tier1-official'

function isChineseLanguageLabel(value: string | undefined | null): boolean {
  if (!value) return false
  return /\b(?:chinese|mandarin)\b|中文|汉语/i.test(value)
}

export function selectTier3LongtailTargets(options: {
  programs: ReadonlyArray<Program>
  universitiesById: ReadonlyMap<string, University>
  dfcUniversityIds: ReadonlySet<string>
  collectedPrograms: ReadonlyArray<CollectedInspectionProgram>
  ledger?: InspectionStateLedger
  today: string
  limit?: number
}): InspectionTarget[] {
  const excludedIds = new Set(options.ledger?.excludedCollectedIds ?? [])
  const targets: InspectionTarget[] = []

  for (const program of options.programs) {
    if (!isOfficialProgramActiveOrNeedsRefresh(program)) continue
    if ((program.teachingLanguages ?? []).some((language) => isEnglishLanguageLabel(language))) continue
    const university = options.universitiesById.get(program.universityId)
    const explicitChinese = (program.teachingLanguages ?? []).some((language) => isChineseLanguageLabel(language))
    targets.push({
      programId: program.id,
      sourceKind: 'official',
      title: program.name.en || program.name.zh || program.slug,
      schoolName: university?.name.en || university?.name.zh || program.universityId,
      url: program.programUrl,
      priorityScore:
        (explicitChinese ? 2_000 : 1_000) +
        scoreTier1OfficialProgram(program, university, options.dfcUniversityIds, options.today),
      currentStatus: program.status,
      currentLifecycleState: program.lifecycleState,
      needsRefresh: program.reviewAfter < options.today || program.status === 'stale',
      teachingLanguages: program.teachingLanguages,
    })
  }

  for (const record of options.collectedPrograms) {
    if (excludedIds.has(record.id)) continue
    if (options.ledger?.records[record.id]?.lifecycleRecommendation === 'archived') continue
    if (isEnglishLanguageLabel(record.fields?.language)) continue
    const explicitChinese = isChineseLanguageLabel(record.fields?.language)
    targets.push({
      programId: record.id,
      sourceKind: 'collected',
      title: record.name,
      schoolName: record.schoolName,
      url: record.sourceUrl,
      priorityScore: explicitChinese ? 400 : 200,
      teachingLanguages: record.fields?.language ? [record.fields.language] : undefined,
    })
  }

  targets.sort((left, right) =>
    right.priorityScore - left.priorityScore || left.programId.localeCompare(right.programId),
  )

  return options.limit && options.limit > 0 ? targets.slice(0, options.limit) : targets
}

export async function runTier3Inspection(options: BaseInspectionOptions = {}): Promise<InspectionReport> {
  const root = options.root ?? process.cwd()
  const now = options.now ?? new Date()
  const today = options.today ?? getTodayDate(now)
  const round = options.round ?? defaultSemiAnnualRound(today)
  const statePath = path.resolve(root, options.stateFile ?? 'content/maintenance/inspection-state.json')
  const ledger = loadInspectionLedger(statePath)

  const { programsPath, programs, universitiesById, dfcUniversityIds } = loadOfficialProgramsAndUniversities({
    root,
    programsFile: options.programsFile,
    universitiesFile: options.universitiesFile,
    dfcFile: options.dfcFile,
  })

  const collectedPrograms = loadCollectedFeedPrograms({
    root,
    feedFile: options.feedFile,
    feedGitRef: options.feedGitRef,
    collectedPrograms: options.collectedPrograms,
  })

  const targets = selectTier3LongtailTargets({
    programs,
    universitiesById,
    dfcUniversityIds,
    collectedPrograms,
    ledger,
    today,
    limit: options.limit,
  })

  return executeTierInspection({
    tier: 'tier3_longtail',
    cadence: 'semi-annual',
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
    },
  })
}

async function main() {
  const options = parseInspectionCliArgs(process.argv.slice(2), {
    scriptName: 'inspect-tier3-longtail.ts',
    description:
      'Tier 3 long-tail Chinese-taught program inspection (official + collected feed, semi-annual dead-link check & 2-strike soft archival).',
  })
  const report = await runTier3Inspection(options)
  process.stdout.write(`${report.markdown}\n`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    process.stderr.write(
      `Tier 3 inspection failed: ${error instanceof Error ? error.stack ?? error.message : String(error)}\n`,
    )
    process.exitCode = 1
  })
}
