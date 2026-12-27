import type { LaunchLocale } from '@/i18n/config'
import { admissionsCopy } from '@/i18n/university-admissions'
import { getApplicationState } from './data/admission'
import { localize } from './data/format'
import { isCurrentVerifiedRecord } from './data/freshness'
import type { AdmissionCycle, Program, University } from './data/types'
import { admissionSummary, plannedUniversityExample } from './seo/admission-summary'
import { isIndexableProgram } from './seo/indexability'
import { EXTERNAL_COLLECTED_UNIVERSITIES } from './data/university-aliases'

const feedSchools = new Map(EXTERNAL_COLLECTED_UNIVERSITIES.map(item => [item.slug, item]))

// A school in the curated feed registry may have programs but no Atlas profile.
// Resolve by the published slug only, never by a user's free-form school name.
export function matchingSchool(slug: string, schools: University[]) {
  return schools.find(item => item.slug === slug) ?? feedSchools.get(slug)
}

export function schoolBrowseHref(locale: LaunchLocale, school: University) {
  return feedSchools.get(school.slug)?.id === school.id
    ? '/' + locale + '/programs?institution=' + encodeURIComponent(school.slug)
    : '/' + locale + '/universities/' + school.slug
}

export function universityMatchHref(locale: LaunchLocale, slug: string) {
  return '/' + locale + '/match?school=' + encodeURIComponent(slug) + '#match-filters'
}

// Only public catalog records can supply a label or URL. A referrer, arbitrary
// query string or collected institution name cannot define a school boundary.
export function universityMatchContext(slug: unknown, schools: University[], locale: LaunchLocale) {
  if (typeof slug !== 'string' || !slug) return
  const school = matchingSchool(slug, schools)
  if (!school) return
  const copy = admissionsCopy[locale]
  return {
    href: schoolBrowseHref(locale, school),
    slug: school.slug,
    label: localize(school.name, locale),
    back: feedSchools.get(slug)?.id === school.id ? copy.routes : copy.back, note: copy.note,
    copy: { limit: copy.limit, counts: copy.counts, missing: copy.missing, broaden: copy.broaden },
  }
}

export type UniversityMatchContext = NonNullable<ReturnType<typeof universityMatchContext>>

// Count application rounds, never raw directory listings. A published closing
// date alone does not mean applications are open. Keep the evidence link paired
// with the exact course and round used for the first deadline.
export function openUniversityRounds(
  programs: Program[], cycles: AdmissionCycle[], today: string,
) {
  const byId = new Map(programs.map(program => [program.id, program]))
  return cycles.flatMap(cycle => {
    const program = byId.get(cycle.programId)
    if (!program || !isCurrentVerifiedRecord(cycle, today) || cycle.verifiedAt > today
      || program.verifiedAt > today || !cycle.sourceIds.length
      || !isIndexableProgram(program, cycles, today)) return []
    const state = getApplicationState(cycle, today)
    if (state !== 'open' && state !== 'rolling') return []
    return [{ program, cycle }]
  }).sort((a, b) => (a.cycle.closesOn || '9999').localeCompare(b.cycle.closesOn || '9999'))
}

// Choose the same example in visible text and search metadata. An upcoming
// or dated round is never included in the count of currently open rounds.
export function universityAdmissionsOverview(
  locale: LaunchLocale, name: string, programs: Program[], cycles: AdmissionCycle[], today: string,
) {
  const rounds = openUniversityRounds(programs, cycles, today)
  const planned = rounds.length ? undefined : plannedUniversityExample(locale, name, programs, cycles, today)
  const firstDeadline = rounds.find(row => row.cycle.closesOn) ?? planned
  const firstExample = planned ?? (firstDeadline && admissionSummary(
    locale, firstDeadline.program, firstDeadline.cycle, cycles, today, name,
  ))
  return { rounds, firstDeadline, firstExample }
}
