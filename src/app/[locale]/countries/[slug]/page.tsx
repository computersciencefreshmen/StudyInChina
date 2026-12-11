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
  SEA_COUNTRY_SLUGS,
  getSeaCountryProfile,
  getSeaCountryTrackData,
  isSeaCountrySlug,
} from '@/lib/countries/sea-tracks'
import { formatDate } from '@/lib/data/format'
import { getTodayDate } from '@/lib/data/freshness'
import { buildCollectionJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'

export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  return SEA_COUNTRY_SLUGS.map((slug) => ({
    locale: 'en',
    slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  if (locale !== 'en' || !isSeaCountrySlug(slug)) {
    return {}
  }

  const profile = getSeaCountryProfile(slug)
  const messages = getMessages('en')
  const canonicalPath = `/en/countries/${slug}`
  const title = `${profile.metaTitle} | ${messages.brand}`

  return {
    title,
    description: profile.metaDescription,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: canonicalPath,
        'x-default': canonicalPath,
      },
    },
    openGraph: {
      title,
      description: profile.metaDescription,
      url: canonicalPath,
      siteName: messages.brand,
      type: 'website',
      locale: 'en_US',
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
  if (locale !== 'en' || !isSeaCountrySlug(slug)) {
    notFound()
  }

  const today = getTodayDate()
  const profile = getSeaCountryProfile(slug)
  const ui = getCollectionUiLabels('en')
  const data = await getSeaCountryTrackData(slug, today)
  const formattedRelease = formatDate(data.releaseDate, 'en', data.releaseDate)

  const jsonLd = buildCollectionJsonLd({
    locale: 'en',
    path: `/en/countries/${slug}`,
    name: profile.title,
    description: profile.description,
    dateModified: data.releaseDate,
    breadcrumbs: [
      { name: 'Home', path: '/en' },
      { name: 'Decision Tools', path: '/en/tools' },
      { name: `${profile.countryName} Track`, path: `/en/countries/${slug}` },
    ],
    listName: `${profile.countryName} Affordable English Programs & Featured Universities`,
    items: [
      ...data.reviewedPrograms.slice(0, 8).map((row) => ({
        name: `${row.name} — ${row.universityName}`,
        path: `/en/programs/${row.slug}`,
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
            <Link href="/en">Home</Link>
            <span aria-hidden="true">/</span>
          </li>
          <li>
            <Link href="/en/tools">Decision Tools</Link>
            <span aria-hidden="true">/</span>
          </li>
          <li aria-current="page" className={collectionStyles.breadcrumbCurrent}>
            {profile.countryName} Track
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
            <LinkButton href="/en/match?language=English" variant="primary" size="medium">
              Open AI Program Match →
            </LinkButton>
            <LinkButton href="/en/tools" variant="ghost" size="medium">
              Use Decision Tools
            </LinkButton>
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
          <Badge tone="jade">Quick Answer · {profile.countryName} 2027</Badge>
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
        title={`${profile.countryName} Self-Funded & Scholarship Track Comparison`}
        description="Compare realistic annual tuition, eligibility fit, and official portal rules before paying any application fee."
        headings={['Pathway', 'Best Fit', 'Estimated Cost / Coverage', 'Key Verification Rule']}
        scrollHint={ui.tableScrollHint}
        badge={{ label: `${profile.countryName} Strategy`, tone: 'jade' }}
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
        title="Verified English-Taught & Affordable Programs (Live Catalog)"
        description={`Showing ${data.reviewedPrograms.length} editorially reviewed English-taught programs (prioritizing ≤ ¥25,000/yr tuition) out of ${data.reviewedCount} reviewed English offerings.`}
        headings={['Program', 'University & City', 'Tuition', 'Deadline & Status', 'Official Portal']}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.reviewedOfficial, tone: 'jade' }}
      >
        {data.reviewedPrograms.map((row) => (
          <tr key={row.id}>
            <th scope="row">
              <Link href={`/en/programs/${row.slug}`}>{row.name}</Link>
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
                  <time dateTime={row.closesOn}>{formatDate(row.closesOn, 'en', row.closesOn)}</time>{' '}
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
        title={`Featured Chinese Universities for ${profile.countryName} Applicants`}
        description="Direct .edu.cn international admissions portals and Atlas verification profiles."
        headings={['University', 'City', 'Direct .edu.cn Portal', 'Atlas Status']}
        scrollHint={ui.tableScrollHint}
        badge={{ label: 'Direct .edu.cn Portals', tone: 'gold' }}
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
          title="Collected Third-Party English Program Leads (Verify on .edu.cn Portal)"
          description={`Strictly separated from editorially reviewed records above (${data.collectedAffordableCount} matching leads in catalog feed). Always verify tuition and intake dates on the university's official .edu.cn portal.`}
          headings={['Program Lead', 'Institution', 'Source', 'Tuition (Source)', 'Origin Link']}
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
              <td>{lead.tuition || ui.notAnnounced}</td>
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
          <Badge tone="vermilion">Anti-Scam & Pre-Departure Checklist</Badge>
          <SectionHeading
            title={`Pre-Departure Verification for ${profile.countryName} Students`}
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
          locale="en"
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
          <SectionHeading title="Official Sources & Southeast Asia Tracks" level={2} />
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
            {SEA_COUNTRY_SLUGS.map((otherSlug) => (
              <LinkButton
                key={otherSlug}
                href={`/en/countries/${otherSlug}`}
                variant={otherSlug === slug ? 'primary' : 'secondary'}
                size="small"
              >
                {getSeaCountryProfile(otherSlug).countryName} Track
              </LinkButton>
            ))}
            <LinkButton href="/en/tools" variant="ghost" size="small">
              Decision Tools →
            </LinkButton>
          </div>
        </Card>
      </section>
    </>
  )
}
