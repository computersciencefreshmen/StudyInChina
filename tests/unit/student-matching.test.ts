import { describe, expect, it } from 'vitest'
import { buildStudentMatches, cvAcademicSummary, cvSuggestions, evaluateLanguageProof, extractApplicantProfileSignals, matchOpportunity, parseEducationPrerequisite, selectDiversePreview, shortlist, type MatchOpportunity } from '@/lib/student-matching'
import { feedbackRequestSchema } from '@/lib/feedback/schema'

const url = 'https://admissions.example.edu/2027'
const fact = <T>(value: T) => ({ value, url })
const row: MatchOpportunity = { id: 'p1', slug: 'arts', cycleId: 'p1-2027-autumn', name: 'Arts', university: 'A',
  year: '2027', track: 'English', round: 'regular', budget: fact(24000), intake: fact('2027-autumn'),
  education: fact(["Applicants must hold a bachelor's degree."]), language: fact(['English']), languageConditions: null }
const profile = { education: 'bachelor', budget: '24000', intake: '2027-autumn', language: 'English' }

describe('evidence-bound profile matching', () => {
  it('lets the reader prefer verified example schools without changing evidence, conflicts or totals', () => {
    const schools = [
      { ...row, universitySlug: 'alpha', bestRank: 10 },
      { ...row, university: 'B', id: 'b', universitySlug: 'example', bestRank: 520 },
      { ...row, university: 'C', id: 'c', universitySlug: 'another', bestRank: 2, budget: null },
      { ...row, university: 'D', id: 'd', universitySlug: 'conflict', bestRank: 1, budget: fact(25000) },
    ]
    const normal = buildStudentMatches(profile, schools, { prioritizeEvidence: true })
    const preferred = buildStudentMatches(profile, schools, {
      prioritizeEvidence: true, preferredSchools: new Set(['example', 'another', 'conflict']),
    })
    expect(preferred.totals).toEqual(normal.totals)
    expect(normal.matches[0]?.row.id).toBe('p1')
    expect(preferred.matches[0]?.row.id).toBe('b')
    expect(preferred.confirmedMatches.map(item => item.row.id)).toEqual(['b', 'p1'])
    expect(preferred.needsVerification.map(item => item.row.id)).toEqual(['c'])
    expect(preferred.matches.map(item => item.row.id)).not.toContain('d')
  })

  it('explains matches from the exact published opportunity and compares a confirmed annual budget inclusively', () => {
    expect(matchOpportunity(profile, row)).toHaveLength(4)
    expect(matchOpportunity(profile, row).every(r => r.state === 'met' && r.url === url)).toBe(true)
    expect(matchOpportunity({ ...profile, budget: '23999' }, row).find(r => r.key === 'budget')?.state).toBe('conflict')
    expect(matchOpportunity({ ...profile, intake: '2027-spring' }, row).find(r => r.key === 'intake')?.state).toBe('conflict')
  })
  it('keeps missing cost and conditional eligibility unknown, and ranks unique programmes across multiple intakes', () => {
    const conditional = { ...row, budget: null, education: fact(["A bachelor's degree or equivalent work experience."]) }
    expect(matchOpportunity(profile, conditional).filter(r => r.state === 'unknown').map(r => r.key)).toEqual(['education', 'budget'])
    const incompatible = { ...row, id: 'p2', cycleId: 'p2-2027', language: fact(['Chinese']) }
    expect(shortlist(profile, [conditional, row, incompatible]).map(result => result.row)).toEqual([row])
    expect(shortlist(profile, [conditional, row, incompatible], true).map(result => result.row)).toEqual([incompatible])
  })
  it('proposes only explicitly labeled CV facts and ignores unstructured scores, email and salary', () => {
    expect(cvSuggestions('Highest completed degree: Bachelor\nPreferred teaching language: Chinese\nSalary CNY 60000')).toEqual({ education: 'bachelor', language: 'Chinese' })
    expect(cvSuggestions('I advised a PhD candidate. IELTS 6.5. Person@example.com')).toEqual({})
  })
  it('recognizes completed credentials within ordinary English and Chinese education entries', () => {
    expect(cvSuggestions('EDUCATION\nB.Eng., Mechanical Engineering, Example University\nGraduated June 2024', 2026)).toEqual({ education: 'bachelor' })
    expect(cvSuggestions('教育背景：\n2019.09–2023.06 示例大学 信息工程 本科\n2025–至今 示例大学 硕士在读', 2026)).toEqual({ education: 'bachelor' })
    expect(cvSuggestions("Academic Qualifications\nBachelor of Science | 2015–2019\nMaster’s in Biology | awarded July 2022", 2026)).toEqual({ education: 'master' })
    expect(cvSuggestions('Education\nMSc Data Science\nExpected graduation, 2027\nBSc Mathematics | Awarded 2024', 2026)).toEqual({ education: 'bachelor' })
  })
  it('recognizes explicit graduation from common degree formats without a named education section', () => {
    expect(cvSuggestions('Example Student\n• B.S. Computer Science, Example University\nGraduation date: June 2024', 2026)).toEqual({ education: 'bachelor' })
    expect(cvSuggestions("Profile\nI hold a Master’s degree in Biology.\nWORK EXPERIENCE\nMBA student internship", 2026)).toEqual({ education: 'master' })
    expect(cvSuggestions('M.Sc. Chemistry | University of Example | awarded in 2024', 2026)).toEqual({ education: 'master' })
    expect(cvSuggestions('Example Student\nB.S. Computer Science, Sep 2019 – Jun 2023', 2026)).toEqual({})
  })
  it('uses a completed education month within the current year while keeping future degrees unfilled', () => {
    const english = [
      'EDUCATION', 'Example Graduate Institute', 'Master of Science in Marine Biology Sep. 2026 – Aug. 2027',
      'Example College', 'BEng in Mechanical Engineering, Engineering Department Sept. 2022 – Jun.2026',
    ].join('\n')
    expect(cvSuggestions(english, new Date('2026-06-30T23:59:59Z'))).toEqual({})
    expect(cvSuggestions(english, new Date('2026-07-01T00:00:00Z'))).toEqual({ education: 'bachelor' })
    expect(cvSuggestions(english, new Date('2027-09-01T00:00:00Z'))).toEqual({ education: 'master' })
    const asOf = new Date('2026-09-30T22:00:00Z')
    expect(cvSuggestions('教育经历\n示例大学 本科 2022年9月至2026年6月', asOf)).toEqual({ education: 'bachelor' })
    expect(cvSuggestions('教育经历\n示例大学 本科 2022.09–2026.06', asOf)).toEqual({ education: 'bachelor' })
    expect(cvSuggestions('Education\nBEng in Mechanical Engineering 2022–2026', asOf)).toEqual({})
    expect(cvSuggestions('Education\nBEng in Mechanical Engineering 2022–Jun 2026 | Not awarded', asOf)).toEqual({})
    expect(cvSuggestions('Education\nBEng in Mechanical Engineering 2022–Jun 2026\nStill in progress', asOf)).toEqual({})
  })
  it('recognizes explicitly completed education in multilingual CVs', () => {
    expect(cvSuggestions('Formation académique\nLicence en informatique\nDiplôme obtenu en juin 2024\nMaster en informatique\nEn cours', 2026)).toEqual({ education: 'bachelor' })
    expect(cvSuggestions('Formación académica\nLicenciatura en informática | Título obtenido en 2023\nMaestría en ingeniería | En curso', 2026)).toEqual({ education: 'bachelor' })
    expect(cvSuggestions('Studium\nMasterabschluss Informatik\nAbgeschlossen im Juni 2024', 2026)).toEqual({ education: 'master' })
    expect(cvSuggestions('Образование\nМагистр информатики | Диплом получен в 2024', 2026)).toEqual({ education: 'master' })
  })
  it('uses only an unambiguous declared teaching preference', () => {
    expect(cvSuggestions('Preferred language of instruction: English.')).toEqual({ language: 'English' })
    for (const text of [
      'Languages: English\nEnglish-medium degree\nIELTS 7.0',
      'Preferred teaching language: English or Chinese',
      'Preferred teaching language: English\n意向授课语言：中文',
      'The sample form says preferred teaching language: English',
    ]) expect(cvSuggestions(text)).toEqual({})
  })
  it('leaves unfinished, unbound, conflicting and future credentials unfilled', () => {
    for (const text of [
      'Highest degree: PhD candidate (expected 2028)', '最高学历：硕士在读',
      'Education\nPhD in Biology\nExpected December 2026', '教育背景\n2019年至2023年 示例大学 学士 肄业',
      'Education\nMSc Statistics | Graduated 2029', 'Education\nMSc Statistics | did not graduate, 2019–2024',
      'Education\nGPA 3.9\nResearch Experience\nAdvised PhD students 2019–2023',
      'Career Objective\nSeeking MBA admission\nExpected 2028', 'Education\nMBA or PhD | awarded 2024',
      'Highest degree: Master\n最高学历：本科',
      'M.Sc. Chemistry\nTo be awarded June 2026', 'Education\nB.S. Chemistry | Coursework completed',
      'Education\nM.Sc. Data Science\nGraduation date June 2026', 'Work experience\nB.A. Engineering | Awarded in 2023',
      'Formation académique\nMaster en informatique | Diplôme non obtenu',
      'Formación académica\nLicenciatura en informática | Sin titulación',
      'Studium\nMasterabschluss Informatik | Nicht abgeschlossen',
      'Образование\nМагистр информатики | Без диплома',
      'B.Sc. Computer Science\nAwarded a department scholarship in 2024',
      'Formation académique\nMaster en informatique | Diplôme en préparation',
    ]) expect(cvSuggestions(text, 2026)).toEqual({})
  })
  it('program inquiries require explicit consent, the real record context and a reply email', () => {
    const inquiry = { category: 'program-inquiry', message: 'Which materials do I need?', pageUrl: 'https://example.test/en/contact',
      replyEmail: 'student@example.com', consent: true, recordId: row.id, turnstileToken: 'test' }
    expect(feedbackRequestSchema.safeParse(inquiry).success).toBe(true)
    for (const change of [{ consent: false }, { recordId: undefined }, { replyEmail: undefined }])
      expect(feedbackRequestSchema.safeParse({ ...inquiry, ...change }).success).toBe(false)
  })
  it('ranks open opportunities in the chosen discipline and degree, with at most five unique programmes', () => {
    const choice = { ...profile, degree: 'master', field: 'arts-design' }
    const options = Array.from({ length: 8 }, (_, i) => ({
      ...row, id: `program-${i}`, cycleId: `cycle-${i}`, name: `Example ${i}`,
      degree: fact('master'), field: fact('arts-design'), applicationState: 'upcoming' as const,
    }))
    const open = { ...options[7], applicationState: 'open' as const }
    const matched = shortlist(choice, [...options, open, {
      ...row, id: 'wrong', cycleId: 'wrong-cycle', degree: fact('bachelor'), field: fact('arts-design'),
    }])
    expect(matched).toHaveLength(5)
    expect(matched[0].row).toEqual(open)
    expect(new Set(matched.map(item => item.row.id)).size).toBe(5)
    expect(matched.every(item => item.row.degree?.value === 'master')).toBe(true)
  })
  it('separates completed vs in-progress qualifications and extracts verbatim language scores without assuming preference', () => {
    const cv = [
      'EDUCATION',
      'Example Graduate Institute',
      'Master of Science in Computer Science Sep. 2026 – Aug. 2027',
      'Example College',
      'BEng in Software Engineering Sept. 2022 – Jun. 2026',
      'LANGUAGES',
      'IELTS Academic: 7.0, HSK 5 215分, TOEFL iBT 102',
    ].join('\n')
    const summary = cvAcademicSummary(cv, new Date('2026-12-04T00:00:00Z'))
    expect(summary.completedEducation).toBe('bachelor')
    expect(summary.inProgressEducation).toEqual({ level: 'master', expectedYear: 2027, expectedMonth: 8 })
    expect(summary.ambiguousEducation).toBe(false)
    expect(summary.language).toBeUndefined()
    expect(summary.languageScores).toEqual(['IELTS 7.0', 'TOEFL 102', 'HSK 5 (215)'])

    const withdrawn = cvAcademicSummary('Education\nPhD in Physics | withdrawn 2025\nBSc Physics | Graduated 2023', 2026)
    expect(withdrawn.completedEducation).toBe('bachelor')
    expect(withdrawn.inProgressEducation).toBeUndefined()

    const conflicting = cvAcademicSummary('Highest degree: Master\n最高学历：本科', 2026)
    expect(conflicting.completedEducation).toBeUndefined()
    expect(conflicting.ambiguousEducation).toBe(true)
  })
  it('evaluates multi-clause education rules, expected graduation, and structured language scores accurately', () => {
    const multiClauseBachelor = [
      '申请人须为持有效外国护照的非中国籍公民。',
      '申请人须身心健康，年龄原则上要求为18至22周岁，具有高中毕业及以上学历。',
      'CSCA必考科目：理科中文、数学、物理。',
    ]
    expect(parseEducationPrerequisite(multiClauseBachelor)).toEqual({
      level: 'secondary', orAbove: true, acceptsExpectedGraduation: false,
    })
    const bscRow: MatchOpportunity = { ...row, education: fact(multiClauseBachelor) }
    expect(matchOpportunity({ education: 'bachelor', budget: '', intake: '', language: '' }, bscRow)[0].state).toBe('met')

    const mscExpected = [
      'Applicants must hold a bachelor’s degree. Final-year students may apply with a certificate of expected graduation.',
      'No criminal record and good health.',
    ]
    const mscRow: MatchOpportunity = { ...row, education: fact(mscExpected) }
    expect(matchOpportunity({ education: 'bachelor', budget: '', intake: '', language: '' }, mscRow)[0].state).toBe('met')
    expect(matchOpportunity({ education: 'secondary', inProgressLevel: 'bachelor', budget: '', intake: '', language: '' }, mscRow)[0])
      .toMatchObject({ key: 'education', state: 'unknown', detail: 'expected-graduation-accepted' })

    expect(evaluateLanguageProof(['IELTS 7.0'], ['IELTS Academic 6.5 overall'])).toBe('met')
    expect(evaluateLanguageProof(['IELTS 7.0'], ['IELTS Academic 6.5 overall and 5.5 in each component'])).toBe('unknown')
    expect(evaluateLanguageProof(['HSK 5 (215)'], ['HSK5级200分（含）以上'])).toBe('met')
    expect(evaluateLanguageProof(['HSK 4'], ['HSK5级及以上，成绩不低于180分'])).toBe('conflict')

    const unknownLangRow: MatchOpportunity = { ...row, id: 'p-unknown', cycleId: 'c-unknown', language: null }
    const grouped = buildStudentMatches({ education: '', language: 'English', budget: '', intake: '', degree: 'master' }, [
      { ...row, degree: fact('master') },
      { ...unknownLangRow, degree: fact('master') },
    ])
    expect(grouped.totals).toEqual({ matching: 2, confirmed: 1, needsVerification: 1, conflicts: 0 })
    expect(grouped.confirmedMatches).toHaveLength(1)
    expect(grouped.needsVerification).toHaveLength(1)
  })
  it('ranks by subfield focus, completeness, university standing, and top-5 school diversity rather than alphabetical name', () => {
    const base: MatchOpportunity = {
      ...row,
      degree: fact('bachelor'),
      field: fact('computing-data'),
      applicationState: 'open',
      deadline: undefined,
      budget: null,
      materials: undefined,
      languageConditions: null,
      applicationFee: undefined,
    }
    const sparseAlpha: MatchOpportunity = { ...base, id: 'p-a', slug: 'alpha-cs', cycleId: 'c-a', name: 'AAA Computer Science', university: 'Alpha U' }
    const sjtuAi: MatchOpportunity = {
      ...base, id: 'p-sjtu', slug: 'sjtu-artificial-intelligence', cycleId: 'c-sjtu',
      name: 'ZZZ Artificial Intelligence', university: 'SJTU', qsRank: 45, bestRank: 45,
      deadline: fact('2027-01-05'), budget: fact(50000), materials: fact(['Passport']), languageConditions: fact(['HSK 5']), applicationFee: fact(800),
    }
    const sjtuSecond: MatchOpportunity = {
      ...sjtuAi, id: 'p-sjtu-2', slug: 'sjtu-data', cycleId: 'c-sjtu-2', name: 'Data Science',
    }
    const ranked = buildStudentMatches({ education: '', language: '', budget: '', intake: '', degree: 'bachelor', field: 'computing-data', focusKeywords: ['artificial intelligence'] }, [
      sparseAlpha, sjtuSecond, sjtuAi,
    ])
    // SJTU AI wins #1 despite alphabetical ZZZ; Alpha U is promoted ahead of SJTU's 2nd program for school diversity.
    expect(ranked.confirmedMatches.map(m => m.row.id)).toEqual(['p-sjtu', 'p-a', 'p-sjtu-2'])

    // Multi-pass round-robin prevents a single school from dominating slots 1-5 or clustering consecutively.
    const cufe = (n: number): MatchOpportunity => ({
      ...base, id: `cufe-${n}`, slug: `cufe-${n}`, cycleId: `c-cufe-${n}`, name: `CUFE Program ${n}`, university: 'CUFE', qsRank: 900, bestRank: 900,
    })
    const sufe = (n: number): MatchOpportunity => ({
      ...base, id: `sufe-${n}`, slug: `sufe-${n}`, cycleId: `c-sufe-${n}`, name: `SUFE Program ${n}`, university: 'SUFE', qsRank: 500, bestRank: 500,
    })
    const zjut = (n: number): MatchOpportunity => ({
      ...base, id: `zjut-${n}`, slug: `zjut-${n}`, cycleId: `c-zjut-${n}`, name: `ZJUT Program ${n}`, university: 'ZJUT', qsRank: 950, bestRank: 950,
    })
    const multiSchool = buildStudentMatches({ education: 'bachelor', language: '', budget: '', intake: '', degree: 'bachelor', field: 'computing-data' }, [
      sufe(1), sufe(2), sufe(3), cufe(1), cufe(2), cufe(3), cufe(4), cufe(5), zjut(1),
    ])
    expect(multiSchool.confirmedMatches.slice(0, 6).map(m => m.row.university)).toEqual(['SUFE', 'CUFE', 'ZJUT', 'SUFE', 'CUFE', 'SUFE'])

    // Collapsed preview caps a sole confirmed university to 2 cards so other schools remain visible below.
    const singleConfirmedPreview = selectDiversePreview([cufe(1), cufe(2), cufe(3), cufe(4), cufe(5)].map(r => ({ row: r })), 5, 2)
    expect(singleConfirmedPreview).toHaveLength(2)
  })
  it('accepts a service quote request without a programme and still requires a reply address', () => {
    const inquiry = { category: 'school-selection', message: 'I would like a quote.', pageUrl: 'https://example.test/en/contact',
      replyEmail: 'student@example.com', consent: true, turnstileToken: 'test' }
    expect(feedbackRequestSchema.safeParse(inquiry).success).toBe(true)
    expect(feedbackRequestSchema.safeParse({ ...inquiry, replyEmail: undefined }).success).toBe(false)
  })

  it('extracts Bachelor degree & Distinguished tier from realistic Chinese high-achiever CVs ("本科" + 985/GPA 3.85)', () => {
    const distinguishedCnCv = [
      '个人简历',
      '清华大学 计算机科学与技术 本科（2021.09–2025.06），拟申请人工智能硕士',
      'GPA 3.85/4.0（专业前5%），985高校',
      '荣誉奖项：国家奖学金',
      '科研成果：CCF-A 第一作者论文 1 篇',
      '语言成绩：IELTS 7.5，TOEFL 106',
    ].join('\n')
    const summary = cvAcademicSummary(distinguishedCnCv, 2026)
    expect(summary.completedEducation).toBe('bachelor')
    expect(summary.languageScores).toEqual(['IELTS 7.5', 'TOEFL 106'])
    expect(cvSuggestions(distinguishedCnCv, 2026)).toEqual({ education: 'bachelor' })

    const signals = extractApplicantProfileSignals(distinguishedCnCv)
    expect(signals.applicantTier).toBe('distinguished')
    expect(signals.intendedDegree).toBe('master')
    expect(signals.indicators.length).toBeGreaterThanOrEqual(4)

    // Full-time undergraduate & unheaded formats + current/graduating Bachelor formats
    expect(cvAcademicSummary('全日制本科', 2026).completedEducation).toBe('bachelor')
    expect(cvAcademicSummary('复旦大学 计算机 本科', 2026).completedEducation).toBe('bachelor')
    expect(cvAcademicSummary('南京大学 软件工程 本科在读（大四，预计2027年毕业）', 2026).inProgressEducation).toEqual({
      level: 'bachelor',
      expectedYear: 2027,
    })
    expect(cvAcademicSummary('应届本科毕业生 | 浙江大学 电子信息 大四', 2026).inProgressEducation?.level).toBe('bachelor')
    expect(cvAcademicSummary('Undergraduate in Computer Science, Example University, Expected 2027', 2026).inProgressEducation).toEqual({
      level: 'bachelor',
      expectedYear: 2027,
    })
    expect(cvAcademicSummary('B.Eng. Computer Science, Graduated June 2024', 2026).completedEducation).toBe('bachelor')
  })

  it('always returns 5 diversified matches across distinct universities and ranks Top-50/100 ahead of #300+', () => {
    const baseOpp: MatchOpportunity = {
      id: 'base',
      slug: 'base',
      cycleId: 'cycle-base',
      name: 'Computer Science and Technology',
      university: 'Base University',
      year: '2027',
      track: 'English',
      round: 'round-1',
      education: fact(["Applicants must hold a bachelor's degree."]),
      language: fact(['English']),
      budget: fact(30000),
      intake: fact('2027-autumn'),
      languageConditions: fact(['IELTS 6.5']),
      degree: fact('master'),
      field: fact('computing-data'),
      applicationState: 'open',
      deadline: fact('2027-04-30'),
      materials: fact(['Transcript']),
      applicationFee: fact(800),
      verificationTier: 'verified',
    }

    // Only 1 confirmed (unknown===0 & verified) row from a #350+ university, while Top-50/100 official rows are partial_official or have 1 unknown field
    const rank350Confirmed: MatchOpportunity = {
      ...baseOpp,
      id: 'u-350',
      slug: 'u-350',
      cycleId: 'c-350',
      university: 'Regional College #350',
      qsRank: 350,
      bestRank: 350,
      verificationTier: 'verified',
    }
    const tsinghua: MatchOpportunity = {
      ...baseOpp,
      id: 'u-thu',
      slug: 'u-thu',
      cycleId: 'c-thu',
      university: 'Tsinghua University',
      qsRank: 14,
      bestRank: 11,
      verificationTier: 'partial_official',
      needsRefresh: true,
      education: null,
      deadline: undefined,
    }
    const pku: MatchOpportunity = {
      ...baseOpp,
      id: 'u-pku',
      slug: 'u-pku',
      cycleId: 'c-pku',
      university: 'Peking University',
      qsRank: 13,
      bestRank: 13,
      verificationTier: 'partial_official',
      needsRefresh: true,
      education: null,
    }
    const fudan: MatchOpportunity = {
      ...baseOpp,
      id: 'u-fdu',
      slug: 'u-fdu',
      cycleId: 'c-fdu',
      university: 'Fudan University',
      qsRank: 26,
      bestRank: 26,
      verificationTier: 'verified',
      languageConditions: null,
    }
    const sjtu: MatchOpportunity = {
      ...baseOpp,
      id: 'u-sjtu',
      slug: 'u-sjtu',
      cycleId: 'c-sjtu',
      university: 'Shanghai Jiao Tong University',
      qsRank: 36,
      bestRank: 27,
      verificationTier: 'partial_official',
      needsRefresh: true,
      education: null,
    }
    const zju: MatchOpportunity = {
      ...baseOpp,
      id: 'u-zju',
      slug: 'u-zju',
      cycleId: 'c-zju',
      university: 'Zhejiang University',
      qsRank: 47,
      bestRank: 24,
      verificationTier: 'partial_official',
      needsRefresh: true,
      education: null,
    }

    const res = buildStudentMatches(
      { education: 'bachelor', language: 'English', budget: '40000', intake: '2027-autumn', degree: 'master', field: 'computing-data', applicantTier: 'distinguished' },
      [rank350Confirmed, zju, sjtu, fudan, pku, tsinghua],
    )

    expect(res.matches).toHaveLength(5)
    expect(new Set(res.matches.map(m => m.row.university)).size).toBe(5)
    // All 5 slots go to Top-50 elite universities ahead of #350+ Regional College
    expect(res.matches.every(m => (m.row.bestRank ?? 999) <= 50)).toBe(true)
    expect(res.matches.map(m => m.row.id)).not.toContain('u-350')
    expect(res.matches[0]?.whyTags).toContain('rank-top50')
  })
})
