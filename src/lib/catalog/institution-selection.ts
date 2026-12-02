import { classifyProgramField } from '@/lib/data/fields'
import { isCurrentVerifiedRecord } from '@/lib/data/freshness'
import { matchesUniversityRankings } from '@/lib/data/rankings'
import type { DataBundle } from '@/lib/data/types'
import { CatalogRepositoryError, type CatalogInstitutionListQuery } from './types'

export function institutionProgramCount(counts: ReadonlyMap<string, number>, id: string): number {
  const count = counts.get(id) ?? 0
  return Number.isSafeInteger(count) && count >= 0 ? count : 0
}

function searchTokens(values: Array<string | undefined>): string[] {
  return values
    .filter((value): value is string => typeof value === 'string')
    .join(' ')
    .normalize('NFKC')
    .toLocaleLowerCase()
    .match(/[\p{L}\p{N}]+/gu) ?? []
}

/** Shared visible institution projection. Keep release/cursor policy in each caller.
 * An optional count snapshot changes the count and its global ordering together. */
export function selectInstitutionListItems(
  data: DataBundle,
  query: CatalogInstitutionListQuery,
  today: string,
  programCounts?: ReadonlyMap<string, number>,
) {
  const requestedQuery = query.q?.trim() ?? ''
  const queryTerms = searchTokens([query.q])
  if (requestedQuery && (queryTerms.length === 0 || queryTerms.length > 20)) {
    throw new CatalogRepositoryError(
      'INVALID_SEARCH_QUERY',
      'Institution search must contain between 1 and 20 letter or number terms.',
    )
  }
  const cityById = new Map(data.cities.map((city) => [city.id, city]))
  const programsByUniversity = new Map<string, typeof data.programs>()
  const scholarshipsByUniversity = new Map<string, number>()

  for (const program of data.programs) {
    const related = programsByUniversity.get(program.universityId) ?? []
    related.push(program)
    programsByUniversity.set(program.universityId, related)
  }
  for (const scholarship of data.scholarships) {
    if (!isCurrentVerifiedRecord(scholarship, today)) continue
    for (const universityId of new Set(scholarship.universityIds)) {
      scholarshipsByUniversity.set(
        universityId,
        (scholarshipsByUniversity.get(universityId) ?? 0) + 1,
      )
    }
  }

  const items = data.universities.flatMap((institution) => {
    const safeInstitution = {
      ...institution,
      sourceIds: [...institution.sourceIds].sort(),
      summary: isCurrentVerifiedRecord(institution, today) ? institution.summary : null,
    }
    const city = cityById.get(institution.cityId) ?? null
    const relatedPrograms = programsByUniversity.get(institution.id) ?? []
    const disciplines = [...new Set(
      relatedPrograms
        .filter((program) => isCurrentVerifiedRecord(program, today))
        .map(classifyProgramField),
    )].sort()
    const nameTokens = searchTokens(Object.values(safeInstitution.name))
    if (
      !matchesUniversityRankings(institution, query, today)
      ||
      queryTerms.some((term) => !nameTokens.some((token) => token.startsWith(term)))
      || (query.city && city?.id !== query.city && city?.slug !== query.city)
      || (query.region && (institution.region ?? city?.region) !== query.region)
      || (query.discipline && !disciplines.some((discipline) => discipline === query.discipline))
    ) return []

    return [{
      institution: safeInstitution,
      city: city ? {
        id: city.id,
        slug: city.slug,
        name: city.name,
        region: city.region,
      } : null,
      programCount: programCounts ? institutionProgramCount(programCounts, institution.id) : relatedPrograms.length,
      scholarshipCount: scholarshipsByUniversity.get(institution.id) ?? 0,
      disciplines,
    }]
  })
  items.sort((left, right) => {
    const sortComparison = query.sort === 'programs-desc'
        ? right.programCount - left.programCount
        : query.sort === 'scholarships-desc'
          ? right.scholarshipCount - left.scholarshipCount
          : 0
    return sortComparison
      || left.institution.slug.localeCompare(right.institution.slug)
      || left.institution.id.localeCompare(right.institution.id)
  })

  const cities = [...new Map(items.flatMap((item) => (
    item.city ? [[item.city.slug, { value: item.city.slug, name: item.city.name }] as const] : []
  ))).values()].sort((left, right) => left.value.localeCompare(right.value))
  return { items, cities }
}
