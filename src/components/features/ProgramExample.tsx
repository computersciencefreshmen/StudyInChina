import Link from 'next/link'
import { isBetaLocale, type LaunchLocale } from '@/i18n/config'
import { admissionsCopy } from '@/i18n/university-admissions'
import { currentCases } from '@/lib/cases/discovery'
import { matchesProgramScope } from '@/lib/cases/program-scope'
import { getTodayDate } from '@/lib/data/freshness'

// Link only when the degree and the subject both match. The linked title keeps
// the actual example universities visible, even on another school's page.
export function ProgramExample({ locale, degree, name, slug, languages }: {
  locale: LaunchLocale; degree?: string; name: string; slug: string; languages: readonly string[]
}) {
  if (isBetaLocale(locale) || !degree || !languages.length) return null
  const example = currentCases(getTodayDate()).find(item =>
    item.programScope && item.filters.degree === degree
      && (!item.filters.language || languages.includes(item.filters.language))
      && matchesProgramScope({ name, slug }, item.programScope))
  if (!example) return null
  return <p className="notice" data-testid="program-case">
    <strong>{admissionsCopy[locale].caseExample}</strong>{' · '}
    <Link className="text-link" href={`/${locale}/cases/${example.slug}`} prefetch={false}>
      {example.searchTitle[locale]} →
    </Link>
  </p>
}
