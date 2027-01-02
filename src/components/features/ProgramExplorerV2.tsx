import { cache } from 'react'
import { LocalizedProgramCard } from '@/components/features/LocalizedProgramCard'
import { PartialProgramPreview } from './ProgramPreview'
import { ProgramFilterSelect, type ProgramFilterOption } from './ProgramFilterSelect'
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

const formatPartialTuition = cache(formatCny)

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

function selectedLabel(options: ProgramFilterOption[], value: string): string {
  return value ? options.find(([key]) => key === value)?.[1] ?? value : ''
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
  const disciplineOptions = programFieldTaxonomy(locale)
    .map<ProgramFilterOption>(({ key, label }) => [key, label])
  const languageOptions = ['Chinese', 'English', 'Bilingual']
    .map<ProgramFilterOption>((value) => [value, languageLabel(value, locale)])
  const universityOptions = result.universityOptions
    .map<ProgramFilterOption>(({ value, name }) => [value, localize(name, locale)])
  const cityOptions = result.cityOptions
    .map<ProgramFilterOption>(({ value, name }) => [value, localize(name, locale)])
  const intakeOptions: ProgramFilterOption[] = [
    ['spring', messages.programs.springIntake],
    ['autumn', messages.programs.autumnIntake],
    ['other', messages.programs.otherIntake],
  ]
  const statusOptions: ProgramFilterOption[] = [
    ['open', messages.common.openNow],
    ['upcoming', messages.programs.upcoming],
    ['closed', messages.programs.applicationsClosed],
    ['rolling', messages.programs.rolling],
    ['dates-published', messages.programs.datePublished],
    ['not-announced', messages.programs.notAnnounced],
  ]
  const tuitionOptions: ProgramFilterOption[] = [
    ['known', messages.programs.known],
    ['unknown', messages.programs.unannounced],
    ['under-20000', '≤ ¥20,000'],
    ['20000-40000', '¥20,001–40,000'],
    ['over-40000', '> ¥40,000'],
  ]
  const sortOptions: ProgramFilterOption[] = [
    ['default', text.defaultOrder],
    ['name', `${messages.common.program} A–Z`],
    ['deadline', messages.common.deadline],
    ['tuition-asc', `${messages.common.tuition} ↑`],
    ['tuition-desc', `${messages.common.tuition} ↓`],
  ]

  // Changing a filter starts a new search. Only pagination follows a snapshot.
  const presetHref = (patch: Partial<typeof filters>) => programCatalogHref(locale, {
    ...filters,
    ...patch,
    revision: undefined,
    page: 1,
    partialPage: undefined,
    cursor: '',
    cursorHistory: [],
    nextCursor: '',
  }, 1, 1)
  const chipHref = (key: ProgramFilterKey) => presetHref({ [key]: key === 'sort' ? 'default' : '' })
  const statusHref = (applicationState: '' | 'open' | 'upcoming') => presetHref({ applicationState })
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
  const rankingOptions = rankingFilterOptions(locale)
  for (const key of rankingFilterKeys) {
    const value = filters[key]
    if (value) addFilter(key, rankingFilterLabel(key, locale), rankingOptions.find(option => option.value === value)?.label ?? value)
  }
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

  const presetLabels = {
    en: { english: 'English-taught', chinese: 'Chinese-taught (HSK)', budget: 'Tuition ≤ ¥20,000', scholarship: 'Scholarship linked' },
    zh: { english: '全英文授课', chinese: '中文授课 (HSK)', budget: '学费 ≤ ¥20,000', scholarship: '含关联奖学金' },
    ru: { english: 'На английском', chinese: 'На китайском (HSK)', budget: 'До ¥20 000', scholarship: 'Со стипендией' },
    de: { english: 'Englischsprachig', chinese: 'Chinesisch (HSK)', budget: '≤ ¥20.000', scholarship: 'Mit Stipendium' },
    fr: { english: 'En anglais', chinese: 'En chinois (HSK)', budget: '≤ 20 000 ¥', scholarship: 'Avec bourse' },
    es: { english: 'En inglés', chinese: 'En chino (HSK)', budget: '≤ ¥20 000', scholarship: 'Con beca' },
  }[locale]

  const webRevision = filters.paginationMode === 'offset' ? filters.revision : undefined
  const pageFilters = webRevision ? { ...filters, revision: undefined } : filters
  const pagination = {
    webRevision,
    ariaLabel: text.pagination,
    nextHref: result.page < result.pageCount ? programCatalogHref(locale, pageFilters, result.page + 1) : undefined,
    nextLabel: text.next,
    page: result.page,
    pageCount: result.pageCount,
    previousHref: result.page > 1 && (filters.paginationMode === 'offset' || filters.cursorHistory.length > 0)
      ? programCatalogHref(locale, pageFilters, result.page - 1)
      : undefined,
    previousLabel: text.previous,
    text: controls,
  }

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
          <ProgramFilterSelect name="degree" label={messages.programs.degree} defaultValue={filters.degree} allLabel={messages.common.all} options={degreeOptions} />
          <ProgramFilterSelect name="discipline" label={messages.programs.discipline} defaultValue={filters.discipline} allLabel={messages.common.all} options={disciplineOptions} />
          <ProgramFilterSelect name="language" label={messages.programs.languageFilter} defaultValue={filters.language} allLabel={messages.common.all} options={languageOptions} />
          <ProgramFilterSelect name="tuition" label={messages.programs.tuitionFilter} defaultValue={filters.tuition} allLabel={messages.common.all} options={tuitionOptions} />
          <RankingFilterFields filters={filters} locale={locale} prefix="program" allLabel={messages.common.all} />
        </div>
        <div className={styles.rankingNotice}>
          <RankingNotice locale={locale} />
        </div>
        <details className={styles.advanced} open={advancedFilterCount > 0}>
          <summary>{controls.advancedFilters}{advancedFilterCount ? ` (${advancedFilterCount})` : ''}</summary>
          <div className={styles.advancedGrid}>
            <ProgramFilterSelect name="institution" label={messages.programs.university} defaultValue={filters.institution} allLabel={messages.common.all} options={universityOptions} />
            <ProgramFilterSelect name="city" label={messages.common.city} defaultValue={filters.city} allLabel={messages.common.all} options={cityOptions} />
            <ProgramFilterSelect name="intake" label={messages.programs.intake} defaultValue={filters.intake} allLabel={messages.common.all} options={intakeOptions} />
            <ProgramFilterSelect name="applicationState" id="program-status" label={messages.programs.statusFilter} defaultValue={filters.applicationState} allLabel={messages.common.all} options={statusOptions} />
            <ProgramFilterSelect name="scholarship" label={messages.nav.scholarships} defaultValue={filters.scholarship} allLabel={messages.common.all} options={[['linked', text.linkedScholarship]]} />
            <ProgramFilterSelect name="sort" label={text.sortBy} defaultValue={filters.sort} options={sortOptions} />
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
    <CatalogPagination {...pagination} position="top" />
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

    <CatalogPagination {...pagination} position="bottom" />
    {'partialItems' in result && result.partialItems.length > 0 ? (() => {
      const partialCopy = partialSectionCopy[locale]
      const partialTotal = result.partialTotal ?? result.partialItems.length
      const partialPage = result.partialPage ?? 1
      const partialPageCount = result.partialPageCount ?? Math.ceil(partialTotal / (result.partialPageSize ?? 24))
      const degLabels = degreeLabels(locale)
      const renderPartialCard = (item: UnifiedProgramItem) => {
        const slug = 'collected' in item ? item.collected.id : item.program.slug
        const actions = {
          detailsHref: `/${locale}/programs/${encodeURIComponent(slug)}`,
          detailsLabel: messages.common.viewDetails,
          consultationHref: programConsultationHref(locale, slug),
          consultationLabel: consultationLabels[locale],
        }
        const scholarship = item.scholarshipLinkage?.kind === 'university_scope'
          ? <Badge tone="gold" data-scholarship-linkage="university_scope">{lifecycleCopy.universityScopedScholarship}</Badge>
          : null
        if ('collected' in item) {
          const record = item.collected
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
          const facts: [string, string | undefined][] = [
            [messages.common.language, record.fields.language],
            [messages.common.tuition, record.fields.tuition],
            [messages.programs.intake, record.fields.startDate],
            [messages.common.deadline, record.fields.deadline],
          ]
          return <PartialProgramPreview
            key={slug}
            title={programName}
            school={school}
            badges={<>
              {isDegreePending ? (
                <Badge tone="warning" data-degree-pending="true">{lifecycleCopy.degreePendingVerification}</Badge>
              ) : (
                <Badge tone="neutral">{partialCopy.collectedBadge} · {record.provider}</Badge>
              )}
              {degreeText ? <Badge tone="blue">{degreeText}</Badge> : null}
              {hasSourceDeclaredTiming ? (
                <Badge tone="neutral" data-source-declared="true">{lifecycleCopy.sourceDeclaredBadge}</Badge>
              ) : null}
              {scholarship}
            </>}
            facts={facts.filter(([, value]) => value)}
            {...actions}
          />
        }
        const refTuitionCny = item.cycle?.tuitionCny ?? item.latestTuitionReference?.tuitionCny ?? null
        const officialNeedsRefresh = Boolean(item.program.needsRefresh || isNeedsRefreshRecord(item.program, today))
        const facts: [string, string][] = []
        if (item.program.teachingLanguages.length) {
          facts.push([messages.common.language, item.program.teachingLanguages.map(lang => languageLabel(lang, locale)).join(' · ')])
        }
        if (refTuitionCny !== null) facts.push([messages.common.tuition, formatPartialTuition(refTuitionCny, locale, messages.common.unknown)])
        return <PartialProgramPreview
          key={item.program.id}
          title={localize(item.program.name, locale)}
          school={localize(item.university.name, locale)}
          badges={<>
            <Badge tone="gold">{partialCopy.officialBadge}</Badge>
            <Badge tone="blue">{degLabels[item.program.degreeLevel]}</Badge>
            {officialNeedsRefresh ? <Badge tone="warning" data-needs-refresh="true">{lifecycleCopy.needsRefreshBadge}</Badge> : null}
            {scholarship}
          </>}
          facts={facts}
          {...actions}
        />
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
              webRevision={webRevision}
              nextHref={partialPage < partialPageCount
                ? programCatalogHref(locale, pageFilters, result.page, partialPage + 1)
                : undefined}
              nextLabel={text.next}
              page={partialPage}
              pageCount={partialPageCount}
              position="bottom"
              previousHref={partialPage > 1
                ? programCatalogHref(locale, pageFilters, result.page, partialPage - 1)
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
