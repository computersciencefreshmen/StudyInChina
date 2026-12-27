/**
 * Country-track shard: Wave Q2 Global Expansion (15 source countries:
 * Tunisia, Senegal, Zambia, Rwanda, Iran, Serbia, Hungary, Ecuador, Georgia,
 * Armenia, Bahrain, Qatar, Kuwait, New Zealand, Romania).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts and
 * EurasiaGulfAfCountryProfile in ./country-shard-eurasia-gulf-af.ts.
 * Kept completely dependency-free (no server-only import) so scripts and
 * unit tests can import it directly.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Every verifiedProgram reference matches a real slug in
 * content/data/programs.json and content/data/universities.json, with tuition
 * notes drawn strictly from confirmed catalog admission-cycles.
 */

export const WAVE_Q_GLOBAL_COUNTRY_SLUGS = [
  'tunisia',
  'senegal',
  'zambia',
  'rwanda',
  'iran',
  'serbia',
  'hungary',
  'ecuador',
  'georgia',
  'armenia',
  'bahrain',
  'qatar',
  'kuwait',
  'new-zealand',
  'romania',
] as const

export type WaveQGlobalCountrySlug =
  (typeof WAVE_Q_GLOBAL_COUNTRY_SLUGS)[number]

export interface WaveQGlobalCountryFaq {
  question: string
  answer: string
}

export interface WaveQGlobalCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface WaveQGlobalVerifiedProgramRef {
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

export interface WaveQGlobalCountryProfile {
  slug: WaveQGlobalCountrySlug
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
  officialSources: WaveQGlobalCountryOfficialSource[]
  faqs: WaveQGlobalCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly WaveQGlobalVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: WaveQGlobalCountryOfficialSource[] = [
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

const WDOMS_SOURCE: WaveQGlobalCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: WaveQGlobalCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const VERIFIED_CORE_PROGRAMS: readonly WaveQGlobalVerifiedProgramRef[] = [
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

const VERIFIED_BUSINESS_PROGRAMS: readonly WaveQGlobalVerifiedProgramRef[] = [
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

const VERIFIED_TECH_HEALTH_PROGRAMS: readonly WaveQGlobalVerifiedProgramRef[] = [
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
  slug: WaveQGlobalCountrySlug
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
  programs: readonly WaveQGlobalVerifiedProgramRef[]
}

function buildWaveQProfile(spec: CountrySpec): WaveQGlobalCountryProfile {
  return {
    slug: spec.slug,
    countryName: spec.countryName,
    metaTitle: `Study in China from ${spec.countryName} (2027): ${spec.visaStat}, ${spec.authStat} & ${spec.recogStat}`,
    metaDescription: `English-language 2027 guide for ${spec.countryName} applicants: ${spec.visaRule} Document authentication via ${spec.authStat}, degree recognition through ${spec.recogStat}, CSC Type A/B, and verified catalog tuition.`,
    eyebrow: `${spec.regionLabel} Country Track · English Only`,
    title: `${spec.countryName} to China: 2027 X1 Visa, ${spec.authStat}, CSC & ${spec.recogStat} Guide`,
    description: `Plan a direct, $0-markup application from ${spec.countryName} to Chinese universities. Check X1/X2 student visa rules, ${spec.authStat} document authentication, ${spec.recogStat} credential recognition, and confirmed English-taught programs.`,
    quickAnswer: `Applicants from ${spec.countryName} apply directly to Chinese universities via four transparent tracks: bilateral CSC Type A through the Chinese Embassy in ${spec.embassyCity} (${spec.embassyUrl.replace(/^https?:\/\//, '')}) and campuschina.org; direct CSC Type B university nominations on campuschina.org; university or provincial scholarships; and self-funded English-taught degrees in ${spec.focusTracks}. Three ${spec.countryName}-specific rules matter before departure: (1) Visa policy — ${spec.visaRule} Formal degree study (>180 days) ALWAYS requires an X1 student visa (<=180 days requires X2) filed via COVA (consular.mfa.gov.cn/VISA/) with an official Admission Notice and Form JW201/JW202. (2) Document authentication — ${spec.authRule} (3) Home-country recognition — ${spec.recogName} handles foreign degree equivalency (${spec.recogUrl.replace(/^https?:\/\//, '')}). ${spec.medicalNote} Catalog-verified tuition benchmarks start at ¥12,600/semester (Tsinghua Chinese Language), ¥24,600/yr (BUPT CS BS), ¥25,000/yr (Chongqing Civil Eng BS & NPU CS BS), ¥30,000/yr (Nanjing Medical MBBS), ¥32,800/yr (BUPT Computer Tech MS), and ¥34,000/yr (HIT Civil Eng MS).`,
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
    visaAndJw202Steps: [
      `Confirm your visa category first: ${spec.visaRule} Never fly on a tourist or short-term visa-free entry expecting to enroll in a degree program.`,
      `Receive your official Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your ${spec.countryName} passport number, full name, and date of birth match verbatim.`,
      `Complete the China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/ and check current appointment rules published by the Chinese Embassy in ${spec.embassyCity} (${spec.embassyUrl.replace(/^https?:\/\//, '')}).`,
      `Submit your physical passport, printed COVA confirmation, Admission Notice, JW201/JW202, and Physical Examination Record (where required for X1) through the designated consular submission channel.`,
      `Prepare authenticated academic documents: ${spec.authRule}`,
      'Within 30 days of arriving in China on an X1 visa, register local residence and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university’s international student office and local PSB.',
    ],
    antiScamChecklist: [
      `Reject any agent claiming ${spec.countryName} students can skip the X1 student visa using short-term or regional visa-free entry for a multi-year degree program.`,
      `Verify document authentication steps directly against official guidance: ${spec.authRule}`,
      `Confirm degree recognition criteria directly with ${spec.recogName} (${spec.recogUrl.replace(/^https?:\/\//, '')}) before paying tuition deposits.`,
      'Before enrolling in any MBBS or clinical program, verify WDOMS listing (wdoms.org) and confirm national medical council licensing rules directly.',
      'Transfer tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts.',
      'Keep sole personal control of your campuschina.org login, COVA account, university .edu.cn portal credentials, email address, and original JW201/JW202 forms.',
    ],
    officialSources: [
      ...SHARED_OFFICIAL_SOURCES,
      {
        title: `Embassy of the People’s Republic of China in ${spec.countryName}`,
        publisher: 'Ministry of Foreign Affairs of China',
        url: spec.embassyUrl,
      },
      {
        title: `${spec.recogStat} — Official Qualification Recognition`,
        publisher: spec.recogName,
        url: spec.recogUrl,
      },
      WDOMS_SOURCE,
      CSCA_SOURCE,
    ],
    faqs: [
      {
        question: `Do students from ${spec.countryName} need an X1 visa for a degree program in China in 2027?`,
        answer: `${spec.visaRule} Any formal study program longer than 180 days requires an X1 visa backed by an official Admission Notice and Form JW201/JW202. Programs of 180 days or fewer require an X2 visa.`,
      },
      {
        question: `How do I authenticate ${spec.countryName} diplomas and transcripts for Chinese universities?`,
        answer: `${spec.authRule}`,
      },
      {
        question: `Which body recognizes Chinese university degrees in ${spec.countryName}?`,
        answer: `Foreign higher-education degree recognition in ${spec.countryName} is handled by ${spec.recogName} (${spec.recogUrl}). Keep apostilled or legalized diplomas, official transcripts, and course descriptions for post-graduation evaluation.`,
      },
      {
        question: 'Is a Chinese MBBS degree automatically eligible for medical licensing at home?',
        answer: `No. ${spec.medicalNote}`,
      },
      {
        question: 'What does a direct Chinese university or CSC application cost?',
        answer: 'Submitting a scholarship application on campuschina.org carries a $0 portal fee. Self-funded university application fees (typically ¥400–¥800 where charged) are paid directly to the university’s official .edu.cn system with zero agency markup.',
      },
    ],
    alertTargetLabel: `${spec.countryName} 2027 CSC Type A/B & X1 deadline updates`,
    verifiedPrograms: spec.programs,
    preferredUniversitySlugs: spec.preferredUniversities,
  }
}

const COUNTRY_SPECS: readonly CountrySpec[] = [
  {
    slug: 'tunisia',
    countryName: 'Tunisia',
    regionLabel: 'North Africa / Maghreb',
    visaStat: 'X1 Required (>180d)',
    visaSub: 'Hainan regional only',
    visaRule: 'Tunisia does NOT hold national ordinary-passport visa-free access for mainland China (only Hainan regional short-term visa-free tourism applies separately). All degree study requires an X1 visa (>180 days) or X2 visa (<=180 days).',
    authStat: 'Apostille / Verify',
    authSub: 'Notarial & MFA check',
    authRule: 'Verify current apostille vs. consular legalization steps with the Tunisian Ministry of Foreign Affairs and the Chinese Embassy in Tunis before notarizing diplomas and transcripts.',
    recogStat: 'MinESRS',
    recogSub: 'Directorate of Equivalences',
    recogName: 'Ministry of Higher Education and Scientific Research (MinESRS — Directorate of Equivalences)',
    recogUrl: 'https://www.mes.tn/',
    embassyUrl: 'https://tn.china-embassy.gov.cn/',
    embassyCity: 'Tunis',
    medicalNote: 'Medical graduates must verify WDOMS listing (wdoms.org) and obtain MinESRS equivalency plus Tunisian medical board clearance prior to clinical practice.',
    focusTracks: 'Telecom & ICT, Civil Engineering, Computer Science, International Business, MBBS, and Mandarin immersion',
    preferredUniversities: [
      'beijing-university-of-posts-and-telecommunications',
      'tsinghua-university',
      'zhejiang-university',
      'harbin-institute-of-technology',
      'nanjing-medical-university',
      'chongqing-university',
      'shanghai-international-studies-university',
      'northwestern-polytechnical-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'senegal',
    countryName: 'Senegal',
    regionLabel: 'West Africa',
    visaStat: 'Visa Required',
    visaSub: 'X1/X2 via COVA Dakar',
    visaRule: 'Senegalese ordinary passport holders require a visa to enter China. Degree students (>180 days) must obtain an X1 student visa via COVA and the Chinese Embassy in Dakar (<=180 days requires X2).',
    authStat: 'Legalization',
    authSub: 'Check MFA / Embassy',
    authRule: 'Confirm current diploma authentication and French-to-English/Chinese certified translation rules with the Senegalese Ministry of Foreign Affairs and the Chinese Embassy in Dakar.',
    recogStat: 'CRCE / CAMES',
    recogSub: 'ANAQ-Sup / MinESRS',
    recogName: 'CRCE / ANAQ-Sup & CAMES Recognition Framework',
    recogUrl: 'https://www.anaqsup.sn/',
    embassyUrl: 'https://sn.china-embassy.gov.cn/',
    embassyCity: 'Dakar',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and national medical council equivalency rules for Senegal before enrolling in MBBS programs.',
    focusTracks: 'Civil & Infrastructure Engineering, Computer Science, Public Health, International Trade, and Chinese Language',
    preferredUniversities: [
      'chongqing-university',
      'harbin-institute-of-technology',
      'beijing-university-of-posts-and-telecommunications',
      'nanjing-medical-university',
      'zhejiang-university',
      'shanghai-university-of-finance-and-economics',
      'southeast-university',
      'tsinghua-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'zambia',
    countryName: 'Zambia',
    regionLabel: 'Southern Africa',
    visaStat: 'X1 Required (>180d)',
    visaSub: 'Hainan regional only',
    visaRule: 'Zambia has only Hainan regional short-term visa-free tourism eligibility—national mainland study is NOT visa-free. Degree students (>180 days) must apply for an X1 student visa via COVA and the Chinese Embassy in Lusaka.',
    authStat: 'ZAQA / Legalize',
    authSub: 'MFA & Embassy check',
    authRule: 'Verify current certificate legalization steps through Zambian Ministry of Foreign Affairs and International Cooperation and the Chinese Embassy in Lusaka.',
    recogStat: 'ZAQA',
    recogSub: 'zaqa.gov.zm verification',
    recogName: 'Zambia Qualifications Authority (ZAQA)',
    recogUrl: 'https://www.zaqa.gov.zm/',
    embassyUrl: 'https://zm.china-embassy.gov.cn/',
    embassyCity: 'Lusaka',
    medicalNote: 'Confirm WDOMS listing (wdoms.org), ZAQA qualification evaluation, and Health Professions Council of Zambia (HPCZ) licensing requirements before studying medicine.',
    focusTracks: 'Mining & Civil Engineering, ICT, Clinical Medicine (MBBS), Public Health, and Economics & Trade',
    preferredUniversities: [
      'nanjing-medical-university',
      'chongqing-university',
      'harbin-institute-of-technology',
      'beijing-university-of-posts-and-telecommunications',
      'northwestern-polytechnical-university',
      'guangzhou-medical-university',
      'tsinghua-university',
      'southeast-university',
    ],
    programs: VERIFIED_TECH_HEALTH_PROGRAMS,
  },
  {
    slug: 'rwanda',
    countryName: 'Rwanda',
    regionLabel: 'East Africa',
    visaStat: 'Visa Required',
    visaSub: 'X1/X2 via COVA Kigali',
    visaRule: 'Rwandan ordinary passport holders require a visa to enter China. Degree students (>180 days) must obtain an X1 student visa through COVA and the Chinese Embassy in Kigali (<=180 days requires X2).',
    authStat: 'Legalization',
    authSub: 'Verify MFA / Embassy',
    authRule: 'Confirm current academic document authentication and translation rules with Rwanda’s Ministry of Foreign Affairs and the Chinese Embassy in Kigali prior to submitting originals.',
    recogStat: 'HEC (IremboGov)',
    recogSub: 'hec.gov.rw equivalence',
    recogName: 'Higher Education Council Rwanda (HEC via IremboGov)',
    recogUrl: 'https://www.hec.gov.rw/',
    embassyUrl: 'https://rw.china-embassy.gov.cn/',
    embassyCity: 'Kigali',
    medicalNote: 'Confirm WDOMS listing (wdoms.org), HEC degree equivalence via IremboGov, and Rwanda Medical and Dental Council licensing criteria before enrolling in MBBS.',
    focusTracks: 'Computer Science, Telecom, Civil Engineering, Public Health, MBBS, and International Business',
    preferredUniversities: [
      'beijing-university-of-posts-and-telecommunications',
      'northwestern-polytechnical-university',
      'nanjing-medical-university',
      'harbin-institute-of-technology',
      'chongqing-university',
      'shanghai-international-studies-university',
      'guangdong-university-of-foreign-studies',
      'tsinghua-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'iran',
    countryName: 'Iran',
    regionLabel: 'West Asia / Middle East',
    visaStat: 'Visa Required',
    visaSub: 'X1/X2 via COVA Tehran',
    visaRule: 'Iranian ordinary passport holders require a student visa for degree study in China. Apply for an X1 visa (>180 days) or X2 visa (<=180 days) through COVA and the Chinese Embassy in Tehran with JW201/JW202.',
    authStat: 'Consular Chain',
    authSub: 'MOJ + MFA + Embassy',
    authRule: 'Use official notarization, Ministry of Justice, Ministry of Foreign Affairs, and Chinese Embassy legalization for academic records—verify current processing rules directly with the embassy.',
    recogStat: 'MSRT / MOHME',
    recogSub: 'SAJAD system · in-person',
    recogName: 'Ministry of Science, Research & Technology (MSRT — SAJAD) & MOHME',
    recogUrl: 'https://www.msrt.ir/',
    embassyUrl: 'https://ir.china-embassy.gov.cn/',
    embassyCity: 'Tehran',
    medicalNote: 'CRITICAL: Verify the Chinese university is on the current MSRT/MOHME approved list BEFORE paying tuition. Note that MSRT/MOHME SAJAD evaluation requires in-person study (online degrees are not recognized).',
    focusTracks: 'Computer Science, Engineering, Energy & Environmental Science, Medicine (verify MSRT/MOHME list), and Economics',
    preferredUniversities: [
      'tsinghua-university',
      'harbin-institute-of-technology',
      'beijing-university-of-posts-and-telecommunications',
      'northwestern-polytechnical-university',
      'chongqing-university',
      'nanjing-medical-university',
      'southeast-university',
      'shanghai-university-of-finance-and-economics',
    ],
    programs: VERIFIED_TECH_HEALTH_PROGRAMS,
  },
  {
    slug: 'serbia',
    countryName: 'Serbia',
    regionLabel: 'Southeast Europe',
    visaStat: 'X1 Required (>180d)',
    visaSub: 'Mutual 30d excludes study',
    visaRule: 'Serbia and China have a mutual short-term visa-free agreement (up to 30 days) for ordinary passports, which EXCLUDES formal degree study. Programs >180 days require an X1 student visa (<=180 days requires X2).',
    authStat: 'Hague Apostille',
    authSub: 'Serbian Basic Court',
    authRule: 'Both Serbia and mainland China are Hague Apostille members (effective for China since November 7, 2023). Obtain an Apostille at the competent Serbian Basic Court instead of legacy consular legalization.',
    recogStat: 'AZK (ENIC/NARIC)',
    recogSub: 'azk.gov.rs recognition',
    recogName: 'Agency for Qualifications — ENIC/NARIC Serbia (AZK)',
    recogUrl: 'https://www.azk.gov.rs/',
    embassyUrl: 'https://rs.china-embassy.gov.cn/',
    embassyCity: 'Belgrade',
    medicalNote: 'Verify WDOMS listing (wdoms.org) and Serbian Ministry of Health / AZK recognition requirements before enrolling in clinical medicine programs.',
    focusTracks: 'Civil & Infrastructure Engineering, Computer Science, International Relations, Finance, and Chinese Language',
    preferredUniversities: [
      'chongqing-university',
      'harbin-institute-of-technology',
      'beijing-university-of-posts-and-telecommunications',
      'tsinghua-university',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'beijing-university-of-technology',
      'northwestern-polytechnical-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'hungary',
    countryName: 'Hungary',
    regionLabel: 'Central Europe / EU',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free entry for Hungarian ordinary passports does NOT cover formal degree enrollment. Degree programs >180 days require an X1 student visa (<=180 days requires X2).',
    authStat: 'Hague Apostille',
    authSub: 'Hungary MFA / MOJ',
    authRule: 'Both Hungary and mainland China are Hague Apostille Convention parties (effective for China since November 7, 2023). Obtain a single-step Apostille from the competent Hungarian authority rather than embassy legalization.',
    recogStat: 'MEIK / NARIC',
    recogSub: 'naric.hu / oktatas.hu',
    recogName: 'Hungarian Equivalence and Information Centre (MEIK / ENIC-NARIC Hungary)',
    recogUrl: 'https://www.oktatas.hu/',
    embassyUrl: 'https://hu.china-embassy.gov.cn/',
    embassyCity: 'Budapest',
    medicalNote: 'Verify WDOMS listing (wdoms.org) and Hungarian National Directorate General for Hospitals / MEIK medical recognition rules before applying to MBBS tracks.',
    focusTracks: 'International Relations, Economics & Finance, Telecom & CS, Civil Engineering, and Mandarin immersion',
    preferredUniversities: [
      'tsinghua-university',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'beijing-university-of-posts-and-telecommunications',
      'harbin-institute-of-technology',
      'beijing-university-of-technology',
      'guangdong-university-of-foreign-studies',
      'wenzhou-kean-university',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'ecuador',
    countryName: 'Ecuador',
    regionLabel: 'South America',
    visaStat: 'X1 Required (>180d)',
    visaSub: 'Mutual visa-free ≠ study',
    visaRule: 'The China–Ecuador mutual short-term visa-free regime does NOT authorize formal long-term university study. Degree students (>180 days) require an X1 visa (<=180 days requires X2) via COVA and the Chinese Embassy in Quito.',
    authStat: 'Hague Apostille',
    authSub: 'Cancillería Ecuador',
    authRule: 'Both Ecuador and mainland China participate in the 1961 Hague Apostille Convention. Obtain an Apostille via Ecuador’s Ministry of Foreign Affairs (Cancillería) instead of legacy consular legalization.',
    recogStat: 'SENESCYT',
    recogSub: 'Degree registration',
    recogName: 'SENESCYT — Secretaría de Educación Superior, Ciencia, Tecnología e Innovación',
    recogUrl: 'https://www.educacionsuperior.gob.ec/',
    embassyUrl: 'https://ec.china-embassy.gov.cn/',
    embassyCity: 'Quito',
    medicalNote: 'Confirm WDOMS listing (wdoms.org), SENESCYT registration eligibility, and Ecuadorian Ministry of Public Health licensing exam rules before studying MBBS.',
    focusTracks: 'Civil & Infrastructure Engineering, Computer Science, International Economics, Energy, and Chinese Language',
    preferredUniversities: [
      'chongqing-university',
      'beijing-university-of-posts-and-telecommunications',
      'harbin-institute-of-technology',
      'tsinghua-university',
      'shanghai-university-of-finance-and-economics',
      'northwestern-polytechnical-university',
      'guangdong-university-of-foreign-studies',
      'shanghai-international-studies-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'georgia',
    countryName: 'Georgia',
    regionLabel: 'South Caucasus / Eurasia',
    visaStat: 'X1 Required (>180d)',
    visaSub: 'Mutual 30d excludes study',
    visaRule: 'The China–Georgia mutual short-term visa-free agreement (30 days per visit) explicitly EXCLUDES formal degree study. Programs >180 days require an X1 student visa (<=180 days requires X2) via COVA.',
    authStat: 'Hague Apostille',
    authSub: 'Public Service Hall',
    authRule: 'Both Georgia and mainland China are Hague Apostille Convention parties. Obtain an Apostille through Georgia’s Public Service Development Agency / Public Service Hall rather than legacy consular legalization.',
    recogStat: 'NCEQE',
    recogSub: 'eqe.ge recognition',
    recogName: 'National Center for Educational Quality Enhancement (NCEQE)',
    recogUrl: 'https://eqe.ge/',
    embassyUrl: 'https://ge.china-embassy.gov.cn/',
    embassyCity: 'Tbilisi',
    medicalNote: 'Confirm WDOMS listing (wdoms.org), NCEQE degree recognition, and Georgian state medical certification requirements before enrolling in MBBS.',
    focusTracks: 'International Trade, Logistics & Civil Engineering, Computer Science, International Relations, and Mandarin',
    preferredUniversities: [
      'shanghai-international-studies-university',
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'harbin-institute-of-technology',
      'shanghai-university-of-finance-and-economics',
      'beijing-university-of-technology',
      'tsinghua-university',
      'northwestern-polytechnical-university',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'armenia',
    countryName: 'Armenia',
    regionLabel: 'South Caucasus / Eurasia',
    visaStat: 'X1 Required (>180d)',
    visaSub: 'Mutual 90/180 ≠ study',
    visaRule: 'The China–Armenia mutual visa-free arrangement for short-term travel does NOT cover formal degree enrollment. Degree programs >180 days require an X1 student visa (<=180 days requires X2) via COVA.',
    authStat: 'Hague Apostille',
    authSub: 'Armenia MFA / MOJ',
    authRule: 'Both Armenia and mainland China are Hague Apostille members. Apostille Armenian educational and civil records through the Ministry of Justice or Ministry of Foreign Affairs rather than embassy legalization.',
    recogStat: 'ArmENIC',
    recogSub: 'armenic.am recognition',
    recogName: 'National Information Center for Academic Recognition and Mobility (ArmENIC)',
    recogUrl: 'https://www.armenic.am/',
    embassyUrl: 'https://am.china-embassy.gov.cn/',
    embassyCity: 'Yerevan',
    medicalNote: 'Verify WDOMS listing (wdoms.org), ArmENIC academic recognition, and Armenian Ministry of Health licensing standards before enrolling in clinical medicine.',
    focusTracks: 'Computer Science & Telecom, Civil Engineering, Finance, International Relations, and Chinese Language',
    preferredUniversities: [
      'beijing-university-of-posts-and-telecommunications',
      'tsinghua-university',
      'harbin-institute-of-technology',
      'shanghai-international-studies-university',
      'northwestern-polytechnical-university',
      'chongqing-university',
      'beijing-university-of-technology',
      'shanghai-university-of-finance-and-economics',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'bahrain',
    countryName: 'Bahrain',
    regionLabel: 'Gulf / GCC',
    visaStat: 'X1 Required (>180d)',
    visaSub: 'GCC short-term ≠ study',
    visaRule: 'Short-term visa-free entry under China’s GCC framework does NOT authorize multi-year degree study. Degree programs >180 days require an X1 student visa (<=180 days requires X2) filed via COVA.',
    authStat: 'Hague Apostille',
    authSub: 'Bahrain MOFA',
    authRule: 'Both Bahrain and mainland China are Hague Apostille Convention parties. Obtain a single-step Apostille from Bahrain’s Ministry of Foreign Affairs instead of traditional consular legalization.',
    recogStat: 'MoE / HEC',
    recogSub: 'bahrain.bh · NHRA/CRPEP',
    recogName: 'Bahrain Ministry of Education / Higher Education Council (HEC)',
    recogUrl: 'https://www.bahrain.bh/',
    embassyUrl: 'https://bh.china-embassy.gov.cn/',
    embassyCity: 'Manama',
    medicalNote: 'Medical graduates must verify WDOMS listing (wdoms.org), HEC equivalency, and NHRA licensing requirements; engineering graduates should verify CRPEP accreditation.',
    focusTracks: 'Finance & Fintech, Computer Science, Telecom, Clean Energy, Architecture & Civil Engineering, and Medicine',
    preferredUniversities: [
      'tsinghua-university',
      'wenzhou-kean-university',
      'shanghai-university-of-finance-and-economics',
      'beijing-university-of-posts-and-telecommunications',
      'southeast-university',
      'nanjing-medical-university',
      'harbin-institute-of-technology',
      'guangdong-university-of-foreign-studies',
    ],
    programs: VERIFIED_TECH_HEALTH_PROGRAMS,
  },
  {
    slug: 'qatar',
    countryName: 'Qatar',
    regionLabel: 'Gulf / GCC',
    visaStat: 'X1 Required (>180d)',
    visaSub: 'Mutual 30d excludes study',
    visaRule: 'The China–Qatar mutual 30-day visa-free agreement applies ONLY to short-term visits and explicitly excludes degree study. Programs >180 days require an X1 student visa (<=180 days requires X2) via COVA.',
    authStat: 'Hague Apostille',
    authSub: 'Qatar MOFA',
    authRule: 'Check current Hague Apostille processing through Qatar’s Ministry of Foreign Affairs for educational certificates destined for mainland China (effective under the 1961 Hague Convention framework).',
    recogStat: 'MOEHE Maarif',
    recogSub: 'eduservices.edu.gov.qa',
    recogName: 'Ministry of Education and Higher Education — Equivalency (Maarif)',
    recogUrl: 'https://eduservices.edu.gov.qa/',
    embassyUrl: 'https://qa.china-embassy.gov.cn/',
    embassyCity: 'Doha',
    medicalNote: 'Verify the Chinese institution is approved for MOEHE equivalency prior to enrollment; medical graduates must check WDOMS (wdoms.org) and Qatar DHP licensing rules.',
    focusTracks: 'Clean Energy & Environment, Finance, Computer Science, Civil Engineering, International Relations, and MBBS',
    preferredUniversities: [
      'tsinghua-university',
      'wenzhou-kean-university',
      'beijing-university-of-posts-and-telecommunications',
      'shanghai-university-of-finance-and-economics',
      'harbin-institute-of-technology',
      'southeast-university',
      'guangzhou-medical-university',
      'shanghai-international-studies-university',
    ],
    programs: VERIFIED_TECH_HEALTH_PROGRAMS,
  },
  {
    slug: 'kuwait',
    countryName: 'Kuwait',
    regionLabel: 'Gulf / GCC',
    visaStat: 'X1 Required (>180d)',
    visaSub: 'GCC short-term ≠ study',
    visaRule: 'Short-term visa-free entry under China’s GCC framework does NOT permit formal degree study. Degree programs >180 days require an X1 student visa (<=180 days requires X2) through COVA and the Chinese Embassy in Kuwait City.',
    authStat: 'Consular Chain',
    authSub: 'Non-Hague · MOFA + Emb.',
    authRule: 'Kuwait is NOT a Hague Apostille Convention party—use the traditional consular legalization chain: Notary / MOHE attestation, Kuwait Ministry of Foreign Affairs, then Chinese Embassy legalization in Kuwait City.',
    recogStat: 'MOHE EQS',
    recogSub: 'mohe.edu.kw equivalency',
    recogName: 'Kuwait Ministry of Higher Education — Equivalency Department (EQS)',
    recogUrl: 'https://www.mohe.edu.kw/',
    embassyUrl: 'https://kw.china-embassy.gov.cn/',
    embassyCity: 'Kuwait City',
    medicalNote: 'IMPORTANT: Confirm the Chinese university appears on Kuwait MOHE’s approved institutions list BEFORE paying tuition. Verify WDOMS (wdoms.org) and Kuwait Ministry of Health licensing rules for MBBS.',
    focusTracks: 'Energy & Environmental Tech, Civil Engineering, Computer Science, Finance, Medicine (verify MOHE list), and Business',
    preferredUniversities: [
      'tsinghua-university',
      'harbin-institute-of-technology',
      'beijing-university-of-posts-and-telecommunications',
      'wenzhou-kean-university',
      'southeast-university',
      'nanjing-medical-university',
      'shanghai-university-of-finance-and-economics',
      'chongqing-university',
    ],
    programs: VERIFIED_TECH_HEALTH_PROGRAMS,
  },
  {
    slug: 'new-zealand',
    countryName: 'New Zealand',
    regionLabel: 'Oceania / APAC',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free entry for New Zealand passport holders excludes formal degree study. Degree programs >180 days require an X1 student visa (<=180 days requires X2) filed via COVA.',
    authStat: 'Hague Apostille',
    authSub: 'DIA Apostille (NZ)',
    authRule: 'Both New Zealand and mainland China are Hague Apostille Convention parties. Obtain a single-step Apostille through the New Zealand Department of Internal Affairs (DIA) Authentication Unit instead of embassy legalization.',
    recogStat: 'NZQA (IQA)',
    recogSub: 'nzqa.govt.nz assessment',
    recogName: 'New Zealand Qualifications Authority — International Qualification Assessment (NZQA IQA)',
    recogUrl: 'https://www.nzqa.govt.nz/',
    embassyUrl: 'https://nz.china-embassy.gov.cn/',
    embassyCity: 'Wellington',
    medicalNote: 'Medical graduates intending to practice in New Zealand must verify WDOMS listing (wdoms.org) and Medical Council of New Zealand (MCNZ) registration pathways (e.g., NZREX).',
    focusTracks: 'Finance & International Trade, International Relations, Computer Science, Sustainability & Energy, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'wenzhou-kean-university',
      'beijing-university-of-posts-and-telecommunications',
      'guangdong-university-of-foreign-studies',
      'beijing-university-of-technology',
      'northwestern-polytechnical-university',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'romania',
    countryName: 'Romania',
    regionLabel: 'Southeast Europe / EU',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free entry for Romanian ordinary passports does NOT authorize long-term university study. Degree programs >180 days require an X1 student visa (<=180 days requires X2) via COVA.',
    authStat: 'Hague Apostille',
    authSub: 'Prefectură / Chamber',
    authRule: 'Both Romania and mainland China are Hague Apostille Convention parties. Obtain an Apostille from the competent Romanian Prefectură (administrative/educational records) or Chamber of Notaries Public (notarial acts).',
    recogStat: 'CNRED',
    recogSub: 'cnred.edu.ro recognition',
    recogName: 'National Centre for Recognition and Equivalence of Diplomas (CNRED)',
    recogUrl: 'https://www.cnred.edu.ro/',
    embassyUrl: 'https://ro.china-embassy.gov.cn/',
    embassyCity: 'Bucharest',
    medicalNote: 'Medical graduates must verify WDOMS listing (wdoms.org), CNRED diploma recognition, and Romanian Ministry of Health / College of Physicians rules before returning to practice.',
    focusTracks: 'Computer Science & Telecom, Civil Engineering, International Economics & Trade, International Relations, and Mandarin',
    preferredUniversities: [
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'harbin-institute-of-technology',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'tsinghua-university',
      'beijing-university-of-technology',
      'northwestern-polytechnical-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
]

export const WAVE_Q_GLOBAL_COUNTRY_PROFILES: Record<
  WaveQGlobalCountrySlug,
  WaveQGlobalCountryProfile
> = Object.fromEntries(
  COUNTRY_SPECS.map((spec) => [spec.slug, buildWaveQProfile(spec)]),
) as Record<WaveQGlobalCountrySlug, WaveQGlobalCountryProfile>

export const WAVE_Q_GLOBAL_COUNTRY_TRACKS: readonly WaveQGlobalCountryProfile[] =
  WAVE_Q_GLOBAL_COUNTRY_SLUGS.map(
    (slug) => WAVE_Q_GLOBAL_COUNTRY_PROFILES[slug],
  )

export const WAVE_Q_GLOBAL_PREFERRED_UNIVERSITIES: Record<
  WaveQGlobalCountrySlug,
  readonly string[]
> = Object.fromEntries(
  COUNTRY_SPECS.map((spec) => [spec.slug, spec.preferredUniversities]),
) as Record<WaveQGlobalCountrySlug, readonly string[]>

export function getWaveQGlobalCountryProfile(
  slug: string,
): WaveQGlobalCountryProfile | null {
  return (WAVE_Q_GLOBAL_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? WAVE_Q_GLOBAL_COUNTRY_PROFILES[slug as WaveQGlobalCountrySlug]
    : null
}
