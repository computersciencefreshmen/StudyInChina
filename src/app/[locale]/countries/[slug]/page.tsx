import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import {
  CollectionTableSection,
  collectionStyles,
} from '@/components/features/CollectionPageView'
import { DeadlineAlertCapture } from '@/components/features/DeadlineAlertCapture'
import { Badge, Card, LinkButton, PageHero, SectionHeading } from '@/components/ui'
import { getCollectionUiLabels } from '@/i18n/collections'
import { getMessages } from '@/i18n/messages'
import {
  ALL_COUNTRY_SLUGS,
  getAllowedLocalesForCountrySlug,
  getSeaCountryProfile,
  getSeaCountryTrackData,
  isCountryLocaleAllowed,
  isSeaCountrySlug,
  type CountryTrackLocale,
} from '@/lib/countries/sea-tracks'
import { formatDate } from '@/lib/data/format'
import { getTodayDate } from '@/lib/data/freshness'
import { buildCollectionJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'

export const dynamic = 'force-dynamic'

function getCountryChrome(locale: CountryTrackLocale) {
  if (locale === 'ru') {
    return {
      home: 'Главная',
      tools: 'Инструменты',
      trackSuffix: 'Трек',
      programCta: 'Открыть AI-подбор →',
      toolsCta: 'Инструменты поступления',
      quickAnswerBadge: 'Краткий ответ',
      comparisonTitle: 'Сравнение путей поступления и грантов',
      comparisonDescription:
        'Сравните реальную стоимость обучения, критерии отбора и правила официальных порталов до оплаты сборов.',
      comparisonHeadings: [
        'Трек',
        'Кому подходит',
        'Стоимость / покрытие',
        'Ключевое правило проверки',
      ],
      strategyBadge: 'Стратегия',
      programsTitle: 'Проверенные англоязычные и доступные программы (каталог)',
      programsDescription: (shown: number, total: number) =>
        `Показано ${shown} проверенных англоязычных программ (приоритет ≤ ¥25 000/год) из ${total} в каталоге.`,
      programsHeadings: ['Программа', 'Университет и город', 'Обучение', 'Срок и статус', 'Портал'],
      universitiesTitle: 'Рекомендуемые вузы Китая для абитуриентов',
      universitiesDescription: 'Прямые международные порталы .edu.cn и профили проверки Atlas.',
      universitiesHeadings: ['Университет', 'Город', 'Портал .edu.cn', 'Статус Atlas'],
      directPortalsBadge: 'Порталы .edu.cn',
      leadsTitle: 'Сторонние листинги программ (проверяйте на .edu.cn)',
      leadsDescription: (count: number) =>
        `Строго отделены от проверенных записей выше (${count} подходящих позиций). Всегда уточняйте стоимость и сроки на .edu.cn.`,
      leadsHeadings: ['Программа', 'Вуз', 'Источник', 'Стоимость (источник)', 'Ссылка'],
      antiScamBadge: 'Защита от мошенников и чек-лист перед выездом',
      antiScamTitle: (name: string) => `Проверка перед выездом: ${name}`,
      sourcesTitle: 'Официальные источники и страновые треки',
      languageSwitchLabel: 'English version (/en/countries/russia) →',
      languageSwitchHref: '/en/countries/russia',
    }
  }

  return {
    home: 'Home',
    tools: 'Decision Tools',
    trackSuffix: 'Track',
    programCta: 'Open AI Program Match →',
    toolsCta: 'Use Decision Tools',
    quickAnswerBadge: 'Quick Answer',
    comparisonTitle: 'Self-Funded & Scholarship Track Comparison',
    comparisonDescription:
      'Compare realistic annual tuition, eligibility fit, and official portal rules before paying any application fee.',
    comparisonHeadings: [
      'Pathway',
      'Best Fit',
      'Estimated Cost / Coverage',
      'Key Verification Rule',
    ],
    strategyBadge: 'Strategy',
    programsTitle: 'Verified English-Taught & Affordable Programs (Live Catalog)',
    programsDescription: (shown: number, total: number) =>
      `Showing ${shown} editorially reviewed English-taught programs (prioritizing ≤ ¥25,000/yr tuition) out of ${total} reviewed English offerings.`,
    programsHeadings: ['Program', 'University & City', 'Tuition', 'Deadline & Status', 'Official Portal'],
    universitiesTitle: 'Featured Chinese Universities for Applicants',
    universitiesDescription: 'Direct .edu.cn international admissions portals and Atlas verification profiles.',
    universitiesHeadings: ['University', 'City', 'Direct .edu.cn Portal', 'Atlas Status'],
    directPortalsBadge: 'Direct .edu.cn Portals',
    leadsTitle: 'Collected Third-Party English Program Leads (Verify on .edu.cn Portal)',
    leadsDescription: (count: number) =>
      `Strictly separated from editorially reviewed records above (${count} matching leads in catalog feed). Always verify tuition and intake dates on the university's official .edu.cn portal.`,
    leadsHeadings: ['Program Lead', 'Institution', 'Source', 'Tuition (Source)', 'Origin Link'],
    antiScamBadge: 'Anti-Scam & Pre-Departure Checklist',
    antiScamTitle: (name: string) => `Pre-Departure Verification for ${name} Students`,
    sourcesTitle: 'Official Sources & Country Tracks',
    languageSwitchLabel: 'Русская версия (/ru/countries/russia) →',
    languageSwitchHref: '/ru/countries/russia',
  }
}

export function generateStaticParams() {
  return ALL_COUNTRY_SLUGS.flatMap((slug) =>
    getAllowedLocalesForCountrySlug(slug).map((locale) => ({
      locale,
      slug,
    })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isSeaCountrySlug(slug) || !isCountryLocaleAllowed(locale, slug)) {
    return {}
  }

  const allowedLocales = getAllowedLocalesForCountrySlug(slug)
  const profile = getSeaCountryProfile(slug, locale)
  const messages = getMessages(locale)
  const canonicalPath = `/${locale}/countries/${slug}`
  const title = `${profile.metaTitle} | ${messages.brand}`
  const languages = Object.fromEntries([
    ...allowedLocales.map((loc) => [loc, `/${loc}/countries/${slug}`]),
    ['x-default', `/en/countries/${slug}`],
  ])

  return {
    title,
    description: profile.metaDescription,
    alternates: {
      canonical: canonicalPath,
      languages,
    },
    openGraph: {
      title,
      description: profile.metaDescription,
      url: canonicalPath,
      siteName: messages.brand,
      type: 'website',
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: profile.metaDescription,
    },
  }
}

export default async function SeaCountryTrackPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  await connection()
  const { locale, slug } = await params
  if (!isSeaCountrySlug(slug) || !isCountryLocaleAllowed(locale, slug)) {
    notFound()
  }

  const today = getTodayDate()
  const profile = getSeaCountryProfile(slug, locale)
  const ui = getCollectionUiLabels(locale)
  const chrome = getCountryChrome(locale)
  const data = await getSeaCountryTrackData(slug, today, locale)
  const formattedRelease = formatDate(data.releaseDate, locale, data.releaseDate)
  const currentPath = `/${locale}/countries/${slug}`

  const jsonLd = buildCollectionJsonLd({
    locale,
    path: currentPath,
    name: profile.title,
    description: profile.description,
    dateModified: data.releaseDate,
    breadcrumbs: [
      { name: chrome.home, path: `/${locale}` },
      { name: chrome.tools, path: `/${locale}/tools` },
      { name: `${profile.countryName} ${chrome.trackSuffix}`, path: currentPath },
    ],
    listName: `${profile.countryName} ${chrome.programsTitle}`,
    items: [
      ...data.reviewedPrograms.slice(0, 8).map((row) => ({
        name: `${row.name} — ${row.universityName}`,
        path: `/${locale}/programs/${row.slug}`,
      })),
      ...data.featuredUniversities.slice(0, 4).map((uni) => ({
        name: uni.name,
        path: uni.atlasHref,
      })),
    ],
    faqs: profile.faqs,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <nav className={`atlas-container ${collectionStyles.breadcrumb}`} aria-label="Breadcrumb">
        <ol className={collectionStyles.breadcrumbList}>
          <li>
            <Link href={`/${locale}`}>{chrome.home}</Link>
            <span aria-hidden="true">/</span>
          </li>
          <li>
            <Link href={`/${locale}/tools`}>{chrome.tools}</Link>
            <span aria-hidden="true">/</span>
          </li>
          <li aria-current="page" className={collectionStyles.breadcrumbCurrent}>
            {profile.countryName} {chrome.trackSuffix}
          </li>
        </ol>
      </nav>

      <PageHero
        variant="compact"
        eyebrow={`${profile.eyebrow} · ${ui.verified}: ${formattedRelease}`}
        title={profile.title}
        description={profile.description}
        actions={
          <>
            <LinkButton href={`/${locale}/match?language=English`} variant="primary" size="medium">
              {chrome.programCta}
            </LinkButton>
            <LinkButton href={`/${locale}/tools`} variant="ghost" size="medium">
              {chrome.toolsCta}
            </LinkButton>
            {slug === 'russia' ? (
              <LinkButton href={chrome.languageSwitchHref} variant="secondary" size="medium">
                {chrome.languageSwitchLabel}
              </LinkButton>
            ) : null}
          </>
        }
        meta={
          <span>
            {ui.releasePrefix}: <time dateTime={data.releaseDate}>{formattedRelease}</time>
          </span>
        }
      />

      <section className="atlas-container atlas-section section-block--tight">
        <Card accent="jade" data-testid="sea-quick-answer">
          <Badge tone="jade">{chrome.quickAnswerBadge} · {profile.countryName} 2027</Badge>
          <p style={{ margin: '0.65rem 0 0', lineHeight: 1.7, color: 'var(--atlas-ink)' }}>
            {profile.quickAnswer}
          </p>
        </Card>
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <div className="stat-strip">
          {profile.statLabels.map((label, idx) => (
            <div className="stat" key={label}>
              <strong>{profile.stats[idx]}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <CollectionTableSection
        id={`${slug}-track-comparison`}
        title={`${profile.countryName} · ${chrome.comparisonTitle}`}
        description={chrome.comparisonDescription}
        headings={chrome.comparisonHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: `${profile.countryName} ${chrome.strategyBadge}`, tone: 'jade' }}
      >
        {profile.trackComparisonRows.map(([track, fit, cost, rule]) => (
          <tr key={track}>
            <th scope="row">{track}</th>
            <td>{fit}</td>
            <td>{cost}</td>
            <td>{rule}</td>
          </tr>
        ))}
      </CollectionTableSection>

      <CollectionTableSection
        id={`${slug}-affordable-programs`}
        title={chrome.programsTitle}
        description={chrome.programsDescription(data.reviewedPrograms.length, data.reviewedCount)}
        headings={chrome.programsHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.reviewedOfficial, tone: 'jade' }}
      >
        {data.reviewedPrograms.map((row) => (
          <tr key={row.id}>
            <th scope="row">
              <Link href={`/${locale}/programs/${row.slug}`}>{row.name}</Link>
              <br />
              <small style={{ color: 'var(--atlas-muted)', textTransform: 'capitalize' }}>
                {row.degreeLabel}
              </small>
            </th>
            <td>
              {row.universityName}
              {row.cityName ? ` · ${row.cityName}` : ''}
            </td>
            <td>{row.tuition}</td>
            <td>
              {row.closesOn ? (
                <>
                  <time dateTime={row.closesOn}>{formatDate(row.closesOn, locale, row.closesOn)}</time>{' '}
                  <Badge tone={row.urgency.tone}>{row.urgency.label}</Badge>
                </>
              ) : (
                <Badge tone="neutral">{ui.notAnnounced}</Badge>
              )}
            </td>
            <td>
              <a href={row.portalUrl} target="_blank" rel="noreferrer">
                {ui.officialSource} ↗
              </a>
            </td>
          </tr>
        ))}
      </CollectionTableSection>

      <CollectionTableSection
        id={`${slug}-featured-universities`}
        title={`${chrome.universitiesTitle} · ${profile.countryName}`}
        description={chrome.universitiesDescription}
        headings={chrome.universitiesHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: chrome.directPortalsBadge, tone: 'gold' }}
      >
        {data.featuredUniversities.map((uni) => (
          <tr key={uni.slug}>
            <th scope="row">
              <Link href={uni.atlasHref}>{uni.name}</Link>
            </th>
            <td>{uni.cityName || 'China'}</td>
            <td>
              <a href={uni.officialUrl} target="_blank" rel="noreferrer">
                {ui.admissionsPortal} ↗
              </a>
            </td>
            <td>
              <Badge tone="jade">{ui.verified}</Badge>
              <br />
              <small>{uni.verifiedAt}</small>
            </td>
          </tr>
        ))}
      </CollectionTableSection>

      {data.collectedLeads.length > 0 ? (
        <CollectionTableSection
          id={`${slug}-collected-leads`}
          title={chrome.leadsTitle}
          description={chrome.leadsDescription(data.collectedAffordableCount)}
          headings={chrome.leadsHeadings}
          scrollHint={ui.tableScrollHint}
          badge={{ label: ui.collectedLead, tone: 'blue' }}
        >
          {data.collectedLeads.map((lead) => (
            <tr key={lead.id}>
              <th scope="row">
                <Link href={lead.href}>{lead.name}</Link>
              </th>
              <td>{lead.schoolName}</td>
              <td>{lead.provider}</td>
              <td><span data-nosnippet="">{lead.tuition || ui.notAnnounced}</span></td>
              <td>
                <Link href={lead.href}>{ui.viewDetails} →</Link>
                {lead.sourceUrl ? (
                  <>
                    {' · '}
                    <a href={lead.sourceUrl} target="_blank" rel="noreferrer">
                      {ui.sourceAttribution} ↗
                    </a>
                  </>
                ) : null}
              </td>
            </tr>
          ))}
        </CollectionTableSection>
      ) : null}

      <section className="atlas-container atlas-section section-block--tight">
        <Card accent="vermilion" data-testid="sea-anti-scam-checklist">
          <Badge tone="vermilion">{chrome.antiScamBadge}</Badge>
          <SectionHeading
            title={chrome.antiScamTitle(profile.countryName)}
            level={2}
          />
          <ul className="legal-list" style={{ paddingInlineStart: '1.15rem', margin: '0.75rem 0 0' }}>
            {profile.antiScamChecklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <DeadlineAlertCapture
          locale={locale}
          targetType="country"
          targetId={`${slug}-2027`}
          targetLabel={profile.alertTargetLabel}
        />
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <section
          className="prose-panel guide-faq"
          id="frequently-asked-questions"
          aria-labelledby="sea-faq-heading"
        >
          <Badge tone="neutral">FAQ</Badge>
          <h2 id="sea-faq-heading">{ui.faqTitle}</h2>
          <div className="guide-faq__list">
            {profile.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <Card>
          <SectionHeading title={chrome.sourcesTitle} level={2} />
          <ul className="source-list">
            {profile.officialSources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noreferrer">
                  {src.title} ↗
                </a>
                <small>{src.publisher}</small>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '1.25rem' }}>
            {ALL_COUNTRY_SLUGS.map((otherSlug) => {
              const linkLocale: CountryTrackLocale =
                otherSlug === 'russia' && locale === 'ru' ? 'ru' : 'en'
              return (
                <LinkButton
                  key={otherSlug}
                  href={`/${linkLocale}/countries/${otherSlug}`}
                  variant={otherSlug === slug ? 'primary' : 'secondary'}
                  size="small"
                >
                  {getSeaCountryProfile(otherSlug, linkLocale).countryName} {chrome.trackSuffix}
                </LinkButton>
              )
            })}
            <LinkButton href={`/${locale}/tools`} variant="ghost" size="small">
              {chrome.toolsCta} →
            </LinkButton>
          </div>
        </Card>
      </section>
    </>
  )
}
