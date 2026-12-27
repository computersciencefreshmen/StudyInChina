import type { LaunchLocale } from '@/i18n/config'
import { formatDate, localize } from '@/lib/data/format'
import { degreeLabels, languageLabel } from '@/lib/data/labels'
import { getApplicationState } from '@/lib/data/admission'
import { closingTime } from '@/lib/data/university-notices'
import { isCurrentVerifiedRecord } from '@/lib/data/freshness'
import type { AdmissionCycle, Program } from '@/lib/data/types'
import { isIndexableProgram } from './indexability'

// Intl may end a Russian date with the abbreviation for "year" (г.).
function endDateSentence(date: string) {
  return date.endsWith('.') ? date : date + '.'
}

// Do not mix the first closing date with the cheapest fee on a different
// intake. A missing opening date never implies applications are open.
export function admissionSummary(
  locale: LaunchLocale, program: Program, cycle: AdmissionCycle | undefined,
  cycles: AdmissionCycle[], today: string, university: string, displayName?: string,
) {
  if (!cycle || cycle.programId !== program.id || !cycle.closesOn || cycle.closesOn < today
    || cycle.dateStatus !== 'published' || cycle.verifiedAt > today || program.verifiedAt > today
    || !isCurrentVerifiedRecord(cycle, today) || !isCurrentVerifiedRecord(program, today)
    || !isIndexableProgram(program, cycles, today)
    || !['open', 'dates-published', 'upcoming'].includes(getApplicationState(cycle, today))) return
  if (locale !== 'en' && locale !== 'zh' && locale !== 'ru') return
  const teaching = cycle.teachingLanguage || (program.teachingLanguages.length === 1 && program.teachingLanguages[0])
  if (!teaching || !program.teachingLanguages.includes(teaching)) return
  const name = displayName || localize(program.name, locale)
  const label = [name, degreeLabels(locale)[program.degreeLevel], languageLabel(teaching, locale)].join(' · ')
  // A university can confirm the calendar before publishing a binding price.
  // A missing or reference rate must not suppress a valid closing date.
  const amount = cycle.tuitionPeriod === 'academic-year' && cycle.tuitionStatus === 'confirmed'
    && cycle.tuitionCny != null && cycle.tuitionCny > 0 ? new Intl.NumberFormat(locale).format(cycle.tuitionCny) : undefined
  const time = closingTime(cycle, today)
  const date = formatDate(cycle.closesOn, locale, '') + (time ? ' ' + time + ' (UTC+8)' : '')
  const state = getApplicationState(cycle, today)
  const price = amount ? {
    en: 'CNY ' + amount + ' a year. ',
    zh: '年学费 ' + amount + ' 元。',
    ru: amount + ' юаней в год. ',
  }[locale] : ''
  const detail = price + {
    en: 'Application round ends ' + endDateSentence(date),
    zh: '本批次申请截至 ' + date + '。',
    ru: 'Срок подачи по этому набору до ' + endDateSentence(date),
  }[locale]
  const line = label + ' · ' + detail
  const opens = state === 'upcoming' && cycle.opensOn ? formatDate(cycle.opensOn, locale, '') : ''
  const timing = opens ? {
    en: 'Applications open ' + endDateSentence(opens), zh: '申请将于' + opens + '开放。', ru: 'Приём заявок начнётся ' + endDateSentence(opens),
  }[locale] : state === 'dates-published' ? {
    en: 'Confirm the opening date with the university.',
    zh: '开始申请日期需向学校确认。',
    ru: 'Дату начала приёма уточните в вузе.',
  }[locale] : ''
  return { line, description: university + ' · ' + line, timing }
}

// A confirmed deadline can help students plan even before a round opens.
// Pick a single track and read every displayed fact from that same cycle.
export function plannedUniversityExample(
  locale: LaunchLocale, university: string, programs: Program[], cycles: AdmissionCycle[], today: string,
) {
  if (!programs.length) return
  const byId = new Map(programs.map(item => [item.id, item]))
  const preferred = locale === 'zh' ? 'Chinese' : 'English'
  const options = cycles.filter(cycle => byId.has(cycle.programId) && cycle.sourceIds.length && cycle.closesOn
    && ['dates-published', 'upcoming'].includes(getApplicationState(cycle, today)))
    .sort((a, b) => a.closesOn!.localeCompare(b.closesOn!)
      || Number(b.teachingLanguage === preferred) - Number(a.teachingLanguage === preferred))
  for (const cycle of options) {
    const program = byId.get(cycle.programId)!
    const summary = admissionSummary(locale, program, cycle, cycles, today, university)
    if (summary) return { program, cycle, ...summary }
  }
}

// Keep whole facts. Omit optional text when a long name already uses the
// available space. A complete school or programme name takes priority.
export function withOptionalDetail(required: string, ...extra: string[]) {
  return extra.reduce((out, value) => value && out.length + value.length + 1 <= 160 ? out + ' ' + value : out, required)
}
