import type { CollectionSlug } from '@/i18n/collections'
import { caseSubjectCopy } from '@/i18n/case-match'
import { isBetaLocale, type LaunchLocale } from '@/i18n/config'
import { admissionsCopy } from '@/i18n/university-admissions'
import type { PageSearchParams } from '@/lib/site'
import { currentCases } from './discovery'

const examples: Partial<Record<CollectionSlug, string>> = {
  'csc-2027-deadlines': 'donghua-masters-deadlines-2027',
  'csc-scholarship-universities': 'csc-type-b-university-steps-2027',
  'english-taught-masters': 'donghua-english-medium-proof-2027',
  'mbbs-in-china': 'mbbs-tuition-xian-zhejiang-2027',
  'pakistan-csc-mbbs-2027': 'mbbs-tuition-xian-zhejiang-2027',
}

export function collectionExample(slug: CollectionSlug, locale: LaunchLocale, today: string) {
  if (isBetaLocale(locale) || !examples[slug]) return
  const item = currentCases(today).find(item => item.slug === examples[slug])
  if (!item) return
  return {
    href: `/${locale}/cases/${item.slug}`,
    label: admissionsCopy[locale].caseExample,
    title: item.searchTitle[locale],
  }
}

export function mbbsMatchHref(locale: LaunchLocale) {
  return `/${locale}/match?degree=bachelor&language=English&field=medicine-health&subject=mbbs#match-filters`
}

// A topic page may narrow the program name without pretending the student
// visited an example. Ignore unrelated or conflicting URL combinations.
export function collectionSubject(params: PageSearchParams | undefined, locale: LaunchLocale) {
  if (isBetaLocale(locale) || params?.subject !== 'mbbs' || params.case || params.school
    || params.degree !== 'bachelor' || params.field !== 'medicine-health' || params.language !== 'English') return
  return { key: 'mbbs' as const, label: caseSubjectCopy[locale].mbbs, copy: caseSubjectCopy[locale] }
}
