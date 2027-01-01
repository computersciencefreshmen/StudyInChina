import { getCatalogApiService } from '@/lib/catalog-api/runtime'
import { getTodayDate } from '@/lib/data/freshness'
import { handleCatalogRequest, integerParam, numberParam, ok, rankingParams, stringParam } from '@/lib/catalog-api/http'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  return handleCatalogRequest(async () => {
    const params = new URL(request.url).searchParams
    if (params.get('view') === 'all') {
      // The compatibility API never reads the third-party feed. Load its
      // bundled fallback only for requests that explicitly select it.
      const [{ queryUnifiedPrograms }, { publicUnifiedProgram }, { parseProgramCatalogFilters }] = await Promise.all([
        import('@/lib/unified-programs'), import('@/lib/unified-program-public'), import('@/lib/program-catalog'),
      ])
      const result = await queryUnifiedPrograms(parseProgramCatalogFilters(Object.fromEntries(params)), getTodayDate())
      const items = result.items.filter((item) => (
        'collected' in item
        || (
          item.program.status !== 'archived'
          && item.program.lifecycleState !== 'archived'
          && item.program.lifecycleState !== 'withdrawn'
        )
      ))
      return ok({ data: items.map(item => publicUnifiedProgram(item)), meta: { total: result.total, page: result.page, pageCount: result.pageCount, pageSize: result.pageSize, revision: result.revision, sourceConditionsUnknown: result.sourceConditionsUnknown } })
    }
    const filters = {
      ...rankingParams(params),
      q: stringParam(params, 'q'),
      institution: stringParam(params, 'institution'),
      city: stringParam(params, 'city'),
      type: stringParam(params, 'type'),
      degree: stringParam(params, 'degree'),
      discipline: stringParam(params, 'discipline'),
      language: stringParam(params, 'language'),
      academicYear: stringParam(params, 'academicYear'),
      intake: stringParam(params, 'intake'),
      tuitionMin: numberParam(params, 'tuitionMin', { min: 0 }),
      tuitionMax: numberParam(params, 'tuitionMax', { min: 0 }),
      applicationState: stringParam(params, 'applicationState'),
      scholarship: stringParam(params, 'scholarship'),
      cursor: stringParam(params, 'cursor', { maxLength: 1024 }),
      limit: integerParam(params, 'limit', { min: 1, max: 100 }),
    }
    return ok((await getCatalogApiService()).listPrograms(filters))
  })
}
