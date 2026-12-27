import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { caseCopy } from '@/i18n/application-cases'
import { isBetaLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { applicationCases } from '@/lib/cases/catalog'
import { caseLibraryJsonLd, currentCases } from '@/lib/cases/discovery'
import { getTodayDate } from '@/lib/data/freshness'
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { hasSearchParameters, pageMetadata, requireLocale, type PageSearchParams } from '@/lib/site'
import { CampusArt } from './CampusArt'
import { CaseList } from './CaseList'
import styles from './cases.module.css'

type Props = { params: Promise<{locale: string}>, searchParams: Promise<PageSearchParams> }

async function caseLocale(params: Props['params']) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  if (isBetaLocale(locale)) redirect('/en/cases')
  return locale
}

export async function generateMetadata({ params, searchParams }: Props) {
  const locale = await caseLocale(params)
  const copy = caseCopy[locale]
  return pageMetadata(locale, copy.meta, copy.subtitle, 'cases', {
    indexable: !hasSearchParameters(await searchParams),
  })
}

export default async function CasesPage({ params }: Props) {
  const locale = await caseLocale(params)
  const copy = caseCopy[locale]
  const today = getTodayDate()
  const active = currentCases(today)
  const archived = applicationCases.filter(item => item.validThrough < today)
  const home = getMessages(locale).nav.home
  const json = [
    caseLibraryJsonLd(locale, active),
    buildBreadcrumbJsonLd([{ name: home, path: `/${locale}` }, { name: copy.heading, path: `/${locale}/cases` }]),
  ]
  return <div className={`atlas-container ${styles.library}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(json) }} />
    <header className={styles.cover}>
      <div>
        <Link href={`/${locale}`} className={styles.back}>← {home}</Link>
        <h1>{copy.heading}</h1>
        <p>{copy.subtitle}</p>
      </div>
      <CampusArt />
    </header>
    {active.length > 0 && <CaseList locale={locale} items={active.map(item => ({
      slug: item.slug, topic: item.topic, title: item.title[locale],
      profile: item.profile[locale], degree: item.filters.degree, sources: item.sources.length,
    }))} />}
    {archived.length > 0 && <section className={styles.archive}>
      <h2>{copy.archive}</h2>
      <p>{copy.old}</p>
      <ul>{archived.map(item => <li key={item.slug}><Link href={`/${locale}/cases/${item.slug}`}>{item.title[locale]}</Link></li>)}</ul>
    </section>}
    <p className={styles.note}>{copy.note}</p>
  </div>
}
