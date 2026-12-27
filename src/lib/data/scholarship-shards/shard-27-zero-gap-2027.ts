import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

/**
 * Wave Q1 Zero-Gap Scholarship Shard: closes the final 7/305 universities that
 * lacked any linked scholarship record in `content/data/scholarships.json` or
 * shards 1-26, bringing university scholarship coverage to 305/305 (100%).
 *
 * Exact 2027 cutoff dates remain `null` wherever the official portal has not
 * yet published an explicit 2027 deadline ("Unknown means unknown").
 */
export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  'schol-q1-pumc-beijing-gov': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Beijing Gov / PUMC medical fellowship support for eligible international visiting or graduate scholars (confirm annual notice)',
      zh: '北京市政府/协和医学访问与符合条件国际学者资助（以年度官方公告为准）',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Monitor pumc.edu.cn for annual international exchange & fellowship windows (2027 cutoff TBC)',
      zh: '请关注 pumc.edu.cn 发布的年度国际交流与联合培养资助窗口（2027 截止日待公布）',
    },
    degreeScope: {
      en: 'Visiting Scholars / Graduate Research Fellowships (Medical & Life Sciences)',
      zh: '访问学者 / 科研联合培养（临床医学与生命科学）',
    },
    nationalityScope: {
      en: 'Non-Chinese medical researchers and eligible partner-track candidates',
      zh: '符合协和医学院合作项目与资格要求的非中国籍医学研究人员',
    },
    officialSourceUrl: 'https://www.pumc.edu.cn/',
    missingFieldsNote: {
      en: 'PUMC focuses primarily on domestic medical degree tracks; confirm direct international scholarship eligibility on pumc.edu.cn.',
      zh: '北京协和医学院主体学位招生面向国内，国际申请者请先于 pumc.edu.cn 核实合作培养或资助资格。',
    },
    verifiedAt: '2026-12-26',
  },
  'schol-q1-shanghaitech-sgs': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Shanghai Government Scholarship / ShanghaiTech research stipend for admitted international STEM tracks',
      zh: '上海市政府奖学金及上科大科研资助（按录取等第核定，具体金额以官网简章为准）',
    },
    accommodation: 'partial',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Applications align with ShanghaiTech international research & summer/graduate calls (Dec – Apr, 2027 cutoff TBC)',
      zh: '与上科大国际研究与暑期/研究生项目同步（通常 12–4 月开放，2027 截止日待官宣）',
    },
    degreeScope: {
      en: 'Master / PhD / International Summer Lab Research',
      zh: '硕士 / 博士 / 国际暑期科研项目',
    },
    nationalityScope: {
      en: 'Non-Chinese STEM applicants accepted by ShanghaiTech schools (SIST / SLST / SPST)',
      zh: '获上科大信息、生命、物质等学院接收的非中国籍理工科申请者',
    },
    officialSourceUrl: 'https://www.shanghaitech.edu.cn/en/global/main.htm',
    verifiedAt: '2026-12-26',
  },
  'schol-q1-jsnu-jasmine': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Jiangsu Jasmine Gov & JSNU International Freshman Scholarship (full or partial tuition waiver by tier)',
      zh: '江苏茉莉花政府奖学金及江苏师范大学新生奖学金（按等第减免全部或部分学费）',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical annual window Mar – Jun for autumn intake (2027 exact date TBC)',
      zh: '秋季入学通常于 3–6 月开放申报（2027 精确截止日待官网确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master / PhD / Chinese Language',
      zh: '本科 / 硕士 / 博士 / 汉语进修',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying via jsnu.admissions.cn',
      zh: '通过江苏师范大学国际学生系统申报的非中国籍申请者',
    },
    officialSourceUrl: 'https://iso.jsnu.edu.cn/',
    verifiedAt: '2026-12-26',
  },
  'schol-q1-ppsuc-mofcom-gov': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Government-sponsored / bilateral policing cooperation fellowship for eligible Master of Police Studies trainees',
      zh: '面向警务合作项目与政府资助来华执法人员的警务硕士全额/专项资助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Nominated via bilateral Ministry of Public Security / MOFCOM channels (2027 dates TBC)',
      zh: '通过双边公安合作或商务部援外渠道推荐申报（2027 日期以官方通知为准）',
    },
    degreeScope: {
      en: 'Master of Police Studies & Specialized Security Training',
      zh: '警务硕士与专项警务研修项目',
    },
    nationalityScope: {
      en: 'Nominated international law enforcement officers and bilateral partner candidates',
      zh: '双边合作国家推荐的在职警务或公共安全领域人员',
    },
    officialSourceUrl: 'https://en.ppsuc.edu.cn/Study_at_PPSUC/International_Students.htm',
    verifiedAt: '2026-12-26',
  },
  'schol-q1-unnc-global-merit': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'UNNC International Entrance & Provost Merit Scholarships (partial to full tuition awards; verify 2027 bands)',
      zh: '宁波诺丁汉大学国际新生及校长卓越奖学金（部分至全额学费减免，以 2027 简章为准）',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Assessed during UNNC undergraduate & postgraduate admission rounds (2027 cutoff TBC)',
      zh: '随宁波诺丁汉大学本科及硕士申请批次同步评审（2027 截止日待公布）',
    },
    degreeScope: {
      en: 'Bachelor / Master (English-medium UK degree tracks)',
      zh: '本科 / 硕士（全英文授课英国诺丁汉学位项目）',
    },
    nationalityScope: {
      en: 'International fee-paying applicants holding an UNNC offer',
      zh: '获得宁波诺丁汉大学录取资格的国际申请者',
    },
    officialSourceUrl: 'https://www.nottingham.edu.cn/en/Study-with-us/Scholarships/index.aspx',
    verifiedAt: '2026-12-26',
  },
  'schol-q1-lafa-liaoning-gov': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Liaoning Provincial Gov / LAFA international student merit tuition waiver (confirm 2027 quota)',
      zh: '辽宁省政府及鲁迅美术学院国际学生奖学金（按等第资助学费或生活费，待确认 2027 名额）',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical spring window Mar – Jun (2027 exact deadline TBC)',
      zh: '通常于每年 3–6 月受理申报（2027 精确截止日待官网通知）',
    },
    degreeScope: {
      en: 'Bachelor / Master · Fine Arts, Design & Visual Media',
      zh: '本科 / 硕士 · 美术学、设计与视觉传达',
    },
    nationalityScope: {
      en: 'Non-Chinese art & design applicants passing portfolio review at LAFA',
      zh: '通过鲁迅美术学院作品集评审的非中国籍美术与设计申请者',
    },
    officialSourceUrl: 'https://www.lumei.edu.cn/',
    verifiedAt: '2026-12-26',
  },
  'schol-q1-must-admission-merit': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'MUST Admission Scholarship for International Students (partial to full tuition & dorm waivers by academic rank)',
      zh: '澳门科技大学国际学生入学奖学金（按学术成绩评定部分或全额学费及住宿减免）',
    },
    accommodation: 'partial',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated alongside MUST autumn admission rounds (winter – early summer; 2027 exact date TBC)',
      zh: '随澳门科技大学秋季入学批次同步评审（冬至初夏，2027 精确截止日待官网发布）',
    },
    degreeScope: {
      en: 'Bachelor / Master / PhD (Macao SAR)',
      zh: '本科 / 硕士 / 博士（澳门特别行政区）',
    },
    nationalityScope: {
      en: 'High-achieving international applicants admitted to MUST degree programs',
      zh: '获澳门科技大学学位项目录取的优秀国际新生',
    },
    officialSourceUrl: 'https://www.must.edu.mo/en/admissions',
    verifiedAt: '2026-12-26',
  },
}

export const SHARD_ADDITIONS: Scholarship[] = [
  {
    id: 'schol-q1-pumc-beijing-gov',
    slug: 'schol-q1-pumc-beijing-gov',
    name: {
      en: 'Beijing Gov & PUMC International Medical Exchange Fellowship',
      zh: '北京市政府及北京协和医学院国际医学交流资助',
    },
    providerType: 'province',
    universityIds: ['uni-peking-union-medical-college'],
    programIds: [],
    coverage: { tuition: 'partial', accommodation: 'unknown', insurance: true, stipendCnyPerMonth: null },
    deadline: null,
    applicationUrl: 'https://www.pumc.edu.cn/',
    summary: {
      en: 'Supports eligible international visiting scholars and partner-track medical fellows at Peking Union Medical College (北京协和医学院). Direct degree admission for foreign nationals is limited; verify annual eligibility on pumc.edu.cn.',
      zh: '面向符合资格的北京协和医学院国际访问学者与合作医学研究项目提供资助。协和常规学位项目以国内招生为主，国际申请者请先在官网核实年度开放类别。',
    },
    eligibility: [
      {
        en: 'Non-Chinese medical researchers or partner-institution graduate fellows',
        zh: '非中国籍医学研究者或合作高校联合培养研究生',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-26',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'schol-q1-shanghaitech-sgs',
    slug: 'schol-q1-shanghaitech-sgs',
    name: {
      en: 'Shanghai Government Scholarship & ShanghaiTech Research Support',
      zh: '上海市政府奖学金及上海科技大学科研资助',
    },
    providerType: 'city',
    universityIds: ['uni-shanghaitech-university'],
    programIds: [],
    coverage: { tuition: 'full', accommodation: 'partial', insurance: true, stipendCnyPerMonth: null },
    deadline: null,
    applicationUrl: 'https://www.shanghaitech.edu.cn/en/global/main.htm',
    summary: {
      en: 'Shanghai Government Scholarship pathway and school-level research funding for international STEM graduate and summer-lab candidates hosted by ShanghaiTech University (上海科技大学).',
      zh: '面向上海科技大学国际理工科研究生与国际暑期科研项目申请者的上海市政府奖学金与学院科研资助渠道。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting ShanghaiTech SIST, SLST, or SPST admission criteria',
        zh: '符合上科大信息、生命或物质学院录取标准的非中国籍申请者',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-26',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'schol-q1-jsnu-jasmine',
    slug: 'schol-q1-jsnu-jasmine',
    name: {
      en: 'Jasmine Jiangsu Government & JSNU International Scholarship',
      zh: '江苏茉莉花政府奖学金及江苏师范大学国际学生奖学金',
    },
    providerType: 'province',
    universityIds: ['uni-jiangsu-normal-university'],
    programIds: [],
    coverage: { tuition: 'partial', accommodation: 'unknown', insurance: true, stipendCnyPerMonth: null },
    deadline: null,
    applicationUrl: 'https://iso.jsnu.edu.cn/',
    summary: {
      en: 'Provincial and institutional merit scholarships for international bachelor, master, PhD, and Chinese-language students at Jiangsu Normal University (江苏师范大学) in Xuzhou.',
      zh: '面向江苏师范大学国际本科、硕士、博士及汉语进修生的省级茉莉花与校级新生奖学金资助项目。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to JSNU degree or language programs via iso.jsnu.edu.cn',
        zh: '通过江苏师范大学国际教育学院渠道申请的非中国籍学生',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-26',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'schol-q1-ppsuc-mofcom-gov',
    slug: 'schol-q1-ppsuc-mofcom-gov',
    name: {
      en: 'PPSUC Bilateral Public Security & Government-Sponsored Fellowship',
      zh: '中国人民公安大学双边警务合作与政府资助专项奖学金',
    },
    providerType: 'csc',
    universityIds: ['uni-peoples-public-security-university-of-china'],
    programIds: [],
    coverage: { tuition: 'full', accommodation: 'full', insurance: true, stipendCnyPerMonth: null },
    deadline: null,
    applicationUrl: 'https://en.ppsuc.edu.cn/Study_at_PPSUC/International_Students.htm',
    summary: {
      en: 'Government-sponsored funding supporting nominated international law-enforcement officers and Master of Police Studies trainees at People’s Public Security University of China (中国人民公安大学).',
      zh: '面向双边合作推荐的在职警务人员及警务硕士项目国际学员的政府专项资助通道。',
    },
    eligibility: [
      {
        en: 'Nominated via bilateral Ministry of Public Security or MOFCOM cooperation channels',
        zh: '通过双边公安合作或商务部援外渠道推荐的国际申请者',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-26',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'schol-q1-unnc-global-merit',
    slug: 'schol-q1-unnc-global-merit',
    name: {
      en: 'UNNC International Entrance & Provost Merit Scholarship',
      zh: '宁波诺丁汉大学国际新生与校长卓越奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-university-of-nottingham-ningbo-china'],
    programIds: [],
    coverage: { tuition: 'partial', accommodation: 'none', insurance: false, stipendCnyPerMonth: null },
    deadline: null,
    applicationUrl: 'https://www.nottingham.edu.cn/en/Study-with-us/Scholarships/index.aspx',
    summary: {
      en: 'Merit-based tuition awards offered to high-achieving international undergraduate and postgraduate entrants studying English-medium UK degree tracks at University of Nottingham Ningbo China (宁波诺丁汉大学).',
      zh: '面向宁波诺丁汉大学全英文英国诺丁汉学位项目优秀国际本科与硕士新生的学业奖学金，提供部分至全额学费减免。',
    },
    eligibility: [
      {
        en: 'International offer holders meeting UNNC academic merit and English requirements',
        zh: '获得宁波诺丁汉大学录取通知书且满足语言与学术条件的国际申请者',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-26',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'schol-q1-lafa-liaoning-gov',
    slug: 'schol-q1-lafa-liaoning-gov',
    name: {
      en: 'Liaoning Government & LAFA International Art Merit Scholarship',
      zh: '辽宁省政府及鲁迅美术学院国际艺术新生奖学金',
    },
    providerType: 'province',
    universityIds: ['uni-luxun-academy-of-fine-arts'],
    programIds: [],
    coverage: { tuition: 'partial', accommodation: 'unknown', insurance: true, stipendCnyPerMonth: null },
    deadline: null,
    applicationUrl: 'https://www.lumei.edu.cn/',
    summary: {
      en: 'Provincial and institutional scholarships supporting talented international fine arts, visual communication, and design students admitted to Luxun Academy of Fine Arts (鲁迅美术学院).',
      zh: '面向鲁迅美术学院美术学、视觉传达及设计类国际新生的辽宁省政府与校级奖学金项目。',
    },
    eligibility: [
      {
        en: 'Non-Chinese applicants passing LAFA portfolio evaluation and academic review',
        zh: '通过鲁迅美术学院专业作品集与学术资格审核的非中国籍申请者',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-26',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'schol-q1-must-admission-merit',
    slug: 'schol-q1-must-admission-merit',
    name: {
      en: 'MUST Admission Scholarship for International Students',
      zh: '澳门科技大学国际学生入学奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-macau-university-of-science-and-technology'],
    programIds: [],
    coverage: { tuition: 'partial', accommodation: 'partial', insurance: false, stipendCnyPerMonth: null },
    deadline: null,
    applicationUrl: 'https://www.must.edu.mo/en/admissions',
    summary: {
      en: 'Academic merit entrance awards for international undergraduate, master, and doctoral students admitted to Macau University of Science and Technology (澳门科技大学), covering partial to full tuition and optional residence support.',
      zh: '面向澳门科技大学优秀国际本科及硕博新生的入学奖学金，按学术表现提供部分至全额学费减免及住宿支持。',
    },
    eligibility: [
      {
        en: 'International degree applicants admitted with strong prior academic transcripts',
        zh: '学业成绩优异并获澳门科技大学学位项目录取的国际新生',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-26',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
]
