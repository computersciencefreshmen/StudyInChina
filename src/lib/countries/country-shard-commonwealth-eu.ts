/**
 * Country-track shard: Commonwealth and Southern Europe source countries
 * (Canada, Australia, Spain, Italy).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts and
 * EuropeAmericasCountryProfile in ./country-shard-europe-americas.ts. Kept
 * completely dependency-free (no server-only import) so scripts and integrators
 * can load it directly; the integrator widens ALL_COUNTRY_SLUGS and merges
 * COMMONWEALTH_EU_COUNTRY_PROFILES and COMMONWEALTH_EU_PREFERRED_UNIVERSITIES.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed) and direct cycle-sensitive questions to official notices.
 */

export const COMMONWEALTH_EU_COUNTRY_SLUGS = [
  'canada',
  'australia',
  'spain',
  'italy',
] as const
export type CommonwealthEuCountrySlug = (typeof COMMONWEALTH_EU_COUNTRY_SLUGS)[number]

export interface CommonwealthEuCountryFaq {
  question: string
  answer: string
}

export interface CommonwealthEuCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface CommonwealthEuVerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel: 'bachelor' | 'master' | 'doctorate' | 'foundation' | 'language' | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface CommonwealthEuCountryProfile {
  slug: CommonwealthEuCountrySlug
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
  officialSources: CommonwealthEuCountryOfficialSource[]
  faqs: CommonwealthEuCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly CommonwealthEuVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: CommonwealthEuCountryOfficialSource[] = [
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

const WDOMS_SOURCE: CommonwealthEuCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: CommonwealthEuCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const CVASC_SOURCE: CommonwealthEuCountryOfficialSource = {
  title: 'Chinese Visa Application Service Centre (Official Portal)',
  publisher: 'Chinese Visa Application Service Centre',
  url: 'https://www.visaforchina.cn/',
}

const CANADA_PROFILE: CommonwealthEuCountryProfile = {
  slug: 'canada',
  countryName: 'Canada',
  metaTitle: 'Study in China from Canada (2027): X1 Visa, Jan 2024 Apostille, MCC & CSC Guide',
  metaDescription: 'English-language 2027 guide for Canadian applicants: why China’s 30-day visa-free policy excludes X1 degree study, Hague Apostille effective Jan 11, 2024 (international.gc.ca), CICIC/ECA credential rules, MCC (mcc.ca) medical checks, and verified catalog tuition.',
  eyebrow: 'Commonwealth Country Track · English Only',
  title: 'Canada to China: 2027 X1 Visa, Hague Apostille, MCC, AI & Clean Energy Guide',
  description: 'Navigate China’s 30-day visa-free exclusion for formal degrees, Canada’s Hague Apostille transition (effective January 11, 2024), CICIC and ECA credential recognition rules, MCC/WDOMS medical licensing checks, CSC scholarships, and confirmed English-taught degrees.',
  quickAnswer: 'Canadian applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Canada (ca.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Artificial Intelligence, Big Data, Sustainable & Renewable Energy, Green Environmental Infrastructure, Biomedical Engineering, Computer Science, Cell & Molecular Biology, Public Health, International Economics & Trade, China Studies, and pre-university pathways. Three Canada-specific compliance steps matter before booking flights: first, although China’s unilateral 30-day visa-free policy covers Canadian ordinary passport holders (extended through December 31, 2028) for business, tourism, family/friend visits, exchanges, and transit, formal degree study is explicitly excluded—long-term programs (>180 days) require an X1 student visa (<=180 days requires X2) filed through COVA online pre-review (consular.mfa.gov.cn/VISA/) before submitting your physical passport and biometrics to the Chinese Visa Application Service Centre serving your region (visaforchina.cn); second, Canada’s accession to the Hague Apostille Convention took effect on January 11, 2024, so the Chinese Embassy and Consulates in Canada no longer perform traditional consular legalization—use a single Apostille from Global Affairs Canada (international.gc.ca) for federal documents and designated provinces/territories, or from the competent provincial authority (such as Ontario, British Columbia, Alberta, Saskatchewan, or Quebec); third, review Government of Canada travel advice for China (travel.gc.ca/destinations/china), understand that CICIC (cicic.ca) coordinates credential information rather than granting licenses, and if considering medicine/MBBS in China, verify WDOMS listing (wdoms.org) AND Medical Council of Canada (mcc.ca) primary-source verification rules—immigration ECAs (WES, ICAS, IQAS) do NOT confer medical licensure. Catalog-verified tuition benchmarks include SUFE International Economics and Trade Bachelor at ¥15,000/semester (confirmed), Tsinghua SIGS AI, Big Data, and Sustainable Energy Masters at ¥33,000/yr (confirmed), Nanjing Medical University Public Health Master at ¥34,000/yr (confirmed), Zhejiang University Biomedical Engineering Bachelor at ¥42,800/yr (confirmed), SJTU Pre-University English Program (0.5 year) at ¥46,800/program (confirmed), Tsinghua Green Environmental Infrastructure Master at ¥62,000/yr (confirmed), Zhejiang University China Studies (MCS) Master at ¥66,000/yr (confirmed), and Wenzhou-Kean Computer Science and Biology BS degrees at ¥68,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'Apostille Jan 11, 2024',
    'MCC / CICIC Check',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes degrees',
    'GAC / provincial authorities',
    'No license from immigration ECA',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Canada Embassy Track)',
      'Canadian Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor ca.china-embassy.gov.cn notices, apply on campuschina.org with the cycle Agency Number, and check CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Canadian STEM and policy graduates targeting AI, Big Data, Clean Energy, Infrastructure, or China Studies',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm each host university’s 5-digit Agency Number directly on .edu.cn and apply within active Type B windows',
    ],
    [
      '3. Self-Funded AI, Energy, Bio & Business',
      'Applicants financing English-taught degrees across Shenzhen, Hangzhou, Shanghai, Nanjing, and Wenzhou',
      'Catalog benchmarks: ¥15,000/semester confirmed (SUFE Econ/Trade BS), ¥33,000/yr confirmed (Tsinghua SIGS AI, Big Data & Energy MS), ¥34,000/yr confirmed (NMU Public Health MS), ¥42,800/yr confirmed (ZJU Biomed Eng BS), ¥46,800/program confirmed (SJTU Pre-Univ), ¥62,000/yr confirmed (Tsinghua Green Infra MS), ¥66,000/yr confirmed (ZJU MCS), ¥68,000/yr confirmed (WKU CS & Bio BS)',
      'Apostille Canadian public documents via Global Affairs Canada or your province’s competent authority only where requested by .edu.cn or PSB',
    ],
    [
      '4. Pre-Medical / MBBS Licensing Verification',
      'Canadian applicants evaluating English-taught medical programs in China with MCC or USMLE goals',
      'Check catalog-confirmed MBBS listings directly and verify hospital clinical rotations before paying deposits',
      'Confirm WDOMS listing (wdoms.org) and Medical Council of Canada SVR/MCCQE rules (mcc.ca); check ECFMG Sponsor Notes (ecfmg.org) separately if targeting the U.S.',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa category first: China’s 30-day unilateral visa-free entry for Canadian ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchanges, and transit only. Formal degree study is excluded—programs over 180 days require an X1 visa (<=180 days requires X2).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Canadian passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/, upload requested digital scans, and wait for online pre-review approval before visiting the Visa Centre.',
    'After online review clears, submit your physical passport, printed COVA confirmation, Admission Notice, and JW201/JW202 at the Chinese Visa Application Service Centre in Canada (Ottawa, Toronto, Vancouver, Calgary, or Montreal per jurisdiction on visaforchina.cn) for mandatory X1 biometric collection.',
    'For Canadian documents requested by your university or local PSB, obtain a Hague Apostille (effective January 11, 2024)—never legacy embassy legalization—from Global Affairs Canada (international.gc.ca) or the designated provincial authority (Ontario, BC, Alberta, Saskatchewan, Quebec, etc.).',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Canadian citizens can enroll in a degree program under the 30-day visa-free policy—formal study is excluded, and long-term students must hold an X1 visa backed by JW201/JW202 before flying.',
    'Do NOT pay agents for Chinese Embassy consular legalization of Canadian documents—since January 11, 2024, Canada uses the Hague Apostille system via Global Affairs Canada or designated provincial authorities.',
    'Check the current Government of Canada travel advisory for China directly on travel.gc.ca/destinations/china before paying tuition deposits or booking non-refundable travel.',
    'Do not confuse immigration Educational Credential Assessments (WES, ICAS, IQAS) with medical licensure—Canadian medical registration runs through the Medical Council of Canada (mcc.ca / physiciansapply.ca) and provincial regulators, requiring WDOMS listing and primary-source verification.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or third-party recruiters.',
    'Retain exclusive personal ownership of your campuschina.org login, COVA application, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Canada',
      publisher: 'Chinese Embassy in Ottawa',
      url: 'https://ca.china-embassy.gov.cn/',
    },
    CVASC_SOURCE,
    {
      title: 'Global Affairs Canada — Apostille and Document Authentication Services',
      publisher: 'Global Affairs Canada',
      url: 'https://www.international.gc.ca/',
    },
    {
      title: 'Government of Canada — Travel Advice and Advisories for China',
      publisher: 'Global Affairs Canada',
      url: 'https://travel.gc.ca/destinations/china',
    },
    {
      title: 'Canadian Information Centre for International Credentials (CICIC)',
      publisher: 'Council of Ministers of Education, Canada (CMEC)',
      url: 'https://www.cicic.ca/',
    },
    {
      title: 'Medical Council of Canada (MCC) — Source Verification & IMGs',
      publisher: 'Medical Council of Canada',
      url: 'https://mcc.ca/',
    },
    {
      title: 'ECFMG — Medical School Requirements & Sponsor Notes (for U.S. pathway)',
      publisher: 'ECFMG / Intealth',
      url: 'https://www.ecfmg.org/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can Canadian citizens use China’s 30-day visa-free policy to start a university degree?',
      answer: 'No. While China’s unilateral 30-day visa-free policy for Canadian ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchanges, and transit, formal study, work, and journalism are explicitly excluded. Degree programs (>180 days) require an X1 visa filed through COVA and CVASC Canada (visaforchina.cn) with an Admission Notice and JW201/JW202.',
    },
    {
      question: 'How do Canadian diplomas, transcripts, or police checks get authenticated for China after January 11, 2024?',
      answer: 'Canada joined the Hague Apostille Convention effective January 11, 2024, so the Chinese Embassy and Consulates in Canada no longer issue traditional consular authentication. Obtain an Apostille directly from Global Affairs Canada (international.gc.ca) for federal documents and designated provinces/territories, or from the competent provincial authority (e.g., Ontario, British Columbia, Alberta, Saskatchewan, or Quebec). Always confirm certified translation rules with your enrolling Chinese university.',
    },
    {
      question: 'How are Chinese degrees evaluated back in Canada for jobs or immigration?',
      answer: 'CICIC (cicic.ca) serves as Canada’s national information hub for credential recognition and directs applicants to appropriate provincial regulators or designated assessment agencies. For federal immigration (Express Entry), Educational Credential Assessments (ECAs) are issued by designated bodies such as WES, ICAS, or IQAS; employers and universities conduct their own admissions or hiring evaluations.',
    },
    {
      question: 'Does a WES or ICAS assessment let a Chinese MBBS graduate practice medicine in Canada?',
      answer: 'No. An immigration ECA does not grant medical licensure or replace Medical Council of Canada (MCC) source verification. IMGs intending to practice in Canada must verify their school’s listing in WDOMS (wdoms.org) and follow MCC primary-source verification (physiciansapply.ca / mcc.ca), examination, and provincial regulatory pathways. If also considering the U.S. USMLE, confirm an active ECFMG Sponsor Note separately.',
    },
    {
      question: 'Which English-taught AI, Energy, Bio, Public Health, and Business programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include SUFE International Economics and Trade Bachelor (¥15,000/semester confirmed), Tsinghua SIGS AI, Big Data Technology, and Sustainable Energy Masters (¥33,000/yr confirmed), Nanjing Medical University Public Health Master (¥34,000/yr confirmed), Zhejiang University Biomedical Engineering Bachelor (¥42,800/yr confirmed), SJTU Pre-University English Program (0.5 year, ¥46,800/program confirmed), Tsinghua Green Environmental Infrastructure Master (¥62,000/yr confirmed), Zhejiang University China Studies (MCS) Master (¥66,000/yr confirmed), and Wenzhou-Kean Computer Science and Biology BS degrees (¥68,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Canada 2027 X1 Visa, Jan 2024 Apostille, Travel Advice, MCC & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'tsinghua-sigs-085400-03-master',
      universitySlug: 'tsinghua-university',
      programName: 'Artificial Intelligence',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085411-01-master',
      universitySlug: 'tsinghua-university',
      programName: 'Big Data Technology and Engineering',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085600-02-master',
      universitySlug: 'tsinghua-university',
      programName: 'Sustainable and Renewable Energy Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-university-masters-program-in-green-environmental-infrastructure-master',
      universitySlug: 'tsinghua-university',
      programName: 'Master\'s Program in Green Environmental Infrastructure',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥62,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-china-studies-mcs-master',
      universitySlug: 'zhejiang-university',
      programName: 'China Studies (MCS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥66,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-biomedical-engineering-bachelor',
      universitySlug: 'zhejiang-university',
      programName: 'Biomedical Engineering',
      universityName: 'Zhejiang University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥42,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'wenzhou-kean-university-computer-science-bs',
      universitySlug: 'wenzhou-kean-university',
      programName: 'Bachelor of Science in Computer Science',
      universityName: 'Wenzhou-Kean University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥68,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'wenzhou-kean-university-biology-cell-molecular-bs',
      universitySlug: 'wenzhou-kean-university',
      programName: 'Bachelor of Science in Biology (Cell and Molecular Biology Option)',
      universityName: 'Wenzhou-Kean University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥68,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'sjtu-pre-university-english-half-year-spring-2027',
      universitySlug: 'shanghai-jiao-tong-university',
      programName: 'Pre-University English Program (0.5 year)',
      universityName: 'Shanghai Jiao Tong University',
      degreeLevel: 'foundation',
      teachingLanguage: 'English',
      tuitionNote: '¥46,800/program (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'tsinghua-university',
    'zhejiang-university',
    'wenzhou-kean-university',
    'nanjing-medical-university',
    'shanghai-university-of-finance-and-economics',
    'shanghai-jiao-tong-university',
    'xiamen-university',
    'shanghai-international-studies-university',
    'east-china-normal-university',
    'beijing-university-of-posts-and-telecommunications',
    'harbin-institute-of-technology',
  ],
}

const AUSTRALIA_PROFILE: CommonwealthEuCountryProfile = {
  slug: 'australia',
  countryName: 'Australia',
  metaTitle: 'Study in China from Australia (2027): X1 Visa-Free Rule, DFAT Apostille, AMC & CSC Guide',
  metaDescription: 'English-language 2027 guide for Australian applicants: why China’s 30-day visa-free policy (extended through Dec 31, 2028) excludes X1 degree study, DFAT Apostille (smartraveller.gov.au), AMC (amc.org.au) medical checks, and verified catalog tuition.',
  eyebrow: 'Commonwealth Country Track · English Only',
  title: 'Australia to China: 2027 X1 Visa, DFAT Apostille, Ocean Tech, Energy & AMC Guide',
  description: 'Understand why Australia’s 30-day visa-free waiver excludes formal degree study, legalise Australian records through DFAT Apostilles, review Smartraveller and qualification-recognition pathways, check AMC rules before MBBS, and compare confirmed English-taught degrees.',
  quickAnswer: 'Australian applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Australia (au.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Ocean Technology & Oceanography, Climate Response, Environmental Science & Management, Sustainable & Renewable Energy, Civil Engineering, Finance, International Economics & Trade, International Relations, and Clinical Medicine (MBBS). Three Australia-specific compliance rules are essential before flying: first, China’s unilateral 30-day visa-free policy for Australian ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchanges, and transit ONLY—formal study, work, and journalism are explicitly excluded, so long-term degree programs (>180 days) require an X1 student visa (<=180 days requires X2) applied via COVA and CVASC Australia (visaforchina.cn) with an Admission Notice and JW201/JW202; second, since China joined the Hague Apostille Convention (November 7, 2023), Australian public documents destined for mainland China use a Hague Apostille issued by the Department of Foreign Affairs and Trade (DFAT) via Smartraveller notarial services (smartraveller.gov.au/consular-services/notarial-services)—private or academic copies typically require certification by an Australian Notary Public first; third, review Smartraveller travel advice (smartraveller.gov.au), check qualification-recognition guidance on education.gov.au/international-education (Australia has no single blanket degree-recognition agency, and the Department of Education is discontinuing its direct general overseas qualification assessment service), and if considering MBBS in China, verify WDOMS listing (wdoms.org) and Australian Medical Council (AMC) assessment pathways (amc.org.au) before paying any deposit. Catalog-verified tuition benchmarks include SUFE Finance Bachelor at ¥15,000/semester (confirmed), Chongqing University Civil Engineering Bachelor at ¥25,000/yr (confirmed), SISU International Relations Master at ¥26,000/yr (confirmed), BJUT International Economics & Trade Bachelor at ¥33,000/yr (confirmed), Tsinghua SIGS Ocean Technology and Sustainable Energy Masters at ¥33,000/yr (confirmed), Xi’an Jiaotong Environmental Science Master at ¥39,000/yr (confirmed), Zhejiang University Clinical Medicine (MBBS) at ¥42,800/yr (confirmed), Xiamen Environmental Management Master at ¥45,000/yr (confirmed), and Xiamen Physical Oceanography and Climate Response PhDs at ¥55,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'DFAT Apostille (AU)',
    'AMC / WDOMS Check',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes degrees',
    'smartraveller.gov.au notarial',
    'amc.org.au IMG pathway',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Australia Embassy Track)',
      'Australian Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor au.china-embassy.gov.cn notices, submit on campuschina.org with the cycle Agency Number, and confirm CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Australian graduates targeting Ocean Tech, Climate, Clean Energy, Environmental Science, Civil, or IR',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded Ocean, Energy, Civil & Finance',
      'Applicants financing English-medium degrees across Xiamen, Shenzhen, Xi’an, Chongqing, Shanghai, and Beijing',
      'Catalog benchmarks: ¥15,000/semester confirmed (SUFE Finance BS), ¥25,000/yr confirmed (CQU Civil BS), ¥26,000/yr confirmed (SISU IR MS), ¥33,000/yr confirmed (BJUT Econ/Trade BS, Tsinghua SIGS Ocean & Energy MS), ¥39,000/yr confirmed (XJTU Env MS), ¥45,000/yr confirmed (Xiamen Env Mgmt MS), ¥55,000/yr confirmed (Xiamen Oceanography & Climate PhD)',
      'Use DFAT Apostilles (with Notary Public certification where required) only for documents requested by your enrolling .edu.cn university or PSB',
    ],
    [
      '4. Pre-Medical / MBBS Verification Track',
      'Australian applicants evaluating Chinese MBBS degrees intending to return under AHPRA/AMC',
      'Catalog benchmark: ¥42,800/yr confirmed (Zhejiang University Clinical Medicine MBBS)',
      'Confirm WDOMS listing (wdoms.org) AND current Australian Medical Council (amc.org.au) IMG assessment, primary-source verification, and English requirements before enrolling',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa category first: China’s 30-day unilateral visa-free policy for Australian ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchanges, and transit ONLY. Study, work, and journalism are explicitly excluded—degree study (>180 days) requires an X1 visa.',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Australian passport number, full legal name, and date of birth match verbatim.',
    'Complete the online COVA visa form (consular.mfa.gov.cn/VISA/) and follow jurisdiction submission rules posted on au.china-embassy.gov.cn and CVASC Australia (visaforchina.cn).',
    'Attend your assigned CVASC office in Australia (Canberra, Sydney, Melbourne, Brisbane, Perth, or Adelaide as directed) for X1 document submission and mandatory biometric fingerprint collection.',
    'If your university or local PSB requests legalized Australian documents, obtain a DFAT Apostille (smartraveller.gov.au/consular-services/notarial-services) rather than legacy Chinese Embassy legalization—private or academic certificate copies typically require an Australian Notary Public first.',
    'Within 30 days of arriving in China on an X1 visa, complete local residence registration and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any recruiter claiming Australians can enter China under the 30-day visa-free waiver to start a university degree—formal study is explicitly excluded, and long-term programs require an X1 visa backed by JW201/JW202.',
    'Do NOT pay brokers for Chinese Embassy legalization stamps in Canberra—use DFAT’s official Apostille service (smartraveller.gov.au/consular-services/notarial-services).',
    'Review the latest Smartraveller advisory for China directly on smartraveller.gov.au before paying tuition deposits or booking airfare.',
    'Be wary of agencies promising automatic Australian degree recognition or automatic AHPRA registration—regulated professions require dedicated skills assessing authorities, and MBBS graduates must meet AMC (amc.org.au) primary-source verification and exam pathways.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app intermediaries.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Australia',
      publisher: 'Chinese Embassy in Canberra',
      url: 'https://au.china-embassy.gov.cn/',
    },
    CVASC_SOURCE,
    {
      title: 'Smartraveller — Notarial Services (DFAT Apostilles)',
      publisher: 'Department of Foreign Affairs and Trade (DFAT)',
      url: 'https://www.smartraveller.gov.au/consular-services/notarial-services',
    },
    {
      title: 'Smartraveller — Official Australian Travel Advice',
      publisher: 'Department of Foreign Affairs and Trade (DFAT)',
      url: 'https://www.smartraveller.gov.au/',
    },
    {
      title: 'Australian Department of Education — International Education & Recognition',
      publisher: 'Australian Government Department of Education',
      url: 'https://www.education.gov.au/international-education',
    },
    {
      title: 'Australian Medical Council (AMC) — International Medical Graduates',
      publisher: 'Australian Medical Council',
      url: 'https://www.amc.org.au/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can Australian ordinary passport holders enter China visa-free for 30 days to study a degree?',
      answer: 'No. China extended its unilateral 30-day visa-free policy for Australian ordinary passport holders through December 31, 2028, covering business, tourism, family/friend visits, exchanges, and transit only. Formal study, work, and journalism are explicitly excluded (au.china-embassy.gov.cn / visaforchina.cn). Programs exceeding 180 days require an X1 student visa obtained before departure.',
    },
    {
      question: 'How do Australian applicants authenticate academic or police documents for China?',
      answer: 'Australia and mainland China both participate in the Hague Apostille Convention. Submit original public documents—or Notary Public–certified copies of private/academic documents—to DFAT for a Hague Apostille via Smartraveller notarial services (smartraveller.gov.au/consular-services/notarial-services). Legacy Chinese Embassy consular legalization is no longer required for Apostille-eligible public documents.',
    },
    {
      question: 'How are Chinese university degrees recognized in Australia?',
      answer: 'Australia has no single central agency that grants universal degree recognition for all purposes. Check education.gov.au/international-education for current frameworks (noting the Department of Education is discontinuing its direct general overseas qualification assessment service). Migration requires the designated Skills Assessing Authority for your occupation, regulated professions require licensing boards, and universities or employers assess degrees independently.',
    },
    {
      question: 'What must Australian students verify before enrolling in a Chinese MBBS program?',
      answer: 'Confirm the university’s listing in WDOMS (wdoms.org) AND review the Australian Medical Council (amc.org.au) pathways for International Medical Graduates (IMGs), including primary-source verification and examination requirements required for registration with the Medical Board of Australia / AHPRA. Do not rely on agent brochures promising automatic equivalency.',
    },
    {
      question: 'Which English-taught Ocean, Climate, Environmental, Civil, Finance, and MBBS programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include SUFE Finance Bachelor (¥15,000/semester confirmed), Chongqing University Civil Engineering Bachelor (¥25,000/yr confirmed), SISU International Relations Master (¥26,000/yr confirmed), BJUT International Economics and Trade Bachelor (¥33,000/yr confirmed), Tsinghua SIGS Ocean Technology and Sustainable Energy Masters (¥33,000/yr confirmed), Xi’an Jiaotong Environmental Science Master (¥39,000/yr confirmed), Zhejiang University Clinical Medicine MBBS (¥42,800/yr confirmed), Xiamen Environmental Management Master (¥45,000/yr confirmed), and Xiamen Physical Oceanography and Climate Response PhDs (¥55,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Australia 2027 X1 Visa, DFAT Apostille, Smartraveller, AMC & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'tsinghua-sigs-085400-09-master',
      universitySlug: 'tsinghua-university',
      programName: 'Ocean Technology and Engineering',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-doctorate-english-070701-e74ff989',
      universitySlug: 'xiamen-university',
      programName: 'Physical Oceanography',
      universityName: 'Xiamen University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote: '¥55,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-doctorate-english-0707z3-e74ff989',
      universitySlug: 'xiamen-university',
      programName: 'Response to climate change',
      universityName: 'Xiamen University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote: '¥55,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-environmental-management-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Environmental Management',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'tsinghua-sigs-085700-03-master',
      universitySlug: 'tsinghua-university',
      programName: 'Sustainable and Renewable Energy Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xjtu-environmental-science-and-engineering-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Environmental Science and Engineering',
      universityName: 'Xi\'an Jiaotong University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'shanghai-university-of-finance-and-economics-finance-bachelor',
      universitySlug: 'shanghai-university-of-finance-and-economics',
      programName: 'Finance',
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
      programSlug: 'shanghai-international-studies-university-international-relations-master',
      universitySlug: 'shanghai-international-studies-university',
      programName: 'International Relations',
      universityName: 'Shanghai International Studies University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥26,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'zhejiang-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥42,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'xiamen-university',
    'tsinghua-university',
    'chongqing-university',
    'xian-jiaotong-university',
    'shanghai-university-of-finance-and-economics',
    'beijing-university-of-technology',
    'shanghai-international-studies-university',
    'zhejiang-university',
    'nanjing-medical-university',
    'harbin-institute-of-technology',
    'east-china-normal-university',
  ],
}

const SPAIN_PROFILE: CommonwealthEuCountryProfile = {
  slug: 'spain',
  countryName: 'Spain',
  metaTitle: 'Study in China from Spain (2027): X1 Visa-Free Rule, Apostille, Homologación & MIR Guide',
  metaDescription: 'English-language 2027 guide for Spanish applicants: why China’s 30-day visa-free policy (extended through Dec 31, 2028) excludes X1 degree study, Ministerio de Justicia Apostille, homologación (universidades.sede.gob.es), MIR medical rules (sanidad.gob.es), and verified tuition.',
  eyebrow: 'EU / Southern Europe Country Track · English Only',
  title: 'Spain to China: 2027 X1 Visa, Apostille, Architecture, Design, Trade & Homologación Guide',
  description: 'Understand why Spain’s 30-day visa-free waiver excludes formal degree study, apostille Spanish public documents via Ministerio de Justicia, navigate homologación and MIR rules in Spain, and explore confirmed English-taught Architecture, Design, Business, Trade, and Law degrees.',
  quickAnswer: 'Spanish applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A notices publicized by the Chinese Embassy in Spain (es.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Architecture, Urban & Regional Planning, Design, Visual Communication & Environmental Design, International Business, MBA, Digital Economy, International Commercial Law, and Global China immersion. Three Spain-specific compliance rules are essential before enrolling: first, China’s unilateral 30-day visa-free policy for Spanish ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchanges, and transit ONLY—formal degree study, work, and journalism are explicitly excluded, so long-term programs (>180 days) require an X1 student visa (<=180 days requires X2) obtained in advance through COVA and CVASC Spain (visaforchina.cn) with an Admission Notice and JW201/JW202; second, since China joined the Hague Apostille Convention (November 7, 2023), the Chinese Embassy in Madrid and Consulate in Barcelona no longer perform traditional consular legalization for Spanish public documents—obtain the Apostilla de la Haya from the Ministerio de Justicia (mjusticia.gob.es) for administrative/judicial documents (including Apostilla Electrónica) or via the Colegios de Notarios for notarial records; third, for returning Chinese degrees in Spain, apply through the Ministerio de Ciencia, Innovación y Universidades portal (universidades.sede.gob.es) for homologación (regulated professions) or declaración de equivalencia (academic level), with apostilled documents and sworn Spanish translations (traducción jurada)—and note that Chinese MBBS degrees receive no automatic EU recognition, requiring homologación before sitting Spain’s MIR specialty residency exam (sanidad.gob.es). Catalog-verified tuition benchmarks include HDU Digital Economy Bachelor at ¥18,000/yr (confirmed), ECNU Global China Program at ¥20,000/semester (confirmed), ECUPL International Commercial Law Bachelor at ¥30,000/yr (confirmed), Tsinghua SIGS Architecture Master at ¥33,000/yr (confirmed), GDUFS International Business Bachelor at ¥33,800/yr (confirmed), Xiamen Urban & Regional Planning Master at ¥45,000/yr (confirmed), Wenzhou-Kean Architecture BFA at ¥68,000/yr (confirmed), Xiamen Environmental Design and Visual Communication Design Bachelors at ¥90,000/yr (confirmed), GDUFS International MBA at ¥108,000/program (confirmed), and Xiamen Design Master at ¥120,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'Apostilla de la Haya',
    'Homologación / MIR',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes degrees',
    'mjusticia.gob.es / Notarios',
    'universidades.sede.gob.es',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Spain Embassy Track)',
      'Spanish Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor es.china-embassy.gov.cn notices, apply on campuschina.org with the cycle Agency Number, and check CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Spanish graduates targeting Architecture, Urban Planning, Design, Trade, Digital Economy, or Law',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply during active Type B windows',
    ],
    [
      '3. Self-Funded Architecture, Design & Business',
      'Applicants financing English-medium degrees across Xiamen, Shenzhen, Wenzhou, Guangzhou, Hangzhou, and Shanghai',
      'Catalog benchmarks: ¥18,000/yr confirmed (HDU Digital Econ BS), ¥20,000/semester confirmed (ECNU Global China), ¥30,000/yr confirmed (ECUPL Law BS), ¥33,000/yr confirmed (Tsinghua SIGS Arch MS), ¥33,800/yr confirmed (GDUFS Int’l Business BS), ¥45,000/yr confirmed (Xiamen Urban Plan MS), ¥68,000/yr confirmed (WKU Arch BFA), ¥90,000/yr confirmed (Xiamen Design BS), ¥108,000/program confirmed (GDUFS MBA), ¥120,000/yr confirmed (Xiamen Design MS)',
      'Use Apostilla de la Haya (mjusticia.gob.es or Colegios de Notarios) only for documents requested by your enrolling .edu.cn university or PSB',
    ],
    [
      '4. Homologación & Medical (MIR) Track',
      'Spanish graduates bringing Chinese degrees back to regulated professions in Spain',
      'Administrative fees and processing timelines vary—verify directly on universidades.sede.gob.es and sanidad.gob.es',
      'Chinese MBBS degrees have NO automatic EU recognition; secure homologación (apostilled transcripts + traducción jurada) before registering for the MIR exam',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa requirement first: China’s 30-day unilateral visa-free policy for Spanish ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchanges, and transit ONLY. Study, work, and journalism are explicitly excluded—degree programs (>180 days) require an X1 student visa.',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Spanish passport number, full legal name, and date of birth match verbatim.',
    'Complete the online COVA visa application (consular.mfa.gov.cn/VISA/) and follow current filing instructions published on es.china-embassy.gov.cn and CVASC Spain (visaforchina.cn).',
    'Attend your assigned CVASC office in Spain (Madrid or Barcelona per jurisdiction) for document verification and mandatory X1 biometric fingerprint collection, bringing your passport, COVA printout, Admission Notice, and JW201/JW202.',
    'For Spanish public documents requested by Chinese authorities or universities, obtain the Apostilla de la Haya from the Ministerio de Justicia (mjusticia.gob.es) or Colegios de Notarios (for notarial records)—legacy Chinese Embassy legalization is no longer issued.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Spanish passport holders can start a university degree in China under the 30-day visa-free waiver—formal study is explicitly excluded, and degree students require an X1 visa backed by JW201/JW202.',
    'Do NOT pay intermediaries for Chinese Embassy legalization stamps in Madrid or Barcelona—since China joined the Hague Apostille Convention, use the official Apostilla de la Haya via mjusticia.gob.es or Colegios de Notarios.',
    'Remember that regulated professions (including Architecture and Medicine) require formal homologación in Spain via universidades.sede.gob.es—do not believe agents claiming automatic EU recognition of Chinese degrees.',
    'For medical degrees targeting Spain’s public health system, confirm WDOMS listing (wdoms.org) AND plan for homologación plus the MIR exam via Ministerio de Sanidad (sanidad.gob.es) before committing.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Spain',
      publisher: 'Chinese Embassy in Madrid',
      url: 'https://es.china-embassy.gov.cn/',
    },
    CVASC_SOURCE,
    {
      title: 'Ministerio de Justicia — Legalización Única / Apostilla de la Haya',
      publisher: 'Ministerio de Justicia (Spain)',
      url: 'https://www.mjusticia.gob.es/',
    },
    {
      title: 'Sede Electrónica — Homologación y Equivalencia de Títulos Extranjeros',
      publisher: 'Ministerio de Ciencia, Innovación y Universidades (Spain)',
      url: 'https://universidades.sede.gob.es/',
    },
    {
      title: 'Ministerio de Sanidad — Formación Sanitaria Especializada (MIR)',
      publisher: 'Ministerio de Sanidad (Spain)',
      url: 'https://www.sanidad.gob.es/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can Spanish citizens enter China visa-free for 30 days to begin a degree program?',
      answer: 'No. China extended its unilateral 30-day visa-free policy for Spanish ordinary passport holders through December 31, 2028, covering business, tourism, family/friend visits, exchanges, and transit only. Formal study, work, and journalism are explicitly excluded (es.china-embassy.gov.cn). Long-term degree study (>180 days) requires an X1 visa filed in advance via COVA and CVASC Spain (visaforchina.cn).',
    },
    {
      question: 'How do Spanish applicants apostille academic or public documents for use in China?',
      answer: 'Because China joined the Hague Apostille Convention (November 7, 2023), the Chinese Embassy in Madrid and Consulate in Barcelona no longer provide consular legalization for Spanish public documents. Request the Apostilla de la Haya from the Ministerio de Justicia (mjusticia.gob.es) for administrative/judicial documents (including Apostilla Electrónica) or from the Colegios de Notarios for notarial records.',
    },
    {
      question: 'How are Chinese university degrees recognized back in Spain?',
      answer: 'Apply online via the Ministerio de Ciencia, Innovación y Universidades portal (universidades.sede.gob.es) for homologación (needed for regulated professions) or declaración de equivalencia (academic level recognition). Submissions require apostilled foreign public documents and sworn translations into Spanish (traducción jurada).',
    },
    {
      question: 'Are Chinese MBBS degrees automatically recognized in Spain for the MIR exam?',
      answer: 'No. Non-EU medical degrees do not receive automatic EU recognition. Graduates must obtain formal homologación of their medical degree in Spain (universidades.sede.gob.es) and satisfy all Ministry of Health (sanidad.gob.es) eligibility and residency rules before sitting the competitive MIR specialized medical training exam.',
    },
    {
      question: 'Which English-taught Architecture, Design, Business, Trade, and Law programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include HDU Digital Economy Bachelor (¥18,000/yr confirmed), ECNU Global China Program (¥20,000/semester confirmed), ECUPL International Commercial Law Bachelor (¥30,000/yr confirmed), Tsinghua SIGS Architecture Master (¥33,000/yr confirmed), GDUFS International Business Bachelor (¥33,800/yr confirmed), Xiamen Urban & Regional Planning Master (¥45,000/yr confirmed), Wenzhou-Kean Architecture BFA (¥68,000/yr confirmed), Xiamen Environmental Design and Visual Communication Design Bachelors (¥90,000/yr confirmed), GDUFS MBA (¥108,000/program confirmed), and Xiamen Design Master (¥120,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Spain 2027 X1 Visa, Apostilla de la Haya, Homologación, MIR & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'xiamen-university-urban-and-regional-planning-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Urban and Regional Planning',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-design-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Design',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥120,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-environmental-design-bachelor',
      universitySlug: 'xiamen-university',
      programName: 'Environmental Design',
      universityName: 'Xiamen University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥90,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-visual-communication-design-bachelor',
      universitySlug: 'xiamen-university',
      programName: 'Visual Communication Design',
      universityName: 'Xiamen University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥90,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'wenzhou-kean-university-architecture-bfa',
      universitySlug: 'wenzhou-kean-university',
      programName: 'Bachelor of Fine Arts in Architecture',
      universityName: 'Wenzhou-Kean University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥68,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085100-01-master',
      universitySlug: 'tsinghua-university',
      programName: 'Master of Architecture in Future Human Habitats Design',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'gap-prog-gdufs-mba-international-2026-master',
      universitySlug: 'guangdong-university-of-foreign-studies',
      programName: 'MBA Program for International Students',
      universityName: 'Guangdong University of Foreign Studies',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥108,000/program (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave8-ecupl-international-commercial-law-bachelor-bachelor',
      universitySlug: 'east-china-university-of-political-science-and-law',
      programName: 'Law — International Commercial Law (Bachelor\'s Program)',
      universityName: 'East China University of Political Science and Law',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-hdu-digital-economy-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Digital Economy (Digital Trade)',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥18,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'east-china-normal-university-global-china-program',
      universitySlug: 'east-china-normal-university',
      programName: 'Global China Program',
      universityName: 'East China Normal University',
      degreeLevel: 'other',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'xiamen-university',
    'wenzhou-kean-university',
    'tsinghua-university',
    'guangdong-university-of-foreign-studies',
    'east-china-university-of-political-science-and-law',
    'hangzhou-dianzi-university',
    'east-china-normal-university',
    'shanghai-international-studies-university',
    'zhejiang-university',
    'shanghai-university-of-finance-and-economics',
    'donghua-university',
  ],
}

const ITALY_PROFILE: CommonwealthEuCountryProfile = {
  slug: 'italy',
  countryName: 'Italy',
  metaTitle: 'Study in China from Italy (2027): X1 Visa-Free Rule, Apostille, CIMEA & Salute Guide',
  metaDescription: 'English-language 2027 guide for Italian applicants: why China’s 30-day visa-free policy (extended through Dec 31, 2028) excludes X1 degree study, Prefettura/Procura Apostille, CIMEA (cimea.it) comparability, Ministero della Salute (salute.gov.it) medical rules, and verified tuition.',
  eyebrow: 'EU / Southern Europe Country Track · English Only',
  title: 'Italy to China: 2027 X1 Visa, Apostille, Design, Mechanical, Food Science & CIMEA Guide',
  description: 'Navigate China’s 30-day visa-free exclusion for formal degrees, Italian Prefettura/Procura Hague Apostilles, CIMEA comparability statements, Ministero della Salute medical recognition rules, CSC scholarships, and confirmed English-taught Design, Engineering, Food Science, and Business programs.',
  quickAnswer: 'Italian applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Italy (it.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Urban Systems, Design Science, Interactive Media & Computational Arts, Mechanical Engineering, Food Science & Engineering, Pharmacy, iMBA, and Mandarin language immersion. Three Italy-specific compliance rules are essential before flying: first, China’s unilateral 30-day visa-free policy for Italian ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchanges, and transit ONLY—formal degree study, work, and journalism are explicitly excluded, so long-term degree programs (>180 days) require an X1 student visa (<=180 days requires X2) applied via COVA and CVASC Italy (visaforchina.cn) with an Admission Notice and JW201/JW202; second, since China joined the Hague Apostille Convention (November 7, 2023), the Chinese Embassy in Rome and Consulates in Milan and Florence no longer issue traditional consular legalization for Italian public documents—obtain the Apostille from the Prefettura–UTG (interno.gov.it / prenotaprefettura.it) for administrative, school, and civil records, or from the Procura della Repubblica for judicial and notarial documents; third, for academic comparability in Italy, use CIMEA (cimea.it, Italy’s official ENIC-NARIC center) for Attestati di Comparabilità and Verifica—and remember that non-EU medical degrees (MBBS) receive no automatic recognition in Italy and require formal professional recognition through the Ministero della Salute (salute.gov.it, DGPROF). Catalog-verified tuition benchmarks include SWJTU Elementary Chinese Language at ¥7,000/semester (confirmed), ZJUT Food Science & Engineering and Pharmacy Masters at ¥24,800/yr (confirmed), BIT Mechanical Engineering Bachelor at ¥30,000/yr (confirmed), Tsinghua SIGS Internet+Innovation Design and NPU Design Science Masters at ¥33,000/yr (confirmed), HIT Mechanical Engineering Master at ¥34,000/yr (confirmed), Tsinghua SIGS Interactive Media Design Master at ¥75,000/yr (confirmed), Tsinghua SIGS Urban Systems Master at ¥120,000/program (confirmed), Zhejiang University iMBA at ¥218,000/program (confirmed), and HKUST (Guangzhou) MFA in Computational Arts at ¥360,000/program (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'Prefettura / Procura',
    'CIMEA / Salute Check',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes degrees',
    'Italian Apostille authorities',
    'cimea.it / salute.gov.it',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Italy Embassy Track)',
      'Italian Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor it.china-embassy.gov.cn notices, submit on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Italian graduates targeting Design, Urban Systems, Mechanical, Food Science, Pharmacy, or Computational Arts',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Confirm each host university’s 5-digit Agency Number directly on .edu.cn and apply within active Type B windows',
    ],
    [
      '3. Self-Funded Design, Engineering & Food',
      'Applicants financing English-medium degrees across Shenzhen, Xi’an, Beijing, Harbin, Hangzhou, and Guangzhou',
      'Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Chinese), ¥24,800/yr confirmed (ZJUT Food Sci & Pharmacy MS), ¥30,000/yr confirmed (BIT Mech BS), ¥33,000/yr confirmed (Tsinghua Innovation Design & NPU Design Sci MS), ¥34,000/yr confirmed (HIT Mech MS), ¥75,000/yr confirmed (Tsinghua Interactive Media MS), ¥120,000/program confirmed (Tsinghua Urban Systems MS), ¥218,000/program confirmed (ZJU iMBA), ¥360,000/program confirmed (HKUST-GZ MFA)',
      'Obtain Apostille from Prefettura–UTG (administrative/civil) or Procura della Repubblica (judicial/notarial) only where requested by .edu.cn or PSB',
    ],
    [
      '4. CIMEA & Medical (Salute) Verification',
      'Italian graduates preparing Chinese degrees for university enrollment or regulated professions in Italy',
      'CIMEA and ministerial processing rules/fees vary—verify directly on cimea.it and salute.gov.it',
      'CIMEA Attestato di Comparabilità supports academic transparency; Chinese MBBS degrees need formal Ministero della Salute (DGPROF) recognition',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa requirement first: China’s 30-day unilateral visa-free entry for Italian ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchanges, and transit ONLY. Study, work, and journalism are explicitly excluded—degree study (>180 days) requires an X1 visa.',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Italian passport number, full legal name, and date of birth match verbatim.',
    'Complete the online COVA visa application (consular.mfa.gov.cn/VISA/) and follow submission instructions published on it.china-embassy.gov.cn and CVASC Italy (visaforchina.cn).',
    'Attend your assigned CVASC office in Italy (Rome, Milan, or Florence per jurisdiction) for document submission and mandatory X1 biometric fingerprint collection, bringing your passport, COVA printout, Admission Notice, and JW201/JW202.',
    'For Italian public documents requested by Chinese universities or authorities, obtain a Hague Apostille from the Prefettura–UTG (interno.gov.it / prenotaprefettura.it) for administrative/school/civil records or from the Procura della Repubblica for judicial and notarial records—legacy embassy legalization is discontinued.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Italian passport holders can begin a degree program in China under the 30-day visa-free waiver—formal study is explicitly excluded, and long-term students need an X1 visa backed by JW201/JW202.',
    'Do NOT pay intermediaries for Chinese Embassy consular legalization in Rome, Milan, or Florence—since China joined the Hague Apostille Convention, use the Italian Prefettura–UTG or Procura della Repubblica for Apostilles.',
    'Remember that CIMEA Attestati di Comparabilità (cimea.it) provide academic comparability guidance—they are NOT a license to practice regulated professions in Italy.',
    'Before enrolling in a Chinese MBBS degree intending to practice medicine in Italy, verify WDOMS listing (wdoms.org) AND review Ministero della Salute (salute.gov.it, DGPROF) non-EU recognition requirements.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal bank accounts or messenger-app agents.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Italy',
      publisher: 'Chinese Embassy in Rome',
      url: 'https://it.china-embassy.gov.cn/',
    },
    CVASC_SOURCE,
    {
      title: 'Ministero dell’Interno — Prefetture (Legalizzazione e Apostille)',
      publisher: 'Ministero dell’Interno (Italy)',
      url: 'https://www.interno.gov.it/',
    },
    {
      title: 'Prenota Prefettura — Appointment Portal for Legalisation & Apostille',
      publisher: 'Ministero dell’Interno (Italy)',
      url: 'https://prenotaprefettura.it/',
    },
    {
      title: 'CIMEA — ENIC-NARIC Academic Comparability & Verification',
      publisher: 'CIMEA (Italy)',
      url: 'https://www.cimea.it/',
    },
    {
      title: 'Ministero della Salute — Riconoscimento Titoli Esteri (Medicina)',
      publisher: 'Ministero della Salute (Italy)',
      url: 'https://www.salute.gov.it/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can Italian citizens enter China visa-free for 30 days to attend a university degree?',
      answer: 'No. China extended its unilateral 30-day visa-free policy for Italian ordinary passport holders through December 31, 2028, covering business, tourism, family/friend visits, exchanges, and transit only. Formal study, work, and journalism are explicitly excluded (it.china-embassy.gov.cn). Long-term degree programs (>180 days) require an X1 student visa applied in advance via COVA and CVASC Italy (visaforchina.cn).',
    },
    {
      question: 'Where do Italian documents get apostilled for use in mainland China?',
      answer: 'Since China joined the Hague Apostille Convention (November 7, 2023), the Chinese Embassy in Rome and Consulates in Milan and Florence no longer process traditional consular legalization for Italian public documents. Administrative, school, and civil records are apostilled by the Prefettura–UTG (interno.gov.it / prenotaprefettura.it); judicial and notarial records are apostilled by the Procura della Repubblica.',
    },
    {
      question: 'How are Chinese university qualifications compared against Italian degrees?',
      answer: 'CIMEA (cimea.it), Italy’s official ENIC-NARIC center, issues Attestati di Comparabilità and Attestati di Verifica describing the nature and level of foreign degrees relative to the Italian higher education system, helping universities and institutions review applications. Credential verification inside China is handled by CHSI (chsi.com.cn/en/).',
    },
    {
      question: 'Can Chinese MBBS graduates practice medicine automatically in Italy?',
      answer: 'No. Non-EU medical qualifications receive no automatic recognition in Italy. Graduates seeking authorization to practice medicine must submit a formal professional recognition request (riconoscimento dei titoli esteri) to the Ministero della Salute — DGPROF (salute.gov.it).',
    },
    {
      question: 'Which English-taught Design, Urban Systems, Mechanical, Food Science, and Business programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include SWJTU Elementary Chinese Language (¥7,000/semester confirmed), ZJUT Food Science & Engineering and Pharmacy Masters (¥24,800/yr confirmed), BIT Mechanical Engineering Bachelor (¥30,000/yr confirmed), Tsinghua SIGS Internet+Innovation Design and NPU Design Science Masters (¥33,000/yr confirmed), HIT Mechanical Engineering Master (¥34,000/yr confirmed), Tsinghua SIGS Interactive Media Design Master (¥75,000/yr confirmed), Tsinghua SIGS Urban Systems Master (¥120,000/program confirmed), Zhejiang University iMBA (¥218,000/program confirmed), and HKUST (Guangzhou) MFA in Computational Arts (¥360,000/program confirmed).',
    },
  ],
  alertTargetLabel: 'Italy 2027 X1 Visa, Prefettura/Procura Apostille, CIMEA, Salute & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'tsinghua-sigs-085300-01-master',
      universitySlug: 'tsinghua-university',
      programName: 'Master of Urban Systems in Human Habitats',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥120,000/program (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-05-master',
      universitySlug: 'tsinghua-university',
      programName: 'Interactive Media Design and Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥75,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-10-master',
      universitySlug: 'tsinghua-university',
      programName: 'Internet+Innovation Design',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-3da7783abd6c',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Design Science',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'harbin-institute-of-technology-mechanical-engineering-master',
      universitySlug: 'harbin-institute-of-technology',
      programName: 'Mechanical Engineering',
      universityName: 'Harbin Institute of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥34,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zjut-food-science-and-engineering-master-english',
      universitySlug: 'zhejiang-university-of-technology',
      programName: 'Food Science and Engineering',
      universityName: 'Zhejiang University of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥24,800/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zjut-pharmacy-master-english',
      universitySlug: 'zhejiang-university-of-technology',
      programName: 'Pharmacy',
      universityName: 'Zhejiang University of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥24,800/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'vm-hkust-gz-mfa-computational-arts-master',
      universitySlug: 'hkust-guangzhou',
      programName: 'Master of Fine Arts in Computational Arts',
      universityName: 'The Hong Kong University of Science and Technology (Guangzhou)',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥360,000/program (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-business-administration-master',
      universitySlug: 'zhejiang-university',
      programName: 'Business Administration (iMBA)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥218,000/program (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
    'tsinghua-university',
    'northwestern-polytechnical-university',
    'beijing-institute-of-technology',
    'harbin-institute-of-technology',
    'zhejiang-university-of-technology',
    'hkust-guangzhou',
    'zhejiang-university',
    'southwest-jiaotong-university',
    'xiamen-university',
    'east-china-normal-university',
    'donghua-university',
  ],
}

export const COMMONWEALTH_EU_COUNTRY_PROFILES: Record<
  CommonwealthEuCountrySlug,
  CommonwealthEuCountryProfile
> = {
  canada: CANADA_PROFILE,
  australia: AUSTRALIA_PROFILE,
  spain: SPAIN_PROFILE,
  italy: ITALY_PROFILE,
}

export const COMMONWEALTH_EU_COUNTRY_TRACKS: readonly CommonwealthEuCountryProfile[] =
  COMMONWEALTH_EU_COUNTRY_SLUGS.map((slug) => COMMONWEALTH_EU_COUNTRY_PROFILES[slug])

export const COMMONWEALTH_EU_PREFERRED_UNIVERSITIES: Record<
  CommonwealthEuCountrySlug,
  readonly string[]
> = {
  canada: CANADA_PROFILE.preferredUniversitySlugs,
  australia: AUSTRALIA_PROFILE.preferredUniversitySlugs,
  spain: SPAIN_PROFILE.preferredUniversitySlugs,
  italy: ITALY_PROFILE.preferredUniversitySlugs,
}

export function getCommonwealthEuCountryProfile(
  slug: string,
): CommonwealthEuCountryProfile | null {
  return (COMMONWEALTH_EU_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? COMMONWEALTH_EU_COUNTRY_PROFILES[slug as CommonwealthEuCountrySlug]
    : null
}
