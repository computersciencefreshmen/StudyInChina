import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

/**
 * Slice 4: University scholarships (sorted alphabetically, indices 0..46 of 141)
 * plus 16 flagship C9 League institutional scholarship additions (`exp-uni-c9-*`).
 *
 * Honesty note: Exact 2027 ISO cutoffs are set only when explicitly confirmed on
 * official `.edu.cn` pages; otherwise `deadline2027` / `deadline` remain `null`
 * with honest `cycleWindowHint` guidance.
 */
export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  // 0
  'beihang-university-scholarship-32bc0302f99da815941a2e1b': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'ICLT: Full tuition + Dorm + ¥2,500/mo + Insurance',
      zh: 'ICLT：免学费 + 校内宿舍 + ¥2,500/月 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Jul intake ref: Apr 15 · Sept intake ref: May 15',
      zh: '7 月入学参考 4 月中旬截止 · 9 月入学约 5 月中旬',
    },
    degreeScope: {
      en: '1-Semester / 1-Year Chinese Language (ICLT)',
      zh: '一学期 / 一学年中文进修（北航 ICLT）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 (in-service teachers to 45)',
      zh: '16–35 周岁非中国籍公民（在职中文教师可放宽至 45 岁）',
    },
    officialSourceUrl: 'https://is.buaa.edu.cn/info/1040/1363.htm',
    missingFieldsNote: {
      en: 'Exact 2027 July/September intake closing dates to confirm on is.buaa.edu.cn',
      zh: '2027 年 7 月与 9 月入学精确截止日待北航官网更新确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 1
  'beijing-institute-of-petrochemical-technology-scholarship-f06adf4b8d75c57af778074b': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tuition offset benchmark (¥16,000+/yr base fee reference)',
      zh: '学费减免资助（基准语言学费 ¥16,000/年参考）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Spring & Fall semester cycle (prior notice ref: early Apr)',
      zh: '春/秋两季奖学金周期（往期通知参考 4 月初）',
    },
    degreeScope: {
      en: 'Chinese Language / Bachelor',
      zh: '汉语进修 / 本科学历生',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants admitted to BIPT',
      zh: '报考北京石油化工学院的非中国籍学生',
    },
    officialSourceUrl: 'https://www.bipt.edu.cn/pub/gjjl/gg/6ae59c2994f14fec8828e3cc0ae496c4.htm',
    missingFieldsNote: {
      en: 'Detailed tier percentage, insurance terms & 2027 cutoff posted via attachment 1',
      zh: '各等次资助比例、保险说明与 2027 截止日见官网附件 1',
    },
    verifiedAt: '2026-12-19',
  },
  // 2
  'gap-breadth-sch-jnmc-university-international': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'University-level international student award (amount per annual guide)',
      zh: '校级国际学生奖学金（具体额度以当年官方简章为准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/summer admissions window (verify 2027 PDF guide)',
      zh: '年度春季/夏季招生周期（请核实 2027 简章 PDF）',
    },
    degreeScope: {
      en: 'Bachelor / Master (verify eligible tracks)',
      zh: '本科 / 硕士（具体适用项目以简章为准）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Jining Medical University',
      zh: '报考济宁医学院的非中国籍申请者',
    },
    officialSourceUrl: 'https://gjjyxy.jnmc.edu.cn/_upload/article/files/15/9f/3eb11e1e4b838ed918844868957c/a09ea7f0-c3b1-40d8-9316-ec987c854c05.pdf',
    missingFieldsNote: {
      en: 'Official guide confirms award existence; exact tuition waiver, stipend & 2027 deadline not published in structured text',
      zh: '官方简章确认设有校级奖学金；具体学费减免、生活费与 2027 截止日期未公开结构化说明',
    },
    verifiedAt: '2026-12-19',
  },
  // 3
  'gap-breadth-sch-sdjzu-university': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Outstanding freshmen: full waiver · Eligible freshmen: 50% waiver',
      zh: '优秀新生全额奖学金 · 其他符合条件录取新生半额奖学金',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual freshman intake evaluation (verify 2027 cutoff)',
      zh: '年度新生入学评审（以 2027 招生截止为准）',
    },
    degreeScope: {
      en: 'Incoming Degree Freshmen',
      zh: '来华学历新生',
    },
    nationalityScope: {
      en: 'Non-Chinese freshmen admitted to Shandong Jianzhu University',
      zh: '被山东建筑大学录取的非中国籍学历新生',
    },
    officialSourceUrl: 'https://www.sdjzu.edu.cn/english/International_Admissions/Academic_Education/Scholarship_policy.htm',
    missingFieldsNote: {
      en: 'Accommodation, insurance & exact 2027 closing date not specified on policy page',
      zh: '住宿、保险及 2027 具体截止日以当年通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 4
  'gap-breadth-sch-tju-growth-steel-indonesia-2026': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Corporate-sponsored Indonesia-track award (amounts per annual TJU notice)',
      zh: '企业专项印尼籍奖学金（资助明细以天津大学年度公告为准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior 2026 cycle closed May 31 (verify 2027 renewal)',
      zh: '上届 2026 周期截止 5 月 31 日（核实 2027 是否续设）',
    },
    degreeScope: {
      en: 'Bachelor / Master',
      zh: '本科 / 硕士',
    },
    nationalityScope: {
      en: 'Indonesian citizens only',
      zh: '仅限印度尼西亚籍公民',
    },
    officialSourceUrl: 'https://sie.tju.edu.cn/en/jxj/OtherScholarships/202604/t20260416_324601.html',
    missingFieldsNote: {
      en: '2026 notice is expired; confirm whether 2027 renewal & exact funding terms open on sie.tju.edu.cn',
      zh: '2026 届公告已过期；2027 是否续设及具体金额需在天大留办官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  // 5
  'gap-breadth-sch-xzhmu-president-graduate-fund': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Graduate President’s Fund (per 2025 revised management rules)',
      zh: '研究生校长基金奖学金（按 2025 修订管理办法执行）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual graduate evaluation (verify 2027 calendar on portal)',
      zh: '年度研究生评审周期（请核实 2027 申报通知）',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'International graduate students at Xuzhou Medical University',
      zh: '徐州医科大学国际研究生',
    },
    officialSourceUrl: 'https://gjjy.xzhmu.edu.cn/jxj/xxjxj.htm',
    missingFieldsNote: {
      en: 'Exact RMB stipend, tuition coverage & 2027 deadline not stated on scholarship index',
      zh: '官网索引页未直接列出具体金额、减免比例与 2027 截止日',
    },
    verifiedAt: '2026-12-19',
  },
  // 6
  'gap-clw-sw-gzhu-belt-road-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'University Belt & Road track (award terms per annual GZHU call)',
      zh: '校级“一带一路”专项（资助标准以当年招生通知为准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admissions cycle (verify 2027 window on gjjyxy.gzhu.edu.cn)',
      zh: '年度招生周期（请在广州大学国际教育学院官网核实 2027 窗口）',
    },
    degreeScope: {
      en: 'Degree programs (verify eligible levels)',
      zh: '学历项目（具体层次以当年简章为准）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens (Belt & Road partner focus)',
      zh: '非中国籍公民（重点面向“一带一路”共建国家）',
    },
    officialSourceUrl: 'https://www.gzhu.edu.cn/rcpy1.htm',
    missingFieldsNote: {
      en: 'Official summary page confirms program route only; stipend, dorm & 2027 deadline unannounced',
      zh: '官方页面仅确认设有该项目；生活费、住宿与 2027 截止日未公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 7
  'gap-clw-sw-swu-iclt-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'ICLT std: Tuition + Dorm + Ins. + ¥2,500 (lang/BA) / ¥3,000 (MA)/mo',
      zh: 'ICLT 标准：免学费住宿与医保 + 研修/本科 ¥2,500 / 硕士 ¥3,000/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC annual batches: Spring ~Oct 31 · Fall ~May 15',
      zh: 'CLEC 年度批次：春季约 10 月 31 日 · 秋季约 5 月 15 日',
    },
    degreeScope: {
      en: 'Chinese Language / MTCSOL / Bachelor',
      zh: '中文研修 / 国际中文教育硕士 / 本科',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK & age rules (16–35; teachers to 45)',
      zh: '符合 CLEC HSK 与年龄要求的非中国籍学生（16–35 岁；在职教师可至 45 岁）',
    },
    officialSourceUrl: 'https://gjxy.swu.edu.cn/jxj/gjzwjsjxj.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 intake batch dates and exact SWU tracks on gjxy.swu.edu.cn',
      zh: '2027 批次截止日期及西南大学接收专业以学院最新通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 8
  'gap-clw-sw-sysu-international-student-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition waiver confirmed on SYSU 2026 page (tier stipends vary)',
      zh: '官网确认覆盖全额学费（各等次生活津贴按当期标准执行）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual SYSU admissions cycle (typically Nov–Apr; verify 2027)',
      zh: '中山大学年度申报周期（一般 11 月至次年 4 月；请核实 2027）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Sun Yat-sen University',
      zh: '报考中山大学的非中国籍申请者',
    },
    officialSourceUrl: 'https://iso.sysu.edu.cn/en/application/scholarship/1420586.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 deadline, accommodation & stipend schedule on iso.sysu.edu.cn',
      zh: '2027 截止日、住宿及生活费档位需在中山大学留学生办公室官网确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 9
  'gap-local-gxmu-president-freshmen-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Auto-ranked post-enrollment award (amount not published in guide)',
      zh: '入学后自动参评排名（当前公开简章未列出具体金额）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'No separate application; ranked after enrollment each intake',
      zh: '无需单独申报，自费本科新生入学后自动纳入评审',
    },
    degreeScope: {
      en: 'Bachelor (Self-funded Incoming Freshmen)',
      zh: '本科（自费国际新生）',
    },
    nationalityScope: {
      en: 'Admitted self-funded non-Chinese undergraduate freshmen at GXMU',
      zh: '被广西医科大学录取的自费非中国籍本科新生',
    },
    officialSourceUrl: 'https://gjy.gxmu.edu.cn/en/NN/Notice/t224270.html',
    missingFieldsNote: {
      en: 'Exact award amount, tuition waiver share & 2027 admission cutoff not disclosed in verified notice',
      zh: '具体奖励金额、学费减免比例与 2027 招生截止日未公开',
    },
    verifiedAt: '2026-12-19',
  },
  // 10
  'gap-local-kmmu-academic-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Three merit tiers for continuing students (amounts in annual PDF)',
      zh: '面向在校生设三等学业奖学金（具体金额见官方 PDF）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual academic evaluation for continuing students',
      zh: '面向在校学历生按学年评审',
    },
    degreeScope: {
      en: 'Bachelor (EN/ZH) / Master / Doctorate (Continuing)',
      zh: '本科（中/英文授课）/ 硕士 / 博士（在校生）',
    },
    nationalityScope: {
      en: 'Continuing non-Chinese degree students at Kunming Medical University',
      zh: '昆明医科大学在读非中国籍学历生',
    },
    officialSourceUrl: 'https://www.kmmc.cn/upload/20251120/2025112011480439.pdf',
    missingFieldsNote: {
      en: 'Confirm tier RMB values & 2027 evaluation cutoff in latest KMMU handbook',
      zh: '各等次人民币金额及 2027 评审时间请查阅昆医最新简章',
    },
    verifiedAt: '2026-12-19',
  },
  // 11
  'gap-local-kmmu-freshmen-aid': {
    tuition: 'none',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Monthly living aid for 10 mos/yr (tuition must be paid in full)',
      zh: '按每年 10 个月发放生活助学金（须全额缴纳学费）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 intake guide reference (verify 2027 aid schedule)',
      zh: '2026 级新生简章参考（核实 2027 助学金标准）',
    },
    degreeScope: {
      en: 'Incoming Degree Freshmen (tiered by study type)',
      zh: '来华学历新生（按学习层次分档）',
    },
    nationalityScope: {
      en: 'Self-funded non-Chinese incoming freshmen paying full tuition at KMMU',
      zh: '在昆明医科大学全额缴纳学费的非中国籍新生',
    },
    officialSourceUrl: 'https://www.kmmc.cn/upload/20251120/2025112011480439.pdf',
    missingFieldsNote: {
      en: 'Exact per-level monthly RMB figures reside inside the official PDF attachment',
      zh: '各学历层次每月具体金额见官方 PDF 简章',
    },
    verifiedAt: '2026-12-19',
  },
  // 12
  'gap-local-strong-cqnu-president-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CQNU President Scholarship (funding schedule per official notice)',
      zh: '重庆师范大学校长奖学金（资助标准以官方通知为准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/summer window (verify 2027 dates)',
      zh: '年度春季/夏季申报窗口（核实 2027 日期）',
    },
    degreeScope: {
      en: 'International degree applicants (verify level scope)',
      zh: '国际学历申请者（具体层次以简章为准）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Chongqing Normal University',
      zh: '报考重庆师范大学的非中国籍学生',
    },
    officialSourceUrl: 'https://international.cqnu.edu.cn/ywb/info/1356/1313.htm',
    missingFieldsNote: {
      en: 'Tuition waiver, stipend & 2027 deadline not published in structured data',
      zh: '学费减免、生活补助与 2027 截止日尚未结构化公开',
    },
    verifiedAt: '2026-12-19',
  },
  // 13
  'gap-local-strong-just-university-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'JUST institutional award (amounts per annual admission guide)',
      zh: '江苏科技大学校级奖学金（具体金额以当年招生简章为准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admissions cycle (2026 guide posted Apr 2026; verify 2027)',
      zh: '年度招生周期（2026 指南发布于 4 月；请核实 2027）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (verify per track)',
      zh: '本科 / 硕士 / 博士（按简章项目核对）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to JUST',
      zh: '报考江苏科技大学的非中国籍申请者',
    },
    officialSourceUrl: 'https://admission.just.edu.cn/admissionen/2026/0409/c10152a372095/page.htm',
    missingFieldsNote: {
      en: 'Exact RMB amounts, dorm coverage & 2027 cutoff not published in structured guide',
      zh: '具体金额、住宿覆盖与 2027 截止日待官网新通知确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 14
  'gap-local-strong-kust-scholarship-information': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'KUST international student award tiers (per annual notice)',
      zh: '昆明理工大学校级国际学生奖学金（按当期通知核定）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admissions evaluation (verify 2027 dates on gjxy.kust.edu.cn)',
      zh: '年度招生评审（请在昆工国际学院官网核实 2027 日期）',
    },
    degreeScope: {
      en: 'International degree applicants',
      zh: '国际学历项目申请者',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to KUST',
      zh: '报考昆明理工大学的非中国籍学生',
    },
    officialSourceUrl: 'https://gjxy.kust.edu.cn/info/1337/1671.htm',
    missingFieldsNote: {
      en: 'Exact award variants, stipend & 2027 deadline not published in accessible summary',
      zh: '具体奖项细类、生活费与 2027 截止日期未在公开摘要中披露',
    },
    verifiedAt: '2026-12-19',
  },
  // 15
  'gap-local-strong-yzu-university-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'YZU international student scholarship (tiers per annual notice)',
      zh: '扬州大学国际学生奖学金（等次与金额以当年通知为准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admissions cycle (verify 2027 closing date on coe.yzu.edu.cn)',
      zh: '年度招生申报周期（请在扬州大学海外教育学院核实 2027 截止日）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Yangzhou University',
      zh: '报考扬州大学的非中国籍学生',
    },
    officialSourceUrl: 'https://coe.yzu.edu.cn/en/info/1028/1252.htm',
    missingFieldsNote: {
      en: 'Verify exact tuition waiver share, living allowance & 2027 cutoff on portal',
      zh: '学费减免比例、生活费及 2027 截止日期需在官网确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 16
  'gap-local-zjgsu-general-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Percentage-based tuition waiver tiers (new & continuing degree students)',
      zh: '按学费比例分档减免（面向新生及在校学历生）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Recommended apply before May 1 (2026 bulletin ref; verify 2027)',
      zh: '参考 2026 公告建议 5 月 1 日前申请（核实 2027 日期）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Types A/B/C)',
      zh: '本科 / 硕士 / 博士（A/B/C 类资助）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree students admitted to ZJSU',
      zh: '被浙江工商大学录取的非中国籍学历生',
    },
    officialSourceUrl: 'https://sie.zjgsu.edu.cn/gjen/2023/1207/c2161a154003/page.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 application portal deadline & living stipend eligibility on sie.zjgsu.edu.cn',
      zh: '2027 申报截止日与生活补助政策请在浙商大国际教育学院官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  // 17
  'gap-mew-0805-scw-gdou-outstanding-new-students-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Outstanding freshman award (historical handbook structure; verify 2027)',
      zh: '优秀新生奖学金（参照官方手册结构，2027 标准待核实）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual freshman intake window (verify 2027 call on iod.gdou.edu.cn)',
      zh: '年度新生招生窗口（请在广东海洋大学国际处官网核实 2027 公告）',
    },
    degreeScope: {
      en: 'Incoming Degree Freshmen',
      zh: '来华学历新生',
    },
    nationalityScope: {
      en: 'Non-Chinese freshmen admitted to Guangdong Ocean University',
      zh: '被广东海洋大学录取的优秀非中国籍新生',
    },
    officialSourceUrl: 'https://iod.gdou.edu.cn/info/1190/2273.htm',
    missingFieldsNote: {
      en: 'Current-cycle funding amounts and 2027 deadline not yet confirmed from handbook',
      zh: '当期资助金额与 2027 截止日期尚未从最新简章确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 18
  'gap-mew-0805-scw-glut-belt-road-president-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'GUT Belt & Road President route (tier amounts per annual notice)',
      zh: '桂林理工大学“一带一路”校长奖学金（具体档位以当年简章为准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 guide active reference; verify 2027 portal cutoff',
      zh: '参考 2026 指南周期；2027 截止日期请以官网通知为准',
    },
    degreeScope: {
      en: 'International Degree Applicants',
      zh: '国际学历项目申请者',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens (Belt & Road partner countries prioritized)',
      zh: '非中国籍公民（优先面向“一带一路”共建国家）',
    },
    officialSourceUrl: 'https://gj.glut.edu.cn/info/1072/3787.htm',
    missingFieldsNote: {
      en: 'Exact tuition waiver, stipend & 2027 closing date not disclosed in structured summary',
      zh: '学费减免比例、月生活费及 2027 截止日未在摘要页披露',
    },
    verifiedAt: '2026-12-19',
  },
  // 19
  'gap-mew-0805-scw-scfai-president-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SCFAI President’s Award (cannot stack with Chongqing Mayor’s award)',
      zh: '川美校长奖学金（不可与重庆市长奖学金兼得）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior 2026 cycle closed (verify 2027 arts admissions window)',
      zh: '上届 2026 周期已关闭（请关注 2027 招生简章）',
    },
    degreeScope: {
      en: 'Bachelor / Master (Fine Arts & Design)',
      zh: '本科 / 硕士（美术与设计类）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants admitted to Sichuan Fine Arts Institute',
      zh: '报考四川美术学院的非中国籍学生',
    },
    officialSourceUrl: 'https://www.scfai.edu.cn/gjjl/info/1013/2402.htm',
    missingFieldsNote: {
      en: 'Funding appendix is gated by verification code; confirm RMB tiers directly with SCFAI',
      zh: '官方资助细则附件需验证码查看，请直接向川美国际处核实具体金额',
    },
    verifiedAt: '2026-12-19',
  },
  // 20
  'gap-mew-csw-fzu-university-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + Ins. (matches Fujian Gov std; annual review)',
      zh: '免学费 + 校内住宿 + 保险（参照福建省政府奖学金待遇，按年评审）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring admissions cycle (verify 2027 FZU cutoff)',
      zh: '年度春季招生评审周期（请核实 2027 福州大学截止日）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Fuzhou University',
      zh: '报考福州大学的非中国籍学生',
    },
    officialSourceUrl: 'https://oce.fzu.edu.cn/info/1025/7987.htm',
    missingFieldsNote: {
      en: 'Confirm monthly living allowance figure and exact 2027 closing date on oce.fzu.edu.cn',
      zh: '生活津贴月标准及 2027 具体截止日以福州大学海外教育学院最新通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 21
  'gap-mew-csw-gdufe-doctoral-academic-scholarship-2026': {
    tuition: 'none',
    stipendCnyPerMonth: 1833,
    stipendRangeNote: {
      en: '¥10,000/yr academic award + ¥12,000/yr supervisor allowance (¥22k/yr eq.)',
      zh: '学业奖学金 ¥10,000/年 + 导师科研补助 ¥12,000/年（合计约 ¥1,833/月折算）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'All enrolled doctoral students eligible (2026 guide ref; verify 2027)',
      zh: '面向所有录取国际博士生（参考 2026 简章，核实 2027 标准）',
    },
    degreeScope: {
      en: 'Doctorate (Incoming & Enrolled PhD)',
      zh: '博士研究生（全部录取国际博士生）',
    },
    nationalityScope: {
      en: 'Enrolled non-Chinese doctoral students at GDUFE',
      zh: '广东财经大学在读非中国籍博士研究生',
    },
    officialSourceUrl: 'https://fao.gdufe.edu.cn/2026/0228/c9112a233411/page.htm',
    missingFieldsNote: {
      en: 'Tuition waiver, dorm subsidy & exact 2027 doctoral admission deadline to verify on fao.gdufe.edu.cn',
      zh: '学费是否另行减免、住宿安排及 2027 博士申请截止日请核实官网',
    },
    verifiedAt: '2026-12-19',
  },
  // 22
  'gap-mew-csw-gxnu-university-postgraduate-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'GXNU postgraduate award (see official notice image table for exact tiers)',
      zh: '广西师大硕博校级奖学金（具体档位见官网公告图片表）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 notice published Mar 2026; verify 2027 spring window',
      zh: '2026 公告发布于 3 月；请核实 2027 春季申报窗口',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Guangxi Normal University',
      zh: '报考广西师范大学的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://english.gxnu.edu.cn/2026/0317/c4263a337727/page.htm',
    missingFieldsNote: {
      en: 'Funding table is published as an image on GXNU site; check original page directly for RMB figures',
      zh: '官网资助表为图片格式，请直接访问原链接核对各档金额',
    },
    verifiedAt: '2026-12-19',
  },
  // 23
  'gap-mew-csw-jufe-university-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'JUFE institutional scholarship directory (check annual notice for amounts)',
      zh: '江财校级国际学生奖学金目录（金额以当年通知为准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admissions cycle (verify 2027 dates on oesenglish.jxufe.edu.cn)',
      zh: '年度招生周期（请在江西财经大学海外教育学院英文网核实 2027 日期）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to JUFE',
      zh: '报考江西财经大学的非中国籍学生',
    },
    officialSourceUrl: 'https://oesenglish.jxufe.edu.cn/news-list-jufescholarsip.html',
    missingFieldsNote: {
      en: 'Exact tuition/stipend amounts and 2027 deadline not published in accessible text',
      zh: '具体学费减免、生活费及 2027 截止日未以文本形式披露',
    },
    verifiedAt: '2026-12-19',
  },
  // 24
  'gap-mew-csw-swjtu-presidential-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full: Tuition + Dorm + Monthly stipend + Ins. · Partial: selected components',
      zh: '全额档：免学费 + 宿舍 + 月生活费 + 医保 · 部分档：覆盖一项或多项',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior 2026 cycle closed Jun 1 (verify 2027 spring/summer cutoff)',
      zh: '上届 2026 周期截止 6 月 1 日（核实 2027 截止日）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese international degree applicants to SWJTU',
      zh: '报考西南交通大学的非中国籍学历申请人',
    },
    officialSourceUrl: 'https://sie.swjtu.edu.cn/info/1014/3042.htm',
    missingFieldsNote: {
      en: 'Confirm exact monthly RMB stipend per degree level & 2027 June deadline on sie.swjtu.edu.cn',
      zh: '分学历月生活费标准及 2027 具体截止日请在西南交大国际教育学院核实',
    },
    verifiedAt: '2026-12-19',
  },
  // 25
  'gap-mew-csw-xtu-belt-road-language-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition + On-campus dorm + Comprehensive insurance (language track)',
      zh: '免学费 + 校内宿舍 + 综合医保（汉语进修专项）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior 2026 cycle closed Mar 2026 (verify 2027 renewal)',
      zh: '上届 2026 周期已于 3 月截止（关注 2027 续设通知）',
    },
    degreeScope: {
      en: 'Chinese Language Non-Degree',
      zh: '汉语进修生（非学历）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from Belt & Road partner countries',
      zh: '“一带一路”共建国家非中国籍申请人',
    },
    officialSourceUrl: 'https://gjjlc.xtu.edu.cn/info/1024/2750.htm',
    missingFieldsNote: {
      en: 'Living stipend & 2027 intake opening dates not confirmed yet',
      zh: '是否另发生活补助及 2027 开放时间尚未确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 26
  'gap-mew-scws-cug-president-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Accommodation-waiver tiers published on CUG page (room-value based)',
      zh: '提供校内住宿减免（按学历层次与房型价值分档）',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admissions evaluation (verify 2027 window on eniec.cug.edu.cn)',
      zh: '年度招生评审周期（请核实 2027 申报通知）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese international degree applicants to CUG (Wuhan)',
      zh: '报考中国地质大学（武汉）的非中国籍学历申请人',
    },
    officialSourceUrl: 'https://eniec.cug.edu.cn/Scholarships/CUG_President_Scholarship.htm',
    missingFieldsNote: {
      en: 'Confirm whether tuition waiver/stipend apply alongside accommodation and 2027 cutoff date',
      zh: '学费与生活费是否同步减免以及 2027 截止日以官网最新简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 27
  'gap-mew-scws-cuit-university-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CUIT institutional scholarship (details inside official postgraduate PDF)',
      zh: '成都信息工程大学校级奖学金（详见官方研究生招生简章 PDF）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual postgraduate admissions cycle (verify 2027 PDF)',
      zh: '年度国际研究生招生周期（请核实 2027 简章 PDF）',
    },
    degreeScope: {
      en: 'Postgraduate (Master / verify Bachelor eligibility)',
      zh: '研究生（本科资格请核实简章）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to CUIT',
      zh: '报考成都信息工程大学的非中国籍学生',
    },
    officialSourceUrl: 'https://gjjl.cuit.edu.cn/__local/B/63/09/9593ECA72B1551BDAF3BE3A3CDC_C3F5B058_B8FA5.pdf',
    missingFieldsNote: {
      en: 'PDF content could not be parsed for exact RMB tiers or 2027 closing date',
      zh: 'PDF 附件未提取出具体人民币金额与 2027 截止日',
    },
    verifiedAt: '2026-12-19',
  },
  // 28
  'gap-mew-scws-gxmzu-international-student-scholarship-2025': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'University international student award (2025 directory ref; verify 2027)',
      zh: '校级来华留学生奖学金（参照 2025 目录；请核实 2027 标准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admissions cycle (verify 2027 call on gjjy.gxmzu.edu.cn)',
      zh: '年度招生评审周期（请在广西民族大学官网核实 2027 通知）',
    },
    degreeScope: {
      en: 'Degree / Language (verify per current call)',
      zh: '学历 / 语言进修（以当年简章为准）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Guangxi Minzu University',
      zh: '报考广西民族大学的非中国籍学生',
    },
    officialSourceUrl: 'https://gjjy.gxmzu.edu.cn/lxmd/zsxx.htm',
    missingFieldsNote: {
      en: 'Current funding breakdown and 2027 cutoff not published in accessible text',
      zh: '当期资助明细与 2027 截止日未以可读取文本发布',
    },
    verifiedAt: '2026-12-19',
  },
  // 29
  'gap-mew-scws-hzau-university-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full & partial tiers for international Master’s & PhD applicants',
      zh: '设全额与部分资助两档（面向国际硕士与博士生）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior 2026 window: Nov 1 – Feb 27 (verify 2027 exact cutoff)',
      zh: '参考 2026 周期：11 月 1 日 – 2 月 27 日（核实 2027 日期）',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to HZAU',
      zh: '报考华中农业大学的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://ic.hzau.edu.cn/ADMISSIONS1/SCHOLARSHIPS/Huazhong_Agricultural_University_Scholarship.htm',
    missingFieldsNote: {
      en: 'Confirm monthly stipend amount, dorm coverage & 2027 Feb deadline on ic.hzau.edu.cn',
      zh: '月生活费数额、住宿保障及 2027 年 2 月具体截止日请以官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 30
  'gap-mew-scws-ncu-president-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'NCU President Scholarship (current RMB amounts per annual guide)',
      zh: '南昌大学校长奖学金（具体金额以当年官方通知为准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admissions cycle (verify 2027 window on iec.ncu.edu.cn)',
      zh: '年度招生评审周期（请在南昌大学国际教育学院官网核实 2027 日期）',
    },
    degreeScope: {
      en: 'International Degree Applicants',
      zh: '国际学历项目申请人',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Nanchang University',
      zh: '报考南昌大学的非中国籍学生',
    },
    officialSourceUrl: 'https://iec.ncu.edu.cn/en/SCHOLARSHIPS/NCU_President_Scholarship_for_International_Stud.htm',
    missingFieldsNote: {
      en: 'Current tuition/stipend tiers & 2027 deadline not accessible from directory summary',
      zh: '当期学费/生活费档位及 2027 截止日未能从目录页提取',
    },
    verifiedAt: '2026-12-19',
  },
  // 31
  'gap-mve-ecma-njau-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full & partial tiers with accommodation subsidy & stipend (see PDF)',
      zh: '设全额与部分资助档，含住宿补助与生活津贴（详见官方 PDF）',
    },
    accommodation: 'partial',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual graduate intake cycle (verify 2027 cutoff on coie.njau.edu.cn)',
      zh: '年度研究生申报周期（请在南京农业大学国际教育学院核实 2027 截止日）',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Nanjing Agricultural University',
      zh: '报考南京农业大学的非中国籍硕博生',
    },
    officialSourceUrl: 'https://coieen.njau.edu.cn/__local/C/3E/FD/BED3BCA3D7C1EDEEAACA6D7AD91_553F91D1_24055.pdf',
    missingFieldsNote: {
      en: 'Verify exact monthly stipend figure, insurance coverage & 2027 deadline in latest NJAU PDF',
      zh: '具体月生活费、保险及 2027 截止日请查阅南农最新奖学金 PDF',
    },
    verifiedAt: '2026-12-19',
  },
  // 32
  'gap-mve-ecma-njmu-tuition-scholarships-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full: ¥30,000 · Half: ¥15,000 · Quarter: ¥7,500 tuition award (MBBS)',
      zh: '全额 ¥30,000 · 半额 ¥15,000 · 四分之一 ¥7,500 学费资助（临床医学本科）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 MBBS intake guide ref (verify 2027 closing date)',
      zh: '参考 2026 临床医学本科简章（请核实 2027 截止日）',
    },
    degreeScope: {
      en: 'Bachelor (Clinical Medicine / MBBS)',
      zh: '本科（国际临床医学 / MBBS）',
    },
    nationalityScope: {
      en: 'Incoming non-Chinese Clinical Medicine applicants at NJMU',
      zh: '报考南京医科大学国际临床医学的非中国籍新生',
    },
    officialSourceUrl: 'https://xxgk.njmu.edu.cn/2026/0115/c20186a296924/page.htm',
    missingFieldsNote: {
      en: 'No monthly living stipend listed; confirm 2027 MBBS deadline & renewal rules on xxgk.njmu.edu.cn',
      zh: '不含月生活费；2027 临床医学截止日与续评条件以官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 33
  'gap-mve-ecma-sdutcm-president-scholarship-2026': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SDUTCM President Scholarship (applied after enrollment registration)',
      zh: '山东中医药大学校长奖学金（入学注册后申报）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Applied after registration (verify 2027 schedule on portal)',
      zh: '新生注册入学后组织申报（核实 2027 具体时间）',
    },
    degreeScope: {
      en: 'International Degree Students (TCM)',
      zh: '国际学历生（中医药类）',
    },
    nationalityScope: {
      en: 'Registered non-Chinese students at SDUTCM',
      zh: '在山东中医药大学注册的非中国籍学生',
    },
    officialSourceUrl: 'https://gjjiaoyu.sdutcm.edu.cn/info/1158/2261.htm',
    missingFieldsNote: {
      en: 'Award amounts and exact 2027 application dates not published in guide',
      zh: '具体资助金额及 2027 申报日期未在招生简章中披露',
    },
    verifiedAt: '2026-12-19',
  },
  // 34
  'gap-mve-ecs-cumt-school-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'BA: A 100% / B 50% tuition · MA/PhD: A tuition+dorm+stipend / B tuition+dorm',
      zh: '本科：A全免/B半免学费 · 硕博：A全免学费住宿+生活费 / B全免学费住宿',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual review cycle; verify 2027 intake cutoff on sac.cumt.edu.cn',
      zh: '按学年复审；2027 申请截止日请核实中国矿大官网',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to CUMT (Xuzhou)',
      zh: '报考中国矿业大学（徐州）的非中国籍学历申请人',
    },
    officialSourceUrl: 'https://sac.cumt.edu.cn/en/ADMISSION/Fee_Schorlarship.htm',
    missingFieldsNote: {
      en: 'Exact graduate Class A monthly stipend & 2027 deadline not published on fee page',
      zh: '硕博 A 档具体月生活费数额及 2027 截止日未在费用页公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 35
  'gap-mve-ecs-hfut-undergraduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tier A: Tuition+Dorm · Tier B: 50% Tuition+Dorm · Tier C: Dorm waiver',
      zh: 'A档免学费+住宿 · B档免半额学费+住宿 · C档免住宿费',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle closed Jun 15 (verify 2027 undergraduate cutoff)',
      zh: '往期截止 6 月 15 日（请核实 2027 本科截止日期）',
    },
    degreeScope: {
      en: 'Bachelor (Chinese- & English-taught)',
      zh: '本科（中文与英文授课项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming undergraduate applicants to HFUT',
      zh: '报考合肥工业大学的非中国籍本科新生',
    },
    officialSourceUrl: 'https://iec.hfut.edu.cn/2025/1128/c11677a316558/page.htm',
    missingFieldsNote: {
      en: 'Insurance coverage & exact 2027 closing date to confirm on admission.hfut.edu.cn',
      zh: '保险是否包含及 2027 精确截止日请在合工大招生网确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 36
  'gap-mve-ecs-jxnu-iclt-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'CLEC/ICLT std: Tuition + Dorm + Ins. + ¥2,500 (lang/BA) / ¥3,000 (MA)/mo',
      zh: 'CLEC/ICLT 标准：免学费住宿医保 + 进修/本科 ¥2,500 / 硕士 ¥3,000/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC annual batches: Spring ~Oct 31 · Fall ~May 15 (verify 2027)',
      zh: 'CLEC 年度批次：春季约 10 月 31 日 · 秋季约 5 月 15 日',
    },
    degreeScope: {
      en: 'Chinese Language / MTCSOL (verify JXNU tracks)',
      zh: '汉语研修 / 国际中文教育硕士（核实江西师大接收项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK & age rules (16–35; teachers to 45)',
      zh: '符合 CLEC HSK 与年龄要求的非中国籍学生（16–35 岁；在职教师至 45 岁）',
    },
    officialSourceUrl: 'https://laihua.jxnu.edu.cn/2026/0313/c5944a290528/page.htm',
    missingFieldsNote: {
      en: 'JXNU notice displays key table as an image; verify 2027 batch deadlines directly on portal',
      zh: '官网通知表为图片格式，2027 接收批次与截止日请直接核对官网',
    },
    verifiedAt: '2026-12-19',
  },
  // 37
  'gap-mve-ecs-njtech-freshman-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '1st yr: ¥57,000 (PhD) · ¥38,000 (MA) · ¥20,000 (BA)',
      zh: '第一学年定额资助：博士 ¥57,000 · 硕士 ¥38,000 · 本科 ¥20,000',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual freshman admissions cycle (verify 2027 cutoff on coe.njtech.edu.cn)',
      zh: '年度新生入学评审（请在南工大海外教育学院核实 2027 截止日）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Incoming Freshmen)',
      zh: '本科 / 硕士 / 博士（新生第一学年）',
    },
    nationalityScope: {
      en: 'Non-Chinese freshmen admitted to NJTech (supervisor rec. for MA/PhD)',
      zh: '报考南京工业大学的非中国籍新生（硕博须导师推荐）',
    },
    officialSourceUrl: 'https://coe.njtech.edu.cn/info/1034/1406.htm',
    missingFieldsNote: {
      en: 'Exact 2027 deadline & post-year-1 renewal rules to confirm on coe.njtech.edu.cn',
      zh: '2027 精确截止日及次学年续评标准请以官网最新通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 38
  'gap-mve-ecs-ntu-university-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'NTU university scholarship (amounts pending attachment reconciliation)',
      zh: '南通大学校级奖学金（具体金额待官方附件核对）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admissions cycle (verify 2027 dates on sie.ntu.edu.cn)',
      zh: '年度招生评审周期（请在南通大学国际教育学院官网核实 2027 日期）',
    },
    degreeScope: {
      en: 'International Degree Applicants',
      zh: '国际学历项目申请者',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Nantong University',
      zh: '报考南通大学的非中国籍学生',
    },
    officialSourceUrl: 'https://sie.ntu.edu.cn/ntu_web/html/scholarship/scholarship.html?Hid=scholarship&lang=en&timid=70',
    missingFieldsNote: {
      en: 'Exact RMB award tiers, insurance & 2027 cutoff pending attachment confirmation',
      zh: '具体资助等次、保险说明与 2027 截止日待附件核定',
    },
    verifiedAt: '2026-12-19',
  },
  // 39
  'gap-mve-jzh-cuz-postgraduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Covers 100% of tuition fees for eligible international postgraduates',
      zh: '覆盖符合条件国际研究生 100% 学费',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual postgraduate admissions cycle (verify 2027 cutoff)',
      zh: '年度研究生招生申报周期（请核实 2027 截止日）',
    },
    degreeScope: {
      en: 'Master / Postgraduate',
      zh: '硕士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese postgraduate applicants admitted to CUZ',
      zh: '报考浙江传媒学院的非中国籍研究生',
    },
    officialSourceUrl: 'https://sie.cuz.edu.cn/English/Application1/Scholarship.htm',
    missingFieldsNote: {
      en: 'Dorm subsidy, monthly living stipend & 2027 closing date not listed on page',
      zh: '住宿补贴、生活费及 2027 具体截止日未在该页披露',
    },
    verifiedAt: '2026-12-19',
  },
  // 40
  'gap-mve-jzh-shou-president-2026': {
    tuition: 'partial',
    stipendCnyPerMonth: 500,
    stipendRangeNote: {
      en: '4 tiers (partial/full tuition + dorm + ins. + ¥500/mo ref)',
      zh: '设四档校长奖学金（学费减免 + 住宿 + 医保 + 参考津贴 ¥500/月）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 bachelor cycle published Nov 2025 (verify 2027 cutoff)',
      zh: '2026 本科简章于 2025 年 11 月发布（请核实 2027 截止日）',
    },
    degreeScope: {
      en: 'Bachelor (Incoming International Freshmen)',
      zh: '本科（国际新生）',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate applicants to Shanghai Ocean University',
      zh: '报考上海海洋大学的非中国籍本科生',
    },
    officialSourceUrl: 'https://ieo.shou.edu.cn/2025/1111/c18223a348103/page.htm',
    missingFieldsNote: {
      en: 'Confirm exact 2027 deadline & stipend tier table on ieo.shou.edu.cn',
      zh: '2027 截止日期与四档具体资助标准请在上海海洋大学国际处官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  // 41
  'gap-mve-jzh-suda-international-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Soochow University institutional award (amounts per annual call)',
      zh: '苏州大学外国留学生校级奖学金（具体额度以当年通知为准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admissions cycle (verify 2027 window on oversea.suda.edu.cn)',
      zh: '年度招生周期（请在苏州大学海外教育学院核实 2027 窗口）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Soochow University',
      zh: '报考苏州大学的非中国籍学历申请者',
    },
    officialSourceUrl: 'https://eng.suda.edu.cn/Admission/',
    missingFieldsNote: {
      en: 'Exact tuition waiver, stipend & 2027 deadline not exposed on admission overview',
      zh: '招生总览页未公开具体减免金额、生活费与 2027 截止日期',
    },
    verifiedAt: '2026-12-19',
  },
  // 42
  'gap-mve-jzh-yzu-iclt-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'CLEC/ICLT std: Tuition + Dorm + Ins. + ¥2,500 (lang/BA) / ¥3,000 (MA)/mo',
      zh: 'CLEC/ICLT 标准：免学费住宿医保 + 进修/本科 ¥2,500 / 硕士 ¥3,000/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Deadline marked TBD on YZU page; CLEC typical: Oct 31 / May 15',
      zh: '扬大官网截止日期暂标 TBD；CLEC 常规批次约 10 月 31 日 / 5 月 15 日',
    },
    degreeScope: {
      en: 'Chinese Language / MTCSOL (ICLT @ YZU)',
      zh: '汉语进修 / 国际中文教育硕士（扬大 ICLT）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK & age rules (dual university application req.)',
      zh: '符合 CLEC HSK 与年龄要求的非中国籍学生（须同步提交校内申请）',
    },
    officialSourceUrl: 'https://coe.yzu.edu.cn/en/info/1028/1252.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 YZU internal application deadline on coe.yzu.edu.cn',
      zh: '请确认扬州大学 2027 年度校内申请截止时间',
    },
    verifiedAt: '2026-12-19',
  },
  // 43
  'gap-mve-jzh-zust-outstanding-freshman-2026': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Percentage-based tuition waiver tiers for outstanding incoming freshmen',
      zh: '按学费比例分档减免（面向优秀国际新生）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual freshman cycle (2026 notice ref; verify 2027 cutoff)',
      zh: '年度新生申请周期（参考 2026 通知；请核实 2027 截止日）',
    },
    degreeScope: {
      en: 'Bachelor / Master (Incoming Freshmen)',
      zh: '本科 / 硕士新生',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming applicants to ZUST',
      zh: '报考浙江科技大学的非中国籍新生',
    },
    officialSourceUrl: 'https://ies.zust.edu.cn/ch/info/1118/3978.htm',
    missingFieldsNote: {
      en: 'Exact percentage bands & 2027 closing date to confirm on ies.zust.edu.cn',
      zh: '具体减免比例档位与 2027 截止日请在浙科大国际教育学院核实',
    },
    verifiedAt: '2026-12-19',
  },
  // 44
  'gap-pku-depth-cs-international-phd-full-support': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Every admitted CS PhD receives full tuition + monthly stipend',
      zh: '所有录取计算机学院国际博士生均获全额学费减免及月生活补助',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual PKU doctoral admission rounds (~Oct–Feb; verify 2027)',
      zh: '北京大学博士年度申请季（一般 10 月至次年 2 月；请核实 2027）',
    },
    degreeScope: {
      en: 'Doctorate (Computer Science PhD)',
      zh: '博士研究生（北京大学计算机学院）',
    },
    nationalityScope: {
      en: 'All admitted non-Chinese PhD candidates in PKU School of Computer Science',
      zh: '北京大学计算机学院录取的全部非中国籍博士研究生',
    },
    officialSourceUrl: 'https://www.isd.pku.edu.cn/en/detail.php?id=739',
    missingFieldsNote: {
      en: 'Exact monthly RMB stipend figure & 2027 portal cutoff not published on brochure summary',
      zh: '具体月津贴数额与 2027 网申截止日请以当季学院简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 45
  'gap-pku-depth-law-international-student-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Merit-based LL.M. award (standalone fixed amount not published)',
      zh: '北京大学法学院择优奖学金（独立固定金额未公开）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual LL.M. admissions cycle (~Oct–Mar; verify 2027)',
      zh: '法学院 LL.M. 年度招生周期（一般 10 月至次年 3 月；请核实 2027）',
    },
    degreeScope: {
      en: 'Master (LL.M. Chinese Law)',
      zh: '硕士（法学院 LL.M. 项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese LL.M. applicants admitted to Peking University Law School',
      zh: '报考北京大学法学院 LL.M. 的非中国籍申请者',
    },
    officialSourceUrl: 'https://www.isd.pku.edu.cn/en/detail.php?id=749',
    missingFieldsNote: {
      en: 'Brochure lists award name without fixed CNY amount or separate 2027 deadline',
      zh: '官方简章仅列明奖项名称，未公布固定人民币额度及独立截止日',
    },
    verifiedAt: '2026-12-19',
  },
  // 46
  'gap-sch-dmu-international-student-merit-2025-2026': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Comprehensive merit & single-category awards for registered undergraduates',
      zh: '综合素质奖学金与单项奖学金（面向已注册本科生）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring-entry review (May 2026 notice ref; verify 2027)',
      zh: '年度春季学期评审（参考 2026 年 5 月通知；请核实 2027）',
    },
    degreeScope: {
      en: 'Bachelor (Registered Spring-Entry, Non-Internship)',
      zh: '本科（已注册春季国际本科生，实习阶段除外）',
    },
    nationalityScope: {
      en: 'Enrolled non-Chinese spring-entry undergraduates at Dalian Medical University',
      zh: '大连医科大学已注册春季国际本科生（不含实习期）',
    },
    officialSourceUrl: 'https://gjy.dmu.edu.cn/info/1012/1710.htm',
    missingFieldsNote: {
      en: 'Exact RMB reward amounts & 2027 evaluation cutoff not published in accessible summary',
      zh: '具体奖励金额与 2027 评审截止日未在摘要页公布',
    },
    verifiedAt: '2026-12-19',
  },
  // === Flagship C9 League additions (16 tracks) ===
  'exp-uni-c9-tsinghua-freshman': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full/partial tuition &/or living support (alumni & corporate endowed)',
      zh: '全额或部分学费及/或生活费资助（海外校友与企业捐赠设立）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual UG rounds (~Aug–Feb; verify 2027 cutoff on join-tsinghua.edu.cn)',
      zh: '本科年度申请轮次（通常 8 月至次年 2 月；请核实 2027 截止日）',
    },
    degreeScope: {
      en: 'Bachelor (Incoming Freshmen)',
      zh: '本科（国际新生第一学年）',
    },
    nationalityScope: {
      en: 'Outstanding non-Chinese incoming undergraduates admitted to Tsinghua',
      zh: '被清华大学录取的优秀非中国籍本科新生',
    },
    officialSourceUrl: 'https://international.join-tsinghua.edu.cn/',
    missingFieldsNote: {
      en: 'Exact living allowance & 2027 batch closing dates published per Tsinghua admissions notice',
      zh: '生活费具体额度与 2027 各批次截止日以清华本科国际招生官网通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-tsinghua-graduate-tuition': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full/partial 1-yr tuition waiver (combinable with TA/RA/MA stipends)',
      zh: '全额或部分学费减免（1 年一评，可叠加校内助教/助研/助管津贴）',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual graduate scholarship round (~Oct–Mar; verify 2027)',
      zh: '研究生年度评审季（通常 10 月至次年 3 月；请核实 2027 日期）',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Full-time non-Chinese graduate students without full CSC funding',
      zh: '未获全额 CSC 资助的全日制非中国籍硕博研究生',
    },
    officialSourceUrl: 'https://yz.tsinghua.edu.cn/en/info/1027/1117.htm',
    missingFieldsNote: {
      en: 'Living stipend requires separate TA/RA/MA assistantship application by department',
      zh: '生活津贴须每学期向所在院系另行申请助教/助研/助管岗位',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-tsinghua-csc-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'Full package: Tuition + Dorm + Ins. + ¥3,000 (MA) / ¥3,500 (PhD)/mo',
      zh: '全额资助：免学费住宿与医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Tsinghua pre-admit & CSC Type B window (~Oct–Feb/Mar; verify 2027)',
      zh: '清华预录取及 CSC 申报窗口（约 10 月至次年 2–3 月；核实 2027）',
    },
    degreeScope: {
      en: 'Master / Doctorate (Full Scholarship Track)',
      zh: '硕士 / 博士研究生（全额奖学金通道）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants holding Tsinghua pre-admission',
      zh: '获得清华大学预录取资格的非中国籍硕博申请者',
    },
    officialSourceUrl: 'https://yz.tsinghua.edu.cn/en/info/1027/1117.htm',
    missingFieldsNote: {
      en: 'Confirm exact 2027 departmental pre-admission deadline on yz.tsinghua.edu.cn',
      zh: '请确认各院系 2027 年度预录取材料提交截止时间',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-pku-freshman-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full (tuition+stipend+ins.) or Partial (tuition); 4–5 yrs, annual review',
      zh: '全额（学费+生活费+医保）或部分（学费）；资助 4–5 年，按年复审',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'No separate form for new UG; reviewed upon admission (~Nov–Jan)',
      zh: '本科新生无需单独填报，随入学评审同步核定（约 11 月–1 月）',
    },
    degreeScope: {
      en: 'Bachelor (Incoming Freshmen)',
      zh: '本科（国际新生）',
    },
    nationalityScope: {
      en: 'Outstanding non-Chinese undergraduate applicants admitted to PKU',
      zh: '被北京大学录取的优秀非中国籍本科新生',
    },
    officialSourceUrl: 'https://www.isd.pku.edu.cn/',
    missingFieldsNote: {
      en: 'Monthly stipend tier & exact 2027 UG admission deadline to verify on isd.pku.edu.cn',
      zh: '生活费具体档位及 2027 本科申请截止日请以北大留学生办公室为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-pku-doctoral-fellowship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'PKUS full track: Tuition + Living stipend + Medical insurance (4–5 yrs)',
      zh: '北大博士全额资助通道：学费 + 生活补助 + 医疗保险（4–5 年）',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'PKU portal window (~Oct–Feb; verify exact 2027 PhD deadline)',
      zh: '北大留学生服务系统申请期（约 10 月至次年 2 月；核实 2027）',
    },
    degreeScope: {
      en: 'Doctorate (PhD Track)',
      zh: '博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese PhD applicants meeting PKU doctoral age & academic rules',
      zh: '符合北大博士年龄与学术要求的非中国籍申请者',
    },
    officialSourceUrl: 'https://www.isd.pku.edu.cn/',
    missingFieldsNote: {
      en: 'Monthly stipend varies by school/grant; confirm 2027 departmental cutoff on isd.pku.edu.cn',
      zh: '月生活费因院系资助来源不同而异，请核实 2027 院系截止日期',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-fudan-undergraduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full/partial tuition waiver & merit tiers for incoming UG freshmen',
      zh: '全额或部分学费减免及优秀新生分档奖励',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Fudan UG admissions cycle (~Dec–Mar; verify 2027)',
      zh: '复旦本科国际招生年度周期（约 12 月至次年 3 月；核实 2027）',
    },
    degreeScope: {
      en: 'Bachelor (Incoming Freshmen)',
      zh: '本科（国际新生）',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming undergraduate applicants to Fudan University',
      zh: '报考复旦大学的非中国籍本科新生',
    },
    officialSourceUrl: 'https://iso.fudan.edu.cn/isoenglish/7650/list.htm',
    missingFieldsNote: {
      en: 'Exact stipend/dorm terms & 2027 application deadline published per annual Fudan notice',
      zh: '生活费、住宿与 2027 截止日以复旦留学生办公室当年公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-fudan-postgraduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'Full track ref (CSC/SGS/Fudan): Tuition+Dorm+Ins.+¥3,000(MA)/¥3,500(PhD)/mo',
      zh: '全额资助参考（CSC/SGS/校奖）：免学费住宿医保 + 硕 ¥3,000 / 博 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual graduate scholarship cycle (~Nov–Mar; verify 2027)',
      zh: '复旦研究生奖学金年度申报季（约 11 月至次年 3 月；核实 2027）',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese Master’s & PhD applicants applying via istudent.fudan.edu.cn',
      zh: '通过复旦国际学生申请系统申报的非中国籍硕博生',
    },
    officialSourceUrl: 'https://iso.fudan.edu.cn/isoenglish/7650/list.htm',
    missingFieldsNote: {
      en: 'Verify exact 2027 portal deadline & university-only partial tier limits on iso.fudan.edu.cn',
      zh: '2027 网申截止日及校级部分资助细则请在复旦 ISO 官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-sjtu-undergraduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: '1st Class ref: Full tuition + Dorm + Ins. + ¥2,500/mo (lower tiers partial)',
      zh: '一等资助参考：免学费 + 住宿 + 医保 + ¥2,500/月（其余等次部分减免）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual SJTU UG rounds (~Dec–May; verify 2027 cutoff)',
      zh: '上海交大本科年度申请轮次（约 12 月至次年 5 月；核实 2027）',
    },
    degreeScope: {
      en: 'Bachelor (Incoming Freshmen)',
      zh: '本科（国际新生）',
    },
    nationalityScope: {
      en: 'Outstanding non-Chinese undergraduate applicants to SJTU',
      zh: '报考上海交通大学的优秀非中国籍本科生',
    },
    officialSourceUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/846',
    missingFieldsNote: {
      en: 'Exact 2027 scholarship application round dates to confirm on apply.sjtu.edu.cn',
      zh: '2027 各轮次奖学金截止日期请在交大网申系统确认',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-sjtu-postgraduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'Full ref: Tuition + Dorm + Ins. + ¥3,000 (MA) / ¥3,500 (PhD)/mo',
      zh: '全额资助参考：免学费 + 住宿 + 医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual SJTU PG rounds (~Oct–Mar; verify 2027 cutoff)',
      zh: '上海交大硕博年度申请轮次（约 10 月至次年 3 月；核实 2027）',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants admitted to Shanghai Jiao Tong University',
      zh: '报考上海交通大学的非中国籍硕博研究生',
    },
    officialSourceUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/846',
    missingFieldsNote: {
      en: 'Confirm 2027 round-1/round-2 scholarship deadlines & school co-funding on isc.sjtu.edu.cn',
      zh: '2027 第一/二轮截止日期与学院配套资助以交大留学生中心官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-zju-freshman-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Freshman tuition waiver tiers & Zhejiang Gov ¥30k/yr benchmark',
      zh: '新生学费减免分档及浙江省政府奖学金 ¥30,000/年参照',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual ZJU UG admissions cycle (~Nov–May; verify 2027)',
      zh: '浙江大学本科年度申请周期（约 11 月至次年 5 月；核实 2027）',
    },
    degreeScope: {
      en: 'Bachelor (Incoming Freshmen)',
      zh: '本科（国际新生）',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming undergraduate applicants to Zhejiang University',
      zh: '报考浙江大学的非中国籍本科新生',
    },
    officialSourceUrl: 'https://iczu.zju.edu.cn/admissionsen/',
    missingFieldsNote: {
      en: 'Exact 2027 institutional tier quota & closing date to confirm on iczu.zju.edu.cn',
      zh: '2027 校级新生奖学金具体档位名额与截止日以浙大国际教育学院为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-zju-postgraduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'Full ref (CSC/ZJU): Tuition + Dorm + Ins. + ¥3,000 (MA) / ¥3,500 (PhD)/mo',
      zh: '全额参考（CSC/浙大）：免学费住宿医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual ZJU PG cycle (~Nov–Mar; verify 2027 cutoff)',
      zh: '浙江大学硕博年度申报季（约 11 月至次年 3 月；核实 2027）',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants applying via ZJU International College',
      zh: '通过浙江大学国际教育学院申报的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://iczu.zju.edu.cn/admissionsen/',
    missingFieldsNote: {
      en: 'Confirm 2027 Type B / ZJU Fellowship closing dates & school-specific stipends',
      zh: '请确认 2027 浙大 Type B 及院系专项截止日期与补助标准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-ustc-fellowship-ug': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Level A: Tuition + Dorm + Ins. + ¥2,500/mo · Level B: Tuition waiver',
      zh: 'A档：免学费 + 住宿 + 医保 + ¥2,500/月 · B档：免学费',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual USTC UG Fellowship cycle (~Nov–Mar; verify 2027)',
      zh: '中科大本科奖学金年度周期（约 11 月至次年 3 月；核实 2027）',
    },
    degreeScope: {
      en: 'Bachelor (USTC Fellowship Level A/B)',
      zh: '本科（中国科大杰出留学生奖学金 A/B 档）',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate applicants admitted to USTC',
      zh: '报考中国科学技术大学的非中国籍本科生',
    },
    officialSourceUrl: 'https://ic.ustc.edu.cn/en/',
    missingFieldsNote: {
      en: 'Confirm exact 2027 application closing date on ic.ustc.edu.cn',
      zh: '2027 精确申请截止日期请在中国科大国际学院官网确认',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-ustc-fellowship-pg': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'Level A: Tuition + Dorm + Ins. + ¥3,000 (MA) / ¥3,500 (PhD)/mo',
      zh: 'A档：免学费 + 住宿/补贴 + 医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual USTC PG Fellowship cycle (~Oct–Feb/Mar; verify 2027)',
      zh: '中科大硕博奖学金年度周期（约 10 月至次年 2–3 月；核实 2027）',
    },
    degreeScope: {
      en: 'Master / Doctorate (USTC Fellowship)',
      zh: '硕士 / 博士研究生（中国科大国际学生奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants admitted to USTC',
      zh: '报考中国科学技术大学的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://ic.ustc.edu.cn/en/',
    missingFieldsNote: {
      en: 'Higher ANSO/CAS-TWAS PhD tiers have separate tracks; verify 2027 cutoff on ic.ustc.edu.cn',
      zh: 'ANSO/CAS-TWAS 博士高额专项另行评审；2027 截止日请核实官网',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-nju-international-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'NJU & Nanjing Gov awards (¥10k BA / ¥20k MA one-time ref; CSC separate)',
      zh: '南大校级及南京市政府奖学金参考（本科 ¥10,000 / 硕士 ¥20,000 一次性；CSC 另计）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual NJU scholarship window (~Nov–Apr; verify 2027)',
      zh: '南京大学年度申报窗口（约 11 月至次年 4 月；核实 2027）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Nanjing University',
      zh: '报考南京大学的非中国籍学历申请者',
    },
    officialSourceUrl: 'https://hwxy.nju.edu.cn/English/',
    missingFieldsNote: {
      en: 'Confirm 2027 exact deadline & full-tuition university quota on hwxy.nju.edu.cn',
      zh: '2027 具体截止日及全免学费校奖名额以南大海外教育学院官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-hit-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Elite: 100% · 1st: 50% · 2nd: 30% · 3rd: 20% tuition waiver (no auto stipend)',
      zh: '特等 100% · 一等 50% · 二等 30% · 三等 20% 学费减免（默认不含生活费）',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual HIT rounds (~Nov–May; CSC Agency 10213 separate)',
      zh: '哈工大校奖年度周期（约 11 月至次年 5 月；CSC 代码 10213 另行申报）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Harbin Institute of Technology',
      zh: '报考哈尔滨工业大学的非中国籍学历申请人',
    },
    officialSourceUrl: 'https://studyathit.hit.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 campus closing dates (Harbin / Weihai / Shenzhen) to confirm on studyathit.hit.edu.cn',
      zh: '哈工大（哈尔滨/威海/深圳）2027 具体截止日请以官方招生网为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-c9-xjtu-siyuan-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '1st Prize: ¥4,500 (PhD) / ¥3,500 (MA) / ¥800 (BA)/mo + tuition (12 mos)',
      zh: '一等奖：博士 ¥4,500 / 硕士 ¥3,500 / 本科 ¥800/月 + 免学费（发 12 个月）',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual XJTU Siyuan window (~Nov–Mar; verify 2027 cutoff)',
      zh: '西交大思源奖学金年度周期（约 11 月至次年 3 月；核实 2027）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (1st–3rd Prizes)',
      zh: '本科 / 硕士 / 博士（一至三等资助梯度）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens admitted to Xi’an Jiaotong University',
      zh: '被西安交通大学录取的非中国籍学历学生',
    },
    officialSourceUrl: 'https://sie.xjtu.edu.cn/',
    missingFieldsNote: {
      en: 'Accommodation and medical insurance are NOT automatically included; annual review required',
      zh: '思源奖学金默认不含校内住宿费与综合医保；每年须参加年度评审',
    },
    verifiedAt: '2026-12-19',
  },
}

export const SHARD_ADDITIONS: Scholarship[] = [
  {
    id: 'exp-uni-c9-tsinghua-freshman',
    slug: 'exp-uni-c9-tsinghua-freshman',
    name: {
      en: 'Tsinghua University International Undergraduate Freshmen Scholarship',
      zh: '清华大学国际本科新生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-tsinghua-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://international.join-tsinghua.edu.cn/',
    summary: {
      en: 'Alumni- and corporate-endowed institutional scholarship supporting outstanding incoming international undergraduates at Tsinghua University with full or partial tuition and/or living expense aid.',
      zh: '由海外校友与企业捐赠设立的清华大学校级新生奖学金，资助优秀非中国籍本科新生全额或部分学费及/或生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to a Tsinghua full-time undergraduate program.',
        zh: '被清华大学全日制本科项目录取的非中国籍公民。',
      },
      {
        en: 'Strong academic record and holistic admissions evaluation.',
        zh: '高中阶段学业成绩优异，通过综合评审。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-tsinghua-graduate-tuition',
    slug: 'exp-uni-c9-tsinghua-graduate-tuition',
    name: {
      en: 'Tsinghua University Graduate Tuition Scholarship',
      zh: '清华大学国际研究生学费奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-tsinghua-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://yz.tsinghua.edu.cn/en/info/1027/1117.htm',
    summary: {
      en: 'Competitive one-year renewable full or partial tuition waiver for full-time international Master’s and PhD students at Tsinghua University without full CSC funding; combinable with TA/RA/MA assistantships.',
      zh: '面向未获全额 CSC 资助的全日制国际硕博研究生的竞争性学费奖学金，提供一年期全额或部分学费减免，按年复审，可叠加院系三助津贴。',
    },
    eligibility: [
      {
        en: 'Full-time international Master’s or Doctoral applicant/student at Tsinghua University.',
        zh: '清华大学全日制非中国籍硕士或博士申请人/在读生。',
      },
      {
        en: 'Not concurrently holding a full Chinese Government Scholarship.',
        zh: '未同时获得中国政府全额奖学金资助。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-tsinghua-csc-postgrad',
    slug: 'exp-uni-c9-tsinghua-csc-postgrad',
    name: {
      en: 'Tsinghua University Full Postgraduate Scholarship Track',
      zh: '清华大学国际研究生全额奖学金通道',
    },
    providerType: 'university',
    universityIds: ['uni-tsinghua-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://yz.tsinghua.edu.cn/en/info/1027/1117.htm',
    summary: {
      en: 'University-nominated full postgraduate scholarship route at Tsinghua University covering full tuition, on-campus housing or subsidy, comprehensive medical insurance, and monthly living stipends (¥3,000 Master / ¥3,500 PhD).',
      zh: '清华大学组织推荐的国际研究生全额奖学金通道，覆盖学费、校内住宿或补贴、综合医疗保险及月生活费（硕士 ¥3,000 / 博士 ¥3,500）。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens holding pre-admission to a Tsinghua Master’s or PhD program.',
        zh: '获得清华大学硕士或博士项目预录取的非中国籍公民。',
      },
      {
        en: 'Meets official age, academic degree, and language proficiency benchmarks.',
        zh: '符合官方规定的年龄、学历背景与语言成绩要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-pku-freshman-scholarship',
    slug: 'exp-uni-c9-pku-freshman-scholarship',
    name: {
      en: 'Peking University International Undergraduate Freshmen Scholarship',
      zh: '北京大学国际本科新生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-peking-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.isd.pku.edu.cn/',
    summary: {
      en: 'Merit-based undergraduate track under the Peking University Scholarship for International Students (PKUS), offering full or partial awards for 4–5 years subject to annual review; reviewed automatically upon admission.',
      zh: '北京大学外国留学生奖学金本科新生通道，设全额与部分资助，资助期限 4–5 年（按年复审），新生随入学评审自动纳入评定。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to a full-time undergraduate degree at Peking University.',
        zh: '被北京大学全日制本科项目录取的非中国籍公民。',
      },
      {
        en: 'Not receiving concurrent major Chinese government scholarships.',
        zh: '未同时获得其他主要中国政府奖学金资助。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-pku-doctoral-fellowship',
    slug: 'exp-uni-c9-pku-doctoral-fellowship',
    name: {
      en: 'Peking University International Doctoral Fellowship Track',
      zh: '北京大学国际博士生奖学金资助通道',
    },
    providerType: 'university',
    universityIds: ['uni-peking-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.isd.pku.edu.cn/',
    summary: {
      en: 'Full or partial doctoral fellowship route under Peking University’s international scholarship framework covering tuition, medical insurance, and living stipend support for 4–5 years subject to annual academic review.',
      zh: '北京大学国际博士生奖学金通道，覆盖学费、综合医疗保险及生活补助，标准资助期限 4–5 年，须通过年度学业评审。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens holding a Master’s degree (or equivalent) applying for full-time PhD study.',
        zh: '持有硕士学位（或同等学历）并申请北大全日制博士的非中国籍公民。',
      },
      {
        en: 'Must apply through the official PKU International Student Service System.',
        zh: '须通过北京大学留学生服务系统提交申请。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-fudan-undergraduate-scholarship',
    slug: 'exp-uni-c9-fudan-undergraduate-scholarship',
    name: {
      en: 'Fudan University International Undergraduate Freshman Scholarship',
      zh: '复旦大学国际本科新生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-fudan-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://iso.fudan.edu.cn/isoenglish/7650/list.htm',
    summary: {
      en: 'Institutional freshman scholarship route for outstanding incoming international undergraduate students at Fudan University, providing full or partial tuition waivers based on admissions merit.',
      zh: '复旦大学面向优秀国际本科新生的校级奖学金通道，依据入学评审表现提供全额或部分学费减免。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to a full-time bachelor’s degree program at Fudan University.',
        zh: '被复旦大学全日制本科项目录取的非中国籍公民。',
      },
      {
        en: 'Must meet Fudan ISO admission and language requirements.',
        zh: '须符合复旦留学生办公室招生及语言要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-fudan-postgraduate-scholarship',
    slug: 'exp-uni-c9-fudan-postgraduate-scholarship',
    name: {
      en: 'Fudan University International Postgraduate Scholarship',
      zh: '复旦大学国际研究生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-fudan-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://iso.fudan.edu.cn/isoenglish/7650/list.htm',
    summary: {
      en: 'University-administered postgraduate scholarship track at Fudan University covering full tuition, on-campus housing or allowance, medical insurance, and monthly living stipends (¥3,000 Master / ¥3,500 PhD benchmark under full government/university packages).',
      zh: '复旦大学国际研究生奖学金通道，全额资助参考标准覆盖学费、校内住宿或补贴、综合医疗保险及月生活费（硕士 ¥3,000 / 博士 ¥3,500）。',
    },
    eligibility: [
      {
        en: 'Non-Chinese Master’s or PhD applicants applying via istudent.fudan.edu.cn.',
        zh: '通过复旦国际学生网申系统申报的非中国籍硕博申请人。',
      },
      {
        en: 'Strong academic transcripts and research proposal; annual review applies.',
        zh: '学业成绩优异且研究计划明确，须参加年度评审。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-sjtu-undergraduate-scholarship',
    slug: 'exp-uni-c9-sjtu-undergraduate-scholarship',
    name: {
      en: 'SJTU Scholarship for International Undergraduates',
      zh: '上海交通大学国际本科生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-shanghai-jiao-tong-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 2500,
    },
    deadline: null,
    applicationUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/846',
    summary: {
      en: 'Tiered institutional scholarship for outstanding international undergraduate entrants at Shanghai Jiao Tong University. First-Class full awards reference full tuition, dorm, insurance, and ¥2,500/month living stipend.',
      zh: '上海交通大学面向优秀国际本科新生的分档校级奖学金；一等全额资助参考免学费、校内住宿、综合医保及 ¥2,500/月生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to a full-time undergraduate program at SJTU.',
        zh: '被上海交通大学全日制本科项目录取的非中国籍公民。',
      },
      {
        en: 'Annual academic performance review required for continuation.',
        zh: '须通过年度学业评审方可续享奖学金。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-sjtu-postgraduate-scholarship',
    slug: 'exp-uni-c9-sjtu-postgraduate-scholarship',
    name: {
      en: 'SJTU Scholarship for International Graduates',
      zh: '上海交通大学国际研究生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-shanghai-jiao-tong-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/846',
    summary: {
      en: 'Comprehensive postgraduate scholarship framework at Shanghai Jiao Tong University supporting Master’s and PhD applicants with full or partial tuition, dorm, insurance, and ¥3,000 (MA) / ¥3,500 (PhD) monthly stipend tiers.',
      zh: '上海交通大学国际研究生奖学金体系，面向硕士及博士申请人提供全额或部分学费、住宿、医保及月生活费（硕士 ¥3,000 / 博士 ¥3,500）资助档位。',
    },
    eligibility: [
      {
        en: 'Non-Chinese Master’s or Doctoral applicants applying via apply.sjtu.edu.cn.',
        zh: '通过上海交大网申系统申报的非中国籍硕博申请人。',
      },
      {
        en: 'Not holding conflicting full scholarships; subject to annual review.',
        zh: '未同时获得冲突的全额奖学金，须参加年度评审。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-zju-freshman-scholarship',
    slug: 'exp-uni-c9-zju-freshman-scholarship',
    name: {
      en: 'Zhejiang University International Freshman Scholarship',
      zh: '浙江大学国际新生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-zhejiang-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://iczu.zju.edu.cn/admissionsen/',
    summary: {
      en: 'Merit-based freshman funding pathway administered through Zhejiang University’s International College (ICZU), offering tuition-waiver tiers alongside provincial Zhejiang Government ¥30,000/yr benchmarks.',
      zh: '通过浙江大学国际教育学院（ICZU）评定的国际新生资助通道，提供分档学费减免并可参照浙江省政府奖学金 ¥30,000/年标准。',
    },
    eligibility: [
      {
        en: 'Non-Chinese incoming undergraduate applicants to Zhejiang University.',
        zh: '报考浙江大学的非中国籍本科新生。',
      },
      {
        en: 'Competitive high school transcript and language test results.',
        zh: '具备优异的高中学业成绩与语言能力证明。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-zju-postgraduate-scholarship',
    slug: 'exp-uni-c9-zju-postgraduate-scholarship',
    name: {
      en: 'Zhejiang University International Postgraduate Scholarship',
      zh: '浙江大学国际研究生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-zhejiang-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://iczu.zju.edu.cn/admissionsen/',
    summary: {
      en: 'University-coordinated postgraduate scholarship route at Zhejiang University covering full tuition, campus accommodation or allowance, medical insurance, and standard monthly living stipends (¥3,000 Master / ¥3,500 PhD).',
      zh: '浙江大学国际研究生全额奖学金推荐通道，覆盖学费、校内住宿或补贴、综合医疗保险及标准月生活费（硕士 ¥3,000 / 博士 ¥3,500）。',
    },
    eligibility: [
      {
        en: 'Non-Chinese Master’s and PhD applicants applying through ICZU.',
        zh: '通过浙江大学国际教育学院申报的非中国籍硕博申请人。',
      },
      {
        en: 'Strong academic/research profile and supervisor or school endorsement where requested.',
        zh: '具备良好的学术研究背景，部分项目需导师或院系接收意见。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-ustc-fellowship-ug',
    slug: 'exp-uni-c9-ustc-fellowship-ug',
    name: {
      en: 'USTC Fellowship for International Undergraduates',
      zh: '中国科学技术大学国际本科生奖学金（USTC Fellowship）',
    },
    providerType: 'university',
    universityIds: ['uni-university-of-science-and-technology-of-china'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 2500,
    },
    deadline: null,
    applicationUrl: 'https://ic.ustc.edu.cn/en/',
    summary: {
      en: 'Flagship STEM-oriented undergraduate fellowship at USTC. Level A covers full tuition, accommodation, comprehensive insurance, and ¥2,500/month living stipend; Level B provides full tuition waiver.',
      zh: '中国科学技术大学旗舰国际本科生奖学金。A档含全额学费、住宿、综合医保及 ¥2,500/月生活津贴；B档提供全额学费减免。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens holding a high school diploma applying to USTC bachelor’s programs.',
        zh: '持有高中学历并报考中科大本科项目的非中国籍公民。',
      },
      {
        en: 'Strong mathematics/science record and required HSK proficiency.',
        zh: '具备优异的数理基础并达到官方 HSK 语言要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-ustc-fellowship-pg',
    slug: 'exp-uni-c9-ustc-fellowship-pg',
    name: {
      en: 'USTC Fellowship for International Master’s & PhD Students',
      zh: '中国科学技术大学国际研究生奖学金（USTC Fellowship）',
    },
    providerType: 'university',
    universityIds: ['uni-university-of-science-and-technology-of-china'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://ic.ustc.edu.cn/en/',
    summary: {
      en: 'USTC’s signature graduate fellowship for incoming Master’s and PhD candidates. Level A provides full tuition waiver, dormitory/housing subsidy, insurance, and ¥3,000 (MA) / ¥3,500 (PhD) monthly stipend.',
      zh: '中国科大面向国际硕士及博士研究生的旗舰奖学金；A档覆盖全额学费、校内住宿/补贴、综合医保及月生活津贴（硕士 ¥3,000 / 博士 ¥3,500）。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens with a bachelor’s (for MA) or master’s (for PhD) degree.',
        zh: '具有学士（申硕）或硕士（申博）学位的非中国籍公民。',
      },
      {
        en: 'Must meet USTC academic, supervisor, and language admission rules.',
        zh: '须符合中科大学术评审、导师接收及语言要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-nju-international-scholarship',
    slug: 'exp-uni-c9-nju-international-scholarship',
    name: {
      en: 'Nanjing University International Student Scholarship',
      zh: '南京大学国际学生奖学金（校级/地方配套通道）',
    },
    providerType: 'university',
    universityIds: ['uni-nanjing-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://hwxy.nju.edu.cn/English/',
    summary: {
      en: 'Institutional and municipal-aligned scholarship options administered by Nanjing University’s Institute for International Students (referencing Nanjing Government one-time grants of ¥10,000 BA / ¥20,000 MA alongside separate CSC tracks).',
      zh: '由南京大学海外教育学院统筹的校级及地方配套奖学金（含南京市政府一次性奖励本科 ¥10,000 / 硕士 ¥20,000 参考，CSC 另行申报）。',
    },
    eligibility: [
      {
        en: 'Non-Chinese degree applicants admitted to Nanjing University.',
        zh: '被南京大学录取的非中国籍学历申请者。',
      },
      {
        en: 'Strong academic merit and compliance with annual NJU scholarship notices.',
        zh: '学业表现优异，符合南京大学年度奖学金简章规定。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-hit-international-scholarship',
    slug: 'exp-uni-c9-hit-international-scholarship',
    name: {
      en: 'Harbin Institute of Technology International Students Scholarship',
      zh: '哈尔滨工业大学国际学生校级奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-harbin-institute-of-technology'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://studyathit.hit.edu.cn/',
    summary: {
      en: 'Merit-based institutional tuition waiver scholarship at Harbin Institute of Technology across Bachelor’s, Master’s, and PhD tracks: Elite (100%), 1st Prize (50%), 2nd Prize (30%), and 3rd Prize (20%). Does not include automatic stipend or housing.',
      zh: '哈尔滨工业大学面向本硕博国际学生的校级学费减免奖学金：特等免 100%、一等免 50%、二等免 30%、三等免 20%；默认不含生活费与住宿。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting HIT age limits (under 25 BA / 35 MA / 40 PhD).',
        zh: '符合哈工大年龄要求（本科 <25 / 硕士 <35 / 博士 <40）的非中国籍公民。',
      },
      {
        en: 'Satisfies Chinese (HSK 4+) or English (IELTS 6.0+ / TOEFL 80+) language benchmarks.',
        zh: '达到中文授课（HSK 4+）或英文授课（雅思 6.0+ / 托福 80+）要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-c9-xjtu-siyuan-scholarship',
    slug: 'exp-uni-c9-xjtu-siyuan-scholarship',
    name: {
      en: 'XJTU Siyuan International Student Scholarship',
      zh: '西安交通大学思源国际学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-xian-jiaotong-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://sie.xjtu.edu.cn/',
    summary: {
      en: 'Xi’an Jiaotong University’s flagship institutional scholarship offering full or partial tuition waivers plus 12-month living stipends: 1st Prize ¥4,500 (PhD) / ¥3,500 (MA) / ¥800 (BA); 2nd Prize ¥3,000 / ¥2,500 / ¥500; 3rd Prize ¥1,700 (PhD). Accommodation and insurance are excluded.',
      zh: '西安交通大学标志性校级奖学金，提供全额/部分学费减免及全年 12 个月生活补助：一等奖博士 ¥4,500 / 硕士 ¥3,500 / 本科 ¥800；二等奖 ¥3,000 / ¥2,500 / ¥500；三等奖博士 ¥1,700。不含住宿与保险。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to full-time Bachelor’s, Master’s, or PhD study at XJTU.',
        zh: '被西安交通大学全日制本硕博项目录取的非中国籍公民。',
      },
      {
        en: 'Must pass compulsory annual academic review for continuation or tier adjustment.',
        zh: '须参加年度学业评审以决定续奖或档位调整。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
]
