'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/Badge'
import { LinkButton } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { FavoriteButton } from './FavoriteButton'
import styles from './DecisionRecordCards.module.css'

// Share the repeated HTML template across Flight navigations. The server still
// renders every card and decides which facts, links and labels may be shown.
type Preview = {
  title: string
  school?: string
  degree?: string
  badges: ReactNode
  facts: [label: string, value: ReactNode][]
  detailsHref: string
  detailsLabel: string
}

export function ProgramPreview({
  title, school, degree, badges, signal, facts, tuition, detailsHref, detailsLabel, apply,
  programId, saveLabel, savedLabel, source,
}: Preview & {
  signal?: ReactNode
  tuition?: ReactNode
  apply?: ReactNode
  programId: string
  saveLabel: string
  savedLabel: string
  source?: {
    provider: string
    captured: string
    matchHref: string
    matchLabel: string
    href?: string
    label: string
  }
}) {
  return <Card className={`record-card ${styles.card} ${styles.programCard}`} data-program-preview data-source-status={source ? 'source-collected' : undefined}>
    <div className={styles.identityRow}>
      {degree ? <Badge tone="vermilion">{degree}</Badge> : null}
      {badges}
    </div>
    <div className={styles.programIdentity}>
      <h3 className={`record-card__title ${styles.programTitle}`}>{title}</h3>
      {school !== undefined ? <p className="record-card__place">{school}</p> : null}
    </div>
    {signal}
    <dl className={`record-facts ${styles.supportingFacts}`}>
      {tuition}
      {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
    {source ? <p className="record-card__place">{source.provider}{source.captured}</p> : null}
    <div className={source ? 'record-card__actions' : `record-card__actions ${styles.programActions}`}>
      <LinkButton href={detailsHref} variant="secondary" size="small">{detailsLabel}</LinkButton>
      {apply}
      <FavoriteButton programId={programId} saveLabel={saveLabel} savedLabel={savedLabel} />
      {source ? <Link className="text-link" prefetch={false} href={source.matchHref}>{source.matchLabel} →</Link> : null}
      {source?.href ? <a className="text-link" href={source.href} target="_blank" rel="noopener noreferrer">{source.label} ↗</a> : null}
    </div>
  </Card>
}

export function PartialProgramPreview({
  title, school, badges, facts, detailsHref, detailsLabel, consultationHref, consultationLabel,
}: Omit<Preview, 'degree'> & { consultationHref: string; consultationLabel: string }) {
  return <article className="atlas-card" data-testid="partial-evidence-card">
    <div className="atlas-card__meta">{badges}</div>
    <h3 className="atlas-card__title">{title}</h3>
    <p className="atlas-card__description">{school}</p>
    <dl className="record-facts">
      {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
    <div className="record-card__actions">
      <LinkButton href={detailsHref} variant="secondary" size="small">{detailsLabel}</LinkButton>
      <Link prefetch={false} rel="nofollow" className="text-link" href={consultationHref}>{consultationLabel}</Link>
    </div>
  </article>
}
