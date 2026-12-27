import { describe, expect, it } from 'vitest'
import { matchesProgramScope } from '@/lib/cases/program-scope'
import { toggleChecklistCycle } from '@/lib/student-match-storage'
import { cvAcademicSummary, extractApplicantProfileSignals } from '@/lib/student-matching'

describe('application journeys', () => {
  it('does not turn a science degree into a publication or treat a past course as a preference', () => {
    const text = "Example applicant · simulated profile\nB.Eng. Computer Science, Graduated June 2026\nFinal project: image classification for plant disease detection\nIELTS Academic 7.0, March 2026\nSeeking an English-taught master's in Computer Science for autumn 2027."
    expect(extractApplicantProfileSignals(text)).toMatchObject({
      indicators: ['High Language Proficiency'], applicantTier: 'strong', intendedDegree: 'master',
    })
    expect(cvAcademicSummary(text, 2027)).toMatchObject({
      completedEducation: 'bachelor', languageScores: ['IELTS 7.0'], language: 'English',
    })
    expect(cvAcademicSummary('Graduated from an English-taught degree').language).toBeUndefined()
    expect(cvAcademicSummary("Seeking an English-taught master's or a Chinese program").language).toBeUndefined()
    for (const line of ['Data Science', 'IEEE member', 'Submitted to CVPR', 'Not a first author', 'Computer Science project']) {
      expect(extractApplicantProfileSignals(line).score).toBe(0)
    }
    expect(extractApplicantProfileSignals('First author, accepted at CVPR').score).toBe(3)
  })

  it('finds multilingual program names without conflating fields', () => {
    for (const name of ['临床医学', 'Clinical Medicine(MBBS)', 'Лечебное дело']) {
      expect(matchesProgramScope({ name, slug: 'sample' }, 'mbbs')).toBe(true)
    }
    for (const name of ['Pharmaceutical Science', 'Stomatology', 'Dentistry (BDS)']) {
      expect(matchesProgramScope({ name, slug: 'sample' }, 'mbbs')).toBe(false)
    }
    expect(matchesProgramScope({ name: '会计学', slug: 'sample' }, 'accounting')).toBe(true)
    expect(matchesProgramScope({ name: '网络空间安全', slug: 'sample' }, 'computing')).toBe(true)
    expect(matchesProgramScope({ name: 'IT', slug: 'university-computer-science-doctorate' }, 'computing')).toBe(true)
  })

  it('retains cycles outside the current results and resets shared tasks when membership changes', () => {
    const prev = { selectedIds: ['outside', 'current'], checkedItems: { passport: true } }
    expect(toggleChecklistCycle(prev, 'new')).toEqual({ selectedIds: ['outside', 'current', 'new'], checkedItems: {} })
    expect(toggleChecklistCycle(prev, 'current')).toEqual({ selectedIds: ['outside'], checkedItems: {} })
    const full = { ...prev, selectedIds: ['a', 'b', 'c', 'd'] }
    expect(toggleChecklistCycle(full, 'e')).toBe(full)
  })
})
