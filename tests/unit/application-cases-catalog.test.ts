import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { COLLECTION_SLUGS } from '@/i18n/collections'
import { indexedLocales } from '@/i18n/config'
import { applicationCases } from '@/lib/cases/catalog'
import { PROGRAM_FIELD_KEYS } from '@/lib/data/fields'

function cataloguePaths(section: 'universities' | 'programs') {
  const entries: { slug: string; status: string }[] = JSON.parse(
    readFileSync('content/data/' + section + '.json', 'utf8'),
  )
  return entries.filter(row => row.status !== 'draft').map(row => '/' + section + '/' + row.slug)
}

const internalPaths = new Set([
  ...COLLECTION_SLUGS.map(slug => '/collections/' + slug),
  ...cataloguePaths('universities'),
  ...cataloguePaths('programs'),
])

describe('application case editorial checks', () => {
  it('keeps distinct stable routes and covers all four decision areas', () => {
    const slugs = applicationCases.map(item => item.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(new Set(applicationCases.map(item => item.topic))).toEqual(
      new Set(['deadlines', 'funding', 'language', 'tuition']),
    )
  })

  it.each(applicationCases)('$slug has publishable dates, links and match filters', item => {
    expect(item.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    for (const date of [item.reviewed, item.validThrough]) {
      expect(new Date(date).toISOString().slice(0, 10)).toBe(date)
    }
    expect(item.validThrough >= item.reviewed).toBe(true)
    expect(['master', 'bachelor', 'doctorate']).toContain(item.filters.degree)
    if (item.filters.language) expect(['English', 'Chinese']).toContain(item.filters.language)
    if (item.filters.field) expect(PROGRAM_FIELD_KEYS).toContain(item.filters.field)
    expect(item.links.length).toBeGreaterThan(0)
    for (const link of item.links) expect(internalPaths.has(link.path), link.path).toBe(true)
  })

  it.each(applicationCases)('$slug dates individual application cutoffs within its review window', item => {
    for (const fact of item.facts) {
      if (fact.cutoff === undefined) continue
      expect(new Date(fact.cutoff).toISOString().slice(0, 10)).toBe(fact.cutoff)
      expect(fact.cutoff <= item.validThrough).toBe(true)
    }
  })

  it('separates application deadlines from prior qualification dates', () => {
    const csc = applicationCases.find(item => item.slug === 'csc-type-b-university-steps-2027')
    expect(csc?.facts.map(row => row.cutoff).filter(Boolean)).toEqual([
      '2026-12-31', '2027-01-31', '2027-02-28',
    ])
    const proof = applicationCases.find(item => item.slug === 'donghua-english-medium-proof-2027')
    expect(proof?.facts.some(row => row.cutoff)).toBe(false)
  })

  it.each(applicationCases)('$slug attaches each claim to a university document', item => {
    expect(item.facts.length).toBeGreaterThanOrEqual(3)
    expect(item.nextSteps.length).toBeGreaterThan(0)
    const references = new Set(item.facts.map(fact => fact.source))
    expect(references).toEqual(new Set(item.sources.keys()))
    expect(new Set(item.sources.map(source => source.url)).size).toBe(item.sources.length)
    for (const source of item.sources) {
      const url = new URL(source.url)
      expect(url.protocol).toBe('https:')
      expect(url.hostname).toMatch(/\.edu\.cn$/)
      expect(url.pathname).not.toBe('/')
    }
  })

  it.each(applicationCases)('$slug is complete in all indexed languages', item => {
    const texts = [
      item.title, item.profile, item.answer, item.caution, ...item.nextSteps,
      ...item.sources.map(source => source.title),
      ...item.links.map(link => link.title),
      ...item.facts.flatMap(fact => [fact.label, fact.value, fact.detail]),
    ]
    for (const locale of indexedLocales) {
      for (const text of texts) {
        expect(text[locale].trim(), item.slug + ' ' + locale).toBeTruthy()
      }
    }
    for (const text of [item.title, item.profile, item.answer, item.caution]) {
      expect(text.zh).toMatch(/\p{Script=Han}/u)
      expect(text.ru).toMatch(/\p{Script=Cyrillic}/u)
    }
  })
})
