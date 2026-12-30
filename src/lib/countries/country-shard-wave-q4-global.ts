/**
 * Country-track shard: Wave Q4 Global Expansion (15 source countries crossing
 * 100+ total guides: Slovakia, Croatia, Bulgaria, Slovenia, Lithuania, Latvia,
 * Estonia, Costa Rica, Panama, Bolivia, Jamaica, Namibia, Botswana, Lebanon,
 * Fiji).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts and
 * WaveQ3GlobalCountryProfile in ./country-shard-wave-q3-global.ts.
 * Kept completely dependency-free (no server-only import).
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Every verifiedProgram reference matches a real slug in
 * content/data/programs.json and content/data/universities.json, with tuition
 * notes drawn strictly from confirmed catalog admission-cycles.
 */

export const WAVE_Q4_GLOBAL_COUNTRY_SLUGS = [
  'slovakia',
  'croatia',
  'bulgaria',
  'slovenia',
  'lithuania',
  'latvia',
  'estonia',
  'costa-rica',
  'panama',
  'bolivia',
  'jamaica',
  'namibia',
  'botswana',
  'lebanon',
  'fiji',
] as const

export type WaveQ4GlobalCountrySlug =
  (typeof WAVE_Q4_GLOBAL_COUNTRY_SLUGS)[number]

export interface WaveQ4GlobalCountryFaq {
  question: string
  answer: string
}

export interface WaveQ4GlobalCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface WaveQ4GlobalVerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel:
    | 'bachelor'
    | 'master'
    | 'doctorate'
    | 'foundation'
    | 'language'
    | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface WaveQ4GlobalCountryProfile {
  slug: WaveQ4GlobalCountrySlug
  countryName: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  title: string
  description: string
  quickAnswer: string
  stats: [string, string, string, string]
  statLabels: [string, string, string, string]
  trackComparisonRows: Array<[string, string, string, string]>
  antiScamChecklist: string[]
  officialSources: WaveQ4GlobalCountryOfficialSource[]
  faqs: WaveQ4GlobalCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly WaveQ4GlobalVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: WaveQ4GlobalCountryOfficialSource[] = [
  {
    title: 'China Scholarship Council Official Portal (CSC)',
    publisher: 'China Scholarship Council',
    url: 'https://www.campuschina.org/',
  },
  {
    title: 'National Immigration Administration — X1/X2 Visa & Residence Rules',
    publisher: 'National Immigration Administration of China',
    url: 'https://en.nia.gov.cn/',
  },
  {
    title: 'CHSI — China Higher Education Student Information & Credential Verification',
    publisher: 'Ministry of Education of China',
    url: 'https://www.chsi.com.cn/en/',
  },
  {
    title: 'China Online Visa Processing System (COVA)',
    publisher: 'Ministry of Foreign Affairs of China',
    url: 'https://consular.mfa.gov.cn/VISA/',
  },
]

const WDOMS_SOURCE: WaveQ4GlobalCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: WaveQ4GlobalCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const VERIFIED_CORE_PROGRAMS: readonly WaveQ4GlobalVerifiedProgramRef[] = [
  {
    programSlug: 'bupt-computer-science-and-technology-bachelor-english',
    universitySlug: 'beijing-university-of-posts-and-telecommunications',
    programName: 'Computer Science and Technology',
    universityName: 'Beijing University of Posts and Telecommunications',
    degreeLevel: 'bachelor',
    teachingLanguage: 'English',
    tuitionNote: '¥24,600/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'chongqing-university-civil-engineering-bachelor',
    universitySlug: 'chongqing-university',
    programName: 'Civil Engineering',
    universityName: 'Chongqing University',
    degreeLevel: 'bachelor',
    teachingLanguage: 'English',
    tuitionNote: '¥25,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'northwestern-polytechnical-university-computer-science-and-technology-ba',
    universitySlug: 'northwestern-polytechnical-university',
    programName: 'Computer Science and Technology',
    universityName: 'Northwestern Polytechnical University',
    degreeLevel: 'bachelor',
    teachingLanguage: 'English',
    tuitionNote: '¥25,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'bupt-computer-technology-master-english',
    universitySlug: 'beijing-university-of-posts-and-telecommunications',
    programName: 'Computer Technology',
    universityName: 'Beijing University of Posts and Telecommunications',
    degreeLevel: 'master',
    teachingLanguage: 'English',
    tuitionNote: '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'harbin-institute-of-technology-civil-engineering-master',
    universitySlug: 'harbin-institute-of-technology',
    programName: 'Civil Engineering',
    universityName: 'Harbin Institute of Technology',
    degreeLevel: 'master',
    teachingLanguage: 'English',
    tuitionNote: '¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'nanjing-medical-university-clinical-medicine-mbbs-bachelor',
    universitySlug: 'nanjing-medical-university',
    programName: 'Clinical Medicine (MBBS)',
    universityName: 'Nanjing Medical University',
    degreeLevel: 'bachelor',
    teachingLanguage: 'English',
    tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
]

const VERIFIED_BUSINESS_PROGRAMS: readonly WaveQ4GlobalVerifiedProgramRef[] = [
  {
    programSlug: 'shanghai-international-studies-university-international-relations-master',
    universitySlug: 'shanghai-international-studies-university',
    programName: 'International Relations',
    universityName: 'Shanghai International Studies University',
    degreeLevel: 'master',
    teachingLanguage: 'English',
    tuitionNote: '¥26,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'shanghai-university-of-finance-and-economics-international-economics-and',
    universitySlug: 'shanghai-university-of-finance-and-economics',
    programName: 'International Economics and Trade',
    universityName: 'Shanghai University of Finance and Economics',
    degreeLevel: 'bachelor',
    teachingLanguage: 'English',
    tuitionNote: '¥15,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'beijing-university-of-technology-international-economics-and-trade-bache',
    universitySlug: 'beijing-university-of-technology',
    programName: 'International Economics and Trade',
    universityName: 'Beijing University of Technology',
    degreeLevel: 'bachelor',
    teachingLanguage: 'English',
    tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'tsinghua-university-chinese-language-program-language',
    universitySlug: 'tsinghua-university',
    programName: 'Chinese Language Program',
    universityName: 'Tsinghua University',
    degreeLevel: 'language',
    teachingLanguage: 'English',
    tuitionNote: '¥12,600/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'bupt-information-and-communication-engineering-doctorate-english',
    universitySlug: 'beijing-university-of-posts-and-telecommunications',
    programName: 'Information and Communication Engineering',
    universityName: 'Beijing University of Posts and Telecommunications',
    degreeLevel: 'doctorate',
    teachingLanguage: 'English',
    tuitionNote: '¥41,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'nanjing-medical-university-public-health-and-preventive-medicine-master',
    universitySlug: 'nanjing-medical-university',
    programName: 'Public Health and Preventive Medicine',
    universityName: 'Nanjing Medical University',
    degreeLevel: 'master',
    teachingLanguage: 'English',
    tuitionNote: '¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
]

const VERIFIED_TECH_HEALTH_PROGRAMS: readonly WaveQ4GlobalVerifiedProgramRef[] = [
  {
    programSlug: 'southeast-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-b',
    universitySlug: 'southeast-university',
    programName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
    universityName: 'Southeast University',
    degreeLevel: 'bachelor',
    teachingLanguage: 'English',
    tuitionNote: '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'guangzhou-medical-university-clinical-medicine-mbbs-bachelor',
    universitySlug: 'guangzhou-medical-university',
    programName: 'Clinical Medicine (MBBS)',
    universityName: 'Guangzhou Medical University',
    degreeLevel: 'bachelor',
    teachingLanguage: 'English',
    tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'guangdong-university-of-foreign-studies-international-business-bachelor',
    universitySlug: 'guangdong-university-of-foreign-studies',
    programName: 'International Business',
    universityName: 'Guangdong University of Foreign Studies',
    degreeLevel: 'bachelor',
    teachingLanguage: 'English',
    tuitionNote: '¥33,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'wenzhou-kean-university-finance-bs',
    universitySlug: 'wenzhou-kean-university',
    programName: 'Bachelor of Science in Finance',
    universityName: 'Wenzhou-Kean University',
    degreeLevel: 'bachelor',
    teachingLanguage: 'English',
    tuitionNote: '¥68,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'tsinghua-university-doctoral-program-in-environmental-science-and-new-energy-technology-doctorate',
    universitySlug: 'tsinghua-university',
    programName: 'Doctoral Program in Environmental Science and New Energy Technology',
    universityName: 'Tsinghua University',
    degreeLevel: 'doctorate',
    teachingLanguage: 'English',
    tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
  },
  {
    programSlug: 'shanghai-university-of-traditional-chinese-medicine-traditional-chinese-',
    universitySlug: 'shanghai-university-of-traditional-chinese-medicine',
    programName: 'Traditional Chinese Medicine (Acupuncture)',
    universityName: 'Shanghai University of Traditional Chinese Medicine',
    degreeLevel: 'bachelor',
    teachingLanguage: 'English',
    tuitionNote: '¥42,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
  },
]

type CountrySpec = {
  slug: WaveQ4GlobalCountrySlug
  countryName: string
  regionLabel: string
  visaStat: string
  visaSub: string
  visaRule: string
  authStat: string
  authSub: string
  authRule: string
  recogStat: string
  recogSub: string
  recogName: string
  recogUrl: string
  embassyUrl: string
  embassyCity: string
  medicalNote: string
  focusTracks: string
  preferredUniversities: readonly string[]
  programs: readonly WaveQ4GlobalVerifiedProgramRef[]
}

function buildWaveQ4Profile(spec: CountrySpec): WaveQ4GlobalCountryProfile {
  return {
    slug: spec.slug,
    countryName: spec.countryName,
    metaTitle: `Study in China from ${spec.countryName} (2027): ${spec.visaStat}, ${spec.authStat} & ${spec.recogStat}`,
    metaDescription: `English-language 2027 guide for ${spec.countryName} applicants: ${spec.visaRule} Document authentication via ${spec.authStat}, degree recognition through ${spec.recogStat}, CSC Type A/B, and verified catalog tuition.`,
    eyebrow: `${spec.regionLabel} Country Track · English Only`,
    title: `${spec.countryName} to China: 2027 X1 Visa, ${spec.authStat}, CSC & ${spec.recogStat} Guide`,
    description: `Plan a direct, $0-markup application from ${spec.countryName} to Chinese universities. Check X1/X2 student visa rules, ${spec.authStat} document authentication, ${spec.recogStat} credential recognition, and confirmed English-taught programs.`,
    quickAnswer: `${spec.countryName} students apply directly to Chinese universities via CSC Type A (${spec.embassyCity} embassy), CSC Type B (campuschina.org), university/provincial awards, or self-funded English-taught degrees in ${spec.focusTracks}. Key rules: (1) Visa — ${spec.visaRule} Degree study over 180 days always requires an X1 visa via COVA with JW201/JW202. (2) Documents — ${spec.authRule} (3) Recognition — ${spec.recogName} evaluates foreign degrees (${spec.recogUrl.replace(/^https?:\/\//, '')}). Catalog-verified tuition benchmarks start at ¥12,600/sem (Tsinghua Chinese), ¥24,600–¥25,000/yr (CS/Civil BS), ¥30,000/yr (MBBS), and ¥32,800–¥34,000/yr (STEM MS).`,
    stats: [spec.visaStat, spec.authStat, spec.recogStat, '$0 Portal Fee'],
    statLabels: [spec.visaSub, spec.authSub, spec.recogSub, 'Direct .edu.cn / CSC markup'],
    trackComparisonRows: [
      [
        `1. CSC Type A (${spec.countryName} Bilateral Track)`,
        `${spec.countryName} Bachelor, Master’s, PhD, and visiting scholars under annual embassy calls`,
        'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (verify current call)',
        `Check notices at ${spec.embassyUrl.replace(/^https?:\/\//, '')}, submit on campuschina.org, and review CSCA rules on csca.cn`,
      ],
      [
        '2. CSC Type B (Direct University Track)',
        `Graduates from ${spec.countryName} targeting ${spec.focusTracks}`,
        'Same CSC scholarship package when nominated; $0 campuschina.org submission fee',
        'Verify each university’s 5-digit Agency Number directly on .edu.cn and respect pre-admission deadlines',
      ],
      [
        '3. Self-Funded Direct .edu.cn Applications',
        'Applicants funding tuition directly across verified English-medium programs',
        'Confirmed catalog snapshots: ¥12,600/sem (Tsinghua Chinese), ¥24,600–¥25,000/yr (CS/Civil BS), ¥30,000–¥40,000/yr (MBBS), ¥32,800–¥34,000/yr (STEM MS)',
        `Complete ${spec.authStat} authentication before shipping or presenting notarized academic transcripts`,
      ],
      [
        `4. ${spec.recogStat} Recognition & Medical Licensing`,
        `Graduates returning to ${spec.countryName} for employment, further study, or clinical practice`,
        `Procedural rules and fees are published solely by ${spec.recogStat} and national health regulators`,
        spec.medicalNote,
      ],
    ],
    antiScamChecklist: [
      'Apply strictly through campuschina.org and official .edu.cn portals; pay zero markup to agencies claiming guaranteed CSC quotas.',
      `Never enter China on a short-term tourist, transit, or visa-free stamp for degree study — ${spec.visaStat} applies to programs over 180 days.`,
      `Complete ${spec.authStat} authentication only through official government authorities before submitting legalised records.`,
      spec.medicalNote,
      'Always verify tuition, dorm, and application fees directly on the university’s official invoice and .edu.cn admissions brochure.',
    ],
    officialSources: [
      ...SHARED_OFFICIAL_SOURCES,
      {
        title: `${spec.recogName} — Official Credential Recognition Portal`,
        publisher: spec.recogStat,
        url: spec.recogUrl,
      },
      WDOMS_SOURCE,
      CSCA_SOURCE,
    ],
    faqs: [
      {
        question: `Can ${spec.countryName} citizens study a degree in China without an X1 visa?`,
        answer: `No. ${spec.visaRule} Any formal degree program longer than 180 days strictly requires an X1 student visa obtained before travel via COVA (consular.mfa.gov.cn/VISA/) with an Admission Notice and Form JW201/JW202, followed by a residence permit within 30 days of arrival.`,
      },
      {
        question: `How do ${spec.countryName} applicants authenticate diplomas for Chinese universities?`,
        answer: spec.authRule,
      },
      {
        question: `Which authority in ${spec.countryName} handles recognition of Chinese university degrees?`,
        answer: `${spec.recogName} (${spec.recogUrl}) is the official national recognition/equivalence contact point. Always confirm regulated-profession and clinical-licensing rules before enrolling.`,
      },
      {
        question: `Are MBBS and clinical medicine degrees in China automatically licensed in ${spec.countryName}?`,
        answer: `No. ${spec.medicalNote}`,
      },
      {
        question: `Do ${spec.countryName} applicants need an agency to apply for CSC scholarships?`,
        answer: 'No. Both campuschina.org and official .edu.cn portals charge $0 agency markup and accept direct submissions. Undergraduate CSC applicants should also check current CSCA testing guidance on csca.cn.',
      },
    ],
    alertTargetLabel: `2027 CSC & direct .edu.cn deadlines for ${spec.countryName} applicants`,
    visaAndJw202Steps: [
      `Accept your official university offer on the .edu.cn portal and download the Admission Notice plus Form JW201 (CSC) or JW202 (self-funded / institutional award).`,
      `Complete ${spec.authStat} authentication of final diplomas, transcripts, and non-criminal records where requested by the university.`,
      `Complete the Foreigner Physical Examination Form before your visa appointment (keep the original stamped booklet for entry registration).`,
      `Submit the COVA visa form (consular.mfa.gov.cn/VISA/) selecting X1 (>180 days) or X2 (<=180 days) and attend the appointment in ${spec.embassyCity} (${spec.embassyUrl.replace(/^https?:\/\//, '')}).`,
      'After arriving in China, register local accommodation within 24 hours and convert your X1 visa into a student residence permit within 30 days.',
    ],
    verifiedPrograms: spec.programs,
    preferredUniversitySlugs: spec.preferredUniversities,
  }
}

const COUNTRY_SPECS: readonly CountrySpec[] = [
  {
    slug: 'slovakia',
    countryName: 'Slovakia',
    regionLabel: 'Central Europe',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'Slovakia is on China’s unilateral 30-day visa-free list for short visits only; degree study requires an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Slovakia and mainland China are Hague Apostille Convention parties; obtain an Apostille in Slovakia instead of consular legalization.',
    recogStat: 'MINEDU CRD',
    recogSub: 'minedu.sk / ENIC-NARIC',
    recogName: 'Centre for Recognition of Diplomas (Ministry of Education, Slovakia)',
    recogUrl: 'https://www.minedu.sk/',
    embassyUrl: 'https://sk.china-embassy.gov.cn/',
    embassyCity: 'Bratislava',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Slovak Ministry of Education / health-regulator requirements before enrolling in MBBS.',
    focusTracks: 'Computer Science, Civil Engineering, International Business, and Mandarin',
    preferredUniversities: [
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'northwestern-polytechnical-university',
      'harbin-institute-of-technology',
      'shanghai-international-studies-university',
      'tsinghua-university',
      'wenzhou-kean-university',
      'southeast-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'croatia',
    countryName: 'Croatia',
    regionLabel: 'Southeast Europe',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'Croatia is on China’s unilateral 30-day visa-free list for short visits only; degree study requires an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Croatia and mainland China are Hague Apostille Convention parties; obtain a Croatian Apostille instead of embassy legalization.',
    recogStat: 'AZVO ENIC/NARIC',
    recogSub: 'azvo.hr recognition office',
    recogName: 'National ENIC/NARIC Office — Agency for Science and Higher Education (AZVO)',
    recogUrl: 'https://www.azvo.hr/',
    embassyUrl: 'https://hr.china-embassy.gov.cn/',
    embassyCity: 'Zagreb',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Croatian medical-licensing requirements before enrolling in clinical medicine.',
    focusTracks: 'Engineering, Computer Science, Maritime Trade, Economics, and Mandarin',
    preferredUniversities: [
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'harbin-institute-of-technology',
      'shanghai-university-of-finance-and-economics',
      'shanghai-international-studies-university',
      'tsinghua-university',
      'nanjing-medical-university',
      'wenzhou-kean-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'bulgaria',
    countryName: 'Bulgaria',
    regionLabel: 'Southeast Europe',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'Bulgaria is on China’s unilateral 30-day visa-free list for short visits only; degree study requires an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Bulgaria and mainland China are Hague Apostille Convention parties; obtain a Bulgarian Apostille rather than embassy legalization.',
    recogStat: 'NACID',
    recogSub: 'nacid.bg ENIC-NARIC',
    recogName: 'National Center for Information and Documentation (NACID)',
    recogUrl: 'https://nacid.bg/',
    embassyUrl: 'https://bg.china-embassy.gov.cn/',
    embassyCity: 'Sofia',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and NACID / Ministry of Health recognition rules before enrolling in MBBS.',
    focusTracks: 'Computer Science, International Trade, Civil Engineering, and Medicine',
    preferredUniversities: [
      'beijing-university-of-posts-and-telecommunications',
      'northwestern-polytechnical-university',
      'chongqing-university',
      'harbin-institute-of-technology',
      'nanjing-medical-university',
      'shanghai-international-studies-university',
      'tsinghua-university',
      'beijing-university-of-technology',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'slovenia',
    countryName: 'Slovenia',
    regionLabel: 'Central Europe',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'Slovenia is on China’s unilateral 30-day visa-free list for short visits only; degree study requires an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Slovenia and mainland China are Hague Apostille Convention parties; obtain a Slovenian Apostille rather than consular legalization.',
    recogStat: 'ENIC-NARIC SI',
    recogSub: 'gov.si higher ed office',
    recogName: 'ENIC-NARIC Centre Slovenia (Ministry of Higher Education, Science and Innovation)',
    recogUrl: 'https://www.gov.si/',
    embassyUrl: 'https://si.china-embassy.gov.cn/',
    embassyCity: 'Ljubljana',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Slovenian healthcare-licensing rules before enrolling in clinical medicine.',
    focusTracks: 'Clean Energy, Engineering, Computer Science, International Relations, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'beijing-university-of-posts-and-telecommunications',
      'harbin-institute-of-technology',
      'chongqing-university',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'southeast-university',
      'wenzhou-kean-university',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'lithuania',
    countryName: 'Lithuania',
    regionLabel: 'Baltic Europe',
    visaStat: 'X1 / X2 Required',
    visaSub: 'No 30d unilateral; 240h transit',
    visaRule: 'Lithuania is NOT on China’s 30-day unilateral visa-free list (240-hour transit applies only to third-country onward trips); study requires X1/X2.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Lithuania and mainland China are Hague Apostille Convention parties; obtain a Lithuanian Apostille instead of legacy consular legalization.',
    recogStat: 'SKVC',
    recogSub: 'skvc.lt ENIC-NARIC',
    recogName: 'Centre for Quality Assessment in Higher Education (SKVC)',
    recogUrl: 'https://www.skvc.lt/',
    embassyUrl: 'https://consular.mfa.gov.cn/VISA/',
    embassyCity: 'the designated Chinese diplomatic mission serving Lithuania',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Lithuanian medical-licensing rules before enrolling in MBBS.',
    focusTracks: 'Computer Science, Engineering, Finance, International Relations, and Mandarin',
    preferredUniversities: [
      'beijing-university-of-posts-and-telecommunications',
      'northwestern-polytechnical-university',
      'harbin-institute-of-technology',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'tsinghua-university',
      'wenzhou-kean-university',
      'chongqing-university',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'latvia',
    countryName: 'Latvia',
    regionLabel: 'Baltic Europe',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'Latvia is on China’s unilateral 30-day visa-free list for short visits only; degree study requires an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Latvia and mainland China are Hague Apostille Convention parties; obtain a Latvian Apostille instead of consular legalization.',
    recogStat: 'AIC ENIC/NARIC',
    recogSub: 'aic.lv recognition centre',
    recogName: 'Academic Information Centre (AIC Latvia)',
    recogUrl: 'https://www.aic.lv/',
    embassyUrl: 'https://lv.china-embassy.gov.cn/',
    embassyCity: 'Riga',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Latvian healthcare-regulator rules before enrolling in clinical medicine.',
    focusTracks: 'Computer Science, Transport & Engineering, International Economics, and Mandarin',
    preferredUniversities: [
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'harbin-institute-of-technology',
      'shanghai-university-of-finance-and-economics',
      'shanghai-international-studies-university',
      'tsinghua-university',
      'nanjing-medical-university',
      'beijing-university-of-technology',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'estonia',
    countryName: 'Estonia',
    regionLabel: 'Baltic Europe',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'Estonia is on China’s unilateral 30-day visa-free list for short visits only; degree study requires an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Estonia and mainland China are Hague Apostille Convention parties; obtain an Estonian Apostille instead of consular legalization.',
    recogStat: 'Harno ENIC/NARIC',
    recogSub: 'harno.ee recognition centre',
    recogName: 'Estonian ENIC/NARIC Centre (Education and Youth Board — Harno)',
    recogUrl: 'https://harno.ee/',
    embassyUrl: 'https://ee.china-embassy.gov.cn/',
    embassyCity: 'Tallinn',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Estonian medical-licensing rules before enrolling in MBBS.',
    focusTracks: 'Computer Science, Telecommunications, Environmental Energy, Business, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'beijing-university-of-posts-and-telecommunications',
      'northwestern-polytechnical-university',
      'harbin-institute-of-technology',
      'shanghai-university-of-finance-and-economics',
      'shanghai-international-studies-university',
      'wenzhou-kean-university',
      'guangdong-university-of-foreign-studies',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'costa-rica',
    countryName: 'Costa Rica',
    regionLabel: 'Central America',
    visaStat: 'X1 / X2 Required',
    visaSub: 'Pre-travel visa mandatory',
    visaRule: 'Costa Rican ordinary passport holders need a visa before entering mainland China; degree study requires an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Costa Rica and mainland China are Hague Apostille Convention parties; obtain a Costa Rican Apostille instead of embassy legalization.',
    recogStat: 'CONARE / CONESUP',
    recogSub: 'conare.ac.cr recognition',
    recogName: 'CONARE (public universities) & CONESUP / MEP (private sector)',
    recogUrl: 'https://www.conare.ac.cr/',
    embassyUrl: 'https://cr.china-embassy.gov.cn/',
    embassyCity: 'San José',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Costa Rican medical-college requirements before enrolling in MBBS.',
    focusTracks: 'Clean Energy, Engineering, Computer Science, International Trade, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'harbin-institute-of-technology',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'wenzhou-kean-university',
      'guangdong-university-of-foreign-studies',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'panama',
    countryName: 'Panama',
    regionLabel: 'Central America',
    visaStat: 'X1 / X2 Required',
    visaSub: 'Pre-travel visa mandatory',
    visaRule: 'Panamanian ordinary passport holders need a visa before entering mainland China; degree study requires an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Panama and mainland China are Hague Apostille Convention parties; obtain a Panamanian Apostille instead of consular legalization.',
    recogStat: 'UP / UTP',
    recogSub: 'up.ac.pa degree reválida',
    recogName: 'Universidad de Panamá / UTP (degree reválida & homologación)',
    recogUrl: 'https://www.up.ac.pa/',
    embassyUrl: 'https://pa.china-embassy.gov.cn/',
    embassyCity: 'Panama City',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Panamanian health-licensing requirements before enrolling in MBBS.',
    focusTracks: 'Maritime & Civil Engineering, Logistics, Finance, Computer Science, and Mandarin',
    preferredUniversities: [
      'chongqing-university',
      'beijing-university-of-posts-and-telecommunications',
      'harbin-institute-of-technology',
      'shanghai-university-of-finance-and-economics',
      'shanghai-international-studies-university',
      'tsinghua-university',
      'wenzhou-kean-university',
      'guangdong-university-of-foreign-studies',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'bolivia',
    countryName: 'Bolivia',
    regionLabel: 'South America',
    visaStat: 'X1 / X2 Required',
    visaSub: 'Hainan only ≠ mainland',
    visaRule: 'Bolivian passports need a visa for mainland China (Hainan 30-day tourism excludes degree study); X1 is mandatory.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Bolivia and mainland China are Hague Apostille Convention parties; obtain a Bolivian Apostille instead of consular legalization.',
    recogStat: 'MINEDU / CEUB',
    recogSub: 'minedu.gob.bo recognition',
    recogName: 'Ministry of Education (Vice-Ministry of Higher Education) & CEUB',
    recogUrl: 'https://www.minedu.gob.bo/',
    embassyUrl: 'https://bo.china-embassy.gov.cn/',
    embassyCity: 'La Paz',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Bolivian Ministry of Education / CEUB revalidation rules before enrolling in MBBS.',
    focusTracks: 'Civil Engineering, Computer Science, Medicine, Public Health, and Mandarin',
    preferredUniversities: [
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'northwestern-polytechnical-university',
      'nanjing-medical-university',
      'southeast-university',
      'harbin-institute-of-technology',
      'tsinghua-university',
      'guangzhou-medical-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'jamaica',
    countryName: 'Jamaica',
    regionLabel: 'Caribbean',
    visaStat: 'X1 / X2 Required',
    visaSub: 'Hainan only ≠ mainland',
    visaRule: 'Jamaican passports need a visa for mainland China (Hainan 30-day tourism excludes degree study); X1 is mandatory.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Jamaica and mainland China are Hague Apostille Convention parties; obtain a Jamaican Apostille instead of embassy legalization.',
    recogStat: 'UCJ',
    recogSub: 'ucj.org.jm accreditation',
    recogName: 'University Council of Jamaica (UCJ)',
    recogUrl: 'https://www.ucj.org.jm/',
    embassyUrl: 'https://jm.china-embassy.gov.cn/',
    embassyCity: 'Kingston',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Medical Council of Jamaica / UCJ standards before enrolling in MBBS.',
    focusTracks: 'Clinical Medicine (MBBS), Public Health, Computer Science, Finance, and TCM',
    preferredUniversities: [
      'nanjing-medical-university',
      'southeast-university',
      'guangzhou-medical-university',
      'shanghai-university-of-traditional-chinese-medicine',
      'beijing-university-of-posts-and-telecommunications',
      'wenzhou-kean-university',
      'tsinghua-university',
      'guangdong-university-of-foreign-studies',
    ],
    programs: VERIFIED_TECH_HEALTH_PROGRAMS,
  },
  {
    slug: 'namibia',
    countryName: 'Namibia',
    regionLabel: 'Southern Africa',
    visaStat: 'X1 / X2 Required',
    visaSub: 'Pre-travel visa mandatory',
    visaRule: 'Namibian ordinary passport holders need a visa before entering mainland China; degree study requires an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Namibia and mainland China are Hague Apostille Convention parties; obtain a Namibian Apostille instead of embassy legalization.',
    recogStat: 'NQA',
    recogSub: 'namqa.org evaluation',
    recogName: 'Namibia Qualifications Authority (NQA)',
    recogUrl: 'https://www.namqa.org/',
    embassyUrl: 'https://na.china-embassy.gov.cn/',
    embassyCity: 'Windhoek',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Health Professions Councils of Namibia requirements before enrolling in MBBS.',
    focusTracks: 'Clinical Medicine (MBBS), Civil Engineering, Computer Science, Energy, and TCM',
    preferredUniversities: [
      'nanjing-medical-university',
      'southeast-university',
      'guangzhou-medical-university',
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'harbin-institute-of-technology',
      'tsinghua-university',
      'shanghai-university-of-traditional-chinese-medicine',
    ],
    programs: VERIFIED_TECH_HEALTH_PROGRAMS,
  },
  {
    slug: 'botswana',
    countryName: 'Botswana',
    regionLabel: 'Southern Africa',
    visaStat: 'X1 / X2 Required',
    visaSub: 'Pre-travel visa mandatory',
    visaRule: 'Botswana ordinary passport holders need a visa before entering mainland China; degree study requires an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Botswana and mainland China are Hague Apostille Convention parties; obtain a Botswana Apostille instead of embassy legalization.',
    recogStat: 'BQA',
    recogSub: 'bqa.org.bw qualification body',
    recogName: 'Botswana Qualifications Authority (BQA)',
    recogUrl: 'https://www.bqa.org.bw/',
    embassyUrl: 'https://bw.china-embassy.gov.cn/',
    embassyCity: 'Gaborone',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Botswana Health Professions Council rules before enrolling in MBBS.',
    focusTracks: 'Clinical Medicine (MBBS), Engineering, Computer Science, Finance, and Public Health',
    preferredUniversities: [
      'nanjing-medical-university',
      'southeast-university',
      'guangzhou-medical-university',
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'wenzhou-kean-university',
      'tsinghua-university',
      'guangdong-university-of-foreign-studies',
    ],
    programs: VERIFIED_TECH_HEALTH_PROGRAMS,
  },
  {
    slug: 'lebanon',
    countryName: 'Lebanon',
    regionLabel: 'Middle East',
    visaStat: 'X1 / X2 Required',
    visaSub: 'Pre-travel visa mandatory',
    visaRule: 'Lebanese ordinary passport holders need a visa before entering mainland China; degree study requires an X1 visa.',
    authStat: 'Consular Legalization',
    authSub: 'Non-Hague MFA chain',
    authRule: 'Lebanon is NOT a Hague Apostille member. Documents require notarization, Lebanese MFA attestation, and Chinese Embassy legalization in Beirut.',
    recogStat: 'MEHE Equivalence',
    recogSub: 'higher-edu.gov.lb committee',
    recogName: 'Higher Education Equivalence Committee (MEHE Lebanon)',
    recogUrl: 'https://www.higher-edu.gov.lb/',
    embassyUrl: 'https://lb.china-embassy.gov.cn/',
    embassyCity: 'Beirut',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and MEHE Equivalence / Lebanese Order of Physicians rules before enrolling in MBBS.',
    focusTracks: 'Computer Science, Civil Engineering, Medicine (MBBS), Finance, and International Business',
    preferredUniversities: [
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'harbin-institute-of-technology',
      'southeast-university',
      'nanjing-medical-university',
      'guangzhou-medical-university',
      'shanghai-university-of-finance-and-economics',
      'tsinghua-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'fiji',
    countryName: 'Fiji',
    regionLabel: 'Oceania / Pacific',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d mutual ≠ study',
    visaRule: 'Fiji has a 30-day mutual visa exemption for short visits only; degree study over 180 days requires an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Apostille replaces legalization',
    authRule: 'Both Fiji and mainland China are Hague Apostille Convention parties; obtain a Fijian Apostille instead of legacy embassy legalization.',
    recogStat: 'HEC Fiji',
    recogSub: 'hec.org.fj qualifications',
    recogName: 'Higher Education Commission Fiji (HEC Fiji)',
    recogUrl: 'https://www.hec.org.fj/',
    embassyUrl: 'https://fj.china-embassy.gov.cn/',
    embassyCity: 'Suva',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Fiji Medical and Dental Council licensing rules before enrolling in MBBS.',
    focusTracks: 'Clinical Medicine (MBBS), Civil Engineering, Computer Science, TCM, and Public Health',
    preferredUniversities: [
      'nanjing-medical-university',
      'southeast-university',
      'guangzhou-medical-university',
      'shanghai-university-of-traditional-chinese-medicine',
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'tsinghua-university',
      'guangdong-university-of-foreign-studies',
    ],
    programs: VERIFIED_TECH_HEALTH_PROGRAMS,
  },
]

export const WAVE_Q4_GLOBAL_COUNTRY_PROFILES: Record<
  WaveQ4GlobalCountrySlug,
  WaveQ4GlobalCountryProfile
> = Object.fromEntries(
  COUNTRY_SPECS.map((spec) => [spec.slug, buildWaveQ4Profile(spec)]),
) as Record<WaveQ4GlobalCountrySlug, WaveQ4GlobalCountryProfile>

export const WAVE_Q4_GLOBAL_COUNTRY_TRACKS: readonly WaveQ4GlobalCountryProfile[] =
  WAVE_Q4_GLOBAL_COUNTRY_SLUGS.map(
    (slug) => WAVE_Q4_GLOBAL_COUNTRY_PROFILES[slug],
  )

export const WAVE_Q4_GLOBAL_PREFERRED_UNIVERSITIES: Record<
  WaveQ4GlobalCountrySlug,
  readonly string[]
> = Object.fromEntries(
  COUNTRY_SPECS.map((spec) => [spec.slug, spec.preferredUniversities]),
) as Record<WaveQ4GlobalCountrySlug, readonly string[]>

export function getWaveQ4GlobalCountryProfile(
  slug: string,
): WaveQ4GlobalCountryProfile | null {
  return (WAVE_Q4_GLOBAL_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? WAVE_Q4_GLOBAL_COUNTRY_PROFILES[slug as WaveQ4GlobalCountrySlug]
    : null
}
