/**
 * Country-track shard: ASEAN, South Asia, Southern Africa, and GCC/MENA
 * source countries (Laos, Sri Lanka, Zimbabwe, Saudi Arabia).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts. Kept completely
 * dependency-free (no server-only import) so scripts and integrators can load it
 * directly; the integrator widens ALL_COUNTRY_SLUGS and merges
 * MENA_SEA_AF_COUNTRY_PROFILES and MENA_SEA_AF_PREFERRED_UNIVERSITIES.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed or reference) and direct cycle-sensitive questions to official notices.
 */

export const MENA_SEA_AF_COUNTRY_SLUGS = [
  'laos',
  'sri-lanka',
  'zimbabwe',
  'saudi-arabia',
] as const
export type MenaSeaAfCountrySlug = (typeof MENA_SEA_AF_COUNTRY_SLUGS)[number]

export interface MenaSeaAfCountryFaq {
  question: string
  answer: string
}

export interface MenaSeaAfCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface MenaSeaAfVerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel: 'bachelor' | 'master' | 'doctorate' | 'foundation' | 'language' | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface MenaSeaAfCountryProfile {
  slug: MenaSeaAfCountrySlug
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
  officialSources: MenaSeaAfCountryOfficialSource[]
  faqs: MenaSeaAfCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly MenaSeaAfVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: MenaSeaAfCountryOfficialSource[] = [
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

const WDOMS_SOURCE: MenaSeaAfCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: MenaSeaAfCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const LAOS_PROFILE: MenaSeaAfCountryProfile = {
  slug: 'laos',
  countryName: 'Laos',
  metaTitle: 'Study in China from Laos (2027): Yunnan-Guangxi Corridor, CSC & Engineering Guide',
  metaDescription:
    'English-language 2027 guide for Lao applicants: bilateral CSC Type A via MoES Laos and Chinese Embassy in Vientiane, Yunnan-Guangxi Belt and Road universities, English STEM/medical tracks, JW201/JW202/X1 visa steps, and anti-scam checklist.',
  eyebrow: 'ASEAN Country Track · English Only',
  title: 'Laos to China: 2027 Yunnan-Guangxi Belt & Road, CSC & STEM Pathways',
  description:
    'Use China-Laos connectivity to compare Yunnan and Guangxi universities, bilateral CSC Type A nominations through MoES Laos, direct .edu.cn English STEM/MBBS degrees, and Mandarin transition tracks.',
  quickAnswer:
    'Lao applicants mainly enter China through four routes: bilateral CSC Type A scholarships coordinated jointly by the Lao Ministry of Education and Sports (MoES, moes.edu.la) and the Chinese Embassy in Vientiane (la.china-embassy.gov.cn/eng/), direct CSC Type B university nominations on campuschina.org, provincial or Belt and Road scholarships in neighboring Yunnan and Guangxi, and self-funded English-taught degrees or Mandarin programs. Catalog-verified tuition benchmarks along the southwest corridor include Yunnan University Software Engineering at ¥16,000/yr (reference), Guilin University of Electronic Technology AI and Computer Science at ¥17,000/yr (reference), Guilin Medical University Nursing at ¥13,000/yr (reference), Guangxi Medical University MBBS at ¥35,000/yr (confirmed), Chongqing University Civil or Electrical Engineering at ¥25,000/yr (confirmed), and Southwest Jiaotong University Elementary Chinese Language at ¥7,000/semester (confirmed).',
  stats: ['Yunnan / Guangxi', 'CSC Type A & B', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Priority China-Laos corridor',
    'Primary scholarship pathways',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Bilateral / MoES Laos)',
      'Lao UG, Master’s and PhD applicants nominated via MoES Laos and the Chinese Embassy in Vientiane',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (verify current airfare rules in MoES notice)',
      'Check active calls, quotas, and the current Type A Agency Number on moes.edu.la and la.china-embassy.gov.cn/eng/; check CSCA rules on csca.cn for undergrads',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Lao Bachelor and Master’s graduates applying directly to host universities in STEM, rail, energy, or CS',
      'Same CSC package if nominated; $0 submission fee on campuschina.org',
      'Use each host university’s 5-digit Agency Number on .edu.cn and apply within the active Type B slot limit on campuschina.org',
    ],
    [
      '3. Yunnan & Guangxi English STEM / Medical',
      'Lao high-school and university graduates targeting Kunming, Nanning, and Guilin close to the China-Laos corridor',
      'Catalog benchmarks: ¥13,000/yr ref (GLMU Nursing), ¥16,000/yr ref (YNU SE), ¥17,000/yr ref (GUET AI/CS), ¥35,000/yr confirmed (GXMU MBBS)',
      'Check current-cycle fees, provincial scholarship eligibility, and HSK exit requirements directly on university .edu.cn portals',
    ],
    [
      '4. Southwest Engineering & Mandarin Bridge',
      'Applicants preparing for Chinese-taught engineering, rail, or Belt and Road degrees via language study',
      'Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Elementary Chinese), ¥25,000/yr confirmed (CQU Civil/Electrical)',
      'Confirm whether conditional degree admission requires a specific HSK level after 1–2 semesters of Mandarin preparation',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your official Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your passport name, nationality, and birth date match verbatim.',
    'Complete the online China Visa Application form (COVA) at consular.mfa.gov.cn/VISA/ and confirm consular jurisdiction: Vientiane Embassy (la.china-embassy.gov.cn/eng/) or Luang Prabang Consulate-General (luangprabang.china-consulate.gov.cn/).',
    'Print the completed COVA form and confirmation page, then submit your valid Lao passport, original Admission Notice, JW201/JW202, Foreigner Physical Examination Form, and any required cycle documents in person during consular submission hours.',
    'Enter China on an X1 visa for study exceeding 180 days (or X2 for 180 days or less). Never pay unauthorized agents promising expedited visa approval outside official embassy or consulate windows.',
    'Within 30 days of arrival on an X1 visa, register your local address and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Verify all bilateral scholarship calls, local deadlines, and required government nomination letters only on moes.edu.la and la.china-embassy.gov.cn/eng/—not on social media resellers.',
    'Confirm your Type A or Type B Agency Number directly inside campuschina.org or the active official notice; reject any broker selling "guaranteed CSC seats" or charging to submit a free CSC form.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or private transfer agents.',
    'For undergraduate admissions and eligible CSC tracks, verify directly on csca.cn whether the China Scholastic Competency Assessment (CSCA) applies to your cycle.',
    'If targeting Clinical Medicine (MBBS) or health degrees, confirm local licensing and credential recognition requirements with Lao health/education authorities and check WDOMS listing before enrolling.',
    'Retain personal control over your campuschina.org account, .edu.cn application portal credentials, registered email address, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Laos',
      publisher: 'Chinese Embassy in Vientiane',
      url: 'https://la.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Consulate-General of the People’s Republic of China in Luang Prabang',
      publisher: 'Chinese Consulate-General in Luang Prabang',
      url: 'https://luangprabang.china-consulate.gov.cn/',
    },
    {
      title: 'Ministry of Education and Sports of Laos (MoES)',
      publisher: 'Government of the Lao PDR',
      url: 'https://www.moes.edu.la/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Lao students apply for the bilateral Chinese Government Scholarship (CSC Type A)?',
      answer:
        'Bilateral nominations for Lao citizens are coordinated through the Lao Ministry of Education and Sports (moes.edu.la) and the Chinese Embassy in Vientiane (la.china-embassy.gov.cn/eng/), alongside online registration on campuschina.org. Always verify the active cycle’s Agency Number, age limits, and HSK or IELTS requirements in the official notice.',
    },
    {
      question: 'Why are Yunnan and Guangxi universities popular with Lao applicants?',
      answer:
        'Kunming, Nanning, and Guilin offer direct China-Laos geographic connectivity, Belt and Road cooperation ties, lower living costs than Tier-1 coastal hubs, and accessible English-taught programs in Software Engineering, AI, Computer Science, Nursing, and Clinical Medicine. Always verify whether provincial or university scholarships apply to your chosen major.',
    },
    {
      question: 'Which official mission handles Chinese student visas in Laos?',
      answer:
        'Applicants complete the COVA form online at consular.mfa.gov.cn/VISA/, then submit passports and physical documents in person at the Chinese Embassy in Vientiane (la.china-embassy.gov.cn/eng/) or the Consulate-General in Luang Prabang (luangprabang.china-consulate.gov.cn/) based on consular jurisdiction.',
    },
    {
      question: 'Can Lao students study engineering or CS in English in Southwest China?',
      answer:
        'Yes. Catalog-verified English-taught options include Yunnan University Software Engineering (¥16,000/yr reference), Guilin University of Electronic Technology AI and Computer Science (¥17,000/yr reference), Guilin University of Technology CS (¥16,800/yr reference), and Chongqing University Civil or Electrical Engineering (¥25,000/yr confirmed). Check current-cycle fees on .edu.cn.',
    },
    {
      question: 'Do Lao applicants need HSK before entering a Mandarin-bridge pathway?',
      answer:
        'Requirements vary by university. For example, Southwest Jiaotong University’s Elementary Chinese Language Programme (¥7,000/semester confirmed) determines placement via entry test rather than a published entry HSK score, while degree tracks taught in Chinese require HSK certification before matriculation. Verify current rules on .edu.cn.',
    },
  ],
  alertTargetLabel: 'Laos 2027 Yunnan-Guangxi, CSC & Belt-and-Road Updates',
  verifiedPrograms: [
    {
      programSlug: 'gap-wave3-depth-ynu-software-engineering-bachelor-english-bachelor',
      universitySlug: 'yunnan-university',
      programName: 'Software Engineering (English-taught Bachelor)',
      universityName: 'Yunnan University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥16,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave7-ynufe-project-management-master-master',
      universitySlug: 'yunnan-university-of-finance-and-economics',
      programName: 'Project Management (English-taught Master’s Program)',
      universityName: 'Yunnan University of Finance and Economics',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥23,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-gxmu-clinical-medicine-mbbs-2026-bachelor',
      universitySlug: 'guangxi-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Guangxi Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥35,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-mew-scws-glmu-nursing-bachelor-bachelor',
      universitySlug: 'guilin-medical-university',
      programName: 'Nursing',
      universityName: 'Guilin Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥13,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave3-guet-ai-english-bachelor-bachelor',
      universitySlug: 'guilin-university-of-electronic-technology',
      programName: 'Artificial Intelligence (English-taught Bachelor)',
      universityName: 'Guilin University of Electronic Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥17,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-mew-0805-scw-glut-cs-bachelor-english-bachelor',
      universitySlug: 'guilin-university-of-technology',
      programName: 'Computer Science and Technology (English-taught)',
      universityName: 'Guilin University of Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥16,800/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'southwest-jiaotong-university-chinese-language-elementary',
      universitySlug: 'southwest-jiaotong-university',
      programName: 'Elementary Chinese Language Programme',
      universityName: 'Southwest Jiaotong University',
      degreeLevel: 'language',
      teachingLanguage: 'English',
      tuitionNote: '¥7,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'yunnan-university',
    'kunming-university-of-science-and-technology',
    'kunming-medical-university',
    'yunnan-university-of-finance-and-economics',
    'guangxi-university',
    'guangxi-medical-university',
    'guilin-medical-university',
    'guilin-university-of-electronic-technology',
    'guilin-university-of-technology',
    'southwest-jiaotong-university',
    'chongqing-university',
  ],
}

const SRI_LANKA_PROFILE: MenaSeaAfCountryProfile = {
  slug: 'sri-lanka',
  countryName: 'Sri Lanka',
  metaTitle: 'Study in China from Sri Lanka (2027): SLMC MBBS, CSC Bilateral & Engineering Guide',
  metaDescription:
    'English-language 2027 guide for Sri Lankan applicants: Sri Lanka Medical Council (SLMC) recognized degree verification, China MOE English MBBS rules, MoHE bilateral CSC Type A, direct Engineering/CS tracks, COVA/X1 visa steps, and anti-scam checklist.',
  eyebrow: 'South Asia Country Track · English Only',
  title: 'Sri Lanka to China: 2027 SLMC MBBS, Bilateral CSC & Engineering Pathways',
  description:
    'Verify foreign medical degree eligibility directly on the SLMC portal, navigate MoHE Sri Lanka bilateral CSC Type A nominations, and compare catalog-verified English MBBS and Engineering degrees.',
  quickAnswer:
    'Sri Lankan applicants typically apply to China via three main tracks: English-taught Clinical Medicine (MBBS), bilateral CSC Type A scholarships coordinated by Sri Lanka’s Ministry of Higher Education (mohe.gov.lk, foreignscholarships.mohe.gov.lk) and the Chinese Embassy in Colombo (lk.china-embassy.gov.cn/eng/), and direct university CSC Type B or self-funded Engineering/CS degrees. For MBBS, check TWO official records before paying any fee: confirm the institution and exact recognition window on the Sri Lanka Medical Council (SLMC) database at slmc.gov.lk/website/institutions.php (plus WDOMS listing), and verify that the university is authorized by China MOE for English-taught MBBS. Catalog-verified tuition benchmarks include Nanjing Medical University MBBS at ¥30,000/yr (confirmed), Southeast University MBBS at ¥32,800/yr (confirmed), Wenzhou Medical University MBBS at ¥33,000/yr (reference), Xiamen University MBBS at ¥38,000/yr (confirmed), BUPT Computer Science at ¥24,600/yr (confirmed), and BIT Mechanical Engineering at ¥30,000/yr (confirmed).',
  stats: ['SLMC Check', 'CSC Type A & B', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Mandatory MBBS database check',
    'MoHE & direct university routes',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. English-Taught MBBS (SLMC + MOE Verification)',
      'Sri Lankan G.C.E. A/L Bio-stream graduates planning medical practice or licensing in Sri Lanka',
      'Catalog benchmarks: ¥30,000/yr confirmed (NJMU), ¥32,800/yr confirmed (SEU), ¥33,000/yr ref (WMU), ¥38,000/yr confirmed (XMU), ¥42,800/yr confirmed (ZJU)',
      'Verify exact institution name, degree title, and recognition validity window on slmc.gov.lk/website/institutions.php plus WDOMS and current MOE authorization before paying',
    ],
    [
      '2. CSC Type A (Bilateral via MoHE Sri Lanka)',
      'Sri Lankan UG, Master’s and PhD applicants meeting A/L or UGC-recognized degree requirements',
      'Full tuition + dorm + CSC monthly stipend when nominated; $0 CSC portal fee',
      'Apply through both foreignscholarships.mohe.gov.lk (when active) and campuschina.org; confirm the current Type A Agency Number in the official MoHE/embassy notice',
    ],
    [
      '3. CSC Type B (Direct University Nomination)',
      'Sri Lankan Bachelor and Master’s graduates applying to host universities in STEM, AI, or Economics',
      'Same CSC package when nominated; $0 application submission fee on campuschina.org',
      'Check each university’s 5-digit Agency Number on .edu.cn and respect the active Type B slot limit inside campuschina.org',
    ],
    [
      '4. Self-Funded English Engineering & CS',
      'A/L Physical Science or BSc/BEng graduates targeting Beijing, Tianjin, Xiamen, or Harbin',
      'Catalog benchmarks: ¥24,600/yr confirmed (BUPT CS Bachelor), ¥30,000/yr confirmed (BIT Mechanical Bachelor), ¥30,000/yr ref (TJU Electrical Master)',
      'Apply directly on university .edu.cn portals; check CSCA undergraduate requirements on csca.cn and HSK exit rules early',
    ],
  ],
  visaAndJw202Steps: [
    'Obtain your original Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your passport details match exactly.',
    'Complete the online China Visa Application form and document upload via the China Online Visa Processing System (COVA) at consular.mfa.gov.cn/VISA/.',
    'Wait for the online preliminary review status to prompt physical submission, then bring your passport, Admission Notice, JW201/JW202, and financial proof (scholarship letter or bank statements as instructed for self-funded applicants) to the Chinese Embassy Visa Office in Colombo (lk.china-embassy.gov.cn/eng/).',
    'Complete biometric collection on-site if required and collect your X1 visa (study exceeding 180 days) or X2 visa (180 days or less). Avoid unauthorized agents claiming guaranteed visa approvals.',
    'Within 30 days of entering China on an X1 visa, register your local address and apply for a Foreigner’s Residence Permit for Study through the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Check every MBBS offer directly against the Sri Lanka Medical Council (SLMC) Recognized Degree Programmes database at slmc.gov.lk/website/institutions.php—do not trust agent PDFs or verbal claims of "automatic SLMC recognition."',
    'Confirm the medical school is listed in WDOMS (wdoms.org) and authorized by China MOE for English-taught MBBS, and verify internship rules and English-medium delivery in writing on the university’s .edu.cn domain.',
    'Pay application fees, tuition, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn site—never to local agency accounts or personal transfers.',
    'Cross-check bilateral CSC Type A notices exclusively on mohe.gov.lk, foreignscholarships.mohe.gov.lk, lk.china-embassy.gov.cn/eng/, and campuschina.org; reject anyone charging fees to submit a CSC form.',
    'Check undergraduate CSCA assessment requirements directly on csca.cn before locking your application calendar.',
    'Keep personal ownership of your campuschina.org login, .edu.cn application portal password, email account, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Sri Lanka',
      publisher: 'Chinese Embassy in Colombo',
      url: 'https://lk.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Sri Lanka Medical Council (SLMC)',
      publisher: 'Sri Lanka Medical Council',
      url: 'https://slmc.gov.lk/',
    },
    {
      title: 'SLMC Recognised Foreign Degree Programmes Search',
      publisher: 'Sri Lanka Medical Council',
      url: 'https://slmc.gov.lk/website/institutions.php',
    },
    {
      title: 'Ministry of Higher Education — Sri Lanka',
      publisher: 'Government of Sri Lanka',
      url: 'https://mohe.gov.lk/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Sri Lankan students verify whether a Chinese MBBS degree is recognized by SLMC?',
      answer:
        'Use the official Sri Lanka Medical Council (SLMC) search portal at slmc.gov.lk/website/institutions.php and filter by China. Check the exact institution name, degree qualification, and recognition validity timeframe window before applying or paying any deposit, and also confirm WDOMS listing (wdoms.org) and current SLMC licensing exam rules.',
    },
    {
      question: 'How does the bilateral CSC Type A scholarship process work in Sri Lanka?',
      answer:
        'Calls are coordinated jointly by the Ministry of Higher Education (mohe.gov.lk / foreignscholarships.mohe.gov.lk) and the Chinese Embassy in Colombo (lk.china-embassy.gov.cn/eng/). Shortlisted candidates are nominated to the China Scholarship Council; applicants generally must register on both the local MoHE portal and campuschina.org using the Agency Number published in the active official notice.',
    },
    {
      question: 'What financial proof is needed for a Chinese X1 student visa in Colombo?',
      answer:
        'According to Chinese Embassy in Sri Lanka guidance (lk.china-embassy.gov.cn/eng/), scholarship recipients submit official scholarship certification, while self-funded applicants must present recent bank statements showing adequate financial support. Always check the latest Visa Office checklist on COVA (consular.mfa.gov.cn/VISA/) before submitting.',
    },
    {
      question: 'What are catalog-verified tuition benchmarks for English MBBS and Engineering in China?',
      answer:
        'Catalog snapshots include Nanjing Medical University MBBS at ¥30,000/yr (confirmed, 2026-2027), Southeast University MBBS at ¥32,800/yr (confirmed, 2026-2027), Wenzhou Medical University MBBS at ¥33,000/yr (reference, 2026-2027), Xiamen University MBBS at ¥38,000/yr (confirmed, 2027-2028), Zhejiang University MBBS at ¥42,800/yr (confirmed, 2026-2027), BUPT Computer Science at ¥24,600/yr (confirmed, 2026-2027), and BIT Mechanical Engineering at ¥30,000/yr (confirmed, 2027). Always confirm current-cycle fees on .edu.cn.',
    },
    {
      question: 'Do Sri Lankan applicants need an education agent to apply to China?',
      answer:
        'No. Direct university .edu.cn portals, foreignscholarships.mohe.gov.lk, and campuschina.org accept individual applications directly with $0 CSC portal fee. Never pay tuition or seat deposits to a third-party agent’s bank account.',
    },
  ],
  alertTargetLabel: 'Sri Lanka 2027 SLMC MBBS, CSC Bilateral & Engineering Updates',
  verifiedPrograms: [
    {
      programSlug: 'nanjing-medical-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'nanjing-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Nanjing Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn and SLMC)',
    },
    {
      programSlug: 'southeast-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-b',
      universitySlug: 'southeast-university',
      programName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
      universityName: 'Southeast University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn and SLMC)',
    },
    {
      programSlug: 'wenzhou-medical-university-mbbs-bachelor',
      universitySlug: 'wenzhou-medical-university',
      programName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
      universityName: 'Wenzhou Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn and SLMC)',
    },
    {
      programSlug: 'xiamen-university-clinical-medicine-mbbs-bachelor-english',
      universitySlug: 'xiamen-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Xiamen University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥38,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn and SLMC)',
    },
    {
      programSlug: 'zhejiang-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'zhejiang-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥42,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn and SLMC)',
    },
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
      programSlug: 'bit-mechanical-engineering-bachelor-english-beijing',
      universitySlug: 'beijing-institute-of-technology',
      programName: 'Mechanical Engineering',
      universityName: 'Beijing Institute of Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tju-master-953f866b0375',
      universitySlug: 'tianjin-university',
      programName: 'Electrical Engineering',
      universityName: 'Tianjin University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (reference in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'nanjing-medical-university',
    'southeast-university',
    'wenzhou-medical-university',
    'xiamen-university',
    'zhejiang-university',
    'beijing-university-of-posts-and-telecommunications',
    'beijing-institute-of-technology',
    'tianjin-university',
    'harbin-institute-of-technology',
    'jilin-university',
  ],
}

const ZIMBABWE_PROFILE: MenaSeaAfCountryProfile = {
  slug: 'zimbabwe',
  countryName: 'Zimbabwe',
  metaTitle: 'Study in China from Zimbabwe (2027): CSC Type A/B, STEM & MDPCZ Medicine Guide',
  metaDescription:
    'English-language 2027 guide for Zimbabwean applicants: bilateral CSC Type A via MHTEISTD and Chinese Embassy Harare, direct CSC Type B STEM/engineering tracks, MDPCZ foreign medical graduate verification (WDOMS/EPIC), COVA/X1 visa steps, and anti-scam checklist.',
  eyebrow: 'Southern Africa Country Track · English Only',
  title: 'Zimbabwe to China: 2027 CSC Type A/B, STEM & Medicine Pathways',
  description:
    'Compare bilateral CSC Type A nominations through Harare with direct CSC Type B university applications in Civil, Electrical, New Energy, Agriculture, CS, and verify MDPCZ requirements before pursuing Medicine.',
  quickAnswer:
    'Zimbabwean applicants primarily target China through CSC Type A bilateral scholarships (coordinated via Zimbabwe’s Ministry of Higher and Tertiary Education, Innovation, Science and Technology Development at mhtestd.gov.zw and the Chinese Embassy in Harare at zw.china-embassy.gov.cn/eng/), direct CSC Type B university nominations on campuschina.org (strongest for Master’s and PhD in STEM, power, civil, agriculture, and computing), and self-funded English-taught engineering or medical degrees. If pursuing MBBS or Dentistry, verify compliance with the Medical and Dental Practitioners Council of Zimbabwe (MDPCZ, mdpcz.co.zw) before enrolling—including WDOMS listing with licensing-eligibility sponsor note, A-Level science prerequisites, ECFMG/EPIC primary-source verification, and foreign intern/registration assessment rules. Catalog-verified tuition benchmarks include NCEPU New Energy Science at ¥22,000/yr (reference), SCAU Plant Protection Master at ¥26,000/yr (reference), Jilin University Pharmacy at ¥28,000/yr (reference), Ningxia Medical University MBBS at ¥29,800/yr (reference), BUPT Computer Technology Master at ¥32,800/yr (confirmed), HIT Civil or Mechanical Master at ¥34,000/yr (confirmed), and XJTU Electrical Engineering Master at ¥39,000/yr (confirmed).',
  stats: ['CSC Type A & B', 'MDPCZ / EPIC', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Primary funding pathways',
    'Medicine verification rule',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Bilateral / Harare Track)',
      'Zimbabwean UG, Master’s and PhD applicants nominated via MHTEISTD and the Chinese Embassy in Harare',
      'Full tuition + dorm + CSC monthly stipend when awarded; $0 portal fee on campuschina.org',
      'Confirm active calls, interviews, and the current Type A Agency Number on zw.china-embassy.gov.cn/eng/ and mhtestd.gov.zw; check CSCA rules on csca.cn for undergrads',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Zimbabwean Bachelor and Master’s graduates applying directly to universities in Civil, Electrical, CS, Energy, or Agri',
      'Same CSC package when nominated; direct $0 submission on campuschina.org',
      'Use each host university’s 5-digit Agency Number on .edu.cn and apply within the active Type B slot limit in campuschina.org',
    ],
    [
      '3. Self-Funded English STEM, Power & Agri',
      'A-Level or BSc/BEng graduates targeting engineering, energy, agriculture, and computing programs',
      'Catalog benchmarks: ¥22,000/yr ref (NCEPU New Energy), ¥26,000/yr ref (SCAU Plant Protection MS), ¥32,800/yr confirmed (BUPT Computer Tech MS), ¥34,000/yr confirmed (HIT Civil/Mech MS)',
      'Apply directly on university .edu.cn portals; check HSK exit requirements and English-medium confirmation letters before paying deposits',
    ],
    [
      '4. English-Taught Medicine & Pharmacy',
      'Zimbabwean A-Level Chemistry + Biology/Physics/Math students considering MBBS or Pharmacy in China',
      'Catalog benchmarks: ¥28,000/yr ref (JLU Pharmacy), ¥29,800/yr ref (NXMU MBBS), ¥38,000/yr confirmed (XMU MBBS)',
      'Confirm WDOMS listing, sponsor note confirming licensing eligibility, and MDPCZ foreign graduate/EPIC rules at mdpcz.co.zw before paying any tuition',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your official Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your passport name, nationality, and birth date match verbatim.',
    'Complete the online China Visa Application form and upload supporting documents on COVA (consular.mfa.gov.cn/VISA/), selecting Harare, Zimbabwe as your processing location.',
    'Once the online status changes to prompt passport submission, bring your valid Zimbabwean passport (with required remaining validity and blank pages), printed confirmation page, Admission Notice, JW201/JW202 (or DQ form for short-term X2), and photographs to the Visa Section of the Chinese Embassy in Harare (zw.china-embassy.gov.cn/eng/).',
    'Complete on-site biometric fingerprint collection if required (check exemptions on the embassy notice). Avoid third-party fixers claiming expedited X1 approval outside embassy channels.',
    'Within 30 days of entering China on an X1 visa (>180 days), register your address and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Verify bilateral CSC Type A calls, interview notices, and the official Agency Number ONLY on zw.china-embassy.gov.cn/eng/, mhtestd.gov.zw, and campuschina.org—reject any agent claiming to sell "guaranteed CSC Type A slots."',
    'Before committing to any Chinese medical school, check WDOMS (wdoms.org) for a licensing-eligibility sponsor note and verify A-Level prerequisites, EPIC/ECFMG primary-source verification, and Council Registration Assessment rules directly at mdpcz.co.zw.',
    'Pay tuition, application fees, and accommodation deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to local middlemen, WhatsApp recruiters, or personal mobile wallets.',
    'Confirm undergraduate CSCA assessment requirements directly on csca.cn before submitting applications.',
    'Request written confirmation of teaching language (full English vs bilingual), internship language, and HSK graduation criteria directly from the university admissions office on .edu.cn.',
    'Keep personal ownership of your campuschina.org login, .edu.cn application portal account, email address, and original JW201/JW202 documents.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Zimbabwe',
      publisher: 'Chinese Embassy in Harare',
      url: 'https://zw.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Ministry of Higher and Tertiary Education, Innovation, Science and Technology Development',
      publisher: 'Government of Zimbabwe',
      url: 'https://mhtestd.gov.zw/',
    },
    {
      title: 'Medical and Dental Practitioners Council of Zimbabwe (MDPCZ)',
      publisher: 'MDPCZ',
      url: 'https://www.mdpcz.co.zw/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'What is the difference between CSC Type A and Type B for Zimbabwean students?',
      answer:
        'CSC Type A covers bilateral government-to-government nominations coordinated locally via Zimbabwe’s MHTEISTD (mhtestd.gov.zw) and the Chinese Embassy in Harare (zw.china-embassy.gov.cn/eng/). CSC Type B lets you apply directly to a host Chinese university using its unique 5-digit Agency Number on campuschina.org, which is often the fastest route for STEM Master’s and PhD applicants.',
    },
    {
      question: 'What should Zimbabwean MBBS applicants check with MDPCZ before enrolling in China?',
      answer:
        'Check mdpcz.co.zw for current foreign medical graduate guidelines, including O-Level and A-Level science prerequisites, ECFMG/EPIC primary-source credential verification, and the Council Registration Assessment and foreign internship pathway. Also verify on wdoms.org that your medical school carries a sponsor note confirming eligibility for licensing.',
    },
    {
      question: 'Which engineering and science fields in China have catalog-verified English benchmarks?',
      answer:
        'Verified catalog snapshots include NCEPU New Energy Science and Engineering (¥22,000/yr reference, 2026-2027), NCEPU Power Engineering and Engineering Thermophysics Master (¥30,000/yr reference, 2026-2027), SCAU Plant Protection Master (¥26,000/yr reference, 2026-2027), BUPT Computer Technology Master (¥32,800/yr confirmed, 2026-2027), HIT Civil and Mechanical Engineering Master (¥34,000/yr confirmed, 2026-2027), and XJTU Electrical Engineering Master (¥39,000/yr confirmed, 2027).',
    },
    {
      question: 'How do Zimbabwean students apply for a Chinese X1 visa in Harare?',
      answer:
        'First complete the online COVA form and upload your documents at consular.mfa.gov.cn/VISA/ choosing Harare as the processing office. Once prompted to submit your passport, visit the Chinese Embassy Visa Section in Harare (zw.china-embassy.gov.cn/eng/) with your original Admission Notice, JW201/JW202 form, passport, and photographs for final review and biometric collection.',
    },
    {
      question: 'Do I need to pay an agent to submit a CSC scholarship or university application?',
      answer:
        'No. Both campuschina.org and direct university .edu.cn portals accept individual submissions directly, with $0 CSC agency markup. Always send legitimate application or tuition fees directly to official .edu.cn institutional accounts.',
    },
  ],
  alertTargetLabel: 'Zimbabwe 2027 CSC Type A/B, STEM & MDPCZ Medicine Updates',
  verifiedPrograms: [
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
      programSlug: 'harbin-institute-of-technology-mechanical-engineering-master',
      universitySlug: 'harbin-institute-of-technology',
      programName: 'Mechanical Engineering',
      universityName: 'Harbin Institute of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-mew-nss-ncepu-new-energy-science-engineering-bachelor-bachelor',
      universitySlug: 'north-china-electric-power-university',
      programName: 'New Energy Science and Engineering',
      universityName: 'North China Electric Power University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥22,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-mew-nss-ncepu-power-engineering-thermophysics-master-master',
      universitySlug: 'north-china-electric-power-university',
      programName: 'Power Engineering and Engineering Thermophysics',
      universityName: 'North China Electric Power University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-mew-csw-scau-plant-protection-professional-master-master',
      universitySlug: 'south-china-agricultural-university',
      programName: 'Plant Protection (Professional Master’s)',
      universityName: 'South China Agricultural University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥26,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'xjtu-electrical-engineering-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Electrical Engineering',
      universityName: 'Xi’an Jiaotong University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave8-jlu-pharmacy-bachelor-bachelor',
      universitySlug: 'jilin-university',
      programName: 'Pharmacy (Bachelor’s Program)',
      universityName: 'Jilin University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥28,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-mew-nnw-nxmu-mbbs-english-bachelor-bachelor',
      universitySlug: 'ningxia-medical-university',
      programName: 'Clinical Medicine (MBBS, English-taught)',
      universityName: 'Ningxia Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥29,800/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn and MDPCZ)',
    },
  ],
  preferredUniversitySlugs: [
    'harbin-institute-of-technology',
    'xian-jiaotong-university',
    'north-china-electric-power-university',
    'beijing-university-of-posts-and-telecommunications',
    'china-agricultural-university',
    'south-china-agricultural-university',
    'china-university-of-mining-and-technology-beijing',
    'huazhong-university-of-science-and-technology',
    'jilin-university',
    'xiamen-university',
    'guangzhou-medical-university',
  ],
}

const SAUDI_ARABIA_PROFILE: MenaSeaAfCountryProfile = {
  slug: 'saudi-arabia',
  countryName: 'Saudi Arabia',
  metaTitle: 'Study in China from Saudi Arabia (2027): STEM, Energy, AI, Mandarin & Safeer Guide',
  metaDescription:
    'English-language 2027 guide for Saudi applicants: Saudi MoE Safeer degree recognition check, top Chinese AI/Energy/Petroleum/Nuclear/CS universities, Mandarin tracks, CSC & self-funded routes, CVASC Riyadh X1 visa steps, and anti-scam checklist.',
  eyebrow: 'GCC / MENA Country Track · English Only',
  title: 'Saudi Arabia to China: 2027 AI, Energy, Engineering, Mandarin & CSC Pathways',
  description:
    'Align China degree choices with Saudi MoE Safeer equivalency rules, compare top C9 and specialized Energy/Petroleum/AI programs, add Mandarin study tracks, and navigate CVASC Riyadh visa processing.',
  quickAnswer:
    'Saudi applicants increasingly choose China for Vision 2030-aligned fields—AI, Data Science, Computer Science, Renewable Energy, Energy Storage, Petroleum/Chemical Engineering, Nuclear Engineering, and Mandarin Chinese—through either self-funded admission at top research universities, bilateral CSC Type A (sa.china-embassy.gov.cn/eng/) or direct Type B nominations on campuschina.org, or Saudi Ministry of Education scholarship channels. Before enrolling in any degree program, check whether the specific Chinese university and major are currently approved for degree equivalency and sponsorship on the Saudi Ministry of Education / Safeer platform (moe.gov.sa / safeer2.moe.gov.sa)—and verify medical/health credentials via SCFHS (scfhs.org.sa) if pursuing healthcare. Catalog-verified tuition benchmarks include SWPU Petroleum and Natural Gas Engineering Master at ¥20,000/yr (reference), CUP-East China Chemical Engineering Master at ¥24,000/yr (reference), CUP-Beijing Petroleum Engineering Bachelor at ¥25,000/yr (reference), Tianjin University Energy Storage Master at ¥30,000/yr (reference), Tsinghua SIGS AI, Data Science, and Sustainable Energy Masters at ¥33,000/yr (confirmed), XJTU Nuclear Science Master at ¥39,000/yr (confirmed), Peking University CS Master at ¥50,000/yr (reference), and Tsinghua Chinese Language Program at ¥12,600/semester (confirmed).',
  stats: ['Safeer Check', 'AI / Energy / CS', 'CVASC Riyadh', '$0 Portal Fee'],
  statLabels: [
    'Saudi MoE equivalency check',
    'Top Vision 2030-aligned majors',
    'Official visa center (X1/X2)',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. Top Research & AI / Data Science (Self-Funded)',
      'Saudi graduates targeting flagship C9 and tech universities for Master’s, PhD, or CS/AI degrees',
      'Catalog benchmarks: ¥33,000/yr confirmed (Tsinghua SIGS AI / Data Science), ¥50,000/yr ref (PKU CS Master)',
      'Confirm the specific university and degree format are recognized on moe.gov.sa / safeer2.moe.gov.sa before paying tuition; apply directly on .edu.cn',
    ],
    [
      '2. Energy, Petroleum, Chemical & Nuclear Engineering',
      'Saudi STEM students targeting oil & gas, petrochemicals, renewables, energy storage, or nuclear engineering',
      'Catalog benchmarks: ¥20,000/yr ref (SWPU Petroleum MS), ¥24,000/yr ref (UPC Chemical MS), ¥25,000/yr ref (CUP-B Petroleum BS), ¥30,000/yr ref (TJU Energy Storage MS), ¥39,000/yr confirmed (XJTU Nuclear MS)',
      'Verify full English-medium delivery, lab thesis language, and current Saudi MoE equivalency eligibility before enrollment',
    ],
    [
      '3. CSC Type A / Type B Scholarships',
      'Saudi applicants seeking Chinese Government Scholarship coverage alongside or outside Saudi sponsorship',
      'Full tuition + dorm + CSC monthly stipend when awarded; $0 portal fee on campuschina.org',
      'Check sa.china-embassy.gov.cn/eng/ and Saudi Cultural Office guidance for active Type A Agency Number rules; Type B uses each university’s 5-digit code',
    ],
    [
      '4. Mandarin Chinese Language Track',
      'Saudi professionals or students adding Mandarin for bilateral trade, mega-projects, or degree preparation',
      'Catalog benchmark: ¥12,600/semester confirmed (Tsinghua Chinese Language Program, ~18 weeks, self-funded; SWJTU Elementary Chinese ¥7,000/semester confirmed)',
      'Short-term study (<=180 days) typically uses an X2 visa; confirm exact intake dates and refund rules on .edu.cn',
    ],
  ],
  visaAndJw202Steps: [
    'Obtain your original Admission Notice and Form JW201 (scholarship) or JW202 (self-funded) from the Chinese university and verify that your passport details match exactly.',
    'Complete the online China Visa Application form on COVA (consular.mfa.gov.cn/VISA/), print the full form, and check appointment and document rules for the Chinese Visa Application Service Center (CVASC) in Riyadh at bio.visaforchina.cn/RUH3_EN/.',
    'Ordinary passport holders in Saudi Arabia submit applications through the official CVASC (not directly at the embassy counter). Prepare your valid passport (at least 6 months remaining validity), printed COVA form, compliant photo, Admission Notice, JW201/JW202, and proof of legal residence if applying as a non-Saudi resident.',
    'Attend your CVASC submission appointment for document intake and biometric fingerprint collection if required. Collect your X1 visa (>180 days) or X2 visa (<=180 days).',
    'Within 30 days of entering China on an X1 visa, register your local residence and apply for a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Always verify that your target Chinese university and exact program modality are eligible for Saudi degree equivalency on the Ministry of Education / Safeer platform (moe.gov.sa / safeer2.moe.gov.sa) before paying any deposit.',
    'If pursuing Medicine, Dentistry, Pharmacy, or allied health degrees, verify current accreditation and licensing rules with the Saudi Commission for Health Specialties (scfhs.org.sa) in advance.',
    'Submit ordinary-passport visa applications ONLY via COVA (consular.mfa.gov.cn/VISA/) and the official Chinese Visa Application Service Center (bio.visaforchina.cn/RUH3_EN/)—ignore unofficial brokers promising "embassy bypass" visas.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn site—never to third-party agency or personal accounts.',
    'Verify CSC Type A announcements directly on sa.china-embassy.gov.cn/eng/ and campuschina.org, and check undergraduate CSCA assessment rules on csca.cn.',
    'Retain full personal ownership of your .edu.cn portal login, campuschina.org account, Safeer profile, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Saudi Arabia',
      publisher: 'Chinese Embassy in Riyadh',
      url: 'https://sa.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Chinese Visa Application Service Center (CVASC) — Riyadh',
      publisher: 'CVASC / VisaforChina',
      url: 'https://bio.visaforchina.cn/RUH3_EN/',
    },
    {
      title: 'Ministry of Education of Saudi Arabia (Safeer & Equivalency)',
      publisher: 'Kingdom of Saudi Arabia',
      url: 'https://www.moe.gov.sa/',
    },
    {
      title: 'Saudi Commission for Health Specialties (SCFHS)',
      publisher: 'SCFHS',
      url: 'https://scfhs.org.sa/',
    },
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Saudi students verify if a Chinese university is recognized for degree equivalency?',
      answer:
        'Check the Saudi Ministry of Education portal (moe.gov.sa) and the Safeer system (safeer2.moe.gov.sa) before enrolling, as recognized university lists and scholarship rules can update dynamically. For medical or health degrees, also verify credential recognition with the Saudi Commission for Health Specialties (scfhs.org.sa).',
    },
    {
      question: 'Which Chinese universities and majors align best with Vision 2030 priorities?',
      answer:
        'Catalog-verified English-taught options include Tsinghua University SIGS for AI, Data Science, and Sustainable & Renewable Energy Technology (¥33,000/yr confirmed, 2027-2028), Peking University for Computer Science Master’s (¥50,000/yr reference), Tianjin University for Energy Storage Science Master’s (¥30,000/yr reference, 2027-2028), Xi’an Jiaotong University for Nuclear Science Master’s (¥39,000/yr confirmed, 2027), China University of Petroleum (Beijing) for Petroleum Engineering Bachelor’s (¥25,000/yr reference), China University of Petroleum (East China) for Chemical Engineering Master’s (¥24,000/yr reference), and Southwest Petroleum University for Petroleum and Natural Gas Engineering Master’s (¥20,000/yr reference).',
    },
    {
      question: 'Can Saudi students take a Mandarin Chinese language semester at a top Chinese university?',
      answer:
        'Yes. For example, Tsinghua University offers an approximately 18-week Chinese Language Program listed at ¥12,600/semester (confirmed, self-funded, 2026-2027), and Southwest Jiaotong University lists an Elementary Chinese Language Programme at ¥7,000/semester (confirmed, 2026-2027). Programs up to 180 days generally use an X2 visa.',
    },
    {
      question: 'Where do ordinary passport holders in Saudi Arabia submit Chinese student visa applications?',
      answer:
        'After completing the online COVA form at consular.mfa.gov.cn/VISA/, ordinary passport holders in Saudi Arabia submit physical documents and biometrics through the Chinese Visa Application Service Center (CVASC) in Riyadh (bio.visaforchina.cn/RUH3_EN/) rather than directly at the embassy counter. Verify current hours and jurisdiction before visiting.',
    },
    {
      question: 'Can Saudi applicants combine self-funded admission with CSC scholarships?',
      answer:
        'You can explore CSC Type A via sa.china-embassy.gov.cn/eng/ and Saudi Cultural Office guidance, or apply directly to participating universities under CSC Type B on campuschina.org ($0 submission fee). Always check whether your target program accepts CSC funding—some language or executive tracks are strictly self-funded.',
    },
  ],
  alertTargetLabel: 'Saudi Arabia 2027 AI, Energy, Mandarin, Safeer & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'tsinghua-sigs-085400-03-master',
      universitySlug: 'tsinghua-university',
      programName: 'Artificial Intelligence',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; Tsinghua SIGS; verify current cycle on .edu.cn and Safeer)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-13-master',
      universitySlug: 'tsinghua-university',
      programName: 'Data Science and Information Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; Tsinghua SIGS; verify current cycle on .edu.cn and Safeer)',
    },
    {
      programSlug: 'tsinghua-sigs-085600-02-master',
      universitySlug: 'tsinghua-university',
      programName: 'Sustainable and Renewable Energy Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; Tsinghua SIGS; verify current cycle on .edu.cn and Safeer)',
    },
    {
      programSlug: 'tsinghua-university-chinese-language-program-language',
      universitySlug: 'tsinghua-university',
      programName: 'Chinese Language Program',
      universityName: 'Tsinghua University',
      degreeLevel: 'language',
      teachingLanguage: 'English',
      tuitionNote: '¥12,600/semester (confirmed in catalog, 2026-2027; self-funded; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-pku-depth-cs-master-english-master',
      universitySlug: 'peking-university',
      programName: 'Computer Science and Technology (English-taught Master’s)',
      universityName: 'Peking University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥50,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn and Safeer)',
    },
    {
      programSlug: 'gap-wave5-depth-cupb-petroleum-engineering-bachelor-english-bachelor',
      universitySlug: 'china-university-of-petroleum-beijing',
      programName: 'Petroleum Engineering (English-taught Bachelor)',
      universityName: 'China University of Petroleum (Beijing)',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥25,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn and Safeer)',
    },
    {
      programSlug: 'gap-prog-mew-ne-upc-chemical-engineering-master-en-master',
      universitySlug: 'china-university-of-petroleum-east-china',
      programName: 'Chemical Engineering and Technology',
      universityName: 'China University of Petroleum (East China)',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥24,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn and Safeer)',
    },
    {
      programSlug: 'gap-wave4-swpu-m-petroleum-and-natural-gas-engineering-master',
      universitySlug: 'southwest-petroleum-university',
      programName: 'Petroleum and Natural Gas Engineering',
      universityName: 'Southwest Petroleum University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (reference in catalog, 2026-2027; verify current cycle on .edu.cn and Safeer)',
    },
    {
      programSlug: 'tju-master-5de5ed21eb7d',
      universitySlug: 'tianjin-university',
      programName: 'Energy Storage Science and Engineering',
      universityName: 'Tianjin University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (reference in catalog, 2027-2028; verify current cycle on .edu.cn and Safeer)',
    },
    {
      programSlug: 'xjtu-nuclear-science-and-technology-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Nuclear Science and Technology',
      universityName: 'Xi’an Jiaotong University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn and Safeer)',
    },
  ],
  preferredUniversitySlugs: [
    'tsinghua-university',
    'peking-university',
    'shanghai-jiao-tong-university',
    'zhejiang-university',
    'tianjin-university',
    'xian-jiaotong-university',
    'china-university-of-petroleum-beijing',
    'china-university-of-petroleum-east-china',
    'southwest-petroleum-university',
    'beijing-language-and-culture-university',
    'harbin-institute-of-technology',
  ],
}

export const MENA_SEA_AF_COUNTRY_PROFILES: Record<
  MenaSeaAfCountrySlug,
  MenaSeaAfCountryProfile
> = {
  laos: LAOS_PROFILE,
  'sri-lanka': SRI_LANKA_PROFILE,
  zimbabwe: ZIMBABWE_PROFILE,
  'saudi-arabia': SAUDI_ARABIA_PROFILE,
}

export const MENA_SEA_AF_COUNTRY_TRACKS: readonly MenaSeaAfCountryProfile[] =
  MENA_SEA_AF_COUNTRY_SLUGS.map((slug) => MENA_SEA_AF_COUNTRY_PROFILES[slug])

export const MENA_SEA_AF_PREFERRED_UNIVERSITIES: Record<
  MenaSeaAfCountrySlug,
  readonly string[]
> = {
  laos: LAOS_PROFILE.preferredUniversitySlugs,
  'sri-lanka': SRI_LANKA_PROFILE.preferredUniversitySlugs,
  zimbabwe: ZIMBABWE_PROFILE.preferredUniversitySlugs,
  'saudi-arabia': SAUDI_ARABIA_PROFILE.preferredUniversitySlugs,
}

export function getMenaSeaAfCountryProfile(
  slug: string,
): MenaSeaAfCountryProfile | null {
  return (MENA_SEA_AF_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? MENA_SEA_AF_COUNTRY_PROFILES[slug as MenaSeaAfCountrySlug]
    : null
}
