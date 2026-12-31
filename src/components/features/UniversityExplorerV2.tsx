import { RoundedSelect } from '@/components/ui/RoundedSelect'
import Link from 'next/link'
import { getUniversitySummary } from '@/lib/data/university-enrichment'
import { Badge, Button, Card, EmptyState, LinkButton, VerificationBadge } from '@/components/ui'
import type { LaunchLocale } from '@/i18n/config'
import { matchNavCopy } from '@/i18n/cv-match-entry'
import type { Messages } from '@/i18n/messages'
import {
  normalizeProgramField,
  programFieldLabel,
  programFieldTaxonomy,
} from '@/lib/data/fields'
import { localize } from '@/lib/data/format'
import { rankingFilterKeys, rankingFilterLabel, rankingFilterOptions, type RankingFilterKey } from '@/lib/data/rankings'
import { regionLabels } from '@/lib/data/labels'
import {
  universityCatalogHref,
  type UniversityCatalogResult,
} from '@/lib/university-catalog'
import {
  CatalogFilterSummary,
  catalogExplorerText,
  type CatalogFilterChip,
} from './CatalogFilterSummary'
import { CatalogPagination } from './CatalogPagination'
import { CollapsibleFilterDrawer } from './CollapsibleFilterDrawer'
import { RankingFilterFields, RankingNotice, UniversityRankingLinks } from './RankingFilterFields'
import styles from './ProgramExplorerV2.module.css'

type ExplorerLabels = {
  apply: string
  defaultOrder: string
  nameOrder: string
  next: string
  pagination: string
  previous: string
  programsMost: string
  scholarshipsMost: string
  sortBy: string
  programsPending: string
}

const labels: Record<LaunchLocale, ExplorerLabels> = {
  en: { apply: 'Apply filters', defaultOrder: 'Default order', nameOrder: 'University A–Z', next: 'Next', pagination: 'University catalogue pages', previous: 'Previous', programsMost: 'Most programs', scholarshipsMost: 'Most scholarships', sortBy: 'Sort by', programsPending: 'Program information pending' },
  zh: { apply: '应用筛选', defaultOrder: '默认顺序', nameOrder: '大学名称 A–Z', next: '下一页', pagination: '高校目录分页', previous: '上一页', programsMost: '项目数量最多', scholarshipsMost: '奖学金数量最多', sortBy: '排序方式', programsPending: '项目资料待补充' },
  ru: { apply: 'Применить фильтры', defaultOrder: 'По умолчанию', nameOrder: 'Вуз A–Я', next: 'Далее', pagination: 'Страницы каталога вузов', previous: 'Назад', programsMost: 'Больше всего программ', scholarshipsMost: 'Больше всего стипендий', sortBy: 'Сортировка', programsPending: 'Сведения о программах пока не добавлены' },
  de: { apply: 'Filter anwenden', defaultOrder: 'Standardreihenfolge', nameOrder: 'Hochschule A–Z', next: 'Weiter', pagination: 'Hochschulkatalogseiten', previous: 'Zurück', programsMost: 'Meiste Studiengänge', scholarshipsMost: 'Meiste Stipendien', sortBy: 'Sortieren nach', programsPending: 'Programminformationen werden ergänzt' },
  fr: { apply: 'Appliquer les filtres', defaultOrder: 'Ordre par défaut', nameOrder: 'Établissement A–Z', next: 'Suivant', pagination: 'Pages du catalogue des universités', previous: 'Précédent', programsMost: 'Plus de programmes', scholarshipsMost: 'Plus de bourses', sortBy: 'Trier par', programsPending: 'Informations sur les programmes à compléter' },
  es: { apply: 'Aplicar filtros', defaultOrder: 'Orden predeterminado', nameOrder: 'Universidad A–Z', next: 'Siguiente', pagination: 'Páginas del catálogo de universidades', previous: 'Anterior', programsMost: 'Más programas', scholarshipsMost: 'Más becas', sortBy: 'Ordenar por', programsPending: 'Información de programas pendiente' },
}

const cscRoutesLabel: Record<LaunchLocale, string> = {
  en: 'CSC & national routes →',
  zh: 'CSC 及国家级奖学金通道 →',
  ru: 'CSC и нац. стипендии →',
  de: 'CSC & nationale Wege →',
  fr: 'CSC et bourses d’État →',
  es: 'CSC y rutas nacionales →',
}

type SelectOption = { value: string; label: string }
type UniversityFilterKey = 'query' | 'city' | 'region' | 'discipline' | 'sort' | RankingFilterKey

function selectedLabel(options: SelectOption[], value: string): string {
  return options.find((option) => option.value === value)?.label ?? value
}

function disciplineLabel(value: string, locale: LaunchLocale): string {
  const normalized = normalizeProgramField(value)
  return normalized ? programFieldLabel(normalized, locale) : value
}

export function UniversityExplorerV2({
  result,
  locale,
  messages,
}: {
  result: UniversityCatalogResult
  locale: LaunchLocale
  messages: Messages
}) {
  const text = labels[locale]
  const filters = result.filters
  const controls = catalogExplorerText(locale)
  const cityOptions = result.cityOptions
    .map((option) => ({ value: option.value, label: localize(option.name, locale) }))
  const regionOptions = Object.entries(regionLabels(locale))
    .map(([value, label]) => ({ value, label }))
  const disciplineOptions = programFieldTaxonomy(locale)
    .map(({ key, label }) => ({ value: key, label }))
  const sortOptions: SelectOption[] = [
    { value: 'default', label: text.defaultOrder },
    { value: 'name', label: text.nameOrder },
    { value: 'programs-desc', label: text.programsMost },
    { value: 'scholarships-desc', label: text.scholarshipsMost },
  ]
  const chipHref = (key: UniversityFilterKey) => universityCatalogHref(locale, {
    ...filters,
    [key]: key === 'sort' ? 'default' : '',
    page: 1,
    cursor: '',
    cursorHistory: [],
    nextCursor: '',
  }, 1)
  const activeFilters: CatalogFilterChip[] = []
  const addFilter = (key: UniversityFilterKey, label: string, value: string) => {
    if (value) activeFilters.push({ key, label, value, href: chipHref(key) })
  }
  addFilter('query', messages.common.search, filters.query)
  addFilter('city', messages.universities.cityFilter, selectedLabel(cityOptions, filters.city))
  addFilter('region', messages.universities.regionFilter, selectedLabel(regionOptions, filters.region))
  addFilter('discipline', messages.universities.fieldFilter, selectedLabel(disciplineOptions, filters.discipline))
  for (const key of rankingFilterKeys) addFilter(key, rankingFilterLabel(key, locale), selectedLabel(rankingFilterOptions(locale), filters[key] ?? ''))
  if (filters.sort !== 'default') addFilter('sort', text.sortBy, selectedLabel(sortOptions, filters.sort))
  const advancedFilterCount = [
    filters.region,
    filters.sort === 'default' ? '' : filters.sort,
  ].filter(Boolean).length
  const drawerFilterCount = activeFilters.filter((filter) => filter.key !== 'query').length

  return <>
    <form
      className={`filter-panel ${styles.panel}`}
      role="search"
      aria-label={messages.universities.title}
      action={`/${locale}/universities`}
      method="get"
    >
      <CollapsibleFilterDrawer
        drawerId="university-filters-drawer"
        locale={locale}
        activeFilterCount={drawerFilterCount}
        searchRowClassName={styles.searchRow}
        toggleClassName={styles.filterToggle}
        drawerClassName={styles.drawer}
        searchRow={
          <>
            <div className={`field ${styles.searchField}`}>
              <label htmlFor="university-search" className={styles.searchLabel}>{messages.common.search}</label>
              <input id="university-search" name="q" defaultValue={filters.query} placeholder={messages.universities.searchPlaceholder} />
            </div>
            <Button type="submit" className={styles.searchSubmit}>{messages.common.search}</Button>
          </>
        }
      >
        <div className={`${styles.primaryGrid} ${styles.primaryGridSix}`}>
      <div className="field">
        <label htmlFor="university-city">{messages.universities.cityFilter}</label>
        <RoundedSelect id="university-city" name="city" defaultValue={filters.city}>
          <option value="">{messages.common.all}</option>
          {result.cityOptions.map((city) => <option value={city.value} key={city.value}>{localize(city.name, locale)}</option>)}
        </RoundedSelect>
      </div>
      <div className="field">
        <label htmlFor="university-discipline">{messages.universities.fieldFilter}</label>
        <RoundedSelect id="university-discipline" name="discipline" defaultValue={filters.discipline}>
          <option value="">{messages.common.all}</option>
          {programFieldTaxonomy(locale).map(({ key, label }) => <option value={key} key={key}>{label}</option>)}
        </RoundedSelect>
      </div>
      <RankingFilterFields filters={filters} locale={locale} prefix="university" allLabel={messages.common.all} />
        </div>
        <div className={styles.rankingNotice}>
          <RankingNotice locale={locale} />
        </div>
        <details className={styles.advanced} open={advancedFilterCount > 0}>
          <summary>{controls.advancedFilters}{advancedFilterCount ? ` (${advancedFilterCount})` : ''}</summary>
          <div className={styles.advancedGrid}>
      <div className="field">
        <label htmlFor="university-region">{messages.universities.regionFilter}</label>
        <RoundedSelect id="university-region" name="region" defaultValue={filters.region}>
          <option value="">{messages.common.all}</option>
          {Object.entries(regionLabels(locale)).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
        </RoundedSelect>
      </div>
      <div className="field">
        <label htmlFor="university-sort">{text.sortBy}</label>
        <RoundedSelect id="university-sort" name="sort" defaultValue={filters.sort}>
          <option value="default">{text.defaultOrder}</option>
          <option value="name">{text.nameOrder}</option>
          <option value="programs-desc">{text.programsMost}</option>
          <option value="scholarships-desc">{text.scholarshipsMost}</option>
        </RoundedSelect>
      </div>
          </div>
        </details>
        <div className={styles.actions}>
          <Button type="submit">{text.apply}</Button>
          <LinkButton variant="ghost" href={`/${locale}/universities`}>{messages.common.clear}</LinkButton>
        </div>
      </CollapsibleFilterDrawer>
    </form>

    <CatalogFilterSummary
      activeFilters={activeFilters}
      clearAllHref={`/${locale}/universities`}
      clearAllLabel={messages.common.clear}
      itemCount={result.items.length}
      page={result.page}
      pageSize={result.pageSize}
      resultLabel={messages.universities.results}
      text={controls}
      total={result.total}
      totalExact={result.totalExact}
    />
    <CatalogPagination
      ariaLabel={text.pagination}
      nextHref={result.page < result.pageCount
        ? universityCatalogHref(locale, filters, result.page + 1)
        : undefined}
      nextLabel={text.next}
      page={result.page}
      pageCount={result.pageCount}
      position="top"
      previousHref={result.page > 1 && filters.cursorHistory.length > 0
        ? universityCatalogHref(locale, filters, result.page - 1)
        : undefined}
      previousLabel={text.previous}
      text={controls}
    />

    {result.items.length ? (
      <div className="content-grid">
        {result.items.map(({ institution, city, disciplines, programCount, scholarshipCount }) => {
          const region = institution.region ?? city?.region ?? null
          return <Card key={institution.id} className="record-card" accent={institution.featured ? 'vermilion' : 'none'}>
            <div className="record-card__top">
              <Badge tone="blue">{region ? regionLabels(locale)[region] : messages.common.unknown}</Badge>
              <VerificationBadge collection="universities" recordId={institution.id}
                status={institution.status}
                verifiedAt={institution.verifiedAt}
                locale={locale}
                verifiedDateLabel={messages.common.lastVerified}
                labels={{ verified: messages.common.verified, stale: messages.common.stale, draft: messages.common.draft, archived: messages.common.archived }}
              />
            </div>
            <div>
              <h2 className="record-card__title">{localize(institution.name, locale)}</h2>
              {city ? <p className="record-card__place">⌖ {localize(city.name, locale)}</p> : null}
            </div>
            <p className="record-card__summary">{localize(getUniversitySummary(institution.slug, institution.summary), locale)}</p>
            <UniversityRankingLinks university={institution} locale={locale} />
            <div className="tag-list">
              {disciplines.slice(0, 3).map((discipline) => (
                <Badge key={discipline} tone="neutral">{disciplineLabel(discipline, locale)}</Badge>
              ))}
            </div>
            <dl className="record-facts">
              <div><dt>{messages.universities.programs}</dt><dd data-program-count={programCount}>
                {programCount > 0
                  ? <Link prefetch={false} href={`/${locale}/programs?institution=${encodeURIComponent(institution.slug)}`}>{programCount}</Link>
                  : <span data-testid="university-program-information-pending">{text.programsPending}</span>}
              </dd></div>
              <div><dt>{messages.universities.funding}</dt><dd data-scholarship-count={scholarshipCount}>
                {scholarshipCount > 0
                  ? <Link prefetch={false} href={`/${locale}/scholarships?institution=${encodeURIComponent(institution.slug)}`}>{scholarshipCount}</Link>
                  : <Link prefetch={false} href={`/${locale}/collections/csc-2027-deadlines`}>{cscRoutesLabel[locale]}</Link>}
              </dd></div>
            </dl>
            <div className="record-card__actions">
              <LinkButton href={`/${locale}/universities/${institution.slug}`} variant="secondary" size="small">{messages.common.viewDetails}</LinkButton>
              {institution.admissionsUrl
                ? <a className="text-link" href={institution.admissionsUrl} target="_blank" rel="noreferrer">{messages.universities.admission} ↗</a>
                : <a className="text-link" href={institution.officialUrl} target="_blank" rel="noreferrer">{messages.common.officialSource} ↗</a>}
            </div>
          </Card>
        })}
      </div>
    ) : <EmptyState title={messages.universities.noResults} action={<><LinkButton href={`/${locale}/universities`} variant="secondary" size="small">{messages.common.clear}</LinkButton><LinkButton href={`/${locale}/match`} size="small">{matchNavCopy(locale).tryAiMatch} →</LinkButton></>} />}

    <CatalogPagination
      ariaLabel={text.pagination}
      nextHref={result.page < result.pageCount
        ? universityCatalogHref(locale, filters, result.page + 1)
        : undefined}
      nextLabel={text.next}
      page={result.page}
      pageCount={result.pageCount}
      position="bottom"
      previousHref={result.page > 1 && filters.cursorHistory.length > 0
        ? universityCatalogHref(locale, filters, result.page - 1)
        : undefined}
      previousLabel={text.previous}
      text={controls}
    />
  </>
}
