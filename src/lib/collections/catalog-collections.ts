import 'server-only'
import type { LaunchLocale } from '@/i18n/config'
import { getDirectComparisonRows, type DirectComparisonRow } from '@/i18n/collections'
import { getMessages } from '@/i18n/messages'
import { getPricingPageCopy } from '@/i18n/pricing-terms'
import { officialReferenceTuitionCopy } from '@/i18n/tuition-reference'
import {
  formatEnglishMasterLanguageThreshold,
  selectTop50EnglishMasters,
} from './english-masters-top50'
import {
  getApplicationState,
  isCurrentOfficialReferenceTuition,
  selectLatestTuitionReference,
  type ApplicationState,
} from '@/lib/data/admission'
import { hasCurrentDirectoryCycleDates, hasCurrentDirectoryField, hasCurrentDirectoryTuition } from '@/lib/data/discovery-state'
import { classifyProgramField, programFieldLabel } from '@/lib/data/fields'
import { formatCny, formatDate, formatTuition, localize } from '@/lib/data/format'
import { degreeLabels, languageLabel, regionLabels } from '@/lib/data/labels'
import { getCatalogData, getData, getUnifiedCatalogData } from '@/lib/data/load'
import { currentUniversityRankings } from '@/lib/data/rankings'
import { CITY_REALITY_CHECKS } from '@/lib/data/reality-checks'
import { getDataReleaseDate } from '@/lib/data/release'
import { coverageLabel, providerLabel } from '@/lib/data/scholarship'
import type { City, Scholarship, Source, University } from '@/lib/data/types'
import { parseProgramCatalogFilters, selectProgramCatalogItems } from '@/lib/program-catalog'
import { collectedDisplayName, officialDisplayName } from '@/lib/program-display-name'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { schoolBrowseHref } from '@/lib/university-admissions'
import { selectScholarshipCurrentCycle } from '@/lib/scholarship-catalog'
import { isIndexableCity } from '@/lib/seo/indexability'
import {
  combineProgramRecords,
  unifiedCatalogRevision,
  type CollectedProgramItem,
} from '@/lib/unified-programs'

function safeHttpsUrl(value: string | null | undefined): string | null {
  if (!value) return null
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password
      ? parsed.href
      : null
  } catch {
    return null
  }
}

function findOfficialSourceUrl(
  sourceIds: readonly string[],
  sourcesById: ReadonlyMap<string, Source>,
): string | null {
  for (const id of sourceIds) {
    const source = sourcesById.get(id)
    if (!source || !source.official) continue
    const safe = safeHttpsUrl(source.url)
    if (safe) return safe
  }
  for (const id of sourceIds) {
    const source = sourcesById.get(id)
    if (!source) continue
    const safe = safeHttpsUrl(source.url)
    if (safe) return safe
  }
  return null
}

const APPLICATION_STATE_ORDER: Record<ApplicationState, number> = {
  open: 0,
  rolling: 1,
  upcoming: 2,
  'dates-published': 3,
  'not-announced': 4,
  closed: 5,
  'previous-cycle': 6,
}

export type ReviewedEnglishMasterRow = {
  id: string
  slug: string
  programHref: string
  programName: string
  degreeLabel: string
  universitySlug: string
  universityName: string
  universityHref: string
  cityName: string | null
  fieldKey: string
  fieldLabel: string
  languageLabel: string
  languageThresholdDisplay: string | null
  isTop50Spotlight: boolean
  tuitionKind: 'confirmed' | 'reference' | 'unknown'
  tuitionDisplay: string | null
  tuitionReferenceLabel: string | null
  tuitionAcademicYear: string | null
  applicationState: ApplicationState
  closesOn: string | null
  deadlineDisplay: string | null
  applyUrl: string | null
  programUrl: string | null
  sourceUrl: string | null
  officialUniversityUrl: string | null
  verifiedAt: string
}

export type CollectedEnglishMasterLeadRow = {
  id: string
  slug: string
  programHref: string
  programName: string
  institutionName: string
  universitySlug: string | null
  universityHref: string | null
  provider: string
  tuitionSourceText: string | null
  durationSourceText: string | null
  deadlineSourceText: string | null
  fetchedAt: string | null
  sourceUrl: string | null
}

export type EnglishTaughtMastersCollection = {
  reviewedCount: number
  collectedCount: number
  totalCount: number
  reviewedEngineeringAndTechCount: number
  officialSourcesCount: number
  releaseDate: string
  reviewedItems: ReviewedEnglishMasterRow[]
  top50Items: ReviewedEnglishMasterRow[]
  collectedLeads: CollectedEnglishMasterLeadRow[]
}

export async function getEnglishTaughtMastersCollection(
  locale: LaunchLocale,
  today: string,
): Promise<EnglishTaughtMastersCollection> {
  const [data, feed, directory] = await Promise.all([getCatalogData(), getProgramFeedIndex(), getUnifiedCatalogData(today)])
  const messages = getMessages(locale)
  const releaseDate = getDataReleaseDate(data)
  const officialSourceIds = new Set(data.sources.filter((s) => s.official).map((s) => s.id))
  const sourcesById = new Map(data.sources.map((s) => [s.id, s]))
  const citiesById = new Map(data.cities.map((c) => [c.id, c]))
  const officialProgramCycles = data.admissionCycles.filter((cycle) =>
    cycle.sourceIds.some((id) => officialSourceIds.has(id)),
  )

  const reviewedRaw = selectProgramCatalogItems(
    data,
    parseProgramCatalogFilters({ degree: 'master', language: 'English' }),
    today,
  )

  const periodLabels = {
    program: messages.programs.tuitionProgram,
    semester: messages.programs.tuitionSemester,
    'academic-year': messages.programs.tuitionAcademicYear,
    month: messages.programs.tuitionMonth,
    other: messages.programs.tuitionOther,
  }
  const referenceCopy = officialReferenceTuitionCopy(locale)
  const degrees = degreeLabels(locale)

  let reviewedEngineeringAndTechCount = 0

  const reviewedItems = await Promise.all(
    reviewedRaw.map(async ({ program, university, cycle }): Promise<ReviewedEnglishMasterRow> => {
      const fieldKey = classifyProgramField(program)
      if (fieldKey === 'computing-data' || fieldKey === 'engineering-technology') {
        reviewedEngineeringAndTechCount++
      }

      const city = citiesById.get(university.cityId)
      const programName = await officialDisplayName(program, university, locale)
      const universityName = localize(university.name, locale)
      const cityName = city ? localize(city.name, locale) : null

      let tuitionKind: ReviewedEnglishMasterRow['tuitionKind'] = 'unknown'
      let tuitionDisplay: string | null = null
      let tuitionReferenceLabel: string | null = null
      let tuitionAcademicYear: string | null = null

      if (
        cycle != null
        && cycle.tuitionCny != null
        && cycle.tuitionStatus === 'confirmed'
        && hasCurrentDirectoryTuition(cycle, today)
      ) {
        tuitionKind = 'confirmed'
        tuitionDisplay = formatTuition(
          cycle,
          locale,
          periodLabels[cycle.tuitionPeriod || 'other'],
          messages.common.unknown,
        )
        tuitionAcademicYear = cycle.academicYear
      } else {
        const currentRef = isCurrentOfficialReferenceTuition(cycle, today)
          ? cycle
          : undefined
        const scope = cycle && (cycle.teachingLanguage || cycle.applicationRound)
          ? {
              teachingLanguage: cycle.teachingLanguage,
              applicationRound: cycle.applicationRound,
            }
          : undefined
        const refCycle = currentRef
          ?? selectLatestTuitionReference(officialProgramCycles, program.id, scope)

        if (refCycle && (refCycle.tuitionCny != null || refCycle.tuitionSchedule != null)) {
          tuitionKind = 'reference'
          tuitionDisplay = formatTuition(
            refCycle,
            locale,
            periodLabels[refCycle.tuitionPeriod || 'other'],
            messages.common.unknown,
          )
          tuitionReferenceLabel = referenceCopy.label
          tuitionAcademicYear = refCycle.academicYear
        }
      }

      const applicationState = getApplicationState(cycle, today)
      const hasDates = hasCurrentDirectoryCycleDates(cycle, today)
      const closesOn = hasDates && cycle?.closesOn ? cycle.closesOn : null
      const deadlineDisplay = closesOn ? formatDate(closesOn, locale, messages.common.unknown) : null

      const rawApplyUrl = cycle?.applyUrl ?? program.applyUrl
      const applyUrl = (applicationState === 'open' || applicationState === 'rolling')
        && hasCurrentDirectoryField(cycle ?? program, 'applyUrl', today)
        ? safeHttpsUrl(rawApplyUrl)
        : null
      const programUrl = safeHttpsUrl(program.programUrl)
      const sourceUrl = programUrl ?? findOfficialSourceUrl(
        [...(cycle?.sourceIds ?? []), ...program.sourceIds],
        sourcesById,
      )
      const officialUniversityUrl = safeHttpsUrl(university.admissionsUrl) ?? safeHttpsUrl(university.officialUrl)

      const languageThresholdDisplay = formatEnglishMasterLanguageThreshold(
        program.languageRequirements,
        university.slug,
      )

      return {
        id: program.id,
        slug: program.slug,
        programHref: `/${locale}/programs/${program.slug}`,
        programName,
        degreeLabel: degrees[program.degreeLevel],
        universitySlug: university.slug,
        universityName,
        universityHref: `/${locale}/universities/${university.slug}`,
        cityName,
        fieldKey,
        fieldLabel: programFieldLabel(fieldKey, locale),
        languageLabel: program.teachingLanguages.map((lang) => languageLabel(lang, locale)).join(' / '),
        languageThresholdDisplay,
        isTop50Spotlight: false,
        tuitionKind,
        tuitionDisplay,
        tuitionReferenceLabel,
        tuitionAcademicYear,
        applicationState,
        closesOn,
        deadlineDisplay,
        applyUrl,
        programUrl,
        sourceUrl,
        officialUniversityUrl,
        verifiedAt: cycle?.verifiedAt && cycle.verifiedAt > program.verifiedAt
          ? cycle.verifiedAt
          : program.verifiedAt,
      }
    }),
  )

  reviewedItems.sort((left, right) => {
    const stateDiff = APPLICATION_STATE_ORDER[left.applicationState] - APPLICATION_STATE_ORDER[right.applicationState]
    if (stateDiff !== 0) return stateDiff
    const leftClose = left.closesOn ?? '9999-12-31'
    const rightClose = right.closesOn ?? '9999-12-31'
    if (leftClose !== rightClose) return leftClose.localeCompare(rightClose)
    const uniDiff = left.universityName.localeCompare(right.universityName, 'en')
    if (uniDiff !== 0) return uniDiff
    return left.programName.localeCompare(right.programName, 'en') || left.slug.localeCompare(right.slug, 'en')
  })

  const top50Items = selectTop50EnglishMasters(reviewedItems)
  const top50Ids = new Set(top50Items.map((item) => item.id))
  for (const row of reviewedItems) {
    if (top50Ids.has(row.id)) {
      row.isTop50Spotlight = true
    }
  }

  // Match the detail route's canonical set so collected aliases cannot
  // duplicate or redirect to a reviewed program in this second table.
  const revision = unifiedCatalogRevision(directory, feed.revision, today)
  const combined = combineProgramRecords(directory, feed.programs, today, revision)
  const collectedRaw = combined.items.filter((item): item is CollectedProgramItem =>
    'collected' in item && item.degree === 'master' && item.languages.includes('English')
      && item.sourceDeclared?.applicationState !== 'closed',
  )

  const sortedCollected = [...collectedRaw].sort((left, right) => {
    const leftMatched = left.university ? 0 : 1
    const rightMatched = right.university ? 0 : 1
    if (leftMatched !== rightMatched) return leftMatched - rightMatched
    const fetchedDiff = (right.collected.fetchedAt ?? '').localeCompare(left.collected.fetchedAt ?? '')
    if (fetchedDiff !== 0) return fetchedDiff
    return left.collected.name.localeCompare(right.collected.name, 'en')
      || left.collected.id.localeCompare(right.collected.id, 'en')
  })

  const collectedLeads = await Promise.all(
    sortedCollected.slice(0, 15).map(async ({ collected, university }): Promise<CollectedEnglishMasterLeadRow> => {
      const programName = await collectedDisplayName(collected, locale)
      return {
        id: collected.id,
        slug: collected.id,
        programHref: `/${locale}/programs/${encodeURIComponent(collected.id)}`,
        programName,
        institutionName: university ? localize(university.name, locale) : collected.schoolName,
        universitySlug: university?.slug ?? null,
        universityHref: university ? schoolBrowseHref(locale, university) : null,
        provider: collected.provider,
        tuitionSourceText: collected.fields.tuition?.trim() || null,
        durationSourceText: collected.fields.duration?.trim() || null,
        deadlineSourceText: collected.fields.deadline?.trim() || null,
        fetchedAt: collected.fetchedAt ? collected.fetchedAt.slice(0, 10) : null,
        sourceUrl: safeHttpsUrl(collected.sourceUrl),
      }
    }),
  )

  return {
    reviewedCount: reviewedItems.length,
    collectedCount: collectedRaw.length,
    totalCount: reviewedItems.length + collectedRaw.length,
    reviewedEngineeringAndTechCount,
    officialSourcesCount: officialSourceIds.size,
    releaseDate,
    reviewedItems,
    top50Items,
    collectedLeads,
  }
}

export type CscScholarshipRow = {
  id: string
  slug: string
  scholarshipHref: string
  name: string
  providerType: Scholarship['providerType']
  providerLabel: string
  isCsc: boolean
  universities: Array<{ slug: string; name: string; href: string }>
  tuitionCoverage: 'full' | 'partial' | 'none' | 'unknown'
  tuitionCoverageLabel: string
  accommodationCoverage: 'full' | 'partial' | 'none' | 'unknown'
  accommodationCoverageLabel: string
  insuranceCoverage: boolean | 'unknown'
  insuranceCoverageLabel: string
  stipendCnyPerMonth: number | null
  stipendDisplay: string | null
  deadline: string | null
  deadlineDisplay: string | null
  deadlineState: 'future' | 'closed' | 'not-announced'
  applicationUrl: string | null
  officialSourceUrl: string | null
  verifiedAt: string
}

export type CscScholarshipCollection = {
  totalVerifiedScholarships: number
  cscCount: number
  provincialAndCityCount: number
  universityAwardCount: number
  otherAwardCount: number
  alternativeTotalCount: number
  releaseDate: string
  cscItems: CscScholarshipRow[]
  alternativeItems: CscScholarshipRow[]
}

function isCscScholarship(scholarship: Scholarship): boolean {
  return scholarship.providerType === 'csc'
    || /\bcsc\b|chinese government/i.test(scholarship.name.en ?? '')
}

export async function getCscScholarshipCollection(
  locale: LaunchLocale,
  today: string,
): Promise<CscScholarshipCollection> {
  const data = await getCatalogData()
  const messages = getMessages(locale)
  const releaseDate = getDataReleaseDate(data)
  const sourcesById = new Map(data.sources.map((s) => [s.id, s]))
  const universitiesById = new Map(data.universities.map((u) => [u.id, u]))

  // Operate over ALL data.scholarships (no 100-item page clamp, matching queryScholarshipCatalog).
  const directoryScholarships = data.scholarships

  let provincialAndCityCount = 0
  let universityAwardCount = 0
  let otherAwardCount = 0

  const cscItems: CscScholarshipRow[] = []
  const nonCscItems: CscScholarshipRow[] = []

  for (const scholarship of directoryScholarships) {
    const csc = isCscScholarship(scholarship)
    if (!csc) {
      if (scholarship.providerType === 'province' || scholarship.providerType === 'city') {
        provincialAndCityCount++
      } else if (scholarship.providerType === 'university') {
        universityAwardCount++
      } else {
        otherAwardCount++
      }
    }

    const cycle = selectScholarshipCurrentCycle(scholarship, today)
    const tuitionCoverage = hasCurrentDirectoryField(scholarship, 'coverage.tuition', today)
      ? scholarship.coverage.tuition
      : 'unknown'
    const accommodationCoverage = hasCurrentDirectoryField(scholarship, 'coverage.accommodation', today)
      ? scholarship.coverage.accommodation
      : 'unknown'
    const insuranceCoverage = hasCurrentDirectoryField(scholarship, 'coverage.insurance', today)
      ? scholarship.coverage.insurance
      : 'unknown'
    const stipendCnyPerMonth = hasCurrentDirectoryField(scholarship, 'coverage.stipendCnyPerMonth', today)
      ? scholarship.coverage.stipendCnyPerMonth
      : null
    const hasDeadline = hasCurrentDirectoryField(scholarship, 'deadline', today)
    const deadline = hasDeadline ? cycle.deadline : null
    const deadlineState = hasDeadline ? cycle.deadlineState : 'not-announced'

    const universities = scholarship.universityIds.flatMap((id) => {
      const uni = universitiesById.get(id)
      if (!uni) return []
      return [{
        slug: uni.slug,
        name: localize(uni.name, locale),
        href: `/${locale}/universities/${uni.slug}`,
      }]
    })

    const applicationUrl = scholarship.status === 'verified' && scholarship.applicationUrl
      ? safeHttpsUrl(scholarship.applicationUrl)
      : null
    const officialSourceUrl = findOfficialSourceUrl(scholarship.sourceIds, sourcesById)

    const row: CscScholarshipRow = {
      id: scholarship.id,
      slug: scholarship.slug,
      scholarshipHref: `/${locale}/scholarships/${scholarship.slug}`,
      name: localize(scholarship.name, locale),
      providerType: scholarship.providerType,
      providerLabel: providerLabel(scholarship.providerType, locale),
      isCsc: csc,
      universities,
      tuitionCoverage,
      tuitionCoverageLabel: coverageLabel(tuitionCoverage, locale),
      accommodationCoverage,
      accommodationCoverageLabel: coverageLabel(accommodationCoverage, locale),
      insuranceCoverage,
      insuranceCoverageLabel: insuranceCoverage === 'unknown'
        ? messages.common.unknown
        : insuranceCoverage
          ? messages.scholarships.included
          : messages.scholarships.notIncluded,
      stipendCnyPerMonth,
      stipendDisplay: stipendCnyPerMonth !== null
        ? formatCny(stipendCnyPerMonth, locale, messages.common.unknown)
        : null,
      deadline,
      deadlineDisplay: deadline ? formatDate(deadline, locale, messages.common.unknown) : null,
      deadlineState,
      applicationUrl,
      officialSourceUrl,
      verifiedAt: scholarship.verifiedAt,
    }

    if (csc) cscItems.push(row)
    else nonCscItems.push(row)
  }

  const sortScholarships = (left: CscScholarshipRow, right: CscScholarshipRow) => {
    const deadlineOrder = (row: CscScholarshipRow) =>
      row.deadlineState === 'future' ? 0 : row.deadlineState === 'not-announced' ? 1 : 2
    const stateDiff = deadlineOrder(left) - deadlineOrder(right)
    if (stateDiff !== 0) return stateDiff
    if (left.deadline && right.deadline && left.deadline !== right.deadline) {
      return left.deadline.localeCompare(right.deadline)
    }
    const stipendDiff = (right.stipendCnyPerMonth ?? -1) - (left.stipendCnyPerMonth ?? -1)
    if (stipendDiff !== 0) return stipendDiff
    return left.name.localeCompare(right.name, 'en') || left.slug.localeCompare(right.slug, 'en')
  }

  cscItems.sort(sortScholarships)
  nonCscItems.sort(sortScholarships)

  return {
    totalVerifiedScholarships: directoryScholarships.length,
    cscCount: cscItems.length,
    provincialAndCityCount,
    universityAwardCount,
    otherAwardCount,
    alternativeTotalCount: nonCscItems.length,
    releaseDate,
    cscItems,
    alternativeItems: nonCscItems.slice(0, 18),
  }
}

export type DirectUniversityPortalRow = {
  id: string
  slug: string
  name: string
  cityName: string | null
  citySlug: string | null
  portalUrl: string | null
  officialUrl: string | null
  admissionsUrl: string | null
  officialSourceUrl: string | null
  verifiedAt: string
  atlasHref: string
  featured: boolean
  bestRankingLabel: string | null
}

export type DirectVsAgenciesCollection = {
  universitiesCount: number
  officialAdmissionsPortalsCount: number
  officialSourcesCount: number
  reviewedProgramsCount: number
  collectedThirdPartyCount: number
  scholarshipsCount: number
  releaseDate: string
  pricing: {
    freePrice: string
    tier1Price: string
    tier2Price: string
    refundSummary: string
  }
  comparisonRows: DirectComparisonRow[]
  flagshipPortals: DirectUniversityPortalRow[]
}

function bestUniversityRank(university: University, today: string): {
  rankMin: number
  label: string | null
} {
  const rankings = currentUniversityRankings(university, today)
  if (rankings.length === 0) return { rankMin: Number.MAX_SAFE_INTEGER, label: null }
  const best = [...rankings].sort((a, b) => a.rankMin - b.rankMin)[0]
  return {
    rankMin: best.rankMin,
    label: `${best.system.toUpperCase()} ${best.rankLabel} (${best.year})`,
  }
}

export async function getDirectVsAgenciesCollection(
  locale: LaunchLocale,
  today: string,
): Promise<DirectVsAgenciesCollection> {
  const [data, feed] = await Promise.all([getCatalogData(), getProgramFeedIndex()])
  const releaseDate = getDataReleaseDate(data)
  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const combined = combineProgramRecords(data, feed.programs, today, revision)
  const citiesById = new Map(data.cities.map((c) => [c.id, c]))
  const sourcesById = new Map(data.sources.map((s) => [s.id, s]))

  const officialAdmissionsPortalsCount = data.universities.filter((u) =>
    Boolean(safeHttpsUrl(u.admissionsUrl) ?? safeHttpsUrl(u.officialUrl)),
  ).length
  const officialSourcesCount = data.sources.filter((s) => s.official).length
  const reviewedProgramsCount = data.programs.length
  const collectedThirdPartyCount = combined.items.filter((item) => 'collected' in item).length
  const scholarshipsCount = data.scholarships.length

  const rankedUniversities = data.universities
    .map((university) => {
      const portalUrl = safeHttpsUrl(university.admissionsUrl) ?? safeHttpsUrl(university.officialUrl)
      const rank = bestUniversityRank(university, today)
      return { university, portalUrl, rank }
    })
    .filter((entry) => entry.portalUrl !== null)
    .sort((left, right) => {
      const featDiff = (right.university.featured ? 1 : 0) - (left.university.featured ? 1 : 0)
      if (featDiff !== 0) return featDiff
      const admDiff = (right.university.admissionsUrl ? 1 : 0) - (left.university.admissionsUrl ? 1 : 0)
      if (admDiff !== 0) return admDiff
      const rankDiff = left.rank.rankMin - right.rank.rankMin
      if (rankDiff !== 0) return rankDiff
      const verifiedDiff = right.university.verifiedAt.localeCompare(left.university.verifiedAt)
      if (verifiedDiff !== 0) return verifiedDiff
      return left.university.slug.localeCompare(right.university.slug, 'en')
    })

  const flagshipPortals: DirectUniversityPortalRow[] = rankedUniversities.slice(0, 12).map(({ university, portalUrl, rank }) => {
    const city = citiesById.get(university.cityId)
    return {
      id: university.id,
      slug: university.slug,
      name: localize(university.name, locale),
      cityName: city ? localize(city.name, locale) : null,
      citySlug: city?.slug ?? null,
      portalUrl,
      officialUrl: safeHttpsUrl(university.officialUrl),
      admissionsUrl: safeHttpsUrl(university.admissionsUrl),
      officialSourceUrl: findOfficialSourceUrl(university.sourceIds, sourcesById),
      verifiedAt: university.verifiedAt,
      atlasHref: `/${locale}/universities/${university.slug}`,
      featured: university.featured,
      bestRankingLabel: rank.label,
    }
  })

  const pricingCopy = getPricingPageCopy(locale)
  const pricing = {
    freePrice: pricingCopy.freeTier.price,
    tier1Price: pricingCopy.paywall.tier1Price,
    tier2Price: pricingCopy.paywall.tier2Price,
    refundSummary: pricingCopy.billingFacts[2]?.body ?? '',
  }

  return {
    universitiesCount: data.universities.length,
    officialAdmissionsPortalsCount,
    officialSourcesCount,
    reviewedProgramsCount,
    collectedThirdPartyCount,
    scholarshipsCount,
    releaseDate,
    pricing,
    comparisonRows: getDirectComparisonRows(locale, pricing),
    flagshipPortals,
  }
}

export type RealityCheckedCityRow = {
  slug: string
  name: string
  province: string | null
  regionLabel: string | null
  isIndexable: boolean
  universityCount: number
  monthlyLivingCostCny: {
    min: number
    max: number
    breakdown: string
  }
  dormReality: {
    rating: 1 | 2 | 3 | 4 | 5
    offCampusRisk: boolean
    summary: string
  }
  englishClassroomScore: 1 | 2 | 3 | 4 | 5
  headlineWatchOut: string
  updatedAt: string
  verifiedAt: string
  officialSourceUrl: string | null
  cityHref: string
  universitiesHref: string
}

export type AdditionalHubCityRow = {
  slug: string
  name: string
  province: string | null
  regionLabel: string | null
  isIndexable: boolean
  universityCount: number
  livingCost: null
  verifiedAt: string
  officialSourceUrl: string | null
  cityHref: string
  universitiesHref: string
}

export type TopStudyCitiesCollection = {
  realityCheckedCount: number
  indexableCitiesCount: number
  totalCitiesCount: number
  universitiesCount: number
  releaseDate: string
  realityCheckedCities: RealityCheckedCityRow[]
  additionalHubCities: AdditionalHubCityRow[]
}

export async function getTopStudyCitiesCollection(
  locale: LaunchLocale,
): Promise<TopStudyCitiesCollection> {
  const catalogData = await getCatalogData()
  const stableDirectory = getData()

  // Align strictly with CitiesPage merge semantics.
  const citiesById = new Map<string, City>(stableDirectory.cities.map((city) => [city.id, city]))
  for (const city of catalogData.cities) citiesById.set(city.id, city)
  const cities = [...citiesById.values()]

  const universitiesById = new Map<string, University>(
    stableDirectory.universities.map((university) => [university.id, university]),
  )
  for (const university of catalogData.universities) universitiesById.set(university.id, university)
  const universities = [...universitiesById.values()]

  const sourcesById = new Map<string, Source>(stableDirectory.sources.map((s) => [s.id, s]))
  for (const source of catalogData.sources) sourcesById.set(source.id, source)

  const universityCounts = new Map<string, number>(cities.map((city) => [city.id, 0]))
  for (const university of universities) {
    universityCounts.set(university.cityId, (universityCounts.get(university.cityId) ?? 0) + 1)
  }

  const citiesBySlug = new Map(cities.map((city) => [city.slug, city]))
  const regions = regionLabels(locale)

  const realityCheckedCities: RealityCheckedCityRow[] = Object.values(CITY_REALITY_CHECKS).map((rc) => {
    const city = citiesBySlug.get(rc.slug)
    const count = city ? (universityCounts.get(city.id) ?? 0) : 0
    return {
      slug: rc.slug,
      name: city ? localize(city.name, locale) : rc.slug,
      province: city?.province ? localize(city.province, locale) : null,
      regionLabel: city?.region ? regions[city.region] : null,
      isIndexable: city ? isIndexableCity(city, universities) : false,
      universityCount: count,
      monthlyLivingCostCny: {
        min: rc.monthlyLivingCostCny.min,
        max: rc.monthlyLivingCostCny.max,
        breakdown: localize(rc.monthlyLivingCostCny.breakdown, locale),
      },
      dormReality: {
        rating: rc.dormReality.rating,
        offCampusRisk: rc.dormReality.offCampusRisk,
        summary: localize(rc.dormReality.summary, locale),
      },
      englishClassroomScore: rc.englishClassroomScore,
      headlineWatchOut: localize(rc.headlineWatchOut, locale),
      updatedAt: rc.updatedAt,
      verifiedAt: city?.verifiedAt ?? rc.updatedAt,
      officialSourceUrl: city ? findOfficialSourceUrl(city.sourceIds, sourcesById) : null,
      cityHref: `/${locale}/cities/${rc.slug}`,
      universitiesHref: `/${locale}/universities?city=${encodeURIComponent(rc.slug)}`,
    }
  })

  const realitySlugs = new Set(Object.keys(CITY_REALITY_CHECKS))
  const additionalHubCities: AdditionalHubCityRow[] = cities
    .filter((city) => !realitySlugs.has(city.slug))
    .map((city) => ({
      slug: city.slug,
      name: localize(city.name, locale),
      province: city.province ? localize(city.province, locale) : null,
      regionLabel: city.region ? regions[city.region] : null,
      isIndexable: isIndexableCity(city, universities),
      universityCount: universityCounts.get(city.id) ?? 0,
      livingCost: null,
      verifiedAt: city.verifiedAt,
      officialSourceUrl: findOfficialSourceUrl(city.sourceIds, sourcesById),
      cityHref: `/${locale}/cities/${city.slug}`,
      universitiesHref: `/${locale}/universities?city=${encodeURIComponent(city.slug)}`,
    }))
    .sort((left, right) => {
      const countDiff = right.universityCount - left.universityCount
      if (countDiff !== 0) return countDiff
      const indexDiff = (right.isIndexable ? 1 : 0) - (left.isIndexable ? 1 : 0)
      if (indexDiff !== 0) return indexDiff
      return left.slug.localeCompare(right.slug, 'en')
    })
    .slice(0, 8)

  return {
    realityCheckedCount: realityCheckedCities.length,
    indexableCitiesCount: cities.filter((city) => isIndexableCity(city, universities)).length,
    totalCitiesCount: cities.length,
    universitiesCount: universities.length,
    releaseDate: getDataReleaseDate(catalogData),
    realityCheckedCities,
    additionalHubCities,
  }
}
