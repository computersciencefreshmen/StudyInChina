import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

/**
 * Slice 5: University scholarships (sorted alphabetically, indices 47..93 of 141)
 * plus 15 flagship 985 university scholarship additions (`exp-uni-985a-*`) covering
 * WHU, HUST, SYSU, SCUT, Tongji, BNU, RUC, Beihang, BIT, Tianjin Univ, Nankai, and XMU.
 *
 * Honesty note: Exact 2027 ISO cutoffs are set only when explicitly confirmed on
 * official `.edu.cn` pages; otherwise `deadline2027` / `deadline` remain `null`
 * with honest `cycleWindowHint` guidance.
 */
export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  // 47
  'gap-sch-gxmu-guangxi-asean-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition, app fee, dorm, insurance, textbooks + monthly stipend',
      zh: '免报名费、学费、校内住宿、医保及课本费，并提供月生活费',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring nomination cycle for ASEAN applicants (verify 2027 notice)',
      zh: '面向东盟国家申请人的年度春季评审周期（以 2027 简章为准）',
    },
    degreeScope: {
      en: 'Degree programs at Guangxi Medical University (per annual quota)',
      zh: '广西医科大学学历教育项目（按当年度广西政府名额分配）',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN member states meeting GXMU admission standards',
      zh: '符合广西医科大学录取条件的东盟国家公民',
    },
    officialSourceUrl: 'https://gjy.gxmu.edu.cn/cn/zsxc/jxj/t231826.html',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and degree-tier monthly RMB stipend pending 2027 GXMU guide',
      zh: '2027 具体截止日及分学历月生活费金额待官网新简章公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 48
  'gap-sch-gxmu-moe-guangxi-asean-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Category B full package: tuition, dorm, insurance + living allowance',
      zh: 'B 类全额资助：免学费、校内住宿、综合保险及生活费',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual MOE–Guangxi joint ASEAN selection (verify 2027 cutoff)',
      zh: '教育部—广西共设东盟项目年度申报周期（请核实 2027 截止日）',
    },
    degreeScope: {
      en: 'Bachelor (2 seats) / Master (5 seats) / Doctorate (2 seats)',
      zh: '本科（2 名）/ 硕士（5 名）/ 博士（2 名）',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN countries applying to GXMU',
      zh: '报考广西医科大学的东盟国家公民',
    },
    officialSourceUrl: 'https://gjy.gxmu.edu.cn/cn/zsxc/jxj/t231824.html',
    missingFieldsNote: {
      en: 'Exact 2027 deadline and monthly stipend amounts per degree level to confirm on gjy.gxmu.edu.cn',
      zh: '2027 截止日期与分学历月生活费标准待官网更新确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 49
  'gap-sch-mew-ne-dlmu-excellent-international-students': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'University merit award tiers for incoming language/prep/BA/MA students',
      zh: '校级优秀新生奖学金（覆盖语言、预科、本科及硕士档位）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Selection windows typically held in May and November annually',
      zh: '校方常规评选期为每年 5 月和 11 月（具体以当期通知为准）',
    },
    degreeScope: {
      en: 'Chinese Language / Preparatory / Bachelor / Master',
      zh: '语言进修 / 预科 / 本科 / 硕士新生',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming students at Dalian Maritime University',
      zh: '大连海事大学符合条件的非中国籍新生',
    },
    officialSourceUrl: 'https://iec.dlmu.edu.cn/English/Scholarship/DMU_Scholarships_.htm',
    missingFieldsNote: {
      en: 'Exact tuition/stipend/insurance amounts and 2027 May/Nov dates to confirm on iec.dlmu.edu.cn',
      zh: '具体学费减免比例、生活费、保险及 2027 评选日期以学院官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 50
  'gap-sch-mew-ne-nefu-president': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Three President Scholarship tiers covering tuition and/or dorm',
      zh: '设三档校长奖学金，覆盖不同比例学费及校内住宿资助',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Reference annual deadline: before April 30 (verify 2027 date)',
      zh: '往年参考截止：4 月 30 日前（2027 具体日期以官网为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master (self-funded international entrants)',
      zh: '本科 / 硕士（面向自费国际学生申请人）',
    },
    nationalityScope: {
      en: 'Non-Chinese self-funded applicants to Northeast Forestry University',
      zh: '报考东北林业大学的非中国籍自费申请人',
    },
    officialSourceUrl: 'https://siee.nefu.edu.cn/English/Scholarships/NEFU_President_Scholarship_.htm',
    missingFieldsNote: {
      en: 'Exact RMB stipend, insurance coverage, and 2027 deadline to verify on siee.nefu.edu.cn',
      zh: '具体生活补助、保险条款及 2027 年截止日期请核对东北林大官网',
    },
    verifiedAt: '2026-12-19',
  },
  // 51
  'gap-sch-mew-ne-upc-university': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full and partial university tiers covering tuition and accommodation (annual review)',
      zh: '校级全额与部分资助档位，含学费及住宿支持（实行年度评审）',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual application window: March 15 – May 31 (verify 2027 notice)',
      zh: '常规申请窗口：每年 3 月 15 日至 5 月 31 日（核实 2027 简章）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士新生',
    },
    nationalityScope: {
      en: 'Non-Chinese degree entrants at China University of Petroleum (East China)',
      zh: '报考中国石油大学（华东）的非中国籍学历新生',
    },
    officialSourceUrl: 'https://cie.upc.edu.cn/admission_cn/info/1266/1431.htm',
    missingFieldsNote: {
      en: 'Tier-specific RMB stipend, insurance terms, and 2027 portal dates on cie.upc.edu.cn',
      zh: '各档月生活费、保险及 2027 网申起止日期以学校官网最新通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 52
  'gap-sch-mew-nnw-hebtu-international-chinese-language-teachers': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CLEC ICLT routes across degree and non-degree Chinese tracks',
      zh: '国际中文教师奖学金（含学历与非学历中文研修多类通道）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle: degree tracks May 15; Dec 4-week group route Sep 15',
      zh: '参考往期：学历项目 5 月 15 日截止；12 月四周团组 9 月 15 日截止',
    },
    degreeScope: {
      en: 'Doctorate / Master / Bachelor / 1-Year / 1-Semester / 4-Week Chinese Study',
      zh: '博士 / 硕士 / 本科 / 一学年 / 一学期 / 四周研修',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK and age requirements',
      zh: '符合中外语言交流合作中心 HSK 与年龄条件的非中国籍公民',
    },
    officialSourceUrl: 'https://cice.hebtu.edu.cn/a/2026/03/16/79B9583412714650B3F324591E32603F.html',
    missingFieldsNote: {
      en: 'Itemized tuition/dorm/stipend/insurance and 2027 CLEC batch dates pending 2027 HEBTU notice',
      zh: '具体学费、住宿、生活费、保险及 2027 批次截止日期待河北师大官网公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 53
  'gap-sch-mew-nnw-lnnu-international-chinese-language-teachers': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition, dorm, insurance + monthly allowance (CLEC scale)',
      zh: '免学费、校内住宿、综合保险及月度生活费（按 CLEC 标准）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Follows annual CLEC batches (verify 2027 spring/fall calendar on LNNU)',
      zh: '遵循 CLEC 年度批次安排（2027 年春/秋季日期请核实辽师大官网）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Chinese Language Study',
      zh: '本科 / 硕士 / 博士 / 汉语进修',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC standards',
      zh: '符合 CLEC 申报条件的非中国籍公民',
    },
    officialSourceUrl: 'https://gjy.lnnu.edu.cn/jxj/gjzwjsjxj.htm',
    missingFieldsNote: {
      en: 'Published dates on LNNU page are historical; 2027 monthly stipend figure & dates to confirm',
      zh: '当前页面所列为往年周期，2027 截止日及各档月补贴待官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  // 54
  'gap-sch-mew-nss-cupl-iclts': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CLEC ICLT scholarship channel hosted at CUPL (check category details)',
      zh: '中国政法大学承接的国际中文教师奖学金渠道（具体标准见当年简章）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Follows annual CLEC portal schedule (future 2027 cutoff not yet listed)',
      zh: '按 CLEC 年度网申节奏开放（政法大学官网暂未列出 2027 截止日）',
    },
    degreeScope: {
      en: 'Chinese Language & International Chinese Education tracks',
      zh: '汉语研修及国际中文教育相关项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens eligible under CLEC guidelines',
      zh: '符合 CLEC 评审标准的非中国籍申请者',
    },
    officialSourceUrl: 'https://sis.cupl.edu.cn/',
    missingFieldsNote: {
      en: 'Coverage breakdown, stipend amount, and 2027 deadline not published on CUPL overview page',
      zh: '学校国际教育学院主页未展示分项资助金额与 2027 截止日期',
    },
    verifiedAt: '2026-12-19',
  },
  // 55
  'gap-sch-mew-nss-dut-president': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full and partial DUT President Scholarship tiers for degree students',
      zh: '大连理工大学校长奖学金（分设全额与部分资助档位）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Separate spring/summer deadlines for BA and PG (2026 closed; verify 2027)',
      zh: '本科与硕博分设春夏季截止日（2026 周期已关闭，以 2027 公告为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Dalian University of Technology',
      zh: '报考大连理工大学的非中国籍学历生',
    },
    officialSourceUrl: 'https://sie.dlut.edu.cn/English/Scholarship1/DUT_Scholarship/DUT_Scholarship.htm',
    missingFieldsNote: {
      en: 'Exact 2027 BA/PG deadlines, dorm/insurance terms & stipend figure pending 2027 notice',
      zh: '2027 年本硕博截止日期、宿舍保险及生活费具体额度待官网发布',
    },
    verifiedAt: '2026-12-19',
  },
  // 56
  'gap-sch-mew-nss-ncepu-iclts': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition, accommodation, comprehensive insurance + CLEC living allowance',
      zh: '免学费、校内住宿、综合保险及 CLEC 标准生活费资助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Follows annual CLEC intake windows (verify 2027 dates on NCEPU)',
      zh: '遵循 CLEC 年度申请窗口（2027 具体日期以华电简章为准）',
    },
    degreeScope: {
      en: 'Chinese Language & ICLT programs at NCEPU',
      zh: '华北电力大学中文研修及国际中文教师奖学金项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC language and age criteria',
      zh: '符合 CLEC 语言与年龄要求的非中国籍学生',
    },
    officialSourceUrl: 'https://xxgk.ncepu.edu.cn/dwjlyhzxx/48lhlxsgl/8a900bebdcee49398bbfb227bd3a1620.htm',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff and category-specific monthly stipend to verify on NCEPU guide',
      zh: '2027 截止日期与具体月生活费档位待最新简章发布后确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 57
  'gap-sch-mew-nss-sxu-undergraduate-ab': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Type A: tuition + dorm + living allowance · Type B: tuition + dorm',
      zh: 'A 类免学费、住宿并提供生活费；B 类免学费与住宿',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Spring/summer foundation & undergraduate admission cycle (verify 2027 PDF)',
      zh: '随山西大学预科及本科招生季同步申请（以 2027 简章 PDF 为准）',
    },
    degreeScope: {
      en: 'Preparatory / Bachelor (Types A & B)',
      zh: '预科 / 本科学历生（A 类、B 类）',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate applicants to Shanxi University',
      zh: '报考山西大学本科项目的非中国籍新生',
    },
    officialSourceUrl: 'https://siee.sxu.edu.cn/docs/2026-04/9e9a1838ee3e49c3aabd942d05cd4e32.pdf',
    missingFieldsNote: {
      en: 'Exact Type A monthly allowance, insurance terms & 2027 cutoff in annual SXU PDF',
      zh: 'A 类具体月补贴数额、医保说明及 2027 截止日以当年招生简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 58
  'gap-sch-mew-nss-tgu-tianjin-government': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tuition funding per Tianjin Gov Scholarship rules (accommodation self-funded)',
      zh: '按天津市政府奖学金标准资助学费（住宿费由学生自理）',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring Tianjin Municipal Gov evaluation at Tiangong Univ',
      zh: '天津市政府奖学金年度春季评审窗口（详见天工大当年简章）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants to Tiangong University',
      zh: '报考天津工业大学的非中国籍学生',
    },
    officialSourceUrl: 'https://en.tiangong.edu.cn/_upload/article/files/e8/01/fc1cbd7d4c4099af8b8c943ef98d/fd97d687-3787-4837-8499-86667d65e2eb.pdf',
    missingFieldsNote: {
      en: 'Exact 2027 deadline, living allowance eligibility & insurance details to verify on TGU guide',
      zh: '2027 年具体截止日期、生活补助与保险条款待天工大新简章确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 59
  'gap-sch-mew-nss-tgu-university-first': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'First-Class tuition offset defined by remaining annual tuition (BA & MA)',
      zh: '校级一等奖学金，以获奖后仍需缴纳的年度学费档位核定（本科、硕士）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual TGU admission & scholarship cycle (verify 2027 PDF)',
      zh: '随天津工业大学年度招生简章同期评审（核实 2027 简章）',
    },
    degreeScope: {
      en: 'Bachelor / Master',
      zh: '本科 / 硕士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Tiangong University',
      zh: '报考天津工业大学本硕项目的非中国籍学生',
    },
    officialSourceUrl: 'https://en.tiangong.edu.cn/_upload/article/files/e8/01/fc1cbd7d4c4099af8b8c943ef98d/fd97d687-3787-4837-8499-86667d65e2eb.pdf',
    missingFieldsNote: {
      en: 'Exact remaining tuition payable, dorm/insurance terms & 2027 date in annual TGU PDF',
      zh: '获奖后实际减免与自付学费差额、住宿保险及 2027 日期以当年简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 60
  'gap-sch-mew-nss-tgu-university-second': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Second-Class partial tuition offset by remaining annual fee (BA/MA/PhD)',
      zh: '校级二等奖学金，按获奖后剩余年度学费确定资助额度（本/硕/博）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual TGU admission & scholarship cycle (verify 2027 PDF)',
      zh: '随天津工业大学年度招生简章同期评审（核实 2027 简章）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Tiangong University',
      zh: '报考天津工业大学本硕博项目的非中国籍学生',
    },
    officialSourceUrl: 'https://en.tiangong.edu.cn/_upload/article/files/e8/01/fc1cbd7d4c4099af8b8c943ef98d/fd97d687-3787-4837-8499-86667d65e2eb.pdf',
    missingFieldsNote: {
      en: 'Exact tier tuition balance, dorm/insurance & 2027 closing date in annual TGU PDF',
      zh: '各学历自付学费差额、住宿保险及 2027 截止日以当年官方简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 61
  'gap-sch-mew-nss-tyut-university': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'University scholarship tiers up to full tuition for BA/MA/PhD entrants',
      zh: '校级奖学金分档资助，面向本硕博国际学生（最高免全额学费）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual TYUT international admission cycle (2027 deadline unannounced)',
      zh: '随太原理工大学年度国际招生同期开放（2027 截止日尚未公布）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Taiyuan University of Technology',
      zh: '报考太原理工大学的非中国籍学历生',
    },
    officialSourceUrl: 'https://ciee.tyut.edu.cn/info/1016/3436.htm',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff, accommodation/insurance & stipend details pending ciee.tyut.edu.cn update',
      zh: '2027 截止日期、住宿保险及生活费标准待太原理工大国际学院更新',
    },
    verifiedAt: '2026-12-19',
  },
  // 62
  'gap-sch-smu-outstanding-international-freshmen': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Freshman merit award selected during SMU international admissions',
      zh: '南方医科大学来华留学生新生入学评审奖学金',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Applied concurrently via SMU online admission portal (verify 2027 window)',
      zh: '随南方医科大学国际生网申系统同步申报（以 2027 简章为准）',
    },
    degreeScope: {
      en: 'Incoming international degree freshmen at SMU',
      zh: '南方医科大学来华留学学历新生',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming freshmen applying via istudy.smu.edu.cn',
      zh: '通过 istudy.smu.edu.cn 申报的非中国籍新生',
    },
    officialSourceUrl: 'https://istudy.smu.edu.cn/pc/applyonline.html',
    missingFieldsNote: {
      en: 'Exact tuition/stipend/insurance amounts and 2027 deadline not stated on portal form',
      zh: '网申表单未列出具体学费减免比例、生活费、保险及 2027 截止日',
    },
    verifiedAt: '2026-12-19',
  },
  // 63
  'gap-sch-szu-liyuan-international-2026': {
    tuition: 'partial',
    stipendCnyPerMonth: 1000,
    stipendRangeNote: {
      en: 'Tier 1: Full tuition + ¥1,000/mo · Tier 2: Full tuition · Tier 3: 50% tuition',
      zh: '三档资助：免学费+¥1,000/月、免全额学费、减免 50% 学费',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring intake / freshman evaluation window (verify 2027 brochure)',
      zh: '按深圳大学年度招生周期随录取同步评定（以 2027 简章为准）',
    },
    degreeScope: {
      en: 'Incoming international degree students (Liyuan International tiers)',
      zh: '深圳大学来华国际学历新生（荔园国际三档奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Shenzhen University',
      zh: '报考深圳大学的非中国籍申请人',
    },
    officialSourceUrl: 'https://en.szu.edu.cn/info/1023/1903.htm',
    missingFieldsNote: {
      en: 'Accommodation, insurance terms, and 2027 cutoff pending 2027 SZU brochure',
      zh: '住宿、医保覆盖及 2027 年度具体截止时间待深大新简章确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 64
  'gap-sch-ujn-undergraduate-international': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '50% tuition waiver + 50% accommodation coverage (up to 30 new awards/yr)',
      zh: '资助在读期间 50% 学费与住宿费（每年新招不超过 30 名）',
    },
    accommodation: 'partial',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual undergraduate admission cycle (verify 2027 date on isao.ujn.edu.cn)',
      zh: '随济南大学年度本科招生同期开放（2027 截止日以官网为准）',
    },
    degreeScope: {
      en: 'Bachelor (Belt & Road / Undergraduate International Scholarship)',
      zh: '本科学历生（济南大学本科国际学生奖学金）',
    },
    nationalityScope: {
      en: 'Eligible non-Chinese undergraduate applicants to University of Jinan',
      zh: '符合条件的非中国籍济南大学本科申请人',
    },
    officialSourceUrl: 'https://isao.ujn.edu.cn/jxjxm1/jndx_ydyl_bksjxj.htm',
    missingFieldsNote: {
      en: 'Insurance terms, living stipend (if any), and 2027 deadline to confirm on isao.ujn.edu.cn',
      zh: '医保条款、是否有生活补助及 2027 截止日请核实济南大学国际学院官网',
    },
    verifiedAt: '2026-12-19',
  },
  // 65
  'gap-sch-ynnu-iclt-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full ICLT package: tuition, campus dorm, insurance + monthly living stipend',
      zh: '国际中文教师全额奖学金：免学费、住宿费、保险并提供月生活费',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Follows annual CLEC batches (Spring ~Oct 31 / Fall ~Apr–May; verify 2027)',
      zh: '遵循 CLEC 年度批次（春季约 10 月底 / 秋季约 4–5 月，核实 2027）',
    },
    degreeScope: {
      en: 'Undergraduate & Chinese Language ICLT tracks at Yunnan Normal Univ',
      zh: '云南师范大学国际本科及中文研修 ICLT 项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK and age requirements',
      zh: '符合 CLEC HSK 等级与年龄要求的非中国籍学生',
    },
    officialSourceUrl: 'https://lx.ynnu.edu.cn/info/1266/1006.htm',
    missingFieldsNote: {
      en: 'Exact 2027 CLEC batch dates and category-specific monthly stipend on lx.ynnu.edu.cn',
      zh: '2027 具体批次截止日及分项目月度生活费金额以云师大官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 66
  'gap-sch-zjgsu-international-student-general': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Freshmen: 100% / 70% / 40% tuition · Continuing: 70% / 50% / 30% tuition',
      zh: '新生免学费 100% / 70% / 40% · 在读生免学费 70% / 50% / 30%',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual freshman admission & continuing-student review (verify 2027)',
      zh: '分新生入学申请与在读生年度评审周期（2027 日期以官网为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Non-Chinese degree students at Zhejiang Gongshang University',
      zh: '浙江工商大学非中国籍国际学历生',
    },
    officialSourceUrl: 'https://sie.zjgsu.edu.cn/2023/1114/c437a149013/page.htm',
    missingFieldsNote: {
      en: 'Accommodation, insurance terms, and 2027 cutoff dates to verify on sie.zjgsu.edu.cn',
      zh: '住宿、医保说明及 2027 年度申报截止日以浙商大国际学院通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 67
  'gap-sch-zstu-current-international-students': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '1st Prize: 100% 1-year tuition · 2nd Prize: 50% 1-year tuition',
      zh: '一等奖资助一学年全额学费 · 二等奖资助一学年 50% 学费',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Recurring annual application window: May 1 – May 31',
      zh: '固定年度申报窗口：每年 5 月 1 日至 5 月 31 日',
    },
    degreeScope: {
      en: 'Continuing Bachelor / Master / Doctorate students',
      zh: '在校本科生 / 硕士生 / 博士生',
    },
    nationalityScope: {
      en: 'Currently enrolled non-Chinese degree students at ZSTU',
      zh: '浙江理工大学在读非中国籍学历生',
    },
    officialSourceUrl: 'https://admission.zstu.edu.cn/Home/ApplicationInfo/37?classid=39',
    missingFieldsNote: {
      en: 'Confirm 2027 May 1–31 portal opening on admission.zstu.edu.cn; no dorm/insurance included',
      zh: '2027 年 5 月开放通知以官网为准；该奖学金不含住宿与保险补助',
    },
    verifiedAt: '2026-12-19',
  },
  // 68
  'gap-sparse-depth-0808-csu-university-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full and partial CSU graduate scholarship tiers (direct online application)',
      zh: '中南大学全额及部分校级研究生奖学金分档资助（校方直接网申）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle closed May 31 (verify 2027 graduate window on intl.csu.edu.cn)',
      zh: '参考往期 5 月 31 日截止（2027 研究生批次日期以中南大学官网为准）',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Central South University',
      zh: '报考中南大学硕士或博士项目的非中国籍申请人',
    },
    officialSourceUrl: 'https://intl.csu.edu.cn/English/Scholarship/University_Scholarship.htm',
    missingFieldsNote: {
      en: 'Exact 2027 deadline, RMB stipend, dorm & insurance details pending 2027 CSU guide',
      zh: '2027 截止日、月生活费金额及住宿医保细则待中南大学新简章发布',
    },
    verifiedAt: '2026-12-19',
  },
  // 69
  'gap-wave3-depth-nenu-presidential-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full Presidential award evaluated from newly admitted self-funded students',
      zh: '全额校长奖学金（从新录取自费国际学生中综合评审产生）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated post-admission for incoming self-funded students (no separate date)',
      zh: '随新生录取后综合评定，校方未设单独线上申请截止日',
    },
    degreeScope: {
      en: 'Incoming international degree students at NENU',
      zh: '东北师范大学新录取自费国际学历生',
    },
    nationalityScope: {
      en: 'Newly admitted self-funded non-Chinese students at NENU',
      zh: '东北师范大学新录取的优秀非中国籍自费生',
    },
    officialSourceUrl: 'https://iso.nenu.edu.cn/Scholarship1/Presidential_Scholarship_for_Outstanding_Internati.htm',
    missingFieldsNote: {
      en: 'Itemized dorm, insurance, stipend breakdown & 2027 review timeline not itemized online',
      zh: '住宿、医保、生活费明细及 2027 评审时间表未在官网逐项列明',
    },
    verifiedAt: '2026-12-19',
  },
  // 70
  'gap-wave3-depth-sicau-master-university-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tuition waiver + ¥4,000 Year 1 + ¥1,000–10,000/yr Year 2+ + supervisor grant',
      zh: '免学费 + 首年生活费 ¥4,000 + 次年起 ¥1,000–10,000/年 + 导师补助',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual graduate admission cycle (2026 window closed; check ic.sicau.edu.cn)',
      zh: '随川农大硕士研究生年度招生同期开放（2026 周期已关闭）',
    },
    degreeScope: {
      en: "Master's degree students",
      zh: '国际硕士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese Master’s applicants to Sichuan Agricultural University',
      zh: '报考四川农业大学硕士项目的非中国籍新生',
    },
    officialSourceUrl: 'https://ic.sicau.edu.cn/info/1082/1462.htm',
    missingFieldsNote: {
      en: 'Accommodation/insurance terms, supervisor grant rate, and 2027 deadline pending 2027 guide',
      zh: '住宿医保说明、导师补助额度及 2027 截止日以川农大新简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 71
  'gap-wave3-depth-sicau-undergraduate-university-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tuition waiver + ¥6,000/yr (1st Class, 10 seats) or ¥2,000/yr (3rd Class)',
      zh: '免学费 + 一等 ¥6,000/年（10 名）或三等 ¥2,000/年（其余新生）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual undergraduate admission cycle (2026 window closed; verify 2027)',
      zh: '随川农大本科年度招生开放（2026 周期已关闭，以 2027 公告为准）',
    },
    degreeScope: {
      en: 'Bachelor (Incoming Undergraduates)',
      zh: '国际本科新生',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate applicants to Sichuan Agricultural University',
      zh: '报考四川农业大学本科项目的非中国籍新生',
    },
    officialSourceUrl: 'https://ic.sicau.edu.cn/info/1082/1461.htm',
    missingFieldsNote: {
      en: 'Accommodation, insurance terms, and 2027 closing date pending 2027 SICAU notice',
      zh: '住宿与保险条款及 2027 截止日期以四川农业大学新简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 72
  'gap-wave3-depth-ynu-international-student-scholarship-2026': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full and partial YNU international scholarship tiers across degree levels',
      zh: '云南大学国际学生奖学金（覆盖本硕博全额及部分资助档位）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle closed June 30 (verify 2027 date on english.ynu.edu.cn)',
      zh: '往年参考截止 6 月 30 日（2027 具体截止日以云大官网为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Yunnan University',
      zh: '报考云南大学的非中国籍学历生',
    },
    officialSourceUrl: 'https://english.ynu.edu.cn/ynuscholarships.html',
    missingFieldsNote: {
      en: 'Exact 2027 deadline, RMB amounts, dorm & insurance details pending 2027 YNU notice',
      zh: '2027 截止日期、具体资助金额及住宿医保详情待云大新年度简章确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 73
  'gap-wave3-fjmu-international-graduate-freshman-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Three first-year freshman grant tiers for incoming Master & PhD students',
      zh: '设一、二、三等首年新生奖学金档位（面向国际硕博新生）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated with annual graduate admission cycle (verify 2027 PDF schedule)',
      zh: '随福建医大年度研究生招生同步评审（以 2027 最新文件为准）',
    },
    degreeScope: {
      en: 'Master / Doctorate (First-Year Freshmen)',
      zh: '国际硕士 / 博士研究生新生（首年资助）',
    },
    nationalityScope: {
      en: 'Incoming non-Chinese graduate students at Fujian Medical University',
      zh: '福建医科大学新录取的非中国籍硕博研究生',
    },
    officialSourceUrl: 'https://oec.fjmu.edu.cn/_upload/article/files/9e/1c/84672d884f0694be1c23d42133c1/aac86c15-4bf3-4752-8b5a-4bdd8173c4c7.pdf',
    missingFieldsNote: {
      en: 'Exact RMB figures per tier, dorm/insurance, and 2027 cutoff in FJMU annual schedule PDF',
      zh: '各档具体金额、住宿医保条款及 2027 截止日以官网最新办法 PDF 为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 74
  'gap-wave3-gdmu-international-freshman-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Institutional freshman scholarship form available in GDMU admission brochure',
      zh: '广东医科大学国际新生入学奖学金（详见招生简章附表）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual undergraduate admission cycle (verify 2027 update on en.gdmu.edu.cn)',
      zh: '随国际本科招生同期申请（2027 年度更新请核实广东医大官网）',
    },
    degreeScope: {
      en: 'Bachelor (Incoming International Freshmen)',
      zh: '国际本科新生',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate applicants to Guangdong Medical University',
      zh: '报考广东医科大学的国际本科新生',
    },
    officialSourceUrl: 'https://en.gdmu.edu.cn/info/1025/1265.htm',
    missingFieldsNote: {
      en: '2024 brochure page does not confirm 2027 RMB amounts, dorm, insurance, or cutoff',
      zh: '官网现存 2024 简章未公布 2027 资助金额、住宿保险及截止日期',
    },
    verifiedAt: '2026-12-19',
  },
  // 75
  'gap-wave3-guet-guangxi-asean-full-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Guangxi Government Full ASEAN Scholarship hosted at GUET (full tuition base)',
      zh: '广西政府东盟国家留学生全额奖学金（桂林电子科技大学专项通道）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring Guangxi ASEAN specialized track (verify 2027 PDF)',
      zh: '广西政府东盟专项年度春季申报通道（以 2027 指南为准）',
    },
    degreeScope: {
      en: 'Degree programs hosted at Guilin Univ of Electronic Technology',
      zh: '桂林电子科技大学接收培养的学历项目',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN countries applying via GUET specialized route',
      zh: '通过桂电专项渠道申报的东盟国家公民',
    },
    officialSourceUrl: 'https://www.guet.edu.cn/_upload/article/files/53/8a/404dd4d949fd8139bd70861f7dd3/bc7bd8b8-55d6-426a-b4b8-1a2ee168941e.pdf',
    missingFieldsNote: {
      en: 'Exact 2027 deadline, monthly stipend, dorm & insurance breakdown in 2027 GUET guide',
      zh: '2027 截止日、月生活费及住宿医保标准待桂电新年度简章明确',
    },
    verifiedAt: '2026-12-19',
  },
  // 76
  'gap-wave3-gxnu-guangxi-asean-full-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full scholarship route for eligible ASEAN students at Guangxi Normal Univ',
      zh: '广西师范大学广西政府东盟国家留学生全额奖学金通道',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring Guangxi ASEAN evaluation (verify 2027 dates on english.gxnu.edu.cn)',
      zh: '广西东盟全额奖学金年度春季申报期（以广西师大官网新公告为准）',
    },
    degreeScope: {
      en: 'Degree & Chinese-language programs (per GXNU ASEAN allocation)',
      zh: '广西师范大学东盟专项接收学历/进修项目',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN member states',
      zh: '符合条件的东盟国家公民',
    },
    officialSourceUrl: 'https://english.gxnu.edu.cn/2026/0326/c4263a338742/pagem.htm',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff, stipend amount, dorm & insurance details to confirm on GXNU notice',
      zh: '2027 截止日期、生活补助及住宿保险明细需核实官网正文通知',
    },
    verifiedAt: '2026-12-19',
  },
  // 77
  'gap-wave3-gxnu-international-chinese-language-teachers-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'ICLT scholarship channel hosted at Guangxi Normal University',
      zh: '广西师范大学承接的国际中文教师奖学金渠道',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Follows annual CLEC batches (verify 2027 text dates on english.gxnu.edu.cn)',
      zh: '按 CLEC 年度批次受理（2027 截止日期请以广西师大官网文本为准）',
    },
    degreeScope: {
      en: 'Chinese Language & International Chinese Education tracks',
      zh: '汉语研修及国际中文教育学历项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK and age standards',
      zh: '符合 CLEC HSK 与年龄条件的非中国籍学生',
    },
    officialSourceUrl: 'https://english.gxnu.edu.cn/2026/0317/c4263a337719/pagem.htm',
    missingFieldsNote: {
      en: 'Image-based notice details (funding tiers & 2027 deadlines) not text-verified; confirm on site',
      zh: '原通知部分资助与截止信息位于图片中，请登录广西师大官网核实 2027 详情',
    },
    verifiedAt: '2026-12-19',
  },
  // 78
  'gap-wave3-gxtcmu-guangxi-asean-full-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full coverage: app fee, tuition, textbooks, lab/internship, dorm, insurance + stipend',
      zh: '全额覆盖报名费、学费、教材费、实验实习、校内住宿、医保及生活费',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Direct university application during annual spring ASEAN cycle (verify 2027)',
      zh: '直接向广西中医药大学申报的年度春季东盟项目周期（核实 2027 简章）',
    },
    degreeScope: {
      en: 'TCM & health degree programs at GXUCM',
      zh: '广西中医药大学接收的中医药及相关学历项目',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN member states applying directly to GXUCM',
      zh: '直接向广西中医药大学申报的东盟国家公民',
    },
    officialSourceUrl: 'https://www.gxtcmu.edu.cn/fie/zsjz/gxzyydx2023nlxszsjz/content_85510',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and degree-tier monthly RMB stipend pending 2027 GXUCM guide',
      zh: '2027 截止日期及分学历月生活费标准待学校新年度简章发布',
    },
    verifiedAt: '2026-12-19',
  },
  // 79
  'gap-wave3-gxtcmu-moe-guangxi-asean-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'MOE–Guangxi joint ASEAN scholarship channel hosted at GXUCM',
      zh: '教育部—广西东盟国家留学生奖学金（广西中医药大学接收通道）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring MOE–Guangxi ASEAN cycle (verify 2027 dates on gxtcmu.edu.cn)',
      zh: '年度春季教育部—广西东盟奖学金周期（2027 日期以官网为准）',
    },
    degreeScope: {
      en: 'Degree programs at GXUCM (ASEAN track)',
      zh: '广西中医药大学东盟专项学历项目',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN countries applying to GXUCM',
      zh: '报考广西中医药大学的东盟国家公民',
    },
    officialSourceUrl: 'https://www.gxtcmu.edu.cn/fie/zsjz/gxzyydx2023nlxszsjz/content_85732',
    missingFieldsNote: {
      en: 'Itemized tuition/dorm/insurance/stipend and 2027 cutoff not extracted from source page',
      zh: '当前来源页未提取分项资助标准与 2027 截止日，请核对最新简章',
    },
    verifiedAt: '2026-12-19',
  },
  // 80
  'gap-wave3-sch-cust-software-engineering-partial': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Year 1: 30% tuition waiver · Years 2–4: up to 100% renewal by academic merit',
      zh: '首年减免 30% 学费 · 后续学年按学业绩效最高可续享 100% 学费减免',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual undergraduate admission cycle for English-taught Software Engineering',
      zh: '随长春理工大学英文授课软件工程本科年度招生同步申报',
    },
    degreeScope: {
      en: 'Bachelor (English-taught Software Engineering)',
      zh: '本科（英文授课软件工程专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate entrants in CUST Software Engineering',
      zh: '报考长春理工大学英文授课软件工程本科的非中国籍新生',
    },
    officialSourceUrl: 'https://sie.cust.edu.cn/scholarship/52993a71d5524f97a56a8f09828f105a.htm',
    missingFieldsNote: {
      en: 'Accommodation, insurance coverage & exact 2027 intake cutoff to confirm on sie.cust.edu.cn',
      zh: '住宿、医保说明及 2027 具体招生截止日请核实长理工国际教育学院官网',
    },
    verifiedAt: '2026-12-19',
  },
  // 81
  'gap-wave3-sch-haut-freshman': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Three freshman tiers (top tier covers full tuition & campus accommodation)',
      zh: '设三档入学奖学金（最高档免全额学费与校内住宿费）',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Reference window: April – July annually (exact 2027 closing day unconfirmed)',
      zh: '参考申请窗口：每年 4 月至 7 月（2027 精确截止日尚未公布）',
    },
    degreeScope: {
      en: 'Incoming international degree freshmen at HAUT',
      zh: '河南工业大学国际学历新生',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming degree applicants to Henan Univ of Technology',
      zh: '报考河南工业大学的非中国籍学历新生',
    },
    officialSourceUrl: 'https://sie.haut.edu.cn/info/1298/17096.htm',
    missingFieldsNote: {
      en: 'Insurance terms, living allowance (if any), and exact 2027 cutoff day on sie.haut.edu.cn',
      zh: '保险条款、生活费补助及 2027 精确截止日待河工大官网明确',
    },
    verifiedAt: '2026-12-19',
  },
  // 82
  'gap-wave3-sch-haut-promotion': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Annual promotion award for Year 2–4 PhD & Year 2–3 Master students (per HAUT policy)',
      zh: '校内晋级奖学金（博士 2–4 年级、硕士 2–3 年级年度评审，金额按校规执行）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual internal evaluation for continuing HAUT postgraduate students',
      zh: '面向河工大在读硕博研究生的年度校内评审周期',
    },
    degreeScope: {
      en: 'Continuing Master (Yr 2–3) / Doctorate (Yr 2–4)',
      zh: '在读硕士（2–3 年级）/ 博士研究生（2–4 年级）',
    },
    nationalityScope: {
      en: 'Currently enrolled non-Chinese postgraduate students at HAUT',
      zh: '河南工业大学在读非中国籍硕博研究生',
    },
    officialSourceUrl: 'https://sie.haut.edu.cn/info/1298/17096.htm',
    missingFieldsNote: {
      en: 'Exact RMB amounts by grade/rank, dorm/insurance terms & 2027 review dates per HAUT rules',
      zh: '各等次具体金额、住宿医保及 2027 评审日程以校方当年内部通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 83
  'gap-wave3-sch-hmu-moe-heilongjiang-eurasia': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full funding (tuition, dorm, insurance + living allowance; 20 Eurasian seats)',
      zh: '全额资助（免学费、住宿、综合保险及生活费；计划约 20 名）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring nomination cycle for Eurasian countries (2026 closed; verify 2027)',
      zh: '欧亚国家专项年度春季申报窗口（2026 周期已关闭，以 2027 公告为准）',
    },
    degreeScope: {
      en: 'Master / Doctorate (all HMU postgraduate majors)',
      zh: '硕士 / 博士研究生（覆盖哈医大全部研究生专业）',
    },
    nationalityScope: {
      en: 'Citizens of designated Eurasian countries listed in HMU notice',
      zh: '符合哈尔滨医科大学简章指定名单的欧亚国家公民',
    },
    officialSourceUrl: 'https://cie.hrbmu.edu.cn/info/1081/1854.htm',
    missingFieldsNote: {
      en: 'Exact 2027 deadline, eligible country list & monthly RMB stipend pending 2027 HMU guide',
      zh: '2027 截止日期、最新欧亚国家名单及月度生活费数额待哈医大新简章公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 84
  'gap-wave3-sch-sau-university-outstanding': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Merit award tiers for self-sponsored undergraduates after 1+ year at SAU',
      zh: '面向已就读满 1 年的自费国际本科生设立的分档校级优秀奖学金',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual internal evaluation for continuing undergraduates (verify 2027 dates)',
      zh: '校内年度评定周期（面向在读满一年本科生，具体日期以官网为准）',
    },
    degreeScope: {
      en: 'Continuing Bachelor students (1+ year completed at SAU)',
      zh: '在读国际本科生（须在沈航学习满一学年）',
    },
    nationalityScope: {
      en: 'Self-sponsored non-Chinese undergraduates enrolled at Shenyang Aerospace Univ',
      zh: '沈阳航空航天大学在读自费非中国籍本科生',
    },
    officialSourceUrl: 'https://en.sau.edu.cn/Admission/Scholarship/University_Scholarship.htm',
    missingFieldsNote: {
      en: 'Tier RMB amounts, dorm/insurance impact & 2027 submission dates on en.sau.edu.cn',
      zh: '各等次具体金额、是否含住宿医保及 2027 申报日期请核实沈航官网',
    },
    verifiedAt: '2026-12-19',
  },
  // 85
  'gap-wave3-sch-xaut-international-students': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Three university classes; 1st Class provides degree-tiered full-tuition/stipend support',
      zh: '设三档校级奖学金，一等奖按本科/硕士/博士学历分档资助',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual XAUT admission & continuing-student cycle (verify 2027 dates)',
      zh: '西安理工大学年度奖学金评审周期（2027 日期以国际处官网为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese students applying to or enrolled at Xi’an Univ of Technology',
      zh: '报考或就读西安理工大学的非中国籍学生',
    },
    officialSourceUrl: 'https://oice.xaut.edu.cn/lhlxs/jxjScholarship.htm',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff, degree-level RMB values, dorm & insurance terms on oice.xaut.edu.cn',
      zh: '2027 截止日、分学历具体人民币金额及住宿医保细则以西理工官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 86
  'gap-wave3-sch-xaut-shaanxi-sanqin': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'One-time Shaanxi provincial merit award by degree level (self-funded students)',
      zh: '陕西省三秦外国留学生一次性省级奖励（按学历层次设不同定额）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Shaanxi provincial nomination window via XAUT (verify 2027)',
      zh: '陕西省年度三秦奖学金校内推荐窗口（2027 日期以官网为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (full-time self-funded degree students)',
      zh: '全日制自费国际本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Outstanding full-time self-funded non-Chinese students at XAUT',
      zh: '西安理工大学优秀全日制自费非中国籍学历生',
    },
    officialSourceUrl: 'https://oice.xaut.edu.cn/lhlxs/jxjScholarship.htm',
    missingFieldsNote: {
      en: 'One-time grant (not monthly stipend); exact 2027 quota & deadline on oice.xaut.edu.cn',
      zh: '属一次性奖励而非月度津贴；2027 推荐截止日与各学历金额见官网',
    },
    verifiedAt: '2026-12-19',
  },
  // 87
  'gap-wave3-sch-xisu-international-chinese-language-teachers': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CLEC ICLT scholarship route hosted at XISU (verify category coverage)',
      zh: '西安外国语大学承接的国际中文教师奖学金渠道（具体标准见当年指南）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Follows annual CLEC batches (confirm 2027 intake table on six.xisu.edu.cn)',
      zh: '按 CLEC 年度批次开放（2027 分类截止表请核实西外国际学院官网）',
    },
    degreeScope: {
      en: 'Chinese Language & International Chinese Education tracks',
      zh: '汉语研修及国际中文教育相关项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK and age requirements',
      zh: '符合 CLEC HSK 与年龄条件的非中国籍申请者',
    },
    officialSourceUrl: 'https://six.xisu.edu.cn/jxj/gjzwjsjxj1/gjzwjsjxj.htm',
    missingFieldsNote: {
      en: 'Category-specific funding breakdown and 2027 batch cutoffs pending XISU cycle table update',
      zh: '各分类资助细则与 2027 批次截止日期需待西外官网对照更新确认',
    },
    verifiedAt: '2026-12-19',
  },
  // 88
  'gap-wave3-sch-xisu-university': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'XISU institutional scholarship portal (funding tiers released per cycle notice)',
      zh: '西安外国语大学校级奖学金专页（具体资助额度以当期通知为准）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual cycle-specific notice published on XISU international portal',
      zh: '按年度专项通知发布申请周期（当前未公布 2027 截止日期）',
    },
    degreeScope: {
      en: 'International students at Xi’an International Studies University',
      zh: '西安外国语大学来华国际学生',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants and enrolled students at XISU',
      zh: '报考或就读西安外国语大学的非中国籍学生',
    },
    officialSourceUrl: 'https://six.xisu.edu.cn/jxj/xawgydxjxj1/xawgydxjxj.htm',
    missingFieldsNote: {
      en: 'Tuition/dorm/stipend amounts and 2027 dates pending cycle-specific notice on six.xisu.edu.cn',
      zh: '学费、住宿、生活费金额及 2027 日期以西外新周期通知公布为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 89
  'gap-wave3-sdufe-english-undergraduate-special-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Up to full tuition + on-campus double-room dorm waiver (merit-reviewed annually)',
      zh: '最高免全额学费及校内双人间住宿费（后续学年按学业表现续评）',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual undergraduate admission cycle for English-taught majors (verify 2027)',
      zh: '随山财大英文授课本科年度招生同步申报（2027 截止日以官网为准）',
    },
    degreeScope: {
      en: 'Bachelor (English-taught special scholarship)',
      zh: '英文授课本科学历生专项',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants to English-taught undergraduate majors at SDUFE',
      zh: '报考山东财经大学英文授课本科的非中国籍新生',
    },
    officialSourceUrl: 'https://study.sdufe.edu.cn/info/1007/1054.htm',
    missingFieldsNote: {
      en: 'Insurance terms, lower-tier partial waivers & 2027 cutoff date on study.sdufe.edu.cn',
      zh: '医保条款、分档减免细则及 2027 年度截止日请核实山财大官网',
    },
    verifiedAt: '2026-12-19',
  },
  // 90
  'gap-wave3-sztu-freshman-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Freshman merit scholarship (quotas and RMB amounts follow annual SZTU policy)',
      zh: '深技大国际学生新生奖学金（名额与具体金额按当年学校政策核定）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated with annual undergraduate admission cycle (verify 2027 brochure)',
      zh: '随深圳技术大学年度招生周期同步评定（以 2027 简章为准）',
    },
    degreeScope: {
      en: 'Bachelor (Incoming International Freshmen)',
      zh: '国际本科新生',
    },
    nationalityScope: {
      en: 'Non-Chinese freshman applicants to Shenzhen Technology University',
      zh: '报考深圳技术大学的非中国籍本科新生',
    },
    officialSourceUrl: 'https://english.sztu.edu.cn/INTERNATIONAL_STUDENTS/Degree_Program1/Admission.htm',
    missingFieldsNote: {
      en: 'Exact RMB amount, dorm/insurance terms & 2027 deadline pending annual SZTU policy',
      zh: '具体资助金额、住宿医保条款及 2027 截止日待学校当年政策公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 91
  'gap-wave5-depth-ucas-international-student-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'Full: Tuition+App fee+Dorm+Ins + ¥3,000/mo (MA) / ¥3,500/mo (PhD) min.',
      zh: '全额免学费及报名费+基本住宿+医保，月补助最低硕士 ¥3,000 / 博士 ¥3,500',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle closed Jan 31 (verify 2027 call on english.ucas.ac.cn)',
      zh: '参考往期 1 月 31 日截止（2027 届新通知请核实国科大英文网）',
    },
    degreeScope: {
      en: "Master's / Doctorate (UCAS institutes & colleges)",
      zh: '硕士 / 博士研究生（中国科学院大学各院所）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting UCAS admission criteria',
      zh: '符合国科大研究生录取标准的非中国籍申请者',
    },
    officialSourceUrl: 'https://english.ucas.ac.cn/index.php/admission/international-students/financial-aid/6658-ucas-scholarship-for-international-students-2026-call-for-applications',
    missingFieldsNote: {
      en: 'Partial tier amounts and 2027 call-for-applications cutoff pending 2027 UCAS notice',
      zh: '部分奖学金档位额度及 2027 年度申报截止日以国科大新公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  // 92
  'gap-wave6-cueb-new-foreign-student-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'First-year partial support for tuition, accommodation, and living expenses',
      zh: '面向新生提供第一学年学费、住宿费及生活费部分资助',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated during annual admission cycle (2027 deadline not yet announced)',
      zh: '随首经贸年度招生周期评定（2027 截止日尚未公布）',
    },
    degreeScope: {
      en: 'Chinese Language / Bachelor / Master / Doctorate (First Year)',
      zh: '语言生 / 本科 / 硕士 / 博士新生（第一学年）',
    },
    nationalityScope: {
      en: 'Outstanding incoming non-Chinese students at CUEB',
      zh: '首都经济贸易大学新入学的优秀非中国籍学生',
    },
    officialSourceUrl: 'https://sie.cueb.edu.cn/Eng/scholarships/cuebscholarship/index.htm',
    missingFieldsNote: {
      en: 'Exact RMB percentages, insurance terms & 2027 deadline not announced on sie.cueb.edu.cn',
      zh: '各档具体资助比例、医保及 2027 截止日期尚未在官网公布',
    },
    verifiedAt: '2026-12-19',
  },
  // 93
  'gap-wave7-imnu-self-funded-degree-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '50% to 100% tuition waiver for entrant and continuing self-funded degree students',
      zh: '自费国际学历生新生奖与在读生奖，减免 50% 至 100% 学费',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Bundled with annual IMNU degree admission & in-study review (no separate date)',
      zh: '随内蒙古师大年度学历招生及在读评审同步进行（无单独截止日）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (self-funded international students)',
      zh: '自费来华留学本科学历与研究生学历生',
    },
    nationalityScope: {
      en: 'Self-funded non-Chinese degree students at Inner Mongolia Normal Univ',
      zh: '内蒙古师范大学自费非中国籍学历生',
    },
    officialSourceUrl: 'https://gjjl.imnu.edu.cn/info/1065/5864.htm',
    missingFieldsNote: {
      en: 'Dorm/insurance coverage, tier GPA thresholds & 2027 admission dates on gjjl.imnu.edu.cn',
      zh: '住宿医保覆盖、各档绩点要求及 2027 招生时间请核实官网简章',
    },
    verifiedAt: '2026-12-19',
  },
  // Additions: 15 Flagship 985 University Scholarships (exp-uni-985a-*)
  'exp-uni-985a-whu-president-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'University/President merit grant (partial or full tuition/living tiers per annual WHU notice)',
      zh: '武汉大学校级/校长奖学金（按当年度简章提供全额或部分学费及生活补助）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual WHU international admission & spring merit evaluation window',
      zh: '随武汉大学年度国际招生及春季奖学金评审周期开放（以官网为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to or enrolled in degree programs at WHU',
      zh: '报考或就读武汉大学学历项目的非中国籍学生',
    },
    officialSourceUrl: 'https://admission.whu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff, tier RMB amounts, and dorm/insurance details on admission.whu.edu.cn',
      zh: '2027 截止日期、分档人民币金额及住宿保险条款以武大国际教育学院官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-whu-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B Full: Tuition+Dorm+Ins + ¥3,000/mo (MA) / ¥3,500/mo (PhD)',
      zh: 'CSC Type B 全额资助：免学费、住宿与医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CSC Type B (Agency 10486): typical university window Dec – Feb/Mar',
      zh: 'CSC Type B（受理机构代码 10486）：常规校内网申窗口为 12 月至次年 2–3 月',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate Program)',
      zh: '硕士 / 博士研究生（中国政府奖学金高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens under CSC age limits (MA <35, PhD <40)',
      zh: '符合 CSC 年龄要求的非中国籍公民（硕士<35岁，博士<40岁）',
    },
    officialSourceUrl: 'https://admission.whu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 WHU pre-admission & CSC Type B deadline to confirm on admission.whu.edu.cn',
      zh: '2027 年武大预录取及 CSC 网申具体截止日请以 admission.whu.edu.cn 通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-hust-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B Full: Tuition+Dorm+Ins + ¥3,000/mo (MA) / ¥3,500/mo (PhD)',
      zh: 'CSC Type B 全额资助：免学费、校内住宿及医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CSC Type B (Agency 10487): annual graduate window typically Nov – Mar',
      zh: 'CSC Type B（代码 10487）：年度高水平研究生申报窗口通常为 11 月至次年 3 月',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate Program)',
      zh: '硕士 / 博士研究生（CSC 中国高校自主招生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting CSC age and academic standards',
      zh: '符合 CSC 学历与年龄条件的非中国籍硕博研究生申请人',
    },
    officialSourceUrl: 'https://iso.hust.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 HUST internal review & CSC closing dates to confirm on iso.hust.edu.cn',
      zh: '2027 年华科大校内材料初审及最终网申截止日待 iso.hust.edu.cn 公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-hust-silk-road-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Silk Road Full: Tuition+Dorm+Ins + ¥2,500 (BA) / ¥3,000 (MA) / ¥3,500 (PhD)/mo',
      zh: 'CSC 丝绸之路全奖：免学费住宿与医保 + 本科 ¥2,500 / 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring Belt & Road / Silk Road selection cycle at HUST (verify 2027)',
      zh: '华中科技大学年度春季丝绸之路项目申报周期（以 2027 简章为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (designated Silk Road specialties)',
      zh: '本科 / 硕士 / 博士（丝绸之路项目指定重点专业）',
    },
    nationalityScope: {
      en: 'Citizens of eligible Belt & Road partner countries per HUST annual guide',
      zh: '符合华科大当年简章规定国别范围的“一带一路”共建国家公民',
    },
    officialSourceUrl: 'https://iso.hust.edu.cn/',
    missingFieldsNote: {
      en: '2027 designated majors, country list & exact cutoff date pending iso.hust.edu.cn release',
      zh: '2027 年具体指定专业目录、国别清单与截止日待华科大国际教育学院公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-sysu-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B Full: Tuition+Dorm+Ins + ¥3,000/mo (MA) / ¥3,500/mo (PhD)',
      zh: 'CSC Type B 全额资助：免学费、住宿与医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CSC Type B annual graduate cycle via apply.sysu.edu.cn (typical winter–spring)',
      zh: '通过 apply.sysu.edu.cn 申报的 CSC 高水平研究生年度冬春周期',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate Program)',
      zh: '硕士 / 博士研究生（CSC 高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Sun Yat-sen University',
      zh: '报考中山大学硕士或博士项目的非中国籍申请人',
    },
    officialSourceUrl: 'https://iso.sysu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 SYSU nomination cutoff & CSC portal dates to verify on iso.sysu.edu.cn',
      zh: '2027 年中山大学校内推荐截止日与 CSC 终审时间以 iso.sysu.edu.cn 为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-scut-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B Full: Tuition+Dorm+Ins + ¥3,000/mo (MA) / ¥3,500/mo (PhD)',
      zh: 'CSC Type B 全额资助：免学费、住宿与医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual SCUT graduate CSC Type B cycle (typical Dec – Mar)',
      zh: '华南理工大学高水平研究生年度 CSC 申报周期（一般为 12 月至次年 3 月）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate Program)',
      zh: '硕士 / 博士研究生（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to SCUT graduate programs',
      zh: '报考华南理工大学研究生项目的非中国籍公民',
    },
    officialSourceUrl: 'https://sie.scut.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 SCUT online portal & CSC submission cutoff to confirm on sie.scut.edu.cn',
      zh: '2027 年华工系统及 CSC 网申精确截止日待 sie.scut.edu.cn 公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-tongji-excellence-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Institutional merit awards for PhD, exchange & English-taught UG (per annual guide)',
      zh: '同济大学优秀国际学生奖学金（覆盖博士、交换及英文授课本科优秀新生）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical spring window Jan – Mar for Fall admission (verify 2027 on study.tongji.edu.cn)',
      zh: '秋季入学常规申报期为 1 月至 3 月（2027 具体日期以同济留办官网为准）',
    },
    degreeScope: {
      en: 'English-taught Bachelor / Full-time Doctorate / Exchange',
      zh: '英文授课本科 / 全日制博士研究生 / 校际交换生',
    },
    nationalityScope: {
      en: 'Non-Chinese students meeting Tongji GPA and research merit thresholds',
      zh: '符合同济大学绩点（如 GPA≥3.8/5.0）与学术评审标准的非中国籍学生',
    },
    officialSourceUrl: 'https://study.tongji.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 tier amounts, dorm/insurance inclusions & cutoff on study.tongji.edu.cn',
      zh: '2027 各子项目资助细则、住宿医保及截止日以 study.tongji.edu.cn 为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-bnu-new-international-student-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Freshman merit package offering tuition waivers and/or stipends per BNU notice',
      zh: '北京师范大学国际新生奖学金（按当年标准提供学费减免及/或生活补助）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated during BNU annual spring admission cycle (verify 2027 cutoff)',
      zh: '随北师大年度春季入学招生同期评审（2027 截止日以官网通知为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Incoming International Students)',
      zh: '本科 / 硕士 / 博士国际新生',
    },
    nationalityScope: {
      en: 'Top incoming non-Chinese degree applicants admitted to BNU',
      zh: '被北京师范大学录取的优秀非中国籍学历新生',
    },
    officialSourceUrl: 'https://admission-is.bnu.edu.cn/english/index.html',
    missingFieldsNote: {
      en: 'Exact 2027 RMB stipend levels, dorm/insurance & closing date on admission-is.bnu.edu.cn',
      zh: '2027 具体生活补助金额、住宿医保及申请截止日待北师大官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-ruc-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B Full: Tuition+Dorm+Ins + ¥3,000/mo (MA) / ¥3,500/mo (PhD)',
      zh: 'CSC Type B 全额资助：免学费、住宿与医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC High-Level Postgraduate window at RUC (typical winter–early spring)',
      zh: '中国人民大学 CSC 高水平研究生年度申报窗口（通常为冬春季）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate Program)',
      zh: '硕士 / 博士研究生（CSC 高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Renmin University of China',
      zh: '报考中国人民大学硕士或博士项目的非中国籍申请者',
    },
    officialSourceUrl: 'https://iso.ruc.edu.cn/ENGLISH/index.htm',
    missingFieldsNote: {
      en: 'Exact 2027 RUC nomination & CSC closing dates pending iso.ruc.edu.cn notice',
      zh: '2027 年人大校内受理及 CSC 网申精确截止日待 iso.ruc.edu.cn 发布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-ruc-international-student-awards': {
    tuition: 'none',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'In-study awards: Academic Performance (1st–3rd), Progress, Social Activity & Leadership',
      zh: '在校生奖学金（设学业优秀一至三等、学习进步、社会活动及优秀学生干部奖）',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual internal evaluation window typically opens around April',
      zh: '面向在校国际学历生的校内评审常规于每年 4 月左右开放申报',
    },
    degreeScope: {
      en: 'Continuing Bachelor / Master / Doctorate students at RUC',
      zh: '人大在读国际本科 / 硕士 / 博士学历生',
    },
    nationalityScope: {
      en: 'Currently enrolled non-Chinese degree students at Renmin Univ of China',
      zh: '中国人民大学在读非中国籍学历生',
    },
    officialSourceUrl: 'https://iso.ruc.edu.cn/ENGLISH/index.htm',
    missingFieldsNote: {
      en: 'One-time merit prizes (no tuition/dorm waiver); 2027 RMB rates & April date on iso.ruc.edu.cn',
      zh: '属在校表现一次性奖励（不含学费/住宿减免）；2027 金额与具体日期以官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-beihang-foreign-student-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Institutional merit awards for incoming & enrolled non-Chinese students at Beihang',
      zh: '北京航空航天大学来华留学奖学金（面向新生与在校优秀国际学生分档资助）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Beihang degree admission & spring/autumn merit cycles (verify 2027)',
      zh: '随北航年度学位招生及校内奖学金评审周期开放（2027 以官网为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to or studying at Beihang University',
      zh: '报考或就读北京航空航天大学的非中国籍学生',
    },
    officialSourceUrl: 'https://is.buaa.edu.cn/en/index.htm',
    missingFieldsNote: {
      en: 'Exact 2027 tier amounts, dorm/insurance inclusions & cutoff date on is.buaa.edu.cn',
      zh: '2027 各等次具体资助金额、住宿医保及截止日期以北航国际学院官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-bit-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B Full: Tuition+Dorm+Ins + ¥3,000/mo (MA) / ¥3,500/mo (PhD)',
      zh: 'CSC Type B 全额资助：免学费、住宿与医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual BIT CSC High-Level Postgraduate cycle (typical winter–spring batches)',
      zh: '北京理工大学 CSC 高水平研究生年度申报周期（通常分冬春批次受理）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate Program)',
      zh: '硕士 / 博士研究生（CSC 高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting BIT and CSC eligibility',
      zh: '符合北理工及 CSC 招收条件的非中国籍硕博研究生申请人',
    },
    officialSourceUrl: 'https://isc.bit.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 BIT batch cutoffs and interview timeline to confirm on isc.bit.edu.cn',
      zh: '2027 年北理工各批次截止日期与面试日程以留学生中心官网通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-tju-peiyang-future-scholar': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Peiyang Future Scholar full/partial graduate funding tiers per annual TJU guide',
      zh: '天津大学“北洋未来学者”研究生奖学金（按当年简章分设全额或部分资助档位）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual TJU graduate admission & scholarship cycle (verify 2027 on sie.tju.edu.cn)',
      zh: '随天津大学国际研究生年度招生周期同期评审（2027 日期以官网为准）',
    },
    degreeScope: {
      en: 'Master / Doctorate (Peiyang Future Scholar)',
      zh: '硕士 / 博士研究生（北洋未来学者奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Tianjin University',
      zh: '报考天津大学硕士或博士项目的非中国籍新生',
    },
    officialSourceUrl: 'https://sie.tju.edu.cn/en/xscd/zxjb/byzyxzxj/',
    missingFieldsNote: {
      en: 'Exact 2027 RMB stipend rate, dorm/insurance details & cutoff on sie.tju.edu.cn',
      zh: '2027 年度月生活费具体标准、住宿医保及截止日以天大国际教育学院官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-nankai-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B Full: Tuition+Dorm+Ins + ¥3,000/mo (MA) / ¥3,500/mo (PhD)',
      zh: 'CSC Type B 全额资助：免学费、住宿与医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Nankai CSC High-Level Postgraduate window (verify 2027 on sie.nankai.edu.cn)',
      zh: '南开大学 CSC 高水平研究生年度申报窗口（2027 具体日期见 sie.nankai.edu.cn）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate Program)',
      zh: '硕士 / 博士研究生（CSC 高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Nankai University',
      zh: '报考南开大学硕士或博士项目的非中国籍申请人',
    },
    officialSourceUrl: 'https://sie.nankai.edu.cn/sch/list.htm',
    missingFieldsNote: {
      en: 'Exact 2027 Nankai pre-admission & CSC submission deadline on sie.nankai.edu.cn',
      zh: '2027 年南开预录取及 CSC 系统申报截止日待官网更新公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985a-xmu-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B Full: Tuition+Dorm+Ins + ¥3,000/mo (MA) / ¥3,500/mo (PhD)',
      zh: 'CSC Type B 全额资助：免学费、住宿与医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual XMU CSC Type B window (typical winter – early spring; verify 2027)',
      zh: '厦门大学 CSC 高水平研究生年度申报窗口（通常为冬末至早春，核实 2027）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate Program)',
      zh: '硕士 / 博士研究生（CSC 高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Xiamen University',
      zh: '报考厦门大学硕士或博士项目的非中国籍公民',
    },
    officialSourceUrl: 'https://admissions.xmu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 XMU graduate CSC cutoff date to verify on admissions.xmu.edu.cn',
      zh: '2027 年厦大研究生 CSC 具体网申截止日期请核实 admissions.xmu.edu.cn',
    },
    verifiedAt: '2026-12-19',
  },
}

export const SHARD_ADDITIONS: Scholarship[] = [
  {
    id: 'exp-uni-985a-whu-president-scholarship',
    slug: 'exp-uni-985a-whu-president-scholarship',
    name: {
      en: 'Wuhan University International Student Scholarship',
      zh: '武汉大学国际学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-wuhan-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://admission.whu.edu.cn/',
    summary: {
      en: 'Institutional merit scholarship administered by Wuhan University School of International Education offering partial or full tuition and living support tiers per annual notice.',
      zh: '由武汉大学国际教育学院评定的校级优秀国际学生奖学金，按当年度简章提供全额或部分学费及生活补助分档资助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health applying to or enrolled in WHU degree programs',
        zh: '报考或就读武汉大学学历项目的身体健康非中国籍公民',
      },
      {
        en: 'Competitive academic transcripts and HSK/IELTS/TOEFL proficiency per degree level',
        zh: '具备优异学业成绩及符合培养语言要求的 HSK 或英语水平证明',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-whu-csc-high-level-postgrad',
    slug: 'exp-uni-985a-whu-csc-high-level-postgrad',
    name: {
      en: 'Wuhan University CSC High-Level Postgraduate Program (Type B)',
      zh: '武汉大学中国政府奖学金高水平研究生项目（Type B）',
    },
    providerType: 'csc',
    universityIds: ['uni-wuhan-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://admission.whu.edu.cn/',
    summary: {
      en: 'Full Chinese Government Scholarship university-track award at Wuhan University (Agency Code 10486) covering tuition, campus dorm, insurance, and ¥3,000/mo (Master) or ¥3,500/mo (PhD).',
      zh: '武汉大学（受理机构代码 10486）承接的中国政府奖学金高校自主招生高水平研究生项目，全免学费、校内住宿与综合医保，月补助硕士 ¥3,000、博士 ¥3,500。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens under age 35 for Master’s or under age 40 for Doctoral study',
        zh: '申请硕士须 35 周岁以下，申请博士须 40 周岁以下的非中国籍公民',
      },
      {
        en: 'Dual application via WHU admission portal and CampusChina (Agency 10486)',
        zh: '需同步在武汉大学国际生招生系统及 CSC 留学中国网（代码 10486）完成申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-hust-csc-high-level-postgrad',
    slug: 'exp-uni-985a-hust-csc-high-level-postgrad',
    name: {
      en: 'HUST CSC Chinese University Program (High-Level Postgraduate, Type B)',
      zh: '华中科技大学中国政府奖学金高水平研究生项目（Type B）',
    },
    providerType: 'csc',
    universityIds: ['uni-huazhong-university-of-science-and-technology'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://iso.hust.edu.cn/',
    summary: {
      en: 'Full CSC Type B postgraduate scholarship at Huazhong University of Science and Technology (Agency 10487) covering tuition, campus housing, insurance, and monthly living stipends.',
      zh: '华中科技大学（代码 10487）中国政府奖学金高水平研究生项目，免除学费、提供校内宿舍与综合医保，并按月发放硕士 ¥3,000 / 博士 ¥3,500 生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese graduate applicants holding a Bachelor’s (<35) or Master’s (<40) degree',
        zh: '持有学士（<35岁）或硕士（<40岁）学位的非中国籍硕博申请人',
      },
      {
        en: 'Two academic recommendation letters, research plan (1,000+ words), and language proof',
        zh: '提交两封教授推荐信、千字以上研修计划及相应中/英文授课语言证明',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-hust-silk-road-scholarship',
    slug: 'exp-uni-985a-hust-silk-road-scholarship',
    name: {
      en: 'HUST Chinese Government Scholarship – Silk Road Program',
      zh: '华中科技大学中国政府奖学金“丝绸之路”项目',
    },
    providerType: 'csc',
    universityIds: ['uni-huazhong-university-of-science-and-technology'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://iso.hust.edu.cn/',
    summary: {
      en: 'Specialized CSC Belt & Road scholarship hosted by HUST for designated Bachelor, Master, and Doctoral majors, providing full tuition, dorm, medical insurance, and CSC monthly stipends.',
      zh: '华中科技大学承担的 CSC“丝绸之路”专项奖学金，面向指定本硕博特色专业提供全额学费、住宿、综合医保及 CSC 标准月生活费资助。',
    },
    eligibility: [
      {
        en: 'Citizens of designated Belt & Road partner countries applying to listed HUST majors',
        zh: '符合华科大当年度“丝绸之路”指定国别与专业目录的申请者',
      },
      {
        en: 'Meets CSC age, academic, and language requirements for the chosen degree level',
        zh: '满足对应学历层次的 CSC 年龄、学业成绩与语言能力要求',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-sysu-csc-high-level-postgrad',
    slug: 'exp-uni-985a-sysu-csc-high-level-postgrad',
    name: {
      en: 'Sun Yat-sen University CSC High-Level Postgraduate Program',
      zh: '中山大学中国政府奖学金高水平研究生项目',
    },
    providerType: 'csc',
    universityIds: ['uni-sun-yat-sen-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://iso.sysu.edu.cn/',
    summary: {
      en: 'Full Chinese Government Scholarship graduate track managed by SYSU Office of International Students’ Affairs, covering full tuition, housing, comprehensive insurance, and CSC monthly stipends.',
      zh: '由中山大学国际学生事务办公室统筹评审的中国政府奖学金高水平研究生项目，覆盖全额学费、住宿、综合医保及硕士 ¥3,000 / 博士 ¥3,500 月度津贴。',
    },
    eligibility: [
      {
        en: 'Non-Chinese applicants applying for full-time Master’s (<35) or Doctoral (<40) study at SYSU',
        zh: '报考中山大学全日制硕士（<35岁）或博士（<40岁）的非中国籍申请人',
      },
      {
        en: 'Must apply via both apply.sysu.edu.cn and the CSC online portal',
        zh: '须同步完成中山大学国际生网申系统与 CSC 平台申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-scut-csc-high-level-postgrad',
    slug: 'exp-uni-985a-scut-csc-high-level-postgrad',
    name: {
      en: 'SCUT CSC High-Level Postgraduate Program',
      zh: '华南理工大学中国政府奖学金高水平研究生项目',
    },
    providerType: 'csc',
    universityIds: ['uni-south-china-university-of-technology'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://sie.scut.edu.cn/',
    summary: {
      en: 'Full CSC Type B postgraduate award at South China University of Technology providing full tuition waiver, campus accommodation, comprehensive medical insurance, and CSC living allowance.',
      zh: '华南理工大学国际教育学院承办的 CSC 高水平研究生全额奖学金，免除学费、提供校内住宿与综合保险，并发放国家标准月度生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting CSC graduate age thresholds and SCUT academic entry rules',
        zh: '符合 CSC 研究生年龄规定及华南理工大学硕博入学学术标准的非中国籍学生',
      },
      {
        en: 'Strong academic record and language proficiency in Chinese or English per track',
        zh: '学业表现优秀且具备对应授课语种的有效语言水平证明',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-tongji-excellence-scholarship',
    slug: 'exp-uni-985a-tongji-excellence-scholarship',
    name: {
      en: 'Tongji University International Student Excellence Scholarship',
      zh: '同济大学优秀国际学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-tongji-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://study.tongji.edu.cn/',
    summary: {
      en: 'Merit-based institutional scholarship at Tongji University supporting high-achieving full-time doctoral students, exchange students, and English-taught undergraduate entrants.',
      zh: '同济大学面向优异全日制博士生、校际交换生及英文授课本科新生设立的校级卓越奖学金，依据绩点与科研能力择优资助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens with strong GPA (e.g., ≥3.8/5.0 equivalent) and research potential',
        zh: '学业成绩突出（如 GPA≥3.8/5.0 或同等标准）且具研究潜力的非中国籍申请者',
      },
      {
        en: 'Valid HSK or IELTS/TOEFL score meeting Tongji program language requirements',
        zh: '持有符合同济大学申请专业语言要求的新 HSK 或雅思/托福成绩',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-bnu-new-international-student-scholarship',
    slug: 'exp-uni-985a-bnu-new-international-student-scholarship',
    name: {
      en: 'Beijing Normal University New International Student Scholarship',
      zh: '北京师范大学国际新生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-beijing-normal-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://admission-is.bnu.edu.cn/english/index.html',
    summary: {
      en: 'Beijing Normal University institutional award for outstanding incoming international Bachelor, Master, and Doctoral students offering tuition waivers and/or living stipends per yearly policy.',
      zh: '北京师范大学面向来华攻读本、硕、博学位的优秀国际新生设立的校级入学奖学金，按当年简章核定学费减免或生活补助。',
    },
    eligibility: [
      {
        en: 'Incoming non-Chinese degree applicants admitted to Beijing Normal University',
        zh: '申请并获北京师范大学录取的非中国籍本科学历与研究生新生',
      },
      {
        en: 'Evaluated on prior academic merit, interview performance, and admission ranking',
        zh: '结合入学前学业成绩、综合面试表现与院系推荐排序择优评定',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-ruc-csc-high-level-postgrad',
    slug: 'exp-uni-985a-ruc-csc-high-level-postgrad',
    name: {
      en: 'Renmin University of China CSC High-Level Postgraduate Program',
      zh: '中国人民大学中国政府奖学金高水平研究生项目',
    },
    providerType: 'csc',
    universityIds: ['uni-renmin-university-of-china'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://iso.ruc.edu.cn/ENGLISH/index.htm',
    summary: {
      en: 'Full Chinese Government Scholarship university track at Renmin University of China covering tuition, housing, comprehensive medical insurance, and CSC monthly graduate stipends.',
      zh: '中国人民大学承接的中国政府奖学金高水平研究生项目，全额覆盖学费、校内住宿与综合保险，并提供硕士 ¥3,000 / 博士 ¥3,500 月生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese graduate applicants meeting CSC age and degree prerequisites',
        zh: '符合 CSC 研究生年龄与学历门槛的非中国籍硕士、博士申请人',
      },
      {
        en: 'Strong academic background in humanities, social sciences, law, economics, or data tracks',
        zh: '在人文社科、法学、经济管理或数据科学等学科具备扎实学术背景',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-ruc-international-student-awards',
    slug: 'exp-uni-985a-ruc-international-student-awards',
    name: {
      en: 'Renmin University of China International Student Awards',
      zh: '中国人民大学国际学生校内优秀奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-renmin-university-of-china'],
    programIds: [],
    coverage: {
      tuition: 'none',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://iso.ruc.edu.cn/ENGLISH/index.htm',
    summary: {
      en: 'Annual internal merit awards for enrolled international degree students at RUC covering Academic Performance (1st–3rd), Academic Progress, Social Activity, and Outstanding Leadership.',
      zh: '中国人民大学面向在读国际学历生设立的年度校内奖学金，涵盖学业优秀奖（一至三等）、学习进步奖、社会活动奖及优秀学生干部奖。',
    },
    eligibility: [
      {
        en: 'Currently enrolled non-Chinese degree students at Renmin University of China',
        zh: '中国人民大学在读全日制非中国籍学历生',
      },
      {
        en: 'Good academic standing and campus conduct; applications typically open around April',
        zh: '学业成绩优良且在校表现良好，通常于每年 4 月左右开放申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-beihang-foreign-student-scholarship',
    slug: 'exp-uni-985a-beihang-foreign-student-scholarship',
    name: {
      en: 'Beihang University Foreign Students Scholarship',
      zh: '北京航空航天大学来华留学奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-beihang-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://is.buaa.edu.cn/en/index.htm',
    summary: {
      en: 'University-funded merit scholarship managed by Beihang International School supporting outstanding incoming and continuing international Bachelor, Master, and Doctoral students.',
      zh: '北京航空航天大学国际学院设立的校级来华留学奖学金，面向优秀国际本科、硕士及博士新生与在读生提供分档学业资助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to or enrolled in Beihang University degree programs',
        zh: '报考或就读北京航空航天大学学历项目的非中国籍学生',
      },
      {
        en: 'Competitive academic record and compliance with Beihang admission and renewal standards',
        zh: '具备优异学业成绩并符合北航入学及年度评审要求',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-bit-csc-high-level-postgrad',
    slug: 'exp-uni-985a-bit-csc-high-level-postgrad',
    name: {
      en: 'Beijing Institute of Technology CSC High-Level Postgraduate Program',
      zh: '北京理工大学中国政府奖学金高水平研究生项目',
    },
    providerType: 'csc',
    universityIds: ['uni-beijing-institute-of-technology'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://isc.bit.edu.cn/',
    summary: {
      en: 'Full CSC Chinese University Program postgraduate scholarship at Beijing Institute of Technology covering tuition, campus accommodation, medical insurance, and CSC monthly stipends.',
      zh: '北京理工大学承接的中国政府奖学金高水平研究生项目，覆盖全额学费、校内住宿、综合保险及硕士 ¥3,000 / 博士 ¥3,500 月度津贴。',
    },
    eligibility: [
      {
        en: 'Non-Chinese Master’s (<35) or Doctoral (<40) applicants with strong STEM/research fit',
        zh: '符合年龄要求的非中国籍硕博申请人，具备良好的理工科科研背景与导师匹配度',
      },
      {
        en: 'Submit online via isc.bit.edu.cn and CampusChina portal',
        zh: '须同步通过北理工留学生中心网申系统及 CSC 留学中国平台提交申请',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-tju-peiyang-future-scholar',
    slug: 'exp-uni-985a-tju-peiyang-future-scholar',
    name: {
      en: 'Tianjin University Peiyang Future Scholar Scholarship',
      zh: '天津大学“北洋未来学者”奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-tianjin-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://sie.tju.edu.cn/en/xscd/zxjb/byzyxzxj/',
    summary: {
      en: 'Flagship institutional graduate scholarship at Tianjin University supporting high-potential incoming Master’s and Doctoral international students with full or partial funding tiers.',
      zh: '天津大学设立的校级高水平研究生“北洋未来学者”奖学金，面向优秀国际硕士及博士新生提供全额或分档学费与津贴支持。',
    },
    eligibility: [
      {
        en: 'Outstanding non-Chinese applicants to TJU Master’s or Doctoral degree programs',
        zh: '报考天津大学全日制硕士或博士学历项目的优秀非中国籍新生',
      },
      {
        en: 'Strong academic background, faculty recommendation, and research proposal',
        zh: '具有优异本科/硕士学业成绩、推荐信及明确研究计划',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-nankai-csc-high-level-postgrad',
    slug: 'exp-uni-985a-nankai-csc-high-level-postgrad',
    name: {
      en: 'Nankai University CSC High-Level Postgraduate Program',
      zh: '南开大学中国政府奖学金高水平研究生项目',
    },
    providerType: 'csc',
    universityIds: ['uni-nankai-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://sie.nankai.edu.cn/sch/list.htm',
    summary: {
      en: 'Full Chinese Government Scholarship university-track award at Nankai University providing full tuition, accommodation, medical insurance, and CSC monthly graduate stipends.',
      zh: '南开大学承接的中国政府奖学金高水平研究生项目，全免学费、校内住宿及综合医保，并按月提供硕士 ¥3,000 / 博士 ¥3,500 生活补助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting CSC Master’s (<35) and Doctoral (<40) requirements',
        zh: '符合 CSC 硕博年龄与学历要求（硕士<35岁、博士<40岁）的非中国籍公民',
      },
      {
        en: 'Must complete both Nankai SIE portal registration and CSC system submission',
        zh: '须同步完成南开大学国际教育学院网申及 CSC 国家公派系统申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985a-xmu-csc-high-level-postgrad',
    slug: 'exp-uni-985a-xmu-csc-high-level-postgrad',
    name: {
      en: 'Xiamen University CSC High-Level Postgraduate Program',
      zh: '厦门大学中国政府奖学金高水平研究生项目',
    },
    providerType: 'csc',
    universityIds: ['uni-xiamen-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://admissions.xmu.edu.cn/',
    summary: {
      en: 'Full Chinese Government Scholarship postgraduate track at Xiamen University covering tuition, campus housing, comprehensive medical insurance, and CSC monthly living allowances.',
      zh: '厦门大学承接的中国政府奖学金高水平研究生项目，涵盖全额学费、校内住宿、综合保险及硕士 ¥3,000 / 博士 ¥3,500 月生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese graduate applicants holding equivalent Bachelor’s or Master’s degrees',
        zh: '持有相应学士或硕士学历的非中国籍研究生申请人',
      },
      {
        en: 'Meets XMU admissions and CSC language/academic criteria',
        zh: '满足厦门大学招生简章及 CSC 规定的学术与语言水平标准',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
]
