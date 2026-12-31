import { LocalizedProgramCard } from '@/components/features/LocalizedProgramCard'
import { RoundedSelect } from '@/components/ui/RoundedSelect'
import Link from 'next/link'
import { Badge, Button, EmptyState, LinkButton } from '@/components/ui'
import type { LaunchLocale } from '@/i18n/config'
import { matchNavCopy } from '@/i18n/cv-match-entry'
import { getLifecycleCopy } from '@/i18n/lifecycle'
import type { Messages } from '@/i18n/messages'
import { consultationLabels, programConsultationHref } from '@/i18n/program-consultation'
import { isProgramField, programFieldTaxonomy } from '@/lib/data/fields'
import { isNeedsRefreshRecord } from '@/lib/data/freshness'
import { rankingFilterKeys, rankingFilterLabel, rankingFilterOptions, type RankingFilterKey } from '@/lib/data/rankings'
import { formatCny, localize, localizeProgramText } from '@/lib/data/format'
import { RankingFilterFields, RankingNotice } from './RankingFilterFields'
import { degreeLabels, languageLabel } from '@/lib/data/labels'
import {
  programCatalogHref,
  type ProgramCatalogResult,
} from '@/lib/program-catalog'
import {
  CatalogFilterSummary,
  catalogExplorerText,
  type CatalogFilterChip,
} from './CatalogFilterSummary'
import { CatalogPagination } from './CatalogPagination'
import { CollapsibleFilterDrawer } from './CollapsibleFilterDrawer'
import { CatalogFreshnessNote } from './DataFreshnessPanel'
import { CollectedProgramCard } from './CollectedProgram'
import type { UnifiedProgramItem, UnifiedProgramResult } from '@/lib/unified-programs'
import styles from './ProgramExplorerV2.module.css'

const labels: Record<LaunchLocale, {
  apply: string
  defaultOrder: string
  next: string
  pagination: string
  previous: string
  sortBy: string
  linkedScholarship: string
  statusShortcuts: string
  resultsHeading: string
}> = {
  en: { apply: 'Apply filters', defaultOrder: 'Default order', next: 'Next', pagination: 'Program catalogue pages', previous: 'Previous', sortBy: 'Sort by', linkedScholarship: 'Linked scholarship', statusShortcuts: 'Application status shortcuts', resultsHeading: 'Program results' },
  zh: { apply: '应用筛选', defaultOrder: '默认顺序', next: '下一页', pagination: '项目目录分页', previous: '上一页', sortBy: '排序方式', linkedScholarship: '有关联奖学金', statusShortcuts: '申请状态快捷筛选', resultsHeading: '项目列表' },
  ru: { apply: 'Применить фильтры', defaultOrder: 'По умолчанию', next: 'Далее', pagination: 'Страницы каталога программ', previous: 'Назад', sortBy: 'Сортировка', linkedScholarship: 'Есть связанная стипендия', statusShortcuts: 'Быстрый выбор статуса заявки', resultsHeading: 'Список программ' },
  de: { apply: 'Filter anwenden', defaultOrder: 'Standardreihenfolge', next: 'Weiter', pagination: 'Studiengangseiten', previous: 'Zurück', sortBy: 'Sortieren nach', linkedScholarship: 'Verknüpftes Stipendium', statusShortcuts: 'Schnellfilter für Bewerbungsstatus', resultsHeading: 'Studiengänge' },
  fr: { apply: 'Appliquer les filtres', defaultOrder: 'Ordre par défaut', next: 'Suivant', pagination: 'Pages du catalogue des programmes', previous: 'Précédent', sortBy: 'Trier par', linkedScholarship: 'Bourse associée', statusShortcuts: 'Filtres rapides du statut de candidature', resultsHeading: 'Résultats des programmes' },
  es: { apply: 'Aplicar filtros', defaultOrder: 'Orden predeterminado', next: 'Siguiente', pagination: 'Páginas del catálogo de programas', previous: 'Anterior', sortBy: 'Ordenar por', linkedScholarship: 'Beca vinculada', statusShortcuts: 'Filtros rápidos del estado de solicitud', resultsHeading: 'Resultados de programas' },
}

type SelectOption = { value: string; label: string }
const incompleteMatch: Record<LaunchLocale, string> = {
  en: 'Additional listings have insufficient evidence for these filters',
  zh: '另有以下数量的项目缺少判断当前筛选条件的证据',
  fr: 'Autres formations dont les informations ne suffisent pas pour ces filtres',
  de: 'Weitere Angebote mit unzureichenden Angaben für diese Filter',
  ru: 'Другие программы с недостаточными данными для этих фильтров',
  es: 'Otros programas con información insuficiente para estos filtros',
}
const partialSectionCopy: Record<LaunchLocale, {
  heading: string
  notice: string
  officialBadge: string
  collectedBadge: string
}> = {
  en: {
    heading: 'Partial-evidence listings matching your core criteria',
    notice: 'Partial-evidence listings matching your core criteria (unconfirmed tuition/dates — verify on official page)',
    officialBadge: 'Official · Unconfirmed cycle details',
    collectedBadge: 'Source collected · Unverified',
  },
  zh: {
    heading: '符合核心条件的待核验 / 部分信息项目',
    notice: '以下项目符合您的核心条件，但学费或招生日期尚未完全确认（请前往项目页及官网核实）',
    officialBadge: '官方 · 周期详情待确认',
    collectedBadge: '来源采集 · 待官网核验',
  },
  ru: {
    heading: 'Программы с неполными данными, подходящие по основным критериям',
    notice: 'Совпадают по основным критериям, но стоимость или даты приёма не подтверждены (проверьте на официальной странице)',
    officialBadge: 'Официально · данные уточняются',
    collectedBadge: 'Из источника · не проверено',
  },
  de: {
    heading: 'Angebote mit Teilnachweis für Ihre Hauptkriterien',
    notice: 'Passend zu Ihren Hauptkriterien, aber Gebühren oder Fristen sind noch unbestätigt (bitte auf der Originalseite prüfen)',
    officialBadge: 'Offiziell · Details unbestätigt',
    collectedBadge: 'Aus Quelle · Ungeprüft',
  },
  fr: {
    heading: 'Programmes à informations partielles correspondant à vos critères principaux',
    notice: 'Correspondent à vos critères principaux, mais frais ou dates non confirmés (vérifiez sur la page officielle)',
    officialBadge: 'Officiel · Détails à confirmer',
    collectedBadge: 'Collecté · Non vérifié',
  },
  es: {
    heading: 'Programas con evidencia parcial que coinciden con tus criterios principales',
    notice: 'Coinciden con tus criterios principales, pero matrícula o fechas sin confirmar (verifica en la página oficial)',
    officialBadge: 'Oficial · Ciclo por confirmar',
    collectedBadge: 'Recopilado · Sin verificar',
  },
}
type ProgramFilterKey =
  | 'query'
  | 'degree'
  | 'discipline'
  | 'language'
  | 'institution'
  | 'city'
  | 'intake'
  | 'applicationState'
  | 'tuition'
  | 'scholarship'
  | 'sort'
  | RankingFilterKey

function selectedLabel(options: SelectOption[], value: string): string {
  return options.find((option) => option.value === value)?.label ?? value
}

export function ProgramExplorerV2({
  result,
  locale,
  messages,
  today,
}: {
  result: ProgramCatalogResult | UnifiedProgramResult
  locale: LaunchLocale
  messages: Messages
  today: string
}) {
  const text = labels[locale]
  const lifecycleCopy = getLifecycleCopy(locale)
  const filters = result.filters
  const controls = catalogExplorerText(locale)
  const degreeOptions = Object.entries(degreeLabels(locale))
    .map(([value, label]) => ({ value, label }))
  const disciplineOptions = programFieldTaxonomy(locale)
    .map(({ key, label }) => ({ value: key, label }))
  const languageOptions = ['Chinese', 'English', 'Bilingual']
    .map((value) => ({ value, label: languageLabel(value, locale) }))
  const universityOptions = result.universityOptions
    .map((option) => ({ value: option.value, label: localize(option.name, locale) }))
  const cityOptions = result.cityOptions
    .map((option) => ({ value: option.value, label: localize(option.name, locale) }))
  const intakeOptions: SelectOption[] = [
    { value: 'spring', label: messages.programs.springIntake },
    { value: 'autumn', label: messages.programs.autumnIntake },
    { value: 'other', label: messages.programs.otherIntake },
  ]
  const statusOptions: SelectOption[] = [
    { value: 'open', label: messages.common.openNow },
    { value: 'upcoming', label: messages.programs.upcoming },
    { value: 'closed', label: messages.programs.applicationsClosed },
    { value: 'rolling', label: messages.programs.rolling },
    { value: 'dates-published', label: messages.programs.datePublished },
    { value: 'not-announced', label: messages.programs.notAnnounced },
  ]
  const tuitionOptions: SelectOption[] = [
    { value: 'known', label: messages.programs.known },
    { value: 'unknown', label: messages.programs.unannounced },
    { value: 'under-20000', label: '≤ ¥20,000' },
    { value: '20000-40000', label: '¥20,001–40,000' },
    { value: 'over-40000', label: '> ¥40,000' },
  ]
  const sortOptions: SelectOption[] = [
    { value: 'default', label: text.defaultOrder },
    { value: 'name', label: `${messages.common.program} A–Z` },
    { value: 'deadline', label: messages.common.deadline },
    { value: 'tuition-asc', label: `${messages.common.tuition} ↑` },
    { value: 'tuition-desc', label: `${messages.common.tuition} ↓` },
  ]
  const chipHref = (key: ProgramFilterKey) => programCatalogHref(locale, {
    ...filters,
    [key]: key === 'sort' ? 'default' : '',
    page: 1,
    partialPage: undefined,
    cursor: '',
    cursorHistory: [],
    nextCursor: '',
  }, 1, 1)
  const activeFilters: CatalogFilterChip[] = []
  const addFilter = (key: ProgramFilterKey, label: string, value: string) => {
    if (value) activeFilters.push({ key, label, value, href: chipHref(key) })
  }
  addFilter('query', messages.common.search, filters.query)
  addFilter('degree', messages.programs.degree, selectedLabel(degreeOptions, filters.degree))
  addFilter('discipline', messages.programs.discipline, selectedLabel(disciplineOptions, filters.discipline))
  addFilter('language', messages.programs.languageFilter, selectedLabel(languageOptions, filters.language))
  addFilter('institution', messages.programs.university, selectedLabel(universityOptions, filters.institution))
  addFilter('city', messages.common.city, selectedLabel(cityOptions, filters.city))
  addFilter('intake', messages.programs.intake, selectedLabel(intakeOptions, filters.intake))
  addFilter('applicationState', messages.programs.statusFilter, selectedLabel(statusOptions, filters.applicationState))
  addFilter('tuition', messages.programs.tuitionFilter, selectedLabel(tuitionOptions, filters.tuition))
  addFilter('scholarship', messages.nav.scholarships, filters.scholarship ? text.linkedScholarship : '')
  for (const key of rankingFilterKeys) addFilter(key, rankingFilterLabel(key, locale), selectedLabel(rankingFilterOptions(locale), filters[key] ?? ''))
  if (filters.sort !== 'default') addFilter('sort', text.sortBy, selectedLabel(sortOptions, filters.sort))
  const advancedFilterCount = [
    filters.institution,
    filters.city,
    filters.intake,
    filters.applicationState,
    filters.tuition,
    filters.scholarship,
    filters.sort === 'default' ? '' : filters.sort,
  ].filter(Boolean).length
  const drawerFilterCount = activeFilters.filter((filter) => filter.key !== 'query').length

  const statusHref = (applicationState: '' | 'open' | 'upcoming') => programCatalogHref(locale, {
    ...filters,
    applicationState,
    page: 1,
    partialPage: undefined,
    cursor: '',
    cursorHistory: [],
    nextCursor: '',
  }, 1, 1)

  const presetLabels = {
    en: { english: 'English-taught', chinese: 'Chinese-taught (HSK)', budget: 'Tuition ≤ ¥20,000', scholarship: 'Scholarship linked' },
    zh: { english: '全英文授课', chinese: '中文授课 (HSK)', budget: '学费 ≤ ¥20,000', scholarship: '含关联奖学金' },
    ru: { english: 'На английском', chinese: 'На китайском (HSK)', budget: 'До ¥20 000', scholarship: 'Со стипендией' },
    de: { english: 'Englischsprachig', chinese: 'Chinesisch (HSK)', budget: '≤ ¥20.000', scholarship: 'Mit Stipendium' },
    fr: { english: 'En anglais', chinese: 'En chinois (HSK)', budget: '≤ 20 000 ¥', scholarship: 'Avec bourse' },
    es: { english: 'En inglés', chinese: 'En chino (HSK)', budget: '≤ ¥20 000', scholarship: 'Con beca' },
  }[locale]

  const presetHref = (patch: Partial<typeof filters>) => programCatalogHref(locale, {
    ...filters,
    ...patch,
    page: 1,
    partialPage: undefined,
    cursor: '',
    cursorHistory: [],
    nextCursor: '',
  }, 1, 1)

  return <>
    <CatalogFreshnessNote locale={locale} today={today} />
    {/* Facet combinations are transient. Keep programme details and normal
        pagination discoverable without inviting crawlers into every permutation. */}
    <nav className={styles.quickFilters} aria-label={text.statusShortcuts}>
      <span>{messages.programs.statusFilter}</span>
      {(['', 'open', 'upcoming'] as const).map((state) => (
        <Link
          prefetch={false}
          key={state}
          rel="nofollow"
          href={statusHref(state)}
          aria-current={filters.applicationState === state ? 'page' : undefined}
          className={`${styles.quickFilter} ${filters.applicationState === state ? styles.isActive : ''}`}
        >
          {state === '' ? messages.common.all : state === 'open' ? messages.common.openNow : messages.programs.upcoming}
        </Link>
      ))}
      <Link
        prefetch={false}
        rel="nofollow"
        href={presetHref({ language: filters.language === 'English' ? '' : 'English' })}
        className={`${styles.quickFilter} ${filters.language === 'English' ? styles.isActive : ''}`}
      >
        {presetLabels.english}
      </Link>
      <Link
        prefetch={false}
        rel="nofollow"
        href={presetHref({ language: filters.language === 'Chinese' ? '' : 'Chinese' })}
        className={`${styles.quickFilter} ${filters.language === 'Chinese' ? styles.isActive : ''}`}
      >
        {presetLabels.chinese}
      </Link>
      <Link
        prefetch={false}
        rel="nofollow"
        href={presetHref({ tuition: filters.tuition === 'under-20000' ? '' : 'under-20000' })}
        className={`${styles.quickFilter} ${filters.tuition === 'under-20000' ? styles.isActive : ''}`}
      >
        {presetLabels.budget}
      </Link>
      <Link
        prefetch={false}
        rel="nofollow"
        href={presetHref({ scholarship: filters.scholarship === 'linked' ? '' : 'linked' })}
        className={`${styles.quickFilter} ${filters.scholarship === 'linked' ? styles.isActive : ''}`}
      >
        {presetLabels.scholarship}
      </Link>
    </nav>
    <form
      className={`filter-panel filter-panel--programs ${styles.panel}`}
      role="search"
      aria-label={messages.programs.title}
      action={`/${locale}/programs`}
      method="get"
    >
      <CollapsibleFilterDrawer
        drawerId="program-filters-drawer"
        locale={locale}
        activeFilterCount={drawerFilterCount}
        searchRowClassName={styles.searchRow}
        toggleClassName={styles.filterToggle}
        drawerClassName={styles.drawer}
        searchRow={
          <>
            <div className={`field ${styles.searchField}`}>
              <label htmlFor="program-search" className={styles.searchLabel}>{messages.common.search}</label>
              <input id="program-search" name="q" defaultValue={filters.query} placeholder={messages.programs.searchPlaceholder} />
            </div>
            <Button type="submit" className={styles.searchSubmit}>{messages.common.search}</Button>
          </>
        }
      >
        <div className={styles.primaryGrid}>
      <div className="field">
        <label htmlFor="program-degree">{messages.programs.degree}</label>
        <RoundedSelect id="program-degree" name="degree" defaultValue={filters.degree}>
          <option value="">{messages.common.all}</option>
          {Object.entries(degreeLabels(locale)).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
        </RoundedSelect>
      </div>
      <div className="field">
        <label htmlFor="program-discipline">{messages.programs.discipline}</label>
        <RoundedSelect id="program-discipline" name="discipline" defaultValue={filters.discipline}>
          <option value="">{messages.common.all}</option>
          {programFieldTaxonomy(locale).map(({ key, label }) => <option value={key} key={key}>{label}</option>)}
        </RoundedSelect>
      </div>
      <div className="field">
        <label htmlFor="program-language">{messages.programs.languageFilter}</label>
        <RoundedSelect id="program-language" name="language" defaultValue={filters.language}>
          <option value="">{messages.common.all}</option>
          {['Chinese', 'English', 'Bilingual'].map((value) => <option value={value} key={value}>{languageLabel(value, locale)}</option>)}
        </RoundedSelect>
      </div>
      <div className="field">
        <label htmlFor="program-tuition">{messages.programs.tuitionFilter}</label>
        <RoundedSelect id="program-tuition" name="tuition" defaultValue={filters.tuition}>
          <option value="">{messages.common.all}</option>
          <option value="known">{messages.programs.known}</option>
          <option value="unknown">{messages.programs.unannounced}</option>
          <option value="under-20000">≤ ¥20,000</option>
          <option value="20000-40000">¥20,001–40,000</option>
          <option value="over-40000">&gt; ¥40,000</option>
        </RoundedSelect>
      </div>
      <RankingFilterFields filters={filters} locale={locale} prefix="program" allLabel={messages.common.all} />
        </div>
        <div className={styles.rankingNotice}>
          <RankingNotice locale={locale} />
        </div>
        <details className={styles.advanced} open={advancedFilterCount > 0}>
          <summary>{controls.advancedFilters}{advancedFilterCount ? ` (${advancedFilterCount})` : ''}</summary>
          <div className={styles.advancedGrid}>
      <div className="field">
        <label htmlFor="program-institution">{messages.programs.university}</label>
        <RoundedSelect id="program-institution" name="institution" defaultValue={filters.institution}>
          <option value="">{messages.common.all}</option>
          {result.universityOptions.map((option) => <option value={option.value} key={option.value}>{localize(option.name, locale)}</option>)}
        </RoundedSelect>
      </div>
      <div className="field">
        <label htmlFor="program-city">{messages.common.city}</label>
        <RoundedSelect id="program-city" name="city" defaultValue={filters.city}>
          <option value="">{messages.common.all}</option>
          {result.cityOptions.map((option) => <option value={option.value} key={option.value}>{localize(option.name, locale)}</option>)}
        </RoundedSelect>
      </div>
      <div className="field">
        <label htmlFor="program-intake">{messages.programs.intake}</label>
        <RoundedSelect id="program-intake" name="intake" defaultValue={filters.intake}>
          <option value="">{messages.common.all}</option>
          <option value="spring">{messages.programs.springIntake}</option>
          <option value="autumn">{messages.programs.autumnIntake}</option>
          <option value="other">{messages.programs.otherIntake}</option>
        </RoundedSelect>
      </div>
      <div className="field">
        <label htmlFor="program-status">{messages.programs.statusFilter}</label>
        <RoundedSelect id="program-status" name="applicationState" defaultValue={filters.applicationState}>
          <option value="">{messages.common.all}</option>
          {statusOptions.map(option => <option value={option.value} key={option.value}>{option.label}</option>)}
        </RoundedSelect>
      </div>
      <div className="field">
        <label htmlFor="program-scholarship">{messages.nav.scholarships}</label>
        <RoundedSelect id="program-scholarship" name="scholarship" defaultValue={filters.scholarship}>
          <option value="">{messages.common.all}</option>
          <option value="linked">{text.linkedScholarship}</option>
        </RoundedSelect>
      </div>
      <div className="field">
        <label htmlFor="program-sort">{text.sortBy}</label>
        <RoundedSelect id="program-sort" name="sort" defaultValue={filters.sort}>
          <option value="default">{text.defaultOrder}</option>
          <option value="name">{messages.common.program} A–Z</option>
          <option value="deadline">{messages.common.deadline}</option>
          <option value="tuition-asc">{messages.common.tuition} ↑</option>
          <option value="tuition-desc">{messages.common.tuition} ↓</option>
        </RoundedSelect>
      </div>
          </div>
        </details>
        <div className={styles.actions}>
          <Button type="submit">{text.apply}</Button>
          <LinkButton variant="ghost" href={`/${locale}/programs`}>{messages.common.clear}</LinkButton>
        </div>
      </CollapsibleFilterDrawer>
    </form>

    <CatalogFilterSummary
      activeFilters={activeFilters}
      clearAllHref={`/${locale}/programs`}
      clearAllLabel={messages.common.clear}
      itemCount={result.items.length}
      page={result.page}
      pageSize={result.pageSize}
      resultLabel={messages.programs.results}
      text={controls}
      total={result.total}
      totalExact={result.totalExact}
    />
      {'sourceConditionsUnknown' in result && result.sourceConditionsUnknown > 0 ?
        <p role="status">{incompleteMatch[locale]} · {result.sourceConditionsUnknown.toLocaleString(locale)}</p> : null}
      <CatalogPagination
      ariaLabel={text.pagination}
      nextHref={result.page < result.pageCount
        ? programCatalogHref(locale, filters, result.page + 1)
        : undefined}
      nextLabel={text.next}
      page={result.page}
      pageCount={result.pageCount}
      position="top"
      previousHref={result.page > 1 && (filters.paginationMode === 'offset' || filters.cursorHistory.length > 0)
        ? programCatalogHref(locale, filters, result.page - 1)
        : undefined}
      previousLabel={text.previous}
      text={controls}
    />
    {result.items.length ? (
      <>
        <h2 className="atlas-sr-only">{text.resultsHeading}</h2>
        <div className="content-grid">
          {result.items.map(item => 'collected' in item
            ? <CollectedProgramCard key={item.collected.id} item={item} locale={locale} messages={messages} />
            : <LocalizedProgramCard key={item.program.id} program={item.program} university={item.university} cycle={item.cycle} latestTuitionReference={item.latestTuitionReference} scholarshipLinkage={'scholarshipLinkage' in item ? item.scholarshipLinkage : undefined} locale={locale} messages={messages} today={today} />)}
        </div>
      </>
    ) : <EmptyState title={messages.programs.noResults} action={<><LinkButton href={`/${locale}/programs`} variant="secondary" size="small">{messages.common.clear}</LinkButton><LinkButton href={`/${locale}/match${filters.degree || (filters.discipline && isProgramField(filters.discipline)) || filters.language === 'English' || filters.language === 'Chinese' ? `?${new URLSearchParams({ ...(filters.degree ? { degree: filters.degree } : {}), ...(filters.discipline && isProgramField(filters.discipline) ? { field: filters.discipline } : {}), ...(filters.language === 'English' || filters.language === 'Chinese' ? { language: filters.language } : {}) }).toString()}` : ''}`} size="small">{matchNavCopy(locale).tryAiMatch} →</LinkButton></>} />}

    <CatalogPagination
      ariaLabel={text.pagination}
      nextHref={result.page < result.pageCount
        ? programCatalogHref(locale, filters, result.page + 1)
        : undefined}
      nextLabel={text.next}
      page={result.page}
      pageCount={result.pageCount}
      position="bottom"
      previousHref={result.page > 1 && (filters.paginationMode === 'offset' || filters.cursorHistory.length > 0)
        ? programCatalogHref(locale, filters, result.page - 1)
        : undefined}
      previousLabel={text.previous}
      text={controls}
    />
    {'partialItems' in result && result.partialItems.length > 0 ? (() => {
      const partialCopy = partialSectionCopy[locale]
      const partialTotal = result.partialTotal ?? result.partialItems.length
      const partialPage = result.partialPage ?? 1
      const partialPageCount = result.partialPageCount ?? Math.ceil(partialTotal / (result.partialPageSize ?? 24))
      const degLabels = degreeLabels(locale)
      const renderPartialCard = (item: UnifiedProgramItem) => {
        if ('collected' in item) {
          const record = item.collected
          const slug = record.id
          const programName = localizeProgramText(record.name, locale)
          const school = item.university ? localize(item.university.name, locale) : record.schoolName
          const degreeText = item.degree && item.degree !== 'other' ? degLabels[item.degree] : record.fields.degree
          const isDegreePending = Boolean(filters.degree && item.sourceDeclared?.degreePendingVerification)
          const hasSourceDeclaredTiming = Boolean(
            item.sourceDeclared
            && (
              item.sourceDeclared.deadline
              || item.sourceDeclared.intake
              || item.sourceDeclared.applicationState !== 'not-announced'
            ),
          )
          return (
            <article key={slug} className="atlas-card" data-testid="partial-evidence-card">
              <div className="atlas-card__meta">
                {isDegreePending ? (
                  <Badge tone="warning" data-degree-pending="true">{lifecycleCopy.degreePendingVerification}</Badge>
                ) : (
                  <Badge tone="neutral">{partialCopy.collectedBadge} · {record.provider}</Badge>
                )}
                {degreeText ? <Badge tone="blue">{degreeText}</Badge> : null}
                {hasSourceDeclaredTiming ? (
                  <Badge tone="neutral" data-source-declared="true">{lifecycleCopy.sourceDeclaredBadge}</Badge>
                ) : null}
                {item.scholarshipLinkage?.kind === 'university_scope' ? (
                  <Badge tone="gold" data-scholarship-linkage="university_scope">{lifecycleCopy.universityScopedScholarship}</Badge>
                ) : null}
              </div>
              <h3 className="atlas-card__title">{programName}</h3>
              <p className="atlas-card__description">{school}</p>
              <dl className="record-facts">
                {record.fields.language ? <div><dt>{messages.common.language}</dt><dd>{record.fields.language}</dd></div> : null}
                {record.fields.tuition ? <div><dt>{messages.common.tuition}</dt><dd>{record.fields.tuition}</dd></div> : null}
                {record.fields.startDate ? <div><dt>{messages.programs.intake}</dt><dd>{record.fields.startDate}</dd></div> : null}
                {record.fields.deadline ? <div><dt>{messages.common.deadline}</dt><dd>{record.fields.deadline}</dd></div> : null}
              </dl>
              <div className="record-card__actions">
                <LinkButton href={`/${locale}/programs/${encodeURIComponent(slug)}`} variant="secondary" size="small">
                  {messages.common.viewDetails}
                </LinkButton>
                <Link prefetch={false} rel="nofollow" className="text-link" href={programConsultationHref(locale, slug)}>
                  {consultationLabels[locale]}
                </Link>
              </div>
            </article>
          )
        }
        const slug = item.program.slug
        const programName = localize(item.program.name, locale)
        const school = localize(item.university.name, locale)
        const refTuitionCny = item.cycle?.tuitionCny ?? item.latestTuitionReference?.tuitionCny ?? null
        const tuitionText = refTuitionCny !== null ? formatCny(refTuitionCny, locale, messages.common.unknown) : null
        const officialNeedsRefresh = Boolean(item.program.needsRefresh || isNeedsRefreshRecord(item.program, today))
        return (
          <article key={item.program.id} className="atlas-card" data-testid="partial-evidence-card">
            <div className="atlas-card__meta">
              <Badge tone="gold">{partialCopy.officialBadge}</Badge>
              <Badge tone="blue">{degLabels[item.program.degreeLevel]}</Badge>
              {officialNeedsRefresh ? <Badge tone="warning" data-needs-refresh="true">{lifecycleCopy.needsRefreshBadge}</Badge> : null}
              {item.scholarshipLinkage?.kind === 'university_scope' ? (
                <Badge tone="gold" data-scholarship-linkage="university_scope">{lifecycleCopy.universityScopedScholarship}</Badge>
              ) : null}
            </div>
            <h3 className="atlas-card__title">{programName}</h3>
            <p className="atlas-card__description">{school}</p>
            <dl className="record-facts">
              {item.program.teachingLanguages.length ? (
                <div>
                  <dt>{messages.common.language}</dt>
                  <dd>{item.program.teachingLanguages.map(lang => languageLabel(lang, locale)).join(' · ')}</dd>
                </div>
              ) : null}
              {tuitionText ? <div><dt>{messages.common.tuition}</dt><dd>{tuitionText}</dd></div> : null}
            </dl>
            <div className="record-card__actions">
              <LinkButton href={`/${locale}/programs/${encodeURIComponent(slug)}`} variant="secondary" size="small">
                {messages.common.viewDetails}
              </LinkButton>
              <Link prefetch={false} rel="nofollow" className="text-link" href={programConsultationHref(locale, slug)}>
                {consultationLabels[locale]}
              </Link>
            </div>
          </article>
        )
      }
      return (
        <section
          className="atlas-section"
          data-testid="partial-evidence-results"
          aria-labelledby="partial-evidence-heading"
        >
          <h2 id="partial-evidence-heading">
            {partialCopy.heading} ({partialTotal.toLocaleString(locale)})
          </h2>
          <p className="notice">{partialCopy.notice}</p>
          <div className="content-grid">
            {result.partialItems.map(renderPartialCard)}
          </div>
          {partialPageCount > 1 ? (
            <CatalogPagination
              ariaLabel={lifecycleCopy.partialPaginationLabel}
              nextHref={partialPage < partialPageCount
                ? programCatalogHref(locale, filters, result.page, partialPage + 1)
                : undefined}
              nextLabel={text.next}
              page={partialPage}
              pageCount={partialPageCount}
              position="bottom"
              previousHref={partialPage > 1
                ? programCatalogHref(locale, filters, result.page, partialPage - 1)
                : undefined}
              previousLabel={text.previous}
              text={controls}
            />
          ) : null}
        </section>
      )
    })() : null}
  </>
}
