/**
 * Country-track shard: Wave Q3 Global Expansion (15 source countries:
 * Portugal, Belgium, Switzerland, Austria, Ireland, Norway, Finland, Denmark,
 * Greece, Czech Republic, Brunei, Mauritius, Mozambique, Angola, Uruguay).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts and
 * WaveQGlobalCountryProfile in ./country-shard-wave-q-global.ts.
 * Kept completely dependency-free (no server-only import).
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Every verifiedProgram reference matches a real slug in
 * content/data/programs.json and content/data/universities.json, with tuition
 * notes drawn strictly from confirmed catalog admission-cycles.
 */

export const WAVE_Q3_GLOBAL_COUNTRY_SLUGS = [
  'portugal',
  'belgium',
  'switzerland',
  'austria',
  'ireland',
  'norway',
  'finland',
  'denmark',
  'greece',
  'czech-republic',
  'brunei',
  'mauritius',
  'mozambique',
  'angola',
  'uruguay',
] as const

export type WaveQ3GlobalCountrySlug =
  (typeof WAVE_Q3_GLOBAL_COUNTRY_SLUGS)[number]

export interface WaveQ3GlobalCountryFaq {
  question: string
  answer: string
}

export interface WaveQ3GlobalCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface WaveQ3GlobalVerifiedProgramRef {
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

export interface WaveQ3GlobalCountryProfile {
  slug: WaveQ3GlobalCountrySlug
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
  officialSources: WaveQ3GlobalCountryOfficialSource[]
  faqs: WaveQ3GlobalCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly WaveQ3GlobalVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: WaveQ3GlobalCountryOfficialSource[] = [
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

const WDOMS_SOURCE: WaveQ3GlobalCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: WaveQ3GlobalCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const VERIFIED_CORE_PROGRAMS: readonly WaveQ3GlobalVerifiedProgramRef[] = [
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

const VERIFIED_BUSINESS_PROGRAMS: readonly WaveQ3GlobalVerifiedProgramRef[] = [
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

const VERIFIED_TECH_HEALTH_PROGRAMS: readonly WaveQ3GlobalVerifiedProgramRef[] = [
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
  slug: WaveQ3GlobalCountrySlug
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
  programs: readonly WaveQ3GlobalVerifiedProgramRef[]
}

function buildWaveQ3Profile(spec: CountrySpec): WaveQ3GlobalCountryProfile {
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
      `Confirm your visa category first: ${spec.visaRule} Never enter China on a tourist or short-term visa-free waiver expecting to convert into an X1 residence permit for degree study.`,
      `Receive your official Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your ${spec.countryName} passport number, full name, and date of birth match verbatim.`,
      `Complete the China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/ and check current appointment rules published by the Chinese Embassy in ${spec.embassyCity} (${spec.embassyUrl.replace(/^https?:\/\//, '')}).`,
      `Submit your physical passport, printed COVA confirmation, Admission Notice, JW201/JW202, and Physical Examination Record (where required for X1) through the designated consular submission channel.`,
      `Prepare authenticated academic documents: ${spec.authRule}`,
      'Within 30 days of arriving in China on an X1 visa, register local residence and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university’s international student office and local PSB.',
    ],
    antiScamChecklist: [
      `Reject any agent claiming ${spec.countryName} students can skip the X1 student visa using short-term visa-free entry for a multi-year degree program.`,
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
    slug: 'portugal',
    countryName: 'Portugal',
    regionLabel: 'Western Europe / EU',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free policy (extended through December 31, 2028) covers short-term tourism, business, family visits, and transit ONLY—it does NOT permit formal degree study or in-country conversion to an X1 residence permit.',
    authStat: 'Hague Apostille',
    authSub: 'PGR Portugal Apostille',
    authRule: 'Both Portugal and mainland China are Hague Apostille Convention parties. Obtain a single-step Apostille via the Procuradoria-Geral da República (PGR) instead of legacy consular legalization.',
    recogStat: 'DGES (NARIC)',
    recogSub: 'dges.gov.pt recognition',
    recogName: 'Directorate-General for Higher Education (DGES — Portuguese NARIC Center)',
    recogUrl: 'https://www.dges.gov.pt/en/pagina/portuguese-naric-center',
    embassyUrl: 'https://pt.china-embassy.gov.cn/',
    embassyCity: 'Lisbon',
    medicalNote: 'Medical graduates must verify WDOMS listing (wdoms.org), DGES degree recognition, and Ordem dos Médicos registration rules before clinical practice in Portugal.',
    focusTracks: 'International Relations, Economics & Trade, Clean Energy, Civil Engineering, Computer Science, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'beijing-university-of-posts-and-telecommunications',
      'harbin-institute-of-technology',
      'guangdong-university-of-foreign-studies',
      'wenzhou-kean-university',
      'northwestern-polytechnical-university',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'belgium',
    countryName: 'Belgium',
    regionLabel: 'Western Europe / EU',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free waiver (extended through December 31, 2028) covers short-term visits only. Degree students (>180 days) require an X1 visa (<=180 days requires X2).',
    authStat: 'Hague Apostille',
    authSub: 'FPS Foreign Affairs',
    authRule: 'Both Belgium and mainland China are Hague Apostille Convention parties. Obtain an e-Apostille via Belgium’s FPS Foreign Affairs rather than legacy embassy legalization.',
    recogStat: 'NARIC-Vlaanderen / FWB',
    recogSub: 'Community ENIC-NARIC',
    recogName: 'NARIC-Vlaanderen (Flemish) / Wallonia-Brussels Federation (French) / Ostbelgien Bildung',
    recogUrl: 'https://www.naricvlaanderen.be/',
    embassyUrl: 'https://be.china-embassy.gov.cn/',
    embassyCity: 'Brussels',
    medicalNote: 'Verify WDOMS listing (wdoms.org) and Belgian community recognition plus FPS Public Health clinical licensing rules prior to enrolling in MBBS.',
    focusTracks: 'International Relations, Finance, Telecom & CS, Environmental Tech, and Mandarin immersion',
    preferredUniversities: [
      'tsinghua-university',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'beijing-university-of-posts-and-telecommunications',
      'harbin-institute-of-technology',
      'beijing-university-of-technology',
      'wenzhou-kean-university',
      'southeast-university',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'switzerland',
    countryName: 'Switzerland',
    regionLabel: 'Central Europe',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free policy (extended through December 31, 2028) excludes formal degree study. Degree programs (>180 days) require an X1 visa (<=180 days requires X2).',
    authStat: 'Hague Apostille',
    authSub: 'Federal / Cantonal',
    authRule: 'Both Switzerland and mainland China are Hague Apostille parties. Obtain an Apostille from the relevant Cantonal Chancellery or the Federal Chancellery instead of embassy legalization.',
    recogStat: 'swissuniversities',
    recogSub: 'Swiss ENIC evaluation',
    recogName: 'swissuniversities (Swiss ENIC — Evaluation of Foreign Diplomas)',
    recogUrl: 'https://www.swissuniversities.ch/en/the-swiss-higher-education-area/swiss-enic',
    embassyUrl: 'https://ch.china-embassy.gov.cn/',
    embassyCity: 'Bern',
    medicalNote: 'Medical graduates must verify WDOMS listing (wdoms.org) and Swiss MEBEKO recognition requirements (non-EU/EFTA medical degrees face strict assessment).',
    focusTracks: 'Finance, Clean Energy & Environment, Computer Science, International Relations, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'shanghai-university-of-finance-and-economics',
      'shanghai-international-studies-university',
      'beijing-university-of-posts-and-telecommunications',
      'wenzhou-kean-university',
      'harbin-institute-of-technology',
      'northwestern-polytechnical-university',
      'chongqing-university',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'austria',
    countryName: 'Austria',
    regionLabel: 'Central Europe / EU',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free waiver (extended through December 31, 2028) does NOT cover formal degree enrollment. Degree programs (>180 days) require an X1 visa.',
    authStat: 'Hague Apostille',
    authSub: 'Austrian MFA / Courts',
    authRule: 'Both Austria and mainland China participate in the 1961 Hague Apostille Convention. Obtain an Apostille from the competent Austrian court or Federal Ministry (BMEIA) instead of consular legalization.',
    recogStat: 'ENIC NARIC Austria',
    recogSub: 'OeAD / BMBWF',
    recogName: 'ENIC NARIC Austria (OeAD / Federal Ministry of Education)',
    recogUrl: 'https://www.oead.at/',
    embassyUrl: 'https://at.china-embassy.gov.cn/',
    embassyCity: 'Vienna',
    medicalNote: 'Verify WDOMS listing (wdoms.org) and Austrian nostrification requirements via public medical universities / Österreichische Ärztekammer before studying MBBS.',
    focusTracks: 'Civil & Environmental Engineering, Computer Science, International Relations, Economics, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'harbin-institute-of-technology',
      'shanghai-international-studies-university',
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'shanghai-university-of-finance-and-economics',
      'beijing-university-of-technology',
      'northwestern-polytechnical-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'ireland',
    countryName: 'Ireland',
    regionLabel: 'Western Europe / EU',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free waiver (extended through December 31, 2028) is strictly for short visits. Degree students (>180 days) must obtain an X1 student visa beforehand.',
    authStat: 'Hague Apostille',
    authSub: 'DFA Ireland Apostille',
    authRule: 'Both Ireland and mainland China are Hague Apostille Convention parties. Authenticate educational documents with an Apostille from the Irish Department of Foreign Affairs (DFA).',
    recogStat: 'QQI (NARIC IE)',
    recogSub: 'naric.ie comparability',
    recogName: 'Quality and Qualifications Ireland (QQI — NARIC Ireland)',
    recogUrl: 'https://www.qqi.ie/',
    embassyUrl: 'https://ie.china-embassy.gov.cn/',
    embassyCity: 'Dublin',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Irish Medical Council (PRES) registration eligibility before enrolling in any English-taught MBBS track.',
    focusTracks: 'Computer Science, Finance & Fintech, International Business, Clean Energy, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'beijing-university-of-posts-and-telecommunications',
      'shanghai-university-of-finance-and-economics',
      'wenzhou-kean-university',
      'shanghai-international-studies-university',
      'guangdong-university-of-foreign-studies',
      'harbin-institute-of-technology',
      'nanjing-medical-university',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'norway',
    countryName: 'Norway',
    regionLabel: 'Nordic / EEA',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free entry (extended through December 31, 2028) excludes formal degree study. Programs >180 days require an X1 visa (<=180 days requires X2).',
    authStat: 'Hague Apostille',
    authSub: 'County Governor',
    authRule: 'Both Norway and mainland China are Hague Apostille parties. Obtain an Apostille from the County Governor (Statsforvalteren) following notarization.',
    recogStat: 'HK-dir',
    recogSub: 'hkdir.no recognition',
    recogName: 'Norwegian Directorate for Higher Education and Skills (HK-dir)',
    recogUrl: 'https://hkdir.no/en/foreign-education',
    embassyUrl: 'https://no.china-embassy.gov.cn/',
    embassyCity: 'Oslo',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Norwegian Directorate of Health (Helsedirektoratet) authorization rules before enrolling in clinical medicine.',
    focusTracks: 'Clean Energy & Environment, Computer Science, International Relations, Civil Engineering, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'harbin-institute-of-technology',
      'beijing-university-of-posts-and-telecommunications',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'chongqing-university',
      'northwestern-polytechnical-university',
      'wenzhou-kean-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'finland',
    countryName: 'Finland',
    regionLabel: 'Nordic / EU',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free entry (extended through December 31, 2028) excludes formal degree study. Degree programs (>180 days) require an X1 student visa.',
    authStat: 'Hague Apostille',
    authSub: 'DVV Finland Apostille',
    authRule: 'Both Finland and mainland China are Hague Apostille parties. Obtain an Apostille from the Digital and Population Data Services Agency (DVV).',
    recogStat: 'EDUFI (OPH)',
    recogSub: 'oph.fi recognition',
    recogName: 'Finnish National Agency for Education (EDUFI / OPH)',
    recogUrl: 'https://www.oph.fi/en/services/recognition-and-international-comparability-qualifications',
    embassyUrl: 'https://fi.china-embassy.gov.cn/',
    embassyCity: 'Helsinki',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Valvira licensing rules for non-EU medical degrees before enrolling in MBBS programs.',
    focusTracks: 'Computer Science & Telecom, Clean Energy, Environmental Tech, International Business, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'beijing-university-of-posts-and-telecommunications',
      'harbin-institute-of-technology',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'northwestern-polytechnical-university',
      'beijing-university-of-technology',
      'wenzhou-kean-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'denmark',
    countryName: 'Denmark',
    regionLabel: 'Nordic / EU',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free waiver (extended through December 31, 2028) covers short visits only. Formal study (>180 days) requires an X1 student visa.',
    authStat: 'Hague Apostille',
    authSub: 'Denmark MFA Legalize',
    authRule: 'Both Denmark and mainland China are Hague Apostille parties. Obtain an Apostille from the Danish Ministry of Foreign Affairs Legalisation Office.',
    recogStat: 'UFSN / UFM',
    recogSub: 'ufsn.dk recognition',
    recogName: 'Danish Agency for Higher Education and Science (UFSN)',
    recogUrl: 'https://ufm.dk/en/education/recognition-and-transparency',
    embassyUrl: 'https://dk.china-embassy.gov.cn/',
    embassyCity: 'Copenhagen',
    medicalNote: 'Verify WDOMS listing (wdoms.org) and Danish Patient Safety Authority (STPS) registration rules prior to studying clinical medicine.',
    focusTracks: 'Clean Energy & Environment, Finance, Telecom & CS, International Relations, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'shanghai-university-of-finance-and-economics',
      'beijing-university-of-posts-and-telecommunications',
      'shanghai-international-studies-university',
      'harbin-institute-of-technology',
      'wenzhou-kean-university',
      'chongqing-university',
      'guangdong-university-of-foreign-studies',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'greece',
    countryName: 'Greece',
    regionLabel: 'Southern Europe / EU',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free policy (extended through December 31, 2028) excludes degree enrollment. Programs >180 days require an X1 visa via COVA.',
    authStat: 'Hague Apostille',
    authSub: 'Decentralized Admin',
    authRule: 'Both Greece and mainland China are Hague Apostille parties. Obtain an Apostille from the competent Decentralized Administration or court authority.',
    recogStat: 'DOATAP',
    recogSub: 'doatap.gr recognition',
    recogName: 'Hellenic National Academic Recognition and Information Center (DOATAP)',
    recogUrl: 'https://www.doatap.gr/',
    embassyUrl: 'https://gr.china-embassy.gov.cn/',
    embassyCity: 'Athens',
    medicalNote: 'Verify WDOMS listing (wdoms.org) and DOATAP equivalency / Hellenic medical association rules prior to enrolling in MBBS.',
    focusTracks: 'International Trade & Economics, Civil Engineering, Telecom & CS, International Relations, and Mandarin',
    preferredUniversities: [
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'beijing-university-of-posts-and-telecommunications',
      'chongqing-university',
      'harbin-institute-of-technology',
      'tsinghua-university',
      'beijing-university-of-technology',
      'guangdong-university-of-foreign-studies',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
  {
    slug: 'czech-republic',
    countryName: 'Czech Republic',
    regionLabel: 'Central Europe / EU',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'China’s unilateral 30-day visa-free policy (extended through December 31, 2028) excludes degree study. Degree programs (>180 days) require an X1 student visa.',
    authStat: 'Hague Apostille',
    authSub: 'Czech MFA / MOJ',
    authRule: 'Both Czechia and mainland China are Hague Apostille parties. Obtain an Apostille from the Czech Ministry of Foreign Affairs or Ministry of Justice (for notarial records).',
    recogStat: 'MŠMT (ENIC-NARIC)',
    recogSub: 'msmt.cz / dzs.cz',
    recogName: 'Ministry of Education, Youth and Sports (MŠMT — Czech ENIC-NARIC)',
    recogUrl: 'https://www.msmt.gov.cz/',
    embassyUrl: 'https://cz.china-embassy.gov.cn/',
    embassyCity: 'Prague',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Czech Ministry of Health recognition exam rules before enrolling in clinical medicine.',
    focusTracks: 'Computer Science, Civil Engineering, International Relations, Economics & Trade, and Mandarin',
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
  {
    slug: 'brunei',
    countryName: 'Brunei',
    regionLabel: 'Southeast Asia / ASEAN',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'Brunei ordinary passport holders enjoy unilateral 30-day visa-free entry for short visits, but formal degree study (>180 days) STILL requires an X1 visa (<=180 days requires X2).',
    authStat: 'Hague Apostille',
    authSub: 'Brunei Judiciary/MFA',
    authRule: 'Both Brunei Darussalam and mainland China are Hague Apostille Convention parties. Authenticate public documents via the Brunei Apostille authority rather than consular legalization.',
    recogStat: 'BDNAC (MOE)',
    recogSub: 'moe.gov.bn accreditation',
    recogName: 'Brunei Darussalam National Accreditation Council (BDNAC — Ministry of Education)',
    recogUrl: 'https://www.moe.gov.bn/',
    embassyUrl: 'https://bn.china-embassy.gov.cn/',
    embassyCity: 'Bandar Seri Begawan',
    medicalNote: 'Verify the target university’s recognition status directly with BDNAC and Brunei Medical Board (wdoms.org) before enrolling in MBBS.',
    focusTracks: 'Finance, Clean Energy, Computer Science, International Business, MBBS, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'guangzhou-medical-university',
      'nanjing-medical-university',
      'shanghai-university-of-finance-and-economics',
      'beijing-university-of-posts-and-telecommunications',
      'wenzhou-kean-university',
      'southeast-university',
      'guangdong-university-of-foreign-studies',
    ],
    programs: VERIFIED_TECH_HEALTH_PROGRAMS,
  },
  {
    slug: 'mauritius',
    countryName: 'Mauritius',
    regionLabel: 'East Africa / Indian Ocean',
    visaStat: 'X1 Required (>180d)',
    visaSub: 'Mutual 60d ≠ study',
    visaRule: 'The China–Mauritius mutual visa-exemption agreement allows stays up to 60 days for short-term travel ONLY—formal degree study (>180 days) requires an X1 visa via COVA.',
    authStat: 'Hague Apostille',
    authSub: 'PMO / Apostille MU',
    authRule: 'Both Mauritius and mainland China are Hague Apostille Convention parties. Obtain an Apostille through the Prime Minister’s Office (Defence & Home Affairs Division) instead of embassy legalization.',
    recogStat: 'HEC Mauritius',
    recogSub: 'hec.mu equivalency',
    recogName: 'Higher Education Commission Mauritius (HEC)',
    recogUrl: 'https://www.hec.mu/',
    embassyUrl: 'https://mu.china-embassy.gov.cn/',
    embassyCity: 'Port Louis',
    medicalNote: 'Confirm WDOMS listing (wdoms.org), HEC equivalence, and Medical Council of Mauritius licensing eligibility before enrolling in MBBS.',
    focusTracks: 'MBBS, Finance & Economics, Computer Science, Civil Engineering, International Business, and Mandarin',
    preferredUniversities: [
      'nanjing-medical-university',
      'southeast-university',
      'guangzhou-medical-university',
      'beijing-university-of-posts-and-telecommunications',
      'shanghai-university-of-finance-and-economics',
      'wenzhou-kean-university',
      'tsinghua-university',
      'guangdong-university-of-foreign-studies',
    ],
    programs: VERIFIED_TECH_HEALTH_PROGRAMS,
  },
  {
    slug: 'mozambique',
    countryName: 'Mozambique',
    regionLabel: 'Southern Africa',
    visaStat: 'Visa Required',
    visaSub: 'X1/X2 via COVA Maputo',
    visaRule: 'Mozambican ordinary passport holders require a visa to enter China. Degree students (>180 days) must obtain an X1 student visa via COVA and the Chinese Embassy in Maputo.',
    authStat: 'Consular Chain',
    authSub: 'Non-Hague · MINEC + Emb.',
    authRule: 'Mozambique is NOT historically a Hague Apostille member—follow the standard consular legalization chain (Notary, Ministry of Foreign Affairs/MINEC, and Chinese Embassy in Maputo). Confirm current status before notarizing.',
    recogStat: 'CNAQ / MINEDH',
    recogSub: 'Equivalence verification',
    recogName: 'Conselho Nacional de Avaliação da Qualidade do Ensino Superior (CNAQ) & MINEDH',
    recogUrl: 'https://www.cnaq.ac.mz/',
    embassyUrl: 'https://mz.china-embassy.gov.cn/',
    embassyCity: 'Maputo',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and Ordem dos Médicos de Moçambique licensing rules before paying any MBBS tuition deposit.',
    focusTracks: 'Civil & Infrastructure Engineering, Computer Science, Public Health, MBBS, and International Trade',
    preferredUniversities: [
      'chongqing-university',
      'harbin-institute-of-technology',
      'beijing-university-of-posts-and-telecommunications',
      'nanjing-medical-university',
      'northwestern-polytechnical-university',
      'guangzhou-medical-university',
      'southeast-university',
      'tsinghua-university',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'angola',
    countryName: 'Angola',
    regionLabel: 'Southern Africa',
    visaStat: 'Visa Required',
    visaSub: 'X1/X2 via COVA Luanda',
    visaRule: 'Angolan ordinary passport holders require a visa to enter China. Degree students (>180 days) must obtain an X1 student visa via COVA and the Chinese Embassy in Luanda.',
    authStat: 'Hague Apostille',
    authSub: 'MIREX Angola Apostille',
    authRule: 'Angola is a Hague Apostille Convention party alongside mainland China—verify current single-step Apostille processing through Angola’s Ministry of External Relations (MIREX) before finalizing documents.',
    recogStat: 'INAAREES (MESCTI)',
    recogSub: 'SEPE degree recognition',
    recogName: 'INAAREES — Instituto Nacional de Avaliação, Acreditação e Reconhecimento de Estudos do Ensino Superior',
    recogUrl: 'https://www.sepe.gov.ao/',
    embassyUrl: 'https://ao.china-embassy.gov.cn/',
    embassyCity: 'Luanda',
    medicalNote: 'Confirm WDOMS listing (wdoms.org), INAAREES degree recognition via SEPE, and Ordem dos Médicos de Angola rules before studying MBBS.',
    focusTracks: 'Civil & Infrastructure Engineering, Energy, Computer Science, Telecom, MBBS, and Economics',
    preferredUniversities: [
      'chongqing-university',
      'harbin-institute-of-technology',
      'beijing-university-of-posts-and-telecommunications',
      'tsinghua-university',
      'nanjing-medical-university',
      'southeast-university',
      'northwestern-polytechnical-university',
      'shanghai-university-of-finance-and-economics',
    ],
    programs: VERIFIED_CORE_PROGRAMS,
  },
  {
    slug: 'uruguay',
    countryName: 'Uruguay',
    regionLabel: 'South America',
    visaStat: 'X1 Required (>180d)',
    visaSub: '30d unilateral ≠ study',
    visaRule: 'Uruguay qualifies for China’s unilateral 30-day visa-free short-term entry policy, which EXCLUDES formal degree study. Programs >180 days require an X1 visa via COVA.',
    authStat: 'Hague Apostille',
    authSub: 'MRREE Uruguay',
    authRule: 'Both Uruguay and mainland China are Hague Apostille Convention parties. Obtain a single-step Apostille through the Ministry of Foreign Relations (MRREE).',
    recogStat: 'MEC / UdelaR',
    recogSub: 'gub.uy degree revalidation',
    recogName: 'Ministry of Education and Culture (MEC) & Universidad de la República (UdelaR)',
    recogUrl: 'https://www.gub.uy/ministerio-educacion-cultura/',
    embassyUrl: 'https://uy.china-embassy.gov.cn/',
    embassyCity: 'Montevideo',
    medicalNote: 'Confirm WDOMS listing (wdoms.org) and MEC/UdelaR reválida requirements before enrolling in clinical medicine programs.',
    focusTracks: 'International Trade & Economics, Computer Science, Clean Energy, International Relations, and Mandarin',
    preferredUniversities: [
      'tsinghua-university',
      'shanghai-international-studies-university',
      'shanghai-university-of-finance-and-economics',
      'beijing-university-of-posts-and-telecommunications',
      'harbin-institute-of-technology',
      'guangdong-university-of-foreign-studies',
      'wenzhou-kean-university',
      'chongqing-university',
    ],
    programs: VERIFIED_BUSINESS_PROGRAMS,
  },
]

export const WAVE_Q3_GLOBAL_COUNTRY_PROFILES: Record<
  WaveQ3GlobalCountrySlug,
  WaveQ3GlobalCountryProfile
> = Object.fromEntries(
  COUNTRY_SPECS.map((spec) => [spec.slug, buildWaveQ3Profile(spec)]),
) as Record<WaveQ3GlobalCountrySlug, WaveQ3GlobalCountryProfile>

export const WAVE_Q3_GLOBAL_COUNTRY_TRACKS: readonly WaveQ3GlobalCountryProfile[] =
  WAVE_Q3_GLOBAL_COUNTRY_SLUGS.map(
    (slug) => WAVE_Q3_GLOBAL_COUNTRY_PROFILES[slug],
  )

export const WAVE_Q3_GLOBAL_PREFERRED_UNIVERSITIES: Record<
  WaveQ3GlobalCountrySlug,
  readonly string[]
> = Object.fromEntries(
  COUNTRY_SPECS.map((spec) => [spec.slug, spec.preferredUniversities]),
) as Record<WaveQ3GlobalCountrySlug, readonly string[]>

export function getWaveQ3GlobalCountryProfile(
  slug: string,
): WaveQ3GlobalCountryProfile | null {
  return (WAVE_Q3_GLOBAL_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? WAVE_Q3_GLOBAL_COUNTRY_PROFILES[slug as WaveQ3GlobalCountrySlug]
    : null
}
