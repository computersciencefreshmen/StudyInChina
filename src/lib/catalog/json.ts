import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { bundleSchema } from '@/lib/data/schema'
import type { DataBundle } from '@/lib/data/types'
import { getTodayDate } from '@/lib/data/freshness'
import { rankingFilterKeys } from '@/lib/data/rankings'
import { scholarshipAppliesToProgram } from '@/lib/data/scholarship-scope'
import { CatalogApiService } from '@/lib/catalog-api/service'
import { getPublicCatalogSnapshot } from './public-snapshot'
import { selectInstitutionListItems } from './institution-selection'
import { PUBLIC_PROGRAM_QUALITY_POLICY } from '@/lib/data/public-program-quality'
import { readValidatedCatalogBundle } from '@/lib/data/raw-snapshot'
import { freezeSnapshot } from '@/lib/data/file-snapshot'
import { selectLatestTuitionReference } from '@/lib/data/admission'
import {
  parseProgramCatalogFilters,
  queryProgramCatalog,
} from '@/lib/program-catalog'
import {
  parseScholarshipCatalogFilters,
  queryScholarshipCatalog,
} from '@/lib/scholarship-catalog'
import {
  decodeJsonListCursor,
  encodeJsonListCursor,
} from './list-cursor'
import { deriveCatalogRelease, getCatalogRecordCounts } from './release'
import {
  CATALOG_LIST_DEFAULT_LIMIT,
  CATALOG_LIST_MAX_LIMIT,
  CatalogRepositoryError,
  type CatalogBundleLoader,
  type CatalogInstitutionListPage,
  type CatalogInstitutionListQuery,
  type CatalogProgramListPage,
  type CatalogProgramListQuery,
  type CatalogRelease,
  type CatalogRepository,
  type CatalogScholarshipListPage,
  type CatalogScholarshipListQuery,
} from './types'

const JSON_FILES = {
  sources: 'sources',
  cities: 'cities',
  universities: 'universities',
  programs: 'programs',
  admissionCycles: 'admission-cycles',
  scholarships: 'scholarships',
} as const

export function readJsonCatalogBundle(dataDirectory = join(process.cwd(), 'content', 'data')): unknown {
  return Object.fromEntries(
    Object.entries(JSON_FILES).map(([collection, fileName]) => [
      collection,
      JSON.parse(readFileSync(join(dataDirectory, `${fileName}.json`), 'utf8')),
    ]),
  )
}

function listLimit(value: number | undefined): number {
  if (value === undefined) return CATALOG_LIST_DEFAULT_LIMIT
  if (!Number.isSafeInteger(value) || value < 1) {
    throw new CatalogRepositoryError(
      'INVALID_LIST_LIMIT',
      'Catalog list limit must be a positive integer.',
    )
  }
  return Math.min(value, CATALOG_LIST_MAX_LIMIT)
}

function queryFingerprint(
  resource: 'institutions' | 'programs' | 'scholarships',
  query: CatalogInstitutionListQuery | CatalogProgramListQuery | CatalogScholarshipListQuery,
): string {
  const entries = Object.entries(query)
    .filter(([key, value]) => (
      key !== 'cursor'
      && key !== 'limit'
      && (key !== 'today' || query.view === 'directory')
      && value !== undefined
    ))
    .sort(([left], [right]) => left.localeCompare(right))
  return JSON.stringify([PUBLIC_PROGRAM_QUALITY_POLICY, resource, entries])
}

function requestedPage(
  resource: 'institutions' | 'programs' | 'scholarships',
  query: CatalogInstitutionListQuery | CatalogProgramListQuery | CatalogScholarshipListQuery,
): number {
  return query.cursor
    ? decodeJsonListCursor(query.cursor, resource, queryFingerprint(resource, query))
    : 1
}

function projectDirectory(raw: DataBundle, today: string) {
  const snapshot = getPublicCatalogSnapshot(raw, today)
  return { data: snapshot.directory, revision: snapshot.revision }
}

export class JsonCatalogRepository implements CatalogRepository {
  readonly mode = 'json' as const
  private bundlePromise: Promise<DataBundle> | undefined

  constructor(private readonly loader: CatalogBundleLoader = readJsonCatalogBundle) {}

  getBundle(): Promise<DataBundle> {
    if (this.loader === readJsonCatalogBundle) return Promise.resolve().then(() => readValidatedCatalogBundle())
    if (!this.bundlePromise) {
      this.bundlePromise = Promise.resolve()
        .then(() => this.loader())
        .then((value) => freezeSnapshot(bundleSchema.parse(value)))
        .catch((error: unknown) => {
          this.bundlePromise = undefined
          throw error
        })
    }

    return this.bundlePromise
  }

  async getRelease(): Promise<CatalogRelease> {
    return deriveCatalogRelease(await this.getBundle())
  }

  async comparePrograms(ids: string[]): Promise<unknown> {
    const uniqueIds = [...new Set(ids)]
    if (
      uniqueIds.length < 1
      || uniqueIds.length > 4
      || uniqueIds.some((id) => !/^[a-z0-9][a-z0-9:_-]{0,199}$/u.test(id))
    ) {
      throw new CatalogRepositoryError(
        'INVALID_COMPARE_IDS',
        'Program comparison requires between one and four valid program ids.',
      )
    }
    const today = getTodayDate()
    const rawBundle = await this.getBundle()
    const publicBundle = getPublicCatalogSnapshot(rawBundle, today).current
    const release = getPublicCatalogSnapshot(rawBundle, today).release
    const publicCounts = getCatalogRecordCounts(publicBundle)
    return new CatalogApiService(publicBundle, {
      ...release,
      recordCounts: publicCounts,
      rawCounts: getCatalogRecordCounts(rawBundle),
      publicCounts,
      evaluatedForDate: today,
    }, today).comparePrograms(uniqueIds)
  }

  async listInstitutions(
    query: CatalogInstitutionListQuery = {},
  ): Promise<CatalogInstitutionListPage> {
    const today = query.today ?? getTodayDate()
    const rawData = await this.getBundle()
    const directory = query.view === 'directory' ? projectDirectory(rawData, today) : undefined
    if (directory) query = { ...query, today, directoryRevision: directory.revision }
    const data = directory?.data ?? getPublicCatalogSnapshot(rawData, today).current
    const limit = listLimit(query.limit)
    const page = requestedPage('institutions', query)
    const { items, cities } = selectInstitutionListItems(data, query, today)

    const pageCount = Math.max(1, Math.ceil(items.length / limit))
    if (page > pageCount) {
      throw new CatalogRepositoryError('INVALID_LIST_CURSOR', 'Catalog list cursor is outside the result set.')
    }
    const nextCursor = page < pageCount
      ? encodeJsonListCursor('institutions', queryFingerprint('institutions', query), page + 1)
      : null

    return {
      items: items.slice((page - 1) * limit, page * limit),
      nextCursor,
      total: items.length,
      facets: { cities },
      release: { ...deriveCatalogRelease(data), evaluatedForDate: today, ...(directory ? { directoryRevision: directory.revision } : {}) },
    }
  }


  async listPrograms(query: CatalogProgramListQuery = {}): Promise<CatalogProgramListPage> {
    const today = query.today ?? getTodayDate()
    const rawData = await this.getBundle()
    const directory = query.view === 'directory' ? projectDirectory(rawData, today) : undefined
    if (directory) query = { ...query, today, directoryRevision: directory.revision }
    const data = directory?.data ?? getPublicCatalogSnapshot(rawData, today).current
    const officialSourceIds = new Set(
      rawData.sources.filter((source) => source.official).map((source) => source.id),
    )
    const officialTuitionReferenceCycles = (query.view === 'directory' ? data.admissionCycles : rawData.admissionCycles).filter(
      (cycle) => cycle.sourceIds.some((sourceId) => officialSourceIds.has(sourceId)),
    )
    const currentScholarships = data.scholarships.filter((item) => item.status === 'verified')
    const requestedScholarships = query.scholarship === 'linked'
      ? currentScholarships
      : query.scholarship
        ? currentScholarships.filter((item) => (
            item.id === query.scholarship || item.slug === query.scholarship
          ))
        : []
    const filteredData = query.scholarship
      ? {
          ...data,
          programs: data.programs.filter((program) => requestedScholarships.some(
            (scholarship) => scholarshipAppliesToProgram(scholarship, program),
          )),
        }
      : data
    const limit = listLimit(query.limit)
    const page = requestedPage('programs', query)
    const degree = query.degree
      ?? (query.type === 'language' || query.type === 'foundation' ? query.type : undefined)
    const filters = {
      ...parseProgramCatalogFilters({
        ...Object.fromEntries(rankingFilterKeys.map((key) => [key, query[key]])),
        q: query.q,
        institution: query.institution,
        city: query.city,
        degree,
        discipline: query.discipline,
        language: query.language,
        intake: query.intake,
        tuition: query.tuition,
        applicationState: query.applicationState,
        scholarship: query.scholarship,
        sort: query.sort,
      }),
      page,
    }
    const result = queryProgramCatalog(filteredData, filters, today, limit)
    if (page > 1 && result.page !== page) {
      throw new CatalogRepositoryError('INVALID_LIST_CURSOR', 'Catalog list cursor is outside the result set.')
    }
    const nextCursor = page < result.pageCount
      ? encodeJsonListCursor('programs', queryFingerprint('programs', query), page + 1)
      : null

    return {
      items: result.items.map(({ program, university, cycle }) => ({
        program,
        university,
        currentCycle: cycle ?? null,
        latestTuitionReference: selectLatestTuitionReference(
          officialTuitionReferenceCycles,
          program.id,
        ) ?? null,
      })),
      nextCursor,
      total: result.total,
      facets: {
        universities: result.universityOptions,
        cities: result.cityOptions,
      },
      release: { ...deriveCatalogRelease(data), evaluatedForDate: today, ...(directory ? { directoryRevision: directory.revision } : {}) },
    }
  }

  async listScholarships(
    query: CatalogScholarshipListQuery = {},
  ): Promise<CatalogScholarshipListPage> {
    const today = query.today ?? getTodayDate()
    const rawData = await this.getBundle()
    const directory = query.view === 'directory' ? projectDirectory(rawData, today) : undefined
    if (directory) query = { ...query, today, directoryRevision: directory.revision }
    const published = directory?.data ?? getPublicCatalogSnapshot(rawData, today).current
    const data = query.provider || query.program
      ? {
        ...published,
        scholarships: published.scholarships.filter((scholarship) => (
          (!query.provider || scholarship.providerType === query.provider)
          && (!query.program || scholarship.programIds.includes(query.program))
        )),
      }
      : published
    const limit = listLimit(query.limit)
    const page = requestedPage('scholarships', query)
    const filters = {
      ...parseScholarshipCatalogFilters({
        ...Object.fromEntries(rankingFilterKeys.map((key) => [key, query[key]])),
        q: query.q,
        institution: query.institution,
        degree: query.degree,
        funding: query.funding,
        deadline: query.deadline,
        sort: query.sort,
      }),
      page,
    }
    const result = queryScholarshipCatalog(data, filters, today, limit)
    if (page > 1 && result.page !== page) {
      throw new CatalogRepositoryError('INVALID_LIST_CURSOR', 'Catalog list cursor is outside the result set.')
    }
    const nextCursor = page < result.pageCount
      ? encodeJsonListCursor('scholarships', queryFingerprint('scholarships', query), page + 1)
      : null

    return {
      items: result.items,
      nextCursor,
      total: result.total,
      facets: { universities: result.universityOptions },
      release: { ...deriveCatalogRelease(published), evaluatedForDate: today, ...(directory ? { directoryRevision: directory.revision } : {}) },
    }
  }

}
export function createJsonCatalogRepository(loader?: CatalogBundleLoader): CatalogRepository {
  return new JsonCatalogRepository(loader)
}
