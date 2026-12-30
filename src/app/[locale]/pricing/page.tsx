import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { evaluationOnSale, salesMode } from '@/lib/billing/availability'
import { getEvaluationCatalog } from '@/lib/billing/evaluation-catalog'
import { NativeCheckoutHide } from '@/components/features/NativeComplianceGuards'
import { PlanAvailability } from '@/components/features/PlanAvailability'
import { isBetaLocale, type LaunchLocale } from '@/i18n/config'
import { planCopy } from '@/i18n/plan-interest'
import { currentCases } from '@/lib/cases/discovery'
import {
  PricingCheckoutClient,
  type PricingUniversityOption,
  type PricingVerifiedCycleOption,
} from '@/components/features/PricingCheckoutClient'
import { Card, PageHero, SectionHeading } from '@/components/ui'
import { getPricingPageCopy } from '@/i18n/pricing-terms'
import { localize } from '@/lib/data/format'
import { getTodayDate } from '@/lib/data/freshness'
import { degreeLabels, languageLabel } from '@/lib/data/labels'
import { getUnifiedCatalogData } from '@/lib/data/load'
import type { DegreeLevel } from '@/lib/data/types'
import { buildPricingJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'

async function pricingState(locale: LaunchLocale, today: string) {
  const mode = salesMode()
  const catalog = await getEvaluationCatalog(locale, today)
  const inquiryOnly = !evaluationOnSale(mode, catalog.byCycle.size)
  return { ...catalog, inquiryOnly }
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  await connection()
  const locale = requireLocale((await params).locale) || 'en'
  const copy = getPricingPageCopy(locale)
  const { inquiryOnly } = await pricingState(locale, getTodayDate())
  return pageMetadata(locale, copy.title, inquiryOnly ? planCopy[locale].notice : copy.intro, 'pricing')
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const copy = getPricingPageCopy(locale)
  const { freeTier } = copy
  const today = getTodayDate()
  // Never send draft or archived school records to the client selector.
  const [{ strictData, byCycle, inquiryOnly }, publicData] = await Promise.all([pricingState(locale, today), getUnifiedCatalogData(today)])
  const pricingJsonLd = buildPricingJsonLd(locale, !inquiryOnly)
  const examples = currentCases(today).filter(item => item.reviewed <= today && (item.budget || item.programScope)).slice(0, 3)
  const strictProgramsById = new Map(strictData.programs.map((program) => [program.id, program]))
  const cityNameById = new Map(publicData.cities.map((city) => [city.id, localize(city.name, locale)]))
  const degreeMap = degreeLabels(locale)

  const cyclesByUniversityId = new Map<string, PricingVerifiedCycleOption[]>()

  for (const row of byCycle.values()) {
    const program = strictProgramsById.get(row.id)
    if (!program) continue

    const rawDegree = (row.degree?.value ?? program.degreeLevel) as DegreeLevel
    const localizedDegree = degreeMap[rawDegree] ?? rawDegree
    const rawLanguages = row.track
      ? [row.track]
      : row.language?.value?.length
        ? row.language.value
        : program.teachingLanguages
    const localizedLanguage = rawLanguages
      .map((lang) => languageLabel(lang, locale))
      .filter(Boolean)
      .join(', ')

    const list = cyclesByUniversityId.get(program.universityId) ?? []
    list.push({
      cycleId: row.cycleId,
      programName: row.name,
      degree: localizedDegree,
      language: localizedLanguage,
      deadline: row.deadline?.value ?? null,
    })
    cyclesByUniversityId.set(program.universityId, list)
  }

  const universities: PricingUniversityOption[] = publicData.universities
    .map((uni) => ({
      id: uni.id,
      slug: uni.slug,
      name: localize(uni.name, locale),
      cityName: cityNameById.get(uni.cityId) ?? '',
      verifiedCycles: cyclesByUniversityId.get(uni.id) ?? [],
    }))
    .sort((a, b) => {
      const aHas = a.verifiedCycles.length > 0 ? 1 : 0
      const bHas = b.verifiedCycles.length > 0 ? 1 : 0
      if (aHas !== bHas) return bHas - aHas
      if (b.verifiedCycles.length !== a.verifiedCycles.length) {
        return b.verifiedCycles.length - a.verifiedCycles.length
      }
      return a.name.localeCompare(b.name, locale)
    })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(pricingJsonLd) }} />
      <PageHero
        variant="compact"
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={inquiryOnly ? planCopy[locale].notice : copy.intro}
        actions={
          <Link className="atlas-button atlas-button--primary atlas-button--medium" href={`/${locale}/match`}>
            {freeTier.cta} →
          </Link>
        }
      />

      <section className="atlas-container atlas-section">
        <PlanAvailability inquiryOnly={inquiryOnly}>
          <PricingCheckoutClient locale={locale} universities={universities} />
        </PlanAvailability>
      </section>

      {!isBetaLocale(locale) && examples.length > 0 && <section className="atlas-container atlas-section section-block--tight">
        <SectionHeading title={planCopy[locale].preview} />
        <div className="content-grid content-grid--three">
          {examples.map(item => <Card key={item.slug}>
            <h3 className="atlas-card__title">
              <Link className="text-link" prefetch={false} href={`/${locale}/cases/${item.slug}`}>{item.title[locale]} →</Link>
            </h3>
            <p className="atlas-card__description">{item.answer[locale]}</p>
          </Card>)}
        </div>
      </section>}

      <section className="atlas-container atlas-section section-block--tight">
        <NativeCheckoutHide>
          <SectionHeading title={inquiryOnly ? copy.billingPreviewTitle : copy.billingFactsTitle} />
          <div className="content-grid content-grid--two">
            {copy.billingFacts.map((fact) => (
              <Card key={fact.title}>
                <h3 className="atlas-card__title">{fact.title}</h3>
                <p>{fact.body}</p>
              </Card>
            ))}
          </div>
        </NativeCheckoutHide>
        <Card className="legal-list" style={{ marginTop: '1.25rem' }}>
          <p>{inquiryOnly ? planCopy[locale].intro : copy.waveOneNote}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
            <strong>{copy.policyLinksLabel}:</strong>
            <a className="text-link" href="mailto:support@studyinchinaatlas.com">support@studyinchinaatlas.com</a>
            <Link className="text-link" href={`/${locale}/terms`}>{copy.termsLabel}</Link>
            <Link className="text-link" href={`/${locale}/privacy`}>{copy.privacyLabel}</Link>
            <Link className="text-link" href={`/${locale}/refund`}>{copy.refundLabel}</Link>
            <Link className="text-link" href={`/${locale}/disclaimer`}>{copy.disclaimerLabel}</Link>
            <Link className="text-link" href={`/${locale}/contact`}>{copy.contactLabel}</Link>
          </div>
        </Card>
      </section>
    </>
  )
}
