import 'server-only'
import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { isCurrentOfficialReferenceTuition } from '@/lib/data/admission'
import { getDeadlineUrgency, type DeadlineUrgency } from '@/lib/data/deadline-urgency'
import { formatDate, formatTuition, localize } from '@/lib/data/format'
import { getCatalogData } from '@/lib/data/load'
import { CITY_REALITY_CHECKS } from '@/lib/data/reality-checks'
import { getDataReleaseDate } from '@/lib/data/release'
import { coverageLabel, providerLabel } from '@/lib/data/scholarship'
import { parseProgramCatalogFilters, selectProgramCatalogItems } from '@/lib/program-catalog'
import { collectedDisplayName, officialDisplayName } from '@/lib/program-display-name'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { selectScholarshipCurrentCycle } from '@/lib/scholarship-catalog'
import { localizeScholarshipName } from '@/lib/scholarship-display-name'
import {
  combineProgramRecords,
  unifiedCatalogRevision,
  type CollectedProgramItem,
} from '@/lib/unified-programs'

export type CscTrackedRow = {
  id: string
  slug: string
  title: string
  href: string
  providerLabel: string
  universitiesCount: number
  tuitionCoverage: string
  stipendDisplay: string
  deadline: string | null
  deadlineFormatted: string | null
  urgency: DeadlineUrgency
  applicationUrl: string | null
  officialSourceUrl: string | null
  verifiedAt: string
}

export async function getCsc2027DeadlinesCollection(locale: LaunchLocale, today: string) {
  const data = await getCatalogData()
  const releaseDate = getDataReleaseDate(data)
  const sourcesById = new Map(data.sources.map((s) => [s.id, s]))

  const cscAndFlagship = data.scholarships
    .filter((s) => s.providerType === 'csc' || s.deadline !== null)
    .sort((a, b) => {
      const aHas = a.deadline ? 0 : 1
      const bHas = b.deadline ? 0 : 1
      if (aHas !== bHas) return aHas - bHas
      if (a.deadline && b.deadline) return a.deadline.localeCompare(b.deadline)
      return Number(b.providerType === 'csc') - Number(a.providerType === 'csc')
    })

  const cscTotalCount = data.scholarships.filter((s) => s.providerType === 'csc').length
  const withDeadlineCount = data.scholarships.filter((s) => s.deadline !== null).length

  const trackedRows: CscTrackedRow[] = cscAndFlagship.slice(0, 24).map((item) => {
    const cycle = selectScholarshipCurrentCycle(item, today)
    const urgency = getDeadlineUrgency(cycle.deadline, today, locale)
    const sourceUrl = item.sourceIds
      .map((id) => sourcesById.get(id)?.url)
      .find((u): u is string => Boolean(u && u.startsWith('https://'))) ?? null

    return {
      id: item.id,
      slug: item.slug,
      title: localizeScholarshipName(item, locale),
      href: `/${locale}/scholarships/${item.slug}`,
      providerLabel: providerLabel(item.providerType, locale),
      universitiesCount: item.universityIds.length,
      tuitionCoverage: coverageLabel(item.coverage.tuition, locale),
      stipendDisplay:
        item.coverage.stipendCnyPerMonth !== null
          ? `¥${item.coverage.stipendCnyPerMonth.toLocaleString(locale)}/mo`
          : locale === 'zh'
            ? '按 CSC/简章标准'
            : 'Per CSC notice',
      deadline: cycle.deadline,
      deadlineFormatted: cycle.deadline ? formatDate(cycle.deadline, locale, cycle.deadline) : null,
      urgency,
      applicationUrl: item.status === 'verified' ? item.applicationUrl : null,
      officialSourceUrl: sourceUrl,
      verifiedAt: item.verifiedAt,
    }
  })

  const cityBenchmarks = Object.values(CITY_REALITY_CHECKS).slice(0, 6).map((city) => ({
    slug: city.slug,
    livingMin: city.monthlyLivingCostCny.min,
    livingMax: city.monthlyLivingCostCny.max,
  }))

  return {
    releaseDate,
    cscTotalCount,
    withDeadlineCount,
    trackedRows,
    cityBenchmarks,
  }
}

export async function getMbbsInChinaCollection(locale: LaunchLocale, today: string) {
  const [data, feed] = await Promise.all([getCatalogData(), getProgramFeedIndex()])
  const messages = getMessages(locale)
  const releaseDate = getDataReleaseDate(data)
  const citiesById = new Map(data.cities.map((c) => [c.id, c]))

  const reviewedRaw = selectProgramCatalogItems(
    data,
    parseProgramCatalogFilters({ discipline: 'medicine-health' }),
    today,
  )

  const periodLabels = {
    program: messages.programs.tuitionProgram,
    semester: messages.programs.tuitionSemester,
    'academic-year': messages.programs.tuitionAcademicYear,
    month: messages.programs.tuitionMonth,
    other: messages.programs.tuitionOther,
  }

  const reviewedItems = await Promise.all(
    reviewedRaw.slice(0, 20).map(async ({ program, university, cycle }) => {
      const city = citiesById.get(university.cityId)
      const name = await officialDisplayName(program, university, locale)
      const ref = cycle && isCurrentOfficialReferenceTuition(cycle, today)
      const tuition =
        cycle?.tuitionCny != null && (cycle.tuitionStatus === 'confirmed' || ref)
          ? formatTuition(cycle, locale, periodLabels[cycle.tuitionPeriod || 'other'], messages.common.unknown)
          : messages.common.unknown
      return {
        id: program.id,
        slug: program.slug,
        name,
        universityName: localize(university.name, locale),
        cityName: city ? localize(city.name, locale) : null,
        tuition,
        closesOn: cycle?.closesOn ?? null,
        urgency: getDeadlineUrgency(cycle?.closesOn, today, locale),
        portalUrl: program.applyUrl || program.programUrl || university.admissionsUrl || university.officialUrl,
      }
    }),
  )

  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const projection = combineProgramRecords(data, feed.programs, today, revision)
  const collectedRaw = projection.items.filter(
    (item): item is CollectedProgramItem =>
      'collected' in item
      && /\bmbbs\b|clinical medicine|medical|stomatology|nursing|pharmacy|medicine/i.test(
        `${item.collected.name} ${item.collected.fields.description ?? ''}`,
      ),
  )

  const collectedMedicalCount = collectedRaw.length
  const collectedLeads = await Promise.all(
    collectedRaw.slice(0, 12).map(async (item) => ({
      id: item.collected.id,
      name: await collectedDisplayName(item.collected, locale),
      schoolName: item.university ? localize(item.university.name, locale) : item.collected.schoolName,
      provider: item.collected.provider,
      tuition: item.collected.fields.tuition || null,
      href: `/${locale}/programs/${encodeURIComponent(item.collected.id)}`,
      sourceUrl: item.collected.sourceUrl,
    })),
  )

  return {
    releaseDate,
    reviewedCount: reviewedRaw.length,
    collectedMedicalCount,
    reviewedItems,
    collectedLeads,
  }
}

export async function getPakistanPriorityPortals(locale: LaunchLocale) {
  const data = await getCatalogData()
  const releaseDate = getDataReleaseDate(data)
  const featuredUnis = data.universities
    .filter((u) => u.featured && u.officialUrl.startsWith('https://'))
    .slice(0, 10)
    .map((u) => ({
      slug: u.slug,
      name: localize(u.name, locale),
      officialUrl: u.admissionsUrl || u.officialUrl,
      atlasHref: `/${locale}/universities/${u.slug}`,
      verifiedAt: u.verifiedAt,
    }))
  return { releaseDate, featuredUnis }
}
