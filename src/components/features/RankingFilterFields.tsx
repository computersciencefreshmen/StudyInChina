import type { CSSProperties } from 'react'
import { RoundedSelect } from '@/components/ui/RoundedSelect'
import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import type { University } from '@/lib/data/types'
import { formatDate } from '@/lib/data/format'
import { getTodayDate } from '@/lib/data/freshness'
import {
  effectiveUniversityRankings, rankingEditionLabel, rankingFilterKeys, rankingFilterLabel, rankingFilterOptions, rankingFilterText,
  type RankingFilters,
} from '@/lib/data/rankings'

export function RankingFilterFields({ filters, locale, prefix, allLabel }: {
  filters: RankingFilters; locale: LaunchLocale; prefix: string; allLabel: string
}) {
  return <>
    {rankingFilterKeys.map((key) => <div className="field" key={key}>
      <label htmlFor={`${prefix}-${key}`}>{rankingFilterLabel(key, locale)}</label>
      <RoundedSelect id={`${prefix}-${key}`} name={key} aria-label={rankingFilterLabel(key, locale)} defaultValue={filters[key] ?? ''}>
        <option value="">{allLabel}</option>
        {rankingFilterOptions(locale).map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </RoundedSelect>
    </div>)}
  </>
}

export function RankingNotice({ locale }: { locale: LaunchLocale }) {
  return <p className="meta-text">{rankingFilterText(locale).notice}</p>
}

export function UniversityRankingLinks({ university, locale, style }: { university: University; locale: LaunchLocale; style?: CSSProperties }) {
  const rankings = effectiveUniversityRankings(university)
  if (!rankings.length) return null
  const copy = getMessages(locale).common
  const today = getTodayDate()
  const latest = [...new Map([...rankings].sort((left, right) => left.year - right.year).map((ranking) => [ranking.system, ranking])).values()]
  return <div className="tag-list" style={style}>
    {latest.map((ranking) => {
      const key = rankingFilterKeys.find((item) => ({ qsRankMax: 'qs', theRankMax: 'the', usNewsRankMax: 'usnews', arwuRankMax: 'arwu' }[item] === ranking.system))!
      return <div
        key={`${ranking.system}-${ranking.year}`}
        style={{
          display: 'inline-flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          gap: '0.25rem 0.65rem',
          maxWidth: '100%',
          padding: '0.35rem 0.75rem',
          border: '1px solid var(--atlas-line)',
          borderRadius: '999px',
          background: 'var(--atlas-paper-bright)',
        }}
      >
        <a className="text-link" href={ranking.sourceUrl} target="_blank" rel="noreferrer">
          {rankingFilterLabel(key, locale)} {rankingEditionLabel(ranking)}: {ranking.rankLabel} ↗
        </a>{' '}
        <small className="meta-text">{copy.lastVerified}: <time dateTime={ranking.checkedAt}>{formatDate(ranking.checkedAt, locale, '—')}</time>{ranking.reviewAfter && ranking.reviewAfter < today ? ` · ${copy.stale}` : ''}</small>
      </div>
    })}
  </div>
}
