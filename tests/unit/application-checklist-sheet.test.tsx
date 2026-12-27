import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApplicationChecklistSheet } from '@/components/features/ApplicationChecklistSheet'
import { applicationChecklistCopy } from '@/i18n/application-checklist'
import { matchResultsCopy } from '@/i18n/match-results'
import { getTodayDate } from '@/lib/data/freshness'
import * as calendar from '@/lib/export/playbook-export'
import type { MatchOpportunity } from '@/lib/student-matching'

const url = 'https://uni.example/admissions'
const official: MatchOpportunity = {
  id: 'a', slug: 'a', cycleId: 'a-2099', name: 'Medicine', university: 'University A',
  track: 'English', year: '2099', round: 'general', applicationState: 'open',
  budget: null, education: null, language: null, intake: null, languageConditions: null,
  verificationTier: 'verified', officialUrl: url, applicationUrl: url + '/apply',
  deadline: { value: '2099-05-31', url }, applicationFee: { value: 0, url },
  materials: { value: ['Valid passport'], url },
}
const partial: MatchOpportunity = {
  ...official, cycleId: 'b-2099', university: 'University B', verificationTier: 'partial_official',
  materials: null, applicationFee: null,
}
const collected: MatchOpportunity = {
  ...partial, cycleId: 'c-2099', university: 'University C', verificationTier: 'collected_third_party',
  sourceUrl: 'https://example.org/listing', evidenceLabel: 'Example directory',
  officialUrl: undefined, deadline: { value: '2099-06-30', url: 'https://example.org/listing' },
}

function show(rows: MatchOpportunity[], day = getTodayDate()) {
  render(<ApplicationChecklistSheet locale="en" selectedCycles={rows} evaluatedOn={day} onClose={() => {}} />)
}
const c = applicationChecklistCopy('en')
const badges = matchResultsCopy('en').verificationBadges
afterEach(() => { vi.restoreAllMocks() })

describe('checklist provenance and calendar', () => {
  it('carries over source tiers, keeps missing fees unknown, and distinguishes third-party listings', () => {
    show([partial, collected])
    expect(screen.getByText(badges.partial)).toBeTruthy()
    expect(screen.getByText(badges.collected)).toBeTruthy()
    expect(screen.getByText(/Example directory/).getAttribute('href')).toBe(collected.sourceUrl)
    expect(screen.getAllByText('To verify')).toHaveLength(4)
    expect(screen.queryByText(/Not announced/)).toBeNull()
    expect(document.querySelector('a[href$="/apply"]')).toBeNull()
    expect(screen.queryByTestId('checklist-export-ics')).toBeNull()
    expect(screen.getByText(c.calendarHint)).toBeTruthy()
  })

  it('omits single-school extraction claims when materials are unknown', () => {
    show([{ ...collected, sourceUrl: 'http://example.org/unsafe' }])
    expect(screen.getByText(c.noMaterials)).toBeTruthy()
    expect(screen.queryByText(c.singlePreviewHint)).toBeNull()
    expect(screen.queryByText(/Example directory/)).toBeNull()
  })

  it('exports only verified upcoming official dates from a mixed shortlist', () => {
    const download = vi.spyOn(calendar, 'downloadPlaybookIcs').mockReturnValue(true)
    show([official, collected, partial, { ...official, cycleId: 'expired', materials: null, deadline: { value: '2000-01-01', url } }])
    expect(screen.getByText(c.noShared)).toBeTruthy()
    expect(screen.queryByText(c.noMaterials)).toBeNull()
    fireEvent.click(screen.getByTestId('checklist-export-ics'))
    expect(download.mock.calls[0][0].map(row => row.cycleId)).toEqual([official.cycleId])
    const ics = calendar.generatePlaybookIcs(download.mock.calls[0][0])
    expect(ics).toContain('DTSTART;VALUE=DATE:20990531')
    expect(ics).not.toContain('example.org')
  })

  it.each([
    { row: official, day: '2000-01-01' },
    { row: { ...official, needsRefresh: true }, day: getTodayDate() },
  ])('blocks official actions on stale results or a row awaiting re-verification', ({ row, day }) => {
    show([row], day)
    expect(screen.queryByTestId('checklist-export-ics')).toBeNull()
    expect(document.querySelector('a[href$="/apply"]')).toBeNull()
    expect(screen.queryByText(badges.verified)).toBeNull()
  })
})
