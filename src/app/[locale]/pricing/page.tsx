import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Card, PageHero, SectionHeading } from '@/components/ui'
import { getPricingPageCopy } from '@/i18n/pricing-terms'
import { buildPricingJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = getPricingPageCopy(locale)
  return pageMetadata(locale, copy.title, copy.intro, 'pricing')
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const copy = getPricingPageCopy(locale)
  const { freeTier, paywall } = copy
  const pricingJsonLd = buildPricingJsonLd(locale)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(pricingJsonLd) }} />
      <PageHero
        variant="compact"
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.intro}
        actions={
          <Link className="atlas-button atlas-button--primary atlas-button--medium" href={`/${locale}/match`}>
            {freeTier.cta} →
          </Link>
        }
      />

      <section className="atlas-container atlas-section">
        <div className="content-grid">
          <Card>
            <p className="atlas-eyebrow">{freeTier.badge}</p>
            <h2 className="atlas-card__title">{freeTier.title}</h2>
            <p style={{ fontSize: '1.75rem', fontWeight: 700, marginBlock: '0.35rem 0.2rem' }}>{freeTier.price}</p>
            <p style={{ opacity: 0.8, marginBottom: '0.85rem' }}>{freeTier.period}</p>
            <ul className="legal-list" style={{ paddingInlineStart: '1.1rem' }}>
              {freeTier.features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
            <div className="atlas-card__footer">
              <Link className="atlas-button atlas-button--secondary atlas-button--small" href={`/${locale}/match`}>
                {freeTier.cta} →
              </Link>
            </div>
          </Card>

          <Card accent="vermilion">
            <p className="atlas-eyebrow">{paywall.tier1Period}</p>
            <h2 className="atlas-card__title">{paywall.tier1Title}</h2>
            <p style={{ fontSize: '1.75rem', fontWeight: 700, marginBlock: '0.35rem 0.2rem' }}>{paywall.tier1Price}</p>
            <p style={{ opacity: 0.8, marginBottom: '0.85rem' }}>{paywall.antiAgencyBanner}</p>
            <ul className="legal-list" style={{ paddingInlineStart: '1.1rem' }}>
              {paywall.tier1Features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
            <div className="atlas-card__footer">
              <Link className="atlas-button atlas-button--secondary atlas-button--small" href={`/${locale}/match`}>
                {paywall.tier1Cta} →
              </Link>
            </div>
          </Card>

          <Card accent="jade">
            <p className="atlas-eyebrow">{copy.featuredBadge}</p>
            <h2 className="atlas-card__title">{paywall.tier2Title}</h2>
            <p style={{ fontSize: '1.75rem', fontWeight: 700, marginBlock: '0.35rem 0.2rem' }}>{paywall.tier2Price}</p>
            <p style={{ opacity: 0.8, marginBottom: '0.85rem' }}>{paywall.tier2PppNote}</p>
            <ul className="legal-list" style={{ paddingInlineStart: '1.1rem' }}>
              {paywall.tier2Features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
            <div className="atlas-card__footer">
              <Link className="atlas-button atlas-button--primary atlas-button--small" href={`/${locale}/match`}>
                {paywall.tier2Cta} →
              </Link>
            </div>
          </Card>
        </div>
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <SectionHeading title={copy.billingFactsTitle} />
        <div className="content-grid content-grid--two">
          {copy.billingFacts.map((fact) => (
            <Card key={fact.title}>
              <h3 className="atlas-card__title">{fact.title}</h3>
              <p>{fact.body}</p>
            </Card>
          ))}
        </div>

        <Card className="legal-list" style={{ marginTop: '1.25rem' }}>
          <p>{copy.waveOneNote}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
            <strong>{copy.policyLinksLabel}:</strong>
            <Link className="text-link" href={`/${locale}/terms`}>{copy.termsLabel}</Link>
            <Link className="text-link" href={`/${locale}/privacy`}>{copy.privacyLabel}</Link>
            <Link className="text-link" href={`/${locale}/disclaimer`}>{copy.disclaimerLabel}</Link>
            <Link className="text-link" href={`/${locale}/contact`}>{copy.contactLabel}</Link>
          </div>
        </Card>
      </section>
    </>
  )
}
