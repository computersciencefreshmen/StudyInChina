import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { caseCopy } from '@/i18n/application-cases'
import { caseSubjectCopy } from '@/i18n/case-match'
import { isBetaLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { applicationCases } from '@/lib/cases/catalog'
import { caseArticleJsonLd, caseMatchHref, currentCases } from '@/lib/cases/discovery'
import { programFieldLabel } from '@/lib/data/fields'
import { formatDate } from '@/lib/data/format'
import { getTodayDate } from '@/lib/data/freshness'
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { hasSearchParameters, pageMetadata, requireLocale, type PageSearchParams } from '@/lib/site'
import { CaseBudget } from './CaseBudget'
import styles from '../cases.module.css'

type Props = { params: Promise<{ locale: string, slug: string }>, searchParams: Promise<PageSearchParams> }

async function lookup(params: Props['params']) {
  const { locale: code, slug } = await params
  const locale = requireLocale(code)
  const item = applicationCases.find(entry => entry.slug === slug)
  if (!locale || !item || item.reviewed > getTodayDate()) notFound()
  if (isBetaLocale(locale)) redirect(`/en/cases/${item.slug}`)
  return { locale, item }
}

export async function generateMetadata({ params, searchParams }: Props) {
  const { locale, item } = await lookup(params)
  return pageMetadata(locale, item.searchTitle[locale], item.searchDescription[locale], `cases/${item.slug}`, {
    indexable: item.validThrough >= getTodayDate() && !hasSearchParameters(await searchParams),
  })
}

export default async function CasePage({ params }: Props) {
  const { locale, item } = await lookup(params)
  const copy = caseCopy[locale]
  const today = getTodayDate()
  const current = item.validThrough >= today
  const library = `/${locale}/cases`
  const title = item.title[locale]
  const related = currentCases(today).filter(other => other !== item)
    .sort((a, b) => Number(b.topic === item.topic) - Number(a.topic === item.topic))
    .slice(0, 2)
  const crumb = buildBreadcrumbJsonLd([
    { name: getMessages(locale).nav.home, path: `/${locale}` },
    { name: copy.heading, path: library }, { name: title, path: `${library}/${item.slug}` },
  ])
  const filters = [
    copy.degrees[item.filters.degree],
    item.filters.language && copy.languages[item.filters.language],
    item.filters.field && programFieldLabel(item.filters.field, locale),
    item.programScope && caseSubjectCopy[locale][item.programScope],
  ].filter(Boolean)
  return <article className={`atlas-container ${styles.library}`} data-case-slug={item.slug} data-topic={item.topic}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: serializeJsonLd(current ? [crumb, caseArticleJsonLd(locale, item)] : crumb),
    }} />
    <Link className={styles.back} href={library}>← {copy.heading}</Link>
    <header className={styles.intro}>
      <div className={styles.tagline}>
        <span className={styles.topic}>{copy.topics[item.topic]}</span>
        <span>{copy.checked} <time dateTime={item.reviewed}>{formatDate(item.reviewed, locale, item.reviewed)}</time></span>
      </div>
      <h1>{title}</h1>
      {!current && <p className={styles.warning}>{copy.old}</p>}
      <p className={styles.answer}>{item.answer[locale]}</p>
    </header>
    <div className={styles.columns}>
      <div className={styles.body}>
        <p className={styles.example}><strong>{copy.sample}</strong>{item.profile[locale]}</p>
        {current && item.budget && <CaseBudget key={item.slug} locale={locale} plan={item.budget}
          casePath={library + '/' + item.slug} matchHref={caseMatchHref(item, locale)} />}
        <section>
          <h2>{copy.facts}</h2>
          <dl className={styles.facts}>
            {item.facts.map((fact, index) => {
              const source = item.sources[fact.source]
              return <div key={index} id={item.budget ? `cost-fact-${index + 1}` : undefined}>
                <dt>{fact.label[locale]}</dt>
                <dd>
                  <strong>{fact.value[locale]}</strong>
                  <p>{fact.detail[locale]}</p>
                  {fact.cutoff && fact.cutoff < today && <p className={styles.passed}>{copy.passed}</p>}
                  <a href={source.url} rel="noreferrer" target="_blank" data-growth-event="source_open">
                    [{fact.source + 1}] {source.title[locale]} ↗
                  </a>
                </dd>
              </div>
            })}
          </dl>
        </section>
        <section className={styles.steps}>
          <h2>{copy.plan}</h2>
          <ol>{item.nextSteps.map((step, index) => <li key={index}>{step[locale]}</li>)}</ol>
          <p className={styles.warning}><strong>{copy.verify}</strong>{item.caution[locale]}</p>
        </section>
        <section className={styles.sources}>
          <h2>{copy.sources}</h2>
          <ol>{item.sources.map(source => <li key={source.url}>
            <a href={source.url} target="_blank" rel="noreferrer" data-growth-event="source_open">{source.title[locale]} ↗</a>
            <small>{new URL(source.url).hostname}</small>
          </li>)}</ol>
        </section>
      </div>
      <aside className={styles.aside}>
        <section className={styles.match}>
          <h2>{copy.custom}</h2>
          <p>{copy.adjust}</p>
          <ul>{filters.map(filter => <li key={filter}>{filter}</li>)}</ul>
          <Link href={caseMatchHref(item, locale)} prefetch={false} data-growth-event="case_match_click">
            {copy.match} <span aria-hidden="true">→</span>
          </Link>
        </section>
        <div className={styles.more}>
          <h2>{copy.explore}</h2>
          {item.links.map(link => <Link key={link.path} href={`/${locale}${link.path}`}>{link.title[locale]} ↗</Link>)}
        </div>
      </aside>
    </div>
    {related.length > 0 && <section className={styles.related}>
      <h2>{copy.related}</h2>
      {related.map(other => <Link key={other.slug} href={`${library}/${other.slug}`}>{other.title[locale]} →</Link>)}
    </section>}
    <p className={styles.note}>{copy.note}</p>
  </article>
}
