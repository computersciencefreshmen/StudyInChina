import type { City, Program, Scholarship, University } from './types'

type LegacyScholarshipScope = Pick<Scholarship, 'programIds' | 'universityIds'>
type ProgramScopeTarget = Pick<Program, 'id' | 'universityId'>
type UniversityScopeScholarship = Pick<Scholarship, 'providerType' | 'programIds' | 'universityIds'>
type UniversityScopeTarget = Pick<University, 'id' | 'cityId'>
type CityProvinceLookup = ReadonlyMap<string, Pick<City, 'province'>>
type UniversityCityLookup = ReadonlyMap<string, Pick<University, 'cityId'>>

function normalizedProvince(city: Pick<City, 'province'> | undefined): string | null {
  const raw = city?.province?.en ?? city?.province?.zh
  if (!raw) return null
  const normalized = raw
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\b(?:province|autonomous region|municipality|sar)\b/gu, '')
    .replace(/[省市自治区]/gu, '')
    .replace(/\s+/gu, ' ')
    .trim()
  return normalized || null
}

/**
 * Returns whether a legacy Scholarship identity is explicitly linked to a
 * program.
 *
 * `universityIds` is institutional attribution in the legacy schema. It does
 * not prove that an award applies to every program at that institution. The
 * normalized ScholarshipCycle model has separate institution/program/degree
 * scopes and is evaluated independently by the D1 catalog API.
 */
export function scholarshipAppliesToProgram(
  scholarship: LegacyScholarshipScope,
  program: ProgramScopeTarget,
): boolean {
  return scholarship.programIds.includes(program.id)
}

/**
 * Returns whether a scholarship record is active/eligible as of `today`
 * (non-draft, non-archived, and either rolling/no-deadline or deadline >= today).
 */
export function isEligibleScholarship(
  scholarship: Pick<Scholarship, 'status' | 'deadline'>,
  today: string,
): boolean {
  return scholarship.status !== 'draft'
    && scholarship.status !== 'archived'
    && (scholarship.deadline === null || scholarship.deadline >= today)
}

/**
 * Returns whether an eligible university-wide scholarship (`programIds.length === 0`)
 * applies to `university` for collected-program linkage.
 *
 * - Never treats `universityIds.length === 0` as a wildcard (even for CSC).
 * - Strictly returns `false` when `programIds.length > 0` so program-specific
 *   awards never widen to sibling or collected programs at the university.
 * - For `providerType === 'province'`, requires a known matching province on
 *   `university.cityId` (and across all attributed `universityIds` when
 *   `universitiesById` is supplied) so zero cross-province mismatches occur.
 */
export function scholarshipAppliesToUniversity(
  scholarship: UniversityScopeScholarship,
  university: UniversityScopeTarget,
  citiesById: CityProvinceLookup,
  universitiesById?: UniversityCityLookup,
): boolean {
  if (scholarship.programIds.length > 0) return false
  if (scholarship.universityIds.length === 0) return false
  if (!scholarship.universityIds.includes(university.id)) return false

  if (scholarship.providerType === 'province') {
    const targetProvince = normalizedProvince(citiesById.get(university.cityId))
    if (!targetProvince) return false
    if (universitiesById) {
      for (const attributedId of scholarship.universityIds) {
        const attributedUniversity = universitiesById.get(attributedId)
        if (!attributedUniversity) continue
        const attributedProvince = normalizedProvince(citiesById.get(attributedUniversity.cityId))
        if (!attributedProvince || attributedProvince !== targetProvince) return false
      }
    }
  }

  return true
}
