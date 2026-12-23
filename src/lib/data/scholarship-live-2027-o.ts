import type { ScholarshipEnrichment } from './scholarship-2027-enrichment'

/**
 * Wave O live-verified 2027 enrichment overlay for 40 flagship provincial,
 * municipal, and C9/985/211 scholarships from the merged catalog that are not
 * in BASE_SCHOLARSHIP_2027_ENRICHMENT.
 *
 * deadline2027 is populated ONLY when explicitly confirmed on an official
 * .edu.cn or .gov.cn 2027 notice; otherwise it remains null with an honest
 * cycleWindowHint and missingFieldsNote.
 */
export const LIVE_2027_SCHOLARSHIP_ENRICHMENT_O: Record<string, ScholarshipEnrichment> = {
  'xian-belt-and-road': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Awarded alongside XJTU degree admission (no separate portal)',
      zh: '随西交大学历申请同步评定（无需单独申报）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'No separate form; follows XJTU 2027 degree rounds (PG ~Mar 31 · UG R1 May 15)',
      zh: '无需单独申请，随西交大 2027 学历招生轮次同步受理',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese citizens from Belt and Road partner countries',
      zh: '“一带一路”沿线国家非中国籍新生',
    },
    officialSourceUrl: 'https://sie.xjtu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 standalone cutoff and monthly allowance tiers not listed separately on sie.xjtu.edu.cn',
      zh: '2027 年度独立截止日与分档月生活费未在 sie.xjtu.edu.cn 单独公布',
    },
    verifiedAt: '2026-12-23',
  },
  'bfsu-beijing-government-annual': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tuition waiver tiers per annual Beijing municipal allocation',
      zh: '按北京市年度核定标准分档减免学费',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual freshman cycle (Spring closed ~Nov 30; Fall typically early Jun)',
      zh: '年度新生评审周期（春季约 11 月底，秋季常规 6 月初）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese incoming students applying via study.bfsu.edu.cn',
      zh: '通过北外留学网申报的非中国籍新生',
    },
    officialSourceUrl: 'https://study.bfsu.edu.cn/',
    missingFieldsNote: {
      en: '2027 exact closing date not confirmed directly on bfsu.edu.cn',
      zh: '2027 具体截止日期尚未在 bfsu.edu.cn 官网核实公布',
    },
    verifiedAt: '2026-12-23',
  },
  'jnu-guangdong-government-international-students': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Provincial tuition-grant / annual award per Guangdong notice',
      zh: '按广东省教育厅标准发放学费减免或年度一次性奖励',
    },
    accommodation: 'none',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Coordinated with JNU admissions; current-student review typically Jul',
      zh: '随暨南大学招生同步受理；在校生评审一般于每年 7 月启动',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese degree students admitted to or enrolled at JNU',
      zh: '暨南大学录取或在校非中国籍学历生',
    },
    officialSourceUrl: 'https://zsb.jnu.edu.cn/2025/1205/c40322a847522/page.htm',
    missingFieldsNote: {
      en: 'Exact 2027 internal JNU submission cutoff not yet published on jnu.edu.cn',
      zh: '2027 校内申报截止日待 jnu.edu.cn 正式公告更新',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave8-bit-beijing-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Beijing Campus only; tuition waiver tiers per BIT 2027 guide',
      zh: '仅限北京校区；按北理工 2027 简章核定学费减免等资助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-05-01',
    cycleWindowHint: {
      en: '2027 verified deadline: May 1, 2027 (Beijing Campus only)',
      zh: '2027 官方核实截止：2027 年 5 月 1 日（仅限北京校区）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to BIT Beijing Campus',
      zh: '申请北京理工大学北京校区的非中国籍学生',
    },
    officialSourceUrl: 'https://isc.bit.edu.cn/aboutbit/faq/3714638c555d436b815ec089176975e4.htm',
    missingFieldsNote: {
      en: 'Monthly living allowance figure not fixed uniformly across degree tiers',
      zh: '分学历月度生活费定额未统一公布',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave4-depth-bjfu-beijing-government-scholarship-2026': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tuition waiver allocation per annual Beijing Gov and BFU notice',
      zh: '按北京市政府与北林大当年简章核定学费资助标准',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring intake window (verify 2027 UG/PG dates on bjfu.edu.cn)',
      zh: '年度春季申报窗口（2027 本硕博截止日以 bjfu.edu.cn 为准）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Beijing Forestry University',
      zh: '报考北京林业大学的非中国籍学历生',
    },
    officialSourceUrl: 'https://english.bjfu.edu.cn/docs/2025-11/4092e0495fdc4546ab0774035f5ab258.pdf',
    missingFieldsNote: {
      en: '2027 exact deadline and coverage tiers pending official update on bjfu.edu.cn',
      zh: '2027 精确截止日与资助档位待 bjfu.edu.cn 更新确认',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-sch-mew-nss-cupl-beijing-government': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Partial or full tuition waiver per CUPL municipal quota',
      zh: '按中国政法大学市级奖学金名额提供全额或部分学费减免',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual cycle Dec – May (separate autumn review for enrolled students)',
      zh: '新生常规窗口约 12 月至次年 5 月（在校生另有秋季评审）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese citizens applying via sis.cupl.edu.cn',
      zh: '通过中国政法大学国际教育学院申报的非中国籍学生',
    },
    officialSourceUrl: 'https://sis.cupl.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and stipend breakdown not yet posted on cupl.edu.cn',
      zh: '2027 具体截止日与生活补助细则待 cupl.edu.cn 发布',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-mve-ecs-ecust-shanghai-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SGS Class A: full tuition, dorm, stipend, insurance; Class B: tuition and insurance',
      zh: '上海市奖 A 类免学费与住宿并含生活费和医保；B 类免学费与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical annual cutoff: PG ~Apr 15 · UG ~Apr 30 (verify 2027 on ecust.edu.cn)',
      zh: '参考往年窗口：研究生约 4 月 15 日 · 本科约 4 月 30 日',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese degree applicants via apply.ecust.edu.cn',
      zh: '通过华东理工大学系统申报的非中国籍学历新生',
    },
    officialSourceUrl: 'https://ies.ecust.edu.cn/en/msg.php?id=74',
    missingFieldsNote: {
      en: 'Exact 2027 SGS closing date not yet confirmed directly on ies.ecust.edu.cn',
      zh: '2027 上海市奖具体关网日期尚未在 ies.ecust.edu.cn 核实',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave8-ecupl-shanghai-government-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SGS Class A full package (tuition, dorm, stipend, insurance) or Class B',
      zh: '上海市奖 A 类全额资助或 B 类免学费与综合保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-04-30',
    cycleWindowHint: {
      en: '2027 verified window: Nov 1, 2026 – Apr 30, 2027',
      zh: '2027 官方核实窗口：2026 年 11 月 1 日 – 2027 年 4 月 30 日',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to ECUPL',
      zh: '报考华东政法大学的非中国籍学历生',
    },
    officialSourceUrl: 'https://study.ecupl.edu.cn/2025/1225/c10482a223929/page.htm',
    missingFieldsNote: {
      en: 'Confirm degree-level monthly stipend rates in the 2027 SGS brochure',
      zh: '各学历层次具体月生活费数额请对照 2027 简章附件确认',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave8-njust-jasmine-jiangsu-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial provincial grant per Jiangsu Education Department rules',
      zh: '按江苏省教育厅“茉莉花”奖学金当年度标准分档资助',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Jiangsu provincial spring wave typically Mar – May (monitor study.njust.edu.cn)',
      zh: '江苏省级春季申报窗口通常为 3–5 月（请关注南理工官网）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants admitted through NJUST and Study in Jiangsu',
      zh: '通过南京理工大学及“留学江苏”平台申报的非中国籍学生',
    },
    officialSourceUrl: 'https://study.njust.edu.cn/_upload/article/files/e8/3f/c3c7e97048e3b11aee364e1366c5/9865a722-5e5b-409d-b92c-0ea2360b2666.pdf',
    missingFieldsNote: {
      en: '2027 exact deadline and tier stipends not yet published on njust.edu.cn',
      zh: '2027 具体截止日与分档金额待 njust.edu.cn 公告确认',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave8-njust-nanjing-municipal-government-joint-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Municipal–university joint grant determined by annual Nanjing quota',
      zh: '南京市政府与南理工联合资助，金额按年度市级指标核定',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/early-summer window (typical Nanjing cutoff May – Jul)',
      zh: '年度春夏申报窗口（南京市级常规约 5–7 月）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to NJUST',
      zh: '报考南京理工大学的非中国籍学历生',
    },
    officialSourceUrl: 'https://study.njust.edu.cn/_upload/article/files/e8/3f/c3c7e97048e3b11aee364e1366c5/9865a722-5e5b-409d-b92c-0ea2360b2666.pdf',
    missingFieldsNote: {
      en: '2027 opening and closing dates not yet published on study.njust.edu.cn',
      zh: '2027 开网与截止日期尚未在 study.njust.edu.cn 公布',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-mve-ecma-njucm-study-in-jiangsu-2026': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'RMB 18,000 per person annual Study in Jiangsu award (confirmed on njucm.edu.cn)',
      zh: '每人每年人民币 18,000 元“留学江苏”奖学金（官网核实）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle Dec 1, 2025 – May 15, 2026 (priority May 10); verify 2027',
      zh: '上届周期 2025-12-01 至 2026-05-15（优先 5 月 10 日）；待核 2027',
    },
    degreeScope: { en: 'Degree programs (direct overseas entry / sister province)', zh: '学历项目（境外直申/友城渠道）' },
    nationalityScope: {
      en: 'Non-Chinese degree applicants applying directly from abroad',
      zh: '自境外直接申请南京中医药大学学历项目的非中国籍新生',
    },
    officialSourceUrl: 'https://iec.njucm.edu.cn/en/detail/1375.html',
    missingFieldsNote: {
      en: '2027 intake cutoff date not yet updated from the 2026 cycle on njucm.edu.cn',
      zh: 'njucm.edu.cn 尚待更新 2027 年度精确截止日',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-mew-csw-fzu-fujian-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Merit-based nomination from admitted FZU degree pool (tuition, dorm, ins.)',
      zh: '自福州大学录取池中择优推荐，覆盖学费、住宿与综合保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-04-30',
    cycleWindowHint: {
      en: '2027 verified deadline: Apr 30, 2027 (separate CSC track closes Jan 30, 2027)',
      zh: '2027 官方核实截止：2027 年 4 月 30 日（CSC 通道 1 月 30 日截止）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese international students admitted to Fuzhou University',
      zh: '报考并被福州大学录取的非中国籍国际学生',
    },
    officialSourceUrl: 'https://oce.fzu.edu.cn/info/1025/7987.htm',
    missingFieldsNote: {
      en: 'Confirm exact provincial living-allowance RMB figure in the annual Fujian quota notice',
      zh: '省级生活费具体定额以福建省教育厅年度批复文件为准',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave8-hrbnu-heilongjiang-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Provincial funding package per annual Heilongjiang allocation',
      zh: '按黑龙江省年度政府奖学金标准资助',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical annual cycle closes around Apr 1 (verify 2027 on iic.hrbnu.edu.cn)',
      zh: '常规年度截止约 4 月 1 日（2027 通知以官网为准）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants to Harbin Normal University',
      zh: '报考哈尔滨师范大学的非中国籍学生',
    },
    officialSourceUrl: 'https://iic.hrbnu.edu.cn/ru/?a=list&c=content&catid=49',
    missingFieldsNote: {
      en: '2027 official closing date and monthly stipend breakdown not yet published on hrbnu.edu.cn',
      zh: '2027 精确截止日与月补助明细待 hrbnu.edu.cn 发布',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-sch-mew-nss-hebut-hebei-government': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Provincial-level allocation; HEBUT primary full track is CSC Type B (10080)',
      zh: '省级定额资助；河北工大主推全奖通道为 CSC Type B（代码 10080）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Verify 2027 provincial quota on eweb.hebut.edu.cn (CSC closes early Feb)',
      zh: '2027 省级名额请核实官网（学校 CSC 通道常规 2 月上旬截止）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to HEBUT',
      zh: '报考河北工业大学的非中国籍申请人',
    },
    officialSourceUrl: 'https://eweb.hebut.edu.cn/admission/InternationalStudents/prospectus/c2e3c53b6e504f73b64126923fe2a6a6.htm',
    missingFieldsNote: {
      en: 'Standalone 2027 Hebei Gov deadline not published directly on hebut.edu.cn',
      zh: 'hebut.edu.cn 未单独公布 2027 河北省政府奖学金截止日',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave4-sch-cdut-sichuan-government': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Partial or full provincial support covering tuition and/or living allowance',
      zh: '提供部分或全额省级学费减免及生活费补助（按当年标准）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Rolling spring cycle through ~Jun 15 (verify 2027 on cdut.edu.cn)',
      zh: '春季滚动受理通常截至 6 月中旬（以 cdut.edu.cn 公告为准）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Chengdu University of Technology',
      zh: '报考成都理工大学的非中国籍学历生',
    },
    officialSourceUrl: 'https://cie.cdut.edu.cn/info/1048/1697.htm',
    missingFieldsNote: {
      en: '2027 exact closing date and RMB tier amounts not yet posted on cdut.edu.cn',
      zh: '2027 精确截止日与分档金额待 cdut.edu.cn 确认公布',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave3-sch-cust-jilin-provincial': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Jilin Provincial Government – CUST graduate track funding package',
      zh: '吉林省政府—长春理工专项研究生奖学金资助',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Spring batch window typically May – Jun (monitor sie.cust.edu.cn)',
      zh: '春季评审周期通常持续至 5–6 月（请关注 sie.cust.edu.cn）',
    },
    degreeScope: { en: 'Master / Postgraduate', zh: '硕士 / 研究生项目' },
    nationalityScope: {
      en: 'Non-Chinese applicants applying directly via CUST',
      zh: '通过长春理工大学国际教育学院申报的非中国籍学生',
    },
    officialSourceUrl: 'https://sie.cust.edu.cn/docs/2026-06/043592cdd3424231b7c80f8e5179d59a.pdf',
    missingFieldsNote: {
      en: '2027 recruitment PDF and exact deadline not yet published on sie.cust.edu.cn',
      zh: '2027 年度招生简章及具体截止日待 sie.cust.edu.cn 发布',
    },
    verifiedAt: '2026-12-23',
  },
  'peking-university-international-student': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition waiver plus living-allowance tier (per PKU ISD)',
      zh: '全额或部分免学费并含生活费档位（按北大留学生办公室标准）',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2027 PG opened Oct 26, 2026 (dept cutoffs vary); UG auto-considered',
      zh: '2027 研究生 2026-10-26 开放（各院系截止不同）；本科新生自动评定',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese full-time incoming degree students at PKU',
      zh: '报考北京大学全日制学历项目的非中国籍新生',
    },
    officialSourceUrl: 'https://www.isd.pku.edu.cn/en/detail.php?id=819',
    missingFieldsNote: {
      en: 'Single university-wide 2027 cutoff does not apply; check target department brochure on isd.pku.edu.cn',
      zh: '各院系截止日不统一，需查阅目标学院 2027 招生简章',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-pku-depth-cgs-advanced-graduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费与宿舍、综合医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'School-specific early-spring cutoffs (select programs close Feb 28)',
      zh: '按院系设置春季截止日（部分项目如专业硕士 2 月 28 日截止）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC Type B & A)', zh: '硕士 / 博士研究生（CSC 项目）' },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CSC graduate criteria',
      zh: '符合 CSC 研究生申报资格的非中国籍公民',
    },
    officialSourceUrl: 'https://www.isd.pku.edu.cn/en/detail.php?id=819',
    missingFieldsNote: {
      en: 'Exact 2027 closing date varies by PKU school/department',
      zh: '2027 精确截止日按北京大学各院系公告执行',
    },
    verifiedAt: '2026-12-23',
  },
  'xian-jiaotong-university-international-student': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tiered tuition waiver plus stipend options for top incoming undergraduates',
      zh: '本科新生分档减免学费，优异者可叠加生活补助',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'XJTU 2027 UG R1 Nov 1, 2026 – May 15, 2027 · R2 May 16 – Jun 30, 2027',
      zh: '西交大 2027 本科首轮 2026-11-01 至 2027-05-15（奖学金建议首轮申报）',
    },
    degreeScope: { en: 'Bachelor (Incoming Freshmen)', zh: '本科学历新生' },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting XJTU undergraduate rules',
      zh: '符合西安交通大学本科招生要求的非中国籍学生',
    },
    officialSourceUrl: 'https://sie.xjtu.edu.cn/en/BKYY.pdf',
    missingFieldsNote: {
      en: 'sie.xjtu.edu.cn states scholarship cutoffs follow individual scholarship schedules separately from general UG rounds',
      zh: '官网说明奖学金按各自通知时间执行，与普通本科自费轮次区分',
    },
    verifiedAt: '2026-12-23',
  },
  'bupt-chinese-government': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费住宿、综合医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Type B window typically Nov/Dec – late Mar/Apr (Type A Jan – Apr)',
      zh: '常规 B 类窗口 11–12 月开放至次年 3 月底或 4 月（A 类 1–4 月）',
    },
    degreeScope: { en: 'Master / Doctorate (High-Level Postgrad & Bilateral)', zh: '硕士 / 博士（高水平研究生与双边）' },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CSC criteria',
      zh: '符合 CSC 条件的非中国籍申请者',
    },
    officialSourceUrl: 'https://ois.bupt.edu.cn/Scholarships/Chinese_government_scholarship.htm',
    missingFieldsNote: {
      en: 'Exact 2027 closing day not yet confirmed directly on ois.bupt.edu.cn',
      zh: '2027 具体关网日期尚未在 ois.bupt.edu.cn 核实',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave8-bit-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tuition waiver, dorm, insurance per BIT tier (CSC rounds separate)',
      zh: '按北理工资助档次覆盖学费、宿舍与医保（CSC 轮次另行截止）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-05-01',
    cycleWindowHint: {
      en: '2027 verified deadline: May 1, 2027 (CSC Type B R1 Feb 15 · R2 Apr 15)',
      zh: '2027 官方核实截止：2027 年 5 月 1 日（CSC 一轮 2-15，二轮 4-15）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese citizens applying via apply.isc.bit.edu.cn',
      zh: '通过北理工国际学生系统申报的非中国籍申请人',
    },
    officialSourceUrl: 'https://isc.bit.edu.cn/aboutbit/faq/3714638c555d436b815ec089176975e4.htm',
    missingFieldsNote: {
      en: 'Living stipend varies by awarded class; verify tier table on isc.bit.edu.cn',
      zh: '月生活费依获奖等级不同，详见北理工官网当期标准',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-sch-mew-ne-bjtu-csc-and-silk-road': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10004): Tuition, dorm, insurance, CNY 3,000–3,500/mo',
      zh: 'CSC 全额（代码 10004）：免学费住宿、医保及 ¥3,000–3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Type B annual cycle typically Jan – early Apr (CSCA required for UG)',
      zh: 'Type B 年度周期一般为 1 月至 4 月初（本科须提交 CSCA 成绩）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate (University & Silk Road)', zh: '本科 / 硕士 / 博士（高校自主与丝路）' },
    nationalityScope: {
      en: 'Non-Chinese citizens (Silk Road track targets partner countries)',
      zh: '非中国籍公民（丝路专项面向合作沿线国家）',
    },
    officialSourceUrl: 'https://www.bjtu.edu.cn/docs/2024-05/37c25c5fe30840559f6ae4c03d861a28.pdf',
    missingFieldsNote: {
      en: '2027 exact Silk Road closing date pending official notice on bjtu.edu.cn',
      zh: '2027 丝绸之路项目具体截止日待 bjtu.edu.cn 新公告确认',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-mew-csw-ccnu-cgs-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical annual window: Nov 1 – ~Feb 20 (verify 2027 on is.ccnu.edu.cn)',
      zh: '常规申报窗口 11 月 1 日至次年约 2 月 20 日（以官网新简章为准）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC Type B Silk Road)', zh: '硕士 / 博士研究生（丝绸之路）' },
    nationalityScope: {
      en: 'Non-Chinese citizens from designated partner countries',
      zh: '指定合作国家非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://cice.ccnu.edu.cn/info/1235/7411.htm',
    missingFieldsNote: {
      en: '2027 closing date not yet verified directly on ccnu.edu.cn',
      zh: '2027 官方关网日期尚未在 ccnu.edu.cn 核实',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-sparse-depth-0808-csu-university-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial CSU institutional funding (tuition, dorm, stipend tiers)',
      zh: '中南大学校级全额或部分资助（分档覆盖学费、住宿或生活费）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle May 31; 2027 CSC Silk Road closes May 20, YES Mar 15',
      zh: '往届校奖 5 月 31 日截止；2027 CSC 丝路 5-20、青年卓越 3-15',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants via csu.17gz.org',
      zh: '通过中南大学国际学生服务系统申报的非中国籍学生',
    },
    officialSourceUrl: 'https://intl.csu.edu.cn/English/Scholarship/University_Scholarship.htm',
    missingFieldsNote: {
      en: '2027 CSU University Scholarship standalone cutoff not yet posted (unlike Silk Road May 20, 2027)',
      zh: '2027 校级奖学金独立截止日尚未单独公布',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-mew-scws-cug-cgs-high-level-postgraduate-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10491): Tuition, dorm, CNY 800/yr ins., CNY 3,000–3,500/mo',
      zh: 'CSC 全额（代码 10491）：免学费住宿、医保 ¥800/年、¥3,000–3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2027 guide live on cug.edu.cn (opened Oct 16, 2026; typical close late Feb)',
      zh: '2027 简章已上线（2026-10-16 开放，常规 2 月底截止）',
    },
    degreeScope: { en: 'Master (<35) / Doctorate (<40) · GPA >= 3.5/4.0', zh: '硕士(<35岁) / 博士(<40岁) · GPA≥3.5/4.0' },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting HSK 4 (200) or IELTS 6.0 / TOEFL 80',
      zh: '满足 HSK4 200 分或雅思 6.0 / 托福 80 的非中国籍学生',
    },
    officialSourceUrl: 'https://eniec.cug.edu.cn/Scholarships/Chinese_Government_Scholarships/High_Level_Postgraduate_Program.htm',
    missingFieldsNote: {
      en: 'Confirm exact 2027 Feb cutoff directly on cug.edu.cn portal (Bilateral pre-admit closes Mar 31, 2027)',
      zh: '高水平研究生 2 月具体关网日请于官网直查（双边预录取 2027-03-31 截止）',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-mew-scws-cug-president-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CUG President Scholarship covering tuition waiver and/or accommodation',
      zh: '中国地质大学（武汉）校长奖学金，覆盖学费减免或住宿资助',
    },
    accommodation: 'full',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual window typically Jan 1 – Jun 1 (verify 2027 on eniec.cug.edu.cn)',
      zh: '常规申请窗口 1 月 1 日 – 6 月 1 日（以 2027 官网简章为准）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese incoming degree applicants to CUG Wuhan',
      zh: '报考中国地质大学（武汉）的非中国籍新生',
    },
    officialSourceUrl: 'https://eniec.cug.edu.cn/Scholarships/CUG_President_Scholarship.htm',
    missingFieldsNote: {
      en: '2027 exact deadline and monthly living stipend figure not yet confirmed on cug.edu.cn',
      zh: '2027 精确截止日与月补助金额待 cug.edu.cn 确认',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-sch-mew-nss-dut-president': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition waiver, dorm, stipend tiers (cannot stack with CSC)',
      zh: '全额或部分免学费、宿舍及生活补助（不可与 CSC 或省奖兼得）',
    },
    accommodation: 'unknown',
    deadline2027: '2027-02-15',
    cycleWindowHint: {
      en: '2027 verified PG scholarship window: Nov 1, 2026 – Feb 15, 2027 (UG later)',
      zh: '2027 官网核实研究生奖学金窗口：2026-11-01 至 2027-02-15（本科较晚）',
    },
    degreeScope: { en: 'Master / Doctorate / Bachelor (separate UG window)', zh: '硕士 / 博士 / 本科（本科时间另计）' },
    nationalityScope: {
      en: 'Non-Chinese applicants via iso.dlut.edu.cn (CSC Agency 10141)',
      zh: '通过大连理工国际学生系统申请的非中国籍学生',
    },
    officialSourceUrl: 'https://sie.dlut.edu.cn/English/Scholarship1/DUT_Scholarship/DUT_Scholarship.htm',
    missingFieldsNote: {
      en: 'Feb 15, 2027 is the verified PG scholarship deadline on dlut.edu.cn; standalone UG President track may close later',
      zh: '2027-02-15 为 dlut.edu.cn 核实的研究生奖学金截止日，本科校长奖单独时间待核',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-mve-ecs-hhu-csc-high-level-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10294): Tuition, dorm, insurance, CNY 3,000–3,500/mo',
      zh: 'CSC 全额（代码 10294）：免学费住宿、医保及 ¥3,000–3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual batches: university late Dec / mid-Feb; CSC system ~late Mar',
      zh: '校内分批约 12 月底或 2 月中；CSC 网申约 3 月底',
    },
    degreeScope: { en: 'Master / Doctorate (High-Level Graduate Type B)', zh: '硕士 / 博士（高水平研究生）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants (Agency 10294)',
      zh: '非中国籍硕博申请人（受理机构代码 10294）',
    },
    officialSourceUrl: 'https://cie.hhu.edu.cn/2025/1030/c14608a309299/pagem.htm',
    missingFieldsNote: {
      en: '2027 exact batch closing dates not yet verified directly on hhu.edu.cn',
      zh: '2027 各批次具体截止日尚未在 hhu.edu.cn 核实',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave8-hnu-csc-high-level-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual HNU window typically Jan – Apr (verify 2027 on www-en.hnu.edu.cn)',
      zh: '湖南大学常规申报窗口 1–4 月（以 2027 官网简章为准）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC Type B)', zh: '硕士 / 博士（高水平研究生）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Hunan University',
      zh: '报考湖南大学硕博项目的非中国籍申请人',
    },
    officialSourceUrl: 'https://www-en.hnu.edu.cn/__local/E/41/32/CBDFCD7B49E885A62AA9BE4753B_27BDAE72_4851A.pdf',
    missingFieldsNote: {
      en: 'Exact 2027 closing day not yet published on hnu.edu.cn',
      zh: '2027 具体截止日待 hnu.edu.cn 发布',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave8-jlu-csc-high-level-postgraduate-type-b': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10183): Tuition, dorm, insurance, CNY 3,000–3,500/mo',
      zh: 'CSC 全额（代码 10183）：免学费住宿、医保及 ¥3,000–3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical window through early Mar (priority review Jan; verify on cie.jlu.edu.cn)',
      zh: '常规截止约 3 月初（优先评审 1 月；请在 cie.jlu.edu.cn 核实）',
    },
    degreeScope: { en: 'Master (<35) / Doctorate (<40) (Type B)', zh: '硕士(<35岁) / 博士(<40岁)（Type B）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants (Agency 10183)',
      zh: '非中国籍硕博申请人（受理机构代码 10183）',
    },
    officialSourceUrl: 'https://cie.jlu.edu.cn/info/1079/3598.htm',
    missingFieldsNote: {
      en: '2027 notice not yet directly indexed on cie.jlu.edu.cn; verify exact Mar cutoff on portal',
      zh: '2027 通知暂未在 cie.jlu.edu.cn 直接检索到，请于官网确认具体日期',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-mve-ecs-nuaa-csc-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10287): Tuition, dorm, insurance, CNY 3,000–3,500/mo',
      zh: 'CSC 全额（代码 10287）：免学费住宿、医保及 ¥3,000–3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-02-25',
    cycleWindowHint: {
      en: '2027 verified window: Nov 1, 2026 – Feb 25, 2027 (Agency 10287)',
      zh: '2027 官方核实窗口：2026 年 11 月 1 日 – 2027 年 2 月 25 日',
    },
    degreeScope: { en: 'English-taught Master / Doctorate (Aerospace, ME, CS, SE, Transp.)', zh: '英文授课硕博（航空航天、机械、计算机、软件、交通）' },
    nationalityScope: {
      en: 'Non-Chinese citizens from designated Silk Road partner countries',
      zh: '指定“一带一路”沿线国家非中国籍申请人',
    },
    officialSourceUrl: 'https://cie.nuaa.edu.cn/2026/0317/c16510a394633/page.htm',
    verifiedAt: '2026-12-23',
  },
  'gap-wave8-sdu-csc-type-b': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-02-06',
    cycleWindowHint: {
      en: '2027 verified deadline: Feb 6, 2027 (istudy.sdu.edu.cn)',
      zh: '2027 官方核实截止：2027 年 2 月 6 日（istudy.sdu.edu.cn）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC Type B University Program)', zh: '硕士 / 博士（CSC 高校研究生项目）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting SDU and CSC criteria',
      zh: '符合山东大学及 CSC 标准的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://istudy.sdu.edu.cn/info/1291/3949.htm',
    verifiedAt: '2026-12-23',
  },
  'gap-wave8-scut-international-scholarship-excellence': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tiered tuition reduction and merit awards per SCUT prospectus',
      zh: '按华南理工大学当年简章分档减免学费或发放奖励',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical annual cutoffs: PG Jun 15 · UG Jun 30 (verify on sie.scut.edu.cn)',
      zh: '常规截止参考：研究生 6 月 15 日 · 本科 6 月 30 日',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants admitted to SCUT degree programs',
      zh: '被华南理工大学录取的非中国籍学历新生',
    },
    officialSourceUrl: 'https://sie.scut.edu.cn/29046/list.htm',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff not yet confirmed directly on sie.scut.edu.cn',
      zh: '2027 精确截止日尚未在 sie.scut.edu.cn 直接核实',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-mew-csw-swjtu-presidential-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or tiered tuition, dorm, insurance per SWJTU 2027–2028 guide',
      zh: '按西南交大 2027–2028 简章分档免学费、住宿与综合保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-05-30',
    cycleWindowHint: {
      en: '2027–2028 verified deadline: May 30, 2027 (sie.swjtu.edu.cn)',
      zh: '2027–2028 官方核实截止：2027 年 5 月 30 日（sie.swjtu.edu.cn）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants via admission.swjtu.edu.cn',
      zh: '通过西南交大国际学生系统申报的非中国籍新生',
    },
    officialSourceUrl: 'https://sie.swjtu.edu.cn/info/1014/3042.htm',
    missingFieldsNote: {
      en: 'Confirm exact living allowance per award class on sie.swjtu.edu.cn',
      zh: '各等次具体月生活补助请在 sie.swjtu.edu.cn 简章复核',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-mew-csw-swjtu-cgs-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2027 guide lists May 2027 (exact day pending; High-Level PG Mar 8, 2027)',
      zh: '2027 目录标注 2027 年 5 月（具体日期未公布；高水平研究生 3 月 8 日）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC Type B Silk Road)', zh: '硕士 / 博士（丝绸之路项目）' },
    nationalityScope: {
      en: 'Non-Chinese applicants from Belt and Road partner nations',
      zh: '“一带一路”沿线国家非中国籍申请人',
    },
    officialSourceUrl: 'https://sie.swjtu.edu.cn/info/1014/3182.htm',
    missingFieldsNote: {
      en: 'SWJTU 2027 overview gives month (May 2027) without an exact closing day yet',
      zh: '2027 总览仅标注 2027 年 5 月，精确截止日待专题简章公布',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave5-west-swu-csc-silk-road-excellence-education-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual window Jan 1 – ~May 15 (CSC High-Level PG ~Feb 15)',
      zh: '常规丝路窗口 1 月 1 日至 5 月中旬（高水平研究生约 2 月中旬）',
    },
    degreeScope: { en: 'Master / Doctorate (Education & Silk Road)', zh: '硕士 / 博士（丝路教育专项）' },
    nationalityScope: {
      en: 'Non-Chinese applicants from partner countries',
      zh: '合作沿线国家非中国籍申请人',
    },
    officialSourceUrl: 'https://admissions.swu.edu.cn/info/1023/1272.htm',
    missingFieldsNote: {
      en: '2027 Silk Road brochure not yet indexed directly on swu.edu.cn',
      zh: '2027 丝绸之路专项简章暂未在 swu.edu.cn 官网核实',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-clw-sw-sysu-international-student-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition waiver plus tiered living allowance (per SYSU annual notice)',
      zh: '全额免学费并按中山大学年度标准分档提供生活资助',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Progressive annual rounds typically late winter through Apr – May',
      zh: '分轮次公布，常规自冬末持续至次年 4–5 月',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese citizens applying via apply.sysu.edu.cn',
      zh: '通过中山大学系统申报的非中国籍学历新生',
    },
    officialSourceUrl: 'https://iso.sysu.edu.cn/en/application/scholarship/1420586.htm',
    missingFieldsNote: {
      en: '2027 exact deadline not yet published on iso.sysu.edu.cn',
      zh: '2027 具体截止日尚未在 iso.sysu.edu.cn 公布',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-breadth-sch-tju-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026/2027 cohort closed May 18, 2026; 2027/2028 date pending on sie.tju.edu.cn',
      zh: '2026/2027 届 2026-05-18 截止；2027/2028 届具体日期以官网为准',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate (Silk Road)', zh: '本科 / 硕士 / 博士（丝路专项）' },
    nationalityScope: {
      en: 'Non-Chinese citizens from Belt and Road partner nations',
      zh: '“一带一路”沿线国家非中国籍学生',
    },
    officialSourceUrl: 'https://sie.tju.edu.cn/en/jxj/zgzfjxj/202604/t20260409_324590.html',
    missingFieldsNote: {
      en: 'Separate 2027 High-Level PG track runs earlier (~Jan 15); Silk Road 2027/2028 call pending',
      zh: '高水平研究生截止较早（约 1 月中）；丝路新届简章待发',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-wave8-whut-csc-type-b-university-program': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10497): Tuition, dorm, insurance, CNY 3,000–3,500/mo',
      zh: 'CSC 全额（代码 10497）：免学费住宿、医保及 ¥3,000–3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical annual window: early Dec – Mar 31 (verify 2027 on sie.whut.edu.cn)',
      zh: '常规申请窗口 12 月初至次年 3 月 31 日（2027 通知以官网为准）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC Type B)', zh: '硕士 / 博士（CSC Type B）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants (Agency 10497)',
      zh: '非中国籍硕博申请人（受理机构代码 10497）',
    },
    officialSourceUrl: 'https://sie.whut.edu.cn/english/ist/po/202602/t20260227_1385159.shtml',
    missingFieldsNote: {
      en: '2027 exact closing date not yet confirmed directly on sie.whut.edu.cn',
      zh: '2027 具体截止日待 sie.whut.edu.cn 发布确认',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-mve-jzh-suda-international-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Auto-evaluated for eligible non-CSC graduate applicants (plus UG tiers)',
      zh: '未获 CSC 的合格研究生申请者可自动参评（另有本科分档）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Aligned with CSC Type B window (typically late Feb); ICLT Fall ~May 15',
      zh: '随 CSC B 类同步评审（常规 2 月底）；ICLT 秋季约 5 月 15 日',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants via iaa.suda.edu.cn',
      zh: '通过苏州大学国际学生服务系统申报的非中国籍新生',
    },
    officialSourceUrl: 'https://eng.suda.edu.cn/Admission/',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and monthly RMB tier rates not yet posted on suda.edu.cn',
      zh: '2027 精确截止日与月度资助额度待 suda.edu.cn 公布',
    },
    verifiedAt: '2026-12-23',
  },
}
