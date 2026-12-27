import Link from 'next/link'
import type { ReactNode } from 'react'

import { Badge, Card, LinkButton, PageHero, SectionHeading, type BadgeTone } from '@/components/ui'
import {
  COLLECTION_SLUGS,
  type CollectionPageCopy,
  type CollectionUiLabels,
  type CollectionsHubCopy,
} from '@/i18n/collections'
import type { LaunchLocale } from '@/i18n/config'
import { collectionExample } from '@/lib/cases/collections'
import { getTodayDate } from '@/lib/data/freshness'
import { formatDate } from '@/lib/data/format'
import { serializeJsonLd } from '@/lib/seo/json-ld'
import styles from './CollectionPageView.module.css'

export { styles as collectionStyles }

export interface CollectionTableSectionProps {
  id: string
  title: string
  description: string
  headings: string[]
  scrollHint: string
  badge?: {
    label: string
    tone?: BadgeTone
  }
  children: ReactNode
}

export function CollectionTableSection({
  id,
  title,
  description,
  headings,
  scrollHint,
  badge,
  children,
}: CollectionTableSectionProps) {
  return (
    <section className="atlas-container atlas-section section-block--tight" aria-labelledby={id}>
      <SectionHeading
        eyebrow={badge ? <Badge tone={badge.tone ?? 'neutral'}>{badge.label}</Badge> : undefined}
        title={<span id={id}>{title}</span>}
        description={description}
        level={2}
      />
      <p className={styles.scrollHint}>{scrollHint}</p>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              {headings.map((heading) => (
                <th key={heading} scope="col">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </section>
  )
}

export interface CollectionPageViewProps {
  locale: LaunchLocale
  copy: CollectionPageCopy
  ui: CollectionUiLabels
  releaseDate: string
  stats: [string, string, string, string]
  primaryCtaHref: string
  secondaryCtaHref: string
  jsonLd: unknown
  children: ReactNode
}

export function CollectionPageView({
  locale,
  copy,
  ui,
  releaseDate,
  stats,
  primaryCtaHref,
  secondaryCtaHref,
  jsonLd,
  children,
}: CollectionPageViewProps) {
  const example = collectionExample(copy.slug, locale, getTodayDate())
  const matchEvent = primaryCtaHref.startsWith(`/${locale}/match`) ? 'collection_match_click' : undefined
  const formattedRelease = formatDate(releaseDate, locale, releaseDate)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <nav className={`atlas-container ${styles.breadcrumb}`} aria-label={ui.collections}>
        <ol className={styles.breadcrumbList}>
          <li>
            <Link href={`/${locale}`}>{ui.home}</Link>
            <span aria-hidden="true">/</span>
          </li>
          <li>
            <Link href={`/${locale}/collections`}>{ui.collections}</Link>
            <span aria-hidden="true">/</span>
          </li>
          <li aria-current="page" className={styles.breadcrumbCurrent}>
            {copy.title}
          </li>
        </ol>
      </nav>
      <PageHero
        variant="compact"
        eyebrow={`${copy.eyebrow} · ${ui.verified}: ${formattedRelease}`}
        title={copy.title}
        description={copy.description}
        actions={
          <>
            <LinkButton href={primaryCtaHref} data-growth-event={matchEvent} variant="primary" size="medium">
              {copy.primaryCtaLabel} →
            </LinkButton>
            <LinkButton href={secondaryCtaHref} variant="ghost" size="medium">
              {copy.secondaryCtaLabel}
            </LinkButton>
          </>
        }
        meta={
          <span>
            {ui.releasePrefix}: <time dateTime={releaseDate}>{formattedRelease}</time>
          </span>
        }
      />

      <section className="atlas-container atlas-section section-block--tight">
        <div className="stat-strip">
          {copy.statLabels.map((label, index) => (
            <div className="stat" key={label}>
              <strong>{stats[index]}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <div className="notice">{copy.methodologyNotice}
          {example && <p><strong>{example.label}</strong>{' · '}
            <Link className="text-link" prefetch={false} href={example.href} data-growth-event="collection_case_click">
              {example.title} →
            </Link>
          </p>}
        </div>
      </section>

      {children}

      <section className="atlas-container atlas-section section-block--tight">
        <SectionHeading title={copy.highlightsTitle} level={2} />
        <div className="content-grid">
          {copy.highlights.map((item) => (
            <Card as="article" key={item.title}>
              <h3 className="atlas-card__title">{item.title}</h3>
              <p className="atlas-card__description">{item.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <section
          className="prose-panel guide-faq"
          id="frequently-asked-questions"
          aria-labelledby="collection-faq-heading"
        >
          <Badge tone="neutral">FAQ</Badge>
          <h2 id="collection-faq-heading">{ui.faqTitle}</h2>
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
          <div className={styles.bottomCta}>
            <div className={styles.bottomCtaCopy}>
              <h2>{copy.bottomCta.title}</h2>
              <p>{copy.bottomCta.body}</p>
            </div>
            <LinkButton href={primaryCtaHref} data-growth-event={matchEvent} variant="primary" size="large">
              {copy.bottomCta.ctaLabel} →
            </LinkButton>
          </div>
        </Card>
      </section>
    </>
  )
}

export interface CollectionsHubViewProps {
  locale: LaunchLocale
  copy: CollectionsHubCopy
  ui: CollectionUiLabels
  releaseDate: string
  stats: [string, string, string, string]
  jsonLd: unknown
}

export function CollectionsHubView({
  locale,
  copy,
  ui,
  releaseDate,
  stats,
  jsonLd,
}: CollectionsHubViewProps) {
  const formattedRelease = formatDate(releaseDate, locale, releaseDate)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <nav className={`atlas-container ${styles.breadcrumb}`} aria-label={ui.collections}>
        <ol className={styles.breadcrumbList}>
          <li>
            <Link href={`/${locale}`}>{ui.home}</Link>
            <span aria-hidden="true">/</span>
          </li>
          <li aria-current="page" className={styles.breadcrumbCurrent}>
            {ui.collections}
          </li>
        </ol>
      </nav>
      <PageHero
        variant="compact"
        eyebrow={`${copy.eyebrow} · ${ui.verified}: ${formattedRelease}`}
        title={copy.title}
        description={copy.description}
        actions={
          <>
            <LinkButton href={`/${locale}/match`} variant="primary" size="medium">
              {copy.primaryCtaLabel} →
            </LinkButton>
            <LinkButton href={`/${locale}/universities`} variant="ghost" size="medium">
              {copy.secondaryCtaLabel}
            </LinkButton>
          </>
        }
        meta={
          <span>
            {ui.releasePrefix}: <time dateTime={releaseDate}>{formattedRelease}</time>
          </span>
        }
      />

      <section className="atlas-container atlas-section section-block--tight">
        <div className="stat-strip">
          {copy.statLabels.map((label, index) => (
            <div className="stat" key={label}>
              <strong>{stats[index]}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <div className="notice">{copy.methodologyNotice}</div>
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <SectionHeading
          title={copy.cardsTitle}
          description={copy.cardsDescription}
          level={2}
        />
        <div className={styles.hubGrid}>
          {COLLECTION_SLUGS.map((slug) => {
            const card = copy.cards[slug]
            return (
              <Card as="article" accent="jade" key={slug}>
                <div className="atlas-card__header">
                  <Badge tone="jade">{card.eyebrow}</Badge>
                </div>
                <div className="atlas-card__body">
                  <h3 className="atlas-card__title">
                    <Link href={`/${locale}/collections/${slug}`}>{card.title}</Link>
                  </h3>
                  <p className="atlas-card__description">{card.description}</p>
                </div>
                <div className="atlas-card__footer">
                  <LinkButton href={`/${locale}/collections/${slug}`} variant="primary" size="small">
                    {card.ctaLabel} →
                  </LinkButton>
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      <section className="atlas-container atlas-section section-block--tight">
        <SectionHeading
          title={copy.specialCollectionsTitle}
          description={copy.specialCollectionsDescription}
          level={2}
        />
        <div className={styles.hubGrid}>
          <Card as="article" accent="vermilion">
            <div className="atlas-card__header">
              <Badge tone="vermilion">{copy.doubleFirstClassCard.eyebrow}</Badge>
            </div>
            <div className="atlas-card__body">
              <h3 className="atlas-card__title">
                <Link href={`/${locale}/double-first-class`}>{copy.doubleFirstClassCard.title}</Link>
              </h3>
              <p className="atlas-card__description">{copy.doubleFirstClassCard.description}</p>
            </div>
            <div className="atlas-card__footer">
              <LinkButton href={`/${locale}/double-first-class`} variant="secondary" size="small">
                {copy.doubleFirstClassCard.ctaLabel} →
              </LinkButton>
            </div>
          </Card>

          <Card as="article" accent="vermilion">
            <div className="atlas-card__header">
              <Badge tone="vermilion">{copy.visualMediaCard.eyebrow}</Badge>
            </div>
            <div className="atlas-card__body">
              <h3 className="atlas-card__title">
                <Link href={`/${locale}/visual-media`}>{copy.visualMediaCard.title}</Link>
              </h3>
              <p className="atlas-card__description">{copy.visualMediaCard.description}</p>
            </div>
            <div className="atlas-card__footer">
              <LinkButton href={`/${locale}/visual-media`} variant="secondary" size="small">
                {copy.visualMediaCard.ctaLabel} →
              </LinkButton>
            </div>
          </Card>
        </div>
      </section>
    </>
  )
}
