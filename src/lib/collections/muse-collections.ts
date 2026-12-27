import 'server-only'
import type { LaunchLocale } from '@/i18n/config'
import {
  CSC_2027_UNIVERSITY_DEADLINES,
  localizeCscTrackLabel,
  localizeCscUniversityName,
  sortCscUniversityDeadlines,
} from '@/lib/collections/csc-2027-university-deadlines'
import {
  MBBS_2027_OFFICIAL_RECORDS,
  localizeMbbsField,
} from '@/lib/collections/mbbs-2027-official'
import { getDeadlineUrgency, type DeadlineUrgency } from '@/lib/data/deadline-urgency'
import { formatDate, localize } from '@/lib/data/format'
import { getCatalogData, getUnifiedCatalogData } from '@/lib/data/load'
import { CITY_REALITY_CHECKS } from '@/lib/data/reality-checks'
import { getDataReleaseDate } from '@/lib/data/release'
import { coverageLabel, providerLabel } from '@/lib/data/scholarship'
import { collectedDisplayName } from '@/lib/program-display-name'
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
  const [data, directory] = await Promise.all([getCatalogData(), getUnifiedCatalogData(today)])
  const publicProfiles = new Set(directory.universities.map(school => school.slug))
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

  const sortedUniDeadlines = sortCscUniversityDeadlines(today)
  const universityDeadlines = sortedUniDeadlines.map((entry) => {
    const urgency = getDeadlineUrgency(entry.deadline, today, locale)
    return {
      id: entry.id,
      universitySlug: entry.universitySlug,
      universityName: localizeCscUniversityName(entry, locale),
      universityHref: publicProfiles.has(entry.universitySlug)
        ? `/${locale}/universities/${entry.universitySlug}` : entry.officialSourceUrl,
      agencyNumber: entry.agencyNumber,
      trackLabel: localizeCscTrackLabel(entry, locale),
      degreeScope: locale === 'zh' ? entry.degreeScope.zh : entry.degreeScope.en,
      professorLetter: locale === 'zh' ? entry.professorLetter.zh : entry.professorLetter.en,
      stipendDisplay: entry.stipendDisplay,
      stipendCnyPerMonth: entry.stipendCnyPerMonth,
      deadline: entry.deadline,
      deadlineFormatted: entry.deadline ? formatDate(entry.deadline, locale, entry.deadline) : null,
      urgency,
      officialSourceUrl: entry.officialSourceUrl,
      checkedSourceNote: entry.checkedSourceNote,
      verifiedAt: entry.verifiedAt,
      hasDirectNotice: entry.hasDirectNotice === true,
    }
  })

  const cscTotalCount =
    CSC_2027_UNIVERSITY_DEADLINES.length
    + data.scholarships.filter((s) => s.providerType === 'csc').length
  const withDeadlineCount =
    universityDeadlines.filter((u) => u.deadline !== null).length
    + data.scholarships.filter((s) => s.deadline !== null).length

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
    universityDeadlines,
    trackedRows,
    cityBenchmarks,
  }
}

export async function getMbbsInChinaCollection(locale: LaunchLocale, today: string) {
  const [data, feed, directory] = await Promise.all([getCatalogData(), getProgramFeedIndex(), getUnifiedCatalogData(today)])
  const publicProfiles = new Set(directory.universities.map(school => school.slug))
  const releaseDate = getDataReleaseDate(data)

  const reviewedItems = MBBS_2027_OFFICIAL_RECORDS.map((entry) => ({
    id: entry.id,
    slug: entry.universitySlug,
    atlasHref: publicProfiles.has(entry.universitySlug)
      ? `/${locale}/universities/${entry.universitySlug}` : entry.officialSourceUrl,
    name: localizeMbbsField(entry.programName, locale),
    universityName: localizeMbbsField(entry.universityName, locale),
    cityName: localizeMbbsField(entry.cityName, locale),
    moeRosterBadge: localizeMbbsField(entry.moeRosterStatus, locale),
    durationDisplay: locale === 'zh' ? `${entry.durationYears} 年制` : `${entry.durationYears} yrs`,
    tuition: localizeMbbsField(entry.tuitionDisplay, locale),
    hskRule: localizeMbbsField(entry.hskRule, locale),
    englishRequirement: localizeMbbsField(entry.englishRequirement, locale),
    portalUrl: entry.officialSourceUrl,
    verifiedAt: entry.verifiedAt,
  }))

  const revision = unifiedCatalogRevision(directory, feed.revision, today)
  const projection = combineProgramRecords(directory, feed.programs, today, revision)
  const collectedRaw = projection.items.filter(
    (item): item is CollectedProgramItem =>
      'collected' in item
      && item.degree === 'bachelor' && item.languages.includes('English')
      && item.sourceDeclared?.applicationState !== 'closed'
      && /\bmbbs\b|\bclinical medicine\b/i.test(item.collected.name),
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
    reviewedCount: reviewedItems.length,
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
