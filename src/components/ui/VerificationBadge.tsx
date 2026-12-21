import { Badge } from './Badge'

export type VerificationStatus = 'verified' | 'stale' | 'draft' | 'archived'

const defaultLabels: Record<VerificationStatus, string> = {
  verified: 'Verified',
  stale: 'Needs review',
  draft: 'Draft',
  archived: 'Archived',
}

const tones = {
  verified: 'jade',
  stale: 'warning',
  draft: 'neutral',
  archived: 'danger',
} as const

export interface VerificationBadgeProps {
  status: VerificationStatus
  verifiedAt?: string | null
  locale?: string
  labels?: Partial<Record<VerificationStatus, string>>
  verifiedDateLabel?: string
  showDate?: boolean
  className?: string
  collection?: string
  recordId?: string
}

export function VerificationBadge({
  status,
  verifiedAt,
  locale = 'en',
  labels,
  verifiedDateLabel = 'Checked',
  showDate = true,
  className,
}: VerificationBadgeProps) {
  let formattedDate: string | null = null

  if (showDate && verifiedAt) {
    // Audit dates name a calendar day, so the viewer's timezone must not shift it.
    const date = new Date(verifiedAt)
    if (!Number.isNaN(date.getTime())) {
      try {
        formattedDate = new Intl.DateTimeFormat(locale, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          timeZone: 'UTC',
        }).format(date)
      } catch {
        formattedDate = new Intl.DateTimeFormat('en', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          timeZone: 'UTC',
        }).format(date)
      }
    }
  }

  const statusLabel = labels?.[status] ?? defaultLabels[status] ?? ''
  const trimmedStatus = statusLabel.trim()
  const trimmedDateLabel = (verifiedDateLabel ?? '').trim()
  const avoidsDuplicatePrefix = (
    status === 'verified'
    && trimmedStatus.length > 0
    && trimmedDateLabel.toLowerCase().startsWith(trimmedStatus.toLowerCase())
  )
  const label = formattedDate
    ? avoidsDuplicatePrefix
      ? `${verifiedDateLabel} ${formattedDate}`
      : statusLabel
        ? `${statusLabel} · ${verifiedDateLabel} ${formattedDate}`
        : `${verifiedDateLabel} ${formattedDate}`
    : statusLabel

  return (
    <Badge tone={tones[status] ?? 'neutral'} dot className={className} title={label}>
      {label}
    </Badge>
  )
}
