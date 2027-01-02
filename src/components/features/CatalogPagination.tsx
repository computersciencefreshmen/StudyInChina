import { LinkButton } from '@/components/ui'
import { ProgramPageLink } from './ProgramPageLink'
import type { CatalogExplorerText } from './CatalogFilterSummary'
import styles from './CatalogExplorerControls.module.css'

export function CatalogPagination({
  ariaLabel,
  nextHref,
  nextLabel,
  page,
  pageCount,
  position,
  previousHref,
  previousLabel,
  webRevision,
  text,
}: {
  ariaLabel: string
  nextHref: string | undefined
  nextLabel: string
  page: number
  pageCount: number
  position: 'top' | 'bottom'
  previousHref: string | undefined
  previousLabel: string
  webRevision?: string
  text: CatalogExplorerText
}) {
  if (pageCount <= 1) return null
  function link(href: string, label: string, rel: 'prev' | 'next') {
    return webRevision
      ? <ProgramPageLink href={href} revision={webRevision} label={label} rel={rel} />
      : <LinkButton variant="ghost" rel={rel} href={href}>{label}</LinkButton>
  }

  return <nav
    className={`${styles.pagination} ${position === 'top' ? styles.paginationTop : styles.paginationBottom}`}
    aria-label={`${ariaLabel} · ${position === 'top' ? text.topPagination : text.bottomPagination}`}
  >
    {previousHref
      ? link(previousHref, previousLabel, 'prev')
      : <span className={styles.placeholder} aria-hidden="true" />}
    <strong className={styles.page}>{text.page} {page} / {pageCount}</strong>
    {nextHref
      ? link(nextHref, nextLabel, 'next')
      : <span className={styles.placeholder} aria-hidden="true" />}
  </nav>
}
