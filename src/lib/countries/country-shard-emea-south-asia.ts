/**
 * Country-track shard: South Asia, North Africa, ASEAN, and Northeast Asia
 * source countries (India, Morocco, Cambodia, Mongolia).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts. Kept completely
 * dependency-free (no server-only import) so scripts and integrators can load it
 * directly; the integrator widens ALL_COUNTRY_SLUGS and merges
 * EMEA_SOUTH_ASIA_COUNTRY_PROFILES and EMEA_SOUTH_ASIA_PREFERRED_UNIVERSITIES.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed or reference) and direct cycle-sensitive questions to official notices.
 */

export const EMEA_SOUTH_ASIA_COUNTRY_SLUGS = [
  'india',
  'morocco',
  'cambodia',
  'mongolia',
] as const
export type EmeaSouthAsiaCountrySlug = (typeof EMEA_SOUTH_ASIA_COUNTRY_SLUGS)[number]

export interface EmeaSouthAsiaCountryFaq {
  question: string
  answer: string
}

export interface EmeaSouthAsiaCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface EmeaSouthAsiaVerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel: 'bachelor' | 'master' | 'doctorate' | 'foundation' | 'language' | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface EmeaSouthAsiaCountryProfile {
  slug: EmeaSouthAsiaCountrySlug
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
  officialSources: EmeaSouthAsiaCountryOfficialSource[]
  faqs: EmeaSouthAsiaCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly EmeaSouthAsiaVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: EmeaSouthAsiaCountryOfficialSource[] = [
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

const WDOMS_SOURCE: EmeaSouthAsiaCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: EmeaSouthAsiaCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const INDIA_PROFILE: EmeaSouthAsiaCountryProfile = {
  slug: 'india',
  countryName: 'India',
  metaTitle: 'Study in China from India (2027): MBBS, NMC FMGL 2021, CSC & STEM Guide',
  metaDescription:
    'English-language 2027 guide for Indian applicants: NMC FMGL Regulations 2021, China MOE 45-school English MBBS whitelist reminder, CSC Type A/B, Computer Science & Engineering tracks, JW202/X1 visa steps, and anti-scam rules.',
  eyebrow: 'South Asia Country Track · English Only',
  title: 'India to China: 2027 MBBS (NMC FMGL 2021), CSC & STEM Pathways',
  description:
    'Navigate China MOE English-taught MBBS compliance under NMC FMGL Regulations 2021, compare CSC Type A/B routes, and explore direct .edu.cn Computer Science and Engineering degrees.',
  quickAnswer:
    'Indian applicants pursue China mainly through English-taught MBBS and STEM degrees or CSC scholarships. For MBBS, confirm two non-negotiable rules before paying any deposit: the university must appear on China MOE’s 45-school English-MBBS whitelist (unlisted schools cannot teach MBBS in English or bilingually), and the program must satisfy India’s NMC FMGL Regulations 2021 (minimum 54 months coursework, 12-month internship at the same institution, English medium, WDOMS listing, and local licensing eligibility in China, plus NEET qualification). Outside medicine, applicants use CSC Type A (bilateral via in.china-embassy.gov.cn), CSC Type B (direct Master’s/PhD nominations on campuschina.org), or self-funded Engineering/CS tracks. Catalog-verified tuition benchmarks include Nanjing Medical University MBBS at ¥30,000/yr (confirmed), Southeast University MBBS at ¥32,800/yr (confirmed), Xiamen University MBBS at ¥38,000/yr (confirmed), and BUPT Computer Science at ¥24,600/yr (confirmed).',
  stats: ['NMC FMGL 2021', '45 MOE Schools', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Mandatory India MBBS rulebook',
    'MOE English MBBS whitelist cap',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. English-Taught MBBS (MOE Whitelist + NMC FMGL)',
      'NEET-qualified Indian 10+2 PCB graduates verifying full FMGL 2021 compliance',
      'Catalog benchmarks: ¥30,000/yr confirmed (NJMU), ¥32,800/yr confirmed (SEU), ¥33,000/yr ref (WMU), ¥38,000/yr confirmed (XMU)',
      'Confirm the school is on the current MOE 45-university English MBBS list and satisfies NMC FMGL 2021 (54 mo + 12 mo China internship + licensing eligibility)',
    ],
    [
      '2. CSC Type A (Bilateral / Embassy Track)',
      'Indian UG, Master’s and PhD candidates applying via official bilateral channels (Agency No. 3561)',
      'Full tuition + dorm + national CSC monthly stipend (¥2,500 UG / ¥3,000 MS / ¥3,500 PhD)',
      'Verify annual calls only on in.china-embassy.gov.cn/eng/ and campuschina.org; undergrad CSC applicants must check CSCA exam rules on csca.cn',
    ],
    [
      '3. CSC Type B (Direct University Nomination)',
      'Indian Bachelor and Master’s graduates applying for Master’s or PhD in STEM, AI, or Economics',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm the university’s 5-digit Agency Number on .edu.cn and respect the active Type B slot limit in campuschina.org',
    ],
    [
      '4. Self-Funded English CS & Engineering',
      'Indian CBSE/ISC/state-board or engineering graduates targeting tech hubs in Beijing, Nanjing, Hangzhou',
      'Catalog benchmarks: ¥24,600/yr confirmed (BUPT CS Bachelor), ¥30,000/yr confirmed (BIT Mechanical Bachelor); confirm current cycle on .edu.cn',
      'Apply directly on university .edu.cn portals; check HSK 4 exit rule for bachelor degrees and CSCA subject rules early',
    ],
  ],
  visaAndJw202Steps: [
    'Obtain your original Admission Notice and JW201 (scholarship) or JW202 (self-funded) form from the Chinese university and verify that your passport name, nationality, and birth date match exactly.',
    'Complete the online China Visa Application form (COVA) at consular.mfa.gov.cn/VISA/ and check current jurisdiction, appointment, and biometric instructions via the Chinese Embassy in India (in.china-embassy.gov.cn/eng/) and designated CVASC centers.',
    'Prepare your valid Indian passport, original Admission Notice, JW201/JW202, Foreigner Physical Examination Form, and any supplementary academic or NEET/non-criminal documents required for the current cycle.',
    'Submit directly through official embassy/consular or CVASC channels—never hand your passport or pay extra fees to an unauthorized middleman claiming fast-track X1 approval.',
    'Within 30 days of entering China on an X1 visa (>180 days), register your local address and apply for a Foreigner’s Residence Permit for Study at the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Cross-check any MBBS offer against China MOE’s 45-school English-taught MBBS whitelist (advised by the Embassy of India in Beijing at indianembassybeijing.gov.in). Unlisted universities are prohibited from teaching MBBS in English or bilingually.',
    'Verify every clause of India’s NMC Foreign Medical Graduate Licentiate (FMGL) Regulations 2021 (nmc.org.in)—including 54 months coursework, 12-month internship at the same foreign institution, English medium, WDOMS listing, and eligibility to register for practice in China—before paying any seat fee.',
    'Pay tuition, application fees, and dorm deposits ONLY to the institutional bank account published on an official .edu.cn domain—never to Indian consultancy accounts, personal UPI IDs, or private escrow wallets.',
    'Reject any consultant promising "NEET-exempt MBBS in China," "guaranteed NMC approval without Chinese licensing," or "backdoor CSC Type A seats."',
    'Confirm whether your undergraduate admission or CSC Type A application requires China Scholastic Competency Assessment (CSCA) scores at csca.cn.',
    'Keep full personal ownership of your campuschina.org and .edu.cn portal logins, email address, and original JW201/JW202 documents.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of India, Beijing — Education & MBBS Advisories',
      publisher: 'Embassy of India in China',
      url: 'https://www.indianembassybeijing.gov.in/',
    },
    {
      title: 'Embassy of the People’s Republic of China in India',
      publisher: 'Chinese Embassy in New Delhi',
      url: 'http://in.china-embassy.gov.cn/eng/',
    },
    {
      title: 'National Medical Commission (NMC) — FMGL Regulations 2021',
      publisher: 'National Medical Commission of India',
      url: 'https://www.nmc.org.in/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'What does NMC FMGL Regulations 2021 require for Indian MBBS students in China?',
      answer:
        'Under NMC FMGL Regulations 2021 (nmc.org.in), foreign medical graduates must complete at least 54 months of medical education plus a 12-month internship at the same foreign medical institution, study entirely in English, hold valid NEET qualification, and be eligible for a license to practice medicine in China at par with local citizens before sitting India’s FMGE/NExT exam.',
    },
    {
      question: 'Why does the Embassy of India warn about China MOE’s 45-university English MBBS list?',
      answer:
        'China’s Ministry of Education restricts English-taught undergraduate Clinical Medicine (MBBS) to a strictly approved list (historically 45 universities). As the Embassy of India in Beijing (indianembassybeijing.gov.in) advises, unlisted universities are prohibited from teaching MBBS in English or bilingually.',
    },
    {
      question: 'Can Indian students get a CSC scholarship for MBBS or Engineering in China?',
      answer:
        'Yes, bilateral CSC Type A tracks (Agency Number 3561 via the Chinese Embassy in India and campuschina.org) and direct CSC Type B university tracks (primarily Master’s and PhD, plus eligible undergrads) open annually. Check in.china-embassy.gov.cn/eng/ and csca.cn for current-cycle eligibility and deadlines.',
    },
    {
      question: 'What are catalog-verified tuition benchmarks for English MBBS and CS in China?',
      answer:
        'In our catalog, verified English-taught benchmarks include Nanjing Medical University MBBS at ¥30,000/yr (confirmed), Southeast University MBBS at ¥32,800/yr (confirmed), Wenzhou Medical University MBBS at ¥33,000/yr (reference), Xiamen University MBBS at ¥38,000/yr (confirmed), Zhejiang University MBBS at ¥42,800/yr (confirmed), and BUPT Computer Science at ¥24,600/yr (confirmed). Always verify current-cycle fees on .edu.cn.',
    },
    {
      question: 'Do I need an Indian education consultant to apply to Chinese universities?',
      answer:
        'No. Direct .edu.cn university admissions portals and campuschina.org accept individual applications directly, and CSC submissions carry $0 agency fee. Never wire tuition or deposits to a consultant’s personal or company bank account.',
    },
  ],
  alertTargetLabel: 'India 2027 MBBS (NMC/MOE), CSC & STEM Updates',
  verifiedPrograms: [
    {
      programSlug: 'nanjing-medical-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'nanjing-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Nanjing Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'southeast-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-b',
      universitySlug: 'southeast-university',
      programName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
      universityName: 'Southeast University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥32,800/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'wenzhou-medical-university-mbbs-bachelor',
      universitySlug: 'wenzhou-medical-university',
      programName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
      universityName: 'Wenzhou Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-clinical-medicine-mbbs-bachelor-english',
      universitySlug: 'xiamen-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Xiamen University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥38,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'zhejiang-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥42,800/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'bupt-computer-science-and-technology-bachelor-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'Computer Science and Technology',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥24,600/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'bit-mechanical-engineering-bachelor-english-beijing',
      universitySlug: 'beijing-institute-of-technology',
      programName: 'Mechanical Engineering',
      universityName: 'Beijing Institute of Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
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
    'harbin-medical-university',
  ],
}

const MOROCCO_PROFILE: EmeaSouthAsiaCountryProfile = {
  slug: 'morocco',
  countryName: 'Morocco',
  metaTitle: 'Study in China from Morocco (2027): CSC Type A/B, STEM & X1 Visa Guide',
  metaDescription:
    'English-language 2027 guide for Moroccan applicants: CSC Type A bilateral track via MESRSI MaBourse, CSC Type B direct university nominations, Engineering/AI/CS degrees, JW202/X1 visa steps, and anti-scam rules.',
  eyebrow: 'North Africa Country Track · English Only',
  title: 'Morocco to China: 2027 CSC Type A/B, STEM & Direct Admissions',
  description:
    'Compare dual-portal CSC Type A nominations through MESRSI MaBourse, direct CSC Type B graduate nominations, and English-taught Engineering, AI, and Computer Science programs across China.',
  quickAnswer:
    'Moroccan applicants typically pursue China via four channels: CSC Type A (the bilateral track requiring dual submission through Morocco’s MESRSI MaBourse portal at mabourse.enssup.gov.ma and campuschina.org in coordination with the Chinese Embassy in Rabat), CSC Type B (direct application to a Chinese university holding a 5-digit CSC agency number on campuschina.org, especially strong for Master’s and PhD), provincial/university tuition waivers, and self-funded English-taught Engineering, AI, and Computer Science degrees. Deadlines, seat allocations, and dossier rules change each cycle, so follow only mabourse.enssup.gov.ma, enssup.gov.ma, and ma.china-embassy.gov.cn. Catalog-verified tuition benchmarks include Hangzhou Dianzi University AI and Computer Science Bachelors at ¥20,000/yr (confirmed), Zhejiang University of Technology Chemical Engineering Master at ¥24,800/yr (confirmed), Chongqing University Civil Engineering Bachelor at ¥25,000/yr (confirmed), and Xi’an Jiaotong University Electrical Engineering Master at ¥39,000/yr (confirmed).',
  stats: ['Type A + B', 'MaBourse + CSC', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'CSC channels open to Moroccans',
    'Dual Type A submission portals',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (MESRSI MaBourse + Embassy)',
      'Moroccan Baccalauréat, Licence, and Master’s graduates nominated through official bilateral calls',
      'Full tuition + dorm + national CSC monthly stipend (¥2,500 UG / ¥3,000 MS / ¥3,500 PhD)',
      'Submit on both campuschina.org and mabourse.enssup.gov.ma per annual MESRSI notices; no agency controls bilateral quotas',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Moroccan engineering and science graduates targeting Master’s or PhD research',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm the university’s 5-digit Agency Number on .edu.cn and respect the active Type B slot limit in campuschina.org',
    ],
    [
      '3. Self-Funded English STEM, AI & CS',
      'Applicants with strong math/physics records choosing English-medium engineering in China',
      'Catalog benchmarks: ¥20,000/yr confirmed (HDU AI/CS), ¥24,800/yr confirmed (ZJUT ChemEng MS), ¥25,000/yr confirmed (CQU Civil/EE)',
      'Apply concurrently across multiple .edu.cn portals; verify HSK 4 exit rule for bachelor degrees and CSCA exam rules on csca.cn',
    ],
    [
      '4. Chinese Language Year + Degree Track',
      'Moroccan high-school or university graduates building HSK 4–5 before Chinese-taught degrees',
      'Tuition varies by host city and university; check current-cycle language-year schedule on .edu.cn',
      'Confirm whether the host university offers conditional progression to Civil, Mechanical, Architecture, or Business tracks after HSK 4/5',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your official Admission Notice and JW201 (scholarship) or JW202 (self-funded) form from the Chinese university; check that your Latin-script passport spelling, nationality, and birth date match character-for-character.',
    'Complete the online China Visa Application form (COVA) via consular.mfa.gov.cn/VISA/ and review current document, appointment, and biometric rules published by the Chinese Embassy in Morocco (ma.china-embassy.gov.cn).',
    'Prepare your valid Moroccan passport, original Admission Notice, JW201/JW202, Foreigner Physical Examination Form, and any legalized/translated academic or non-criminal records requested.',
    'Submit directly through official embassy/consular or authorized visa center channels and retain copies of all originals; pay only published visa fees.',
    'Within 30 days of entering China on an X1 visa (>180 days), register your local accommodation and convert to a Foreigner’s Residence Permit for Study at the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'For CSC Type A, never pay any intermediary to "submit" or "boost" your file—official bilateral selection runs exclusively through MESRSI MaBourse (mabourse.enssup.gov.ma), campuschina.org, and the Chinese Embassy in Rabat.',
    'Wire application fees, tuition, and dorm deposits ONLY to the institutional bank account published on an official .edu.cn domain—never to personal bank accounts, cash-transfer agents, or private brokers.',
    'Verify any French-to-English or Arabic-to-English notarized translation requirements directly on the host university’s .edu.cn admissions page before paying third-party translation markups.',
    'Confirm degree equivalence and professional recognition rules with Morocco’s Ministry of Higher Education (enssup.gov.ma) before committing to specialized regulated fields such as Medicine or Architecture.',
    'Keep full personal ownership of your campuschina.org, MaBourse, and .edu.cn account passwords and registered email address.',
    'Only enter China for long-term degree study (>180 days) on an X1 visa backed by an official JW201 or JW202 form—never attempt degree enrollment on a tourist or business entry.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the Kingdom of Morocco',
      publisher: 'Chinese Embassy in Rabat',
      url: 'https://ma.china-embassy.gov.cn/',
    },
    {
      title: 'MaBourse — Moroccan National Scholarship Portal (MESRSI)',
      publisher: 'Ministry of Higher Education, Scientific Research and Innovation, Morocco',
      url: 'https://mabourse.enssup.gov.ma/',
    },
    {
      title: 'Ministry of Higher Education, Scientific Research and Innovation (MESRSI)',
      publisher: 'Government of Morocco',
      url: 'https://www.enssup.gov.ma/',
    },
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Moroccan students apply for the CSC Type A bilateral scholarship?',
      answer:
        'Moroccan CSC Type A applicants must complete dual submissions: online in the CSC system (campuschina.org) under Program Category Type A, and through Morocco’s MESRSI MaBourse portal (mabourse.enssup.gov.ma). Check enssup.gov.ma and ma.china-embassy.gov.cn each cycle for the official call and deadlines.',
    },
    {
      question: 'Can Moroccan graduates apply for CSC Type B directly to Chinese universities?',
      answer:
        'Yes. Master’s and PhD candidates can apply directly on campuschina.org (Type B) and the host university’s .edu.cn portal using its 5-digit agency number, subject to current-cycle slot caps.',
    },
    {
      question: 'Are English-taught engineering and AI degrees available for Moroccan applicants?',
      answer:
        'Yes. Many Chinese public universities offer full English-taught degrees in Civil Engineering, Electrical Engineering, Artificial Intelligence, Computer Science, and Chemical Engineering, alongside Chinese-taught tracks preceded by a 1-year language foundation.',
    },
    {
      question: 'What catalog-verified tuition benchmarks exist for English STEM degrees?',
      answer:
        'Catalog-verified benchmarks include Hangzhou Dianzi University AI and Computer Science Bachelors at ¥20,000/yr (confirmed), Zhejiang University of Technology Chemical Engineering Master at ¥24,800/yr (confirmed), Chongqing University Civil Engineering and Electrical Engineering Bachelors at ¥25,000/yr (confirmed), Harbin Institute of Technology Civil Engineering Master at ¥34,000/yr (confirmed), and Xi’an Jiaotong University Electrical Engineering Master at ¥39,000/yr (confirmed). Always confirm current-cycle fees on .edu.cn.',
    },
    {
      question: 'Do Moroccan undergraduate applicants need the CSCA exam or HSK?',
      answer:
        'For undergraduate CSC scholarship tracks and participating bachelor admissions, check csca.cn for mandatory CSCA subject requirements. Even in English-taught bachelor programs, Chinese universities commonly require HSK 4 before graduation.',
    },
  ],
  alertTargetLabel: 'Morocco 2027 MaBourse CSC & STEM Admission Updates',
  verifiedPrograms: [
    {
      programSlug: 'chongqing-university-civil-engineering-bachelor',
      universitySlug: 'chongqing-university',
      programName: 'Civil Engineering',
      universityName: 'Chongqing University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥25,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'chongqing-university-electrical-engineering-and-automation-bachelor',
      universitySlug: 'chongqing-university',
      programName: 'Electrical Engineering and Automation',
      universityName: 'Chongqing University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥25,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-hdu-artificial-intelligence-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Artificial Intelligence',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-hdu-computer-science-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Computer Science and Technology',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xjtu-electrical-engineering-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Electrical Engineering',
      universityName: "Xi'an Jiaotong University",
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zjut-chemical-engineering-and-technology-master-english',
      universitySlug: 'zhejiang-university-of-technology',
      programName: 'Chemical Engineering and Technology',
      universityName: 'Zhejiang University of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥24,800/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'harbin-institute-of-technology-civil-engineering-master',
      universitySlug: 'harbin-institute-of-technology',
      programName: 'Civil Engineering',
      universityName: 'Harbin Institute of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥34,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'chongqing-university',
    'hangzhou-dianzi-university',
    'xian-jiaotong-university',
    'zhejiang-university-of-technology',
    'harbin-institute-of-technology',
    'tianjin-university',
    'huazhong-university-of-science-and-technology',
    'beijing-jiaotong-university',
  ],
}

const CAMBODIA_PROFILE: EmeaSouthAsiaCountryProfile = {
  slug: 'cambodia',
  countryName: 'Cambodia',
  metaTitle: 'Study in China from Cambodia (2027): CSC, Yunnan, Guangxi & Guangdong Guide',
  metaDescription:
    'English-language 2027 guide for Cambodian applicants: CSC Type A via MoEYS, CSC Type B direct nominations, ASEAN Belt and Road provincial tracks in Yunnan/Guangxi/Guangdong, JW202/X1 visa steps, and anti-scam rules.',
  eyebrow: 'Southeast Asia Country Track · English Only',
  title: 'Cambodia to China: 2027 CSC, ASEAN Provincial Tracks & Southern Hubs',
  description:
    'Compare MoEYS-coordinated CSC Type A nominations, Yunnan and Guangxi ASEAN scholarships, Guangdong tech and trade degrees, and direct .edu.cn admissions.',
  quickAnswer:
    'Cambodian applicants benefit from strong ASEAN and Belt and Road higher-education links across four main routes: CSC Type A (bilateral scholarships screened through Cambodia’s Ministry of Education, Youth and Sport at moeys.gov.kh and the Chinese Embassy in Phnom Penh), CSC Type B (direct university nominations on campuschina.org), provincial ASEAN scholarships and tuition waivers in Yunnan, Guangxi, and Guangdong, and self-funded English-taught degrees in Software Engineering, AI, FinTech, Civil Engineering, Trade, and MBBS. Selection exam dates and quotas shift every cycle—verify them only on moeys.gov.kh and kh.china-embassy.gov.cn/eng/. Catalog-verified tuition benchmarks include Yunnan University Software Engineering at ¥16,000/yr (reference), Guilin University of Electronic Technology AI at ¥17,000/yr (reference), Shenzhen University FinTech (WeBank ASEAN Class) at ¥26,000/yr (reference), and Guangxi Medical University MBBS at ¥35,000/yr (confirmed).',
  stats: ['Type A + B', 'Yunnan / GX / GD', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'CSC pathways open to Cambodians',
    'ASEAN Belt & Road hub provinces',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (MoEYS / Phnom Penh Embassy)',
      'Cambodian BacII and university graduates nominated through official MoEYS screening',
      'Full tuition + dorm + national CSC monthly stipend (¥2,500 UG / ¥3,000 MS / ¥3,500 PhD)',
      'Follow official selection notices and exam schedules only on moeys.gov.kh and kh.china-embassy.gov.cn/eng/; no broker sells Type A seats',
    ],
    [
      '2. Yunnan & Guangxi ASEAN Provincial Tracks',
      'Cambodian students targeting neighboring Kunming, Nanning, and Guilin public universities',
      'Provincial ASEAN scholarships or partial tuition waivers; catalog benchmark ¥16,000/yr ref (Yunnan Univ. SE), ¥17,000/yr ref (GUET AI)',
      'Apply directly via designated university .edu.cn portals (such as Yunnan University and Guangxi University) for ASEAN-quota calls',
    ],
    [
      '3. CSC Type B & Guangdong Tech/Trade Degrees',
      'Applicants pursuing FinTech, Computer Science, International Business, or Master’s/PhD in Guangzhou/Shenzhen',
      'Catalog benchmarks: ¥26,000/yr ref (SZU FinTech ASEAN Class), ¥28,000/yr ref (Jinan Univ. Trade), ¥33,800/yr confirmed (GDUFS IB)',
      'Combine CSC Type B (1 active university slot) with direct .edu.cn applications across Guangdong and Yunnan',
    ],
    [
      '4. English-Taught MBBS & Health Tracks',
      'Science-track applicants with strong Biology/Chemistry grades',
      'Catalog benchmark: ¥35,000/yr confirmed (Guangxi Medical Univ. MBBS); excludes dorms and living costs',
      'Verify WDOMS listing and Cambodia Ministry of Health medical degree recognition rules before paying any tuition deposit',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your official Admission Notice and JW201 (scholarship) or JW202 (self-funded) form from the Chinese university; check that your passport name, nationality, and birth date match exactly.',
    'Complete the online China Visa Application form (COVA) at consular.mfa.gov.cn/VISA/ and check current consular submission rules on the Chinese Embassy in Cambodia portal (kh.china-embassy.gov.cn/eng/).',
    'Prepare your valid Cambodian passport, original Admission Notice, JW201/JW202, Foreigner Physical Examination Form, and any notarized/translated academic or non-criminal records requested.',
    'Submit directly through official embassy/consular channels in Phnom Penh and pay only published official visa fees.',
    'Within 30 days of entering China on an X1 visa (>180 days), register your accommodation and apply for a Foreigner’s Residence Permit for Study at the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'No education agency can guarantee a MoEYS/CSC Type A bilateral scholarship or provincial ASEAN scholarship seat. Official announcements appear only on moeys.gov.kh, kh.china-embassy.gov.cn/eng/, and university .edu.cn sites.',
    'Pay tuition, application fees, and dorm deposits ONLY to the institutional bank account published on an official .edu.cn domain—never to personal bank accounts, mobile-transfer wallets, or broker accounts.',
    'Check letter-for-letter Romanized name spelling across your Cambodian passport, BacII/university certificates, and translated transcripts to avoid JW202 issuance delays.',
    'For Clinical Medicine (MBBS), verify both WDOMS listing (wdoms.org) and Cambodian Ministry of Health recognition rules before paying any deposit.',
    'Keep personal ownership of your campuschina.org and .edu.cn portal logins, passwords, and recovery email address.',
    'Never enter China on a tourist or business visa intending to enroll in a full-time degree (>180 days); an X1 visa backed by an official JW201 or JW202 form is mandatory.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Cambodia',
      publisher: 'Chinese Embassy in Phnom Penh',
      url: 'http://kh.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Ministry of Education, Youth and Sport — Cambodia (MoEYS)',
      publisher: 'Royal Government of Cambodia',
      url: 'https://moeys.gov.kh/',
    },
    {
      title: 'Guangxi University — International Admissions & ASEAN Scholarships',
      publisher: 'Guangxi University',
      url: 'https://gjxy.gxu.edu.cn/gjxy_en/',
    },
    {
      title: 'Yunnan University — International Admissions & Provincial Scholarships',
      publisher: 'Yunnan University',
      url: 'https://www.ynu.edu.cn/',
    },
    WDOMS_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Cambodian students apply for the CSC Type A bilateral scholarship?',
      answer:
        'Bilateral CSC Type A nominations in Cambodia are coordinated by the Ministry of Education, Youth and Sport (moeys.gov.kh) and the Chinese Embassy in Phnom Penh (kh.china-embassy.gov.cn/eng/). Follow MoEYS announcements for screening exams and complete the online application on campuschina.org.',
    },
    {
      question: 'Which Chinese provinces offer dedicated ASEAN tracks useful for Cambodian applicants?',
      answer:
        'Neighboring Yunnan (Kunming) and Guangxi (Nanning and Guilin), along with Guangdong (Guangzhou and Shenzhen), host major ASEAN-oriented scholarships and English-taught degrees, such as Yunnan University, Guangxi University, Guangxi Medical University, and Shenzhen University.',
    },
    {
      question: 'What are catalog-verified tuition benchmarks in Yunnan, Guangxi, and Guangdong?',
      answer:
        'Catalog benchmarks include Yunnan University Software Engineering at ¥16,000/yr (reference), Guilin University of Electronic Technology AI at ¥17,000/yr (reference), Yunnan University of Finance and Economics Project Management Master at ¥23,000/yr (reference), Shenzhen University FinTech (WeBank ASEAN Class) at ¥26,000/yr (reference), Jinan University International Economics and Trade at ¥28,000/yr (reference), and Guangxi Medical University MBBS at ¥35,000/yr (confirmed).',
    },
    {
      question: 'Can Cambodian applicants apply directly without paying an agent?',
      answer:
        'Yes. Submitting on campuschina.org and direct university .edu.cn admissions portals is open to individual applicants at $0 agency markup.',
    },
    {
      question: 'Do English-taught bachelor degrees in China require Chinese proficiency for graduation?',
      answer:
        'Many English-taught bachelor and MBBS programs require passing HSK 4 before graduation (and HSK 3 for master’s or doctoral tracks). Check each university’s official .edu.cn prospectus and csca.cn for undergraduate entrance rules.',
    },
  ],
  alertTargetLabel: 'Cambodia 2027 MoEYS CSC & ASEAN Provincial Updates',
  verifiedPrograms: [
    {
      programSlug: 'gap-wave3-depth-ynu-software-engineering-bachelor-english-bachelor',
      universitySlug: 'yunnan-university',
      programName: 'Software Engineering (English-taught Bachelor)',
      universityName: 'Yunnan University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥16,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave7-ynufe-project-management-master-master',
      universitySlug: 'yunnan-university-of-finance-and-economics',
      programName: "Project Management (English-taught Master's Program)",
      universityName: 'Yunnan University of Finance and Economics',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥23,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-local-strong-kust-b-civil-engineering-en-bachelor',
      universitySlug: 'kunming-university-of-science-and-technology',
      programName: 'Civil Engineering',
      universityName: 'Kunming University of Science and Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: 'Confirm current-cycle fee schedule on .edu.cn',
    },
    {
      programSlug: 'gap-wave3-guet-ai-english-bachelor-bachelor',
      universitySlug: 'guilin-university-of-electronic-technology',
      programName: 'Artificial Intelligence (English-taught Bachelor)',
      universityName: 'Guilin University of Electronic Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥17,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-gxmu-clinical-medicine-mbbs-2026-bachelor',
      universitySlug: 'guangxi-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Guangxi Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥35,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'shenzhen-university-financial-technology-webank-asean-class-bachelor',
      universitySlug: 'shenzhen-university',
      programName: 'Financial Technology (WeBank ASEAN Class)',
      universityName: 'Shenzhen University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥26,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'jinan-university-international-economics-and-trade-bachelor',
      universitySlug: 'jinan-university',
      programName: 'International Economics and Trade',
      universityName: 'Jinan University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥28,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'guangdong-university-of-foreign-studies-international-business-bachelor',
      universitySlug: 'guangdong-university-of-foreign-studies',
      programName: 'International Business',
      universityName: 'Guangdong University of Foreign Studies',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥33,800/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'yunnan-university',
    'kunming-university-of-science-and-technology',
    'yunnan-university-of-finance-and-economics',
    'guangxi-university',
    'guangxi-medical-university',
    'guilin-university-of-electronic-technology',
    'shenzhen-university',
    'jinan-university',
    'south-china-university-of-technology',
    'sun-yat-sen-university',
  ],
}

const MONGOLIA_PROFILE: EmeaSouthAsiaCountryProfile = {
  slug: 'mongolia',
  countryName: 'Mongolia',
  metaTitle: 'Study in China from Mongolia (2027): CSC, Inner Mongolia & Beijing Guide',
  metaDescription:
    'English-language 2027 guide for Mongolian applicants: CSC Type A bilateral track via Mongolia Ministry of Education, Inner Mongolia Government Scholarship, Beijing/Tianjin/Harbin hubs, CSCA rules, JW202/X1 visa steps, and anti-scam rules.',
  eyebrow: 'Northeast Asia Country Track · English Only',
  title: 'Mongolia to China: 2027 CSC Bilateral, Inner Mongolia & Northern Hubs',
  description:
    'Compare Mongolia’s bilateral CSC Type A track, Inner Mongolia regional scholarships, Beijing and Tianjin English-taught degrees, and CSCA entrance rules.',
  quickAnswer:
    'Mongolia is one of China’s major neighboring student feeders, concentrated across northern hubs in Beijing, Inner Mongolia (Hohhot), Tianjin, Harbin, and Changchun. Applicants typically use four routes: CSC Type A (bilateral nominations coordinated by the Chinese Embassy in Ulaanbaatar at mn.china-embassy.gov.cn and Mongolia’s Ministry of Education at moe.gov.mn, with CSCA required for undergraduate CSC applicants on csca.cn), CSC Type B (direct university nominations on campuschina.org), Inner Mongolia Autonomous Region Government Scholarships (such as Inner Mongolia University at iec.imu.edu.cn), and self-funded English- or Chinese-taught degrees. Quotas and deadlines shift each cycle—verify them only on official ministry, embassy, and .edu.cn pages. Catalog-verified tuition benchmarks include Tianjin Foreign Studies University International Business Master at ¥19,400/yr (confirmed), BUPT Computer Science Bachelor at ¥24,600/yr (confirmed), and HIT Mechanical Engineering Master at ¥34,000/yr (confirmed).',
  stats: ['Type A + B', 'Beijing / Hohhot', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'CSC pathways open to Mongolians',
    'Primary northern university hubs',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Ulaanbaatar Embassy / MoE)',
      'Mongolian high-school, bachelor, and master graduates applying via bilateral government channels',
      'Full tuition + dorm + national CSC monthly stipend (¥2,500 UG / ¥3,000 MS / ¥3,500 PhD)',
      'Follow annual notices on mn.china-embassy.gov.cn and moe.gov.mn; undergrad CSC applicants must submit valid CSCA scores from csca.cn',
    ],
    [
      '2. Inner Mongolia Regional & University Tracks',
      'Mongolian applicants targeting Hohhot (Inner Mongolia University, IMNU) for language, business, or STEM',
      'Inner Mongolia Autonomous Region Government Scholarship or university waivers; check iec.imu.edu.cn for current-cycle terms',
      'Apply directly to designated Inner Mongolia universities via their official .edu.cn international college portals',
    ],
    [
      '3. CSC Type B (Beijing / Tianjin / Northeast Hubs)',
      'Master’s and PhD candidates applying directly to Tsinghua, Peking, BUPT, Tianjin Univ., or HIT',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm the university’s 5-digit Agency Number on .edu.cn and respect the active Type B slot limit in campuschina.org',
    ],
    [
      '4. Self-Funded English STEM, Trade & Language Prep',
      'Students paying their own way in Beijing, Tianjin, Changchun, or Harbin public universities',
      'Catalog benchmarks: ¥19,400/yr confirmed (TJFSU IB MS), ¥20,000/yr ref (CUST SE BS), ¥24,600/yr confirmed (BUPT CS BS)',
      'Apply directly on .edu.cn portals; check HSK 4 exit rule for bachelor degrees and language-year transition rules',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your original Admission Notice and JW201 (scholarship) or JW202 (self-funded) form from the Chinese university; check that your passport Latin transliteration, nationality, and birth date match exactly.',
    'Complete the online China Visa Application form (COVA) via consular.mfa.gov.cn/VISA/ and check current appointment and submission rules published by the Chinese Embassy in Mongolia (mn.china-embassy.gov.cn).',
    'Prepare your valid Mongolian passport, original Admission Notice, JW201/JW202, Foreigner Physical Examination Form, and any notarized academic or non-criminal certificates required.',
    'Submit directly through official embassy/consular channels in Ulaanbaatar (or Consulate-General in Zamyn-Uud per jurisdiction) and pay only published official visa fees.',
    'Within 30 days of arriving in China on an X1 visa (>180 days), register your local address and convert to a Foreigner’s Residence Permit for Study at the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'No agency or broker can sell, reserve, or expedite a CSC Type A nomination from the Chinese Embassy in Ulaanbaatar or Mongolia’s Ministry of Education. Always apply on campuschina.org yourself.',
    'Pay tuition, registration fees, and dorm deposits ONLY to the institutional bank account published on an official .edu.cn domain—never to personal bank accounts or private intermediaries.',
    'Verify CSCA registration dates, subject requirements, and exam fees strictly on csca.cn if applying for undergraduate CSC or participating bachelor programs.',
    'Ensure consistent Latin spelling across your Mongolian passport, high-school/university transcripts, and translated certificates so JW201/JW202 issuance is not delayed.',
    'Keep full personal control of your campuschina.org, csca.cn, and .edu.cn account passwords and recovery email address.',
    'Do not enroll in long-term degree study (>180 days) on a tourist or short-term border entry; an X1 visa backed by an official JW201/JW202 form is mandatory.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Mongolia',
      publisher: 'Chinese Embassy in Ulaanbaatar',
      url: 'http://mn.china-embassy.gov.cn/',
    },
    {
      title: 'Ministry of Education of Mongolia',
      publisher: 'Government of Mongolia',
      url: 'https://www.moe.gov.mn/',
    },
    {
      title: 'Inner Mongolia University — International College of Education',
      publisher: 'Inner Mongolia University',
      url: 'https://iec.imu.edu.cn/',
    },
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Mongolian students apply for the CSC Type A bilateral scholarship?',
      answer:
        'Annual CSC Type A guidelines and deadlines are published by the Chinese Embassy in Mongolia (mn.china-embassy.gov.cn) in coordination with Mongolia’s Ministry of Education (moe.gov.mn), with online applications submitted on campuschina.org.',
    },
    {
      question: 'Is the CSCA exam required for Mongolian undergraduate applicants?',
      answer:
        'According to Chinese Embassy notices in Mongolia, applicants for CSC-funded bachelor’s degree programs must take the China Scholastic Competency Assessment (CSCA) at csca.cn and submit a valid score report. Self-funded applicants should verify university-specific CSCA requirements on .edu.cn.',
    },
    {
      question: 'How do Inner Mongolia Autonomous Region scholarships work for Mongolian students?',
      answer:
        'Universities in Hohhot such as Inner Mongolia University (iec.imu.edu.cn) publish annual enrollment brochures for the Inner Mongolia Autonomous Region Government Scholarship and university tracks directly on their .edu.cn international portals.',
    },
    {
      question: 'Which northern Chinese hubs have catalog-verified English programs and tuition?',
      answer:
        'In Beijing, Tianjin, Changchun, and Harbin, catalog-verified benchmarks include Tianjin Foreign Studies University International Business Master at ¥19,400/yr (confirmed), Changchun University of Science and Technology Software Engineering Bachelor at ¥20,000/yr (reference), Tianjin University Chemical Engineering Bachelor at ¥20,000/yr (reference), BUPT Computer Science Bachelor at ¥24,600/yr (confirmed), Beijing University of Technology International Trade Bachelor at ¥33,000/yr (confirmed), and HIT Mechanical Engineering Master at ¥34,000/yr (confirmed).',
    },
    {
      question: 'Do Mongolian students need an agent to apply to Beijing or Inner Mongolia universities?',
      answer:
        'No. Official CSC applications on campuschina.org and direct .edu.cn university portals accept individual applicants at $0 agency fee. Always wire fees solely to official .edu.cn institutional accounts.',
    },
  ],
  alertTargetLabel: 'Mongolia 2027 CSC Bilateral, Inner Mongolia & Northern Hub Updates',
  verifiedPrograms: [
    {
      programSlug: 'bupt-computer-science-and-technology-bachelor-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'Computer Science and Technology',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥24,600/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-mew-ne-bjtu-logistics-engineering-master-en-master',
      universitySlug: 'beijing-jiaotong-university',
      programName: 'Logistics Engineering',
      universityName: 'Beijing Jiaotong University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥35,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'beijing-university-of-technology-international-economics-and-trade-bache',
      universitySlug: 'beijing-university-of-technology',
      programName: 'International Economics and Trade',
      universityName: 'Beijing University of Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-breadth-tju-b-chemical-engineering-en-bachelor',
      universitySlug: 'tianjin-university',
      programName: 'Chemical Engineering and Technology',
      universityName: 'Tianjin University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tjfsu-international-business-master-english',
      universitySlug: 'tianjin-foreign-studies-university',
      programName: 'International Business',
      universityName: 'Tianjin Foreign Studies University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥19,400/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'harbin-institute-of-technology-mechanical-engineering-master',
      universitySlug: 'harbin-institute-of-technology',
      programName: 'Mechanical Engineering',
      universityName: 'Harbin Institute of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥34,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave3-cust-b-software-engineering-en-bachelor',
      universitySlug: 'changchun-university-of-science-and-technology',
      programName: 'Software Engineering',
      universityName: 'Changchun University of Science and Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'inner-mongolia-university',
    'inner-mongolia-normal-university',
    'tsinghua-university',
    'peking-university',
    'beijing-university-of-posts-and-telecommunications',
    'beijing-jiaotong-university',
    'beijing-university-of-technology',
    'tianjin-university',
    'harbin-institute-of-technology',
    'jilin-university',
  ],
}

export const EMEA_SOUTH_ASIA_COUNTRY_PROFILES: Record<
  EmeaSouthAsiaCountrySlug,
  EmeaSouthAsiaCountryProfile
> = {
  india: INDIA_PROFILE,
  morocco: MOROCCO_PROFILE,
  cambodia: CAMBODIA_PROFILE,
  mongolia: MONGOLIA_PROFILE,
}

export const EMEA_SOUTH_ASIA_COUNTRY_TRACKS: readonly EmeaSouthAsiaCountryProfile[] =
  EMEA_SOUTH_ASIA_COUNTRY_SLUGS.map((slug) => EMEA_SOUTH_ASIA_COUNTRY_PROFILES[slug])

export const EMEA_SOUTH_ASIA_PREFERRED_UNIVERSITIES: Record<
  EmeaSouthAsiaCountrySlug,
  readonly string[]
> = {
  india: INDIA_PROFILE.preferredUniversitySlugs,
  morocco: MOROCCO_PROFILE.preferredUniversitySlugs,
  cambodia: CAMBODIA_PROFILE.preferredUniversitySlugs,
  mongolia: MONGOLIA_PROFILE.preferredUniversitySlugs,
}

export function getEmeaSouthAsiaCountryProfile(
  slug: string,
): EmeaSouthAsiaCountryProfile | null {
  return (EMEA_SOUTH_ASIA_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? EMEA_SOUTH_ASIA_COUNTRY_PROFILES[slug as EmeaSouthAsiaCountrySlug]
    : null
}
