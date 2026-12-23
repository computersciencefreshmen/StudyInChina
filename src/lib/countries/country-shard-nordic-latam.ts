/**
 * Country-track shard: Nordic & Latin America source countries
 * (Netherlands, Sweden, Argentina, Chile).
 *
 * Shape-compatible with SeaCountryProfile in ./sea-tracks.ts and
 * GlobalGrowthCountryProfile in ./country-shard-global-growth.ts. Kept
 * completely dependency-free (no server-only import) so scripts and integrators
 * can load it directly; the integrator widens ALL_COUNTRY_SLUGS and merges
 * NORDIC_LATAM_COUNTRY_PROFILES and NORDIC_LATAM_PREFERRED_UNIVERSITIES.
 *
 * Editorial rules: zero fabricated deadlines, quotas, student counts, fees, or
 * placeholder contacts. Only cite catalog-verified tuition snapshots (marked
 * confirmed) and direct cycle-sensitive questions to official notices.
 */

export const NORDIC_LATAM_COUNTRY_SLUGS = [
  'netherlands',
  'sweden',
  'argentina',
  'chile',
] as const
export type NordicLatamCountrySlug = (typeof NORDIC_LATAM_COUNTRY_SLUGS)[number]

export interface NordicLatamCountryFaq {
  question: string
  answer: string
}

export interface NordicLatamCountryOfficialSource {
  title: string
  publisher: string
  url: string
}

export interface NordicLatamVerifiedProgramRef {
  programSlug: string
  universitySlug: string
  programName: string
  universityName: string
  degreeLevel: 'bachelor' | 'master' | 'doctorate' | 'foundation' | 'language' | 'other'
  teachingLanguage: string
  tuitionNote: string
}

export interface NordicLatamCountryProfile {
  slug: NordicLatamCountrySlug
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
  officialSources: NordicLatamCountryOfficialSource[]
  faqs: NordicLatamCountryFaq[]
  alertTargetLabel: string
  visaAndJw202Steps: string[]
  verifiedPrograms: readonly NordicLatamVerifiedProgramRef[]
  preferredUniversitySlugs: readonly string[]
}

const SHARED_OFFICIAL_SOURCES: NordicLatamCountryOfficialSource[] = [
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

const WDOMS_SOURCE: NordicLatamCountryOfficialSource = {
  title: 'World Directory of Medical Schools (WDOMS)',
  publisher: 'WFME / FAIMER',
  url: 'https://www.wdoms.org/',
}

const CSCA_SOURCE: NordicLatamCountryOfficialSource = {
  title: 'China Scholastic Competency Assessment (CSCA) Portal',
  publisher: 'China Scholastic Competency Assessment',
  url: 'https://www.csca.cn/',
}

const CVASC_SOURCE: NordicLatamCountryOfficialSource = {
  title: 'Chinese Visa Application Service Centre (Official Portal)',
  publisher: 'Chinese Visa Application Service Centre',
  url: 'https://www.visaforchina.cn/',
}

const NETHERLANDS_PROFILE: NordicLatamCountryProfile = {
  slug: 'netherlands',
  countryName: 'Netherlands',
  metaTitle: 'Study in China from Netherlands (2027): X1 Visa-Free Rule, Rechtbank Apostille, Nuffic & BIG-register',
  metaDescription: 'English-language 2027 guide for Dutch applicants: why China’s 30-day unilateral visa-free waiver (extended through Dec 31, 2028) excludes X1 degree study, Hague Apostille via Dutch District Courts (Rechtbanken) & DUO, Nuffic recognition, BIG-register medical rules, and verified catalog tuition.',
  eyebrow: 'EU / Benelux Country Track · English Only',
  title: 'Netherlands to China: 2027 X1 Visa, Apostille, Ocean Tech, IC, Data Science & Nuffic Guide',
  description: 'Understand why the Netherlands’ 30-day unilateral visa-free entry excludes formal degree study, apostille Dutch diplomas via DUO and District Courts (Rechtbanken), check Nuffic and BIG-register rules before returning, and compare confirmed English-taught degrees.',
  quickAnswer: 'Applicants from the Netherlands enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in the Netherlands (nl.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Green Environmental Infrastructure, Ocean Technology & Naval Architecture, Integrated Circuit Engineering, Data Science, Smart Logistics, Architecture, Food Science, International Economics & Trade, and Clinical Medicine (MBBS). Three Netherlands-specific compliance rules are essential before flying: first, China’s unilateral 30-day visa-free policy for Dutch ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY—formal study, work, and journalism are explicitly excluded, so long-term degree programs (>180 days) require an X1 student visa (<=180 days requires X2) prepared via COVA (consular.mfa.gov.cn/VISA/) and submitted at the Chinese Visa Application Service Centre in The Hague (visaforchina.cn, Maanweg 174, Den Haag) with an Admission Notice and JW201/JW202; second, both the Netherlands and mainland China are contracting parties to the 1961 Hague Apostille Convention (effective for mainland China since November 7, 2023)—authenticate Dutch public records with an Apostille from a Dutch District Court (Rechtbank, rechtspraak.nl), using DUO (duo.nl) first where official diploma certification/extracts are required by your host university; third, Nuffic (nuffic.nl) provides credential evaluations and foreign diploma recognition guidance in the Netherlands, while non-EU medical qualifications (including Chinese MBBS) carry NO automatic EU/Dutch licensing—verify WDOMS listing (wdoms.org) and statutory BIG-register assessment requirements (bigregister.nl / english.bigregister.nl) including Dutch-language proficiency before enrolling. Catalog-verified tuition benchmarks include SUFE International Economics & Trade Bachelor at ¥15,000/semester (confirmed), ZJUT Food Science & Engineering Master at ¥24,800/yr (confirmed), Tsinghua Ocean Technology & Engineering and NPU Naval Architecture & Ocean Engineering Masters at ¥33,000/yr (confirmed), Tsinghua Data Science & IT Master at ¥33,000/yr (confirmed), Tsinghua Smart Logistics Master at ¥36,000/yr (confirmed), Shenzhen University Integrated Circuit Engineering PhD at ¥40,000/yr (confirmed), Zhejiang University Clinical Medicine MBBS at ¥42,800/yr (confirmed), Zhejiang University Data Science (iMDS) Master at ¥50,000/yr (confirmed), Tsinghua Green Environmental Infrastructure Master at ¥62,000/yr (confirmed), and Wenzhou-Kean Architecture BFA at ¥68,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'Rechtbank Apostille',
    'Nuffic / BIG-register',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes degrees',
    'Hague member · DUO for diplomas',
    'No automatic EU MBBS license',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Netherlands Embassy Track)',
      'Dutch Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor nl.china-embassy.gov.cn notices, apply on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Dutch graduates targeting Ocean Tech, Green Infrastructure, IC Engineering, Data Science, or Smart Logistics',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded Maritime, Tech, Logistics & Trade',
      'Applicants financing English-medium degrees across Shanghai, Hangzhou, Shenzhen, Xi’an, and Wenzhou',
      'Catalog benchmarks: ¥15,000/semester confirmed (SUFE Int’l Econ BS), ¥24,800/yr confirmed (ZJUT Food Sci MS), ¥33,000/yr confirmed (Tsinghua Ocean Tech MS, NPU Naval Arch MS & Tsinghua Data Sci MS), ¥36,000/yr confirmed (Tsinghua Smart Logistics MS), ¥40,000/yr confirmed (SZU IC Eng PhD), ¥50,000/yr confirmed (ZJU iMDS MS), ¥62,000/yr confirmed (Tsinghua Green Infra MS), ¥68,000/yr confirmed (WKU Arch BFA)',
      'Obtain Hague Apostilles through Dutch District Courts (rechtspraak.nl) with DUO certification (duo.nl) where required—check hcch.net for reciprocity notes',
    ],
    [
      '4. Nuffic Evaluation & BIG-register Check',
      'Dutch graduates returning for further study, regulated roles, or medical practice',
      'Official Nuffic, DUO, and BIG-register procedural rules/fees vary—verify directly on nuffic.nl, duo.nl, and bigregister.nl',
      'Chinese MBBS receives no automatic EU/Dutch recognition; confirm WDOMS listing (wdoms.org) and BIG-register assessment + Dutch-language rules',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa category first: China’s unilateral 30-day visa-free policy for Dutch ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY. Formal study, work, and journalism are explicitly excluded—degree programs (>180 days) require an X1 visa (<=180 days requires X2).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Dutch passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/ and check current appointment/mail-in rules posted on nl.china-embassy.gov.cn and CVASC The Hague (visaforchina.cn).',
    'Submit your physical passport, printed COVA form, Admission Notice, and JW201/JW202 at CVASC The Hague (Maanweg 174, 9th Floor, Den Haag) for mandatory X1 biometric fingerprint collection.',
    'For Dutch academic/civil documents requested by Chinese universities or local authorities, follow the Hague Apostille Convention workflow: obtain official DUO extracts/legalization for Dutch diplomas where applicable (duo.nl), then request an Apostille from a Dutch District Court (Rechtbank, rechtspraak.nl); always confirm current bilateral acceptance guidance with your host university and nl.china-embassy.gov.cn.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Dutch ordinary passport holders can enter China under the 30-day visa-free waiver to start a degree—formal study is explicitly excluded, and long-term students require an X1 visa backed by JW201/JW202.',
    'Do NOT pay third-party fixers inflated fees for legacy embassy legalization of Dutch public documents—both countries are Hague Apostille Convention members; verify District Court (rechtspraak.nl) and DUO (duo.nl) apostille procedures directly.',
    'Do not assume a Chinese MBBS degree qualifies automatically for Dutch medical licensure—non-EU medical graduates face individual BIG-register assessment (english.bigregister.nl), WDOMS verification (wdoms.org), and strict Dutch-language proficiency standards.',
    'Confirm how Nuffic (nuffic.nl) evaluates your target Chinese degree level (HBO/WO comparability) before paying tuition if you plan to continue at a Dutch university or regulated employer.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the Kingdom of the Netherlands',
      publisher: 'Chinese Embassy in The Hague',
      url: 'https://nl.china-embassy.gov.cn/',
    },
    CVASC_SOURCE,
    {
      title: 'De Rechtspraak — Apostille & Legalization at Dutch District Courts',
      publisher: 'Netherlands Judiciary',
      url: 'https://www.rechtspraak.nl/',
    },
    {
      title: 'DUO — Diploma Verification & Legalization for Use Abroad',
      publisher: 'Dienst Uitvoering Onderwijs (Netherlands)',
      url: 'https://www.duo.nl/',
    },
    {
      title: 'Nuffic — Foreign Diploma Evaluation & Recognition',
      publisher: 'Nuffic (Netherlands)',
      url: 'https://www.nuffic.nl/',
    },
    {
      title: 'BIG-register — Registration of Foreign-Trained Healthcare Professionals',
      publisher: 'Ministry of Health, Welfare and Sport (Netherlands)',
      url: 'https://english.bigregister.nl/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can Dutch citizens use China’s 30-day visa-free policy to start a degree program?',
      answer: 'No. China extended its unilateral 30-day visa-free policy for Dutch ordinary passport holders through December 31, 2028, covering business, tourism, family/friend visits, exchange visits, and transit only. Formal study, work, and journalism are explicitly excluded (nl.china-embassy.gov.cn / visaforchina.cn). Long-term programs (>180 days) require an X1 student visa obtained in advance via COVA and CVASC The Hague.',
    },
    {
      question: 'How are Dutch diplomas and civil documents apostilled for use in China?',
      answer: 'Both the Netherlands and mainland China are parties to the 1961 Hague Apostille Convention (effective for mainland China since November 7, 2023). Dutch public documents are apostilled at a Dutch District Court (Rechtbank, rechtspraak.nl); for Dutch educational diplomas, verify whether an official DUO extract/verification (duo.nl) is needed prior to the court Apostille. Confirm with your Chinese university and nl.china-embassy.gov.cn whether any notarized Chinese translation is also required.',
    },
    {
      question: 'How are Chinese university degrees evaluated when returning to the Netherlands?',
      answer: 'Nuffic (nuffic.nl) issues credential evaluations comparing foreign qualifications against the Dutch higher-education system (HBO/WO). Note that an evaluation is advisory rather than a guaranteed entry ticket—Dutch universities and employers retain independent admission and hiring discretion, and apostilled Chinese diplomas/transcripts are typically required.',
    },
    {
      question: 'Does a Chinese MBBS qualify automatically for the Dutch BIG-register?',
      answer: 'No. Non-EU/EEA medical qualifications receive no automatic recognition in the Netherlands. Before enrolling, confirm the Chinese university is listed in WDOMS (wdoms.org) and review the foreign-trained practitioner assessment process, clinical-equivalence checks, and Dutch-language requirements at english.bigregister.nl.',
    },
    {
      question: 'Which English-taught Green Infrastructure, Ocean Tech, IC, Data Science, Logistics, and Food Science programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include SUFE International Economics & Trade Bachelor (¥15,000/semester confirmed), ZJUT Food Science & Engineering Master (¥24,800/yr confirmed), Tsinghua Ocean Technology & Engineering Master, NPU Naval Architecture & Ocean Engineering Master, and Tsinghua Data Science & IT Master (all ¥33,000/yr confirmed), Tsinghua Smart Logistics Master (¥36,000/yr confirmed), Shenzhen University Integrated Circuit Engineering PhD (¥40,000/yr confirmed), Zhejiang University Clinical Medicine MBBS (¥42,800/yr confirmed), Zhejiang University Data Science iMDS Master (¥50,000/yr confirmed), Tsinghua Green Environmental Infrastructure Master (¥62,000/yr confirmed), and Wenzhou-Kean Architecture BFA (¥68,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Netherlands 2027 X1 Visa, Rechtbank/DUO Apostille, Nuffic, BIG-register & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'tsinghua-sigs-085700-02-master',
      universitySlug: 'tsinghua-university',
      programName: "International Master's Program in Green Environmental Infrastructure",
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥62,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085700-01-master',
      universitySlug: 'tsinghua-university',
      programName: 'Ocean Technology and Engineering',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'Chinese, English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-4c5a3382f738',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Naval Architecture and Ocean Engineering',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'shenzhen-university-integrated-circuit-engineering-doctorate',
      universitySlug: 'shenzhen-university',
      programName: 'Integrated Circuit Engineering',
      universityName: 'Shenzhen University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote: '¥40,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tsinghua-sigs-085400-13-master',
      universitySlug: 'tsinghua-university',
      programName: 'Data Science and Information Technology',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'tsinghua-sigs-125604-02-master',
      universitySlug: 'tsinghua-university',
      programName: 'Smart Logistics',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥36,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'shanghai-university-of-finance-and-economics-international-economics-and',
      universitySlug: 'shanghai-university-of-finance-and-economics',
      programName: 'International Economics and Trade',
      universityName: 'Shanghai University of Finance and Economics',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥15,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
    'tsinghua-university',
    'zhejiang-university',
    'northwestern-polytechnical-university',
    'shenzhen-university',
    'shanghai-university-of-finance-and-economics',
    'wenzhou-kean-university',
    'zhejiang-university-of-technology',
    'beijing-university-of-posts-and-telecommunications',
    'xiamen-university',
    'donghua-university',
    'xian-jiaotong-university',
  ],
}

const SWEDEN_PROFILE: NordicLatamCountryProfile = {
  slug: 'sweden',
  countryName: 'Sweden',
  metaTitle: 'Study in China from Sweden (2027): X1 Visa-Free Rule, Notarius Publicus Apostille, UHR & Socialstyrelsen',
  metaDescription: 'English-language 2027 guide for Swedish applicants: why China’s 30-day unilateral visa-free policy (extended through Dec 31, 2028) excludes X1 degree study, Hague Apostille via Notarius Publicus (Länsstyrelsen), UHR recognition, Socialstyrelsen medical licensing, and verified catalog tuition.',
  eyebrow: 'Nordic / EU Country Track · English Only',
  title: 'Sweden to China: 2027 X1 Visa, Apostille, Clean Energy, Aerospace, AI & UHR Guide',
  description: 'Understand why Sweden’s 30-day unilateral visa-free entry excludes formal degree study, apostille Swedish documents via Notarius Publicus, verify UHR credential evaluation and Socialstyrelsen medical rules, and compare confirmed English-taught degrees.',
  quickAnswer: 'Applicants from Sweden enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Sweden (se.china-embassy.gov.cn) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Sustainable & Renewable Energy, Environmental Science, Power Engineering, Mechanical & Aerospace Engineering, Artificial Intelligence, Computer Technology, AI for Material Engineering, Biomedical Engineering, Urban Systems, and Clinical Medicine (MBBS). Three Sweden-specific compliance rules are essential before flying: first, China’s unilateral 30-day visa-free policy for Swedish ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY—formal study, work, and journalism are explicitly excluded, so long-term degree programs (>180 days) require an X1 student visa (<=180 days requires X2) completed via COVA (consular.mfa.gov.cn/VISA/) and submitted at the Chinese Visa Application Service Centre in Stockholm (Hangövägen 29) or Gothenburg (Lilla Bommen 6) via visaforchina.cn with an Admission Notice and JW201/JW202; second, both Sweden and mainland China are contracting parties to the 1961 Hague Apostille Convention (effective for mainland China since November 7, 2023)—traditional consular legalization is abolished for covered public documents, so obtain a Swedish Apostille from an authorized Notarius Publicus appointed by your County Administrative Board (Länsstyrelsen, lansstyrelsen.se); third, the Swedish Council for Higher Education (UHR, uhr.se) evaluates foreign higher-education qualifications for Sweden, while non-EU/EEA medical degrees (including Chinese MBBS) carry NO automatic Swedish or EU recognition—verify WDOMS listing (wdoms.org) and follow Socialstyrelsen’s non-EU licensing track (socialstyrelsen.se / legitimation.socialstyrelsen.se), including knowledge tests, clinical training, and Swedish-language requirements. Catalog-verified tuition benchmarks include HDU Artificial Intelligence Bachelor at ¥20,000/yr (confirmed), Nanjing Medical University MBBS at ¥30,000/yr (confirmed), BUPT Computer Technology Master at ¥32,800/yr (confirmed), Tsinghua Sustainable & Renewable Energy Master, Tsinghua AI for Material Engineering Master, and NPU Aerospace Master at ¥33,000/yr (confirmed), HIT Mechanical Engineering Master at ¥34,000/yr (confirmed), Xi’an Jiaotong Environmental Science and Power Engineering Masters at ¥39,000/yr (confirmed), Donghua Biomedical Engineering Master at ¥40,000/yr (confirmed), and Tsinghua Master of Urban Systems in Human Habitats at ¥120,000/program (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'Notarius Apostille',
    'UHR / Socialstyrelsen',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes degrees',
    'Länsstyrelsen appointed · Nov 2023',
    'No automatic EU MBBS license',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Sweden Embassy Track)',
      'Swedish Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor se.china-embassy.gov.cn notices, apply on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Swedish graduates targeting Clean Energy, Aerospace, AI, Materials, Urban Systems, or Biomedical Engineering',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded Energy, Tech, Bio & Aerospace',
      'Applicants financing English-medium degrees across Beijing, Shenzhen, Xi’an, Harbin, Hangzhou, Shanghai, and Nanjing',
      'Catalog benchmarks: ¥20,000/yr confirmed (HDU AI BS), ¥32,800/yr confirmed (BUPT Comp Tech MS), ¥33,000/yr confirmed (Tsinghua Renewable Energy MS, AI for Materials MS & NPU Aerospace MS), ¥34,000/yr confirmed (HIT Mech MS), ¥39,000/yr confirmed (XJTU Env Sci & Power MS), ¥40,000/yr confirmed (DHU Biomed MS), ¥120,000/program confirmed (Tsinghua Urban Systems MS)',
      'Apostille Swedish diplomas and public extracts via a Notarius Publicus appointed by Länsstyrelsen (lansstyrelsen.se)',
    ],
    [
      '4. UHR Evaluation & Medical (Socialstyrelsen)',
      'Swedish graduates returning for further study, regulated professions, or medical licensing',
      'Official UHR and Socialstyrelsen procedural rules/fees vary—verify directly on uhr.se and legitimation.socialstyrelsen.se',
      'Chinese MBBS receives no automatic EU/Swedish license; confirm WDOMS listing (wdoms.org) and Socialstyrelsen non-EU exam + Swedish language rules',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa category first: China’s unilateral 30-day visa-free policy for Swedish ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY. Formal study, work, and journalism are explicitly excluded—degree programs (>180 days) require an X1 visa (<=180 days requires X2).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Swedish passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/ and check instructions posted on se.china-embassy.gov.cn and CVASC Sweden (visaforchina.cn).',
    'Submit your physical passport, printed COVA form, Admission Notice, and JW201/JW202 at CVASC Stockholm (Hangövägen 29, Gärdet) or CVASC Gothenburg (Lilla Bommen 6, Floor 4) for mandatory X1 biometric fingerprint collection.',
    'For Swedish academic/civil documents requested by Chinese universities, obtain a single-step Hague Apostille (effective for mainland China since November 7, 2023) from an authorized Notarius Publicus appointed by your County Administrative Board (Länsstyrelsen, lansstyrelsen.se)—traditional embassy legalization is discontinued.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Swedish ordinary passport holders can enter China visa-free for 30 days to start a university degree—formal study is explicitly excluded, and long-term students require an X1 visa backed by JW201/JW202.',
    'Do NOT pay agents for Chinese Embassy consular legalization in Stockholm—since November 7, 2023, Sweden and mainland China use single-step Hague Apostilles issued via Notarius Publicus.',
    'Do not assume a Chinese MBBS degree qualifies automatically for a Swedish läkarlegitimation—non-EU medical graduates must clear Socialstyrelsen’s recognition track (legitimation.socialstyrelsen.se), WDOMS verification (wdoms.org), knowledge/practical exams, and Swedish-language requirements.',
    'Review UHR’s recognition guidance (uhr.se) before enrolling if you plan to pair a Chinese degree with Swedish public-sector roles or further study in Sweden.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embassy of the People’s Republic of China in the Kingdom of Sweden',
      publisher: 'Chinese Embassy in Stockholm',
      url: 'https://se.china-embassy.gov.cn/',
    },
    CVASC_SOURCE,
    {
      title: 'Länsstyrelsen — County Administrative Boards (Notarius Publicus Directory)',
      publisher: 'Swedish County Administrative Boards',
      url: 'https://www.lansstyrelsen.se/',
    },
    {
      title: 'UHR — Recognition of Foreign Qualifications in Sweden',
      publisher: 'Swedish Council for Higher Education',
      url: 'https://www.uhr.se/en/start/',
    },
    {
      title: 'Socialstyrelsen — Applying for a Healthcare Licence (Non-EU/EEA)',
      publisher: 'National Board of Health and Welfare (Sweden)',
      url: 'https://legitimation.socialstyrelsen.se/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can Swedish citizens use China’s 30-day visa-free policy to start a university degree?',
      answer: 'No. China extended its unilateral 30-day visa-free policy for Swedish ordinary passport holders through December 31, 2028, covering business, tourism, family/friend visits, exchange visits, and transit only. Formal study, work, and journalism are explicitly excluded (se.china-embassy.gov.cn / visaforchina.cn). Long-term programs (>180 days) require an X1 student visa obtained in advance via COVA and CVASC Stockholm or Gothenburg.',
    },
    {
      question: 'Where do Swedish diplomas and civil records get apostilled for China?',
      answer: 'Both Sweden and mainland China are parties to the 1961 Hague Apostille Convention (effective for mainland China since November 7, 2023), eliminating traditional embassy legalization. In Sweden, Apostilles are issued by an authorized Notarius Publicus appointed by your County Administrative Board (Länsstyrelsen, lansstyrelsen.se). Confirm with your Chinese university whether certified translations are required alongside the apostilled originals.',
    },
    {
      question: 'How are Chinese university degrees recognized back in Sweden?',
      answer: 'The Swedish Council for Higher Education (UHR, uhr.se/en/start/) evaluates completed foreign higher-education degrees and compares them to Swedish academic levels for employers and further study. Keep apostilled diplomas, official transcripts, and syllabus descriptions to streamline evaluation.',
    },
    {
      question: 'Can Chinese MBBS graduates practice medicine automatically in Sweden?',
      answer: 'No. Non-EU/EEA medical qualifications receive no automatic license in Sweden. Verify your university in WDOMS (wdoms.org) and follow Socialstyrelsen’s official non-EU assessment route (legitimation.socialstyrelsen.se), which requires credential verification, Swedish-language proficiency, a knowledge test, practical training/internship, and a course in Swedish healthcare law.',
    },
    {
      question: 'Which English-taught Clean Energy, Aerospace, AI, Materials, Biomedical, and Urban Systems programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include HDU Artificial Intelligence Bachelor (¥20,000/yr confirmed), Nanjing Medical University Clinical Medicine MBBS (¥30,000/yr confirmed), BUPT Computer Technology Master (¥32,800/yr confirmed), Tsinghua Sustainable & Renewable Energy Master, Tsinghua AI for Material Engineering Master, and NPU Aeronautical & Astronautical Science Master (all ¥33,000/yr confirmed), HIT Mechanical Engineering Master (¥34,000/yr confirmed), Xi’an Jiaotong Environmental Science and Power Engineering Masters (¥39,000/yr confirmed), Donghua Biomedical Engineering Master (¥40,000/yr confirmed), and Tsinghua Master of Urban Systems in Human Habitats (¥120,000/program confirmed).',
    },
  ],
  alertTargetLabel: 'Sweden 2027 X1 Visa, Notarius Apostille, UHR, Socialstyrelsen & CSC Updates',
  verifiedPrograms: [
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
      programSlug: 'xjtu-environmental-science-and-engineering-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Environmental Science and Engineering',
      universityName: "Xi'an Jiaotong University",
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xjtu-power-engineering-and-engineering-thermophysics-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Power Engineering and Engineering Thermophysics',
      universityName: "Xi'an Jiaotong University",
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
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
      programSlug: 'npu-master-9f0295adce92',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Aeronautical and Astronautical Science and Technology',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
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
      programSlug: 'bupt-computer-technology-master-english',
      universitySlug: 'beijing-university-of-posts-and-telecommunications',
      programName: 'Computer Technology',
      universityName: 'Beijing University of Posts and Telecommunications',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'tsinghua-sigs-085600-03-master',
      universitySlug: 'tsinghua-university',
      programName: 'AI for Material Engineering',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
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
      programSlug: 'nanjing-medical-university-clinical-medicine-mbbs-bachelor',
      universitySlug: 'nanjing-medical-university',
      programName: 'Clinical Medicine (MBBS)',
      universityName: 'Nanjing Medical University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'tsinghua-university',
    'xian-jiaotong-university',
    'harbin-institute-of-technology',
    'northwestern-polytechnical-university',
    'hangzhou-dianzi-university',
    'beijing-university-of-posts-and-telecommunications',
    'donghua-university',
    'nanjing-medical-university',
    'zhejiang-university',
    'xiamen-university',
    'shenzhen-university',
  ],
}

const ARGENTINA_PROFILE: NordicLatamCountryProfile = {
  slug: 'argentina',
  countryName: 'Argentina',
  metaTitle: 'Study in China from Argentina (2027): X1 Visa-Free Rule, TAD Apostille, DNGU & Examen Único',
  metaDescription: 'English-language 2027 guide for Argentine applicants: why China’s 30-day unilateral visa-free policy (extended through Dec 31, 2028) excludes X1 degree study, Hague Apostille via Cancillería/TAD, DNGU convalidación, Examen Único/SISA medical rules, and verified catalog tuition.',
  eyebrow: 'Latin America Country Track · English Only',
  title: 'Argentina to China: 2027 X1 Visa, TAD Apostille, Food Sci, Energy, Software & DNGU Guide',
  description: 'Understand why Argentina’s 30-day unilateral visa-free entry to China excludes degree study, apostille Argentine records digitally via TAD/Cancillería, navigate DNGU convalidación and Examen Único/SISA medical rules, and compare confirmed English-taught degrees.',
  quickAnswer: 'Applicants from Argentina enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Argentina (ar.china-embassy.gov.cn/esp/) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Food Science & Engineering, Biology, Sustainable & Renewable Energy, Civil & Mechanical Engineering, Software Engineering, Computer Science, Applied Economics, International Business, Clinical Medicine (MBBS), and Mandarin immersion. Three Argentina-specific compliance rules are essential before flying: first, China’s unilateral 30-day visa-free policy for Argentine ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY—formal study, work, and journalism are explicitly excluded, so long-term degree programs (>180 days) require an X1 student visa (<=180 days requires X2) completed via COVA (consular.mfa.gov.cn/VISA/) and submitted through the consular channel directed by the Chinese Embassy in Buenos Aires (ar.china-embassy.gov.cn/esp/) with an Admission Notice and JW201/JW202 (note: Argentina’s separate Resolution 316/2025 visa-free entry applies to Chinese citizens visiting Argentina with a valid U.S. visa, NOT to Argentine students entering China); second, the Hague Apostille Convention took effect between China and Argentina on November 7, 2023—traditional consular legalization is abolished for covered public documents, so request a digital Argentine Apostille from Cancillería via Trámites a Distancia (TAD, tramitesadistancia.gob.ar); third, returning graduates seeking Argentine recognition of a Chinese university degree submit a convalidación request to the Dirección Nacional de Gestión Universitaria (DNGU) via TAD (argentina.gob.ar/educacion/convalidaciones), and medical graduates pursuing Argentine residencies must verify WDOMS listing (wdoms.org), complete degree convalidación/recognition, and register through SISA (sisa.msal.gov.ar / residencias.msal.gov.ar) for the Examen Único (argentina.gob.ar/salud/residencias/ingreso). Catalog-verified tuition benchmarks include SWJTU Elementary Chinese Language at ¥7,000/semester (confirmed), TJFSU International Business Master at ¥19,400/yr (confirmed), HDU Software Engineering Bachelor at ¥20,000/yr (confirmed), Jiangsu University Applied Economics Master at ¥22,000/yr (confirmed), ZJUT Food Science & Engineering Master at ¥24,800/yr (confirmed), Chongqing University Civil Engineering Bachelor at ¥25,000/yr (confirmed), BIT Mechanical Engineering Bachelor at ¥30,000/yr (confirmed), Southeast University MBBS at ¥32,800/yr (confirmed), Tsinghua Sustainable & Renewable Energy Master and NPU Computer Science Master at ¥33,000/yr (confirmed), and Xiamen Biology Master at ¥45,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'TAD Digital Apostille',
    'DNGU / Examen Único',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes degrees',
    'Cancillería · Nov 7, 2023',
    'convalidaciones / SISA',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Argentina Embassy Track)',
      'Argentine Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor ar.china-embassy.gov.cn/esp/ notices, submit on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Argentine graduates targeting Food Science, Biology, Renewable Energy, Software, CS, or Civil/Mechanical Engineering',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded Bio, Energy, Software & Trade',
      'Applicants financing English-medium programs across Chengdu, Tianjin, Hangzhou, Zhenjiang, Chongqing, Beijing, Xi’an, Shenzhen, and Xiamen',
      'Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Chinese), ¥19,400/yr confirmed (TJFSU Int’l Biz MS), ¥20,000/yr confirmed (HDU Software BS), ¥22,000/yr confirmed (JSU Applied Econ MS), ¥24,800/yr confirmed (ZJUT Food Sci MS), ¥25,000/yr confirmed (CQU Civil BS), ¥30,000/yr confirmed (BIT Mech BS), ¥33,000/yr confirmed (Tsinghua Energy MS & NPU CS MS), ¥45,000/yr confirmed (XMU Biology MS)',
      'Apostille Argentine federal/provincial documents digitally via Cancillería on TAD (tramitesadistancia.gob.ar)—embassy legalization is abolished',
    ],
    [
      '4. DNGU Convalidación & Examen Único (SISA)',
      'Argentine graduates returning to regulated professions or medical residency programs',
      'Official DNGU, TAD, and SISA procedural rules/fees vary—verify directly on argentina.gob.ar and sisa.msal.gov.ar',
      'Confirm WDOMS listing (wdoms.org) before MBBS; medical practice/residencies require degree convalidación plus Examen Único registration via SISA',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa category first: China’s unilateral 30-day visa-free policy for Argentine ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY. Formal study, work, and journalism are explicitly excluded—degree programs (>180 days) require an X1 visa (<=180 days requires X2).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Argentine passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/ and check current appointment, pre-review, and submission procedures on ar.china-embassy.gov.cn/esp/.',
    'Submit your physical passport, printed COVA form, Admission Notice, and JW201/JW202 through the consular channel designated by the Chinese Embassy in Buenos Aires (ar.china-embassy.gov.cn/esp/) for mandatory X1 biometric collection.',
    'For Argentine public documents requested by Chinese universities, obtain a digital Hague Apostille (in force between China and Argentina since November 7, 2023) from Cancillería through Trámites a Distancia (TAD, tramitesadistancia.gob.ar); review official guidance at argentina.gob.ar/jefatura/innovacion-publica/simplificacion/legalizacion-internacional.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Argentine ordinary passport holders can enter China visa-free for 30 days to start a university degree—formal study is explicitly excluded, and long-term students require an X1 visa backed by JW201/JW202.',
    'Do NOT pay agents for Chinese Embassy consular legalization in Buenos Aires—since November 7, 2023, Argentina and mainland China accept single-step Hague Apostilles issued via Cancillería/TAD (tramitesadistancia.gob.ar).',
    'Be wary of agencies promising automatic Argentine medical licensing or residency admission after a Chinese MBBS—graduates must verify WDOMS listing (wdoms.org), obtain degree convalidación via DNGU, and qualify via Examen Único on SISA (residencias.msal.gov.ar).',
    'Confirm DNGU convalidación requirements (argentina.gob.ar/educacion/convalidaciones) before enrolling if you plan to practice a regulated profession in Argentina—keep apostilled syllabi, credit hours, and official translations.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embajada de la República Popular China en la República Argentina',
      publisher: 'Chinese Embassy in Buenos Aires',
      url: 'https://ar.china-embassy.gov.cn/esp/',
    },
    CVASC_SOURCE,
    {
      title: 'Trámites a Distancia (TAD) — Digital Apostille & Convalidation Submissions',
      publisher: 'Gobierno de la República Argentina',
      url: 'https://tramitesadistancia.gob.ar/',
    },
    {
      title: 'Argentina.gob.ar — International Legalization & Hague Apostille Guide',
      publisher: 'Cancillería / Jefatura de Gabinete (Argentina)',
      url: 'https://www.argentina.gob.ar/jefatura/innovacion-publica/simplificacion/legalizacion-internacional',
    },
    {
      title: 'DNGU — Convalidación de Títulos Universitarios Extranjeros',
      publisher: 'Ministerio de Capital Humano / Educación (Argentina)',
      url: 'https://www.argentina.gob.ar/educacion/convalidaciones',
    },
    {
      title: 'Ingreso a Residencias Médicas — Examen Único',
      publisher: 'Ministerio de Salud (Argentina)',
      url: 'https://www.argentina.gob.ar/salud/residencias/ingreso',
    },
    {
      title: 'SISA — Sistema Integrado de Información Sanitaria Argentino',
      publisher: 'Ministerio de Salud (Argentina)',
      url: 'https://sisa.msal.gov.ar/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can Argentine citizens use China’s 30-day visa-free policy to start a university degree?',
      answer: 'No. China extended its unilateral 30-day visa-free policy for Argentine ordinary passport holders through December 31, 2028, covering business, tourism, family/friend visits, exchange visits, and transit only. Formal study, work, and journalism are explicitly excluded (ar.china-embassy.gov.cn/esp/). Long-term programs (>180 days) require an X1 student visa obtained in advance via COVA and the Chinese Embassy in Buenos Aires.',
    },
    {
      question: 'How are Argentine diplomas and civil records apostilled for use in China?',
      answer: 'The Hague Apostille Convention took effect between China and Argentina on November 7, 2023, so the Chinese Embassy in Buenos Aires no longer performs traditional consular legalization for covered public documents. Request a digital Apostille from Cancillería through the Trámites a Distancia (TAD) portal (tramitesadistancia.gob.ar) and follow translation instructions specified by your Chinese university.',
    },
    {
      question: 'How are Chinese university degrees recognized back in Argentina?',
      answer: 'Submit a convalidación application to the Dirección Nacional de Gestión Universitaria (DNGU) via TAD (argentina.gob.ar/educacion/convalidaciones). Maintain apostilled Chinese diplomas, full academic transcripts, and program syllabi, and prepare sworn Spanish translations (traducción pública) where requested.',
    },
    {
      question: 'What must Argentine students verify before enrolling in a Chinese MBBS degree?',
      answer: 'Confirm the Chinese university is listed in WDOMS (wdoms.org), understand DNGU convalidación timelines for foreign medical degrees, and review annual Examen Único medical residency calls published at argentina.gob.ar/salud/residencias/ingreso with pre-registration handled through SISA (sisa.msal.gov.ar / residencias.msal.gov.ar).',
    },
    {
      question: 'Which English-taught Food Science, Biology, Renewable Energy, Engineering, Software, and Business programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include SWJTU Elementary Chinese Language (¥7,000/semester confirmed), TJFSU International Business Master (¥19,400/yr confirmed), HDU Software Engineering Bachelor (¥20,000/yr confirmed), Jiangsu University Applied Economics Master (¥22,000/yr confirmed), ZJUT Food Science & Engineering Master (¥24,800/yr confirmed), Chongqing University Civil Engineering Bachelor (¥25,000/yr confirmed), BIT Mechanical Engineering Bachelor (¥30,000/yr confirmed), Southeast University Clinical Medicine MBBS (¥32,800/yr confirmed), Tsinghua Sustainable & Renewable Energy Master and NPU Computer Science Master (¥33,000/yr confirmed), and Xiamen Biology Master (¥45,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Argentina 2027 X1 Visa, TAD Apostille, DNGU, Examen Único/SISA & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'southwest-jiaotong-university-chinese-language-elementary',
      universitySlug: 'southwest-jiaotong-university',
      programName: 'Elementary Chinese Language Programme',
      universityName: 'Southwest Jiaotong University',
      degreeLevel: 'language',
      teachingLanguage: 'English, Chinese',
      tuitionNote: '¥7,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'xiamen-university-biology-master-english',
      universitySlug: 'xiamen-university',
      programName: 'Biology',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'chongqing-university-civil-engineering-bachelor',
      universitySlug: 'chongqing-university',
      programName: 'Civil Engineering',
      universityName: 'Chongqing University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥25,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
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
      programSlug: 'hangzhou-dianzi-university-software-engineering-bachelor',
      universitySlug: 'hangzhou-dianzi-university',
      programName: 'Software Engineering',
      universityName: 'Hangzhou Dianzi University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥20,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-657e4daf6c66',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Computer Science and Technology',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'jiangsu-university-applied-economics-master',
      universitySlug: 'jiangsu-university',
      programName: 'Applied Economics',
      universityName: 'Jiangsu University',
      degreeLevel: 'master',
      teachingLanguage: 'Chinese, English',
      tuitionNote: '¥22,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'tjfsu-international-business-master-english',
      universitySlug: 'tianjin-foreign-studies-university',
      programName: 'International Business',
      universityName: 'Tianjin Foreign Studies University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥19,400/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'southeast-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-b',
      universitySlug: 'southeast-university',
      programName: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
      universityName: 'Southeast University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥32,800/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
  ],
  preferredUniversitySlugs: [
    'tsinghua-university',
    'zhejiang-university-of-technology',
    'xiamen-university',
    'chongqing-university',
    'beijing-institute-of-technology',
    'hangzhou-dianzi-university',
    'northwestern-polytechnical-university',
    'jiangsu-university',
    'tianjin-foreign-studies-university',
    'southeast-university',
    'southwest-jiaotong-university',
  ],
}

const CHILE_PROFILE: NordicLatamCountryProfile = {
  slug: 'chile',
  countryName: 'Chile',
  metaTitle: 'Study in China from Chile (2027): X1 Visa-Free Rule, apostilla.gob.cl, U. de Chile & EUNACOM',
  metaDescription: 'English-language 2027 guide for Chilean applicants: why China’s 30-day unilateral visa-free policy (extended through Dec 31, 2028) excludes X1 degree study, electronic Apostille via apostilla.gob.cl (MINREL), revalidación at Universidad de Chile, EUNACOM medical exam, and verified catalog tuition.',
  eyebrow: 'Latin America Country Track · English Only',
  title: 'Chile to China: 2027 X1 Visa, Apostille, Materials, Geology, Energy & EUNACOM Guide',
  description: 'Understand why Chile’s 30-day unilateral visa-free entry excludes formal degree study, use Chile’s electronic Apostille (apostilla.gob.cl), navigate Universidad de Chile revalidación and EUNACOM medical rules, and compare confirmed English-taught degrees.',
  quickAnswer: 'Applicants from Chile enter Chinese universities primarily through four pathways: bilateral CSC Type A notices via the Chinese Embassy in Chile (cl.china-embassy.gov.cn/esp/) on campuschina.org; direct CSC Type B university nominations on campuschina.org; university and provincial scholarships; and self-funded English-taught degrees in Materials Engineering & Science, Marine Geology, Electrical Engineering & Automation, Civil Engineering, Logistics Engineering, Computer Science, International Law, Clinical Medicine (MBBS), and Mandarin immersion. Three Chile-specific compliance rules are essential before flying: first, China’s unilateral 30-day visa-free policy for Chilean ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY—formal study, work, and journalism are explicitly excluded, so long-term degree programs (>180 days) require an X1 student visa (<=180 days requires X2) completed via COVA (consular.mfa.gov.cn/VISA/) and submitted through the consular channel directed by the Chinese Embassy in Santiago (cl.china-embassy.gov.cn/esp/) with an Admission Notice and JW201/JW202; second, the Hague Apostille Convention took effect between China and Chile on November 7, 2023—traditional consular legalization is abolished for covered public documents, so use Chile’s official electronic Apostille platform (apostilla.gob.cl, verification at consulta.apostilla.gob.cl/consulta) managed by MINREL and participating public entities; third, foreign university degrees returning to Chile typically undergo revalidación or reconocimiento through Universidad de Chile (revalidaciones.uchile.cl) with general education guidance via MINEDUC (ayudamineduc.cl), and medical graduates seeking to practice in Chile’s public healthcare system must verify WDOMS listing (wdoms.org), complete degree recognition/revalidation, and pass EUNACOM (eunacom.cl). Catalog-verified tuition benchmarks include SWJTU Intermediate Chinese Language at ¥7,000/semester (confirmed), BUPT Computer Science Bachelor at ¥24,600/yr (confirmed), Chongqing University Electrical Engineering Bachelor at ¥25,000/yr (confirmed), Chongqing University Materials Engineering Bachelor at ¥28,000/yr (confirmed), Tsinghua Logistics Engineering Master at ¥30,000/yr (confirmed), NPU Materials Science Master at ¥33,000/yr (confirmed), HIT Civil Engineering Master at ¥34,000/yr (confirmed), Xi’an Jiaotong Electrical Engineering Master at ¥39,000/yr (confirmed), Guangzhou Medical University MBBS at ¥40,000/yr (confirmed), Xiamen International Law Master at ¥45,000/yr (confirmed), and Xiamen Marine Geology PhD at ¥55,000/yr (confirmed).',
  stats: [
    'X1 Required (>180d)',
    'apostilla.gob.cl',
    'U. de Chile / EUNACOM',
    '$0 Portal Fee',
  ],
  statLabels: [
    '30-day visa-free excludes degrees',
    'Electronic · Nov 7, 2023',
    'revalidaciones.uchile.cl',
    'Direct .edu.cn / CSC markup',
  ],
  trackComparisonRows: [
    [
      '1. CSC Type A (Chile Embassy Track)',
      'Chilean Bachelor, Master’s, PhD, and visiting-scholar applicants under bilateral calls',
      'Full tuition + dorm + medical insurance + CSC monthly stipend when awarded (check current call for travel terms)',
      'Monitor cl.china-embassy.gov.cn/esp/ notices, submit on campuschina.org with the cycle Agency Number, and verify CSCA rules on csca.cn',
    ],
    [
      '2. CSC Type B (Direct University Track)',
      'Chilean graduates targeting Materials, Geology, Electrical/Energy, Civil, Logistics, CS, or International Law',
      'Same CSC package when nominated; $0 submission fee on campuschina.org',
      'Verify each host university’s 5-digit Agency Number directly on .edu.cn and apply inside active Type B windows',
    ],
    [
      '3. Self-Funded Materials, Energy, Logistics & CS',
      'Applicants financing English-medium programs across Chengdu, Chongqing, Beijing, Xi’an, Harbin, Xiamen, and Guangzhou',
      'Catalog benchmarks: ¥7,000/semester confirmed (SWJTU Chinese), ¥24,600/yr confirmed (BUPT CS BS), ¥25,000/yr confirmed (CQU EE/Auto BS), ¥28,000/yr confirmed (CQU Materials BS), ¥30,000/yr confirmed (Tsinghua Logistics MS), ¥33,000/yr confirmed (NPU Materials MS), ¥34,000/yr confirmed (HIT Civil MS), ¥39,000/yr confirmed (XJTU EE MS), ¥45,000/yr confirmed (XMU Int’l Law MS), ¥55,000/yr confirmed (XMU Marine Geology PhD)',
      'Issue electronic Hague Apostilles via apostilla.gob.cl (MINREL) and verify online at consulta.apostilla.gob.cl/consulta',
    ],
    [
      '4. Revalidación & EUNACOM Medical Check',
      'Chilean graduates returning to regulated professions or medical practice in Chile',
      'Official Universidad de Chile, MINEDUC, and EUNACOM rules/fees vary—verify directly on revalidaciones.uchile.cl and eunacom.cl',
      'Confirm WDOMS listing (wdoms.org) before MBBS; public-system medical practice requires degree recognition and passing EUNACOM',
    ],
  ],
  visaAndJw202Steps: [
    'Confirm visa category first: China’s unilateral 30-day visa-free policy for Chilean ordinary passport holders (extended through December 31, 2028) covers business, tourism, family/friend visits, exchange visits, and transit ONLY. Formal study, work, and journalism are explicitly excluded—degree programs (>180 days) require an X1 visa (<=180 days requires X2).',
    'Receive your Admission Notice and Form JW201 (CSC scholarship) or JW202 (self-funded) from the Chinese university and verify that your Chilean passport number, full legal name, and date of birth match verbatim.',
    'Complete the online China Online Visa Application (COVA) at consular.mfa.gov.cn/VISA/ and check current appointment and submission rules published on cl.china-embassy.gov.cn/esp/.',
    'Submit your physical passport, printed COVA form, Admission Notice, and JW201/JW202 through the consular channel designated by the Chinese Embassy in Santiago (cl.china-embassy.gov.cn/esp/) for mandatory X1 biometric collection.',
    'For Chilean public documents requested by Chinese universities, obtain an electronic Hague Apostille (in force between China and Chile since November 7, 2023) at apostilla.gob.cl; authenticity can be checked online at consulta.apostilla.gob.cl/consulta—traditional embassy legalization is discontinued.',
    'Within 30 days of arriving in China on an X1 visa, register local accommodation and convert the X1 visa into a Foreigner’s Residence Permit for Study through your university international office and the local Public Security Bureau.',
  ],
  antiScamChecklist: [
    'Reject any broker claiming Chilean ordinary passport holders can enter China visa-free for 30 days to start a university degree—formal study is explicitly excluded, and long-term students require an X1 visa backed by JW201/JW202.',
    'Do NOT pay agents for Chinese Embassy consular legalization in Santiago—since November 7, 2023, Chile and mainland China use single-step Hague Apostilles via apostilla.gob.cl.',
    'Be wary of agencies promising automatic Chilean medical practice after a Chinese MBBS—graduates must verify WDOMS listing (wdoms.org), complete degree recognition/revalidation (revalidaciones.uchile.cl), and pass EUNACOM (eunacom.cl) to practice in the public healthcare system.',
    'Check revalidación/reconocimiento rules at Universidad de Chile (revalidaciones.uchile.cl) and MINEDUC (ayudamineduc.cl) before enrolling in regulated professions—retain apostilled diplomas, transcripts, and course syllabi.',
    'Wire tuition, application fees, and dorm deposits ONLY to the institutional bank account published on the university’s official .edu.cn domain—never to personal accounts or messenger-app recruiters.',
    'Retain exclusive personal ownership of your campuschina.org credentials, COVA login, university .edu.cn portal account, registered email, and original JW201/JW202 forms.',
  ],
  officialSources: [
    ...SHARED_OFFICIAL_SOURCES,
    {
      title: 'Embajada de la República Popular China en la República de Chile',
      publisher: 'Chinese Embassy in Santiago',
      url: 'https://cl.china-embassy.gov.cn/esp/',
    },
    CVASC_SOURCE,
    {
      title: 'Apostilla Chile — Official Electronic Apostille Platform (MINREL)',
      publisher: 'Ministerio de Relaciones Exteriores de Chile',
      url: 'https://www.apostilla.gob.cl/',
    },
    {
      title: 'Apostilla Chile — Online Verification Portal',
      publisher: 'Ministerio de Relaciones Exteriores de Chile',
      url: 'https://consulta.apostilla.gob.cl/consulta',
    },
    {
      title: 'Universidad de Chile — Revalidación y Reconocimiento de Títulos Extranjeros',
      publisher: 'Universidad de Chile',
      url: 'https://revalidaciones.uchile.cl/',
    },
    {
      title: 'Ayuda MINEDUC — Education Information & Secondary/Credential Guidance',
      publisher: 'Ministerio de Educación de Chile',
      url: 'https://www.ayudamineduc.cl/',
    },
    {
      title: 'EUNACOM — Examen Único Nacional de Conocimientos de Medicina',
      publisher: 'ASOFAMECH (Chile)',
      url: 'https://www.eunacom.cl/',
    },
    WDOMS_SOURCE,
    CSCA_SOURCE,
  ],
  faqs: [
    {
      question: 'Can Chilean citizens use China’s 30-day visa-free policy to start a university degree?',
      answer: 'No. China extended its unilateral 30-day visa-free policy for Chilean ordinary passport holders through December 31, 2028, covering business, tourism, family/friend visits, exchange visits, and transit only. Formal study, work, and journalism are explicitly excluded (cl.china-embassy.gov.cn/esp/). Long-term programs (>180 days) require an X1 student visa obtained in advance via COVA and the Chinese Embassy in Santiago.',
    },
    {
      question: 'How are Chilean diplomas and civil documents apostilled for use in China?',
      answer: 'The Hague Apostille Convention took effect between China and Chile on November 7, 2023, so the Chinese Embassy in Santiago no longer performs traditional consular legalization for covered public documents. Obtain an electronic Apostille via Chile’s official portal (apostilla.gob.cl), verifiable online at consulta.apostilla.gob.cl/consulta, and confirm certified-translation requirements with your Chinese university.',
    },
    {
      question: 'How are Chinese university degrees revalidated back in Chile?',
      answer: 'Foreign higher-education titles requiring formal recognition or revalidation in Chile are processed through Universidad de Chile (revalidaciones.uchile.cl), with general education guidance published on Ayuda MINEDUC (ayudamineduc.cl). Keep apostilled Chinese diplomas, official transcripts, and detailed course syllabi to support evaluation.',
    },
    {
      question: 'Can Chinese MBBS graduates practice medicine automatically in Chile?',
      answer: 'No. Foreign-trained physicians must verify their Chinese school in WDOMS (wdoms.org), complete required degree recognition/revalidation, and pass the EUNACOM national medical licensing exam (eunacom.cl) to practice in Chile’s public healthcare system.',
    },
    {
      question: 'Which English-taught Materials, Marine Geology, Electrical, Civil, Logistics, CS, and Law programs have confirmed catalog tuition?',
      answer: 'Catalog-verified benchmarks include SWJTU Intermediate Chinese Language (¥7,000/semester confirmed), BUPT Computer Science Bachelor (¥24,600/yr confirmed), Chongqing University Electrical Engineering Bachelor (¥25,000/yr confirmed), Chongqing University Materials Engineering Bachelor (¥28,000/yr confirmed), Tsinghua Logistics Engineering Master (¥30,000/yr confirmed), NPU Materials Science Master (¥33,000/yr confirmed), HIT Civil Engineering Master (¥34,000/yr confirmed), Xi’an Jiaotong Electrical Engineering Master (¥39,000/yr confirmed), Guangzhou Medical University Clinical Medicine MBBS (¥40,000/yr confirmed), Xiamen International Law Master (¥45,000/yr confirmed), and Xiamen Marine Geology PhD (¥55,000/yr confirmed).',
    },
  ],
  alertTargetLabel: 'Chile 2027 X1 Visa, apostilla.gob.cl, U. de Chile Revalidación, EUNACOM & CSC Updates',
  verifiedPrograms: [
    {
      programSlug: 'southwest-jiaotong-university-chinese-language-intermediate',
      universitySlug: 'southwest-jiaotong-university',
      programName: 'Intermediate Chinese Language Programme',
      universityName: 'Southwest Jiaotong University',
      degreeLevel: 'language',
      teachingLanguage: 'English, Chinese',
      tuitionNote: '¥7,000/semester (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'chongqing-university-materials-engineering-bachelor',
      universitySlug: 'chongqing-university',
      programName: 'Materials Engineering',
      universityName: 'Chongqing University',
      degreeLevel: 'bachelor',
      teachingLanguage: 'English',
      tuitionNote: '¥28,000/academic-year (confirmed in catalog, 2026-2027; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'npu-master-e621aef02494',
      universitySlug: 'northwestern-polytechnical-university',
      programName: 'Materials Science',
      universityName: 'Northwestern Polytechnical University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥33,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
    },
    {
      programSlug: 'xiamen-university-doctorate-english-070704-e74ff989',
      universitySlug: 'xiamen-university',
      programName: 'Marine Geology',
      universityName: 'Xiamen University',
      degreeLevel: 'doctorate',
      teachingLanguage: 'English',
      tuitionNote: '¥55,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'xjtu-electrical-engineering-master-english',
      universitySlug: 'xian-jiaotong-university',
      programName: 'Electrical Engineering',
      universityName: "Xi'an Jiaotong University",
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥39,000/academic-year (confirmed in catalog, 2027; verify current cycle on .edu.cn)',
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
      programSlug: 'tsinghua-university-logistics-engineering-and-management-master',
      universitySlug: 'tsinghua-university',
      programName: 'Logistics Engineering and Management',
      universityName: 'Tsinghua University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥30,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
      programSlug: 'xiamen-university-international-law-master-english',
      universitySlug: 'xiamen-university',
      programName: 'International Law',
      universityName: 'Xiamen University',
      degreeLevel: 'master',
      teachingLanguage: 'English',
      tuitionNote: '¥45,000/academic-year (confirmed in catalog, 2027-2028; verify current cycle on .edu.cn)',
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
  ],
  preferredUniversitySlugs: [
    'chongqing-university',
    'northwestern-polytechnical-university',
    'xiamen-university',
    'xian-jiaotong-university',
    'harbin-institute-of-technology',
    'tsinghua-university',
    'beijing-university-of-posts-and-telecommunications',
    'guangzhou-medical-university',
    'southwest-jiaotong-university',
    'zhejiang-university',
    'shenzhen-university',
  ],
}

export const NORDIC_LATAM_COUNTRY_PROFILES: Record<
  NordicLatamCountrySlug,
  NordicLatamCountryProfile
> = {
  netherlands: NETHERLANDS_PROFILE,
  sweden: SWEDEN_PROFILE,
  argentina: ARGENTINA_PROFILE,
  chile: CHILE_PROFILE,
}

export const NORDIC_LATAM_COUNTRY_TRACKS: readonly NordicLatamCountryProfile[] =
  NORDIC_LATAM_COUNTRY_SLUGS.map((slug) => NORDIC_LATAM_COUNTRY_PROFILES[slug])

export const NORDIC_LATAM_PREFERRED_UNIVERSITIES: Record<
  NordicLatamCountrySlug,
  readonly string[]
> = {
  netherlands: NETHERLANDS_PROFILE.preferredUniversitySlugs,
  sweden: SWEDEN_PROFILE.preferredUniversitySlugs,
  argentina: ARGENTINA_PROFILE.preferredUniversitySlugs,
  chile: CHILE_PROFILE.preferredUniversitySlugs,
}

export function getNordicLatamCountryProfile(
  slug: string,
): NordicLatamCountryProfile | null {
  return (NORDIC_LATAM_COUNTRY_SLUGS as readonly string[]).includes(slug)
    ? NORDIC_LATAM_COUNTRY_PROFILES[slug as NordicLatamCountrySlug]
    : null
}
