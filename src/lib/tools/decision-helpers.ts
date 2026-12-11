export type EligibilityCitizenship = 'foreign_passport' | 'former_chinese_or_dual'
export type EligibilityHighestDegree = 'high_school' | 'bachelor' | 'master'
export type EligibilityTargetDegree = 'bachelor' | 'master' | 'doctorate' | 'chinese_language'
export type EligibilityLanguageProficiency =
  | 'english_certified'
  | 'english_pending'
  | 'hsk_4'
  | 'hsk_5_plus'
  | 'hsk_below_4'
export type EligibilityFundingTrack =
  | 'csc_full'
  | 'provincial_or_uni'
  | 'self_funded_budget'
  | 'self_funded_flexible'

export interface EligibilityCheckInput {
  citizenship: EligibilityCitizenship
  highestDegree: EligibilityHighestDegree
  targetDegree: EligibilityTargetDegree
  languageProficiency: EligibilityLanguageProficiency
  fundingTrack: EligibilityFundingTrack
}

export type EligibilityVerdict =
  | 'eligible_strong'
  | 'eligible_conditional'
  | 'action_required_citizenship'
  | 'action_required_prereq'

export type EligibilityRuleFlag =
  | 'csca_mandatory_csc_undergrad'
  | 'citizenship_4yr_foreign_rule'
  | 'degree_progression_mismatch'
  | 'hsk_upgrade_needed'
  | 'supervisor_letter_recommended'

export interface EligibilityCheckResult {
  verdict: EligibilityVerdict
  recommendedRoutes: string[]
  flags: EligibilityRuleFlag[]
  matchHrefQuery: {
    degree: 'bachelor' | 'master' | 'doctorate' | 'language'
    language: 'English' | 'Chinese'
    budget?: string
  }
}

export function evaluateEligibilitySelfCheck(input: EligibilityCheckInput): EligibilityCheckResult {
  const flags: EligibilityRuleFlag[] = []

  if (input.citizenship === 'former_chinese_or_dual') {
    flags.push('citizenship_4yr_foreign_rule')
  }

  const degreeMismatch =
    (input.targetDegree === 'master' && input.highestDegree === 'high_school')
    || (input.targetDegree === 'doctorate' && input.highestDegree !== 'master')

  if (degreeMismatch) {
    flags.push('degree_progression_mismatch')
  }

  if (input.targetDegree === 'bachelor' && input.fundingTrack === 'csc_full') {
    flags.push('csca_mandatory_csc_undergrad')
  }

  const needsHskUpgrade =
    (input.languageProficiency === 'hsk_below_4' && input.targetDegree !== 'chinese_language')
    || (input.languageProficiency === 'hsk_4' && input.targetDegree === 'doctorate')

  if (needsHskUpgrade) {
    flags.push('hsk_upgrade_needed')
  }

  if (
    (input.targetDegree === 'master' || input.targetDegree === 'doctorate')
    && input.fundingTrack === 'csc_full'
  ) {
    flags.push('supervisor_letter_recommended')
  }

  let verdict: EligibilityVerdict = 'eligible_strong'
  if (flags.includes('degree_progression_mismatch')) {
    verdict = 'action_required_prereq'
  } else if (flags.includes('citizenship_4yr_foreign_rule')) {
    verdict = 'action_required_citizenship'
  } else if (
    input.languageProficiency === 'english_pending'
    || flags.includes('hsk_upgrade_needed')
    || flags.includes('csca_mandatory_csc_undergrad')
  ) {
    verdict = 'eligible_conditional'
  }

  const prefersChinese =
    input.languageProficiency === 'hsk_4'
    || input.languageProficiency === 'hsk_5_plus'
    || (input.targetDegree === 'chinese_language' && input.languageProficiency === 'hsk_below_4')

  const recommendedRoutes: string[] = []
  if (input.targetDegree === 'chinese_language') {
    recommendedRoutes.push('chinese_language_prep', 'clec_teacher_scholarship')
    if (input.fundingTrack === 'self_funded_budget' || input.fundingTrack === 'self_funded_flexible') {
      recommendedRoutes.push('self_funded_language_year')
    }
  } else if (input.fundingTrack === 'csc_full') {
    if (input.targetDegree === 'bachelor') {
      recommendedRoutes.push('csc_type_a_bilateral', 'csca_undergrad_prep', 'provincial_freshman_waiver')
    } else {
      recommendedRoutes.push('csc_type_b_university', 'csc_type_a_bilateral', 'university_fellowship')
    }
  } else if (input.fundingTrack === 'provincial_or_uni') {
    recommendedRoutes.push('provincial_government_scholarship', 'university_tuition_waiver', 'csc_type_b_university')
  } else if (input.fundingTrack === 'self_funded_budget') {
    recommendedRoutes.push(
      prefersChinese ? 'self_funded_chinese_track' : 'self_funded_english_track',
      'tier2_city_value_universities',
      'university_tuition_waiver',
    )
  } else {
    recommendedRoutes.push(
      prefersChinese ? 'self_funded_chinese_track' : 'self_funded_english_track',
      'direct_university_portal',
    )
  }

  const budgetByFunding: Partial<Record<EligibilityFundingTrack, string>> = {
    csc_full: '0',
    provincial_or_uni: '15000',
    self_funded_budget: '25000',
  }

  const matchDegree: EligibilityCheckResult['matchHrefQuery']['degree'] =
    input.targetDegree === 'chinese_language' ? 'language' : input.targetDegree

  const matchLanguage: EligibilityCheckResult['matchHrefQuery']['language'] =
    prefersChinese ? 'Chinese' : 'English'

  return {
    verdict,
    recommendedRoutes,
    flags,
    matchHrefQuery: {
      degree: matchDegree,
      language: matchLanguage,
      ...(budgetByFunding[input.fundingTrack] ? { budget: budgetByFunding[input.fundingTrack] } : {}),
    },
  }
}

export type AgencyTrackChoice = 'unsure' | 'type_a' | 'type_b'
export type AgencyDegreeLevel = 'bachelor' | 'master' | 'doctorate'
export type AgencyCountryOrRegion =
  | 'pakistan'
  | 'thailand'
  | 'vietnam'
  | 'indonesia'
  | 'bangladesh'
  | 'africa_central_asia'
  | 'other'

export interface UniversityAgencyIndexItem {
  slug: string
  name: string
  zhName?: string
  officialUrl: string
  admissionsUrl: string | null
  atlasHref: string
  referenceAgencyCode: string | null
}

export const CURATED_MOE_AGENCY_CODES: Readonly<Record<string, string>> = {
  'peking-university': '10001',
  'renmin-university-of-china': '10002',
  'tsinghua-university': '10003',
  'beihang-university': '10006',
  'beijing-institute-of-technology': '10007',
  'beijing-normal-university': '10027',
  'beijing-foreign-studies-university': '10030',
  'beijing-language-and-culture-university': '10032',
  'university-of-international-business-and-economics': '10036',
  'nankai-university': '10055',
  'tianjin-university': '10056',
  'harbin-institute-of-technology': '10213',
  'harbin-normal-university': '10231',
  'fudan-university': '10246',
  'tongji-university': '10247',
  'shanghai-jiao-tong-university': '10248',
  'east-china-normal-university': '10269',
  'shanghai-international-studies-university': '10271',
  'nanjing-university': '10284',
  'southeast-university': '10286',
  'zhejiang-university': '10335',
  'wenzhou-university': '10351',
  'xiamen-university': '10384',
  'wuhan-university': '10486',
  'huazhong-university-of-science-and-technology': '10487',
  'sun-yat-sen-university': '10558',
  'south-china-university-of-technology': '10561',
  'sichuan-university': '10610',
  'chongqing-university': '10611',
  'university-of-electronic-science-and-technology-of-china': '10614',
  'chengdu-university-of-technology': '10616',
  'xian-jiaotong-university': '10698',
  'northwestern-polytechnical-university': '10699',
}

export const CURATED_DEFAULT_UNIVERSITIES: readonly UniversityAgencyIndexItem[] = [
  {
    slug: 'tsinghua-university',
    name: 'Tsinghua University',
    zhName: '清华大学',
    officialUrl: 'https://www.tsinghua.edu.cn/en/',
    admissionsUrl: 'https://international.join-tsinghua.edu.cn/',
    atlasHref: '/en/universities/tsinghua-university',
    referenceAgencyCode: '10003',
  },
  {
    slug: 'peking-university',
    name: 'Peking University',
    zhName: '北京大学',
    officialUrl: 'https://english.pku.edu.cn/',
    admissionsUrl: 'https://www.isd.pku.edu.cn/',
    atlasHref: '/en/universities/peking-university',
    referenceAgencyCode: '10001',
  },
  {
    slug: 'fudan-university',
    name: 'Fudan University',
    zhName: '复旦大学',
    officialUrl: 'https://www.fudan.edu.cn/en/',
    admissionsUrl: 'https://iso.fudan.edu.cn/',
    atlasHref: '/en/universities/fudan-university',
    referenceAgencyCode: '10246',
  },
  {
    slug: 'shanghai-jiao-tong-university',
    name: 'Shanghai Jiao Tong University',
    zhName: '上海交通大学',
    officialUrl: 'https://en.sjtu.edu.cn/',
    admissionsUrl: 'https://isc.sjtu.edu.cn/',
    atlasHref: '/en/universities/shanghai-jiao-tong-university',
    referenceAgencyCode: '10248',
  },
  {
    slug: 'zhejiang-university',
    name: 'Zhejiang University',
    zhName: '浙江大学',
    officialUrl: 'https://www.zju.edu.cn/english/',
    admissionsUrl: 'https://iczu.zju.edu.cn/admissionsen/',
    atlasHref: '/en/universities/zhejiang-university',
    referenceAgencyCode: '10335',
  },
  {
    slug: 'nanjing-university',
    name: 'Nanjing University',
    zhName: '南京大学',
    officialUrl: 'https://www.nju.edu.cn/en/',
    admissionsUrl: 'https://hwxy.nju.edu.cn/English/',
    atlasHref: '/en/universities/nanjing-university',
    referenceAgencyCode: '10284',
  },
  {
    slug: 'wuhan-university',
    name: 'Wuhan University',
    zhName: '武汉大学',
    officialUrl: 'https://en.whu.edu.cn/',
    admissionsUrl: 'https://admission.whu.edu.cn/',
    atlasHref: '/en/universities/wuhan-university',
    referenceAgencyCode: '10486',
  },
  {
    slug: 'sun-yat-sen-university',
    name: 'Sun Yat-sen University',
    zhName: '中山大学',
    officialUrl: 'https://www.sysu.edu.cn/sysuen/',
    admissionsUrl: 'https://iso.sysu.edu.cn/',
    atlasHref: '/en/universities/sun-yat-sen-university',
    referenceAgencyCode: '10558',
  },
  {
    slug: 'xian-jiaotong-university',
    name: "Xi'an Jiaotong University",
    zhName: '西安交通大学',
    officialUrl: 'https://en.xjtu.edu.cn/',
    admissionsUrl: 'https://sie.xjtu.edu.cn/',
    atlasHref: '/en/universities/xian-jiaotong-university',
    referenceAgencyCode: '10698',
  },
  {
    slug: 'sichuan-university',
    name: 'Sichuan University',
    zhName: '四川大学',
    officialUrl: 'https://en.scu.edu.cn/',
    admissionsUrl: 'https://global.scu.edu.cn/',
    atlasHref: '/en/universities/sichuan-university',
    referenceAgencyCode: '10610',
  },
  {
    slug: 'tianjin-university',
    name: 'Tianjin University',
    zhName: '天津大学',
    officialUrl: 'https://en.tju.edu.cn/',
    admissionsUrl: 'https://sie.tju.edu.cn/',
    atlasHref: '/en/universities/tianjin-university',
    referenceAgencyCode: '10056',
  },
  {
    slug: 'harbin-institute-of-technology',
    name: 'Harbin Institute of Technology',
    zhName: '哈尔滨工业大学',
    officialUrl: 'https://en.hit.edu.cn/',
    admissionsUrl: 'https://studyathit.hit.edu.cn/',
    atlasHref: '/en/universities/harbin-institute-of-technology',
    referenceAgencyCode: '10213',
  },
  {
    slug: 'beihang-university',
    name: 'Beihang University',
    zhName: '北京航空航天大学',
    officialUrl: 'https://ev.buaa.edu.cn/',
    admissionsUrl: 'https://is.buaa.edu.cn/',
    atlasHref: '/en/universities/beihang-university',
    referenceAgencyCode: '10006',
  },
  {
    slug: 'beijing-language-and-culture-university',
    name: 'Beijing Language and Culture University',
    zhName: '北京语言大学',
    officialUrl: 'https://www.blcu.edu.cn/',
    admissionsUrl: 'https://admission.blcu.edu.cn/',
    atlasHref: '/en/universities/beijing-language-and-culture-university',
    referenceAgencyCode: '10032',
  },
  {
    slug: 'chongqing-university',
    name: 'Chongqing University',
    zhName: '重庆大学',
    officialUrl: 'https://english.cqu.edu.cn/',
    admissionsUrl: 'https://study.cqu.edu.cn/',
    atlasHref: '/en/universities/chongqing-university',
    referenceAgencyCode: '10611',
  },
  {
    slug: 'northwestern-polytechnical-university',
    name: 'Northwestern Polytechnical University',
    zhName: '西北工业大学',
    officialUrl: 'https://en.nwpu.edu.cn/',
    admissionsUrl: 'https://studyat.nwpu.edu.cn/',
    atlasHref: '/en/universities/northwestern-polytechnical-university',
    referenceAgencyCode: '10699',
  },
]

export interface AgencyHelperInput {
  trackChoice: AgencyTrackChoice
  degreeLevel: AgencyDegreeLevel
  countryOrRegion: AgencyCountryOrRegion
  universityQuery: string
}

export interface AgencyHelperResult {
  recommendedTrack: 'type_a' | 'type_b' | 'parallel_warning'
  applicationCapRule: string
  agencyNumberSource: string
  countryDispatchHintKey: string
  verificationCaveat: string
  matchedUniversities: UniversityAgencyIndexItem[]
}

export function evaluateAgencyTypeHelper(
  input: AgencyHelperInput,
  catalogUniversities: readonly UniversityAgencyIndexItem[] = CURATED_DEFAULT_UNIVERSITIES,
): AgencyHelperResult {
  let recommendedTrack: AgencyHelperResult['recommendedTrack']
  if (input.trackChoice === 'type_a') {
    recommendedTrack = 'type_a'
  } else if (input.trackChoice === 'type_b') {
    recommendedTrack = input.degreeLevel === 'bachelor' ? 'parallel_warning' : 'type_b'
  } else {
    recommendedTrack = input.degreeLevel === 'bachelor' ? 'type_a' : 'type_b'
  }

  const isTypeA = recommendedTrack === 'type_a'
  const applicationCapRule = isTypeA
    ? '2–3 school preferences via embassy/dispatch authority'
    : 'Strictly 1 active university application in Type B'

  const agencyNumberSource = isTypeA
    ? 'Sending country embassy / dispatch portal (e.g. HEC Pakistan)'
    : 'Target university .edu.cn international admissions notice'

  const countryHintMap: Record<AgencyCountryOrRegion, string> = {
    pakistan: 'dispatch_hint_pakistan',
    thailand: 'dispatch_hint_thailand',
    vietnam: 'dispatch_hint_vietnam',
    indonesia: 'dispatch_hint_indonesia',
    bangladesh: 'dispatch_hint_bangladesh',
    africa_central_asia: 'dispatch_hint_africa_central_asia',
    other: 'dispatch_hint_general',
  }

  const normalizedQuery = input.universityQuery.trim().toLowerCase()
  const pool = catalogUniversities.length > 0 ? catalogUniversities : CURATED_DEFAULT_UNIVERSITIES

  const matchedUniversities = (normalizedQuery
    ? pool.filter((uni) => {
        const haystack = [uni.name, uni.zhName ?? '', uni.slug, uni.referenceAgencyCode ?? '']
          .join(' ')
          .toLowerCase()
        return haystack.includes(normalizedQuery)
      })
    : pool.filter((uni) => uni.referenceAgencyCode !== null)
  ).slice(0, 8)

  return {
    recommendedTrack,
    applicationCapRule,
    agencyNumberSource,
    countryDispatchHintKey: countryHintMap[input.countryOrRegion],
    verificationCaveat:
      "Reference code — confirm exact 2027 CSC Type B Agency Number in the university's .edu.cn notice before submitting your sole Type B slot",
    matchedUniversities,
  }
}

export type CscaMajorCluster =
  | 'stem_engineering_cs'
  | 'medicine_life_sciences'
  | 'economics_business'
  | 'humanities_arts_law'

export interface CscaMappingInput {
  majorCluster: CscaMajorCluster
  teachingLanguage: 'English' | 'Chinese'
  fundingTrack: 'csc_undergrad' | 'self_funded_undergrad'
}

export interface CscaMappingResult {
  cscaRequired: boolean | 'check_university'
  mandatorySubjects: string[]
  electiveOrTrackSubjects: string[]
  examLanguageRule: string
  verificationReminder: string
}

export function getCscaSubjectMapping(input: CscaMappingInput): CscaMappingResult {
  const cscaRequired: boolean | 'check_university' =
    input.fundingTrack === 'csc_undergrad' ? true : 'check_university'

  const mandatorySubjects: string[] = ['Mathematics']
  if (input.teachingLanguage === 'Chinese') {
    if (input.majorCluster === 'humanities_arts_law') {
      mandatorySubjects.unshift('Professional Chinese (Arts & Humanities)')
    } else {
      mandatorySubjects.unshift('Professional Chinese (Science & Engineering)')
    }
  }

  const electiveMap: Record<CscaMajorCluster, string[]> = {
    stem_engineering_cs: [
      'Physics',
      'Chemistry (required for Materials, Chemical & Energy tracks)',
    ],
    medicine_life_sciences: [
      'Chemistry',
      'Physics or Biology (confirm target MBBS / Life Sciences syllabus)',
    ],
    economics_business: [
      'Mathematics-only core at most universities (verify quantitative economics rules)',
    ],
    humanities_arts_law:
      input.teachingLanguage === 'Chinese'
        ? ['Chinese Reading & Writing (Arts/Humanities CSCA paper)']
        : ['No Physics or Chemistry; check university interview or portfolio rules'],
  }

  const examLanguageRule =
    input.teachingLanguage === 'English'
      ? 'English-taught programs require Mathematics/subjects tested in English; Chinese-taught programs require Chinese-language papers'
      : 'Chinese-taught programs require Chinese-language papers alongside Professional Chinese (Science or Arts paper)'

  const verificationReminder =
    input.fundingTrack === 'csc_undergrad'
      ? 'Per 2026/27 official notices (e.g. BUAA, SJTU, GDUFS), valid CSCA scores are mandatory before formal admission for CSC undergraduate applicants. Verify exact subject codes on the admitting university .edu.cn notice.'
      : 'Self-funded undergraduate applicants at top C9/985/211 universities (e.g. SJTU, Beihang) may also be required to submit CSCA scores by June 2027. Check the target .edu.cn admissions brochure before registering.'

  return {
    cscaRequired,
    mandatorySubjects,
    electiveOrTrackSubjects: electiveMap[input.majorCluster],
    examLanguageRule,
    verificationReminder,
  }
}

export type HskDegreeLevel = 'bachelor' | 'master' | 'doctorate'
export type HskTeachingLanguage = 'Chinese' | 'English' | 'Bilingual'
export type HskMajorCluster =
  | 'stem_engineering_cs'
  | 'medicine_mbbs'
  | 'humanities_arts_law_business'
  | 'chinese_language_tcsol'

export interface HskLookupInput {
  degreeLevel: HskDegreeLevel
  teachingLanguage: HskTeachingLanguage
  majorCluster: HskMajorCluster
}

export interface HskLookupResult {
  admissionThreshold: {
    level: number
    minScore: number | null
    noteKey: string
  }
  graduationThreshold: {
    level: number
    noteKey: string
  }
  warningKey: string
}

export function getHskDualThreshold(input: HskLookupInput): HskLookupResult {
  if (input.teachingLanguage === 'English') {
    if (input.degreeLevel === 'bachelor') {
      return {
        admissionThreshold: {
          level: 0,
          minScore: null,
          noteKey: 'english_admission_hsk_exempt',
        },
        graduationThreshold: {
          level: 4,
          noteKey:
            input.majorCluster === 'medicine_mbbs'
              ? 'english_mbbs_graduation_hsk4'
              : 'english_bachelor_graduation_hsk4',
        },
        warningKey: 'warning_english_bachelor_hsk4_graduation_surprise',
      }
    }

    return {
      admissionThreshold: {
        level: 0,
        minScore: null,
        noteKey: 'english_admission_hsk_exempt',
      },
      graduationThreshold: {
        level: 3,
        noteKey: 'english_postgrad_graduation_hsk3',
      },
      warningKey: 'warning_english_postgrad_hsk3_graduation_mandate',
    }
  }

  if (input.teachingLanguage === 'Bilingual') {
    return {
      admissionThreshold: {
        level: 4,
        minScore: 180,
        noteKey: 'bilingual_admission_hsk4_plus_english',
      },
      graduationThreshold: {
        level: input.degreeLevel === 'bachelor' ? 4 : 5,
        noteKey: 'bilingual_graduation_hsk',
      },
      warningKey: 'warning_bilingual_dual_language_proof',
    }
  }

  // Chinese-taught pathways
  const isHumanitiesOrTcsol =
    input.majorCluster === 'humanities_arts_law_business'
    || input.majorCluster === 'chinese_language_tcsol'

  if (isHumanitiesOrTcsol) {
    return {
      admissionThreshold: {
        level: 5,
        minScore: input.degreeLevel === 'bachelor' ? 180 : 210,
        noteKey:
          input.degreeLevel === 'bachelor'
            ? 'chinese_humanities_bachelor_hsk5_180'
            : 'chinese_humanities_postgrad_hsk5_210',
      },
      graduationThreshold: {
        level: 6,
        noteKey: 'chinese_advanced_graduation_hsk6',
      },
      warningKey: 'warning_chinese_top_uni_higher_hsk',
    }
  }

  if (input.degreeLevel === 'bachelor') {
    return {
      admissionThreshold: {
        level: 4,
        minScore: 180,
        noteKey: 'chinese_stem_bachelor_hsk4_180',
      },
      graduationThreshold: {
        level: 5,
        noteKey: 'chinese_degree_graduation_hsk5',
      },
      warningKey: 'warning_chinese_top_uni_higher_hsk',
    }
  }

  return {
    admissionThreshold: {
      level: 5,
      minScore: 180,
      noteKey: 'chinese_stem_postgrad_hsk5_180',
    },
    graduationThreshold: {
      level: 6,
      noteKey: 'chinese_advanced_graduation_hsk6',
    },
    warningKey: 'warning_chinese_top_uni_higher_hsk',
  }
}
