import { describe, expect, it } from 'vitest'
import scholarships from '../../content/data/scholarships.json'
import universities from '../../content/data/universities.json'
import cities from '../../content/data/cities.json'
import {
  isEligibleScholarship,
  scholarshipAppliesToProgram,
  scholarshipAppliesToUniversity,
} from '@/lib/data/scholarship-scope'
import type { City, Scholarship, University } from '@/lib/data/types'

const program = { id: 'program-target', universityId: 'university-one' }

describe('scholarshipAppliesToProgram', () => {
  it('matches an explicitly listed program', () => {
    expect(scholarshipAppliesToProgram({
      programIds: ['program-target'],
      universityIds: ['university-one'],
    }, program)).toBe(true)
  })

  it('does not expand an explicit program subset to sibling programs', () => {
    expect(scholarshipAppliesToProgram({
      programIds: ['program-other'],
      universityIds: ['university-one'],
    }, program)).toBe(false)
  })

  it('does not treat university-only legacy attribution as program applicability', () => {
    expect(scholarshipAppliesToProgram({
      programIds: [],
      universityIds: ['university-one'],
    }, program)).toBe(false)
  })

  it('does not treat an unscoped legacy identity as globally applicable', () => {
    expect(scholarshipAppliesToProgram({
      programIds: [],
      universityIds: [],
    }, program)).toBe(false)
  })
})

describe('isEligibleScholarship', () => {
  const today = '2026-12-14'

  it('accepts verified and stale awards with null or unexpired deadlines', () => {
    expect(isEligibleScholarship({ status: 'verified', deadline: '2026-12-14' }, today)).toBe(true)
    expect(isEligibleScholarship({ status: 'stale', deadline: '2027-03-31' }, today)).toBe(true)
    expect(isEligibleScholarship({ status: 'stale', deadline: null }, today)).toBe(true)
  })

  it('rejects draft, archived, and expired awards', () => {
    expect(isEligibleScholarship({ status: 'draft', deadline: null }, today)).toBe(false)
    expect(isEligibleScholarship({ status: 'archived', deadline: '2027-03-31' }, today)).toBe(false)
    expect(isEligibleScholarship({ status: 'stale', deadline: '2026-12-13' }, today)).toBe(false)
  })
})

describe('scholarshipAppliesToUniversity', () => {
  const citiesById = new Map<string, Pick<City, 'province'>>([
    ['city-hangzhou', { province: { en: 'Zhejiang' } }],
    ['city-guangzhou', { province: { en: 'Guangdong' } }],
    ['city-changchun', { province: { en: 'Jilin' } }],
    ['city-jilin', { province: { en: 'Jilin Province' } }],
  ])
  const universitiesById = new Map<string, Pick<University, 'cityId'>>([
    ['uni-zju', { cityId: 'city-hangzhou' }],
    ['uni-sysu', { cityId: 'city-guangzhou' }],
    ['uni-jlu', { cityId: 'city-changchun' }],
    ['uni-neepu', { cityId: 'city-jilin' }],
    ['uni-unknown-city', { cityId: 'city-missing' }],
  ])

  it('never treats empty universityIds as a wildcard even for CSC awards', () => {
    expect(scholarshipAppliesToUniversity({
      providerType: 'csc',
      programIds: [],
      universityIds: [],
    }, { id: 'uni-zju', cityId: 'city-hangzhou' }, citiesById)).toBe(false)
  })

  it('never widens program-specific awards to university-wide collected fallback', () => {
    expect(scholarshipAppliesToUniversity({
      providerType: 'university',
      programIds: ['program-one'],
      universityIds: ['uni-zju'],
    }, { id: 'uni-zju', cityId: 'city-hangzhou' }, citiesById)).toBe(false)
  })

  it('matches explicit university-wide awards when universityId is attributed', () => {
    expect(scholarshipAppliesToUniversity({
      providerType: 'university',
      programIds: [],
      universityIds: ['uni-zju'],
    }, { id: 'uni-zju', cityId: 'city-hangzhou' }, citiesById)).toBe(true)

    expect(scholarshipAppliesToUniversity({
      providerType: 'csc',
      programIds: [],
      universityIds: ['uni-zju'],
    }, { id: 'uni-sysu', cityId: 'city-guangzhou' }, citiesById)).toBe(false)
  })

  it('guards provincial scholarships against missing or cross-province universities', () => {
    expect(scholarshipAppliesToUniversity({
      providerType: 'province',
      programIds: [],
      universityIds: ['uni-zju'],
    }, { id: 'uni-zju', cityId: 'city-hangzhou' }, citiesById, universitiesById)).toBe(true)

    // Same province with "Jilin" vs "Jilin Province" normalization
    expect(scholarshipAppliesToUniversity({
      providerType: 'province',
      programIds: [],
      universityIds: ['uni-jlu', 'uni-neepu'],
    }, { id: 'uni-jlu', cityId: 'city-changchun' }, citiesById, universitiesById)).toBe(true)

    // Cross-province attribution fails closed
    expect(scholarshipAppliesToUniversity({
      providerType: 'province',
      programIds: [],
      universityIds: ['uni-zju', 'uni-sysu'],
    }, { id: 'uni-zju', cityId: 'city-hangzhou' }, citiesById, universitiesById)).toBe(false)

    // Missing province fails closed
    expect(scholarshipAppliesToUniversity({
      providerType: 'province',
      programIds: [],
      universityIds: ['uni-unknown-city'],
    }, { id: 'uni-unknown-city', cityId: 'city-missing' }, citiesById, universitiesById)).toBe(false)
  })

  it('has zero cross-province mismatches across production scholarships.json', () => {
    const today = '2026-12-14'
    const realCities = new Map((cities as City[]).map((city) => [city.id, city]))
    const realUnis = new Map((universities as University[]).map((uni) => [uni.id, uni]))
    const eligible = (scholarships as Scholarship[]).filter((item) => isEligibleScholarship(item, today))

    expect(eligible.length).toBeGreaterThanOrEqual(350)

    const provinceAwards = eligible.filter((item) => item.providerType === 'province' && item.programIds.length === 0)
    expect(provinceAwards.length).toBeGreaterThan(0)
    for (const award of provinceAwards) {
      for (const universityId of award.universityIds) {
        const university = realUnis.get(universityId)
        expect(university).toBeDefined()
        expect(scholarshipAppliesToUniversity(award, university!, realCities, realUnis)).toBe(true)
      }
    }

    const cscGlobal = eligible.find((item) => item.id === 'scholarship-chinese-government')
    expect(cscGlobal).toBeDefined()
    expect(scholarshipAppliesToUniversity(cscGlobal!, (universities as University[])[0], realCities, realUnis)).toBe(false)
  })
})
