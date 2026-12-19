import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  'international-chinese-language-teachers': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500–¥3,500/mo by category + Insurance',
      zh: '免学费 + 校内宿舍 + 按类别 ¥2,500–¥3,500/月 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15',
      zh: 'CLEC 年度批次：春季约 10 月 31 日 · 秋季约 4 月中 / 5 月中',
    },
    degreeScope: {
      en: 'Language (4-Wk / 1-Sem / 1-Yr) · BA / MTCSOL / PhD',
      zh: '四周 / 一学期 / 一学年研修 · 本科 / 国际中文教育硕博',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 (in-service teachers up to 45)',
      zh: '16–35 周岁非中国籍人士（在职中文教师放宽至 45 周岁）',
    },
    officialSourceUrl: 'https://pmplatform.chinese.cn/ui/start/#/login_pmplatform/scopeId=1448562976223739906',
    missingFieldsNote: {
      en: 'Confirm 2027 intake batch dates and HSK/HSKK thresholds on chinese.cn',
      zh: '2027 具体批次截止日期与 HSK/HSKK 分数线以中外语言交流合作中心官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  'nanjing-audit-university-mofcom-maud': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'MOFCOM benchmark: Tuition + Dorm + ¥3,000/mo + One-off settlement',
      zh: '商务部奖学金参考标准：免学费与宿舍 + ¥3,000/月 + 安置费（以当期简章为准）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual recommended embassy submission around Jun 6 (verify 2027)',
      zh: '官方 FAQ 建议每年 6 月 6 日前完成使馆推荐（2027 具体日期待确认）',
    },
    degreeScope: {
      en: 'Master of Auditing (English-taught MOFCOM track)',
      zh: '审计硕士（全英文授课商务部援外项目）',
    },
    nationalityScope: {
      en: 'Developing-country officials/auditors endorsed by Chinese Embassy',
      zh: '经中国驻当地使馆经商处推荐的发展中国家公职及审计人员',
    },
    officialSourceUrl: 'https://apply.nausie.cucas.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 embassy recommendation cutoff and allowance schedule pending NAU notice',
      zh: '2027 使馆经商处推荐截止日期及具体津贴细则待南京审计大学当期通知确认',
    },
    verifiedAt: '2026-12-19',
  },
  'bfsu-iclt-one-semester-spring-2027': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500/mo + Comprehensive insurance',
      zh: '免学费 + 校内宿舍 + ¥2,500/月生活费 + 综合医疗保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2026-12-30',
    cycleWindowHint: {
      en: 'Spring 2027 cutoff: Dec 30, 2026 · Recommending institution required',
      zh: '2027 春季截止：2026 年 12 月 30 日 · 须经推荐机构审核',
    },
    degreeScope: {
      en: 'One-Semester Chinese Language Study (Spring 2027)',
      zh: '一学期中文研修生（2027 年春季）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK/HSKK requirements',
      zh: '符合 CLEC 汉语水平要求且通过推荐机构申报的非中国籍学生',
    },
    officialSourceUrl: 'https://pmplatform.chinese.cn/ui/start/#/login',
    verifiedAt: '2026-12-19',
  },
  'gap-chinese-scholarship-bfsu-iclt-degree-programs-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500 (BA) / ¥3,000 (MA)/mo + Insurance',
      zh: '免学费与宿舍 + 本科 ¥2,500 / 硕士 ¥3,000/月 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual degree cycle typically closes mid-May (2026 May cycle closed)',
      zh: '学历项目通常每年 5 月中旬截止（2026 年 5 月周期已关闭，待 2027 简章）',
    },
    degreeScope: {
      en: 'Bachelor & Master in International Chinese Language Education',
      zh: '国际中文教育本科及硕士学历项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting BFSU & CLEC HSK thresholds',
      zh: '符合北外与 CLEC 汉语成绩标准的非中国籍学生',
    },
    officialSourceUrl: 'https://osao.bfsu.edu.cn/info/2462/6812.htm',
    missingFieldsNote: {
      en: '2027 degree application opening and cutoff pending update on osao.bfsu.edu.cn',
      zh: '2027 年度学历项目具体开放与截止时间待北外留学生办公室官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-chinese-scholarship-blcu-iclt-degree-programs-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥3,000 (MA) / ¥3,500 (PhD)/mo + Insurance',
      zh: '免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual September degree cycle typically closes Apr–May (2026 closed)',
      zh: '9 月入学学历项目通常 4–5 月截止（2026 周期已关闭，待 2027 简章）',
    },
    degreeScope: {
      en: 'Master & Doctorate in International Chinese Language Education',
      zh: '国际中文教育硕士及博士学历项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 (teachers up to 45) meeting HSK rules',
      zh: '16–35 周岁（在职教师至 45 岁）且符合北语 HSK 要求的非中国籍考生',
    },
    officialSourceUrl: 'https://admission.blcu.edu.cn/en/2026/0303/c1148a3044/page.htm',
    missingFieldsNote: {
      en: 'Exact 2027 Master/PhD ICLT closing date pending BLCU Admissions update',
      zh: '2027 届北语硕博学历奖学金精确截止日待官网新简章发布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-bnu-2026-iclts-degree-coverage': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500 (BA) / ¥3,000 (MA)/mo + Insurance',
      zh: '免学费与宿舍 + 本科 ¥2,500 / 硕士 ¥3,000/月 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual degree track usually opens Mar–May (2026 cycle closed)',
      zh: '学历项目通常每年 3–5 月开放申报（2026 年度已关闭）',
    },
    degreeScope: {
      en: 'TCSOL Bachelor & International Chinese Language Education Master',
      zh: '汉语国际教育本科及国际中文教育硕士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting BNU & CLEC admission criteria',
      zh: '符合北师大及 CLEC 招生标准的非中国籍学生',
    },
    officialSourceUrl: 'https://admission-is.bnu.edu.cn/english/international/internationalchinese/index.html',
    missingFieldsNote: {
      en: '2027 intake calendar pending update on admission-is.bnu.edu.cn',
      zh: '2027 年度具体开放及截止日期请留意北师大国际学生招生网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-scws-cuit-belt-and-road-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Chengdu Belt & Road municipal grant (tier per annual notice)',
      zh: '成都市“一带一路”政府资助（具体分档金额以当期通知为准）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/summer municipal review at CUIT (verify 2027 window)',
      zh: '成信大年度春季/夏季校内评审（2027 窗口待官方简章发布）',
    },
    degreeScope: {
      en: 'Master (AI / Environmental Science & Eng / Social Work)',
      zh: '硕士研究生（人工智能 / 环境科学与工程 / 社会工作）',
    },
    nationalityScope: {
      en: 'Citizens of Belt and Road partner countries admitted to CUIT',
      zh: '被成都信息工程大学录取的“一带一路”沿线国家留学生',
    },
    officialSourceUrl: 'https://gjjl.cuit.edu.cn/__local/B/63/09/9593ECA72B1551BDAF3BE3A3CDC_C3F5B058_B8FA5.pdf',
    missingFieldsNote: {
      en: 'Exact RMB award amount and 2027 submission date not published in accessible PDF extract',
      zh: '公开 PDF 摘要未载明具体人民币资助额及 2027 截止日期，需向校方确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-scws-cuit-chengdu-sister-cities-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Chengdu Sister Cities municipal grant (tier per annual notice)',
      zh: '成都市国际友城留学生政府资助（金额以当期市级批复为准）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual municipal nomination window at CUIT (verify 2027)',
      zh: '随成信大年度国际研究生招生周期申报（待确认 2027 日期）',
    },
    degreeScope: {
      en: 'Master (AI / Environmental Science & Eng / Social Work)',
      zh: '硕士研究生（人工智能 / 环境科学与工程 / 社会工作）',
    },
    nationalityScope: {
      en: 'International applicants from Chengdu official sister cities',
      zh: '来自成都市国际友好城市且符合校方录取条件的外国学生',
    },
    officialSourceUrl: 'https://gjjl.cuit.edu.cn/__local/B/63/09/9593ECA72B1551BDAF3BE3A3CDC_C3F5B058_B8FA5.pdf',
    missingFieldsNote: {
      en: 'Exact award tier, accommodation policy, and 2027 deadline pending CUIT notice',
      zh: '具体资助等次、住宿安排与 2027 截止时间待成都信息工程大学官方公布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-final-cdutcm-chengdu-government-freshman-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: '¥25,000/yr (Master) · ¥30,000/yr (PhD) annual freshman award',
      zh: '硕士 ¥25,000/学年 · 博士 ¥30,000/学年（成都市政府新生奖学金）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Arranged via subsequent CDUTCM admissions notice (verify 2027)',
      zh: '由成都中医药大学后续招生通知另行安排（2027 窗口待公布）',
    },
    degreeScope: {
      en: 'Master / Doctorate (Freshman Sister-City & Belt & Road tracks)',
      zh: '硕士 / 博士新生（含国际友城与“一带一路”专项）',
    },
    nationalityScope: {
      en: 'Incoming non-Chinese graduate students (Sister-City / BRI eligible)',
      zh: '符合成都市友城或“一带一路”条件的成都中医药大学非中国籍硕博新生',
    },
    officialSourceUrl: 'https://zyd.cdutcm.edu.cn/gjjyxy/zsxx/wjxs/content_113491',
    missingFieldsNote: {
      en: 'Exact 2027 application dates deferred to follow-up university notice',
      zh: '2027 年度具体开放与截止日期以成都中医药大学后续公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-final-cdutcm-sichuan-government-freshman-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: '¥25,000/yr (Master) · ¥30,000/yr (PhD) Sichuan provincial grant',
      zh: '硕士 ¥25,000/学年 · 博士 ¥30,000/学年（四川省外国留学生政府奖学金）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Submitted with CDUTCM admission application (verify 2027 dates)',
      zh: '向学校提交入学申请时同步申报（2027 年度单列截止日待确认）',
    },
    degreeScope: {
      en: 'Master / Doctorate (Freshman)',
      zh: '硕士 / 博士研究生新生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants admitted to CDUTCM',
      zh: '报考成都中医药大学并符合四川省资助条件的非中国籍新生',
    },
    officialSourceUrl: 'https://zyd.cdutcm.edu.cn/gjjyxy/zsxx/wjxs/content_113491',
    missingFieldsNote: {
      en: 'No separate 2027 scholarship cutoff published yet on zyd.cdutcm.edu.cn',
      zh: '官网简章未单列 2027 年度奖学金截止日，提交前请与国际教育学院核对',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-local-dufe-iclts': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500–¥3,000/mo + Insurance (CLEC std)',
      zh: '免学费与校内宿舍 + ¥2,500–¥3,000/月 + 综合医疗保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle batches: Sep 15 & Oct 31 (verify 2027 DUFE batches)',
      zh: '参考上期批次：9 月 15 日与 10 月 31 日（2027 东财批次待更新）',
    },
    degreeScope: {
      en: 'Chinese Language Study & Degree Tracks (ICLT @ DUFE)',
      zh: '东北财经大学国际中文教师奖学金进修及学历项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK/age rules',
      zh: '符合 CLEC 汉语成绩与年龄要求的非中国籍学生',
    },
    officialSourceUrl: 'https://sie.dufe.edu.cn/content_96693.html',
    missingFieldsNote: {
      en: 'Confirm 2027 Spring/Fall intake batch dates on sie.dufe.edu.cn',
      zh: '2027 春/秋季接收批次及截止日期需在东北财经大学官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave3-dgut-international-master-freshman-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '¥20,000/yr for 2 years (covers full published master tuition)',
      zh: '¥20,000/学年（资助 2 年，全额覆盖公布硕士学费）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Awarded to registered incoming international master students (verify 2027)',
      zh: '面向完成注册的国际硕士新生自动/同步评定（2027 招生简章待确认）',
    },
    degreeScope: {
      en: 'Master (Software Engineering / International Business)',
      zh: '硕士研究生（软件工程 / 国际商务）',
    },
    nationalityScope: {
      en: 'Registered incoming international master students at DGUT',
      zh: '在东莞理工学院完成注册的外国来华硕士新生',
    },
    officialSourceUrl: 'https://yjs.dgut.edu.cn/info/1842/22126.htm',
    missingFieldsNote: {
      en: 'Paired separately with living stipend; confirm 2027 registration cutoff on yjs.dgut.edu.cn',
      zh: '生活补助另行计算；2027 入学与注册截止时间以东莞理工研究生院公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave3-dgut-international-master-living-stipend': {
    tuition: 'none',
    stipendCnyPerMonth: 1000,
    stipendRangeNote: {
      en: '¥10,000/yr for 2 years (¥1,000/mo paid over 10 months)',
      zh: '¥10,000/学年（资助 2 年，每年按 10 个月发放 ¥1,000/月）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Granted upon full master registration at DGUT (verify 2027 FAQ)',
      zh: '随国际硕士新生注册发放（2027 年度政策以研究生院新版问答为准）',
    },
    degreeScope: {
      en: 'Master (Software Engineering / International Business)',
      zh: '硕士研究生（软件工程 / 国际商务）',
    },
    nationalityScope: {
      en: 'Registered incoming international master students at DGUT',
      zh: '在东莞理工学院完成注册的外国来华硕士新生',
    },
    officialSourceUrl: 'https://yjs.dgut.edu.cn/info/1842/22126.htm',
    missingFieldsNote: {
      en: 'Tuition covered under DGUT Freshman Scholarship; confirm 2027 intake dates',
      zh: '学费由新生奖学金另行覆盖；2027 入学时间节点需核对官网最新公告',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-chinese-scholarship-ecnu-iclt-degree-programs-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500 (BA) / ¥3,000 (MA)/mo + Insurance',
      zh: '免学费与宿舍 + 本科 ¥2,500 / 硕士 ¥3,000/月 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual degree cycle usually closes Apr–May (2026 cycle closed)',
      zh: '学历项目通常每年 4–5 月截止（2026 周期已关闭，待 2027 简章）',
    },
    degreeScope: {
      en: 'Bachelor (4 Chinese-language tracks) & Master (ICLE)',
      zh: '本科（四类中文相关专业）及国际中文教育硕士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting ECNU & CLEC HSK requirements',
      zh: '符合华东师大及 CLEC 汉语成绩标准的非中国籍学生',
    },
    officialSourceUrl: 'https://lxs.ecnu.edu.cn/sk_scholarship_undergraduate_international_chinese_language_teachers_scholarship/list.htm',
    missingFieldsNote: {
      en: '2027 degree application window pending update on lxs.ecnu.edu.cn',
      zh: '2027 届学历项目网申日期待华东师大国际教育中心官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-chinese-scholarship-fudan-iclt-degree-programs-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'CLEC std: Full tuition + Dorm + ¥2,500 (BA) / ¥3,000 (MA)/mo',
      zh: 'CLEC 标准：免学费与宿舍 + 本科 ¥2,500 / 硕士 ¥3,000/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring cycle typically closes Apr–May (2027 unannounced)',
      zh: '通常于每年春季 4–5 月截止（2027 周期尚未公布）',
    },
    degreeScope: {
      en: 'Chinese Language Bachelor & ICLE Master',
      zh: '汉语言本科（对外）及国际中文教育硕士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting Fudan & CLEC standards',
      zh: '符合复旦大学与 CLEC 录取条件的非中国籍学生',
    },
    officialSourceUrl: 'https://iso.fudan.edu.cn/xsjxj/list.htm',
    missingFieldsNote: {
      en: 'Exact 2027 closing dates and Fudan quota to verify on iso.fudan.edu.cn',
      zh: '2027 年度精确截止日与名额安排待复旦外国留学生工作处公布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-local-gxmu-guangxi-government-asean-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full Guangxi Gov ASEAN scholarship (Chinese-taught study at GXMU)',
      zh: '广西政府东盟国家留学生全额奖学金（广西医大中文授课项目）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring provincial window (2026 cycle closed; verify 2027)',
      zh: '年度春季省级评审周期（2026 窗口已闭，待 2027 通知）',
    },
    degreeScope: {
      en: 'Degree programs (Chinese-taught at GXMU)',
      zh: '学历项目（广西医科大学中文授课专业）',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN member states',
      zh: '东盟成员国公民',
    },
    officialSourceUrl: 'https://gjy.gxmu.edu.cn/cn/zsxc/jxj/t231826.html',
    missingFieldsNote: {
      en: 'Exact 2027 monthly allowance and closing date pending GXMU notice',
      zh: '2027 具体月生活费标准与申请截止日待广西医科大学官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-scws-gxmzu-guangxi-asean-scholarship-2025': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + published BA/MA living allowance (2025/26 ref)',
      zh: '免学费与宿舍 + 本硕生活费补助（2025/26 历史简章标准）',
    },
    accommodation: 'full',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Historical 2025/26 guide; check GXMZU portal for 2027 ASEAN cycle',
      zh: '2025/26 历史指南保留条目；2027 东盟奖学金请核对广西民大官网',
    },
    degreeScope: {
      en: 'Bachelor / Master',
      zh: '本科 / 硕士学历生',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN member states',
      zh: '东盟国家公民',
    },
    officialSourceUrl: 'https://gjjy.gxmzu.edu.cn/__local/F/E4/2A/0EBD8315DFEDDE105ED7949D3DD_AA43A7E0_1656B.pdf',
    missingFieldsNote: {
      en: '2027 cycle update and current monthly stipend pending GXMZU announcement',
      zh: '2027 年度最新开放周期及月生活费标准待广西民族大学发布新简章',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-0805-scw-glut-guangxi-asean-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Guangxi Gov ASEAN award at GLUT (amount per annual provincial quota)',
      zh: '广西政府东盟奖学金（桂林理工，资助额度以当年教育厅批复为准）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring provincial window (verify 2027 dates on gj.glut.edu.cn)',
      zh: '年度春季省级评审（2027 具体日期请在桂林理工国教院官网确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN member countries admitted to GLUT',
      zh: '被桂林理工大学录取的东盟国家留学生',
    },
    officialSourceUrl: 'https://gj.glut.edu.cn/info/1072/3787.htm',
    missingFieldsNote: {
      en: 'Accessible 2026 text omits exact RMB stipend and 2027 deadline',
      zh: '现有 2026 公开文本未列明具体人民币生活费及 2027 申请截止日',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-local-strong-muhn-asean-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Hainan / MUHN ASEAN Scholarship track (tier per annual notice)',
      zh: '海南医科大学东盟奖学金专项（具体资助梯度以当年简章为准）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring cycle (typically around May; verify 2027 dates)',
      zh: '通常于每年春季（约 5 月）评审，2027 年度日期待校方公布',
    },
    degreeScope: {
      en: 'Bachelor / Graduate',
      zh: '本科及研究生学历生',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN countries applying to MUHN',
      zh: '报考海南医科大学的东盟国家留学生',
    },
    officialSourceUrl: 'https://muhn.edu.cn/gjxy/info/1432/30314.htm',
    missingFieldsNote: {
      en: 'Exact coverage, monthly stipend, and 2027 deadline pending MUHN notice',
      zh: '学费住宿减免比例、月补贴数额及 2027 截止日待海南医大官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-ne-imu-autonomous-region-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition + Registration + Dorm + Living allowance + Insurance',
      zh: '全免学费、注册费与校内住宿 + 月生活费补助 + 综合医疗保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring regional nomination via IMU portal (verify 2027)',
      zh: '年度春季自治区评审（2027 申报窗口请在内蒙古大学系统核实）',
    },
    degreeScope: {
      en: 'Full-time Master / Doctorate',
      zh: '全日制硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Citizens of Mongolia meeting IMU graduate entry rules',
      zh: '符合内蒙古大学研究生入学条件的蒙古国公民',
    },
    officialSourceUrl: 'https://isms.imu.edu.cn/stu/#/login',
    missingFieldsNote: {
      en: 'Exact monthly RMB stipend and 2027 cutoff pending IMU portal notice',
      zh: '具体月生活费数额及 2027 网申截止日以内蒙古大学留学生平台公布为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-nju-2026-iclts-degree-coverage': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500 (BA) / ¥3,000 (MA)/mo + Insurance',
      zh: '免学费与宿舍 + 本科 ¥2,500 / 硕士 ¥3,000/月 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CLEC degree track typically closes Apr–May (2026 closed)',
      zh: 'CLEC 学历项目通常每年 4–5 月截止（2026 校方受理期已关闭）',
    },
    degreeScope: {
      en: 'Chinese Language & Literature (TCSOL BA) & ICLE Master',
      zh: '汉语言文学本科（汉语国际教育方向）及国际中文教育硕士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting NJU & CLEC HSK benchmarks',
      zh: '符合南京大学及 CLEC 汉语水平条件的非中国籍学生',
    },
    officialSourceUrl: 'https://hwxy.nju.edu.cn/English/StudyatNJU/Scholarships/InternationalChineseLanguageTeachersScholarship/index.html',
    missingFieldsNote: {
      en: '2027 host reception window pending update on hwxy.nju.edu.cn',
      zh: '2027 年度南京大学受理周期及截止日期请留意海外教育学院官网',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nnw-nxmu-ningxia-government': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full regional funding (Postgrad) · ¥20,000 award (outstanding UG)',
      zh: '研究生全额资助（免学费住宿含医保）· 优秀自费本科新生奖 ¥20,000',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Ningxia regional cycle (verify 2027 dates on nxmu.edu.cn)',
      zh: '宁夏自治区政府年度评审周期（2027 申报日期待校方发布）',
    },
    degreeScope: {
      en: 'MBBS / Bachelor & Clinical Medicine Master',
      zh: '临床医学本科（MBBS）及硕士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese medical applicants admitted to NXMU',
      zh: '报考宁夏医科大学的优秀非中国籍医学学历生',
    },
    officialSourceUrl: 'https://www.nxmu.edu.cn/gjjy/info/1034/1325.htm',
    missingFieldsNote: {
      en: 'Exact 2027 application dates and monthly PG allowance pending NXMU notice',
      zh: '2027 年度申请起止时间及研究生具体月补贴标准待官网更新确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-nenu-2026-iclts-bachelor-language-coverage': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500/mo + Comprehensive insurance',
      zh: '免学费与宿舍 + ¥2,500/月生活费 + 综合医疗保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/fall CLEC cycle (2026 host deadline closed)',
      zh: '遵循 CLEC 春秋季年度批次（2026 校内受理期已结束）',
    },
    degreeScope: {
      en: 'TCSOL Bachelor & One-Year Chinese Language and Literature',
      zh: '汉语国际教育本科及汉语言文学一年期研修生',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 meeting CLEC HSK rules',
      zh: '16–35 周岁且符合 CLEC 汉语成绩标准的非中国籍学生',
    },
    officialSourceUrl: 'https://iso.nenu.edu.cn/chinese/info/1039/2045.htm',
    missingFieldsNote: {
      en: '2027 host batch dates pending update on iso.nenu.edu.cn',
      zh: '2027 年东北师大具体接收批次与截止日待留学生处网站更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nnw-nwupl-xian-belt-road': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Xi’an Belt & Road municipal monthly stipend (paid 10 mos/yr)',
      zh: '西安市“一带一路”奖学金（每年按 10 个月发放生活补贴）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle closed Jun 20 with admission application (verify 2027)',
      zh: '参考上届于 6 月 20 日随入学申请一并截止（2027 具体日期待确认）',
    },
    degreeScope: {
      en: 'Chinese Language / Bachelor / Master / Doctorate',
      zh: '汉语进修 / 本科 / 硕士 / 博士全层次新生',
    },
    nationalityScope: {
      en: 'New international students from Belt and Road countries at NWUPL',
      zh: '报考西北政法大学的“一带一路”沿线国家国际新生',
    },
    officialSourceUrl: 'https://gjc.nwupl.edu.cn/lhlh/qsxx/147670.htm',
    missingFieldsNote: {
      en: 'Exact 2027 municipal RMB stipend rate and closing date pending NWUPL notice',
      zh: '2027 年度月补贴具体标准及确切截止日待西北政法大学国际交流处公布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nnw-nwupl-central-asian-five-countries': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + listed study expenses (Xi’an special plan)',
      zh: '免学费与宿舍 + 列明的学习相关费用（西安市专项全额资助）',
    },
    accommodation: 'full',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle closed Jun 20 alongside admission (verify 2027)',
      zh: '参考往年随入学申请于 6 月 20 日前提交（2027 新简章待公布）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Law & related tracks)',
      zh: '本科 / 硕士 / 博士（法学等专项培养项目）',
    },
    nationalityScope: {
      en: 'Citizens of the 5 Central Asian countries (KZ/KG/TJ/TM/UZ)',
      zh: '中亚五国（哈、吉、塔、土、乌）符合条件的留学生',
    },
    officialSourceUrl: 'https://gjc.nwupl.edu.cn/lhlh/qsxx/147670.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 quota, monthly allowance, and exact June cutoff on gjc.nwupl.edu.cn',
      zh: '2027 届名额、生活补贴及 6 月具体截止日期以西北政法大学最新通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-pku-depth-yenching-fellowship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + Stipend + Travel + Insurance + Fieldwork',
      zh: '全额免学费与住宿 + 生活津贴 + 往返旅费 + 医保 + 指定调研资助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2027 Intake: Intl closed Nov 30, 2026 · HMT online closes Jan 8, 2027',
      zh: '2027 级：国际生 2026-11-30 已截止 · 港澳台网申 2027-01-08 截止',
    },
    degreeScope: {
      en: 'Master in China Studies (1-yr funding; 2nd-yr conditional)',
      zh: '中国学硕士（第 1 年全额资助；第 2 年依学业考核续期）',
    },
    nationalityScope: {
      en: 'Global international, HMT & Mainland China tracks (separate portals)',
      zh: '面向国际、港澳台及中国内地申请者（分通道独立评审）',
    },
    officialSourceUrl: 'https://www.isd.pku.edu.cn/en/detail.php?id=756',
    missingFieldsNote: {
      en: 'Exact monthly RMB stipend figure varies by cohort; international Sept 2027 cycle closed',
      zh: '月生活费具体数额依届别公布；国际生 2027 秋季入学窗口已关闭',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-lixin-shanghai-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'SGS Class A: Tuition+Dorm+¥2,500 (UG) · Class B: Tuition+Ins',
      zh: '上海市政府奖学金 A 类全奖（含本科 ¥2,500/月）· B 类免学费与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Shanghai municipal window (spring; verify 2027 dates)',
      zh: '上海市政府奖学金年度春季申请窗口（2027 具体日期待立信官网更新）',
    },
    degreeScope: {
      en: 'Bachelor (International Economics & Trade / Finance)',
      zh: '本科（国际经济与贸易 / 金融学）',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming bachelor applicants to Lixin',
      zh: '报考上海立信会计金融学院的非中国籍本科新生',
    },
    officialSourceUrl: 'https://en.lixin.edu.cn/Scholarship/list.htm',
    missingFieldsNote: {
      en: '2027 SGS portal dates pending publication on en.lixin.edu.cn',
      zh: '2027 年度上海市政府奖学金具体报名时间待上海立信官网公布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mve-root-sta-shanghai-government-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'SGS Master std: Class A Full (¥3,000/mo) or Class B Partial (verify STA)',
      zh: '上海市政府硕士标准参考（A 类含 ¥3,000/月；具体以 STA 当期简章为准）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Tied to Intercultural Communication MA admission (~May 15 ref)',
      zh: '与跨文化交流学硕士招生同步（往期参考 5 月 15 日截止）',
    },
    degreeScope: {
      en: 'Master in Intercultural Communication (STA)',
      zh: '跨文化交流学硕士（上海戏剧学院指定专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants to STA Intercultural Communication MA',
      zh: '报考上海戏剧学院跨文化交流学硕士的非中国籍申请人',
    },
    officialSourceUrl: 'https://iso.sta.edu.cn/e7/0e/c28a124686/page.htm',
    missingFieldsNote: {
      en: 'STA 2027 award tier allocation and closing date pending iso.sta.edu.cn update',
      zh: '2027 届具体资助等次配额及截止日期以上戏留学生办公室新简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-2-shupl-belt-road-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 1000,
    stipendRangeNote: {
      en: 'Three tiers: Class A includes Tuition + Dorm + ¥1,000/mo stipend',
      zh: '设三类资助：一等含免学费 + 校内住宿 + ¥1,000/月生活补贴',
    },
    accommodation: 'full',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual regulatory window: Nov – May 30 (verify 2027 cycle)',
      zh: '办法规定每年 11 月至次年 5 月 30 日受理（2027 年度待官网确认）',
    },
    degreeScope: {
      en: 'Bachelor (International Law / E-Commerce Law)',
      zh: '本科（国际法 / 电子商务法等专业）',
    },
    nationalityScope: {
      en: 'International applicants from Belt and Road countries at SHUPL',
      zh: '报考上海政法学院的“一带一路”沿线国家留学生',
    },
    officialSourceUrl: 'https://iso.shupl.edu.cn/english/2017/0420/c3363a145473/page.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 May 30 intake schedule and insurance terms on iso.shupl.edu.cn',
      zh: '2027 届是否按 5 月 30 日截止及医保涵盖范围请与上海政法学院核对',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-chinese-scholarship-scnu-iclt-degree-programs-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'CLEC full package: Tuition+Dorm+¥2,500(BA)/¥3,000(MA)/¥3,500(PhD)/mo',
      zh: 'CLEC 全额：免学费住宿 + 本科 ¥2,500 / 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring degree window (~Apr–May; 2026 window closed)',
      zh: '学历项目通常每年春季 4–5 月截止（2026 周期已关闭）',
    },
    degreeScope: {
      en: 'Bachelor (Chinese Language) · Master & Doctorate (ICLE)',
      zh: '汉语言本科 · 国际中文教育硕士及博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting SCNU & CLEC HSK benchmarks',
      zh: '符合华南师大及 CLEC 汉语成绩要求的非中国籍学生',
    },
    officialSourceUrl: 'https://english.scnu.edu.cn/a/20260508/1634.html',
    missingFieldsNote: {
      en: '2027 degree prospectus and exact cutoff pending publication on english.scnu.edu.cn',
      zh: '2027 年度国际招生简章及具体截止日待华南师范大学英文官网发布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-breadth-sch-tju-international-chinese-language-teachers': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500 (BA/1-Yr) / ¥3,000 (MA)/mo + Insurance',
      zh: '免学费与宿舍 + 本科/研修 ¥2,500 / 硕士 ¥3,000/月 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC Spring (~Oct 31) & Fall (~Apr–May) host batches at TJU',
      zh: '按 CLEC 春季（10 月底）与秋季（4–5 月）批次在天津大学申报',
    },
    degreeScope: {
      en: 'Non-degree Chinese Study · BA (Cross-border E-Commerce) · MTCSOL',
      zh: '中文进修 · 跨境电商中文方向本科 · 国际中文教育硕士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 (teachers to 45) meeting HSK rules',
      zh: '16–35 周岁（在职教师至 45 岁）符合天津大学 HSK 要求的非中国籍学生',
    },
    officialSourceUrl: 'https://sie.tju.edu.cn/en/jxj/ChineseLanguageTeachers/202602/t20260206_324551.html',
    missingFieldsNote: {
      en: '2027 batch calendar pending update on sie.tju.edu.cn',
      zh: '2027 年度具体开放批次与截止日期请以天津大学国教院官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-ustc-youth-excellence-full-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'YES China / CSC Full Master package: Tuition + Dorm + Stipend + Ins.',
      zh: 'CSC 青年卓越计划全额：免学费与校内住宿 + 月生活费 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual YES China window typically Feb–Apr (2026 cycle closed)',
      zh: '青年卓越计划通常每年 2–4 月开放评审（2026 批次已结束）',
    },
    degreeScope: {
      en: 'Master (Scientific Management Leaders MBA @ USTC)',
      zh: '硕士项目（中国科大“科学管理领军人才”MBA）',
    },
    nationalityScope: {
      en: 'Mid-career public/enterprise leaders under 45 from partner countries',
      zh: '45 周岁以下具备相关工作履历的发展中及伙伴国家领军人才',
    },
    officialSourceUrl: 'https://ic.ustc.edu.cn/en/v7list.php?id=646',
    missingFieldsNote: {
      en: '2027 YES China MBA nomination cutoff pending USTC & CSC notice',
      zh: '2027 届具体校内预录取及 CSC 网申截止日待中科大国际学院公布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-chinese-scholarship-zjnu-iclt-degree-programs-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500(BA)/¥3,000(MA)/¥3,500(PhD)/mo + Ins.',
      zh: '免学费与宿舍 + 本科 ¥2,500 / 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual degree track closes spring (~Apr–May; 2026 closed)',
      zh: '学历项目通常每年春季 4–5 月截止（2026 学历批次已关闭）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate in International Chinese Education',
      zh: '国际中文教育本科 / 硕士 / 博士全学历路线',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting ZJNU & CLEC HSK/HSKK rules',
      zh: '符合浙师大与 CLEC 汉语水平及年龄条件的非中国籍考生',
    },
    officialSourceUrl: 'https://iso.zjnu.edu.cn/2018/0517/c19165a517272/page.htm',
    missingFieldsNote: {
      en: '2027 ZJNU ICLT degree deadline pending update on iso.zjnu.edu.cn',
      zh: '2027 年度浙师大国际中文教师奖学金截止日待官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'cug-international-chinese-language-teachers-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500–¥3,000/mo (non-4-wk tracks) + Insurance',
      zh: '免学费与校内宿舍 + ¥2,500–¥3,000/月（四周项目除外）+ 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC batches (Spring ~Oct 31 / Fall ~May 15; verify 2027 on eniec.cug.edu.cn)',
      zh: '遵循 CLEC 批次周期（2027 届准确日期请核对地大国际教育学院官网）',
    },
    degreeScope: {
      en: '1-Semester / 1-Year Chinese Study & MTCSOL (Agency 10491)',
      zh: '一学期 / 一学年研修及国际中文教育硕士（代码 10491）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 (teachers to 45)',
      zh: '16–35 周岁非中国籍人士（在职教师放宽至 45 周岁）',
    },
    officialSourceUrl: 'https://eniec.cug.edu.cn/',
    missingFieldsNote: {
      en: 'Prior notice contained a year typo; confirm 2027 dates on eniec.cug.edu.cn & chinese.cn',
      zh: '原公告存在年份笔误，2027 届准确截止日期请直接核对 eniec.cug.edu.cn 与 chinese.cn',
    },
    verifiedAt: '2026-12-19',
  },
  'minnan-normal-university-scholarship-9073f4c76b3443d182e00dfd': {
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
      en: 'Annual reference window through ~Jun 20 (verify 2027 on oes.mnnu.edu.cn)',
      zh: '参考往年申请开放期截至 6 月 20 日（2027 待闽南师大官网确认）',
    },
    degreeScope: {
      en: 'Chinese Language & ICLT tracks',
      zh: '国际中文教师奖学金各类进修/学历项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC standards',
      zh: '符合中外语言交流合作中心条件的非中国籍学生',
    },
    officialSourceUrl: 'https://oes.mnnu.edu.cn/info/1024/5857.htm',
    missingFieldsNote: {
      en: 'Confirm exact 2027 CLEC & MNNU cutoffs on oes.mnnu.edu.cn',
      zh: '2027 精确截止日期请在闽南师大外事处官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  'shenzhen-university-scholarship-500126675d57683797b33ae4': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'ICLT: Full tuition + Dorm + ¥2,500/mo + Insurance',
      zh: 'ICLT 标准资助：免学费住宿 + ¥2,500/月 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC annual batches (Spring Oct 31 / Fall May 15)',
      zh: '遵循 CLEC 年度批次安排（春季 10 月底 / 秋季约 5 月中）',
    },
    degreeScope: {
      en: 'Chinese Study (ICLT @ SZU)',
      zh: '深圳大学国际中文教师奖学金',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC standards',
      zh: '符合 CLEC HSK 条件的非中国籍申请者',
    },
    officialSourceUrl: 'https://lxs.szu.edu.cn/lxsh/jxj/jxjsq/gdslyjxj.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 SZU ICLT host batch schedule on lxs.szu.edu.cn',
      zh: '请核实深圳大学 2027 年度 ICLT 接收批次简章',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-schwarzman-scholars-tsinghua': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition + Schwarzman College room & board + Travel + Personal stipend + Ins.',
      zh: '全额学费 + 苏世民书院食宿 + 往返机票 + 个人生活津贴 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Class of 2028–2029: Mainland/HMT Mar–May 2027 · Global Apr–Sep 2027',
      zh: '2028–2029 级窗口：中国区 2027 年 3–5 月 · 全球通道 2027 年 4–9 月',
    },
    degreeScope: {
      en: '1-Year Master of Global Affairs (English-taught @ Tsinghua)',
      zh: '一年制全球事务硕士（清华大学苏世民书院，全英文授课）',
    },
    nationalityScope: {
      en: 'Global applicants aged 18–28 with undergraduate degree & English fluency',
      zh: '18–28 周岁具备本科学位及流利英语能力的全球优秀青年',
    },
    officialSourceUrl: 'https://www.schwarzmanscholars.org/admissions/',
    missingFieldsNote: {
      en: 'Exact 2027 calendar closing day & annual USD personal stipend published at cycle launch',
      zh: '2027 年度精确截止日与个人津贴具体金额随当期简章正式公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-yenching-academy-china-studies': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition + Yenching dorm + Monthly stipend + Round-trip flight + Fieldwork',
      zh: '全额学费 + 燕京学堂住宿 + 月度生活津贴 + 往返交通 + 调研补助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2027 Intake: Intl closed Nov 30, 2026 · HMT closes Jan 8, 2027 (annual Oct–Nov)',
      zh: '2027 级：国际生已于 2026-11-30 截止 · 港澳台 2027-01-08 截止（常规 10–11 月）',
    },
    degreeScope: {
      en: 'Master in China Studies (English-taught, Peking University)',
      zh: '中国学硕士（北京大学燕京学堂，全英文授课）',
    },
    nationalityScope: {
      en: 'International, HMT & Mainland China graduates with strong leadership record',
      zh: '面向全球国际学生、港澳台及中国内地优秀本科毕业生',
    },
    officialSourceUrl: 'https://www.isd.pku.edu.cn/en/detail.php?id=756',
    missingFieldsNote: {
      en: 'Monthly stipend rate fixed per cohort; international Sept 2027 track closed Nov 30, 2026',
      zh: '月津贴金额按届核定；国际生 2027 秋季入学轮次已于 2026-11-30 截止',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-aflsp-bai-xian-tsinghua': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Bai Xian Asia Institute annual USD grant toward Tsinghua Master’s tuition & living',
      zh: '百贤亚洲研究院年度奖助金（支持清华大学亚洲未来领袖硕士学费与生活）',
    },
    accommodation: 'partial',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Aligned with Tsinghua graduate admissions rounds (typically Oct–Feb)',
      zh: '随清华大学国际研究生招生批次同步评定（通常 10 月至次年 2 月）',
    },
    degreeScope: {
      en: 'Full-time Master’s degrees across participating Tsinghua schools',
      zh: '清华大学指定院系全日制硕士学位项目',
    },
    nationalityScope: {
      en: 'Non-Chinese Asian citizens committed to cross-cultural East Asia dialogue',
      zh: '非中国籍亚洲国家或地区公民（须参加百贤夏令营等跨文化活动）',
    },
    officialSourceUrl: 'https://www.bxai.org/partner-universities/',
    missingFieldsNote: {
      en: 'Exact 2027 Tsinghua AFLSP slot allocation & USD award cap confirmed via Tsinghua grad portal',
      zh: '2027 届名额配额与年度美元资助上限以清华大学研究生招生网公布为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-aflsp-bai-xian-pku': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Bai Xian AFLSP scholarship via PKU Yenching Academy & designated tracks',
      zh: '百贤亚洲未来领袖奖学金（含北大燕京学堂等合作通道资助）',
    },
    accommodation: 'partial',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Aligned with Peking University & Yenching Academy admissions cycles',
      zh: '与北京大学国际研究生及燕京学堂申请批次同步评审',
    },
    degreeScope: {
      en: 'Master’s degrees (including Yenching Academy & designated PKU programs)',
      zh: '硕士学位项目（涵盖燕京学堂及北京大学指定合作品牌项目）',
    },
    nationalityScope: {
      en: 'Asian international applicants (including dedicated tracks per BXAI rules)',
      zh: '符合百贤亚洲研究院国别及跨文化交流要求的亚洲国际学生',
    },
    officialSourceUrl: 'https://www.bxai.org/partner-universities/',
    missingFieldsNote: {
      en: 'Confirm specific PKU school eligibility & 2027 closing dates on bxai.org and isd.pku.edu.cn',
      zh: '2027 年度北大具体合作院系范围及截止日请核对 bxai.org 与北大留学生网',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-cas-twas-anso-phd': {
    tuition: 'full',
    stipendCnyPerMonth: 6000,
    stipendRangeNote: {
      en: 'Tuition + ¥6,000–¥7,000/mo stipend + Travel allowance + Visa + Insurance',
      zh: '免学费 + ¥6,000–¥7,000/月生活津贴 + 国际旅费 + 签证补助 + 医保',
    },
    accommodation: 'none',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual window typically Nov – late Feb (~Feb 28; verify 2027 on anso.org.cn)',
      zh: '年度申请窗口通常为 11 月至次年 2 月底（2027 精确日期待 ANSO 公布）',
    },
    degreeScope: {
      en: 'Doctorate (PhD @ UCAS, USTC & CAS Institutes)',
      zh: '博士研究生（中国科学院大学 / 中国科学技术大学及各研究所）',
    },
    nationalityScope: {
      en: 'Non-Chinese PhD candidates under age 35 (TWAS sub-track for developing nations)',
      zh: '35 周岁以下非中国籍博士申请人（TWAS 子通道面向发展中国家）',
    },
    officialSourceUrl: 'https://www.anso.org.cn',
    missingFieldsNote: {
      en: 'Apply to EITHER UCAS or USTC (single host rule); exact 2027 Feb cutoff pending notice',
      zh: '仅限在国科大或中科大择一申报；2027 年 2 月具体截止日以当期简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-cas-anso-masters': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full tuition + ¥3,000/mo (up to 36 mos) + Travel + Visa + Insurance',
      zh: '免学费 + ¥3,000/月（最长 36 个月）+ 国际旅费 + 签证补助 + 综合医保',
    },
    accommodation: 'none',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual window typically Nov – late Feb (verify 2027 cutoff)',
      zh: '通常每年 11 月开放至次年 2 月下旬截止（待确认 2027 精确日期）',
    },
    degreeScope: {
      en: 'Master’s Degree (@ UCAS, USTC & CAS Institutes)',
      zh: '硕士研究生（中国科学院大学 / 中国科学技术大学及中科院院所）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens under age 30 holding a bachelor’s degree',
      zh: '30 周岁以下持有学士学位的非中国籍青年学者',
    },
    officialSourceUrl: 'https://www.anso.org.cn',
    missingFieldsNote: {
      en: 'Supervisor endorsement often required; exact 2027 closing date pending anso.org.cn',
      zh: '多数院系要求提前联系导师接收；2027 具体关网日期请留意 ANSO 官网',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-sco-university-scholarship-csc': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'CSC Full package: Tuition+Dorm+¥2,500(BA)/¥3,000(MA)/¥3,500(PhD)/mo+Ins',
      zh: 'CSC 全额资助：免学费住宿 + 本科 ¥2,500 / 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual dispatch window Jan–Apr via embassy/MOE & campuschina.org',
      zh: '通常每年 1–4 月经本国教育部或驻外使领馆及 CSC 平台申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / General & Senior Scholars (incl. prep Chinese)',
      zh: '本科 / 硕士 / 博士及进修生（含 1–2 年汉语预科）',
    },
    nationalityScope: {
      en: 'Citizens of Shanghai Cooperation Organization (SCO) member states',
      zh: '上海合作组织（SCO）成员国公民',
    },
    officialSourceUrl: 'https://www.campuschina.org',
    missingFieldsNote: {
      en: 'Country-specific 2027 embassy/MOE cutoffs vary across SCO member states',
      zh: '各上合组织成员国 2027 年具体推荐截止日由当地派遣机构发布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-brics-fudan-summer-school': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Program fee waiver / scholarship support per Fudan BRICS Development Inst. call',
      zh: '复旦大学 BRICS 研究中心按当期简章提供学费减免或专项参会资助',
    },
    accommodation: 'partial',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual summer session call typically opens spring (Mar–May)',
      zh: '上海暑期学校 BRICS 项目通常每年春季（3–5 月）开放报名',
    },
    degreeScope: {
      en: 'Short-term Summer Program (Undergraduate / Graduate / Young Researchers)',
      zh: '短期暑期学术项目（面向本科生 / 研究生及青年学者）',
    },
    nationalityScope: {
      en: 'Citizens/students from BRICS & BRICS+ partner nations',
      zh: '金砖国家及“金砖+”伙伴国高校在读学生与青年研究人员',
    },
    officialSourceUrl: 'https://fddi.fudan.edu.cn/',
    missingFieldsNote: {
      en: '2027 Shanghai Summer School BRICS dates and lodging subsidy confirmed each spring',
      zh: '2027 年暑期具体开班时间、住宿补贴及截止日以复旦发展研究院春季公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-clec-new-sinology-phd-fellowship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'Tuition + Living stipend (≥¥3,500/mo benchmark) + Research/Fieldwork grant',
      zh: '免学费 + 生活津贴（参照博士标准）+ 专项科研及调研补助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSP/New Sinology cycle typically closes late Feb (~Feb 28)',
      zh: '中外语言交流合作中心“新汉学计划”通常每年 2 月底截止网申',
    },
    degreeScope: {
      en: 'Full-time Ph.D. Fellowship & Joint Research Ph.D. (Humanities/Social Sciences)',
      zh: '来华攻读博士学位及中外联合培养博士项目（人文社科方向）',
    },
    nationalityScope: {
      en: 'Non-Chinese scholars meeting HSK 5 (degree) or HSK 3+ (joint research)',
      zh: '非中国籍学者（全博通常需 HSK5；联合研究一般需 HSK3 及以上）',
    },
    officialSourceUrl: 'https://www.chinese.cn/page/#/pcpage/csp',
    missingFieldsNote: {
      en: 'Exact 2027 Feb deadline and host university quotas pending CLEC CSP annual notice',
      zh: '2027 年度 2 月具体截止日期与各接收高校配额待 CLEC 正式简章公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-blcu-iclt-one-year-language': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500/mo + Comprehensive medical insurance',
      zh: '免学费 + 校内宿舍 + ¥2,500/月生活费 + 综合医疗保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Fall (Sep) intake: ~May 15 · Spring (Mar) intake: ~Oct 31',
      zh: '秋季（9 月入学）约 5 月 15 日截止 · 春季（3 月入学）约 10 月 31 日截止',
    },
    degreeScope: {
      en: 'One-Year Chinese Language Study (BLCU CLEC/ICLT)',
      zh: '一学年中文研修项目（北京语言大学国际中文教师奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 meeting HSK Level 3+ benchmarks',
      zh: '16–35 周岁具备相应 HSK 三级及以上成绩的非中国籍学生',
    },
    officialSourceUrl: 'https://admission.blcu.edu.cn/en/2026/0303/c1148a3044/page.htm',
    missingFieldsNote: {
      en: 'Confirm exact 2027 Sep intake closing day & HSKK thresholds on admission.blcu.edu.cn',
      zh: '2027 年 9 月入学批次精确截止日及 HSKK 分数要求以北语招生网更新为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-bfsu-iclt-one-year-language': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500/mo + Comprehensive medical insurance',
      zh: '免学费 + 校内宿舍 + ¥2,500/月生活费 + 综合医疗保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Fall (Sep) intake: ~May 15 · Spring (Mar) intake: ~Oct 31',
      zh: '秋季入学约 5 月 15 日截止 · 春季入学约 10 月 31 日截止',
    },
    degreeScope: {
      en: 'One-Year Chinese Language & Literature Study (BFSU ICLT)',
      zh: '一学年汉语言文学/中文研修项目（北京外国语大学 ICLT）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 with recommending institution endorsement',
      zh: '16–35 周岁且由推荐机构审核推荐的非中国籍中文学习者',
    },
    officialSourceUrl: 'https://osao.bfsu.edu.cn/info/2462/6812.htm',
    missingFieldsNote: {
      en: '2027 exact May/Oct batch dates and dual-system requirements pending osao.bfsu.edu.cn',
      zh: '2027 年度精确批次日及校内双系统填报要求待北外留学生办公室发布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-ecnu-iclt-one-year-language': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500/mo + Comprehensive medical insurance',
      zh: '免学费 + 校内宿舍 + ¥2,500/月生活费 + 综合医疗保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC annual batches: Spring ~Oct 31 · Fall ~Apr 15 / May 15',
      zh: '遵循 CLEC 批次：春季约 10 月 31 日 · 秋季约 4 月中 / 5 月中',
    },
    degreeScope: {
      en: 'One-Year / One-Semester Chinese Language Study (ECNU ICLT)',
      zh: '一学年 / 一学期中文进修项目（华东师范大学国际中文教师奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 meeting ECNU & CLEC HSK rules',
      zh: '16–35 周岁符合华东师大与 CLEC 汉语成绩要求的非中国籍学生',
    },
    officialSourceUrl: 'https://lxs.ecnu.edu.cn/en/',
    missingFieldsNote: {
      en: 'Verify 2027 ECNU host quota and exact May cutoff on lxs.ecnu.edu.cn',
      zh: '2027 年度华东师大接收名额与 5 月精确截止日请以 lxs.ecnu.edu.cn 为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-shnu-iclt-mtcsol-master': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥3,000/mo (MTCSOL Master std) + Insurance',
      zh: '免学费 + 校内宿舍 + ¥3,000/月（国际中文教育硕士标准）+ 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CLEC degree batch typically closes ~May 15 (verify 2027)',
      zh: '学历项目通常每年 5 月 15 日前后截止（2027 简章待上师大更新）',
    },
    degreeScope: {
      en: 'Master of Teaching Chinese to Speakers of Other Languages (MTCSOL)',
      zh: '国际中文教育专业硕士（MTCSOL，上海师范大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese bachelor holders aged ≤35 (teachers ≤45) with HSK 5+',
      zh: '35 周岁以下（在职教师 45 岁）具备本科学历及 HSK 5 级以上非中国籍考生',
    },
    officialSourceUrl: 'https://iao.shnu.edu.cn/ec/35/c20435a846901/page.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 MTCSOL interview schedule and exact closing date on iao.shnu.edu.cn',
      zh: '2027 届国际中文教育硕士面试安排及网申截止日以上海师大官网公布为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-sisu-iclt-language-fellowship': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + ¥2,500 (Language) / ¥3,000 (MTCSOL)/mo + Insurance',
      zh: '免学费与宿舍 + 研修 ¥2,500 / 硕士 ¥3,000/月 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC batches: Spring ~Oct 31 · Fall ~May 15 (dual SISU portal check)',
      zh: 'CLEC 批次：春季约 10 月底 · 秋季约 5 月中（须同步核对上外招生网）',
    },
    degreeScope: {
      en: '1-Semester / 1-Year Chinese Study & MTCSOL Master (SISU)',
      zh: '一学期 / 一学年汉语进修及国际中文教育硕士（上海外国语大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 (in-service teachers up to 45)',
      zh: '16–35 周岁（在职中文教师至 45 岁）非中国籍申请者',
    },
    officialSourceUrl: 'https://www.oisa.shisu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 SISU supplementary portal steps and closing dates pending oisa.shisu.edu.cn',
      zh: '2027 年上外内部补充申报流程及截止时间以留学生办公室官网通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-cupb-belt-road-energy-silk-road': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'CSC Silk Road: Tuition+Dorm+¥2,500(UG)/¥3,000(MA)/¥3,500(PhD)/mo+Ins',
      zh: 'CSC 丝绸之路全奖：免学费住宿 + 本 ¥2,500 / 硕 ¥3,000 / 博 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Dual CSC (11414) + CUPB portal: PG ~May 30 · UG ~Jun 15 (apply early)',
      zh: '须同步填报 CSC（代码 11414）与石大系统：硕博约 5 月 30 日 · 本科约 6 月 15 日',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Petroleum, Energy & Chemical Engineering)',
      zh: '本科 / 硕士 / 博士（石油天然气、能源与化学工程等优势学科）',
    },
    nationalityScope: {
      en: 'Citizens of Belt and Road partner countries applying to CUPB',
      zh: '报考中国石油大学（北京）的“一带一路”沿线国家留学生',
    },
    officialSourceUrl: 'https://www.cup.edu.cn/overseas/',
    missingFieldsNote: {
      en: 'Exact 2027 Silk Road quota and May/June cutoff pending CUPB Overseas portal update',
      zh: '2027 年度丝绸之路专项名额及精确截止日待中国石油大学（北京）官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-ncepu-belt-road-power-engineering': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'CSC-CUP (10054): Tuition+Dorm+¥3,000(MA)/¥3,500(PhD)/mo+Insurance',
      zh: 'CSC 高水平/高校研究生（10054）：免学费住宿 + 硕 ¥3,000 / 博 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC Type B / SCO Energy graduate window (~Jan–Mar)',
      zh: '年度 CSC Type B 及上合组织能源方向研究生窗口（一般 1–3 月）',
    },
    degreeScope: {
      en: 'Master / Doctorate (Electrical Engineering, Renewable Energy & Power Systems)',
      zh: '硕士 / 博士（电气工程、新能源与电力系统等能源特色方向）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens (incl. Belt & Road / SCO partner tracks, Agency 10054)',
      zh: '非中国籍硕博申请人（含“一带一路”与上合能源专项，代码 10054）',
    },
    officialSourceUrl: 'https://studyatncepu.ncepu.edu.cn/',
    missingFieldsNote: {
      en: 'Confirm 2027 NCEPU CSC pre-admission cutoff and SCO energy seats at studyatncepu.ncepu.edu.cn',
      zh: '2027 年华北电力大学预录取截止日及上合能源名额请以官网公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-spec-swjtu-belt-road-rail-engineering': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'CSC / Silk Road / Rail Track: Tuition+Dorm+¥3,000(MA)/¥3,500(PhD)/mo+Ins',
      zh: 'CSC/丝路轨道交通专项参考：免学费住宿 + 硕 ¥3,000 / 博 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC Type B & Belt & Road engineering cycle (~Jan–Mar/Apr)',
      zh: '年度 CSC 高水平研究生及“一带一路”工科周期（通常 1–4 月）',
    },
    degreeScope: {
      en: 'Master / Doctorate (Civil, Transportation & Rail Transit Engineering)',
      zh: '硕士 / 博士（土木工程、交通运输与轨道交通工程优势学科）',
    },
    nationalityScope: {
      en: 'Non-Chinese engineering graduates (priority for Belt & Road infrastructure partners)',
      zh: '非中国籍工科硕博申请者（优先支持“一带一路”基建与轨交合作国）',
    },
    officialSourceUrl: 'https://sie.swjtu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 SWJTU Belt & Road engineering quota & closing date pending sie.swjtu.edu.cn',
      zh: '2027 届西南交通大学具体工科奖学金名额及截止日待国际教育学院更新',
    },
    verifiedAt: '2026-12-19',
  },
}

export const SHARD_ADDITIONS: Scholarship[] = [
  {
    id: 'exp-spec-schwarzman-scholars-tsinghua',
    slug: 'exp-spec-schwarzman-scholars-tsinghua',
    name: {
      en: 'Schwarzman Scholars at Tsinghua University',
      zh: '清华大学苏世民学者项目奖学金',
    },
    providerType: 'other',
    universityIds: ['uni-tsinghua-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.schwarzmanscholars.org/admissions/',
    summary: {
      en: 'Flagship one-year Master of Global Affairs fellowship at Schwarzman College, Tsinghua University, covering full tuition, college room and board, round-trip flights, health insurance, study tours, and a personal stipend.',
      zh: '清华大学苏世民书院一年制全球事务硕士全额奖学金，涵盖全部学费、书院食宿、往返国际机票、综合医保、深度调研及个人生活津贴。',
    },
    eligibility: [
      {
        en: 'Completed undergraduate degree before program matriculation',
        zh: '入学前取得本科毕业证及学士学位',
      },
      {
        en: 'Aged 18–28 as of August 1 of the enrollment year',
        zh: '入学当年 8 月 1 日前年龄在 18 至 28 周岁之间',
      },
      {
        en: 'Demonstrated English proficiency (TOEFL / IELTS / Cambridge) and leadership potential',
        zh: '具备流利英文水平（托福/雅思/剑桥英语等）及突出领导力潜质',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-yenching-academy-china-studies',
    slug: 'exp-spec-yenching-academy-china-studies',
    name: {
      en: 'Yenching Academy Fellowship at Peking University',
      zh: '北京大学燕京学堂中国学奖学金',
    },
    providerType: 'other',
    universityIds: ['uni-peking-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.isd.pku.edu.cn/en/detail.php?id=756',
    summary: {
      en: 'Full fellowship for Peking University’s English-taught Master in China Studies, providing first-year tuition, Yenching Academy accommodation, round-trip airfare, monthly stipend, medical insurance, and field research support (second-year renewal conditional on academic standing).',
      zh: '北京大学燕京学堂全英文中国学硕士全额资助项目，覆盖首年学费、校内住宿、往返交通、月度津贴、医疗保险及调研经费（第二年按学业考核续期）。',
    },
    eligibility: [
      {
        en: 'Hold at least a bachelor’s degree in any discipline with strong academic record',
        zh: '持有任意学科本科以上学位且学业成绩优异',
      },
      {
        en: 'Apply under the appropriate track (International, HMT, or Mainland China)',
        zh: '按所属通道（国际生、港澳台或中国内地）在规定窗口期内提交申请',
      },
      {
        en: 'Meet English proficiency standards and demonstrate interest in interdisciplinary China studies',
        zh: '达到英语能力要求并对跨学科中国研究具有明确学术志趣',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-aflsp-bai-xian-tsinghua',
    slug: 'exp-spec-aflsp-bai-xian-tsinghua',
    name: {
      en: 'Asian Future Leaders Scholarship Program (AFLSP) — Tsinghua University',
      zh: '百贤亚洲未来领袖奖学金计划（清华大学）',
    },
    providerType: 'other',
    universityIds: ['uni-tsinghua-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'partial',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.bxai.org/partner-universities/',
    summary: {
      en: 'Founded by Bai Xian Asia Institute (BXAI) to support full-time incoming master’s students from Asian countries studying at Tsinghua University while participating in cross-cultural East Asia leadership programming.',
      zh: '由百贤亚洲研究院（BXAI）设立，资助来自亚洲国家的非中国籍全日制硕士新生赴清华大学深造，并参与东亚青年跨文化交流及暑期项目。',
    },
    eligibility: [
      {
        en: 'Citizen of a qualifying Asian country or region (non-Chinese citizen for Tsinghua intake)',
        zh: '符合条件的亚洲国家或地区非中国籍公民',
      },
      {
        en: 'Admitted to a participating full-time master’s program at Tsinghua University',
        zh: '获清华大学合作院系全日制硕士学位项目录取',
      },
      {
        en: 'Commit to Bai Xian Summer Program and intercultural leadership activities',
        zh: '承诺参加百贤亚洲研究院组织的跨文化交流与夏令营活动',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-aflsp-bai-xian-pku',
    slug: 'exp-spec-aflsp-bai-xian-pku',
    name: {
      en: 'Asian Future Leaders Scholarship Program (AFLSP) — Peking University',
      zh: '百贤亚洲未来领袖奖学金计划（北京大学）',
    },
    providerType: 'other',
    universityIds: ['uni-peking-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'partial',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.bxai.org/partner-universities/',
    summary: {
      en: 'Bai Xian Asia Institute partnership award at Peking University supporting Asian international master’s students, including tracks linked with Yenching Academy and designated graduate programs.',
      zh: '百贤亚洲研究院与北京大学合作设立的亚洲青年奖学金，面向赴北大攻读硕士学位（含燕京学堂等合作通道）的亚洲国际学生。',
    },
    eligibility: [
      {
        en: 'Asian international applicant meeting BXAI nationality and partner-track rules',
        zh: '符合百贤亚洲研究院国别及指定合作项目条件的亚洲国际申请人',
      },
      {
        en: 'Admitted to an eligible master’s degree track at Peking University',
        zh: '获得北京大学指定硕士项目或燕京学堂正式录取资格',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-cas-twas-anso-phd',
    slug: 'exp-spec-cas-twas-anso-phd',
    name: {
      en: 'ANSO-CAS-TWAS/UNESCO PhD Fellowship (UCAS & USTC)',
      zh: '“一带一路”国际科学组织联盟（ANSO-CAS-TWAS）博士奖学金',
    },
    providerType: 'other',
    universityIds: [
      'uni-university-of-chinese-academy-of-sciences',
      'uni-university-of-science-and-technology-of-china',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'none',
      insurance: true,
      stipendCnyPerMonth: 6000,
    },
    deadline: null,
    applicationUrl: 'https://www.anso.org.cn',
    summary: {
      en: 'Premier doctoral fellowship by ANSO, the Chinese Academy of Sciences, and TWAS/UNESCO for PhD study at UCAS, USTC, or CAS institutes, offering tuition waiver, ¥6,000–¥7,000 monthly stipend, health insurance, visa fee coverage, and international airfare.',
      zh: '由 ANSO、中国科学院及 TWAS/UNESCO 联合设立的顶尖博士奖学金，依托国科大、中科大及中科院各院所培养，提供全额学费减免、¥6,000–¥7,000/月津贴、医保、签证费及国际旅费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen under age 35 holding a master’s degree (or equivalent)',
        zh: '35 周岁以下非中国籍公民，已获硕士学位或同等学历',
      },
      {
        en: 'Apply through EITHER UCAS or USTC only (dual submission is disqualified)',
        zh: '仅可在国科大或中科大择一系统申报，严禁同时重复提交',
      },
      {
        en: 'Meet English or Chinese proficiency and CAS supervisor acceptance norms',
        zh: '符合外语水平要求并建议提前取得中科院系统导师接收意向',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-cas-anso-masters',
    slug: 'exp-spec-cas-anso-masters',
    name: {
      en: 'CAS-ANSO Scholarship for Young Talents — Master’s Track',
      zh: '中国科学院与 ANSO 青年人才奖学金（硕士项目）',
    },
    providerType: 'other',
    universityIds: [
      'uni-university-of-chinese-academy-of-sciences',
      'uni-university-of-science-and-technology-of-china',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'none',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://www.anso.org.cn',
    summary: {
      en: 'Fully funded Master’s track at UCAS, USTC, and CAS research institutes providing full tuition waiver, ¥3,000/month stipend for up to 36 months, medical insurance, visa support, and one-time international travel allowance.',
      zh: '面向赴国科大、中科大及中科院研究所攻读硕士学位的全额奖学金，提供免学费、¥3,000/月津贴（最长 36 个月）、医疗保险、签证费及一次国际往返旅费补贴。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen under age 30 holding a bachelor’s degree',
        zh: '30 周岁以下非中国籍公民，已获学士学位或应届本科毕业',
      },
      {
        en: 'Not holding other concurrent scholarships or assignments during the ANSO award',
        zh: '受资助期间不得同时兼享其他中国政府或机构奖学金',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-sco-university-scholarship-csc',
    slug: 'exp-spec-sco-university-scholarship-csc',
    name: {
      en: 'Shanghai Cooperation Organization (SCO) University Scholarship Scheme',
      zh: '上海合作组织大学专项奖学金（CSC）',
    },
    providerType: 'other',
    universityIds: [
      'uni-beijing-foreign-studies-university',
      'uni-harbin-institute-of-technology',
      'uni-lanzhou-university',
      'uni-xinjiang-university',
      'uni-north-china-electric-power-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://www.campuschina.org',
    summary: {
      en: 'Ministry of Education / CSC special scholarship scheme for citizens of SCO member states studying in China across SCO University network disciplines (energy, IT, regional studies, ecology), covering tuition, dorm, monthly stipend, and insurance.',
      zh: '中国教育部/CSC 面向上海合作组织成员国学生设立的专项全额奖学金，覆盖上合大学能源、信息、区域研究等合作学科的学费、住宿、月生活费及综合医疗保险。',
    },
    eligibility: [
      {
        en: 'Citizen of an SCO member state in good physical and mental health',
        zh: '身心健康的上海合作组织成员国公民',
      },
      {
        en: 'Apply via home-country MOE / SCO dispatching channel and CampusChina portal',
        zh: '须经本国教育部或上合派遣渠道推荐并在 CampusChina 系统申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-brics-fudan-summer-school',
    slug: 'exp-spec-brics-fudan-summer-school',
    name: {
      en: 'Fudan University Shanghai Summer School — BRICS Program',
      zh: '复旦大学上海暑期学校（金砖国家 BRICS 专项）',
    },
    providerType: 'other',
    universityIds: ['uni-fudan-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'partial',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://fddi.fudan.edu.cn/',
    summary: {
      en: 'Hosted by Fudan University’s Center for BRICS Studies / Development Institute, offering intensive summer coursework on global governance and BRICS cooperation with institutional fee waivers and selective accommodation support.',
      zh: '由复旦大学金砖国家研究中心/发展研究院主办的暑期学术项目，聚焦全球治理与金砖合作，按当期简章提供学费减免或部分住宿资助。',
    },
    eligibility: [
      {
        en: 'Undergraduate, graduate student, or young researcher from BRICS / BRICS+ nations',
        zh: '来自金砖及“金砖+”国家的在读本科生、研究生或青年学者',
      },
      {
        en: 'Strong English proficiency and demonstrated interest in BRICS / global governance',
        zh: '具备良好英语交流能力及全球治理、金砖合作相关研究兴趣',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-clec-new-sinology-phd-fellowship',
    slug: 'exp-spec-clec-new-sinology-phd-fellowship',
    name: {
      en: 'CLEC China Studies Program (New Sinology) Ph.D. Fellowship',
      zh: '中外语言交流合作中心“新汉学计划”博士奖学金',
    },
    providerType: 'other',
    universityIds: [
      'uni-peking-university',
      'uni-renmin-university-of-china',
      'uni-beijing-normal-university',
      'uni-beijing-language-and-culture-university',
      'uni-east-china-normal-university',
      'uni-fudan-university',
      'uni-xiamen-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://www.chinese.cn/page/#/pcpage/csp',
    summary: {
      en: 'CLEC flagship humanities and social sciences fellowship supporting both full-time Ph.D. candidates in China and joint-research Ph.D. fellows from overseas universities, with tuition, living stipend, and fieldwork/research subsidies.',
      zh: '中外语言交流合作中心旗舰人文社科博士资助项目，涵盖来华攻读博士学位与中外联合培养博士两类通道，提供学费、生活津贴及科研调研补助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen pursuing humanities or social sciences research related to China',
        zh: '从事中国相关人文社科研究的非中国籍优秀硕士或海外在读博士生',
      },
      {
        en: 'HSK Level 5 (180+) for full-time Ph.D. track; HSK Level 3+ for joint research track',
        zh: '攻读博士学位一般需 HSK 五级 180 分以上；联合研究项目一般需 HSK 三级及以上',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-blcu-iclt-one-year-language',
    slug: 'exp-spec-blcu-iclt-one-year-language',
    name: {
      en: 'BLCU International Chinese Language Teachers Scholarship — One-Year Study',
      zh: '北京语言大学国际中文教师奖学金（一学年中文研修）',
    },
    providerType: 'other',
    universityIds: ['uni-beijing-language-and-culture-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 2500,
    },
    deadline: null,
    applicationUrl: 'https://admission.blcu.edu.cn/en/2026/0303/c1148a3044/page.htm',
    summary: {
      en: 'One-academic-year Chinese language and culture fellowship at Beijing Language and Culture University (CLEC/ICLT), covering full tuition, on-campus accommodation, ¥2,500 monthly stipend, and comprehensive medical insurance.',
      zh: '北京语言大学国际中文教师奖学金一学年研修项目，提供全额学费、校内免费宿舍、每月 ¥2,500 生活费及来华综合医疗保险。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen aged 16–35 (in-service Chinese teachers up to 45)',
        zh: '16–35 周岁非中国籍人士（在职中文教师年龄上限放宽至 45 岁）',
      },
      {
        en: 'Meet CLEC HSK Level 3+ and HSKK benchmarks with recommending institution endorsement',
        zh: '达到 CLEC 要求的 HSK 三级及以上与 HSKK 成绩并获推荐机构审核推荐',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-bfsu-iclt-one-year-language',
    slug: 'exp-spec-bfsu-iclt-one-year-language',
    name: {
      en: 'BFSU International Chinese Language Teachers Scholarship — One-Year Study',
      zh: '北京外国语大学国际中文教师奖学金（一学年中文研修）',
    },
    providerType: 'other',
    universityIds: ['uni-beijing-foreign-studies-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 2500,
    },
    deadline: null,
    applicationUrl: 'https://osao.bfsu.edu.cn/info/2462/6812.htm',
    summary: {
      en: 'Full one-year Chinese language fellowship hosted by Beijing Foreign Studies University under CLEC, covering tuition, dormitory housing, ¥2,500/month living allowance, and medical insurance.',
      zh: '北京外国语大学国际中文教师奖学金一学年研修通道，涵盖全免学费、校内住宿、¥2,500/月生活津贴及综合医疗保险。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen aged 16–35 in good health with HSK/HSKK scores meeting track rules',
        zh: '16–35 周岁身体健康非中国籍人士，具备符合要求的 HSK/HSKK 成绩',
      },
      {
        en: 'Endorsed by an authorized Confucius Institute, test center, or Chinese embassy',
        zh: '须经孔子学院、独立考点或中国驻外使领馆等推荐机构审核推荐',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-ecnu-iclt-one-year-language',
    slug: 'exp-spec-ecnu-iclt-one-year-language',
    name: {
      en: 'ECNU International Chinese Language Teachers Scholarship — One-Year Language',
      zh: '华东师范大学国际中文教师奖学金（一学年及一学期汉语研修）',
    },
    providerType: 'other',
    universityIds: ['uni-east-china-normal-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 2500,
    },
    deadline: null,
    applicationUrl: 'https://lxs.ecnu.edu.cn/en/',
    summary: {
      en: 'Non-degree Chinese language fellowship at East China Normal University (Shanghai) funded by CLEC, providing full tuition, campus dorm, ¥2,500/month allowance, and medical insurance for one-semester or one-year immersion.',
      zh: '华东师范大学国际中文教师奖学金非学历汉语研修项目，资助一学期或一学年全免学费、校内宿舍、¥2,500/月生活补贴及综合医疗保险。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen aged 16–35 meeting CLEC HSK/HSKK thresholds',
        zh: '16–35 周岁符合 CLEC 汉语水平测试标准的非中国籍学生',
      },
      {
        en: 'Apply on chinese.cn selecting ECNU as host institution and follow ECNU portal notices',
        zh: '在 chinese.cn 平台选择华东师范大学并同步核对学校国际教育中心流程',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-shnu-iclt-mtcsol-master',
    slug: 'exp-spec-shnu-iclt-mtcsol-master',
    name: {
      en: 'SHNU International Chinese Language Teachers Scholarship — MTCSOL Master’s',
      zh: '上海师范大学国际中文教师奖学金（国际中文教育硕士）',
    },
    providerType: 'other',
    universityIds: ['uni-shanghai-normal-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://iao.shnu.edu.cn/ec/35/c20435a846901/page.htm',
    summary: {
      en: 'Full graduate scholarship for the Master of Teaching Chinese to Speakers of Other Languages (MTCSOL) at Shanghai Normal University, covering tuition, dormitory housing, ¥3,000 monthly stipend, and medical insurance.',
      zh: '上海师范大学国际中文教育专业硕士（MTCSOL）全额奖学金，提供全免学费、校内住宿、¥3,000/月生活津贴及综合医疗保险。',
    },
    eligibility: [
      {
        en: 'Bachelor’s degree holder under age 35 (up to 45 for in-service Chinese teachers)',
        zh: '35 周岁以下（在职中文教师放宽至 45 岁）且拥有本科学历与学士学位',
      },
      {
        en: 'HSK Level 5 (210+) and HSKK Intermediate (60+) per standard CLEC MTCSOL criteria',
        zh: '符合 CLEC 国际中文教育硕士通常要求的 HSK 五级 210 分及 HSKK 中级 60 分以上',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-sisu-iclt-language-fellowship',
    slug: 'exp-spec-sisu-iclt-language-fellowship',
    name: {
      en: 'SISU International Chinese Language Teachers Scholarship (Language & MTCSOL)',
      zh: '上海外国语大学国际中文教师奖学金（语言研修及硕博通道）',
    },
    providerType: 'other',
    universityIds: ['uni-shanghai-international-studies-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 2500,
    },
    deadline: null,
    applicationUrl: 'https://www.oisa.shisu.edu.cn/',
    summary: {
      en: 'CLEC fellowship hosted at Shanghai International Studies University supporting one-semester/one-year Chinese study (¥2,500/month) and MTCSOL Master’s degree study (¥3,000/month), with full tuition, dorm, and insurance.',
      zh: '上海外国语大学承担的国际中文教师奖学金，支持一学期/一学年汉语研修（¥2,500/月）及国际中文教育硕士（¥3,000/月），全免学费住宿含医保。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen aged 16–35 (teachers up to 45) meeting CLEC HSK/HSKK rules',
        zh: '16–35 周岁（在职教师至 45 岁）且达到相应 HSK/HSKK 分数要求的非中国籍考生',
      },
      {
        en: 'Submit via cis.chinese.cn with recommending institution endorsement and SISU check',
        zh: '须经推荐机构在 cis.chinese.cn 推荐并按上外留学生办公室要求完成报名',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-cupb-belt-road-energy-silk-road',
    slug: 'exp-spec-cupb-belt-road-energy-silk-road',
    name: {
      en: 'CUPB Belt & Road Energy Track — CSC Silk Road Program',
      zh: '中国石油大学（北京）“一带一路”能源方向丝绸之路奖学金',
    },
    providerType: 'other',
    universityIds: ['uni-china-university-of-petroleum-beijing'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://www.cup.edu.cn/overseas/',
    summary: {
      en: 'Dedicated Belt and Road energy-sector scholarship under the CSC Silk Road Program at China University of Petroleum (Beijing), covering petroleum, energy, and chemical engineering degrees with full tuition, dorm, monthly stipend (¥2,500–¥3,500), and insurance.',
      zh: '中国石油大学（北京）依托 CSC“丝绸之路”项目设立的“一带一路”能源学科专项奖学金，重点支持石油天然气与化工能源方向本硕博，免学费住宿并按月发放生活费。',
    },
    eligibility: [
      {
        en: 'Citizen of a Belt and Road partner country applying to CUPB energy or engineering degrees',
        zh: '“一带一路”沿线合作国家公民，报考中国石油大学（北京）能源与工科相关专业',
      },
      {
        en: 'Mandatory dual submission in both CSC portal (Agency 11414) and ssp.cup.edu.cn',
        zh: '须同时在 CSC 平台（机构代码 11414）与石大国际学生系统（ssp.cup.edu.cn）提交',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-ncepu-belt-road-power-engineering',
    slug: 'exp-spec-ncepu-belt-road-power-engineering',
    name: {
      en: 'NCEPU Belt & Road Electric Power & Energy Graduate Scholarship',
      zh: '华北电力大学“一带一路”能源电力研究生专项奖学金',
    },
    providerType: 'other',
    universityIds: ['uni-north-china-electric-power-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://studyatncepu.ncepu.edu.cn/',
    summary: {
      en: 'Specialized power-and-energy graduate funding route at North China Electric Power University (MOE national energy flagship & SCO Energy University base), providing CSC full tuition, housing, ¥3,000–¥3,500/month stipend, and insurance.',
      zh: '华北电力大学依托教育部能源电力学科及上合大学能源合作平台实施的专项研究生资助，覆盖电气、新能源及动力工程硕博全额学费、住宿、月生活费及医保。',
    },
    eligibility: [
      {
        en: 'Non-Chinese graduate applicant in electrical engineering, renewable energy, or power systems',
        zh: '报考电气工程、新能源或动力工程相关硕博项目的非中国籍申请者',
      },
      {
        en: 'Apply via CSC portal (Agency 10054) alongside NCEPU online admission portal',
        zh: '需通过 CSC 平台（机构代码 10054）及华北电力大学国际学生网申系统申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-spec-swjtu-belt-road-rail-engineering',
    slug: 'exp-spec-swjtu-belt-road-rail-engineering',
    name: {
      en: 'SWJTU Belt & Road Rail Transit & Engineering Graduate Scholarship',
      zh: '西南交通大学“一带一路”轨道交通与工程研究生专项奖学金',
    },
    providerType: 'other',
    universityIds: ['uni-southwest-jiaotong-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://sie.swjtu.edu.cn/',
    summary: {
      en: 'Engineering and rail-transit graduate scholarship track at Southwest Jiaotong University supporting Belt and Road infrastructure talent in civil, mechanical, and transportation engineering with full CSC-tier tuition, dorm, stipend, and insurance.',
      zh: '西南交通大学面向“一带一路”基础设施与轨道交通合作培养的工科研究生奖学金通道，支持土木、机械及交通运输工程硕博，参照 CSC 全额标准免学费住宿并含月津贴与医保。',
    },
    eligibility: [
      {
        en: 'Non-Chinese engineering bachelor/master graduates under CSC graduate age limits',
        zh: '符合 CSC 硕博年龄限制且具备工科相关学位背景的非中国籍申请人',
      },
      {
        en: 'Meet SWJTU language criteria (IELTS/TOEFL for English tracks or HSK for Chinese tracks)',
        zh: '满足西南交大英文授课（雅思/托福）或中文授课（HSK）语言要求',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
]
