import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import { DecisionToolsSuite } from '@/components/features/DecisionToolsSuite'
import { ProfessorOutreachCscaSection } from '@/components/features/ProfessorOutreachCscaSection'
import { Badge, Card, LinkButton, PageHero } from '@/components/ui'
import { getToolsCopy } from '@/i18n/tools'
import { localize } from '@/lib/data/format'
import { getCatalogData } from '@/lib/data/load'
import { getDataReleaseDate } from '@/lib/data/release'
import { serializeJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale, siteUrl } from '@/lib/site'
import {
  CURATED_MOE_AGENCY_CODES,
  type UniversityAgencyIndexItem,
} from '@/lib/tools/decision-helpers'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = getToolsCopy(locale)
  return pageMetadata(locale, copy.metaTitle, copy.metaDescription, 'tools')
}

export default async function ToolsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const copy = getToolsCopy(locale)
  const data = await getCatalogData()
  const releaseDate = getDataReleaseDate(data)

  const universities: UniversityAgencyIndexItem[] = [...data.universities]
    .sort((a, b) => {
      const aHasCode = Boolean(CURATED_MOE_AGENCY_CODES[a.slug])
      const bHasCode = Boolean(CURATED_MOE_AGENCY_CODES[b.slug])
      if (aHasCode !== bHasCode) return aHasCode ? -1 : 1
      if (a.featured !== b.featured) return a.featured ? -1 : 1
      return (a.name.en ?? a.slug).localeCompare(b.name.en ?? b.slug)
    })
    .map((u) => ({
      slug: u.slug,
      name: localize(u.name, locale),
      zhName: u.name.zh,
      officialUrl: u.officialUrl,
      admissionsUrl: u.admissionsUrl,
      atlasHref: `/${locale}/universities/${u.slug}`,
      referenceAgencyCode: CURATED_MOE_AGENCY_CODES[u.slug] ?? null,
    }))

  const canonicalUrl = new URL(`/${locale}/tools`, siteUrl).toString()
  const homeUrl = new URL(`/${locale}`, siteUrl).toString()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${canonicalUrl}#app`,
        name: copy.title,
        description: copy.description,
        url: canonicalUrl,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web Browser',
        inLanguage: locale,
        isAccessibleForFree: true,
        dateModified: releaseDate,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: copy.breadcrumbs.home,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: copy.breadcrumbs.tools,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: copy.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <nav className="atlas-container" style={{ paddingTop: '1rem' }} aria-label="Breadcrumb">
        <ol
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.45rem',
            margin: 0,
            padding: 0,
            listStyle: 'none',
            fontSize: '0.84rem',
            color: 'var(--atlas-muted)',
          }}
        >
          <li>
            <Link href={`/${locale}`}>{copy.breadcrumbs.home}</Link>
            <span aria-hidden="true"> / </span>
          </li>
          <li aria-current="page" style={{ color: 'var(--atlas-ink)', fontWeight: 700 }}>
            {copy.breadcrumbs.tools}
          </li>
        </ol>
      </nav>

      <PageHero
        variant="compact"
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        actions={
          <>
            <LinkButton href={`/${locale}/match`} variant="primary" size="medium">
              {copy.shared.matchToolLink} →
            </LinkButton>
            <LinkButton href={`/${locale}/collections/csc-2027-deadlines`} variant="ghost" size="medium">
              {copy.shared.cscGuideLink}
            </LinkButton>
          </>
        }
      />

      <section className="atlas-container atlas-section section-block--tight">
        <DecisionToolsSuite locale={locale} universities={universities} />
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <ProfessorOutreachCscaSection locale={locale} />
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <section
          className="prose-panel guide-faq"
          id="tools-faq"
          aria-labelledby="tools-faq-heading"
        >
          <Badge tone="neutral">FAQ</Badge>
          <h2 id="tools-faq-heading">{copy.faqsTitle}</h2>
          <div className="guide-faq__list">
            {copy.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <Card accent="jade">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <h2 style={{ margin: '0 0 0.35rem', fontSize: '1.35rem' }}>{copy.shared.matchToolLink}</h2>
              <p style={{ margin: 0, color: 'var(--atlas-ink-soft)' }}>{copy.description}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <LinkButton href={`/${locale}/match`} variant="primary" size="medium">
                {copy.shared.matchToolLink} →
              </LinkButton>
              <span data-native-checkout-hide="true">
                <LinkButton href={`/${locale}/pricing`} variant="secondary" size="medium">
                  {copy.shared.certaintyLink}
                </LinkButton>
              </span>
            </div>
          </div>
        </Card>
      </section>
    </>
  )
}
