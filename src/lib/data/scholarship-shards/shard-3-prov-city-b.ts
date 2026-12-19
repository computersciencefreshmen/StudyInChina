import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

/**
 * Slice 3: Provincial & Municipal scholarships (sorted alphabetically, indices 50..98 of 99)
 * plus 18 Central/South/Southwest/Northwest provincial & municipal scholarship additions (`exp-prov-sw-*`).
 *
 * Honesty note: Exact 2027 ISO cutoffs are set only when explicitly confirmed on
 * official `.edu.cn` / `.gov.cn` pages; otherwise `deadline2027` / `deadline`
 * remain `null` with honest `cycleWindowHint` guidance.
 */
export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  // 50
  'gap-sch-ynnu-overseas-chinese-grant-2026': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tier 1: Full registration & tuition waiver · Tier 2: 50% tuition + dorm',
      zh: '一档免注册费与全额学费 · 二档减免 50% 学费并提供校内住宿',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring cycle; verify 2027 dates on lx.ynnu.edu.cn',
      zh: '年度春季申报周期；2027 届日期请以云南师大官网 lx.ynnu.edu.cn 为准',
    },
    degreeScope: {
      en: 'Bachelor / Master / Chinese Language (Overseas Chinese)',
      zh: '本科 / 硕士 / 汉语言进修（云南省华裔奖助金）',
    },
    nationalityScope: {
      en: 'Overseas Chinese / Chinese-heritage foreign citizens at YNNU',
      zh: '符合云南师范大学华裔资助条件的非中国籍学生',
    },
    officialSourceUrl: 'https://lx.ynnu.edu.cn/info/1266/1006.htm',
    missingFieldsNote: {
      en: '2027 intake cutoff and seat quota pending YNNU 2027 notice',
      zh: '2027 届具体截止日与名额待云南师范大学新简章公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 51
  'gap-sch-ynnu-yunnan-government-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full Yunnan Gov award: Tuition + Dorm + Insurance + Living allowance',
      zh: '云南省政府全额奖学金：免学费 + 校内住宿 + 保险 + 生活补助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical provincial window: Jan – Apr; confirm 2027 cutoff at YNNU',
      zh: '省级常规窗口：1 月 – 4 月；2027 截止日待云南师大通知确认',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting Yunnan Provincial Gov criteria',
      zh: '符合云南省政府奖学金申请条件的非中国籍公民',
    },
    officialSourceUrl: 'https://lx.ynnu.edu.cn/info/1266/1006.htm',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and per-degree monthly stipend to confirm on lx.ynnu.edu.cn',
      zh: '2027 届精确截止日期与分学历月补助标准待校方官网确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 52
  'gap-sparse-depth-0808-gzhmu-guangdong-government-freshmen': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'One-time post-registration grant: ¥20,000 (MA) / ¥30,000 (PhD)',
      zh: '新生注册后一次性发放：硕士 ¥20,000 / 博士 ¥30,000',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Applied after admission & registration at Guangzhou Medical Univ.',
      zh: '录取并在广州医科大学报到注册后统一组织申报',
    },
    degreeScope: {
      en: 'Master / Doctorate (Incoming self-funded freshmen)',
      zh: '硕士 / 博士（自费国际新生）',
    },
    nationalityScope: {
      en: 'Self-funded non-Chinese graduate freshmen at GZHMU',
      zh: '报考广州医科大学的自费非中国籍硕博新生',
    },
    officialSourceUrl: 'https://fao.gzhmu.edu.cn/lxgy/zsjz.htm',
    missingFieldsNote: {
      en: 'No independent pre-admission deadline; evaluated post-enrollment',
      zh: '无独立前置截止日，录取注册后由学校按省厅要求评审',
    },
    verifiedAt: '2026-12-19',
  },
  // 53
  'gap-wave3-fjmu-fujian-government-scholarship-graduate': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'FJMU provincial co-funding standard: ¥45,000/yr for eligible postgrads',
      zh: '福建医大省政府联合资助标准：符合条件研究生每学年 ¥45,000',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring graduate review; verify 2027 dates on oec.fjmu.edu.cn',
      zh: '年度春季研究生评审周期；2027 日期请核对福建医大海外教育学院官网',
    },
    degreeScope: {
      en: 'Master / Doctorate (Graduate)',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting FJMU & Fujian Gov rules',
      zh: '符合福建医科大学及福建省政府奖学金条件的外籍研究生',
    },
    officialSourceUrl: 'https://oec.fjmu.edu.cn/_upload/article/files/9e/1c/84672d884f0694be1c23d42133c1/aac86c15-4bf3-4752-8b5a-4bdd8173c4c7.pdf',
    missingFieldsNote: {
      en: '2027 application window and component breakdown pending annual FJMU PDF update',
      zh: '2027 年度申请窗口与分项资助明细待校方更新简章确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 54
  'gap-wave3-sch-ctbu-moe-chongqing-joint': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'MoE–Chongqing Joint: Full tuition + Dorm + Insurance + Living support',
      zh: '教育部—重庆市联合奖学金：免学费 + 宿舍 + 综合医保 + 生活费补助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle closed Mar 1, 2026; verify 2027 spring window at CTBU',
      zh: '上届于 2026 年 3 月 1 日截止；2027 届日期请核对重庆工商大学官网',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to CTBU degree tracks',
      zh: '申请重庆工商大学学历项目的非中国籍公民',
    },
    officialSourceUrl: 'https://interoffice2014.ctbu.edu.cn/info/1031/4841.htm',
    missingFieldsNote: {
      en: '2027 exact deadline and degree-tier monthly CNY amounts pending 2027 guide',
      zh: '2027 精确截止日与分学历月生活费标准待 2027 简章公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 55
  'gap-wave3-sch-cust-jilin-provincial': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Jilin Provincial Gov Master’s route (funding table in official PDF)',
      zh: '吉林省政府硕士奖学金项目（具体金额见校方官方 PDF 简章）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle: May 29 – Jun 20; check 2027 Jilin Provincial notice',
      zh: '上届申报期：5 月 29 日 – 6 月 20 日；2027 届请查长春理工官网',
    },
    degreeScope: {
      en: 'Master’s (CUST)',
      zh: '硕士研究生（长春理工大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese master’s applicants meeting Jilin Provincial criteria',
      zh: '符合吉林省政府奖学金条件的非中国籍硕士申请人',
    },
    officialSourceUrl: 'https://sie.cust.edu.cn/docs/2026-06/043592cdd3424231b7c80f8e5179d59a.pdf',
    missingFieldsNote: {
      en: 'Exact 2027 dates and itemized RMB funding table pending 2027 CUST notice',
      zh: '2027 年开放日及完整资助金额表待长春理工大学新通知发布',
    },
    verifiedAt: '2026-12-19',
  },
  // 56
  'gap-wave3-sch-sau-liaoning-government': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'Full tuition + Free dorm + ¥3,500/mo doctoral living stipend',
      zh: '免全额学费 + 免费校内住宿 + 博士生活费 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Recurring annual window: Jan – mid-Apr (2026 cycle closed)',
      zh: '常规年度申请期：1 月至 4 月中旬（2026 周期已关闭）',
    },
    degreeScope: {
      en: 'Doctorate (Master’s degree holders)',
      zh: '博士研究生（须具硕士学位）',
    },
    nationalityScope: {
      en: 'Non-Chinese doctoral applicants under age 40 at SAU',
      zh: '40 周岁以下报考沈阳航空航天大学博士的非中国籍申请人',
    },
    officialSourceUrl: 'https://en.sau.edu.cn/Admission/Scholarship/Liaoning_Provincial_Government_Scholarship.htm',
    missingFieldsNote: {
      en: 'Exact 2027 closing day and insurance inclusion pending 2027 SAU update',
      zh: '2027 年精确关网日及医保是否含内待沈阳航大官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  // 57
  'gap-wave3-sch-xaut-central-asian-countries': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + Insurance + Living allowance & intl. airfare',
      zh: '免学费 + 校内宿舍 + 综合医保 + 生活费及国际旅费资助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring nomination cycle; check oice.xaut.edu.cn for 2027',
      zh: '年度春季评审窗口；2027 届日期请核对西安理工大学国际处官网',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Citizens of Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan, Uzbekistan',
      zh: '哈萨克斯坦、吉尔吉斯斯坦、塔吉克斯坦、土库曼斯坦、乌兹别克斯坦籍学生',
    },
    officialSourceUrl: 'https://oice.xaut.edu.cn/lhlxs/jxjScholarship.htm',
    missingFieldsNote: {
      en: 'Monthly stipend breakdown by degree and 2027 cutoff pending XAUT update',
      zh: '分学历月生活费数额与 2027 截止日待西理工官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  // 58
  'gap-wave3-sch-xaut-xian-belt-and-road': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'First-year Xi’an Municipal Belt & Road grant (standard: ¥15k–¥25k/yr)',
      zh: '西安市“一带一路”首年资助（市级参考标准：本 ¥1.5万 / 硕 ¥2万 / 博 ¥2.5万/年）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/early-summer municipal cycle at XAUT',
      zh: '西安理工大学年度春季/初夏市级奖学金受理周期',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Citizens of Belt & Road partner countries applying to XAUT',
      zh: '报考西安理工大学的“一带一路”共建国家外籍学生',
    },
    officialSourceUrl: 'https://oice.xaut.edu.cn/lhlxs/jxjScholarship.htm',
    missingFieldsNote: {
      en: 'Exact 2027 XAUT cutoff and tuition/dorm offset rules pending 2027 notice',
      zh: '2027 具体截止日及学费住宿抵扣规则待西理工年度通知确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 59
  'gap-wave3-sdufe-shandong-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full Shandong Gov track (Tuition+Dorm+Stipend+Ins) & Partial route',
      zh: '分山东省政府全额（免学费住宿+生活费+医保）与部分资助两类',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring Shandong Provincial cycle (typically Mar – May)',
      zh: '山东省政府奖学金年度春季周期（通常 3 月 – 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Non-degree',
      zh: '本科 / 硕士 / 博士 / 非学历进修生',
    },
    nationalityScope: {
      en: 'Non-Chinese degree and non-degree applicants at SDUFE',
      zh: '报考山东财经大学的非中国籍学历生及进修生',
    },
    officialSourceUrl: 'https://sie.sdufe.edu.cn/info/1209/79461.htm',
    missingFieldsNote: {
      en: '2027 SDUFE allocation, exact stipend, and closing date pending 2027 notice',
      zh: '2027 年山财大名额分配、生活费标准与截止日待新通知确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 60
  'gap-wave3-sztu-guangdong-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Guangdong Gov Outstanding Award (provincial ref: ¥10k BA / ¥20k MA / ¥30k PhD)',
      zh: '广东省政府来粤奖学金（省级常规标准：本 ¥1万 / 硕 ¥2万 / 博 ¥3万/年）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/summer evaluation per SZTU & Guangdong policy',
      zh: '随深圳技术大学与广东省教育厅年度政策评审',
    },
    degreeScope: {
      en: 'Bachelor / Master (Degree tracks at SZTU)',
      zh: '本科 / 硕士（深圳技术大学学历项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree students admitted to SZTU',
      zh: '被深圳技术大学录取的非中国籍学历国际学生',
    },
    officialSourceUrl: 'https://english.sztu.edu.cn/INTERNATIONAL_STUDENTS/Degree_Program1/Admission.htm',
    missingFieldsNote: {
      en: 'Annual provincial quota and exact 2027 closing date determined by Guangdong policy',
      zh: '年度名额与 2027 精确截止日以当年广东省政策及深技大通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 61
  'gap-wave4-depth-bjfu-beijing-government-scholarship-2026': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition waiver for BFU undergraduate applicants',
      zh: '面向北京林业大学本科申请人的全额或部分学费减免',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Jun 8, 2026; check 2027 BFU prospectus',
      zh: '2026 周期已于 2026 年 6 月 8 日截止；2027 届请查北林新简章',
    },
    degreeScope: {
      en: 'Bachelor’s (BFU)',
      zh: '本科学历生（北京林业大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate candidates applying to BFU',
      zh: '报考北京林业大学本科的非中国籍申请人',
    },
    officialSourceUrl: 'https://english.bjfu.edu.cn/docs/2025-11/4092e0495fdc4546ab0774035f5ab258.pdf',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff and waiver tier percentage pending 2027 BFU brochure',
      zh: '2027 年度截止日与减免档位比例待北林 2027 简章发布',
    },
    verifiedAt: '2026-12-19',
  },
  // 62
  'gap-wave4-sch-cdut-chengdu-government': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'In-study merit grant for enrolled CDUT intl. undergraduates',
      zh: '面向成都理工大学在读国际本科生的校内学业表现奖学金（非新生奖）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated annually during enrolled study based on GPA & conduct',
      zh: '在校就读期间按学年成绩与综合表现组织评选',
    },
    degreeScope: {
      en: 'Bachelor’s (Enrolled CDUT students only)',
      zh: '在读国际本科生（仅限已注册在校生）',
    },
    nationalityScope: {
      en: 'Currently enrolled non-Chinese undergraduates at CDUT',
      zh: '成都理工大学在读非中国籍本科生',
    },
    officialSourceUrl: 'https://cie.cdut.edu.cn/info/1048/1697.htm',
    missingFieldsNote: {
      en: 'Not an incoming admission award; annual review dates set internally at CDUT',
      zh: '非新生入学奖学金；校内年度评审时间由成都理工另行通知',
    },
    verifiedAt: '2026-12-19',
  },
  // 63
  'gap-wave4-sch-cdut-sichuan-government': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'In-study Sichuan Gov award for enrolled CDUT undergraduates (ref: ¥20k/yr BA)',
      zh: '面向成都理工在读本科生的四川省政府奖学金（省级本科参考 ¥20,000/年）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated during study based on academic results at CDUT',
      zh: '在读期间根据学业成绩与综合表现按学年评选',
    },
    degreeScope: {
      en: 'Bachelor’s (Enrolled CDUT students)',
      zh: '在读国际本科生（成都理工大学）',
    },
    nationalityScope: {
      en: 'Currently enrolled non-Chinese undergraduates at CDUT',
      zh: '成都理工大学在读非中国籍本科生',
    },
    officialSourceUrl: 'https://cie.cdut.edu.cn/info/1048/1697.htm',
    missingFieldsNote: {
      en: 'Not a new-student admission grant; exact 2027 internal dates unannounced',
      zh: '非新生入学奖学金；2027 校内评审日程尚未公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 64
  'gap-wave4-sch-swpu-chengdu-belt-and-road': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Chengdu Belt & Road Gov award listed at SWPU (city ref: ¥20k–¥30k/yr)',
      zh: '西南石油大学列明成都市“一带一路”政府奖学金（市级参考：本 ¥2万/硕 ¥2.5万/博 ¥3万）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Municipal annual cycle; verify 2027 eligibility & cutoff on swpu.edu.cn',
      zh: '市级年度奖学金；2027 适用层次与截止日请核对西南石大官网',
    },
    degreeScope: {
      en: 'Degree programs (exact SWPU levels unannounced)',
      zh: '学历项目（SWPU 具体适用层次待当年通知明确）',
    },
    nationalityScope: {
      en: 'Belt & Road partner-country citizens applying to SWPU',
      zh: '报考西南石油大学的“一带一路”共建国家外籍学生',
    },
    officialSourceUrl: 'https://www.swpu.edu.cn/oice/info/1214/4095.htm',
    missingFieldsNote: {
      en: 'SWPU guide names the award without publishing degree tiers or 2027 cutoff',
      zh: '校方简章暂未公开具体资助档位与 2027 申请截止日',
    },
    verifiedAt: '2026-12-19',
  },
  // 65
  'gap-wave4-sch-swpu-sichuan-government': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Sichuan Gov award at SWPU (provincial ref: ¥20k BA / ¥25k MA / ¥30k PhD/yr)',
      zh: '西南石油大学四川省政府奖学金（省级参考：本 ¥2万/硕 ¥2.5万/博 ¥3万/年）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual provincial cycle; verify 2027 SWPU notice on oice.swpu.edu.cn',
      zh: '省级年度周期；2027 具体开放时间以西南石油大学国际处通知为准',
    },
    degreeScope: {
      en: 'Degree programs (exact SWPU levels unannounced)',
      zh: '学历项目（SWPU 具体层次范围待当年简章公布）',
    },
    nationalityScope: {
      en: 'Non-Chinese international students at SWPU',
      zh: '符合条件的西南石油大学非中国籍国际学生',
    },
    officialSourceUrl: 'https://www.swpu.edu.cn/oice/info/1214/4095.htm',
    missingFieldsNote: {
      en: 'Exact 2027 SWPU degree scope, quota, and closing date unannounced',
      zh: '2027 年度在西南石大的适用层次、名额与截止日尚未公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 66
  'gap-wave7-bipt-beijing-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Classes A, B, and C tuition/dorm/insurance package (annual renewal)',
      zh: '分 A、B、C 三档资助（含学费/住宿/保险组合，须逐年申请复评）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual application required; check bipt.edu.cn for 2027 window',
      zh: '须逐年申报；2027 窗口请核对北京石油化工学院官网公告',
    },
    degreeScope: {
      en: 'Bachelor / Master / Language (BIPT)',
      zh: '本科 / 硕士 / 进修生（北京石油化工学院）',
    },
    nationalityScope: {
      en: 'Non-Chinese students admitted to or enrolled at BIPT',
      zh: '被北京石油化工学院录取或在读的非中国籍学生',
    },
    officialSourceUrl: 'https://www.bipt.edu.cn/pub/gjjl/gg/6ae59c2994f14fec8828e3cc0ae496c4.htm',
    missingFieldsNote: {
      en: 'Exact cash component per tier and 2027 closing date not yet published',
      zh: '各等次具体现金额度与 2027 专项截止日尚未公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 67
  'gap-wave8-2-cuit-sichuan-government-language-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '¥10,000/yr Sichuan Provincial grant for CUIT language students',
      zh: '成都信息工程大学语言生四川省政府奖学金标准：¥10,000/学年',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated alongside CUIT language admission; no separate cutoff announced',
      zh: '随成都信工大语言生招生统筹评审，未单设奖学金截止日',
    },
    degreeScope: {
      en: 'Chinese Language (Non-degree at CUIT)',
      zh: '汉语言进修生（成都信息工程大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese Chinese-language applicants at CUIT',
      zh: '报考成都信息工程大学汉语言项目的非中国籍学生',
    },
    officialSourceUrl: 'https://english.cuit.edu.cn/info/1062/1743.htm',
    missingFieldsNote: {
      en: '2027 separate scholarship cutoff date not published by CUIT',
      zh: '2027 年度奖学金专项截止日期尚未单独公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 68
  'gap-wave8-2-hutb-belt-road-language-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '1-academic-year Hunan Belt & Road language grant (provincial ref: ¥15k/yr)',
      zh: '湖南省“一带一路”沿线国家语言生奖学金（一学年，省级参考 ¥15,000/年）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual provincial language-student cycle; check iec.hutb.edu.cn',
      zh: '年度省级语言生资助窗口；请留意湖南工商大学国际教育学院通知',
    },
    degreeScope: {
      en: 'Chinese Language (1 academic year)',
      zh: '汉语言进修生（一学年）',
    },
    nationalityScope: {
      en: 'Citizens of Belt & Road partner countries studying Chinese at HUTB',
      zh: '在湖南工商大学学习汉语的“一带一路”沿线国家外籍学生',
    },
    officialSourceUrl: 'https://iec.hutb.edu.cn/xwzx/tzgg/content_90133',
    missingFieldsNote: {
      en: 'HUTB guide omits itemized tuition/dorm split and 2027 cutoff date',
      zh: '校方简章未列明学费/住宿分项明细及 2027 截止日',
    },
    verifiedAt: '2026-12-19',
  },
  // 69
  'gap-wave8-bisu-beijing-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Typically covers one-semester tuition waiver at BISU',
      zh: '通常减免一学期学费（北二外北京市外国留学生奖学金）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Beijing municipal cycle; verify 2027 window on admission.bisu.edu.cn',
      zh: '北京市政府奖学金年度周期；2027 日期请查北二外招生网',
    },
    degreeScope: {
      en: 'Bachelor / Master / Advanced Scholar / Long-term Chinese',
      zh: '本科 / 硕士 / 高级进修生 / 长期汉语生',
    },
    nationalityScope: {
      en: 'Incoming non-Chinese students at BISU',
      zh: '报考北京第二外国语学院的非中国籍新生',
    },
    officialSourceUrl: 'https://admission.bisu.edu.cn/module/download/downfile.jsp?classid=0&filename=2311091107332343603.pdf',
    missingFieldsNote: {
      en: 'Exact 2027 application dates and partial/full renewal rule pending BISU update',
      zh: '2027 具体申报日期及续评减免细则待北二外官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  // 70
  'gap-wave8-bit-beijing-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'BIT Beijing Gov Classes A, B, C (up to full tuition + dorm + insurance)',
      zh: '北理工北京市政府奖学金 A/B/C 三档（最高全免学费 + 宿舍 + 医保）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed; check isc.bit.edu.cn for 2027 Beijing Gov opening',
      zh: '2026 周期已关闭；2027 开放窗口请关注北理工留学生中心 isc.bit.edu.cn',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Beijing campus)',
      zh: '本科 / 硕士 / 博士（北京理工大学北京校区）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants to BIT Beijing campus',
      zh: '报考北京理工大学北京校区的非中国籍申请人',
    },
    officialSourceUrl: 'https://isc.bit.edu.cn/aboutbit/faq/3714638c555d436b815ec089176975e4.htm',
    missingFieldsNote: {
      en: '2027 BIT municipal scholarship opening/closing dates not yet announced',
      zh: '2027 年度北理工北京市政府奖学金起止日期尚未公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 71
  'gap-wave8-ecupl-shanghai-government-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SGS Class A (Full tuition+dorm+stipend+ins) · Class B (Tuition+ins)',
      zh: '上海市政府奖学金 A 类（学费+住宿+生活费+医保）· B 类（学费+医保）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle: Nov 1 – Apr 30; verify 2027 window on study.ecupl.edu.cn',
      zh: '上届受理期：11 月 1 日 – 4 月 30 日；2027 届请核对华政留学网',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to ECUPL',
      zh: '报考华东政法大学的非中国籍学历申请人',
    },
    officialSourceUrl: 'https://study.ecupl.edu.cn/2025/1225/c10482a223929/page.htm',
    missingFieldsNote: {
      en: 'Exact 2027 monthly stipend figure and closing date pending 2027 ECUPL notice',
      zh: '2027 年度具体月生活费标准及关网日期待华政新通知发布',
    },
    verifiedAt: '2026-12-19',
  },
  // 72
  'gap-wave8-final-nau-nanjing-municipal-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Nanjing Gov grant at NAU: ¥10,000/yr (BA) · ¥20,000/yr (MA)',
      zh: '南京审计大学南京市政府奖学金：本科 ¥10,000/学年 · 硕士 ¥20,000/学年',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Recurring annual rule: Mar 1 – Jul 15 (verify 2027 cycle on lxsy.nau.edu.cn)',
      zh: '常规年度申请窗口：3 月 1 日 – 7 月 15 日（2027 届请核对南审官网）',
    },
    degreeScope: {
      en: 'Bachelor / Master (NAU)',
      zh: '本科 / 硕士（南京审计大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants admitted to NAU',
      zh: '被南京审计大学录取的非中国籍本硕国际学生',
    },
    officialSourceUrl: 'https://lxsy.nau.edu.cn/njszfjxj/list.htm',
    missingFieldsNote: {
      en: '2027 specific cycle notice pending confirmation on lxsy.nau.edu.cn',
      zh: '2027 年度专项受理通知待南审国际学生官网确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 73
  'gap-wave8-gdut-guangdong-government-new-student-scholarship-2026': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'One-time GDUT freshman grant: ¥10,000 (BA) / ¥20,000 (MA) / ¥30,000 (PhD)',
      zh: '广工大新生一次性资助：本科 ¥10,000 / 硕士 ¥20,000 / 博士 ¥30,000',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Jul 17, 2026; typical summer evaluation in Jul',
      zh: '2026 届于 7 月 17 日截止；通常每年 7 月受理新生申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Full-time freshmen)',
      zh: '全日制本科 / 硕士 / 博士国际新生',
    },
    nationalityScope: {
      en: 'Non-Chinese full-time degree freshmen at GDUT',
      zh: '被广东工业大学录取的全日制非中国籍学历新生',
    },
    officialSourceUrl: 'https://iec.gdut.edu.cn/info/1094/5354.htm',
    missingFieldsNote: {
      en: 'Exact 2027 July submission deadline pending 2027 GDUT notice',
      zh: '2027 年 7 月具体材料提交截止时间待广工大新通知发布',
    },
    verifiedAt: '2026-12-19',
  },
  // 74
  'gap-wave8-hrbnu-heilongjiang-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Heilongjiang Provincial Gov route listed at HRBNU (amounts per provincial quota)',
      zh: '哈师大单列黑龙江省政府奖学金渠道（具体金额按省厅当年配额核定）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring provincial nomination at HRBNU (typically Mar – May)',
      zh: '黑龙江省政府奖学金年度春季评审窗口（通常 3–5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (HRBNU)',
      zh: '本科 / 硕士 / 博士（哈尔滨师范大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants meeting Heilongjiang Gov criteria at HRBNU',
      zh: '符合黑龙江省政府奖学金条件并报考哈师大的非中国籍学生',
    },
    officialSourceUrl: 'https://iic.hrbnu.edu.cn/ru/?a=list&c=content&catid=49',
    missingFieldsNote: {
      en: '2027 degree eligibility, CNY amounts, and cutoff not yet posted on HRBNU site',
      zh: '2027 年度适用层次、具体金额与截止日尚未在哈师大官网发布',
    },
    verifiedAt: '2026-12-19',
  },
  // 75
  'gap-wave8-mnnu-fujian-government-scholarship-2026': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Fujian Gov award at MNNU: ¥30,000 (BA) / ¥40,000 (MA) / ¥50,000 (PhD)',
      zh: '福建省政府外国留学生奖学金：本科 ¥30,000 / 硕士 ¥40,000 / 博士 ¥50,000',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Jun 20, 2026; typical spring–Jun window at MNNU',
      zh: '2026 届于 6 月 20 日截止；通常春夏季通过闽南师大个人通道申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants via MNNU individual admission route',
      zh: '通过闽南师范大学个人申请路线报读的非中国籍学历生',
    },
    officialSourceUrl: 'https://oes.mnnu.edu.cn/info/1024/5857.htm',
    missingFieldsNote: {
      en: 'Exact 2027 June closing date pending MNNU 2027 international admissions guide',
      zh: '2027 年 6 月精确截止日期待闽南师大 2027 招生简章确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 76
  'gap-wave8-njust-jasmine-jiangsu-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Jasmine Jiangsu Gov Scholarship at NJUST (full or partial provincial tiers)',
      zh: '南理工江苏省政府茉莉花奖学金（按江苏省全额或部分奖学金标准执行）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring Jiangsu Provincial cycle; verify 2027 dates on study.njust.edu.cn',
      zh: '江苏省政府奖学金年度春季申报周期；2027 日期请核对南理工官网',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (NJUST)',
      zh: '本科 / 硕士 / 博士（南京理工大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants eligible for Jasmine Jiangsu Award at NJUST',
      zh: '符合江苏省茉莉花奖学金条件的南理工非中国籍学历申请人',
    },
    officialSourceUrl: 'https://study.njust.edu.cn/_upload/article/files/e8/3f/c3c7e97048e3b11aee364e1366c5/9865a722-5e5b-409d-b92c-0ea2360b2666.pdf',
    missingFieldsNote: {
      en: 'Referenced in NJUST rules; 2027 intake window and CNY tiers pending NJUST notice',
      zh: '当前引用文件为管理规定，2027 申报窗口与金额档位待校方新通知公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 77
  'gap-wave8-njust-nanjing-municipal-government-joint-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Nanjing Municipal Gov–NJUST Joint Scholarship (annual review & residence rules)',
      zh: '南京市政府—南京理工大学合作奖学金（按学年评审并办理居留）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual municipal joint cycle; check study.njust.edu.cn for 2027 dates',
      zh: '年度市校合作奖学金周期；2027 申报日程请关注南理工官网',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (NJUST)',
      zh: '本科 / 硕士 / 博士（南京理工大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese students admitted to NJUST under the municipal joint program',
      zh: '纳入南京市与南理工合作奖学金项目管理的非中国籍学生',
    },
    officialSourceUrl: 'https://study.njust.edu.cn/_upload/article/files/e8/3f/c3c7e97048e3b11aee364e1366c5/9865a722-5e5b-409d-b92c-0ea2360b2666.pdf',
    missingFieldsNote: {
      en: 'Current NJUST PDF confirms scheme existence without 2027 dates or RMB figures',
      zh: '现行规定确认项目适用性，但未公开 2027 截止日与具体资助额度',
    },
    verifiedAt: '2026-12-19',
  },
  // 78
  'gap-wave8-scut-guangdong-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Selected from self-sponsored SCUT applicants (GD ref: ¥10k–¥30k/yr by degree)',
      zh: '从华工自费学位申请人中遴选，无需单独网申（省级参考 ¥1万–¥3万/年）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'No separate application; evaluated automatically among self-funded SCUT applicants',
      zh: '无需单独提交申请，随华南理工大学自费学位生录取自动参评',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (SCUT)',
      zh: '本科 / 硕士 / 博士（华南理工大学）',
    },
    nationalityScope: {
      en: 'Self-sponsored non-Chinese degree applicants at SCUT',
      zh: '报考华南理工大学学位项目的自费非中国籍申请人',
    },
    officialSourceUrl: 'https://sie.scut.edu.cn/29047/list.htm',
    missingFieldsNote: {
      en: 'Exact 2027 SCUT selection dates and quota pending Guangdong Education Dept notice',
      zh: '2027 年华工具体遴选时间与名额待广东省教育厅通知核定',
    },
    verifiedAt: '2026-12-19',
  },
  // 79
  'gap-wave8-sdnu-shandong-government-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full Shandong Gov grad package: Tuition + Dorm + Insurance + Monthly stipend',
      zh: '山东省政府硕博全额资助：免学费 + 免费住宿 + 综合医保 + 月生活费',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle closed May 15, 2026; verify 2027 spring window on cie.sdnu.edu.cn',
      zh: '上届于 2026 年 5 月 15 日截止；2027 春季窗口请核对山师大官网',
    },
    degreeScope: {
      en: 'Master / Doctorate (SDNU)',
      zh: '硕士 / 博士研究生（山东师范大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to SDNU',
      zh: '报考山东师范大学硕博项目的非中国籍申请人',
    },
    officialSourceUrl: 'https://www.cie.sdnu.edu.cn/lxsgz/jxj/sdszfjxj.htm',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and monthly RMB stipend pending 2027 SDNU notice',
      zh: '2027 年精确截止日与月生活费数额待山师大 2027 简章公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 80
  'gap-wave8-stu-guangdong-government-international-student-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'One-time STU freshman award: ¥10,000 (BA) / ¥20,000 (MA) / ¥30,000 (PhD)',
      zh: '汕头大学新生一次性奖学金：本科 ¥10,000 / 硕士 ¥20,000 / 博士 ¥30,000',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Usual Feb – Jun intake season at Shantou University (verify 2027 cutoff)',
      zh: '常规受理季为 2 月至 6 月；2027 精确截止日请查汕大国际学院官网',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Self-funded freshmen)',
      zh: '本科 / 硕士 / 博士（自费国际新生）',
    },
    nationalityScope: {
      en: 'Self-funded non-Chinese applicants to all STU degree majors',
      zh: '报考汕头大学各学历专业的自费非中国籍申请人',
    },
    officialSourceUrl: 'https://sie.stu.edu.cn/study.aspx?flowNo=11',
    missingFieldsNote: {
      en: 'Exact 2027 closing date not yet published by STU',
      zh: '汕头大学尚未公布 2027 年度精确申请截止日',
    },
    verifiedAt: '2026-12-19',
  },
  // 81
  'gap-wave8-zufe-zhejiang-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Zhejiang Provincial Gov Scholarship at ZUFE (degree & long-term non-degree)',
      zh: '浙江财经大学浙江省政府奖学金（覆盖本硕博学历生及长期进修生）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Usual Mar – Jul provincial acceptance period at ZUFE',
      zh: '常规受理期为每年 3 月至 7 月（具体以浙财当年通知为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Long-term Non-degree',
      zh: '本科 / 硕士 / 博士 / 长期进修生',
    },
    nationalityScope: {
      en: 'Incoming and currently enrolled non-Chinese students at ZUFE',
      zh: '即将来校或已经在校的浙江财经大学非中国籍学生',
    },
    officialSourceUrl: 'https://sie.zufe.edu.cn/jxj1/szflhlxsjxj.htm',
    missingFieldsNote: {
      en: 'Current award amount table and 2027 closing date pending readable ZUFE notice',
      zh: '2027 年资助金额明细表及截止日期待浙财更新可读公告确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 82
  'gdufs-guangdong-government': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'One-time GDUFS Guangdong award: ¥10,000 (BA) / ¥20,000 (MA) / ¥30,000 (PhD)',
      zh: '广外广东省政府来粤留学生奖学金：本科 ¥10,000 / 硕士 ¥20,000 / 博士 ¥30,000',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/summer evaluation at GDUFS (check iie.gdufs.edu.cn)',
      zh: '每年春夏季随广外国际学院评审安排办理',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (GDUFS)',
      zh: '本科 / 硕士 / 博士（广东外语外贸大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree students at GDUFS',
      zh: '广东外语外贸大学非中国籍学历国际学生',
    },
    officialSourceUrl: 'https://iie.gdufs.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 application deadline pending publication on iie.gdufs.edu.cn',
      zh: '2027 年度具体截止日期待广外留学生教育学院官网发布',
    },
    verifiedAt: '2026-12-19',
  },
  // 83
  'guangzhou-academy-of-fine-arts-scholarship-75c22daa61184f42e5d1cb15': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Guangdong Gov Outstanding Award at GAFA (ref: ¥10k BA / ¥20k MA / ¥30k PhD)',
      zh: '广州美术学院广东省政府来粤奖学金（省级参考：本 ¥1万 / 硕 ¥2万 / 博 ¥3万）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Guangdong provincial cycle; check wsc.gzarts.edu.cn for 2027 dates',
      zh: '广东省年度评审周期；2027 申报安排请核对广美外事处官网',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Arts & Design at GAFA)',
      zh: '本科 / 硕士 / 博士（广州美术学院）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree students admitted to or enrolled at GAFA',
      zh: '被广州美术学院录取或在读的非中国籍学历学生',
    },
    officialSourceUrl: 'https://wsc.gzarts.edu.cn/info/1497/3952.htm',
    missingFieldsNote: {
      en: 'Exact 2027 quota, tier amounts, and deadline pending GAFA 2027 notice',
      zh: '2027 年名额分配、具体档位与截止日期待广美新通知公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 84
  'guizhou-normal-university-scholarship-969a3b77ef33a5841a662f91': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Guizhou Provincial Gov track: Tuition + Free Dorm + Stipend + Insurance',
      zh: '贵州省外国留学生奖学金：免学费 + 免费宿舍 + 月生活费 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Spring annual Guizhou provincial nomination (verify 2027 on sie.gznu.edu.cn)',
      zh: '贵州省政府外国留学生奖学金年度春季评审（2027 日期请查贵师大官网）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants in Guizhou at GZNU',
      zh: '申请贵州师范大学学历项目的非中国籍学生',
    },
    officialSourceUrl: 'https://sie.gznu.edu.cn/info/1747/2535.htm',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and monthly CNY stipend by degree pending GZNU notice',
      zh: '2027 申报截止日与分学历月补助标准以官网当年简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 85
  'hainan-medical-university-scholarship-dc2f306297e409964e389192': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Hainan Provincial Gov grant (UG ref: ¥20,000/yr · MA ¥23,000 · PhD ¥25,000)',
      zh: '海南省政府奖学金（常规参考：本科 ¥20,000/年 · 硕士 ¥23,000 · 博士 ¥25,000）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Reference annual cutoff: May 20 (verify 2027 on muhn.edu.cn)',
      zh: '参考往年截止：5 月 20 日（2027 日期请核对海南医大官网）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科及研究生学历生',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Hainan Medical University',
      zh: '报考海南医科大学的非中国籍国际学生',
    },
    officialSourceUrl: 'https://muhn.edu.cn/gjxy/info/1432/30314.htm',
    missingFieldsNote: {
      en: 'Exact 2027 May closing date and dorm/insurance offset pending 2027 notice',
      zh: '2027 年 5 月具体截止日及宿费医保细则待当期简章确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 86
  'hainan-normal-university-scholarship-d40918cc8df45aeaa6889f4d': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Hainan Provincial Gov standard: ¥20,000/yr (BA) · ¥23,000 (MA) · ¥25,000 (PhD)',
      zh: '海南省政府国际学生奖学金标准：本科 ¥20,000/年 · 硕士 ¥23,000 · 博士 ¥25,000',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring provincial window (typically Mar – May at Hainan Normal Univ.)',
      zh: '海南省政府奖学金年度春季申报窗口（通常 3 月至 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (HNNU)',
      zh: '本科 / 硕士 / 博士（海南师范大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants admitted to Hainan Normal University',
      zh: '被海南师范大学录取的非中国籍学历国际学生',
    },
    officialSourceUrl: 'https://webplus.hainnu.edu.cn/_s74/2025/1110/c1346a160843/page.psp',
    missingFieldsNote: {
      en: 'Exact 2027 submission cutoff and fee-offset schedule pending HNNU 2027 notice',
      zh: '2027 年提交截止日及费用冲抵细则待海南师大 2027 通知确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 87
  'hainan-university-scholarship-4b5d39182d71b72449b638fe': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Hainan Provincial Gov standard: ¥20k (BA) / ¥23k (MA) / ¥25k (PhD) per year',
      zh: '海南省政府奖学金（常规标准：本科 ¥2万 / 硕士 ¥2.3万 / 博士 ¥2.5万/年）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring cycle; check sie.hainanu.edu.cn for 2027 deadlines',
      zh: '年度春季评审窗口；2027 申报日期请核对海南大学国际教育学院官网',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Hainan University)',
      zh: '本科 / 硕士 / 博士（海南大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants at Hainan University',
      zh: '报考海南大学学历项目的非中国籍国际学生',
    },
    officialSourceUrl: 'https://sie.hainanu.edu.cn/',
    missingFieldsNote: {
      en: '2027 application cutoff and living-allowance distribution pending HNU notice',
      zh: '2027 年截止日期与具体费用冲抵发放方式待海大官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  // 88
  'hunan-university-of-technology-and-business-scholarship-8bf7dfde22372babd085b84f': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Hunan Provincial Gov award (provincial ref: ¥15k BA / ¥20k MA / ¥25k PhD/yr)',
      zh: '湖南省来华留学生奖学金（省级参考：本 ¥1.5万 / 硕 ¥2万 / 博 ¥2.5万/年）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Hunan provincial cycle at HUTB (typically spring)',
      zh: '湖南省政府奖学金年度春季评审窗口（湖南工商大学）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Language (HUTB)',
      zh: '本科 / 硕士 / 语言进修（湖南工商大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese international students studying at HUTB',
      zh: '在湖南工商大学就读或入学的非中国籍国际学生',
    },
    officialSourceUrl: 'https://iec.hutb.edu.cn/xwzx/tzgg/content_90133',
    missingFieldsNote: {
      en: 'Exact 2027 HUTB quota, tier allocation, and closing date unannounced',
      zh: '2027 年度湖工商具体名额、分档额度与截止日期尚未公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 89
  'jnu-guangdong-government-international-students': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'RMB 10,000 first-year Guangdong Gov grant for eligible JNU undergraduates',
      zh: '暨南大学符合条件的国际本科新生第一学年可获 ¥10,000（广东省政府奖）',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated with JNU incoming undergraduate cycle; 2027 dates pending',
      zh: '随暨南大学本科国际新生招生周期评审；2027 日期待公布',
    },
    degreeScope: {
      en: 'Bachelor’s (Incoming freshmen at Jinan University)',
      zh: '本科国际新生（暨南大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate freshmen at Jinan University',
      zh: '报考暨南大学本科的非中国籍新生',
    },
    officialSourceUrl: 'https://zsb.jnu.edu.cn/2025/1205/c40322a847522/page.htm',
    missingFieldsNote: {
      en: '2027 application schedule and graduate-level availability pending JNU update',
      zh: '2027 年度申报日程与硕博适用细则待暨大招生网更新',
    },
    verifiedAt: '2026-12-19',
  },
  // 90
  'minnan-normal-university-scholarship-9ae83db11b58ad8d745d1a0e': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Fujian Provincial Gov Award at MNNU (tuition benchmark ¥15,000+/yr)',
      zh: '福建省政府外国留学生奖学金（参照闽南师大收费标准资助）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual reference window through ~Jun 20 (verify 2027 notice on oes.mnnu.edu.cn)',
      zh: '参考往年窗口截至 6 月 20 日（2027 请核对闽南师大官网新通知）',
    },
    degreeScope: {
      en: 'Language / Preparatory / Bachelor',
      zh: '预科 / 语言及本科学历新生',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming students at Minnan Normal University',
      zh: '被闽南师范大学录取的优秀非中国籍新生',
    },
    officialSourceUrl: 'https://oes.mnnu.edu.cn/info/1024/5857.htm',
    missingFieldsNote: {
      en: 'Exact 2027 RMB lump sum pending Fujian Provincial Gov allocation',
      zh: '2027 具体资助金额按福建省教育厅批复标准执行',
    },
    verifiedAt: '2026-12-19',
  },
  // 91
  'nankai-university-scholarship-cedf94d298e06c6fd8f2da31': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tianjin Gov Scholarship at Nankai (full or tiered tuition waiver)',
      zh: '天津市政府奖学金（按天津市标准提供全额或分档学费资助）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: '2027-05-31',
    cycleWindowHint: {
      en: 'Confirmed 2027 deadline: May 31, 2027 (sie.nankai.edu.cn)',
      zh: '已确认 2027 申请截止日：2027 年 5 月 31 日（南开大学国际教育学院）',
    },
    degreeScope: {
      en: 'Bachelor / Master (<35) / Doctorate (<40)',
      zh: '本科 / 硕士(<35岁) / 博士(<40岁)',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying via Nankai portal',
      zh: '通过南开大学网申系统申报的非中国籍新生',
    },
    officialSourceUrl: 'https://sie.nankai.edu.cn/info/1044/1907.htm',
    missingFieldsNote: {
      en: 'Exact RMB living allowance determined annually by Tianjin Municipal Gov notice',
      zh: '生活费具体资助额度每年以天津市政府最终批复为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 92
  'shanghai-maritime-university-scholarship-4c8ab3a8708fd0fa041956d0': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'SGS Class A: Tuition+Dorm+Stipend (up to ¥3,000 MA) · Class B: Tuition+Ins',
      zh: '上海市奖学金 A 类全额资助（免学费住宿+生活费）· B 类免学费与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Shanghai Gov spring window (typically Mar – May on shmtu.edu.cn)',
      zh: '上海市政府奖学金年度春季申请季（通常 3–5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Shanghai Maritime University',
      zh: '报考上海海事大学的非中国籍学历新生',
    },
    officialSourceUrl: 'https://en.shmtu.edu.cn/SGSScholarship/main.psp',
    missingFieldsNote: {
      en: 'Exact 2027 Shanghai Gov portal closing date pending en.shmtu.edu.cn update',
      zh: '2027 上海市奖学金网申精确关网日期以海事大学官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 93
  'shenzhen-university-scholarship-2744f384e2eb8ddab81740b6': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Shenzhen Universiade Foundation grant: ¥30k (BA) / ¥35k (MA) / ¥40k (PhD)/yr',
      zh: '深圳市大运留学基金会资助参考：本科 ¥3万 / 硕士 ¥3.5万 / 博士 ¥4万/年',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/summer municipal selection via SZU & Universiade Foundation',
      zh: '每年春夏季随深圳市大运留学基金会及深大遴选通知申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (SZU)',
      zh: '本科 / 硕士 / 博士（深圳大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese full-time degree students studying at Shenzhen University',
      zh: '在深圳大学攻读全日制学历学位的非中国籍学生',
    },
    officialSourceUrl: 'https://lxs.szu.edu.cn/',
    missingFieldsNote: {
      en: '2027 selection cutoff and exact seat quota pending SZU & Foundation notice',
      zh: '2027 年度遴选截止日与名额分配待大运基金会及深大新通知发布',
    },
    verifiedAt: '2026-12-19',
  },
  // 94
  'sichuan-international-studies-university-scholarship-1627642170955c546fe2d5db': {
    tuition: 'full',
    stipendCnyPerMonth: 1000,
    stipendRangeNote: {
      en: '1st Class: Full tuition+¥1,000/mo (10 mos) · 2nd Class: ¥10,000/yr',
      zh: '一等免学费 + ¥1,000/月（发 10 个月）· 二等 ¥10,000/年',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Chongqing Mayor annual cycle (~May – Jun on studyinsisu.sisu.edu.cn)',
      zh: '重庆市长奖学金年度窗口（通常 5 月 – 6 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting SISU & Chongqing age/health rules',
      zh: '符合四川外国语大学及重庆市学历年龄要求的非中国籍学生',
    },
    officialSourceUrl: 'https://studyinsisu.sisu.edu.cn/jxj/cqsrmzfwglxsscjxj/ac3a414344484697895c97345c6cb109.htm',
    missingFieldsNote: {
      en: '2027 municipal cutoff date pending update on studyinsisu.sisu.edu.cn',
      zh: '2027 市长奖学金最新截止日期以川外官网更新通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 95
  'szu-guangdong-doctoral-spring-2027': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '¥30,000/yr Guangdong Doctoral grant (annual award; does not split components)',
      zh: '广东省政府来粤博士奖学金 ¥30,000/学年（年度定额，未拆分学费宿费）',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: '2027 Spring doctoral admission window: Oct 10 – Nov 30, 2026 (no separate cutoff)',
      zh: '2027 春季博士入学申报窗口：2026 年 10 月 10 日 – 11 月 30 日（未单设奖学金截止日）',
    },
    degreeScope: {
      en: 'Doctorate (2027 Spring Intake at SZU)',
      zh: '博士新生（深圳大学 2027 年 3 月春季入学）',
    },
    nationalityScope: {
      en: 'Non-Chinese PhD applicants to SZU (<40 yrs, HSK5 180+ or English proof)',
      zh: '报考深大博士的非中国籍新生（40 岁以下，HSK5 ≥180 或英文能力证明）',
    },
    officialSourceUrl: 'https://lxs.szu.edu.cn/info/1168/8627.htm',
    missingFieldsNote: {
      en: 'Upload Guangdong form with admission packet; dorm/¥800 insurance paid by student',
      zh: '须随入学材料上传省奖申请表；校内住宿及 ¥800/年医保须自理',
    },
    verifiedAt: '2026-12-19',
  },
  // 96
  'szu-universiade-doctoral-spring-2027': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '¥40,000/yr Shenzhen Universiade PhD grant (annual award; unsplit)',
      zh: '深圳大运奖学金博士标准 ¥40,000/学年（年度总额，不折算月薪或拆分学费）',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: '2027 Spring doctoral intake window: Oct 10 – Nov 30, 2026 (selection rules via SZU)',
      zh: '2027 春季博士入学窗口：2026 年 10 月 10 日 – 11 月 30 日（评选细则需向深大确认）',
    },
    degreeScope: {
      en: 'Doctorate (2027 Spring Intake at SZU)',
      zh: '博士新生（深圳大学 2027 年 3 月春季入学）',
    },
    nationalityScope: {
      en: 'Non-Chinese PhD applicants studying in Shenzhen at SZU',
      zh: '报考深圳大学 2027 春季博士的非中国籍新生',
    },
    officialSourceUrl: 'https://lxs.szu.edu.cn/info/1168/8627.htm',
    missingFieldsNote: {
      en: 'Brochure notes ¥40k/yr availability without separate application form or quota',
      zh: '简章列明 ¥40,000/年可申，但未单列申请表、名额与独立截止日',
    },
    verifiedAt: '2026-12-19',
  },
  // 97
  'wtu-hubei-provincial-international-students': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Hubei Provincial full & partial funding routes (ref: ¥10k–¥20k/yr at WTU)',
      zh: '湖北省外国留学生奖学金（武汉纺织大学确认含全额与部分资助路线）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring provincial review at WTU (check iec.wtu.edu.cn for 2027)',
      zh: '年度春季省级奖学金评审窗口（2027 通知请关注武纺国际教育学院官网）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (WTU)',
      zh: '本科 / 硕士 / 博士（武汉纺织大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree students at Wuhan Textile University',
      zh: '武汉纺织大学非中国籍学历国际学生',
    },
    officialSourceUrl: 'https://iec.wtu.edu.cn/info/1060/4502.htm',
    missingFieldsNote: {
      en: 'Exact 2027 tiers, RMB figures, and deadline unannounced by WTU',
      zh: '2027 当期具体资助档位、金额与截止日期尚未由武纺公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 98
  'xian-belt-and-road': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Xi’an Belt & Road Grant at XJTU (municipal ref: ¥15k BA / ¥20k MA / ¥25k PhD/yr)',
      zh: '西安交大西安市政府“一带一路”奖学金（市级参考：本 ¥1.5万 / 硕 ¥2万 / 博 ¥2.5万/年）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring municipal nomination at XJTU; confirm 2027 PDF on sie.xjtu.edu.cn',
      zh: '西安交大年度春季市级奖学金推荐窗口；2027 细则请核对 sie.xjtu.edu.cn',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (XJTU)',
      zh: '本科 / 硕士 / 博士（西安交通大学）',
    },
    nationalityScope: {
      en: 'Belt & Road partner-country citizens admitted to XJTU',
      zh: '被西安交通大学录取的“一带一路”共建国家外籍学生',
    },
    officialSourceUrl: 'https://sie.xjtu.edu.cn/',
    missingFieldsNote: {
      en: 'Quarantined record awaiting archiveable 2027 XJTU municipal PDF confirmation',
      zh: '需等待西安交大发布 2027 最新官方简章 PDF 确认适用范围与截止日',
    },
    verifiedAt: '2026-12-19',
  },
  // Additions: 18 Central / South / Southwest / Northwest regional scholarships (exp-prov-sw-*)
  'exp-prov-sw-guangdong-outstanding': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Annual provincial grant: ¥10,000 (BA) / ¥20,000 (MA) / ¥30,000 (PhD)',
      zh: '广东省政府来粤留学生奖学金标准：本科 ¥10,000/年 · 硕士 ¥20,000/年 · 博士 ¥30,000/年',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical host-university window: Feb – Jul (new & enrolled tracks)',
      zh: '省内各高校常规受理期：2 月至 7 月（含新生及在读生两类通道）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Non-Chinese full-time degree students at Guangdong host universities',
      zh: '在广东省内指定高校攻读全日制学位的非中国籍留学生',
    },
    officialSourceUrl: 'https://www.scut.edu.cn/en/',
    missingFieldsNote: {
      en: 'Exact 2027 submission cutoff varies by Guangdong host university (usually May–Jul)',
      zh: '2027 年度具体校内申报截止日期因广东各接收高校而异（多在 5–7 月）',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-shenzhen-universiade': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Annual Shenzhen Universiade grant: ¥30,000 (BA) / ¥35,000 (MA) / ¥40,000 (PhD)',
      zh: '深圳市大运留学基金会标准：本科 ¥30,000/年 · 硕士 ¥35,000/年 · 博士 ¥40,000/年',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Shenzhen municipal selection window: Apr – Jun (verify 2027)',
      zh: '深圳市年度遴选窗口：通常 4 月至 6 月（以大运基金会及深大官网通知为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Non-Chinese full-time degree students enrolled at Shenzhen universities',
      zh: '在深圳市属及驻深高校全日制就读的非中国籍学历国际学生',
    },
    officialSourceUrl: 'https://lxs.szu.edu.cn/info/1168/8627.htm',
    missingFieldsNote: {
      en: '2027 Foundation selection notice and campus quota released each spring',
      zh: '2027 年度具体遴选时间与各校配额于每年春季由深圳大运留学基金会公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-guangzhou-sister-city': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Guangzhou Municipal & Sister-City university support (tuition/grant tiers by host)',
      zh: '广州国际友城大学联盟及市级来穗交流资助（含学费减免或项目津贴，依高校核定）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/autumn exchange & degree nomination via Guangzhou host universities',
      zh: '依托广州友城大学联盟高校按春/秋两季国际交流与学位项目推荐评审',
    },
    degreeScope: {
      en: 'Bachelor / Master / Exchange (GISU partner tracks)',
      zh: '本科 / 硕士 / 校际交换生（友城高校合作通道）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants from Guangzhou international sister cities & partner campuses',
      zh: '来自广州市国际友城及友好合作院校的非中国籍申请人',
    },
    officialSourceUrl: 'https://english.gzhu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 RMB allowance and quota vary by Guangzhou host institution notice',
      zh: '2027 年度具体资助金额、宿舍配额及截止日期由各驻穗联盟高校另行公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-hubei-government': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Hubei Provincial grant: ~¥10,000 (BA) / ¥15,000 (MA) / ¥20,000 (PhD) per year',
      zh: '湖北省外国留学生奖学金参考标准：本科 ¥10,000/年 · 硕士 ¥15,000/年 · 博士 ¥20,000/年',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual provincial allocation to Hubei universities (typically Mar – Jun)',
      zh: '由湖北省教育厅下达各高校统筹评审（常规窗口：每年 3 月至 6 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Language',
      zh: '本科 / 硕士 / 博士 / 进修生',
    },
    nationalityScope: {
      en: 'Non-Chinese students admitted to or enrolled at Hubei host universities',
      zh: '被湖北省内招收来华留学生高校录取或在读的非中国籍学生',
    },
    officialSourceUrl: 'https://en.whu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 campus quota, tuition-offset rule, and cutoff set per Hubei university',
      zh: '2027 年度各校具体获批名额、学费抵扣方式及截止日以各湖北高校简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-sichuan-government': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Sichuan Gov standard: ¥20,000 (BA) / ¥25,000 (MA) / ¥30,000 (PhD) · ¥10,000 non-degree',
      zh: '四川省政府标准：本科 ¥20,000/年 · 硕士 ¥25,000/年 · 博士 ¥30,000/年 · 进修 ¥10,000/年',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring nomination at Sichuan universities (typically Mar – May)',
      zh: '四川省高校年度春季评审申报（通常每年 3 月至 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Long-term Language',
      zh: '本科 / 硕士 / 博士 / 长期汉语言进修生',
    },
    nationalityScope: {
      en: 'Non-Chinese students studying in Sichuan without overlapping Chinese gov grants',
      zh: '在川高校就读且未同时享受其他中国政府奖学金的非中国籍学生',
    },
    officialSourceUrl: 'https://en.scu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 campus submission deadline varies by Sichuan host university',
      zh: '2027 年度校内材料提交截止日期因四川各高校安排而异',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-chengdu-belt-and-road': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Chengdu B&R standard: ¥20,000 (BA) / ¥25,000 (MA) / ¥30,000 (PhD) · ¥1,000/mo language',
      zh: '成都市“一带一路”标准：本 ¥20,000 / 硕 ¥25,000 / 博 ¥30,000/年 · 语言生 ¥1,000/月',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring municipal intake at Chengdu universities (typically Mar – May)',
      zh: '成都市属及在蓉高校年度春季申报周期（通常每年 3 月至 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Non-degree Language',
      zh: '本科 / 硕士 / 博士 / 非学历汉语进修生',
    },
    nationalityScope: {
      en: 'Citizens of Belt & Road partner countries studying at Chengdu universities',
      zh: '在成都高校就读的“一带一路”共建国家非中国籍学生',
    },
    officialSourceUrl: 'https://en.uestc.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 deadline and fee-offset handling published by each Chengdu university',
      zh: '2027 年度具体截止日期及学费住宿统筹办法以各在蓉高校简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-chongqing-mayor': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Chongqing Mayor annual stipend: ¥25,000 (BA) / ¥30,000 (MA) / ¥35,000 (PhD)',
      zh: '重庆市长奖学金标准：本科 ¥25,000/年 · 硕士 ¥30,000/年 · 博士 ¥35,000/年（含部分高校免学费）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring–early summer window at Chongqing universities (typically Mar – Jun)',
      zh: '重庆市高校年度春夏季受理周期（通常 3 月至 6 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Non-Chinese full-time degree applicants & students in Chongqing',
      zh: '在重庆市高校攻读全日制学位的非中国籍国际学生',
    },
    officialSourceUrl: 'https://english.cqu.edu.cn/',
    missingFieldsNote: {
      en: 'Whether tuition is additionally waived and exact 2027 cutoff depend on host university',
      zh: '是否叠加免学费及 2027 精确截止日因重庆各接收高校政策而异',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-shaanxi-sanqin': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Shaanxi Sanqin annual grant: ¥25,000 (A: PhD) / ¥20,000 (B: MA) / ¥13,000 (C: BA)',
      zh: '陕西省三秦奖学金标准：A 类博士 ¥25,000/年 · B 类硕士 ¥20,000/年 · C 类本科 ¥13,000/年',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/autumn selection for Shaanxi degree students (usually Mar – Jun)',
      zh: '陕西高校年度春季/初夏评选周期（通常 3 月至 6 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Self-funded non-Chinese degree students at Shaanxi universities',
      zh: '在陕西省高校全日制就读的品学兼优自费非中国籍学历生',
    },
    officialSourceUrl: 'https://www.nwu.edu.cn/',
    missingFieldsNote: {
      en: 'One-time annual award; 2027 nomination window set per Shaanxi university notice',
      zh: '多为按年一次性评选奖励；2027 申报截止日以陕西各高校当年通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-xian-belt-and-road': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Xi’an B&R standard: ¥15,000 (BA) / ¥20,000 (MA) / ¥25,000 (PhD)/yr · ¥1,000/mo lang',
      zh: '西安市“一带一路”标准：本 ¥15,000 / 硕 ¥20,000 / 博 ¥25,000/年 · 语言生 ¥1,000/月',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Xi’an municipal cycle across host campuses (typically Mar – May)',
      zh: '西安市在陕高校年度春季申报周期（通常 3 月至 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Long-term Language',
      zh: '本科 / 硕士 / 博士 / 长期进修生',
    },
    nationalityScope: {
      en: 'Citizens of Belt & Road partner countries admitted to Xi’an universities',
      zh: '被西安市高校录取的“一带一路”共建国家外籍学生',
    },
    officialSourceUrl: 'https://en.nwpu.edu.cn/',
    missingFieldsNote: {
      en: 'First-year focus with annual merit renewal; exact 2027 dates vary by Xi’an university',
      zh: '一般重点资助首年并逐年复评；2027 截止日以西安各接收高校公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-guangxi-asean': {
    tuition: 'full',
    stipendCnyPerMonth: 2000,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + Insurance + Stipend: ¥1,000 (BA) / ¥1,500 (MA) / ¥2,000 (PhD)/mo',
      zh: '全免学费 + 免费宿舍 + 综合医保 + 月生活费：本科 ¥1,000 / 硕士 ¥1,500 / 博士 ¥2,000/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring ASEAN intake across Guangxi universities (typically Jan – Apr)',
      zh: '广西各接收高校年度春季东盟专项招生期（通常 1 月至 4 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN member states meeting Guangxi Gov health & academic rules',
      zh: '符合广西政府奖学金条件的东盟十国国籍申请人',
    },
    officialSourceUrl: 'https://gjxy.gxu.edu.cn/gjxy_en/',
    missingFieldsNote: {
      en: 'Exact 2027 closing date set individually by Guangxi host universities',
      zh: '2027 年具体申报截止日由广西大学、广西师大等承办高校各自发布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-yunnan-government': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full Yunnan Gov package: Tuition + Dorm + Insurance + Living (~¥35k–¥45k/yr eq.)',
      zh: '云南省政府全额奖学金：含学费、校内住宿、医保及生活费（综合年标准约 ¥3.5万–¥4.5万）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring Yunnan provincial cycle (typically Jan – Apr)',
      zh: '云南省政府奖学金年度春季申报期（通常每年 1 月至 4 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Preparatory',
      zh: '本科 / 硕士 / 博士 / 预科及进修生',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens (with priority to South/Southeast Asian neighbors) in Yunnan',
      zh: '符合云南省政府奖学金条件（重点面向周边国家）的非中国籍学生',
    },
    officialSourceUrl: 'https://www.ynu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 application cutoff and per-campus living allowance pending 2027 notices',
      zh: '2027 年度各在滇高校具体截止日期与生活费明细待新简章公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-hunan-government': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Hunan Gov standard: ¥15,000 (BA/Lang) / ¥20,000 (MA) / ¥25,000 (PhD) per year',
      zh: '湖南省国际学生奖学金标准：本科/语言生 ¥15,000/年 · 硕士 ¥20,000/年 · 博士 ¥25,000/年',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual provincial evaluation at Hunan universities (typically Mar – Jun)',
      zh: '湖南省高校年度春季评审（通常每年 3 月至 6 月由所在高校统筹申报）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Language',
      zh: '本科 / 硕士 / 博士 / 语言进修生',
    },
    nationalityScope: {
      en: 'Non-Chinese full-time students at Hunan host universities (non-CSC/ICLT)',
      zh: '在湘高校全日制学习且未兼得国家级奖学金的非中国籍学生',
    },
    officialSourceUrl: 'https://intl.csu.edu.cn/index.htm',
    missingFieldsNote: {
      en: 'Exact 2027 campus closing dates and quota allocations released per Hunan university',
      zh: '2027 年度各在湘高校具体名额分配与申请截止日以校方通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-henan-government': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Henan Provincial standard: ¥15,000 (BA) / ¥30,000 (MA) / ¥40,000 (PhD) per year',
      zh: '河南省外国留学生政府奖学金标准：本科 ¥15,000/年 · 硕士 ¥30,000/年 · 博士 ¥40,000/年',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring Henan provincial intake (typically Mar – May)',
      zh: '河南省政府奖学金年度春季申报期（通常 3 月至 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Visiting Scholar',
      zh: '本科 / 硕士 / 博士 / 进修生（进修每学期 ¥5,000）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants to Henan host universities without overlapping gov awards',
      zh: '报考河南省内高校且未兼得其他政府奖学金的非中国籍学生',
    },
    officialSourceUrl: 'https://international.zzu.edu.cn/',
    missingFieldsNote: {
      en: 'Tuition/dorm offset split and 2027 cutoff depend on Henan host university rules',
      zh: '学费住宿统筹冲抵方式及 2027 具体截止日以河南各接收高校简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-hainan-government': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Hainan Provincial standard: ¥20,000 (BA) / ¥23,000 (MA) / ¥25,000 (PhD) per year',
      zh: '海南省政府国际学生奖学金标准：本科 ¥20,000/年 · 硕士 ¥23,000/年 · 博士 ¥25,000/年',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring provincial window at Hainan universities (typically Mar – May)',
      zh: '海南省高校年度春季申报周期（通常 3 月至 5 月，参考往年 5 月中下旬）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants admitted to Hainan universities',
      zh: '被海南省内高校录取的非中国籍学历国际学生',
    },
    officialSourceUrl: 'https://sie.hainanu.edu.cn/',
    missingFieldsNote: {
      en: 'Covers registration, tuition, textbooks & insurance up to annual cap; 2027 cutoff TBD',
      zh: '按标准定额用于冲抵注册费、学费、教材及保险等；2027 精确截止日待公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-gansu-silk-road': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'Full Silk Road track: Tuition+Dorm + ¥1,500 (BA/MA) / ¥3,500 (PhD)/mo · Partial: 50% + ¥12k/yr',
      zh: '甘肃丝绸之路全奖：免学费住宿 + 本硕 ¥1,500 / 博士 ¥3,500/月 · 部分奖：50%减免 + ¥12,000/年',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring Belt & Road window at Gansu universities (typically Feb – May)',
      zh: '甘肃省高校年度春季“一带一路”专项受理期（通常 2 月至 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Citizens of Belt & Road partner countries studying at Gansu universities',
      zh: '报考甘肃省内高校的“一带一路”沿线国家非中国籍学生',
    },
    officialSourceUrl: 'https://apply.lzu.edu.cn/en/site/login',
    missingFieldsNote: {
      en: 'Insurance inclusion and exact 2027 deadline vary by Gansu host university',
      zh: '医保是否含内及 2027 年度精确截止日因甘肃各接收高校而异',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-xinjiang-government': {
    tuition: 'full',
    stipendCnyPerMonth: 1500,
    stipendRangeNote: {
      en: 'Full tuition+Dorm+Insurance + Monthly stipend: ¥1,000 (BA) / ¥1,220 (MA) / ¥1,500 (PhD)',
      zh: '免注册费、学费与校内住宿 + 综合医保 + 月生活费：本科 ¥1,000 / 硕士 ¥1,220 / 博士 ¥1,500',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring neighboring-country intake at Xinjiang universities (typically Mar – May)',
      zh: '新疆高校年度春季周边国家留学生奖学金申报窗口（通常 3 月至 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Citizens of China’s neighboring countries (Central/South Asia etc.) in Xinjiang',
      zh: '面向中亚、南亚等周边国家来疆留学的非中国籍优秀学生',
    },
    officialSourceUrl: 'https://www.xju.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and Confucius Institute recommendation rules per Xinjiang host',
      zh: '2027 年度具体截止日及孔子学院/友好院校推荐细则以新疆各高校简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-guizhou-government': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Guizhou Gov tiers: ¥10k–¥20k/yr standard grant OR full tuition+dorm+monthly stipend track',
      zh: '贵州省外国留学生奖学金：常规标准 ¥10,000–¥20,000/年，或专项全额资助路线',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring provincial intake across Guizhou universities (typically Mar – May)',
      zh: '贵州省高校年度春季申报周期（通常每年 3 月至 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / ASEAN Track',
      zh: '本科 / 硕士 / 博士 / 东盟专项',
    },
    nationalityScope: {
      en: 'Non-Chinese degree students at Guizhou universities (priority to ASEAN & neighbors)',
      zh: '在贵州高校就读的非中国籍国际学生（含东盟国家倾斜名额）',
    },
    officialSourceUrl: 'https://www.gzu.edu.cn/',
    missingFieldsNote: {
      en: '2027 exact deadline and split between full vs. fixed-sum tiers pending Guizhou host notice',
      zh: '2027 年具体截止日及全额/定额两类标准适用专业以贵州各高校新通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-prov-sw-ningxia-government': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Ningxia Gov local award: Tuition+Dorm+Insurance waiver + monthly living allowance',
      zh: '宁夏回族自治区政府奖学金：通常免学费、住宿费与医保，并按学历分档发生活费',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring regional nomination via Ningxia universities (typically Feb – May)',
      zh: '宁夏高校年度春季自治区奖学金申报窗口（通常 2 月至 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants admitted to Ningxia host universities',
      zh: '被宁夏回族自治区内高校录取的非中国籍学历国际学生',
    },
    officialSourceUrl: 'https://www.nxu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 monthly CNY living-allowance tier and cutoff pending Ningxia host notice',
      zh: '2027 年月生活费具体标准（如 ¥1,300–¥3,500 档位）与截止日以校方通知为准',
    },
    verifiedAt: '2026-12-19',
  },
}

export const SHARD_ADDITIONS: Scholarship[] = [
  {
    id: 'exp-prov-sw-guangdong-outstanding',
    slug: 'exp-prov-sw-guangdong-outstanding',
    name: {
      en: 'Guangdong Government Outstanding International Student Scholarship',
      zh: '广东省政府来粤留学生奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-sun-yat-sen-university',
      'uni-south-china-university-of-technology',
      'uni-jinan-university',
      'uni-south-china-normal-university',
      'uni-south-china-agricultural-university',
      'uni-southern-medical-university',
      'uni-guangdong-university-of-foreign-studies',
      'uni-guangzhou-university',
      'uni-guangzhou-university-of-chinese-medicine',
      'uni-shenzhen-university',
      'uni-southern-university-of-science-and-technology',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.scut.edu.cn/en/',
    summary: {
      en: 'Guangdong Provincial Government merit award for outstanding incoming and enrolled international degree students at designated Guangdong universities: CNY 10,000/yr for Bachelor’s, CNY 20,000/yr for Master’s, and CNY 30,000/yr for Doctoral candidates.',
      zh: '广东省政府面向省内指定高校优秀来粤国际学历新生及在读生的省级奖学金：本科生每年 10,000 元、硕士生每年 20,000 元、博士生每年 30,000 元。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to or enrolled in full-time Bachelor’s, Master’s, or PhD programs at Guangdong host universities.',
        zh: '被广东省内指定高校全日制本硕博项目录取或在读的非中国籍国际学生。',
      },
      {
        en: 'Must not hold concurrent Chinese government scholarships; evaluated via host university admissions or international office.',
        zh: '未同时获得中国政府其他各类奖学金；通过所在高校国际教育/招生部门申报或遴选。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-shenzhen-universiade',
    slug: 'exp-prov-sw-shenzhen-universiade',
    name: {
      en: 'Shenzhen Universiade International Scholarship',
      zh: '深圳市大运留学生奖学金',
    },
    providerType: 'city',
    universityIds: [
      'uni-shenzhen-university',
      'uni-southern-university-of-science-and-technology',
      'uni-shenzhen-technology-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://lxs.szu.edu.cn/info/1168/8627.htm',
    summary: {
      en: 'Municipal fellowship administered by the Shenzhen Universiade International Scholarship Foundation supporting full-time international degree students in Shenzhen with annual grants of CNY 30,000 (Bachelor), CNY 35,000 (Master), and CNY 40,000 (PhD).',
      zh: '由深圳市大运留学基金会设立的市级专项奖学金，资助在深高校全日制攻读学位的国际学生，标准为本科 30,000 元/年、硕士 35,000 元/年、博士 40,000 元/年。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens enrolled in or admitted to full-time degree programs at eligible universities in Shenzhen.',
        zh: '在深圳市内具备招收资格的高校全日制攻读本硕博学位的非中国籍学生。',
      },
      {
        en: 'Strong academic standing, clean conduct record, and compliance with annual Foundation selection rules.',
        zh: '学业成绩优异、品行端正，符合深圳大运留学基金会及所在高校年度遴选条件。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-guangzhou-sister-city',
    slug: 'exp-prov-sw-guangzhou-sister-city',
    name: {
      en: 'Guangzhou International Sister-City University Alliance Scholarship',
      zh: '广州国际友城大学联盟来穗留学资助项目',
    },
    providerType: 'city',
    universityIds: [
      'uni-guangzhou-university',
      'uni-guangzhou-medical-university',
      'uni-guangdong-university-of-technology',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://english.gzhu.edu.cn/',
    summary: {
      en: 'Municipal-backed exchange and degree support coordinated through Guangzhou International Sister-City University Alliance (GISU) member institutions led by Guangzhou University, providing tuition offsets or project grants subject to annual campus terms.',
      zh: '依托广州大学发起的“广州国际友城大学联盟（GISU）”及市级对外教育开放机制设立的来穗交流与学历资助，为友城及合作院校生源提供学费减免或项目津贴。',
    },
    eligibility: [
      {
        en: 'Non-Chinese students nominated from Guangzhou international sister cities or GISU partner universities.',
        zh: '来自广州市国际友城或广州国际友城大学联盟合作高校的非中国籍申请人。',
      },
      {
        en: 'Meets degree or exchange admission criteria of the hosting Guangzhou member university.',
        zh: '达到在穗联盟接收高校相应学历或交流项目的入学与语言要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-hubei-government',
    slug: 'exp-prov-sw-hubei-government',
    name: {
      en: 'Hubei Provincial Government Scholarship for International Students',
      zh: '湖北省外国留学生奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-wuhan-university',
      'uni-huazhong-university-of-science-and-technology',
      'uni-central-china-normal-university',
      'uni-wuhan-university-of-technology',
      'uni-china-university-of-geosciences-wuhan',
      'uni-huazhong-agricultural-university',
      'uni-zhongnan-university-of-economics-and-law',
      'uni-hubei-university',
      'uni-wuhan-university-of-science-and-technology',
      'uni-yangtze-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://en.whu.edu.cn/',
    summary: {
      en: 'Hubei Provincial Education Department project-based scholarship allocated across Hubei host universities to offset tuition or living expenses, with typical annual tiers around CNY 10,000 (Bachelor), CNY 15,000 (Master), and CNY 20,000 (PhD).',
      zh: '湖北省教育厅按项目立项并下达至省内各高校统筹评选的省级奖学金，主要用于减免学费或定额补助，常规参考标准约为本科 10,000 元/年、硕士 15,000 元/年、博士 20,000 元/年。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to or studying full-time in degree or eligible language programs at Hubei universities.',
        zh: '被湖北省内高校录取或在读的非中国籍全日制学历生及符合条件进修生。',
      },
      {
        en: 'Evaluated annually by each host university’s international college based on academic merit and provincial quota.',
        zh: '由各在鄂高校国际教育学院根据省厅核定名额与学业成绩组织年度评审。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-sichuan-government',
    slug: 'exp-prov-sw-sichuan-government',
    name: {
      en: 'Sichuan Provincial Government Scholarship for International Students',
      zh: '四川省政府外国留学生奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-sichuan-university',
      'uni-university-of-electronic-science-and-technology-of-china',
      'uni-southwestern-university-of-finance-and-economics',
      'uni-southwest-jiaotong-university',
      'uni-sichuan-agricultural-university',
      'uni-sichuan-normal-university',
      'uni-chengdu-university-of-traditional-chinese-medicine',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://en.scu.edu.cn/',
    summary: {
      en: 'Provincial government scholarship supporting international students across Sichuan universities: CNY 30,000/yr for Doctoral, CNY 25,000/yr for Master’s, CNY 20,000/yr for Bachelor’s, and CNY 10,000/yr for long-term language students.',
      zh: '由四川省财政与教育厅设立的省级奖学金，标准为博士生 30,000 元/年、硕士生 25,000 元/年、本科生 20,000 元/年、长期汉语言进修生 10,000 元/年。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens studying or applying to full-time degree or long-term Chinese programs in Sichuan.',
        zh: '在四川省内高校攻读全日制学位或长期进修汉语的非中国籍公民。',
      },
      {
        en: 'Must not simultaneously hold CSC or other Chinese government scholarships; subject to annual academic review.',
        zh: '不得同时享受其他中国政府奖学金；须通过所在高校组织的年度考评方可续奖。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-chengdu-belt-and-road',
    slug: 'exp-prov-sw-chengdu-belt-and-road',
    name: {
      en: 'Chengdu Municipal Belt and Road Government Scholarship',
      zh: '成都市“一带一路”留学生政府奖学金',
    },
    providerType: 'city',
    universityIds: [
      'uni-sichuan-university',
      'uni-university-of-electronic-science-and-technology-of-china',
      'uni-southwestern-university-of-finance-and-economics',
      'uni-southwest-jiaotong-university',
      'uni-sichuan-agricultural-university',
      'uni-sichuan-normal-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://en.uestc.edu.cn/',
    summary: {
      en: 'Chengdu municipal award for citizens of Belt and Road partner countries studying at Chengdu universities, offering CNY 30,000/yr (PhD), CNY 25,000/yr (Master), CNY 20,000/yr (Bachelor), and CNY 1,000/mo (up to 10 mos) for language study.',
      zh: '成都市人民政府面向“一带一路”沿线国家在蓉留学生设立的市级奖学金：博士 30,000 元/年、硕士 25,000 元/年、本科 20,000 元/年、非学历语言生 1,000 元/月（上限 1 万元）。',
    },
    eligibility: [
      {
        en: 'Passport holders of Belt and Road partner countries admitted to or studying at eligible Chengdu universities.',
        zh: '持有“一带一路”共建国家有效护照并在成都市指定高校就读的非中国籍学生。',
      },
      {
        en: 'Cannot be combined with CSC or Sichuan Provincial Government scholarships.',
        zh: '不得与国家政府奖学金、四川省政府奖学金等同类专项政府奖学金兼得。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-chongqing-mayor',
    slug: 'exp-prov-sw-chongqing-mayor',
    name: {
      en: 'Chongqing Municipal Government Mayor Scholarship',
      zh: '重庆市人民政府外国留学生市长奖学金',
    },
    providerType: 'city',
    universityIds: [
      'uni-chongqing-university',
      'uni-southwest-university',
      'uni-chongqing-medical-university',
      'uni-chongqing-university-of-posts-and-telecommunications',
      'uni-chongqing-normal-university',
      'uni-sichuan-fine-arts-institute',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://english.cqu.edu.cn/',
    summary: {
      en: 'Chongqing’s flagship municipal scholarship providing annual living/study grants of CNY 35,000 (PhD), CNY 30,000 (Master), and CNY 25,000 (Bachelor), with select host universities additionally pairing tuition waivers.',
      zh: '重庆市标志性市级政府奖学金，按学历层次每年资助博士 35,000 元、硕士 30,000 元、本科 25,000 元；部分在渝高校还配套减免学费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to or enrolled in full-time Bachelor’s, Master’s, or PhD programs in Chongqing.',
        zh: '在重庆市高校全日制攻读本硕博学位的非中国籍国际学生。',
      },
      {
        en: 'Subject to annual academic review to retain funding across standard degree duration.',
        zh: '资助期限与正常学制一致，须通过学校每年组织的奖学金年度评审。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-shaanxi-sanqin',
    slug: 'exp-prov-sw-shaanxi-sanqin',
    name: {
      en: 'Shaanxi Provincial Sanqin International Student Scholarship',
      zh: '陕西省“三秦”外国留学生奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-xian-jiaotong-university',
      'uni-northwestern-polytechnical-university',
      'uni-xidian-university',
      'uni-northwest-a-and-f-university',
      'uni-shaanxi-normal-university',
      'uni-changan-university',
      'uni-northwest-university',
      'uni-xian-international-studies-university',
      'uni-northwest-university-of-political-science-and-law',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.nwu.edu.cn/',
    summary: {
      en: 'Shaanxi Provincial Government merit award for outstanding self-funded international degree students at Shaanxi universities: Class A (PhD) CNY 25,000/yr, Class B (Master) CNY 20,000/yr, Class C (Bachelor) CNY 13,000/yr.',
      zh: '陕西省面向省内高校品学兼优自费外国学历留学生的省级奖励：A 类博士每年 25,000 元、B 类硕士每年 20,000 元、C 类本科每年 13,000 元。',
    },
    eligibility: [
      {
        en: 'Self-funded non-Chinese citizens enrolled full-time in Bachelor’s, Master’s, or PhD degrees at Shaanxi universities.',
        zh: '在陕西省高校全日制攻读本硕博学位的优秀自费非中国籍留学生。',
      },
      {
        en: 'Evaluated annually per host university rules (typically requiring ≥1 year study or outstanding admission merit).',
        zh: '每年评选一次，具体参评年级与成绩要求以各在陕高校当年通知为准。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-xian-belt-and-road',
    slug: 'exp-prov-sw-xian-belt-and-road',
    name: {
      en: 'Xi’an Municipal Belt and Road International Student Scholarship',
      zh: '西安市“一带一路”外国留学生奖学金',
    },
    providerType: 'city',
    universityIds: [
      'uni-xian-jiaotong-university',
      'uni-northwestern-polytechnical-university',
      'uni-xidian-university',
      'uni-shaanxi-normal-university',
      'uni-changan-university',
      'uni-northwest-university',
      'uni-xian-university-of-technology',
      'uni-xian-international-studies-university',
      'uni-northwest-university-of-political-science-and-law',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://en.nwpu.edu.cn/',
    summary: {
      en: 'Xi’an Municipal Government scholarship for Belt and Road partner-country students at Xi’an universities, providing CNY 25,000/yr (PhD), CNY 20,000/yr (Master), CNY 15,000/yr (Bachelor), or CNY 1,000/mo (up to 10 mos) for Chinese language study.',
      zh: '西安市政府设立的“一带一路”共建国家来华留学专项奖学金：博士 25,000 元/年、硕士 20,000 元/年、本科 15,000 元/年、汉语进修生 1,000 元/月（最多 10 个月）。',
    },
    eligibility: [
      {
        en: 'Citizens of Belt and Road partner countries admitted to eligible degree or long-term language programs in Xi’an.',
        zh: '被西安市属或驻市高校录取的“一带一路”共建国家非中国籍学历生或进修生。',
      },
      {
        en: 'Primarily supports first-year study with annual merit review; cannot overlap with other Chinese gov scholarships.',
        zh: '重点资助首学年学习并实行逐年复评；不得兼得其他中国政府奖学金。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-guangxi-asean',
    slug: 'exp-prov-sw-guangxi-asean',
    name: {
      en: 'Guangxi Government Scholarship for ASEAN Students',
      zh: '广西政府东盟国家留学生奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-guangxi-university',
      'uni-guangxi-normal-university',
      'uni-guangxi-medical-university',
      'uni-guangxi-university-of-chinese-medicine',
      'uni-guangxi-minzu-university',
      'uni-guilin-medical-university',
      'uni-guilin-university-of-electronic-technology',
      'uni-guilin-university-of-technology',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 2000,
    },
    deadline: null,
    applicationUrl: 'https://gjxy.gxu.edu.cn/gjxy_en/',
    summary: {
      en: 'Full provincial scholarship by the Guangxi Zhuang Autonomous Region Government for ASEAN students, covering tuition, registration fee, on-campus housing, comprehensive medical insurance, and monthly living stipends of CNY 1,000 (Bachelor), CNY 1,500 (Master), and CNY 2,000 (PhD).',
      zh: '广西壮族自治区政府设立的全额专项奖学金，面向东盟十国来桂留学生，免除注册费、学费与校内住宿费，提供综合医疗保险及生活费（本科 1,000 元/月、硕士 1,500 元/月、博士 2,000 元/月）。',
    },
    eligibility: [
      {
        en: 'Citizens of ASEAN member states in good health, meeting degree age and academic entry requirements at Guangxi universities.',
        zh: '持东盟十国有效护照、身体健康且符合广西接收高校学历与年龄要求的申请人。',
      },
      {
        en: 'Cannot be held concurrently with CSC or other Chinese government scholarships.',
        zh: '未同时获得中国政府奖学金或其他国家级奖学金资助。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-yunnan-government',
    slug: 'exp-prov-sw-yunnan-government',
    name: {
      en: 'Yunnan Provincial Government Scholarship for International Students',
      zh: '云南省政府外国留学生奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-yunnan-university',
      'uni-kunming-medical-university',
      'uni-yunnan-normal-university',
      'uni-kunming-university-of-science-and-technology',
      'uni-yunnan-university-of-finance-and-economics',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.ynu.edu.cn/',
    summary: {
      en: 'Full Yunnan Provincial Government award covering tuition, campus accommodation, comprehensive insurance, and living support (typical integrated provincial benchmarks around CNY 35,000/yr BA, CNY 40,000/yr MA, CNY 45,000/yr PhD), with emphasis on neighboring countries.',
      zh: '云南省政府设立的全额省级奖学金（重点面向周边国家），覆盖学费、校内住宿、来华综合保险及生活补助（省内常规综合年标准约本科 3.5 万元、硕士 4 万元、博士 4.5 万元）。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting age/degree criteria (typically <25 BA, <35 MA, <40–45 PhD) and HSK 4+ for Chinese-taught tracks.',
        zh: '符合相应学历年龄要求（通常本科<25、硕士<35、博士<40–45）的非中国籍公民，中文授课专业多要求 HSK4 级 180 分以上。',
      },
      {
        en: 'Must pass annual academic review each spring to retain funding.',
        zh: '实行年度综合评审制度，每年春季考评合格方可继续享受下一学年资助。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-hunan-government',
    slug: 'exp-prov-sw-hunan-government',
    name: {
      en: 'Hunan Provincial Government Scholarship for International Students',
      zh: '湖南省来华留学生奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-central-south-university',
      'uni-hunan-university',
      'uni-hunan-normal-university',
      'uni-xiangtan-university',
      'uni-changsha-university-of-science-and-technology',
      'uni-hunan-university-of-technology-and-business',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://intl.csu.edu.cn/index.htm',
    summary: {
      en: 'Hunan Provincial Government scholarship supporting full-time international students in Hunan universities with annual grants of CNY 25,000 (PhD), CNY 20,000 (Master), and CNY 15,000 (Bachelor or Belt & Road language study).',
      zh: '湖南省人民政府出资设立的省级国际学生奖学金，由省教育厅分配至各在湘高校评审发放，标准为博士 25,000 元/年、硕士 20,000 元/年、本科及语言进修生 15,000 元/年。',
    },
    eligibility: [
      {
        en: 'Non-Chinese full-time students admitted to or enrolled in eligible Hunan universities.',
        zh: '在湖南省内高校全日制学习的非中国籍国际学生。',
      },
      {
        en: 'Applicants already funded by CSC or CLEC (ICLT) awards are ineligible for duplicate Hunan provincial awards.',
        zh: '当年已获中国政府奖学金或国际中文教师奖学金等国家级资助者不可兼得。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-henan-government',
    slug: 'exp-prov-sw-henan-government',
    name: {
      en: 'Henan Provincial Government Scholarship for International Students',
      zh: '河南省外国留学生政府奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-zhengzhou-university',
      'uni-henan-university',
      'uni-henan-university-of-technology',
      'uni-henan-normal-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://international.zzu.edu.cn/',
    summary: {
      en: 'Henan Provincial Government scholarship providing CNY 40,000/yr (PhD), CNY 30,000/yr (Master), CNY 15,000/yr (Bachelor), and CNY 5,000/semester (visiting scholars), coordinated by host universities toward tuition, housing, and living costs.',
      zh: '河南省政府设立的省级奖学金，标准为博士 40,000 元/年、硕士 30,000 元/年、本科 15,000 元/年、进修生 5,000 元/学期，由接收高校统筹用于学费、住宿与生活费补助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to full-time degree or visiting tracks at designated Henan universities.',
        zh: '被河南省指定接收高校录取的非中国籍全日制学历生或进修生。',
      },
      {
        en: 'Excludes holders of CSC, CLEC, or other government/corporate full scholarships.',
        zh: '已获中国政府奖学金、国际中文教师奖学金等其他政府或企业全额资助者不得同时申请。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-hainan-government',
    slug: 'exp-prov-sw-hainan-government',
    name: {
      en: 'Hainan Provincial Government Scholarship for International Students',
      zh: '海南省政府国际学生奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-hainan-university',
      'uni-hainan-medical-university',
      'uni-hainan-normal-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://sie.hainanu.edu.cn/',
    summary: {
      en: 'Hainan Provincial Government award offsetting registration, tuition, basic textbooks, and comprehensive insurance up to annual degree caps of CNY 20,000/yr (Bachelor), CNY 23,000/yr (Master), and CNY 25,000/yr (PhD).',
      zh: '海南省教育厅与财政厅联合设立的省级奖学金，标准为本科 20,000 元/年、硕士 23,000 元/年、博士 25,000 元/年，主要用于冲抵注册费、学费、基本教材费及综合保险费等。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to full-time Bachelor’s, Master’s, or PhD programs at Hainan universities.',
        zh: '被海南省内高校全日制本硕博专业录取的非中国籍国际学生。',
      },
      {
        en: 'Requires good academic performance and compliance with Hainan provincial annual review.',
        zh: '学业表现良好，并须参加海南省及接收高校组织的年度评审。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-gansu-silk-road',
    slug: 'exp-prov-sw-gansu-silk-road',
    name: {
      en: 'Gansu Provincial Government Silk Road Scholarship',
      zh: '甘肃省政府丝绸之路专项奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-lanzhou-university',
      'uni-northwest-normal-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: false,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://apply.lzu.edu.cn/en/site/login',
    summary: {
      en: 'Gansu Provincial Government Belt and Road scholarship offering Full (tuition + dorm waiver plus CNY 1,500/mo BA/MA or CNY 3,500/mo PhD living stipend) and Partial (50% tuition & dorm waiver plus CNY 12,000/yr stipend) tiers.',
      zh: '甘肃省人民政府面向“一带一路”沿线国家学生设立的省级专项奖学金：全奖免学费与校内住宿费并按月发生活费（本硕 1,500 元/月、博士 3,500 元/月）；部分奖减免 50% 学宿费并资助 12,000 元/年。',
    },
    eligibility: [
      {
        en: 'Citizens of Belt and Road partner countries admitted to Bachelor’s, Master’s, or PhD programs at Gansu universities.',
        zh: '被甘肃省内承办高校录取的“一带一路”沿线国家非中国籍本硕博学生。',
      },
      {
        en: 'Meets host university age, degree, and HSK/English language entry thresholds.',
        zh: '满足接收高校规定的年龄、学历及汉语/英语水平准入条件。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-xinjiang-government',
    slug: 'exp-prov-sw-xinjiang-government',
    name: {
      en: 'Xinjiang Uyghur Autonomous Region Government Scholarship for International Students',
      zh: '新疆维吾尔自治区人民政府接收周边国家留学生奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-xinjiang-university',
      'uni-shihezi-university',
      'uni-xinjiang-agricultural-university',
      'uni-xinjiang-normal-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 1500,
    },
    deadline: null,
    applicationUrl: 'https://www.xju.edu.cn/',
    summary: {
      en: 'Full regional government scholarship for students from neighboring countries studying in Xinjiang: covers registration, tuition, campus dormitory, comprehensive insurance, plus monthly stipends of CNY 1,000 (BA), CNY 1,220 (MA), and CNY 1,500 (PhD) for 10 mos/yr.',
      zh: '新疆维吾尔自治区政府面向周边国家来疆留学生设立的全额奖学金，免交注册费、学费与校内住宿费，免费提供综合医疗保险，并按每年 10 个月发放生活补助（本科 1,000 元/月、硕士 1,220 元/月、博士 1,500 元/月）。',
    },
    eligibility: [
      {
        en: 'Citizens of China’s neighboring countries (Central/South Asia etc.), including Confucius Institute or partner-school nominees, under age limits (<25 BA, <35 MA, <45 PhD).',
        zh: '中亚、南亚等周边国家公民（含孔子学院及友好院校优秀学员），符合学历年龄要求（本科<25、硕士<35、博士<45）。',
      },
      {
        en: 'Cannot be held concurrently with other Chinese government scholarships.',
        zh: '不得同时享受其他中国政府各类奖学金。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-guizhou-government',
    slug: 'exp-prov-sw-guizhou-government',
    name: {
      en: 'Guizhou Provincial Government Scholarship for International Students',
      zh: '贵州省外国留学生奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-guizhou-university',
      'uni-guizhou-normal-university',
      'uni-guizhou-medical-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.gzu.edu.cn/',
    summary: {
      en: 'Guizhou Provincial Government scholarship supporting international students in Guizhou through standard annual degree grants (CNY 10,000 BA / CNY 15,000 MA / CNY 20,000 PhD; ASEAN special CNY 8,000) and designated full-tuition/dorm provincial tracks.',
      zh: '贵州省政府设立的省级奖学金，涵盖常规分学历定额资助（本科 10,000 元/年、硕士 15,000 元/年、博士 20,000 元/年，及东盟专项 8,000 元/人）与指定高校全额（免学费+住宿+保险+生活费）项目通道。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to or studying in degree or ASEAN exchange tracks at Guizhou universities.',
        zh: '被贵州省内高校录取或在读的非中国籍学历生及东盟国家交流专项学生。',
      },
      {
        en: 'Strong academic standing and compliance with annual Guizhou provincial review.',
        zh: '学业优良并须通过贵州省教育厅及所在高校组织的年度考评。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-prov-sw-ningxia-government',
    slug: 'exp-prov-sw-ningxia-government',
    name: {
      en: 'Ningxia Hui Autonomous Region Government Scholarship for International Students',
      zh: '宁夏回族自治区政府来华留学奖学金',
    },
    providerType: 'province',
    universityIds: [
      'uni-ningxia-university',
      'uni-ningxia-medical-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.nxu.edu.cn/',
    summary: {
      en: 'Ningxia Autonomous Region Government scholarship supporting international degree students at Ningxia University and Ningxia Medical University with tuition, campus dorm, insurance waivers, and tiered monthly living stipends.',
      zh: '宁夏回族自治区政府设立的地方政府奖学金，支持在宁夏大学、宁夏医科大学等高校攻读学位的国际学生，通常涵盖学费、校内住宿费、综合医保减免及分学历月生活补助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to full-time Bachelor’s, Master’s, or PhD programs at designated Ningxia universities.',
        zh: '被宁夏回族自治区指定高校全日制本硕博项目录取的非中国籍公民。',
      },
      {
        en: 'Cannot be combined with CSC or other Chinese government full scholarships.',
        zh: '不得与中国政府奖学金等其他国家级全额奖学金重复享受。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
]
