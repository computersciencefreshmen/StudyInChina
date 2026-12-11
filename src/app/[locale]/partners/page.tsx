import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import { PartnerInquiryForm } from '@/components/features/PartnerInquiryForm'
import { Badge, Card, LinkButton, PageHero, SectionHeading } from '@/components/ui'
import { partnersCopyByLocale } from '@/i18n/partners'
import { getCatalogData } from '@/lib/data/load'
import { getDataReleaseDate } from '@/lib/data/release'
import { buildCollectionJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = partnersCopyByLocale[locale]
  return pageMetadata(locale, copy.metaTitle, copy.metaDescription, 'partners')
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const copy = partnersCopyByLocale[locale]
  const data = await getCatalogData()
  const releaseDate = getDataReleaseDate(data)

  const jsonLd = buildCollectionJsonLd({
    locale,
    path: `/${locale}/partners`,
    name: copy.title,
    description: copy.description,
    dateModified: releaseDate,
    breadcrumbs: [
      { name: 'Home', path: `/${locale}` },
      { name: copy.title, path: `/${locale}/partners` },
    ],
    items: [
      { name: copy.tiers[0]!.title, path: `/${locale}/partners#university-pilots` },
      { name: copy.tiers[1]!.title, path: `/${locale}/partners#university-pilots` },
      { name: copy.tiers[2]!.title, path: `/${locale}/partners#university-pilots` },
    ],
    faqs: copy.faqs,
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <PageHero
        variant="compact"
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        actions={
          <>
            <LinkButton href="#partner-inquiry" variant="primary" size="medium">
              {copy.heroCta} →
            </LinkButton>
            <LinkButton href="#neutrality-charter" variant="ghost" size="medium">
              {copy.heroSecondaryCta}
            </LinkButton>
          </>
        }
      />

      <section className="atlas-container atlas-section section-block--tight">
        <SectionHeading
          title={copy.segmentsTitle}
          description={copy.segmentsDescription}
          level={2}
        />
        <div className="content-grid content-grid--two">
          {copy.segments.map((seg) => (
            <Card key={seg.title} accent="jade">
              <p className="atlas-eyebrow">{seg.eyebrow}</p>
              <h3 className="atlas-card__title">{seg.title}</h3>
              <p>{seg.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="atlas-container atlas-section section-block--tight" id="university-pilots">
        <SectionHeading
          title={copy.tiersTitle}
          description={copy.tiersDescription}
          level={2}
        />
        <div className="content-grid">
          {copy.tiers.map((tier, idx) => (
            <Card key={tier.title} accent={idx === 1 ? 'jade' : idx === 2 ? 'vermilion' : 'none'}>
              <p className="atlas-eyebrow">{tier.badge}</p>
              <h3 className="atlas-card__title">{tier.title}</h3>
              <p style={{ fontSize: '1.65rem', fontWeight: 700, marginBlock: '0.35rem 0.2rem' }}>{tier.price}</p>
              <p style={{ opacity: 0.8, marginBottom: '0.8rem' }}>{tier.period}</p>
              <ul className="legal-list" style={{ paddingInlineStart: '1.1rem' }}>
                {tier.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section className="atlas-container atlas-section section-block--tight" id="neutrality-charter">
        <Card>
          <Badge tone="gold">Charter</Badge>
          <SectionHeading title={copy.charterTitle} level={2} />
          <ul className="legal-list" style={{ paddingInlineStart: '1.1rem' }}>
            {copy.charterItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="atlas-container atlas-section section-block--tight" id="partner-inquiry">
        <SectionHeading title={copy.formTitle} description={copy.formDescription} level={2} />
        <PartnerInquiryForm locale={locale} />
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <section className="prose-panel guide-faq" aria-labelledby="partners-faq-heading">
          <Badge tone="neutral">FAQ</Badge>
          <h2 id="partners-faq-heading">{copy.faqTitle}</h2>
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
    </>
  )
}
