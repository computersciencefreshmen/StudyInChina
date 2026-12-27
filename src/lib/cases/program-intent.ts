import { caseSubjectCopy } from '@/i18n/case-match'
import { isBetaLocale, type LaunchLocale } from '@/i18n/config'
import type { PageSearchParams } from '@/lib/site'
import { matchesProgramScope, type ProgramScope } from './program-scope'

// A broad field includes neighbouring programmes such as pharmacy or dentistry.
// Carry only supported subjects, never a title, a student's text or a claim of eligibility.
function compatibleSubject(degree: unknown, field: unknown): ProgramScope | undefined {
  if (degree === 'bachelor' && field === 'medicine-health') return 'mbbs'
  if (field === 'computing-data' && (degree === 'bachelor' || degree === 'master' || degree === 'doctorate')) return 'computing'
  if (field === 'business-economics' && (degree === 'bachelor' || degree === 'master')) return 'accounting'
}

interface ProgramEntry {
  school?: string
  degree?: string
  field: string
  languages: readonly string[]
  slug: string
  name: string
}

export function programMatchHref(locale: LaunchLocale, item: ProgramEntry) {
  const params = new URLSearchParams()
  if (item.degree && item.degree !== 'other') params.set('degree', item.degree)
  if (item.field !== 'interdisciplinary') params.set('field', item.field)
  const [language] = item.languages
  if (item.languages.length === 1 && (language === 'English' || language === 'Chinese')) params.set('language', language)
  if (item.school) {
    params.set('school', item.school)
    const scope = compatibleSubject(item.degree, item.field)
    if (!isBetaLocale(locale) && scope && matchesProgramScope(item, scope)) params.set('subject', scope)
  }
  return `/${locale}/match` + (params.size ? '?' + params + '#match-filters' : '')
}

// Only narrow a school search once the school was resolved against the directory.
// Anonymous collection links and worked examples retain their own scope checks.
export function schoolProgramSubject(query: PageSearchParams | undefined, locale: LaunchLocale, resolvedSchool?: string) {
  if (!query || !resolvedSchool || query.school !== resolvedSchool || query.case || isBetaLocale(locale)) return
  const key = compatibleSubject(query.degree, query.field)
  if (!key || query.subject !== key) return
  const copy = caseSubjectCopy[locale]
  return { key, label: copy[key], copy }
}
