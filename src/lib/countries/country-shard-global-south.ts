/**
 * Country-track shard: Global South high-growth source countries
 * (Myanmar, Ethiopia, Tanzania, Nepal).
 *
 * Shape-compatible with `SeaCountryProfile` in `./sea-tracks.ts`. Kept completely
 * dependency-free (no `server-only` import) so scripts and integrators can load it
 * directly; the integrator widens `ALL_COUNTRY_SLUGS` and merges
 * `GLOBAL_SOUTH_COUNTRY_PROFILES` and `GLOBAL_SOUTH_PREFERRED_UNIVERSITIES`.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed or reference) and direct cycle-sensitive questions to official notices.
 */

export const GLOBAL_SOUTH_COUNTRY_SLUGS = [
  'myanmar',
  'ethiopia',
  'tanzania',
  'nepal',
] as const
export type GlobalSouthCountrySlug = (typeof GLOBAL_SOUTH_COUNTRY_SLUGS)[number]

export interface GlobalSouthCountryFaq {
  question: string
  answer: string
}

export interface GlobalSouthCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface GlobalSouthVerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel: 'bachelor' | 'master' | 'doctorate' | 'foundation' | 'language' | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface GlobalSouthCountryProfile {
  slug: GlobalSouthCountrySlug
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
  officialSources: GlobalSouthCountryOfficialSource[]
  faqs: GlobalSouthCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly GlobalSouthVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: GlobalSouthCountryOfficialSource[] = [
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
]

const WDOMS_SOURCE: GlobalSouthCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const MYANMAR_PROFILE: GlobalSouthCountryProfile = {
  slug: 'myanmar',
  countryName: 'Myanmar',
  metaTitle: 'Study in China from Myanmar (2027): CSC Type A/B, Yunnan Hubs & X1 Visa Guide',
  metaDescription:
    'English-language 2027 guide for Myanmar applicants: CSC Type A bilateral track, CSC Type B direct applications, Yunnan/Guangxi English-taught STEM & MBBS options, MMC checks, JW202/X1 visa steps, and anti-scam rules.',
  eyebrow: 'Southeast Asia Country Track · English Only',
  title: 'Myanmar to China: 2027 CSC Type A/B, Yunnan Hubs & Direct Admissions',
  description:
    'Compare embassy-nominated CSC Type A awards, direct CSC Type B university nominations, Yunnan/Guangxi border-region English-taught degrees, and MMC medical verification before paying any fee.',
  quickAnswer:
    'Myanmar applicants have four practical pathways to Chinese public universities: CSC Type A (bilateral government nominations announced via the Myanmar Ministry of Education and the Chinese Embassy in Myanmar), CSC Type B (direct application to a Chinese university holding a 5-digit CSC agency number on campuschina.org), provincial/university tuition waivers in neighboring Yunnan and Guangxi, and direct self-funded English- or Chinese-taught degrees. Quotas and deadlines change every cycle, so verify them only on official ministry, embassy, and .edu.cn pages—never through brokers. For catalog-verified tuition snapshots, Yunnan University lists Software Engineering (English-taught Bachelor) at ¥16,000/yr (reference), Chongqing University lists Civil Engineering and Electrical Engineering at ¥25,000/yr (confirmed), and Guangxi Medical University lists Clinical Medicine (MBBS) at ¥35,000/yr (confirmed); always confirm current-cycle fees directly on the university portal. Apply for an X1 visa (>180 days) only with an original admission notice and JW201/JW202 form.',
  stats: ['Type A + B', 'Yunnan / Guangxi', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'CSC pathways to compare',
    'Neighboring public-uni hubs',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Bilateral / Embassy Nomination)',
      'Strong Myanmar undergraduate, master’s and PhD applicants nominated via official channels',
      'Full tuition + dorm + national CSC monthly stipend (¥2,500 UG / ¥3,000 MS / ¥3,500 PhD)',
      'Follow calls only from Myanmar MoE and the Chinese Embassy in Myanmar; no agent can sell or reserve a Type A slot',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Master’s and PhD candidates (plus eligible undergrad tracks) applying directly to host universities',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm the university’s 5-digit Agency Number on .edu.cn and respect the active Type B slot limit in campuschina.org',
    ],
    [
      '3. Self-Funded English STEM / Trade (Border Hubs)',
      'High-school and bachelor graduates targeting Software, Civil Engineering, or International Economics & Trade',
      'Catalog benchmarks: ¥16,000/yr ref (Yunnan Univ. SE), ¥25,000/yr confirmed (Chongqing Univ. Civil); confirm current cycle on .edu.cn',
      'Apply concurrently across multiple .edu.cn portals; confirm whether HSK 4 exit or CSCA exam rules apply to your intake',
    ],
    [
      '4. English-Taught MBBS & Pre-Medical Prep',
      'Science-track applicants with strong Biology/Chemistry/Physics backgrounds',
      'Catalog benchmark: ¥35,000/yr confirmed (Guangxi Medical Univ. MBBS); fee varies by school and excludes dorm/living',
      'Verify the school on WDOMS and check Myanmar Medical Council (MMC) recognition/licensing rules before paying any deposit',
    ],
  ],
  visaAndJw202Steps: [
    'Receive your official Admission Notice and JW201 (scholarship) or JW202 (self-funded) visa form directly from the Chinese university; check that your passport name, nationality, and birth date match letter-for-letter.',
    'Complete the online China Visa Application form (COVA) via the official Ministry of Foreign Affairs portal (consular.mfa.gov.cn/VISA/) before booking or submitting.',
    'Prepare your valid passport, Foreigner Physical Examination Form (when required for long-term X1 study), admission notice, JW201/JW202, and any supplementary documents requested by the Chinese Embassy in Yangon or Consulate-General in Mandalay.',
    'Submit according to consular jurisdiction (Yangon Embassy or Mandalay Consulate-General) and pay only published official visa fees.',
    'After entering China on an X1 visa (>180 days), register your temporary residence and convert to a Foreigner’s Residence Permit for Study at the local Public Security Bureau within 30 days of arrival.',
  ],
  antiScamChecklist: [
    'Pay tuition, registration fees, and dorm deposits ONLY to the institutional bank account published on an official .edu.cn domain—never wire funds to personal bank accounts, mobile wallets, or third-party broker accounts.',
    'Reject any agency guaranteeing "confirmed CSC Type A/B seats," "backdoor embassy quotas," or "no-document JW202 issuance." Official campuschina.org submissions carry $0 agency fee.',
    'Verify the school name and MBBS eligibility in both the World Directory of Medical Schools (WDOMS) and Myanmar Medical Council (MMC) rules before paying for any clinical medicine seat.',
    'Match your exact name spelling across passport, matriculation/academic transcripts, graduation certificate, and police clearance to avoid JW202 issuance delays or visa refusal.',
    'Keep control of your own campuschina.org and .edu.cn portal logins, passwords, and registered email address—never let an agent lock you out of your application.',
    'Do not attempt to enroll for long-term degree study (>180 days) on a tourist, business, or border-pass entry; an X1 visa backed by a genuine JW201/JW202 is mandatory.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the Union of Myanmar',
      publisher: 'Chinese Embassy in Myanmar (Yangon)',
      url: 'https://mm.china-embassy.gov.cn/eng/',
    },
    {
      title: 'China Online Visa Processing System (COVA)',
      publisher: 'Ministry of Foreign Affairs of China',
      url: 'https://consular.mfa.gov.cn/VISA/',
    },
    {
      title: 'Myanmar Medical Council (MMC)',
      publisher: 'Myanmar Medical Council',
      url: 'https://www.myanmarmedicalcouncil.org.mm/',
    },
    {
      title: 'Ministry of Education — Myanmar',
      publisher: 'Ministry of Education of Myanmar',
      url: 'https://www.moe.gov.mm',
    },
    WDOMS_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Myanmar students apply for CSC Type A vs. Type B?',
      answer:
        'Type A is a bilateral government-to-government nomination handled through Myanmar’s Ministry of Education and the Chinese Embassy in Myanmar; watch official notices each cycle for deadlines and eligibility. Type B is submitted directly on campuschina.org and a host university’s .edu.cn portal using its 5-digit agency number.',
    },
    {
      question: 'Which Chinese provinces are most accessible for Myanmar applicants?',
      answer:
        'Neighboring Yunnan (such as Kunming) and Guangxi (such as Nanning) offer strong regional ties and public universities with English-taught options, alongside major inland hubs like Chongqing and Sichuan. Always verify current program availability and tuition directly on .edu.cn.',
    },
    {
      question: 'How do I verify an MBBS degree from China for practice in Myanmar?',
      answer:
        'Recognition and licensing are governed by the Myanmar Medical Council (MMC), not by a university’s marketing brochure. Check the institution in WDOMS and confirm current MMC licensing/internship requirements before paying any deposit.',
    },
    {
      question: 'Do English-taught programs in China still require Chinese language study?',
      answer:
        'Many English-taught bachelor and MBBS programs require reaching HSK 4 before graduation (or clinical rotations), and master’s/doctoral tracks often require HSK 3. Verify the exact graduation standard on each program’s official page.',
    },
    {
      question: 'Do I need an education agent to submit a Chinese university or CSC application?',
      answer:
        'No. Official CSC applications on campuschina.org and direct .edu.cn university portals are open directly to students. Never pay tuition or deposits to a personal account or broker claiming guaranteed admission.',
    },
  ],
  alertTargetLabel: 'Myanmar 2027 CSC Type A/B & Direct Admission Updates',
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
      programSlug: 'gap-local-strong-kust-b-civil-engineering-en-bachelor',
      universitySlug: 'kunming-university-of-science-and-technology',
      programName: 'Civil Engineering',
      universityName: 'Kunming University of Science and Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: 'Confirm current-cycle fee schedule on .edu.cn',
    },
    {
      programSlug: 'gap-breadth-kust-b-international-economics-trade-en-bachelor',
      universitySlug: 'kunming-university-of-science-and-technology',
      programName: 'International Economics and Trade',
      universityName: 'Kunming University of Science and Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: 'Confirm current-cycle fee schedule on .edu.cn',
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
      programSlug: 'chongqing-university-civil-engineering-bachelor',
      universitySlug: 'chongqing-university',
      programName: 'Civil Engineering',
      universityName: 'Chongqing University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥25,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-local-kmmu-mbbs-preparatory-foundation',
      universitySlug: 'kunming-medical-university',
      programName: 'Clinical Medicine (MBBS) Preparatory Program',
      universityName: 'Kunming Medical University',
      degreeLevel: 'foundation',
      teachingLanguage: 'English',
      tuitionNote: 'Confirm current-cycle fee schedule on .edu.cn',
    },
  ],
  preferredUniversitySlugs: [
    'yunnan-university',
    'kunming-university-of-science-and-technology',
    'kunming-medical-university',
    'guangxi-medical-university',
    'guangxi-university',
    'chongqing-university',
    'sichuan-university',
    'wuhan-university',
  ],
}

const ETHIOPIA_PROFILE: GlobalSouthCountryProfile = {
  slug: 'ethiopia',
  countryName: 'Ethiopia',
  metaTitle: 'Study in China from Ethiopia (2027): CSC Type A/B, Engineering & X1 Visa Guide',
  metaDescription:
    'English-language 2027 guide for Ethiopian applicants: CSC Type A bilateral track via MoE, CSC Type B university nominations, Hydraulic/Civil/Electrical/Agriculture degrees, ETA equivalence & EHPL licensing checks, JW202/X1 visa steps, and anti-scam rules.',
  eyebrow: 'East Africa Country Track · English Only',
  title: 'Ethiopia to China: 2027 CSC Type A/B, Engineering & Agriculture Pathways',
  description:
    'Compare bilateral CSC Type A nominations, direct CSC Type B graduate routes, English-taught Engineering/Hydraulics/Agriculture degrees, and ETA/Ministry of Health verification before paying any fee.',
  quickAnswer:
    'Ethiopian students primarily pursue China via CSC Type A (bilateral scholarships announced through Ethiopia’s Ministry of Education and the Chinese Embassy in Addis Ababa), CSC Type B (direct application to a Chinese university holding a 5-digit CSC agency number on campuschina.org, especially strong for Master’s and PhD), MOFCOM/development-oriented graduate programs, and self-funded English-taught degrees in Hydraulic, Civil, Electrical, and Agricultural Engineering or Public Health. Cycle deadlines, quotas, and eligibility rules change annually—never rely on agents for Type A dates. Catalog-verified tuition benchmarks include Chongqing University’s Electrical Engineering and Automation (Bachelor) at ¥25,000/yr (confirmed) and Xi’an Jiaotong University’s Electrical Engineering (Master) at ¥39,000/yr (confirmed); always confirm current-cycle fees on .edu.cn. Before enrolling, check foreign credential equivalence with the Education and Training Authority (ETA) and, for medicine/health fields, verify the Electronic Health Professionals License (EHPL) rules under the Ministry of Health.',
  stats: ['Type A + B', 'ETA + EHPL', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'CSC channels to compare',
    'Credential & health licensing checks',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (MoE / Addis Ababa Embassy)',
      'High-merit Ethiopian Bachelor, Master’s and PhD applicants nominated via official bilateral channels',
      'Full tuition + dorm + national CSC monthly stipend (¥2,500 UG / ¥3,000 MS / ¥3,500 PhD)',
      'Follow calls only from Ethiopia’s Ministry of Education (moe.gov.et) and the Chinese Embassy in Ethiopia; no broker controls quotas',
    ],
    [
      '2. CSC Type B (Direct University Nomination)',
      'Master’s and PhD candidates in Engineering, Hydraulics, Agriculture, CS, or Public Health',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify the 5-digit Agency Number on .edu.cn, reach out to supervisors early where relevant, and obey active Type B slot limits',
    ],
    [
      '3. Self-Funded Engineering & Agriculture (English)',
      'Graduates paying their own way or targeting provincial/university tuition waivers',
      'Catalog benchmarks: ¥25,000/yr confirmed (Chongqing Univ. EE), ¥39,000/yr confirmed (XJTU EE Master); varies by school',
      'Apply concurrently on .edu.cn portals; verify ETA degree equivalence requirements and HSK graduation standards',
    ],
    [
      '4. English-Taught MBBS & Public Health',
      'Science/health-background applicants seeking clinical medicine or global health degrees',
      'Tuition varies significantly by institution; check current-cycle fee notice directly on .edu.cn',
      'Confirm WDOMS listing, ETA equivalence, and Ministry of Health EHPL licensing requirements before paying any deposit',
    ],
  ],
  visaAndJw202Steps: [
    'Secure your official Admission Notice and JW201 (scholarship) or JW202 (self-funded) form from the Chinese university; double-check exact spelling against your Ethiopian passport.',
    'Prepare required documents per the Chinese Embassy in Ethiopia’s current checklist: valid passport, authenticated academic certificates/transcripts, Foreigner Physical Examination Form, and original JW201/JW202.',
    'Verify current visa application form, appointment, and biometric instructions on the Chinese Embassy in Addis Ababa portal (et.china-embassy.gov.cn/eng/) and the official China Online Visa Processing System.',
    'Submit directly through official embassy/consular channels and keep copies of all original documents; pay only published visa fees.',
    'Within 30 days of arriving in China on an X1 visa (>180 days), register your local address and apply for a Foreigner’s Residence Permit for Study at the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'No agent or consultancy can buy, expedite, or guarantee a CSC Type A bilateral nomination from Ethiopia’s Ministry of Education or the Chinese Embassy.',
    'Pay application fees and tuition strictly to the official university bank account listed on an .edu.cn website—never to personal bank accounts, mobile money wallets, or private intermediary accounts.',
    'Before committing to any foreign degree, check how the Education and Training Authority (ETA, neta.gov.et) authenticates and evaluates foreign qualification equivalence.',
    'For medical and health degrees, verify both WDOMS listing and Ethiopia’s Ministry of Health EHPL licensing portal (hrl.moh.gov.et) requirements before wiring a deposit.',
    'Ensure letter-for-letter name consistency across your Ethiopian passport, Grade 12/university transcripts, degree certificates, and police clearance to avoid JW202 rejection.',
    'Keep personal ownership of your campuschina.org and .edu.cn account credentials and email address throughout the application.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Ethiopia',
      publisher: 'Chinese Embassy in Addis Ababa',
      url: 'http://et.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Ministry of Education of Ethiopia (MoE)',
      publisher: 'Federal Democratic Republic of Ethiopia Ministry of Education',
      url: 'https://moe.gov.et',
    },
    {
      title: 'Education and Training Authority (ETA) — Equivalence & Authentication',
      publisher: 'Education and Training Authority, Ethiopia',
      url: 'https://neta.gov.et/',
    },
    {
      title: 'Electronic Health Professionals License (EHPL) Portal',
      publisher: 'Ministry of Health of Ethiopia',
      url: 'https://hrl.moh.gov.et/',
    },
    WDOMS_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Ethiopian applicants apply for CSC Type A?',
      answer:
        'Bilateral CSC Type A scholarships are coordinated between Ethiopia’s Ministry of Education (moe.gov.et) and the Chinese Embassy in Addis Ababa. Watch both official sites for annual calls, agency numbers, and deadlines, then submit on campuschina.org.',
    },
    {
      question: 'Can Ethiopian graduates apply directly to Chinese universities for CSC Type B?',
      answer:
        'Yes. Master’s and PhD applicants can apply directly to CSC-hosting Chinese universities on campuschina.org plus the university’s .edu.cn portal, subject to current-cycle slot limits.',
    },
    {
      question: 'Which engineering and agriculture fields have strong English-taught tracks in China?',
      answer:
        'Hydraulic Engineering, Civil Engineering, Electrical Engineering, Agricultural Engineering, Crop Genetics, Computer Science, and Public Health are well represented at public Chinese universities such as Hohai University, China Agricultural University, Chongqing University, Xi’an Jiaotong University, and Wuhan University.',
    },
    {
      question: 'How do I check if a Chinese degree will be recognized in Ethiopia?',
      answer:
        'Qualification equivalence and authentication are handled by the Education and Training Authority (ETA) at neta.gov.et, while health-profession licensing is handled through the Ministry of Health EHPL portal at hrl.moh.gov.et.',
    },
    {
      question: 'Is it safe to pay tuition through a local education agent?',
      answer:
        'No. Pay tuition and deposits exclusively to the university’s official institutional bank account published on its .edu.cn domain, and keep all official receipts.',
    },
  ],
  alertTargetLabel: 'Ethiopia 2027 CSC Type A/B & Engineering Updates',
  verifiedPrograms: [
    {
      programSlug: 'hohai-university-hydraulic-engineering-master',
      universitySlug: 'hohai-university',
      programName: 'Hydraulic Engineering',
      universityName: 'Hohai University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: 'Confirm current-cycle fee schedule on .edu.cn',
    },
    {
      programSlug: 'hohai-university-civil-engineering-master',
      universitySlug: 'hohai-university',
      programName: 'Civil Engineering',
      universityName: 'Hohai University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: 'Confirm current-cycle fee schedule on .edu.cn',
    },
    {
      programSlug: 'china-agricultural-university-agricultural-engineering-master',
      universitySlug: 'china-agricultural-university',
      programName: 'Agricultural Engineering',
      universityName: 'China Agricultural University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: 'Confirm current-cycle fee schedule on .edu.cn',
    },
    {
      programSlug: 'china-agricultural-university-crop-genetics-and-breeding-master',
      universitySlug: 'china-agricultural-university',
      programName: 'Crop Genetics and Breeding',
      universityName: 'China Agricultural University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: 'Confirm current-cycle fee schedule on .edu.cn',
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
      programSlug: 'xjtu-electrical-engineering-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Electrical Engineering',
      universityName: 'Xi’an Jiaotong University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'wuhan-university-master-of-public-health-global-health-track-master',
      universitySlug: 'wuhan-university',
      programName: 'Master of Public Health (Global Health Track)',
      universityName: 'Wuhan University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: 'Confirm current-cycle fee schedule on .edu.cn',
    },
  ],
  preferredUniversitySlugs: [
    'hohai-university',
    'china-agricultural-university',
    'xian-jiaotong-university',
    'chongqing-university',
    'wuhan-university',
    'huazhong-university-of-science-and-technology',
    'zhejiang-university',
    'jiangsu-university',
  ],
}

const TANZANIA_PROFILE: GlobalSouthCountryProfile = {
  slug: 'tanzania',
  countryName: 'Tanzania',
  metaTitle: 'Study in China from Tanzania (2027): CSC Type A/B, TCU/MCT Checks & X1 Visa',
  metaDescription:
    'English-language 2027 guide for Tanzanian applicants: CSC Type A MoEST bilateral track, CSC Type B direct nominations, Civil/Energy/CS/MBBS degrees, TCU & MCT recognition checks, JW202/X1 visa steps, and anti-scam rules.',
  eyebrow: 'East Africa Country Track · English Only',
  title: 'Tanzania to China: 2027 CSC Type A/B, Infrastructure & MBBS Pathways',
  description:
    'Compare MoEST-coordinated CSC Type A nominations, direct CSC Type B university applications, English-taught Engineering/Energy/CS/MBBS programs, and TCU/MCT verification steps.',
  quickAnswer:
    'Tanzanian applicants have four clear routes to study in China: CSC Type A (the bilateral scholarship announced by Tanzania’s Ministry of Education, Science and Technology—MoEST—and the Chinese Embassy in Dar es Salaam), CSC Type B (direct application to a Chinese university with a 5-digit CSC agency number on campuschina.org), provincial/university tuition waivers, and self-funded English-taught degrees in Civil/Rail Engineering, Energy, Computer Science, Business, Public Health, and MBBS. Annual Type A calls, quotas, and cutoffs shift every cycle—read them only from moe.go.tz and the embassy site. Catalog-verified tuition benchmarks include Jiangsu University of Science and Technology’s Energy and Power (Master) at ¥20,000/yr (reference), Jiangsu University’s Business Administration (Master) at ¥22,000/yr (confirmed), Wuhan University of Technology’s Computer Science and Technology (Bachelor) at ¥24,000/yr (reference), and Nanjing Medical University’s Clinical Medicine (MBBS) at ¥30,000/yr (confirmed); always confirm current fees on .edu.cn. Before paying any deposit, check foreign degree recognition with the Tanzania Commission for Universities (TCU) and, for medicine, with the Medical Council of Tanganyika (MCT) and WDOMS.',
  stats: ['Type A + B', 'TCU + MCT Check', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'CSC pathways to compare',
    'Mandatory recognition checks',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (MoEST / Dar es Salaam Embassy)',
      'Eligible Tanzanian Bachelor, Master’s and PhD applicants nominated via official MoEST calls',
      'Full tuition + dorm + national CSC monthly stipend (¥2,500 UG / ¥3,000 MS / ¥3,500 PhD)',
      'Take deadlines and document checklists strictly from moe.go.tz and tz.china-embassy.gov.cn/eng/; no broker can sell a slot',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Master’s and PhD applicants (and eligible undergrads) with strong transcripts',
      'Same CSC package if awarded; $0 submission fee on campuschina.org',
      'Verify the host university’s 5-digit Agency Number on .edu.cn and respect active Type B slot limits',
    ],
    [
      '3. Self-Funded Engineering, Energy, CS & Business',
      'CSEE/ACSEE or bachelor graduates targeting infrastructure, tech, or management degrees',
      'Catalog benchmarks: ¥20k/yr ref (JUST Energy MS), ¥22k/yr confirmed (UJS MBA), ¥24k/yr ref (WHUT CS BS), ¥25k/yr confirmed (CQU Civil BS)',
      'Apply concurrently across multiple .edu.cn portals; confirm TCU recognition rules and HSK graduation thresholds',
    ],
    [
      '4. English-Taught MBBS & Public Health',
      'Science-track applicants meeting biology/chemistry/physics prerequisites',
      'Catalog benchmarks: ¥30,000/yr confirmed (NJMU MBBS), ¥34,000/yr confirmed (NJMU Public Health MS); excludes living costs',
      'Verify WDOMS listing and Medical Council of Tanganyika (MCT) licensing/internship rules before paying any tuition deposit',
    ],
  ],
  visaAndJw202Steps: [
    'Obtain your official Admission Notice and JW201 (scholarship) or JW202 (self-funded) form from the Chinese university and verify that your name, passport number, and date of birth match exactly.',
    'Prepare your valid Tanzanian passport, certified CSEE/ACSEE/degree transcripts, Foreigner Physical Examination Form, and any additional documents listed by the Chinese Embassy in Tanzania.',
    'Complete the official online visa form and confirm submission/appointment rules via tz.china-embassy.gov.cn/eng/ and the China Online Visa Processing System.',
    'Submit directly through official embassy/consular channels—never hand your passport to an unlicensed broker promising "guaranteed visa approval."',
    'After arriving in China on an X1 visa (>180 days), register your temporary residence and convert to a Foreigner’s Residence Permit for Study at the local Public Security Bureau within 30 days.',
  ],
  antiScamChecklist: [
    'No agency can buy, guarantee, or fast-track a MoEST/CSC Type A bilateral scholarship nomination. Always verify calls directly on moe.go.tz and tz.china-embassy.gov.cn/eng/.',
    'Pay application fees and tuition deposits ONLY to the university’s official institutional bank account shown on .edu.cn—never to personal bank accounts, mobile-money numbers, or broker accounts.',
    'For medicine (MBBS), verify both WDOMS listing and Medical Council of Tanganyika (MCT, mct.go.tz) licensing, internship, and foreign-graduate requirements before committing.',
    'Check degree recognition and equivalence procedures with the Tanzania Commission for Universities (TCU, tcu.go.tz) before paying for any foreign undergraduate or postgraduate program.',
    'Match your exact name spelling across passport, NECTA (CSEE/ACSEE) certificates, degree transcripts, and police clearance to avoid JW202 delays or visa refusal.',
    'Keep full personal ownership of your campuschina.org and .edu.cn portal logins and recovery email address.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Tanzania',
      publisher: 'Chinese Embassy in Dar es Salaam',
      url: 'https://tz.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Ministry of Education, Science and Technology — Tanzania (MoEST)',
      publisher: 'MoEST Tanzania',
      url: 'https://www.moe.go.tz',
    },
    {
      title: 'Medical Council of Tanganyika (MCT)',
      publisher: 'Medical Council of Tanganyika',
      url: 'https://www.mct.go.tz/',
    },
    {
      title: 'Tanzania Commission for Universities (TCU)',
      publisher: 'Tanzania Commission for Universities',
      url: 'https://www.tcu.go.tz/',
    },
    WDOMS_SOURCE,
  ],
  faqs: [
    {
      question: 'How do Tanzanians apply for the CSC Type A bilateral scholarship?',
      answer:
        'Tanzania’s Ministry of Education, Science and Technology (MoEST, moe.go.tz) publishes annual calls for bilateral CSC Type A scholarships coordinated with the Chinese Embassy in Tanzania. Follow the official call instructions and complete your online application on campuschina.org.',
    },
    {
      question: 'Can I apply for CSC Type B without a MoEST nomination?',
      answer:
        'Yes. Eligible applicants can apply directly to Chinese universities holding a CSC Type B agency number via campuschina.org and the university’s .edu.cn admissions portal, subject to current-cycle slot limits.',
    },
    {
      question: 'How do I check whether a Chinese degree is recognized in Tanzania?',
      answer:
        'Consult the Tanzania Commission for Universities (TCU, tcu.go.tz) for foreign qualification recognition and the Medical Council of Tanganyika (MCT, mct.go.tz) plus WDOMS for medical and clinical licensing eligibility.',
    },
    {
      question: 'Are there English-taught Engineering, Energy, and CS degrees at affordable tuition?',
      answer:
        'Yes. Public universities listed in our catalog offer English-taught options with published tuition benchmarks around ¥20,000–¥25,000/yr in areas such as Energy and Power, Civil Engineering, Computer Science, and Business. Always verify current-cycle fees directly on .edu.cn.',
    },
    {
      question: 'Why do agents sometimes cause JW202 delays for Tanzanian applicants?',
      answer:
        'Name-order mismatches between passport and NECTA certificates, withheld login credentials, or unpaid official university fees (after paying a broker’s personal account) commonly delay or block JW202 issuance. Apply directly on .edu.cn.',
    },
  ],
  alertTargetLabel: 'Tanzania 2027 CSC Type A/B & MoEST Updates',
  verifiedPrograms: [
    {
      programSlug: 'southwest-jiaotong-university-civil-engineering-bachelor',
      universitySlug: 'southwest-jiaotong-university',
      programName: 'Civil Engineering',
      universityName: 'Southwest Jiaotong University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English / Chinese',
      tuitionNote: 'Confirm English-track intake and fee schedule on .edu.cn',
    },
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
      programSlug: 'gap-mve-jzh-just-energy-power-master-master',
      universitySlug: 'jiangsu-university-of-science-and-technology',
      programName: 'Energy and Power',
      universityName: 'Jiangsu University of Science and Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave8-whut-computer-science-technology-bachelor-bachelor',
      universitySlug: 'wuhan-university-of-technology',
      programName: "Computer Science and Technology (Bachelor's Program)",
      universityName: 'Wuhan University of Technology',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥24,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'jiangsu-university-business-administration-master',
      universitySlug: 'jiangsu-university',
      programName: 'Business Administration',
      universityName: 'Jiangsu University',
      degreeLevel: 'master',
      teachingLanguage: 'Chinese / English',
      tuitionNote: '¥22,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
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
      programSlug: 'nanjing-medical-university-public-health-and-preventive-medicine-master',
      universitySlug: 'nanjing-medical-university',
      programName: 'Public Health and Preventive Medicine',
      universityName: 'Nanjing Medical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥34,000/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'southwest-jiaotong-university',
    'chongqing-university',
    'jiangsu-university-of-science-and-technology',
    'jiangsu-university',
    'wuhan-university-of-technology',
    'nanjing-medical-university',
    'zhejiang-university',
    'hohai-university',
  ],
}

const NEPAL_PROFILE: GlobalSouthCountryProfile = {
  slug: 'nepal',
  countryName: 'Nepal',
  metaTitle: 'Study in China from Nepal (2027): MEC Eligibility, NMC MBBS, CSC & X1 Visa Guide',
  metaDescription:
    'English-language 2027 guide for Nepali applicants: mandatory MEC Eligibility Certificate for MBBS abroad, NMC licensing rules, CSC Type A (MoEST) vs Type B, verified English MBBS/STEM programs, Kathmandu CVASC X1 visa steps, and anti-scam checklist.',
  eyebrow: 'South Asia Country Track · English Only',
  title: 'Nepal to China: 2027 MEC/NMC MBBS Rules, CSC Type A/B & Direct Engineering',
  description:
    'Navigate Nepal’s mandatory Medical Education Commission (MEC) Eligibility Certificate, NMC licensing checks, MoEST bilateral CSC Type A calls, and direct .edu.cn MBBS and Engineering admissions.',
  quickAnswer:
    'Nepali applicants pursue China heavily for English-taught MBBS/BDS, Civil/Software Engineering, and CSC scholarships. For medical study abroad (MBBS, BDS, MD/MS), your single most critical step happens BEFORE enrolling: obtain an official Eligibility Certificate from Nepal’s Medical Education Commission (MEC, eligibility.mec.gov.np) and verify the Chinese university’s status in WDOMS and with the Nepal Medical Council (NMC, nmc.org.np). For scholarships, compare CSC Type A (bilateral calls announced by Nepal’s Ministry of Education, Science and Technology—MoEST—at moest.gov.np and the Chinese Embassy in Kathmandu) against direct CSC Type B university applications on campuschina.org. Catalog-verified tuition benchmarks include Yunnan University Software Engineering at ¥16,000/yr (reference), Nanjing Medical University MBBS at ¥30,000/yr (confirmed), Wenzhou Medical University MBBS/BDS at ¥33,000/yr (reference), Guangxi Medical University MBBS at ¥35,000/yr (confirmed), and Zhejiang University MBBS at ¥42,800/yr (confirmed); always confirm current-cycle fees directly on .edu.cn. Apply for an X1 visa (>180 days) through the Chinese Visa Application Service Center in Kathmandu only with an original admission notice and JW201/JW202.',
  stats: ['MEC + NMC', 'Type A + B', 'X1 (>180d) / X2', '$0 Portal Fee'],
  statLabels: [
    'Mandatory MBBS pre-enrollment audit',
    'CSC pathways to compare',
    'Student visa categories',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. English-Taught MBBS / BDS Track',
      'Nepali science graduates holding required MEC common entrance / eligibility approval',
      'Catalog benchmarks: ¥30k/yr confirmed (NJMU), ¥33k/yr ref (WMU), ¥35k/yr confirmed (GXMU), ¥42.8k/yr confirmed (ZJU)',
      'Obtain MEC Eligibility Certificate (eligibility.mec.gov.np) BEFORE enrolling; verify WDOMS, NMC rules, and HSK 4 exit standard',
    ],
    [
      '2. CSC Type A (MoEST / Kathmandu Embassy)',
      'Merit-ranked Nepali undergraduate, master’s and PhD applicants nominated via MoEST calls',
      'Full tuition + dorm + national CSC monthly stipend (¥2,500 UG / ¥3,000 MS / ¥3,500 PhD)',
      'Track official notices strictly on moest.gov.np and np.china-embassy.gov.cn/eng/; no consultancy can sell a nomination',
    ],
    [
      '3. CSC Type B (Direct University Track)',
      'Master’s and PhD candidates (and eligible undergrads) applying directly to host universities',
      'Same CSC package when awarded; $0 submission fee on campuschina.org',
      'Verify the 5-digit Agency Number on .edu.cn and follow active Type B slot limits in campuschina.org',
    ],
    [
      '4. Self-Funded Engineering & Software (Yunnan / Inland)',
      'NEB +2 / bachelor graduates targeting Civil Engineering, Hydropower, or Software Engineering',
      'Catalog benchmark: ¥16,000/yr ref (Yunnan Univ. SE BS); confirm Civil/Engineering fees directly on .edu.cn',
      'Apply concurrently on .edu.cn portals; confirm whether HSK 4 graduation or CSCA exam rules apply to your intake',
    ],
  ],
  visaAndJw202Steps: [
    'For MBBS/BDS or other regulated health degrees, secure your MEC Eligibility Certificate (eligibility.mec.gov.np) BEFORE paying tuition deposits or finalizing enrollment.',
    'Receive your official Admission Notice and JW201 (scholarship) or JW202 (self-funded) form directly from the Chinese university and verify that your passport details match letter-for-letter.',
    'Complete the online visa application form and verify current document and appointment requirements via the Chinese Visa Application Service Center in Kathmandu (visaforchina.cn) and the Chinese Embassy in Nepal (np.china-embassy.gov.cn/eng/).',
    'Bring your valid passport, Foreigner Physical Examination Form, original admission notice, JW201/JW202, and any supplementary documents directly to the Kathmandu center; pay only published visa fees.',
    'Upon arrival in China on an X1 visa (>180 days), register your temporary residence and convert to a Foreigner’s Residence Permit for Study at the local Public Security Bureau within 30 days.',
  ],
  antiScamChecklist: [
    'Never enroll in or pay deposits for a Chinese MBBS/BDS program without first checking MEC Eligibility Certificate requirements (mec.gov.np / eligibility.mec.gov.np), WDOMS listing, and Nepal Medical Council (NMC) licensing rules.',
    'Pay application fees, tuition, and hostel deposits ONLY to the university’s official institutional bank account published on an .edu.cn domain—never to a consultancy’s local personal bank account or QR wallet.',
    'Reject agencies promising "guaranteed MoEST/CSC Type A seats," "MEC-bypass MBBS admission," or "backdoor JW202 letters." Official campuschina.org submissions cost $0.',
    'Confirm whether the target university’s MBBS program requires HSK Level 4 before clinical internship or graduation—even when lectures are in English.',
    'Verify letter-for-letter name spelling across your Nepali passport, citizenship certificate, SEE/+2 (NEB) transcripts, degree certificates, and police clearance to avoid JW202 rejection.',
    'Keep personal control of your campuschina.org, .edu.cn, and eligibility.mec.gov.np logins and email addresses at all times.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Nepal',
      publisher: 'Chinese Embassy in Kathmandu',
      url: 'https://np.china-embassy.gov.cn/eng/',
    },
    {
      title: 'Ministry of Education, Science and Technology — Nepal (MoEST)',
      publisher: 'MoEST Nepal',
      url: 'https://www.moest.gov.np',
    },
    {
      title: 'Medical Education Commission (MEC) — Nepal',
      publisher: 'Medical Education Commission, Nepal',
      url: 'https://www.mec.gov.np',
    },
    {
      title: 'MEC Online Eligibility Certificate Portal',
      publisher: 'Medical Education Commission, Nepal',
      url: 'https://eligibility.mec.gov.np',
    },
    {
      title: 'Nepal Medical Council (NMC)',
      publisher: 'Nepal Medical Council',
      url: 'https://www.nmc.org.np/',
    },
    {
      title: 'Chinese Visa Application Service Center (CVASC — Kathmandu)',
      publisher: 'CVASC',
      url: 'https://www.visaforchina.cn',
    },
    WDOMS_SOURCE,
  ],
  faqs: [
    {
      question: 'Is the MEC Eligibility Certificate mandatory before studying MBBS in China?',
      answer:
        'Yes. Nepali students planning to study MBBS, BDS, or postgraduate medical programs abroad must obtain an Eligibility Certificate from Nepal’s Medical Education Commission (MEC) via eligibility.mec.gov.np before enrolling; enrolling without it can jeopardize recognition and licensing in Nepal.',
    },
    {
      question: 'How do Nepali applicants verify whether a Chinese MBBS degree qualifies for licensing in Nepal?',
      answer:
        'Check three authorities before paying any deposit: MEC eligibility rules (mec.gov.np), the school’s WDOMS listing (wdoms.org), and Nepal Medical Council registration/licensing exam rules (nmc.org.np).',
    },
    {
      question: 'How does CSC Type A differ from CSC Type B for Nepali students?',
      answer:
        'CSC Type A is a bilateral government-to-government scholarship processed through Nepal’s MoEST (moest.gov.np) and the Chinese Embassy in Kathmandu; deadlines and seat quotas change every cycle. CSC Type B is submitted directly to a Chinese university holding a 5-digit CSC agency number on campuschina.org.',
    },
    {
      question: 'What are typical published tuition benchmarks for English-taught MBBS in China?',
      answer:
        'Catalog-verified benchmarks in our database range from ¥30,000/yr confirmed (Nanjing Medical University) and ¥33,000/yr reference (Wenzhou Medical University) to ¥35,000/yr confirmed (Guangxi Medical University) and ¥42,800/yr confirmed (Zhejiang University), excluding dorms and living costs. Always confirm current-cycle fees directly on .edu.cn.',
    },
    {
      question: 'Do Nepali students need to hire a consultancy to apply to Chinese universities?',
      answer:
        'No. Official CSC submissions on campuschina.org and direct university .edu.cn portals accept individual applicants at $0 agent fee. Never transfer tuition to a personal account or pay for "guaranteed" seats.',
    },
  ],
  alertTargetLabel: 'Nepal 2027 MEC/NMC MBBS & CSC Type A/B Updates',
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
      programSlug: 'wenzhou-medical-university-mbbs-bachelor',
      universitySlug: 'wenzhou-medical-university',
      programName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
      universityName: 'Wenzhou Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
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
      programSlug: 'zhejiang-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'zhejiang-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥42,800/academic-year (confirmed in catalog; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'wenzhou-medical-university-bds-bachelor',
      universitySlug: 'wenzhou-medical-university',
      programName: 'Bachelor of Dental Surgery (BDS)',
      universityName: 'Wenzhou Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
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
      programSlug: 'gap-wave3-depth-ynu-software-engineering-bachelor-english-bachelor',
      universitySlug: 'yunnan-university',
      programName: 'Software Engineering (English-taught Bachelor)',
      universityName: 'Yunnan University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥16,000/academic-year (reference in catalog; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'nanjing-medical-university',
    'wenzhou-medical-university',
    'guangxi-medical-university',
    'zhejiang-university',
    'kunming-university-of-science-and-technology',
    'yunnan-university',
    'kunming-medical-university',
    'sichuan-university',
  ],
}

export const GLOBAL_SOUTH_COUNTRY_PROFILES: Record<
  GlobalSouthCountrySlug,
  GlobalSouthCountryProfile
> = {
  myanmar: MYANMAR_PROFILE,
  ethiopia: ETHIOPIA_PROFILE,
  tanzania: TANZANIA_PROFILE,
  nepal: NEPAL_PROFILE,
}

export const GLOBAL_SOUTH_COUNTRY_TRACKS: readonly GlobalSouthCountryProfile[] =
  GLOBAL_SOUTH_COUNTRY_SLUGS.map((slug) => GLOBAL_SOUTH_COUNTRY_PROFILES[slug])

export const GLOBAL_SOUTH_PREFERRED_UNIVERSITIES: Record<
  GlobalSouthCountrySlug,
  readonly string[]
> = {
  myanmar: MYANMAR_PROFILE.preferredUniversitySlugs,
  ethiopia: ETHIOPIA_PROFILE.preferredUniversitySlugs,
  tanzania: TANZANIA_PROFILE.preferredUniversitySlugs,
  nepal: NEPAL_PROFILE.preferredUniversitySlugs,
}

export function getGlobalSouthCountryProfile(
  slug: string,
): GlobalSouthCountryProfile | null {
  return (GLOBAL_SOUTH_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? GLOBAL_SOUTH_COUNTRY_PROFILES[slug as GlobalSouthCountrySlug]
    : null
}
