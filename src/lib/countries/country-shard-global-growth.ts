/**
 * Country-track shard: Global Growth source countries
 * (United Arab Emirates, Mexico, Colombia, Poland).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts and
 * CommonwealthEuCountryProfile in ./country-shard-commonwealth-eu.ts. Kept
 * completely dependency-free (no server-only import) so scripts and integrators
 * can load it directly; the integrator widens ALL_COUNTRY_SLUGS and merges
 * GLOBAL_GROWTH_COUNTRY_PROFILES and GLOBAL_GROWTH_PREFERRED_UNIVERSITIES.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed) and direct cycle-sensitive questions to official notices.
 */

export const GLOBAL_GROWTH_COUNTRY_SLUGS = [
  'united-arab-emirates',
  'mexico',
  'colombia',
  'poland',
] as const
export type GlobalGrowthCountrySlug = (typeof GLOBAL_GROWTH_COUNTRY_SLUGS)[number]

export interface GlobalGrowthCountryFaq {
  question: string
  answer: string
}

export interface GlobalGrowthCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface GlobalGrowthVerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel: 'bachelor' | 'master' | 'doctorate' | 'foundation' | 'language' | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface GlobalGrowthCountryProfile {
  slug: GlobalGrowthCountrySlug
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
  officialSources: GlobalGrowthCountryOfficialSource[]
  faqs: GlobalGrowthCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly GlobalGrowthVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: GlobalGrowthCountryOfficialSource[] = [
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

const WDOMS_SOURCE: GlobalGrowthCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: GlobalGrowthCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const CVASC_SOURCE: GlobalGrowthCountryOfficialSource = {
  title: 'Chinese Visa Application Service Centre (Official Portal)',
  publisher: 'Chinese Visa Application Service Centre',
  url: 'https://www.visaforchina.cn/',
}

const UAE_PROFILE: GlobalGrowthCountryProfile = {
  slug: 'united-arab-emirates',
  countryName: 'United Arab Emirates',
  metaTitle: 'Study in China from UAE (2027): X1 Visa-Free Rule, Consular Legalization, MoHESR & DHA/DoH',
  metaDescription: 'English-language 2027 guide for UAE applicants: why the mutual 30-day visa-free pact excludes X1 degree study, why UAE is NOT a Hague Apostille member (full MOFA consular legalization required), MoHESR recognition, DHA/DoH/MOHAP medical rules, and verified catalog tuition.',
  eyebrow: 'Middle East / GCC Country Track · English Only',
  title: 'UAE to China: 2027 X1 Visa, MOFA Legalization, AI, Finance, Energy & MoHESR Guide',
  description: 'Understand why the China–UAE mutual 30-day visa-free waiver excludes formal degree study, follow the full non-Apostille consular legalization chain via UAE MOFA, verify MoHESR Qualification Recognition and DHA/DoH/MOHAP medical rules, and compare confirmed English-taught degrees.',
  quickAnswer: 'Applicants from the United Arab Emirates enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in the UAE (ae.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Artificial Intelligence, Data Science, Computer Science, Finance, International Business, Architecture, Environmental Science & New Energy, and Clinical Medicine (MBBS). Three UAE-specific compliance rules are essential before flying: first, the China–UAE mutual 30-day visa exemption agreement (in force since January 16, 2018) covers ordinary passport holders for tourism, family visits, and short-term business ONLY—formal study, work, and journalism are explicitly excluded, so long-term degree programs (>180 days) require an X1 student visa (<=180 days requires X2) completed via COVA (consular.mfa.gov.cn/VISA/) with physical submission and biometrics at the Chinese Visa Application Service Centre in Abu Dhabi or Dubai (visaforchina.cn); second, the United Arab Emirates is NOT a contracting party to the 1961 Hague Apostille Convention (not listed on hcch.net), so a single Apostille is NOT sufficient between the UAE and China—documents require traditional multi-step consular legalization (for UAE documents going to China: local notarization, UAE MOFA attestation on mofa.gov.ae, and Chinese Embassy/Consulate legalization; for Chinese degrees returning to the UAE: Chinese notarization, Chinese MFA/FAO authentication, UAE Embassy/Consulate legalization in China, and final UAE MOFA attestation); third, returning graduates apply through the UAE Ministry of Higher Education and Scientific Research (MoHESR, mohesr.gov.ae) for Qualification Recognition backed by Primary Source Verification (e.g., DataFlow), and medical graduates targeting UAE practice must verify WDOMS listing (wdoms.org) AND the Unified Healthcare Professional Qualification Requirements (PQR) across DHA (dha.gov.ae, Dubai), DoH (doh.gov.ae, Abu Dhabi), or MOHAP (mohap.gov.ae, Northern Emirates) including DataFlow PSV and Prometric/Pearson VUE exams. Catalog-verified tuition benchmarks include HDU Business Management Bachelor at ¥18,000/yr (confirmed), HDU AI Bachelor at ¥20,000/yr (confirmed), BUPT Computer Science Bachelor at ¥24,600/yr (confirmed), BUPT International Business Master at ¥32,800/yr (confirmed), Xiamen Clinical Medicine MBBS at ¥38,000/yr (confirmed), Shenzhen University Architecture PhD and Tsinghua Environmental Science & New Energy PhD at ¥40,000/yr (confirmed), Xiamen Finance Master at ¥45,000/yr (confirmed), Zhejiang University Data Science (iMDS) Master at ¥50,000/yr (confirmed), Wenzhou-Kean Finance BS at ¥68,000/yr (confirmed), and Zhejiang University Finance (iMF) Master at ¥180,000/program (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'NOT Hague Apostille',
    'MoHESR / DHA-DoH',
    '$0 Portal Fee',
  ],
  statLabels: [
    'Mutual 30-day excludes degrees',
    'Full MOFA + embassy legalization',
    'PSV via DataFlow required',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (UAE Embassy Track)',
      'Emirati Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor ae.china-embassy.gov.cn notices, apply on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'UAE graduates targeting AI, Data Science, New Energy, Architecture, Finance, or Business',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded AI, Finance, Tech & Energy',
      'Applicants financing English-medium degrees across Beijing, Hangzhou, Xiamen, Wenzhou, and Shenzhen',
      'Catalog benchmarks: ¥18,000/yr confirmed (HDU Business Mgmt BS), ¥20,000/yr confirmed (HDU AI BS), ¥24,600/yr confirmed (BUPT CS BS), ¥32,800/yr confirmed (BUPT Int’l Business MS), ¥40,000/yr confirmed (SZU Arch PhD & Tsinghua New Energy PhD), ¥45,000/yr confirmed (XMU Finance MS), ¥50,000/yr confirmed (ZJU iMDS MS), ¥68,000/yr confirmed (WKU Finance BS), ¥180,000/program confirmed (ZJU iMF MS)',
      'Complete full consular legalization via UAE MOFA (mofa.gov.ae) and Chinese Embassy/Consulate—do NOT substitute a standalone Apostille',
    ],
    [
      '4. Pre-Medical / MBBS (DHA, DoH, MOHAP)',
      'UAE-bound applicants evaluating English-taught Chinese MBBS programs under PQR rules',
      'Catalog benchmark: ¥38,000/yr confirmed (Xiamen University Clinical Medicine MBBS)',
      'Verify WDOMS listing (wdoms.org), DataFlow PSV (dataflowgroup.com), 1-year internship + post-internship clinical experience rules, and DHA/DoH/MOHAP exam eligibility',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa category first: the China–UAE mutual 30-day visa-free agreement (in force since January 16, 2018) covers ordinary passport holders for tourism, family visits, and short-term business ONLY. Formal study, work, and journalism are explicitly excluded—programs over 180 days require an X1 visa (<=180 days requires X2).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/, upload requested digital scans, and follow instructions published on ae.china-embassy.gov.cn and CVASC UAE (visaforchina.cn).',
    'Submit your physical passport, printed COVA form, Admission Notice, and JW201/JW202 at the Chinese Visa Application Service Centre serving Abu Dhabi or Dubai (visaforchina.cn) for mandatory X1 biometric fingerprint collection.',
    'Because the UAE is NOT a party to the Hague Apostille Convention, authenticate UAE public documents through traditional consular legalization: local notarization, UAE MOFA attestation (mofa.gov.ae), and legalization by the Chinese Embassy in Abu Dhabi or Consulate General in Dubai. Plan the reverse full chain (Chinese notarization, MFA/FAO, UAE Embassy in China, UAE MOFA) before returning with a Chinese degree.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Emirati citizens can begin a university degree under the 2018 China–UAE mutual 30-day visa-free pact—formal study is explicitly excluded, and long-term students require an X1 visa backed by JW201/JW202.',
    'Do NOT pay agents promising a standalone Hague Apostille for UAE–China academic documents—the UAE is NOT a Hague Apostille Convention member, and traditional MOFA + embassy consular legalization is mandatory in both directions.',
    'Be wary of agencies promising automatic UAE medical licensing after a Chinese MBBS—licensure requires WDOMS listing, DataFlow PSV, full attestation, internship and clinical-experience thresholds under PQR, and DHA (Prometric), DoH (Pearson VUE), or MOHAP (Prometric) exams.',
    'Check MoHESR Qualification Recognition rules (mohesr.gov.ae) before enrolling—non-accredited or online/distance degrees are ineligible for UAE recognition.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the United Arab Emirates',
      publisher: 'Chinese Embassy in Abu Dhabi',
      url: 'https://ae.china-embassy.gov.cn/',
    },
    CVASC_SOURCE,
    {
      title: 'UAE Ministry of Foreign Affairs (MOFA) — Document Attestation',
      publisher: 'UAE Ministry of Foreign Affairs',
      url: 'https://www.mofa.gov.ae/',
    },
    {
      title: 'UAE Ministry of Higher Education and Scientific Research (MoHESR)',
      publisher: 'UAE MoHESR',
      url: 'https://www.mohesr.gov.ae/',
    },
    {
      title: 'Dubai Health Authority (DHA) — Sheryan Professional Licensing',
      publisher: 'Dubai Health Authority',
      url: 'https://www.dha.gov.ae/',
    },
    {
      title: 'Department of Health – Abu Dhabi (DoH) — Healthcare Licensing',
      publisher: 'DoH Abu Dhabi',
      url: 'https://www.doh.gov.ae/',
    },
    {
      title: 'UAE Ministry of Health and Prevention (MOHAP)',
      publisher: 'MOHAP UAE',
      url: 'https://www.mohap.gov.ae/',
    },
    {
      title: 'DataFlow Group — Primary Source Verification (PSV)',
      publisher: 'DataFlow Group',
      url: 'https://www.dataflowgroup.com/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can UAE ordinary passport holders use the 30-day mutual visa-free policy to study a degree in China?',
      answer: 'No. The China–UAE mutual visa exemption agreement (effective January 16, 2018) allows ordinary passport holders up to 30 days for tourism, family visits, and short-term business only. Formal long-term study, work, and journalism are explicitly excluded. Degree programs exceeding 180 days require an X1 student visa obtained in advance via COVA and CVASC UAE (visaforchina.cn) with an Admission Notice and JW201/JW202.',
    },
    {
      question: 'Does a Hague Apostille work between the UAE and mainland China?',
      answer: 'No. Although China joined the 1961 Hague Apostille Convention, the United Arab Emirates is NOT a contracting party (not listed on hcch.net). Documents moving between the two countries require traditional consular legalization: UAE documents for China need UAE MOFA attestation (mofa.gov.ae) plus Chinese Embassy/Consulate legalization; Chinese degrees for the UAE require Chinese notarization, MFA/FAO authentication, UAE Embassy/Consulate legalization in China, and final UAE MOFA attestation.',
    },
    {
      question: 'How are Chinese university degrees recognized in the UAE after graduation?',
      answer: 'The UAE Ministry of Higher Education and Scientific Research (MoHESR, mohesr.gov.ae) transitioned legacy degree equivalency into Qualification Recognition. Fully attested Chinese degrees must undergo Primary Source Verification (PSV) via approved partners such as DataFlow before MoHESR issues final recognition. Confirm your university and in-person study format satisfy MoHESR criteria before enrolling.',
    },
    {
      question: 'What must UAE applicants verify before enrolling in a Chinese MBBS degree?',
      answer: 'Confirm the university is listed in WDOMS (wdoms.org) AND review the Unified Healthcare Professional Qualification Requirements (PQR) enforced by DHA (dha.gov.ae, Dubai), DoH (doh.gov.ae, Abu Dhabi), and MOHAP (mohap.gov.ae, Northern Emirates). Foreign MBBS graduates generally require DataFlow PSV, a 1-year structured clinical internship, post-internship clinical experience for General Practitioner tracks, a recent Good Standing Certificate, and passing Prometric (DHA/MOHAP) or Pearson VUE (DoH) licensing exams.',
    },
    {
      question: 'Which English-taught AI, Finance, Data Science, Architecture, New Energy, and MBBS programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include HDU Business Management Bachelor (¥18,000/yr confirmed), HDU AI Bachelor (¥20,000/yr confirmed), BUPT Computer Science Bachelor (¥24,600/yr confirmed), BUPT International Business Master (¥32,800/yr confirmed), Xiamen Clinical Medicine MBBS (¥38,000/yr confirmed), Shenzhen University Architecture PhD and Tsinghua Environmental Science & New Energy PhD (¥40,000/yr confirmed), Xiamen Finance Master (¥45,000/yr confirmed), Zhejiang University Data Science iMDS Master (¥50,000/yr confirmed), Wenzhou-Kean Finance BS (¥68,000/yr confirmed), and Zhejiang University Finance iMF Master (¥180,000/program confirmed).',
    },
  ],
  alertTargetLabel: 'UAE 2027 X1 Visa, MOFA Legalization, MoHESR, DHA/DoH/MOHAP & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'gap-prog-hdu-artificial-intelligence-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Artificial Intelligence',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-hdu-business-management-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Business Management',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥18,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'bupt-international-business-master-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'International Business',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-data-science-imds-master',
      universitySlug: 'zhejiang-university',
      programName: 'Data Science (iMDS)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥50,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zhejiang-university-finance-imf-master',
      universitySlug: 'zhejiang-university',
      programName: 'Finance (iMF)',
      universityName: 'Zhejiang University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥180,000/program (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-finance-degree-of-management-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Finance (Degree of Management)',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'shenzhen-university-architecture-doctorate',
      universitySlug: 'shenzhen-university',
      programName: 'Architecture',
      universityName: 'Shenzhen University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'xiamen-university-clinical-medicine-mbbs-bachelor-english',
      universitySlug: 'xiamen-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Xiamen University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥38,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'tsinghua-university',
    'zhejiang-university',
    'xiamen-university',
    'beijing-university-of-posts-and-telecommunications',
    'hangzhou-dianzi-university',
    'wenzhou-kean-university',
    'shenzhen-university',
    'shanghai-university-of-finance-and-economics',
    'southeast-university',
    'guangzhou-medical-university',
    'east-china-normal-university',
  ],
}

const MEXICO_PROFILE: GlobalGrowthCountryProfile = {
  slug: 'mexico',
  countryName: 'Mexico',
  metaTitle: 'Study in China from Mexico (2027): X1 Visa, Hague Apostille, SEP/DGAIR & CSC Guide',
  metaDescription: 'English-language 2027 guide for Mexican applicants: X1 student visa rules (no unilateral visa-free entry), Hague Apostille effective Nov 7, 2023 (SEGOB/DICOPPU), SEP/DGAIR revalidación (sere.sep.gob.mx), CIFRHS/ENARM medical checks, and verified catalog tuition.',
  eyebrow: 'Latin America Country Track · English Only',
  title: 'Mexico to China: 2027 X1 Visa, Apostille, Manufacturing, Robotics, Logistics & SEP Guide',
  description: 'Navigate China’s X1 student visa requirement for Mexican passports, use the November 7, 2023 Hague Apostille via SEGOB, understand SEP/DGAIR degree revalidación and CIFRHS/ENARM rules, and explore confirmed English-taught Engineering, Robotics, Logistics, and Biomedical degrees.',
  quickAnswer: 'Mexican applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Mexico (mx.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Mechanical Manufacturing & Automation, Electrical Engineering, Robotics, Smart Logistics & Supply Chain, Industrial Intelligence, Optomechatronics, Biomedical Engineering, Chemical Engineering, and Mandarin immersion. Three Mexico-specific compliance rules are essential before flying: first, Mexican ordinary passport holders are NOT included in China’s unilateral 30-day visa-free policy (extended through December 31, 2028 for selected countries)—every applicant needs a visa before travel, and formal degree programs (>180 days) require an X1 student visa (<=180 days requires X2) completed via COVA (consular.mfa.gov.cn/VISA/) and submitted through official CVASC/Embassy channels in Mexico (visaforchina.cn / mx.china-embassy.gov.cn) with an Admission Notice and JW201/JW202; second, the Hague Apostille Convention entered into force between China and Mexico on November 7, 2023, so the Chinese Embassy and Consulates in Mexico no longer perform traditional consular legalization for Mexican public documents—use a Mexican Apostille from SEGOB/DICOPPU (dicoppu.segob.gob.mx / gob.mx/segob) for federal public documents or the relevant state apostille office for state civil/academic records; third, to have a Chinese degree recognized inside Mexico’s National Educational System, apply for revalidación (total or partial) through SEP/DGAIR (dgair.sep.gob.mx) via the online SERE platform (sere.sep.gob.mx)—and if pursuing medicine/MBBS in China with Mexican residency goals, verify WDOMS listing (wdoms.org), SEP/DGAIR revalidación, and CIFRHS eligibility rules for the ENARM exam (cifrhs.salud.gob.mx). Catalog-verified tuition benchmarks include SWJTU Intermediate Chinese Language at ¥7,000/semester (confirmed), ZUST Chinese Language plus Robotics Program at ¥17,000/program (confirmed), HDU Mechanical Design, Manufacturing & Automation Bachelor at ¥20,000/yr (confirmed), Jiangsu University Management Science & Engineering Master at ¥22,000/yr (confirmed), Chongqing University Electrical Engineering & Automation Bachelor at ¥25,000/yr (confirmed), Tsinghua SIGS Logistics Engineering Master at ¥30,000/yr (confirmed), Tsinghua SIGS Smart Logistics & Industrial Intelligence and NPU Mechanical Engineering Masters at ¥33,000/yr (confirmed), Donghua Biomedical Engineering Master and Shenzhen University Optomechatronics PhD at ¥40,000/yr (confirmed), and Xiamen Chemical Engineering Master at ¥45,000/yr (confirmed).',
  stats: [
    'X1 Visa Required',
    'Apostille Nov 7, 2023',
    'SEP/DGAIR & ENARM',
    '$0 Portal Fee',
  ],
  statLabels: [
    'Not on unilateral visa-free list',
    'SEGOB / state authorities',
    'sere.sep.gob.mx / cifrhs',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Mexico Embassy Track)',
      'Mexican Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor mx.china-embassy.gov.cn notices, submit on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Mexican graduates targeting Manufacturing, Robotics, Smart Logistics, Biomedical, or Chemical Engineering',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded Industry, Robotics & Logistics',
      'Applicants financing English-medium programs across Hangzhou, Chongqing, Zhenjiang, Shenzhen, Xi’an, Shanghai, and Xiamen',
      'Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Chinese), ¥17,000/program confirmed (ZUST Chinese+Robotics), ¥20,000/yr confirmed (HDU Mechanical BS), ¥22,000/yr confirmed (JSU Mgmt Sci MS), ¥25,000/yr confirmed (CQU EE/Auto BS), ¥30,000/yr confirmed (Tsinghua Logistics MS), ¥33,000/yr confirmed (Tsinghua Smart Logistics & NPU Mech MS), ¥40,000/yr confirmed (DHU Biomed MS & SZU Optomechatronics PhD), ¥45,000/yr confirmed (XMU Chem Eng MS)',
      'Apostille Mexican federal/state records via SEGOB (dicoppu.segob.gob.mx) or your state authority—legacy embassy legalization is discontinued',
    ],
    [
      '4. SEP Revalidación & ENARM Medical Check',
      'Mexican graduates returning to regulated professions or medical residency pathways',
      'Official SEP/DGAIR and CIFRHS rules/fees vary—verify directly on dgair.sep.gob.mx and cifrhs.salud.gob.mx',
      'Confirm WDOMS listing (wdoms.org) before MBBS; foreign medical degrees require SEP revalidación and CIFRHS ENARM qualification—no automatic license',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa requirement first: Mexican ordinary passport holders do NOT qualify for China’s unilateral 30-day visa-free entry policy. Every student must secure a visa prior to departure—X1 for programs exceeding 180 days (X2 for <=180 days).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Mexican passport number, full legal name (including paternal/maternal surnames), and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/, prepare a valid passport (at least 6 months remaining validity with blank pages), photos, Admission Notice, and JW201/JW202.',
    'Submit your physical dossier and complete mandatory X1 biometric collection through the official Chinese Visa Application Service Centre or consular channel designated for your Mexican jurisdiction (visaforchina.cn / mx.china-embassy.gov.cn).',
    'For Mexican public documents requested by Chinese universities or authorities, obtain a Hague Apostille (in force between China and Mexico since November 7, 2023)—never legacy embassy legalization—via SEGOB/DICOPPU (dicoppu.segob.gob.mx) for federal documents or your state government’s apostille office for state-issued civil/academic records.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Mexican passport holders can travel to China visa-free for 30 days to enroll in a university—Mexico is NOT on China’s unilateral visa-free list, and degree programs require an X1 visa backed by JW201/JW202.',
    'Do NOT pay agents for Chinese Embassy consular legalization of Mexican public documents—since November 7, 2023, both countries accept the single-step Hague Apostille.',
    'Be wary of agencies guaranteeing automatic cédula profesional or ENARM medical residency admission—foreign degrees require SEP/DGAIR revalidación (sere.sep.gob.mx) and medical candidates must follow CIFRHS (cifrhs.salud.gob.mx) calls.',
    'Double-check exact surname ordering on your Admission Notice and JW201/JW202 before submitting to COVA—mismatches involving double surnames frequently delay X1 issuance.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Mexico',
      publisher: 'Chinese Embassy in Mexico City',
      url: 'https://mx.china-embassy.gov.cn/esp/',
    },
    CVASC_SOURCE,
    {
      title: 'SEGOB / DICOPPU — Federal Apostille & Legalization Portal',
      publisher: 'Secretaría de Gobernación (Mexico)',
      url: 'https://dicoppu.segob.gob.mx/',
    },
    {
      title: 'SEP / DGAIR — Revalidación de Títulos Extranjeros',
      publisher: 'Secretaría de Educación Pública (Mexico)',
      url: 'https://dgair.sep.gob.mx/',
    },
    {
      title: 'SEP SERE — Online Revalidation & Equivalency System',
      publisher: 'Secretaría de Educación Pública (Mexico)',
      url: 'https://sere.sep.gob.mx/',
    },
    {
      title: 'CIFRHS — ENARM Medical Residency Portal',
      publisher: 'Secretaría de Salud (Mexico)',
      url: 'https://cifrhs.salud.gob.mx/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Do Mexican citizens qualify for China’s 30-day visa-free policy?',
      answer: 'No. Mexico is not included in China’s unilateral 30-day visa-free policy (extended through December 31, 2028 for eligible countries). Mexican ordinary passport holders must obtain a visa in advance—an X1 student visa for programs over 180 days (or X2 for <=180 days)—through COVA and CVASC/Embassy channels in Mexico (mx.china-embassy.gov.cn / visaforchina.cn).',
    },
    {
      question: 'How are Mexican diplomas, birth certificates, or police checks authenticated for China?',
      answer: 'The Hague Apostille Convention took effect between China and Mexico on November 7, 2023. The Chinese Embassy and Consulates in Mexico no longer perform traditional consular legalization for Mexican public documents. Obtain a Mexican Apostille from SEGOB/DICOPPU (dicoppu.segob.gob.mx) for federal documents or from the issuing state government’s apostille office for state-level records, and confirm required translations with your Chinese university.',
    },
    {
      question: 'How are Chinese university degrees revalidated back in Mexico?',
      answer: 'Apply for revalidación (total or partial equivalence) through the Secretaría de Educación Pública (SEP) Directorate General of Accreditation, Incorporation and Revalidation (DGAIR, dgair.sep.gob.mx) using the online SERE portal (sere.sep.gob.mx). Keep apostilled Chinese diplomas/transcripts and check current certified-translation requirements before submitting.',
    },
    {
      question: 'What must Mexican students verify before enrolling in a Chinese MBBS degree?',
      answer: 'Verify the Chinese medical school is listed in WDOMS (wdoms.org), confirm how SEP/DGAIR revalidación treats the degree and clinical internship structure, and review annual ENARM convocations issued by CIFRHS (cifrhs.salud.gob.mx). Foreign medical degrees confer no automatic license or residency slot in Mexico.',
    },
    {
      question: 'Which English-taught Manufacturing, Robotics, Logistics, Biomedical, and Engineering programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include SWJTU Intermediate Chinese Language (¥7,000/semester confirmed), ZUST Chinese Language plus Robotics Program (¥17,000/program confirmed), HDU Mechanical Design, Manufacturing & Automation Bachelor (¥20,000/yr confirmed), Jiangsu University Management Science & Engineering Master (¥22,000/yr confirmed), Chongqing University Electrical Engineering & Automation Bachelor (¥25,000/yr confirmed), Tsinghua SIGS Logistics Engineering Master (¥30,000/yr confirmed), Tsinghua SIGS Smart Logistics & Industrial Intelligence and NPU Mechanical Engineering Masters (¥33,000/yr confirmed), Donghua Biomedical Engineering Master and Shenzhen University Optomechatronics PhD (¥40,000/yr confirmed), and Xiamen Chemical Engineering Master (¥45,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Mexico 2027 X1 Visa, Nov 2023 Apostille, SEP/DGAIR, CIFRHS/ENARM & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'southwest-jiaotong-university-chinese-language-intermediate',
      universitySlug: 'southwest-jiaotong-university',
      programName: 'Intermediate Chinese Language Programme',
      universityName: 'Southwest Jiaotong University',
      degreeLevel: 'language',
      teachingLanguage: 'English',
      tuitionNote: '¥7,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-mve-jzh-zust-chinese-robotics-language',
      universitySlug: 'zhejiang-university-of-science-and-technology',
      programName: 'Chinese Language plus Robotics Program',
      universityName: 'Zhejiang University of Science and Technology',
      degreeLevel: 'language',
      teachingLanguage: 'Chinese, English',
      tuitionNote: '¥17,000/program (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-hdu-mechanical-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Mechanical Design, Manufacturing and Automation',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'chongqing-university-electrical-engineering-and-automation-bachelor',
      universitySlug: 'chongqing-university',
      programName: 'Electrical Engineering and Automation',
      universityName: 'Chongqing University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥25,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'jiangsu-university-management-science-and-engineering-master',
      universitySlug: 'jiangsu-university',
      programName: 'Management Science and Engineering',
      universityName: 'Jiangsu University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥22,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-125604-01-master',
      universitySlug: 'tsinghua-university',
      programName: 'Logistics Engineering and Management',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'Chinese, English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-15-master',
      universitySlug: 'tsinghua-university',
      programName: 'Smart Logistics and Industrial Intelligence',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'Chinese, English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-9c580102f771',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Mechanical Engineering',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'dhu-biomedical-engineering-master-english',
      universitySlug: 'donghua-university',
      programName: 'Biomedical Engineering',
      universityName: 'Donghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'shenzhen-university-optomechatronics-engineering-and-application-doctorate',
      universitySlug: 'shenzhen-university',
      programName: 'Optomechatronics Engineering and Application',
      universityName: 'Shenzhen University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-chemical-engineering-and-technology-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Chemical Engineering and Technology',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'tsinghua-university',
    'northwestern-polytechnical-university',
    'chongqing-university',
    'hangzhou-dianzi-university',
    'zhejiang-university-of-science-and-technology',
    'jiangsu-university',
    'donghua-university',
    'shenzhen-university',
    'xiamen-university',
    'southwest-jiaotong-university',
    'harbin-institute-of-technology',
  ],
}

const COLOMBIA_PROFILE: GlobalGrowthCountryProfile = {
  slug: 'colombia',
  countryName: 'Colombia',
  metaTitle: 'Study in China from Colombia (2027): X1 Visa, Cancillería Apostille, Convalidación & ReTHUS',
  metaDescription: 'English-language 2027 guide for Colombian applicants: X1 student visa rules (COVA preliminary review, no unilateral visa-free entry), Hague Apostille effective Nov 7, 2023 (Cancillería), MinEducación convalidación, ReTHUS/MinSalud medical rules, and verified catalog tuition.',
  eyebrow: 'Latin America Country Track · English Only',
  title: 'Colombia to China: 2027 X1 Visa, Apostille, Civil, Telecom, Business & Convalidación Guide',
  description: 'Navigate China’s X1 student visa and COVA online pre-review in Bogotá, apostille Colombian documents via Cancillería, understand MinEducación convalidación and ReTHUS medical registration, and compare confirmed English-taught Civil, Telecom, Software, Business, Law, and MBBS degrees.',
  quickAnswer: 'Colombian applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Colombia (co.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Civil Engineering, Software Engineering, Information & Communication Engineering (Telecom), International Business, Business Administration, Civil & Commercial Law, Clinical Medicine (MBBS), and Mandarin immersion. Three Colombia-specific compliance rules are essential before flying: first, Colombian ordinary passport holders are NOT included in China’s unilateral 30-day visa-free policy—every student must secure a visa before travel, and degree programs (>180 days) require an X1 student visa (<=180 days requires X2), starting with mandatory COVA online preliminary review (consular.mfa.gov.cn/VISA/) before submitting physical documents at the Consular Section of the Chinese Embassy in Bogotá (co.china-embassy.gov.cn) with an Admission Notice and JW201/JW202; second, the Hague Apostille Convention entered into force between China and Colombia on November 7, 2023, so the Chinese Embassy in Bogotá no longer issues traditional consular legalization for Colombian public documents—obtain an official Colombian Apostille directly through the Ministerio de Relaciones Exteriores (Cancillería) portal (tramites.cancilleria.gov.co/apostillalegalizacion/solicitud/inicio.aspx); third, returning Chinese degrees require convalidación through Colombia’s Ministerio de Educación Nacional (MEN, mineducacion.gov.co/convalidaciones) with apostilled diplomas/transcripts and official Spanish translations—and health/medical graduates (MBBS) must first complete MEN convalidación before registering in ReTHUS (Registro Único Nacional del Talento Humano en Salud) via MinSalud (minsalud.gov.co, public lookup on web.sispro.gov.co) and an authorized body such as the Colegio Médico Colombiano (colegiomedicocolombiano.org) to receive a Tarjeta Profesional. Catalog-verified tuition benchmarks include HUTB Chinese Language at ¥11,000/yr (confirmed), SDJZU Civil Engineering Bachelor and HDU Software Engineering Bachelor at ¥20,000/yr (confirmed), HUTB International Business Master at ¥24,000/yr (confirmed), ZJUT Business Administration Master at ¥24,800/yr (confirmed), Nanjing Medical University Clinical Medicine MBBS at ¥30,000/yr (confirmed), NPU Information & Communication Engineering Master at ¥33,000/yr (confirmed), HIT Civil Engineering Master at ¥34,000/yr (confirmed), Donghua Information & Communication Engineering Master at ¥40,000/yr (confirmed), BUPT Information & Communication Engineering PhD at ¥41,000/yr (confirmed), and Xiamen Civil & Commercial Law Master at ¥45,000/yr (confirmed).',
  stats: [
    'X1 Visa Required',
    'Apostille Nov 7, 2023',
    'MEN & ReTHUS Check',
    '$0 Portal Fee',
  ],
  statLabels: [
    'COVA pre-review in Bogotá',
    'Cancillería online portal',
    'convalidación before practice',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Colombia Embassy Track)',
      'Colombian Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor co.china-embassy.gov.cn notices, submit on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Colombian graduates targeting Civil, Telecom, Software, Business, Law, or Mandarin programs',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded Civil, Telecom, Software & Business',
      'Applicants financing English-medium programs across Jinan, Hangzhou, Changsha, Harbin, Xi’an, Shanghai, Beijing, and Xiamen',
      'Catalog benchmarks: ¥11,000/yr confirmed (HUTB Chinese), ¥20,000/yr confirmed (SDJZU Civil BS & HDU Software BS), ¥24,000/yr confirmed (HUTB Int’l Business MS), ¥24,800/yr confirmed (ZJUT Business Admin MS), ¥33,000/yr confirmed (NPU Info/Comm MS), ¥34,000/yr confirmed (HIT Civil MS), ¥40,000/yr confirmed (DHU Info/Comm MS), ¥41,000/yr confirmed (BUPT Info/Comm PhD), ¥45,000/yr confirmed (XMU Civil/Comm Law MS)',
      'Apostille Colombian public documents via Cancillería (cancilleria.gov.co)—legacy Bogotá embassy legalization is discontinued',
    ],
    [
      '4. Pre-Medical / MBBS (MEN & ReTHUS)',
      'Colombian applicants evaluating Chinese MBBS degrees intending to register as physicians',
      'Catalog benchmark: ¥30,000/yr confirmed (Nanjing Medical University Clinical Medicine MBBS)',
      'Confirm WDOMS listing (wdoms.org), MEN convalidación (mineducacion.gov.co/convalidaciones), and ReTHUS registration via Colegio Médico Colombiano before practicing',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa requirement first: Colombian ordinary passport holders are NOT eligible for China’s unilateral 30-day visa-free policy. Degree study (>180 days) requires an X1 student visa obtained before flying (<=180 days requires X2).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Colombian passport number, full legal name (including both surnames), and date of birth match verbatim.',
    'Complete the mandatory online preliminary review through the China Online Visa Application (COVA) portal (consular.mfa.gov.cn/VISA/) and upload clear scans of your passport data page, Admission Notice, and JW201/JW202.',
    'After online pre-review clears, submit your physical passport, printed COVA form with barcode, Admission Notice, and JW201/JW202 at the Consular Section of the Chinese Embassy in Bogotá (co.china-embassy.gov.cn) for biometric collection where required.',
    'For Colombian public documents requested by your university or local PSB, obtain a Hague Apostille (in force between China and Colombia since November 7, 2023) online through Cancillería (tramites.cancilleria.gov.co/apostillalegalizacion/solicitud/inicio.aspx)—no Chinese Embassy legalization stamp is needed.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Colombian citizens can fly to China visa-free for 30 days to start university studies—Colombia is NOT on China’s unilateral visa-free list, and formal degree programs require an X1 visa backed by JW201/JW202.',
    'Do NOT pay intermediaries for Chinese Embassy legalization in Bogotá—since November 7, 2023, Colombian public documents use the online Cancillería Hague Apostille.',
    'Be wary of agencies claiming a Chinese degree automatically grants professional licensure in Colombia—higher-education credentials require MEN convalidación (mineducacion.gov.co/convalidaciones), and regulated health professions require ReTHUS registration (colegiomedicocolombiano.org / web.sispro.gov.co).',
    'Double-check exact surname matching across passport, Admission Notice, and JW201/JW202 before COVA online pre-review to avoid resubmission delays.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Colombia',
      publisher: 'Chinese Embassy in Bogotá',
      url: 'https://co.china-embassy.gov.cn/',
    },
    {
      title: 'Cancillería — Apostilla y Legalización en Línea',
      publisher: 'Ministerio de Relaciones Exteriores (Colombia)',
      url: 'https://tramites.cancilleria.gov.co/apostillalegalizacion/solicitud/inicio.aspx',
    },
    {
      title: 'Ministerio de Educación Nacional — Convalidaciones de Títulos Extranjeros',
      publisher: 'Ministerio de Educación Nacional (Colombia)',
      url: 'https://www.mineducacion.gov.co/convalidaciones',
    },
    {
      title: 'MinSalud — Registro Único Nacional del Talento Humano en Salud (ReTHUS)',
      publisher: 'Ministerio de Salud y Protección Social (Colombia)',
      url: 'https://www.minsalud.gov.co/',
    },
    {
      title: 'SISPRO — ReTHUS Public Consultation Portal',
      publisher: 'SISPRO / MinSalud (Colombia)',
      url: 'https://web.sispro.gov.co/THS/Cliente/ConsultasPublicas/ConsultaPublicaDeTHxIdentificacion.aspx',
    },
    {
      title: 'Colegio Médico Colombiano — Medical Registration & Tarjeta Profesional',
      publisher: 'Colegio Médico Colombiano',
      url: 'https://colegiomedicocolombiano.org/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Do Colombian citizens qualify for China’s 30-day visa-free policy?',
      answer: 'No. Colombia is not included in China’s unilateral 30-day visa-free policy. Colombian ordinary passport holders must obtain a visa in advance—an X1 student visa for programs over 180 days (or X2 for <=180 days)—starting with COVA online preliminary review (consular.mfa.gov.cn/VISA/) before physical submission at the Chinese Embassy in Bogotá (co.china-embassy.gov.cn).',
    },
    {
      question: 'How are Colombian documents apostilled for use in mainland China?',
      answer: 'The Hague Apostille Convention took effect between China and Colombia on November 7, 2023. The Chinese Embassy in Bogotá no longer issues traditional consular legalization for Colombian public documents. Request a Colombian Apostille online through the Cancillería portal (tramites.cancilleria.gov.co/apostillalegalizacion/solicitud/inicio.aspx) and confirm translation rules with your Chinese university.',
    },
    {
      question: 'How are Chinese university degrees recognized back in Colombia?',
      answer: 'Foreign higher-education degrees must undergo convalidación through Colombia’s Ministerio de Educación Nacional (mineducacion.gov.co/convalidaciones). Submit apostilled diplomas, full academic transcripts (subjects, credits/hours, and grades), and official Spanish translations via the ministry’s platform. Health, law, education, and accounting degrees carry heightened curriculum-equivalence checks.',
    },
    {
      question: 'Can Chinese MBBS graduates practice medicine in Colombia without ReTHUS?',
      answer: 'No. After obtaining your WDOMS-listed medical degree (wdoms.org) and securing a formal Convalidation Resolution from the Ministerio de Educación Nacional, you must register in ReTHUS (Registro Único Nacional del Talento Humano en Salud) via an authorized body such as the Colegio Médico Colombiano (colegiomedicocolombiano.org) to obtain your Tarjeta Profesional. Active registration can be verified publicly on web.sispro.gov.co.',
    },
    {
      question: 'Which English-taught Civil, Software, Telecom, Business, Law, and MBBS programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include HUTB Chinese Language (¥11,000/yr confirmed), SDJZU Civil Engineering Bachelor and HDU Software Engineering Bachelor (¥20,000/yr confirmed), HUTB International Business Master (¥24,000/yr confirmed), ZJUT Business Administration Master (¥24,800/yr confirmed), Nanjing Medical University Clinical Medicine MBBS (¥30,000/yr confirmed), NPU Information & Communication Engineering Master (¥33,000/yr confirmed), HIT Civil Engineering Master (¥34,000/yr confirmed), Donghua Information & Communication Engineering Master (¥40,000/yr confirmed), BUPT Information & Communication Engineering PhD (¥41,000/yr confirmed), and Xiamen Civil & Commercial Law Master (¥45,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Colombia 2027 X1 Visa, Nov 2023 Apostille, Convalidación, ReTHUS & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'gap-wave8-2-hutb-chinese-language-language',
      universitySlug: 'hunan-university-of-technology-and-business',
      programName: 'Chinese Language Program',
      universityName: 'Hunan University of Technology and Business',
      degreeLevel: 'language',
      teachingLanguage: 'Chinese, English',
      tuitionNote: '¥11,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-local-strong-sdjzu-b-civil-engineering-en-bachelor',
      universitySlug: 'shandong-jianzhu-university',
      programName: 'Civil Engineering',
      universityName: 'Shandong Jianzhu University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'hangzhou-dianzi-university-software-engineering-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Software Engineering',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-wave8-2-hutb-international-business-master-master',
      universitySlug: 'hunan-university-of-technology-and-business',
      programName: 'International Business (English-taught Master\'s Program)',
      universityName: 'Hunan University of Technology and Business',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥24,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zjut-business-administration-master-english',
      universitySlug: 'zhejiang-university-of-technology',
      programName: 'Business Administration',
      universityName: 'Zhejiang University of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥24,800/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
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
    {
      programSlug: 'npu-master-d5574391b510',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Information and Communication Engineering',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'dhu-information-and-communication-engineering-master-english',
      universitySlug: 'donghua-university',
      programName: 'Information and Communication Engineering',
      universityName: 'Donghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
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
      programSlug: 'xiamen-university-civil-and-commercial-law-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Civil and Commercial Law',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'shandong-jianzhu-university',
    'hangzhou-dianzi-university',
    'hunan-university-of-technology-and-business',
    'zhejiang-university-of-technology',
    'nanjing-medical-university',
    'northwestern-polytechnical-university',
    'harbin-institute-of-technology',
    'donghua-university',
    'beijing-university-of-posts-and-telecommunications',
    'xiamen-university',
    'tsinghua-university',
  ],
}

const POLAND_PROFILE: GlobalGrowthCountryProfile = {
  slug: 'poland',
  countryName: 'Poland',
  metaTitle: 'Study in China from Poland (2027): X1 Visa-Free Rule, NAWA/MSZ Apostille, NIL & CSC Guide',
  metaDescription: 'English-language 2027 guide for Polish applicants: why China’s 30-day unilateral visa-free policy (extended through Dec 31, 2028) excludes X1 degree study, Hague Apostille effective Nov 7, 2023 (NAWA & MSZ), CEM/NIL medical rules, and verified catalog tuition.',
  eyebrow: 'EU / Central Europe Country Track · English Only',
  title: 'Poland to China: 2027 X1 Visa, Apostille, Computer Science, Energy, Logistics & NAWA Guide',
  description: 'Understand why Poland’s 30-day unilateral visa-free waiver excludes formal degree study, apostille Polish academic documents via NAWA and public records via MSZ, verify CEM/NIL rules before MBBS, and compare confirmed English-taught CS, Smart Logistics, Energy, and Economics degrees.',
  quickAnswer: 'Polish applicants enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Poland (pl.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Computer Science & Data Science, Electrical & Nuclear Energy, Power Engineering, Chemical Engineering, Smart Logistics, Applied Economics, and Mandarin immersion. Three Poland-specific compliance rules are essential before flying: first, China’s unilateral 30-day visa-free policy for Polish ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY—formal study, work, and journalism are explicitly excluded, so long-term degree programs (>180 days) require an X1 student visa (<=180 days requires X2) completed via COVA (consular.mfa.gov.cn/VISA/) and submitted at the Chinese Visa Application Service Centre in Warsaw (visaforchina.cn) with an Admission Notice and JW201/JW202; second, the Hague Apostille Convention entered into force between China and Poland on November 7, 2023, so the Chinese Embassy and Consulates in Poland suspended traditional consular legalization—obtain an Apostille for Polish higher-education diplomas from NAWA (nawa.gov.pl) and for general public documents from the Polish Ministry of Foreign Affairs (MSZ, gov.pl/web/diplomacy); third, NAWA (nawa.gov.pl) provides official academic recognition information for foreign degrees in Poland (with formal nostryfikacja handled by authorized Polish universities where needed), and non-EU medical degrees (including Chinese MBBS) receive no automatic EU recognition—verify WDOMS listing (wdoms.org), verification exams (LEW/LDEW) via CEM (cem.edu.pl), and licensing (Prawo Wykonywania Zawodu) plus Polish language requirements through the Supreme Medical Chamber (NIL, nil.org.pl). Catalog-verified tuition benchmarks include Tsinghua Chinese Language at ¥12,600/semester (confirmed), HDU Computer Science Bachelor at ¥20,000/yr (confirmed), Jiangsu University Applied Economics Master at ¥22,000/yr (confirmed), ZJUT Chemical Engineering Master at ¥24,800/yr (confirmed), NPU Electrical Engineering Master at ¥33,000/yr (confirmed), Tsinghua SIGS Smart Logistics Master at ¥36,000/yr (confirmed), Xi’an Jiaotong Power Engineering and Nuclear Science Masters at ¥39,000/yr (confirmed), Donghua Computer Science Master and Tsinghua Data Science & IT PhD at ¥40,000/yr (confirmed), and Xiamen Applied Economics Master at ¥45,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'Apostille Nov 7, 2023',
    'NAWA / NIL Check',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes degrees',
    'NAWA (diplomas) / MSZ (public)',
    'cem.edu.pl / nil.org.pl',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Poland Embassy Track)',
      'Polish Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor pl.china-embassy.gov.cn notices, apply on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Polish graduates targeting CS, Data Science, Smart Logistics, Energy, Nuclear, or Economics',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded CS, Energy, Logistics & Econ',
      'Applicants financing English-medium degrees across Beijing, Hangzhou, Zhenjiang, Xi’an, Shenzhen, Shanghai, and Xiamen',
      'Catalog benchmarks: ¥12,600/semester confirmed (Tsinghua Chinese), ¥20,000/yr confirmed (HDU CS BS), ¥22,000/yr confirmed (JSU Applied Econ MS), ¥24,800/yr confirmed (ZJUT Chem Eng MS), ¥33,000/yr confirmed (NPU EE MS), ¥36,000/yr confirmed (Tsinghua Smart Logistics MS), ¥39,000/yr confirmed (XJTU Power & Nuclear MS), ¥40,000/yr confirmed (DHU CS MS & Tsinghua Data/IT PhD), ¥45,000/yr confirmed (XMU Applied Econ MS)',
      'Apostille Polish higher-education diplomas via NAWA (nawa.gov.pl) and general public records via MSZ (gov.pl/web/diplomacy)',
    ],
    [
      '4. NAWA Recognition & Medical (CEM / NIL)',
      'Polish graduates evaluating degree recognition or non-EU MBBS pathways back in Poland',
      'Official NAWA, CEM, and NIL procedural rules/fees vary—verify directly on nawa.gov.pl, cem.edu.pl, and nil.org.pl',
      'Chinese MBBS receives no automatic EU recognition; confirm WDOMS listing (wdoms.org), CEM exam rules, and NIL Polish-language/licensing prerequisites',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa category first: China’s unilateral 30-day visa-free policy for Polish ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY. Formal study, work, and journalism are explicitly excluded—degree programs (>180 days) require an X1 visa (<=180 days requires X2).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Polish passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/ and review submission instructions posted on pl.china-embassy.gov.cn and CVASC Warsaw (visaforchina.cn).',
    'Submit your physical passport, printed COVA confirmation, Admission Notice, and JW201/JW202 at the Chinese Visa Application Service Centre in Warsaw (visaforchina.cn) for mandatory X1 biometric fingerprint collection.',
    'For Polish public documents requested by your Chinese university or local PSB, obtain a Hague Apostille (in force between China and Poland since November 7, 2023)—never legacy embassy legalization—from NAWA (nawa.gov.pl) for higher-education diplomas or from MSZ (gov.pl/web/diplomacy) for general public documents.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Polish ordinary passport holders can enter China under the 30-day visa-free waiver to start a degree—formal study is explicitly excluded, and long-term programs require an X1 visa backed by JW201/JW202.',
    'Do NOT pay agents for Chinese Embassy consular legalization in Warsaw—since November 7, 2023, Poland uses single-step Hague Apostilles through NAWA (higher education) and MSZ (general public documents).',
    'Do not assume a Chinese MBBS degree grants automatic EU/Polish medical licensure—check WDOMS listing (wdoms.org), CEM verification exam rules (cem.edu.pl), and NIL licensing and Polish-language requirements (nil.org.pl).',
    'Verify NAWA academic recognition guidance (nawa.gov.pl) before choosing any degree meant for regulated professions or Polish civil-service roles.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in Poland',
      publisher: 'Chinese Embassy in Warsaw',
      url: 'https://pl.china-embassy.gov.cn/',
    },
    CVASC_SOURCE,
    {
      title: 'NAWA — Apostille & Recognition of Foreign Higher Education Degrees',
      publisher: 'Polish National Agency for Academic Exchange',
      url: 'https://nawa.gov.pl/',
    },
    {
      title: 'Ministry of Foreign Affairs of Poland (MSZ) — Apostille & Legalization',
      publisher: 'Republic of Poland',
      url: 'https://www.gov.pl/web/diplomacy',
    },
    {
      title: 'Centre of Medical Examinations (CEM) — LEW / LDEW / Verification Exams',
      publisher: 'Centrum Egzaminów Medycznych (Poland)',
      url: 'https://www.cem.edu.pl/',
    },
    {
      title: 'Supreme Medical Chamber (NIL) — Medical Licensing in Poland',
      publisher: 'Naczelna Izba Lekarska (Poland)',
      url: 'https://nil.org.pl/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can Polish citizens use China’s 30-day visa-free policy to start a university degree?',
      answer: 'No. China extended its unilateral 30-day visa-free policy for Polish ordinary passport holders through December 31, 2028, covering business, tourism, family/friend visits, exchange visits, and transit only. Formal study, work, and journalism are explicitly excluded (pl.china-embassy.gov.cn / visaforchina.cn). Long-term programs (>180 days) require an X1 student visa obtained in advance via COVA and CVASC Warsaw.',
    },
    {
      question: 'Where do Polish documents get apostilled for use in mainland China?',
      answer: 'The Hague Apostille Convention took effect between China and Poland on November 7, 2023, so the Chinese Embassy and Consulates in Poland suspended traditional consular legalization. Polish higher-education diplomas and supplements are apostilled by NAWA (nawa.gov.pl), while general public documents are apostilled by the Ministry of Foreign Affairs (MSZ, gov.pl/web/diplomacy).',
    },
    {
      question: 'How are Chinese university qualifications recognized back in Poland?',
      answer: 'Consult NAWA (nawa.gov.pl) for official recognition frameworks and comparability information. Where formal equivalency (nostryfikacja) is required for further study or regulated professions, it is processed by authorized Polish higher-education institutions, backed by apostilled Chinese degrees and sworn Polish translations.',
    },
    {
      question: 'Can Chinese MBBS graduates practice medicine automatically in Poland?',
      answer: 'No. Non-EU medical qualifications receive no automatic recognition in Poland or the EU. Graduates must verify their school in WDOMS (wdoms.org), review verification exam rules (LEW/LDEW) at the Centre of Medical Examinations (CEM, cem.edu.pl), and fulfill licensing (Prawo Wykonywania Zawodu) and Polish-language proficiency requirements set by the Supreme Medical Chamber (NIL, nil.org.pl).',
    },
    {
      question: 'Which English-taught CS, Smart Logistics, Energy, Nuclear, and Economics programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include Tsinghua Chinese Language (¥12,600/semester confirmed), HDU Computer Science Bachelor (¥20,000/yr confirmed), Jiangsu University Applied Economics Master (¥22,000/yr confirmed), ZJUT Chemical Engineering Master (¥24,800/yr confirmed), NPU Electrical Engineering Master (¥33,000/yr confirmed), Tsinghua SIGS Smart Logistics Master (¥36,000/yr confirmed), Xi’an Jiaotong Power Engineering and Nuclear Science Masters (¥39,000/yr confirmed), Donghua Computer Science Master and Tsinghua Data Science & IT PhD (¥40,000/yr confirmed), and Xiamen Applied Economics Master (¥45,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Poland 2027 X1 Visa, Nov 2023 Apostille, NAWA/MSZ, CEM/NIL & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'tsinghua-university-chinese-language-program-language',
      universitySlug: 'tsinghua-university',
      programName: 'Chinese Language Program',
      universityName: 'Tsinghua University',
      degreeLevel: 'language',
      teachingLanguage: 'Chinese, English',
      tuitionNote: '¥12,600/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'gap-prog-hdu-computer-science-bachelor-2026-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Computer Science and Technology',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'jiangsu-university-applied-economics-master',
      universitySlug: 'jiangsu-university',
      programName: 'Applied Economics',
      universityName: 'Jiangsu University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥22,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'zjut-chemical-engineering-and-technology-master-english',
      universitySlug: 'zhejiang-university-of-technology',
      programName: 'Chemical Engineering and Technology',
      universityName: 'Zhejiang University of Technology',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥24,800/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-75309885d57e',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Electrical Engineering',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-125604-02-master',
      universitySlug: 'tsinghua-university',
      programName: 'Smart Logistics',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥36,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xjtu-power-engineering-and-engineering-thermophysics-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Power Engineering and Engineering Thermophysics',
      universityName: 'Xi\'an Jiaotong University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xjtu-nuclear-science-and-technology-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Nuclear Science and Technology',
      universityName: 'Xi\'an Jiaotong University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'dhu-computer-science-and-technology-master-english',
      universitySlug: 'donghua-university',
      programName: 'Computer Science and Technology',
      universityName: 'Donghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-university-doctoral-program-in-data-science-and-information-technology-doctorate',
      universitySlug: 'tsinghua-university',
      programName: 'Doctoral Program in Data Science and Information Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-applied-economics-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Applied Economics',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'tsinghua-university',
    'hangzhou-dianzi-university',
    'jiangsu-university',
    'zhejiang-university-of-technology',
    'northwestern-polytechnical-university',
    'xian-jiaotong-university',
    'donghua-university',
    'xiamen-university',
    'beijing-university-of-posts-and-telecommunications',
    'harbin-institute-of-technology',
    'zhejiang-university',
  ],
}

export const GLOBAL_GROWTH_COUNTRY_PROFILES: Record<
  GlobalGrowthCountrySlug,
  GlobalGrowthCountryProfile
> = {
  'united-arab-emirates': UAE_PROFILE,
  mexico: MEXICO_PROFILE,
  colombia: COLOMBIA_PROFILE,
  poland: POLAND_PROFILE,
}

export const GLOBAL_GROWTH_COUNTRY_TRACKS: readonly GlobalGrowthCountryProfile[] =
  GLOBAL_GROWTH_COUNTRY_SLUGS.map((slug) => GLOBAL_GROWTH_COUNTRY_PROFILES[slug])

export const GLOBAL_GROWTH_PREFERRED_UNIVERSITIES: Record<
  GlobalGrowthCountrySlug,
  readonly string[]
> = {
  'united-arab-emirates': UAE_PROFILE.preferredUniversitySlugs,
  mexico: MEXICO_PROFILE.preferredUniversitySlugs,
  colombia: COLOMBIA_PROFILE.preferredUniversitySlugs,
  poland: POLAND_PROFILE.preferredUniversitySlugs,
}

export function getGlobalGrowthCountryProfile(
  slug: string,
): GlobalGrowthCountryProfile | null {
  return (GLOBAL_GROWTH_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? GLOBAL_GROWTH_COUNTRY_PROFILES[slug as GlobalGrowthCountrySlug]
    : null
}
