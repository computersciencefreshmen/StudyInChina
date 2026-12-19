import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  'chinese-government': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC std: ¥2,500 (UG) / ¥3,000 (MA) / ¥3,500 (PhD) per mo',
      zh: 'CSC 标准：本科 ¥2,500 / 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Type A dispatching authorities: Jan–Apr · Type B universities: Dec–Mar',
      zh: 'Type A 驻外机构多在 1–4 月截止 · Type B 高校多在 12–3 月截止',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / General & Senior Scholar',
      zh: '本科 / 硕士 / 博士 / 普通与高级进修生',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CSC age, health & degree rules',
      zh: '符合 CSC 年龄、健康与学历要求的非中国籍公民',
    },
    officialSourceUrl: 'https://studyinchina.csc.edu.cn/#/login',
    missingFieldsNote: {
      en: 'Umbrella national entry; exact cutoff depends on dispatching authority (Type A) or host university (Type B)',
      zh: '国家级总入口条目；具体截止日取决于驻外受理机构（A类）或接收高校（B类）',
    },
    verifiedAt: '2026-12-19',
  },
  'bupt-chinese-government': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC std: Tuition + Dorm + ¥2,500–¥3,500/mo + Insurance',
      zh: 'CSC 标准资助：免学费、免费校内住宿、¥2,500–¥3,500/月生活费及医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC Type B / Type A cycle (verify 2027 cutoff on ois.bupt.edu.cn)',
      zh: '按 CSC 年度周期开放（请在北邮国际处官网核实 2027 具体截止日）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (verify active tracks at BUPT)',
      zh: '本科 / 硕士 / 博士（具体开放层次以北邮当期简章为准）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CSC & BUPT admissions rules',
      zh: '符合 CSC 及北京邮电大学招生条件的非中国籍公民',
    },
    officialSourceUrl: 'https://ois.bupt.edu.cn/Scholarships/Chinese_government_scholarship.htm',
    missingFieldsNote: {
      en: 'BUPT-specific 2027 closing date and active track breakdown pending active portal notice',
      zh: '北邮 2027 校级具体截止日期与分项目细则须以官网当期公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'cdut-china-link-2026-2027': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥3,000/mo (General Scholar) · ¥3,500/mo (Senior Scholar) + Tuition/Dorm',
      zh: '普通进修生 ¥3,000/月 · 高级进修生 ¥3,500/月 + 免学费与宿舍',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CSC China Link rolling batches via CDUT & CSC portals',
      zh: 'CSC China Link 分批申报，须同时在成都理工与 CSC 系统提交',
    },
    degreeScope: {
      en: 'General Scholar / Senior Scholar (1–12 months research exchange)',
      zh: '普通进修生 / 高级进修生（1–12 个月短期科研交流）',
    },
    nationalityScope: {
      en: 'Non-Chinese students/faculty from CSC partner foreign universities',
      zh: 'CSC 境外合作高校的非中国籍在读学生及青年学者',
    },
    officialSourceUrl: 'https://studyinchina.csc.edu.cn/#/login',
    missingFieldsNote: {
      en: 'Confirm 2027 batch nomination cutoff directly with Chengdu University of Technology',
      zh: '2027 各批次校内受理截止日请向成都理工大学国际处确认',
    },
    verifiedAt: '2026-12-19',
  },
  'wzu-china-link-2026-2027': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥3,000/mo (General Scholar) · ¥3,500/mo (Senior Scholar) + Tuition/Dorm',
      zh: '普通进修生 ¥3,000/月 · 高级进修生 ¥3,500/月 + 免学费与宿舍',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Requires WZU pre-admission/invitation prior to CSC batch submission',
      zh: '需先取得温州大学预录取或邀请函后再按 CSC 批次提交网申',
    },
    degreeScope: {
      en: 'General Scholar / Senior Scholar (Short-term research exchange)',
      zh: '普通进修生 / 高级进修生（短期科研交流）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens nominated by foreign partner institutions',
      zh: '外方合作院校推荐的非中国籍在读学生与学者',
    },
    officialSourceUrl: 'https://studyinchina.csc.edu.cn/#/login',
    missingFieldsNote: {
      en: 'Exact 2027 WZU pre-admission batch cutoff to confirm with Wenzhou University',
      zh: '2027 年温州大学邀请函申请截止时间待学校当期通知确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-breadth-sch-ahmu-high-level-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC High-Level Postgrad std: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo',
      zh: 'CSC 高水平研究生标准：免学费宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Type B postgraduate window (prior 2026 cycle notice published Nov)',
      zh: '高水平研究生年度申报窗口（上届简章于 11 月发布，通常 2–3 月截止）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting AHMU & CSC criteria',
      zh: '符合安徽医科大学及 CSC 研究生条件的非中国籍申请人',
    },
    officialSourceUrl: 'https://gjy.ahmu.edu.cn/2025/1126/c6038a193883/page.htm',
    missingFieldsNote: {
      en: '2027 intake cutoff and AHMU agency schedule pending new notice on gjy.ahmu.edu.cn',
      zh: '2027 届具体关网日期与学院评审日程待 gjy.ahmu.edu.cn 新公告确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-ne-bjtu-csc-and-silk-road': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC & Silk Road std: Tuition+Dorm+¥2,500–¥3,500/mo+Insurance',
      zh: 'CSC 及丝绸之路标准：免学费住宿 + ¥2,500–¥3,500/月 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Historical handbook retained; check BJTU portal for 2027 Type B & Silk Road dates',
      zh: '原 PDF 为往期手册，2027 届高水平与丝路项目截止日请核查北交大官网',
    },
    degreeScope: {
      en: 'Bachelor (Silk Road) / Master / Doctorate',
      zh: '本科（丝绸之路）/ 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens (Silk Road track restricted to designated countries)',
      zh: '非中国籍公民（丝绸之路项目面向指定共建国家）',
    },
    officialSourceUrl: 'https://www.bjtu.edu.cn/docs/2024-05/37c25c5fe30840559f6ae4c03d861a28.pdf',
    missingFieldsNote: {
      en: 'Source PDF is from 2024; 2027 cycle dates and eligible majors must be verified on BJTU admissions',
      zh: '当前关联手册为 2024 历史版本，2027 年招生专业及日期须以最新简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nss-bsu-csc-high-level': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior 2026 cycle closed Mar 1 (verify 2027 early-March cutoff on zs.bsu.edu.cn)',
      zh: '上届（2026 届）3 月 1 日截止，2027 届请于 zs.bsu.edu.cn 核实',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Beijing Sport University graduate majors',
      zh: '报考北京体育大学研究生专业的非中国籍公民',
    },
    officialSourceUrl: 'https://zs.bsu.edu.cn/lxszsw/lxstzgg/20c48cea06c3422ba70e4c57d8d9b527.htm',
    missingFieldsNote: {
      en: 'Exact 2027 intake closing date pending new BSU annual notice',
      zh: '2027 年度精确网申截止日期待北体大新年度简章发布确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-btbu-high-level-postgraduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额资助：免学费与校内住宿 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026/2027 cycle closed Feb 28, 2026 · verify 2027/2028 opening on gjjy.btbu.edu.cn',
      zh: '2026/2027 届已于 2026-02-28 截止，2027/2028 届请关注官网更新',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to BTBU',
      zh: '报考北京工商大学硕博专业的非中国籍申请人',
    },
    officialSourceUrl: 'https://gjjy.btbu.edu.cn/lhlxs/lhlxszsxx/8ad1beb8499844b4b89a7bdcc41b1e18.htm',
    missingFieldsNote: {
      en: '2027/2028 intake dates not yet published on BTBU portal',
      zh: '2027/2028 入学批次具体截止时间尚未在北工商官网发布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nss-cad-csc': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC std (subject to CAD tier): Tuition+Dorm+¥2,500–¥3,500/mo+Ins.',
      zh: 'CSC 标准资助（具体分档以中戏当期核定为准）：免学费住宿 + 生活费 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC application route (verify 2027 schedule on chntheatre.edu.cn)',
      zh: '年度 CSC 申请通道（2027 具体日期及艺考安排请查中戏官网）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Scholar (per CAD notice)',
      zh: '本科 / 硕士 / 博士 / 进修生（以中戏当期开放层次为准）',
    },
    nationalityScope: {
      en: 'Non-Chinese performing arts & drama applicants meeting CSC rules',
      zh: '符合 CSC 条件且通过中戏专业考核的非中国籍学生',
    },
    officialSourceUrl: 'https://chntheatre.edu.cn/cn/liuxue/zhuanye/detail/11795.html',
    missingFieldsNote: {
      en: 'CAD page confirms eligibility route without publishing a 2027 deadline or full tier table',
      zh: '中戏页面确认资助渠道但未公开 2027 截止日及完整分档明细',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-csw-ccnu-cgs-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 Silk Road closed May 20, 2026 · 2027 batch typically Apr–May',
      zh: '2026 届丝路项目已于 5 月 20 日截止 · 2027 届预计 4–5 月开放',
    },
    degreeScope: {
      en: 'Master / Doctorate (Designated Silk Road majors)',
      zh: '硕士 / 博士（丝绸之路指定专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from designated Belt & Road partner countries',
      zh: '指定共建“一带一路”国家的非中国籍公民',
    },
    officialSourceUrl: 'https://cice.ccnu.edu.cn/info/1235/7411.htm',
    missingFieldsNote: {
      en: '2027 designated majors list and May closing date pending CCNU 2027 announcement',
      zh: '2027 年指定专业清单及 5 月截止日期待华中师大新简章公布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave3-sch-cust-csc-graduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费住宿 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Feb 28, 2026 · verify 2027 late-Feb cutoff on sie.cust.edu.cn',
      zh: '2026 届已于 2 月 28 日截止 · 2027 届请核实长春理工 2 月底截止时间',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to CUST',
      zh: '报考长春理工大学研究生的非中国籍申请人',
    },
    officialSourceUrl: 'https://sie.cust.edu.cn/scholarship_pages/74616.htm',
    missingFieldsNote: {
      en: '2027 intake deadline pending update on sie.cust.edu.cn',
      zh: '2027 入学季最新截止日期待长春理工国际教育学院官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-scws-csust-silk-road-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'CSC Silk Road std: ¥2,500 (BA) / ¥3,000 (MA)/mo + Tuition/Dorm',
      zh: 'CSC 丝路标准：本科 ¥2,500 / 硕士 ¥3,000/月 + 免学费与宿舍（以简章为准）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026/2027 Silk Road window · verify 2027/2028 dates on csust.edu.cn',
      zh: '2026/2027 丝绸之路项目 · 2027/2028 年度日期请查长沙理工官网',
    },
    degreeScope: {
      en: 'Bachelor (New Energy Sci & Eng) / Master (Power Engineering)',
      zh: '本科（新能源科学与工程）/ 硕士（动力工程）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants from eligible Belt & Road countries',
      zh: '符合丝路国别范围的非中国籍申请人',
    },
    officialSourceUrl: 'https://www.csust.edu.cn/gjxy/ywbwz/Admission.htm',
    missingFieldsNote: {
      en: 'CSUST index confirms designated majors while linked benefit/deadline detail was inaccessible',
      zh: '官网索引确认指定专业，具体资助细则与 2027 截止日需打开当期简章附件核对',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nss-cfau-csc': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC postgraduate route (verify 2027 cutoff on iss.cfau.edu.cn)',
      zh: '年度 CSC 研究生申报通道（2027 具体截止日请查外交学院官网）',
    },
    degreeScope: {
      en: 'Master / Doctorate (Diplomacy, IR & International Law)',
      zh: '硕士 / 博士（外交学、国际关系、国际法等专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting CFAU & CSC rules',
      zh: '符合外交学院及 CSC 招生条件的非中国籍研究生申请人',
    },
    officialSourceUrl: 'https://iss.cfau.edu.cn/col4185/col4274/9cabfdbd76e74c4fa60b06c948b9502f.htm',
    missingFieldsNote: {
      en: '2027 closing date not yet posted on the CFAU CSC summary page',
      zh: '外交学院当前页面未公布 2027 年具体申请截止日期',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mve-ecs-cpu-csc-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥2,500 (UG)/¥3,000 (MA)/¥3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费住宿 + 本科 ¥2,500 / 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed May 17, 2026 · 2027 Silk Road batch typically May',
      zh: '2026 届已于 5 月 17 日截止 · 2027 届预计 4–5 月申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Pharmacy & Life Sciences)',
      zh: '本科 / 硕士 / 博士（药学与生命科学相关专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from eligible Belt & Road countries',
      zh: '符合丝绸之路国别条件的非中国籍学生',
    },
    officialSourceUrl: 'https://international.cpu.edu.cn/9f/6e/c362a237422/page.htm',
    missingFieldsNote: {
      en: '2027 Silk Road intake majors and May closing date pending CPU notice',
      zh: '2027 年适用专业清单与具体截止日待中国药科大学新通知确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave3-depth-cugb-csc-type-b-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B: Tuition waiver + ¥3,000 (MA)/¥3,500 (PhD)/mo + Insurance',
      zh: 'CSC Type B：免学费 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 门诊与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Mar 15, 2026 · verify 2027 March cutoff on cugb.edu.cn',
      zh: '2026 届已于 3 月 15 日截止 · 2027 届请核实中地大（北京）3 月截止日',
    },
    degreeScope: {
      en: 'Master / Doctorate (Type B University Program)',
      zh: '硕士 / 博士（Type B 高校自主招生）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to CUGB',
      zh: '报考中国地质大学（北京）的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://bm.cugb.edu.cn/gjhzyjl-en/upload/resources/file/2025/10/12/274996.pdf',
    missingFieldsNote: {
      en: 'Accommodation arrangement & 2027 closing date pending 2027 CUGB Type B guide',
      zh: '2027 届校内宿舍安排与精确关网时间待新年度简章发布确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-scws-cug-china-link-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥3,000/mo (General) / ¥3,500/mo (Senior) + Tuition + Dorm + Insurance',
      zh: '普通进修 ¥3,000 / 高级进修 ¥3,500/月 + 免学费、宿舍与保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '1–12 mo research exchange starting by Aug 31, 2027 · multi-batch CSC window',
      zh: '1–12 个月科研交流最迟 2027-08-31 入学，按 CSC 批次受理',
    },
    degreeScope: {
      en: 'General Scholar / Senior Scholar (Research Exchange)',
      zh: '普通进修生 / 高级进修生（短期科研交流）',
    },
    nationalityScope: {
      en: 'Non-Chinese students/scholars at CUG foreign partner institutions',
      zh: '中国地质大学（武汉）境外合作院校在读学生或教研人员',
    },
    officialSourceUrl: 'https://eniec.cug.edu.cn/info/1053/1395.htm',
    missingFieldsNote: {
      en: 'Batch-specific 2027 submission dates depend on CSC China Link monthly/quarterly cutoffs',
      zh: '2027 各批次具体提交截止日取决于 CSC China Link 滚动批次节点',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-scws-cug-cgs-high-level-postgraduate-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC High-Level Postgrad: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo',
      zh: 'CSC 高水平研究生：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior 2026 window: Oct 25 – Feb 28 · check CUG portal for 2027 cycle',
      zh: '上届窗口为 10 月 25 日–2 月 28 日 · 2027 届请核实校内新通知',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to CUG Wuhan',
      zh: '报考中国地质大学（武汉）的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://eniec.cug.edu.cn/Scholarships/Chinese_Government_Scholarships/High_Level_Postgraduate_Program.htm',
    missingFieldsNote: {
      en: '2027 closing date not yet updated on CUG English scholarship page',
      zh: '2027 届具体截止时间尚未在地大（武汉）英文奖学金页更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave5-depth-cumtb-csc-high-level-postgraduate-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full std: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额标准：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Feb 28, 2026 · verify 2027 late-Feb cutoff on cumtb.edu.cn',
      zh: '2026 届已于 2 月 28 日截止 · 2027 届请留意矿大（北京）2 月底通知',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants recommended by CUMTB to CSC',
      zh: '由中国矿业大学（北京）推荐申报 CSC 的非中国籍硕博生',
    },
    officialSourceUrl: 'https://international.cumtb.edu.cn/info/1037/4071.htm',
    missingFieldsNote: {
      en: '2027 closing date and updated agency benefit schedule subject to CSC 2027 notice',
      zh: '2027 届关网时间及具体待遇细节以学校及 CSC 最新年度规定为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nss-cupl-csc': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC std: Tuition+Dorm+¥2,500–¥3,500/mo+Insurance (verify active CUPL tier)',
      zh: 'CSC 标准：免学费宿舍 + ¥2,500–¥3,500/月 + 医保（以法大当期简章为准）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC application cycle (verify 2027 notice on sis.cupl.edu.cn)',
      zh: '年度 CSC 招收周期（2027 具体日期及项目请查中国政法大学官网）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Law & Political Science)',
      zh: '本科 / 硕士 / 博士（法学与政治学相关学科）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CUPL & CSC eligibility criteria',
      zh: '符合中国政法大学及 CSC 资格条件的非中国籍申请人',
    },
    officialSourceUrl: 'https://sis.cupl.edu.cn/',
    missingFieldsNote: {
      en: 'CUPL index lists CSC category without exposing a 2027 closing date or tier table',
      zh: '法大主页仅列出 CSC 类别，具体 2027 截止日与分档表需在子栏目简章核实',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nss-dut-csc-high-level': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与校内住宿 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-02-15',
    cycleWindowHint: {
      en: '2027 cycle: Nov 1, 2026 – Feb 15, 2027 CST (Agency 10141)',
      zh: '2027 届申请窗口：2026-11-01 至 2027-02-15 CST（代码 10141）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate · Type B)',
      zh: '硕士 / 博士（高水平研究生项目 · Type B）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting DUT & CSC rules',
      zh: '符合大连理工大学及 CSC 研究生条件的非中国籍申请人',
    },
    officialSourceUrl: 'https://sie.dlut.edu.cn/English/Scholarship1/CSC_Scholarship/Chinese_University_Program.htm',
    verifiedAt: '2026-12-19',
  },
  'gap-mew-scws-gxmzu-cgs-high-level-postgraduate-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC High-Level Postgrad std: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo',
      zh: 'CSC 高水平研究生标准：免学费宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC High-Level Postgraduate window (verify 2027 cutoff on gjjy.gxmzu.edu.cn)',
      zh: '年度高水平研究生申报窗口（2027 截止日及适用专业请查广西民大官网）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting GXMZU & CSC criteria',
      zh: '符合广西民族大学及 CSC 条件的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://gjjy.gxmzu.edu.cn/info/1036/16150.htm',
    missingFieldsNote: {
      en: '2027 closing date and attached eligible-program catalogue to verify on gjjy.gxmzu.edu.cn',
      zh: '2027 年适用专业附件与精确截止日期须在广西民族大学国际教育学院官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-scws-gxu-cgs-high-level-postgraduate-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Feb 15, 2026 · verify 2027 mid-Feb cutoff on gxu.edu.cn',
      zh: '2026 届已于 2 月 15 日截止 · 2027 届请关注广西大学 2 月中旬截点',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Guangxi University',
      zh: '报考广西大学的非中国籍硕士、博士申请人',
    },
    officialSourceUrl: 'https://www.gxu.edu.cn/en/info/1424/4237.htm',
    missingFieldsNote: {
      en: '2027 intake closing date pending new GXU annual announcement',
      zh: '2027 届具体截止时间待广西大学新年度招生简章确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-gzucm-silk-road-csc-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'CSC Undergraduate std: ¥2,500/mo + Tuition + Dorm + Insurance (5-yr TCM)',
      zh: 'CSC 本科标准：¥2,500/月 + 免学费、住宿与医保（5 年制中文授课中医学）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed May 22, 2026 · 2027 Silk Road UG batch typically May',
      zh: '2026 届已于 5 月 22 日截止 · 2027 届预计春季至 5 月申报',
    },
    degreeScope: {
      en: 'Bachelor (5-year Chinese-taught Traditional Chinese Medicine)',
      zh: '本科（五年制中文授课中医学专业）',
    },
    nationalityScope: {
      en: 'Citizens of 10 designated Belt & Road partner countries per GZUCM call',
      zh: '简章指定的十个共建“一带一路”国家公民',
    },
    officialSourceUrl: 'https://studyoverseas.gzucm.edu.cn/__local/A/AD/77/796049A72BABA055A5BBDD1C60B_42312FEC_51B91.pdf',
    missingFieldsNote: {
      en: '2027 call, eligible country list, and exact benefit confirmation pending GZUCM 2027 PDF',
      zh: '2027 年开放国别名单、待遇细则与截止日期以广中医新年度 PDF 简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-breadth-sch-gzmu-csc-asean': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC China-ASEAN std: Tuition+Dorm+¥2,500–¥3,500/mo+Insurance',
      zh: 'CSC 中国—东盟标准：免学费与宿舍 + ¥2,500–¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual China-ASEAN CSC cycle (verify 2027 dates on soe.gmc.edu.cn)',
      zh: '年度中国—东盟项目申报周期（2027 具体日期请查贵州医科大学官网）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Medical & Health tracks)',
      zh: '本科 / 硕士 / 博士（医药卫生相关学科）',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN member states meeting CSC & GMU criteria',
      zh: '符合 CSC 及贵州医科大学条件的东盟成员国公民',
    },
    officialSourceUrl: 'https://soe.gmc.edu.cn/info/1008/1656.htm',
    missingFieldsNote: {
      en: 'Current 2027 ASEAN quota, degree breakdown, and cutoff date pending on soe.gmc.edu.cn',
      zh: '2027 年度东盟名额、开放层次与截止日期以贵州医大国际教育学院公布为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-gznu-silk-road-csc-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'CSC Master std: ¥3,000/mo + Tuition + 2–3 bed Dorm + Insurance',
      zh: 'CSC 硕士标准：¥3,000/月 + 免学费 + 校内 2–3 人间宿舍 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle ran Apr 29 – May 25, 2026 · 2027 window typically spring',
      zh: '2026 届窗口为 4 月 29 日至 5 月 25 日 · 2027 届预计春季开放',
    },
    degreeScope: {
      en: 'Master (Tourism Management — Silk Road track)',
      zh: '硕士（旅游管理 · 丝绸之路专项）',
    },
    nationalityScope: {
      en: 'Eligible Belt & Road partner-country citizens',
      zh: '符合条件的共建“一带一路”国家公民',
    },
    officialSourceUrl: 'https://sie.gznu.edu.cn/info/1771/89695.htm',
    missingFieldsNote: {
      en: '2027 Tourism Management Silk Road intake dates pending update on sie.gznu.edu.cn',
      zh: '2027 年旅游管理丝路专项具体开放日期待贵州师大国际教育学院更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave3-sch-hmu-csc-high-level-graduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance (20 seats)',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保（约 20 名）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Mar 5, 2026 · verify 2027 early-March cutoff on cie.hrbmu.edu.cn',
      zh: '2026 届已于 3 月 5 日截止 · 2027 届请留意哈医大 3 月初截止通知',
    },
    degreeScope: {
      en: 'Master / Doctorate (All HMU postgraduate medical majors)',
      zh: '硕士 / 博士（覆盖哈医大全部研究生医学专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese medical graduate applicants meeting HMU & CSC criteria',
      zh: '符合哈尔滨医科大学及 CSC 条件的非中国籍医学研究生申请人',
    },
    officialSourceUrl: 'https://cie.hrbmu.edu.cn/info/1081/1854.htm',
    missingFieldsNote: {
      en: '2027 seat quota and exact March closing date pending HMU 2027 notice',
      zh: '2027 年招生名额及精确截止日期待哈医大国际教育学院 2027 公告确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave3-sch-hmu-csc-silk-road': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance (10 seats)',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保（10 名）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed · verify 2027 Silk Road medical batch on cie.hrbmu.edu.cn',
      zh: '2026 周期已结束 · 2027 届丝绸之路医学专项请核实哈医大最新通知',
    },
    degreeScope: {
      en: 'Master / Doctorate (Internal Medicine, Surgery & Clinical focus)',
      zh: '硕士 / 博士（重点支持内科学、外科学等临床方向）',
    },
    nationalityScope: {
      en: 'Russian citizens (2026 call); verify 2027 designated countries',
      zh: '2026 届限定俄罗斯籍（10 名）；2027 年国别范围以新简章为准',
    },
    officialSourceUrl: 'https://cie.hrbmu.edu.cn/info/1081/1854.htm',
    missingFieldsNote: {
      en: '2027 country eligibility and closing date pending HMU 2027 Silk Road notice',
      zh: '2027 年适用国别与截止日期须以哈医大 2027 丝绸之路简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-hrbnu-chinese-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B std (Agency 10231): Tuition+Dorm+¥2,500–¥3,500/mo+Ins.',
      zh: 'CSC B 类标准（代码 10231）：免学费与宿舍 + ¥2,500–¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Page states Apr 1 without year · verify 2027 deadline on iic.hrbnu.edu.cn',
      zh: '官网页面标注 4 月 1 日但未标明年份 · 2027 确切截止日请核对哈师大官网',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (CSC Category B)',
      zh: '本科 / 硕士 / 博士（CSC B 类项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting HRBNU & CSC age/language rules',
      zh: '符合哈尔滨师范大学及 CSC 年龄与语言条件的非中国籍学生',
    },
    officialSourceUrl: 'https://iic.hrbnu.edu.cn/ru/?a=list&c=content&catid=49',
    missingFieldsNote: {
      en: 'Published April 1 cutoff lacks explicit academic year; confirm 2027 cycle on portal',
      zh: '原网页 4 月 1 日未注明适用年份，须向哈师大国际教育学院确认 2027 周期',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave3-sch-hebmu-chinese-government': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC std: Tuition+Dorm+¥2,500–¥3,500/mo+Insurance (Type A & B)',
      zh: 'CSC 标准资助：免学费与宿舍 + ¥2,500–¥3,500/月 + 医保（A/B 类）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Recurring annual window: early September – February (verify 2027 cutoff)',
      zh: '常年受理区间为每年 9 月初至次年 2 月（2027 确切关网日期以官网为准）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Bilateral & University routes)',
      zh: '本科 / 硕士 / 博士（国别双边及高校自主招生渠道）',
    },
    nationalityScope: {
      en: 'Non-Chinese medical applicants meeting HEBMU & CSC rules',
      zh: '符合河北医科大学及 CSC 条件的非中国籍医学申请者',
    },
    officialSourceUrl: 'https://iec.hebmu.edu.cn/a/2025/12/17/03B6CFD18240437EB1D39E95CC8C9577.html',
    missingFieldsNote: {
      en: 'Exact 2027 February closing day and active seat quota pending on iec.hebmu.edu.cn',
      zh: '2027 年 2 月精确截止日及各层次资助名额待河北医大官网公告确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nnw-hebtu-csc-high-level-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026/27 cycle closed Feb 28, 2026 · verify 2027/28 cutoff on cice.hebtu.edu.cn',
      zh: '2026/27 届已于 2 月 28 日截止 · 2027/28 届请关注河北师大 2 月底节点',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Hebei Normal University',
      zh: '报考河北师范大学硕士、博士专业的非中国籍申请人',
    },
    officialSourceUrl: 'https://cice.hebtu.edu.cn/a/2025/11/27/6EFE88E38B8F41739568513CC10C148A.html',
    missingFieldsNote: {
      en: '2027/2028 cycle opening and February closing day pending HEBTU update',
      zh: '2027/2028 学年简章与具体 2 月截点待河北师范大学官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nss-hebut-csc': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Feb 10, 2026 · verify 2027 early-Feb cutoff on hebut.edu.cn',
      zh: '2026 届已于 2 月 10 日截止 · 2027 届请核实河北工大 2 月上旬节点',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants for eligible HEBUT programs',
      zh: '报考河北工业大学适用硕博专业的非中国籍申请人',
    },
    officialSourceUrl: 'https://eweb.hebut.edu.cn/admission/InternationalStudents/prospectus/4f0f206db54b4d67984fdd9b9b483394.htm',
    missingFieldsNote: {
      en: '2027 application closing date pending HEBUT 2027 prospectus release',
      zh: '2027 年招生截止时间待河北工业大学新年度简章发布后确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-csw-henu-cgs-high-level-postgraduate-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026/27 closed Jan 16, 2026 · verify 2027 Jan/Feb cutoff on isclc.henu.edu.cn',
      zh: '2026/27 届已于 1 月 16 日截止 · 2027/28 届请核查河南大学 1–2 月截点',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Henan University',
      zh: '报考河南大学的非中国籍硕士与博士研究生申请人',
    },
    officialSourceUrl: 'https://isclc.henu.edu.cn/info/1021/1500.htm',
    missingFieldsNote: {
      en: '2027/2028 cycle deadline pending confirmation on isclc.henu.edu.cn',
      zh: '2027/2028 届最新申请截止日待河南大学国际汉学院官网更新确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mve-ecs-hhu-csc-high-level-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Type B window (prior notice published Oct 30; verify 2027 dates on cie.hhu.edu.cn)',
      zh: '高水平研究生年度周期（上届 10 月末启动；2027 截止日请查河海大学官网）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Hohai University',
      zh: '报考河海大学硕博专业的非中国籍申请人',
    },
    officialSourceUrl: 'https://cie.hhu.edu.cn/2025/1030/c14608a309299/pagem.htm',
    missingFieldsNote: {
      en: '2027 closing date not explicitly stated in the archived 2026 notice',
      zh: '原 2026 公告未列明 2027 年度精确关网时间，需关注河海大学新通知',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-hqu-silk-road-csc-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: '¥2,500/mo + Tuition + Dorm + ¥800/yr Insurance (incl. prep yr if needed)',
      zh: '¥2,500/月 + 免学费、宿舍与 ¥800/年医保（按条件含 1 年汉语预科资助）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed May 15, 2026 · 2027 Silk Road UG batch typically May',
      zh: '2026 届已于 5 月 15 日截止 · 2027 届预计春季至 5 月开放',
    },
    degreeScope: {
      en: 'Bachelor (5 designated UG majors, optional 1-yr Chinese prep)',
      zh: '本科（5 个指定本科专业，含条件性 1 年预科）',
    },
    nationalityScope: {
      en: 'Citizens of 10 designated Belt & Road partner countries per HQU call',
      zh: '华大简章指定的十个共建“一带一路”国家公民',
    },
    officialSourceUrl: 'https://zsc.hqu.edu.cn/info/1081/9052.htm',
    missingFieldsNote: {
      en: '2027 eligible country list and May cutoff pending HQU 2027 Silk Road call',
      zh: '2027 年适用国别、专业清单及截止时间待华侨大学新公告确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-hnu-csc-high-level-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC Type B：免学费、宿舍、医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed · verify 2027 Type B rounds on www-en.hnu.edu.cn',
      zh: '2026 届申请已关闭 · 2027 届 B 类轮次与截止日请查湖南大学官网',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate · Type B)',
      zh: '硕士 / 博士（高水平研究生项目 · Type B）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Hunan University',
      zh: '报考湖南大学硕博研究生的非中国籍申请人',
    },
    officialSourceUrl: 'https://www-en.hnu.edu.cn/__local/E/41/32/CBDFCD7B49E885A62AA9BE4753B_27BDAE72_4851A.pdf',
    missingFieldsNote: {
      en: '2027 Type B PDF guide and cutoff dates pending Hunan University update',
      zh: '2027 届具体关网日期待湖南大学发布新版 Type B 简章 PDF 后确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-jufe-high-level-postgraduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Historical 2025 guide closed · verify 2027 cycle on oesenglish.jxufe.edu.cn',
      zh: '关联的 2025 往期指南已关闭 · 2027 届请核实江西财大最新招生简章',
    },
    degreeScope: {
      en: 'Master / Doctorate (Listed JUFE postgraduate programs)',
      zh: '硕士 / 博士（江财指定国际研究生专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting JUFE & CSC rules',
      zh: '符合江西财经大学及 CSC 条件的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://oesenglish.jxufe.edu.cn/news-show-383.html',
    missingFieldsNote: {
      en: 'Captured guide is from 2025; 2027 active program list and dates must be verified on portal',
      zh: '当前链接为往期简章，2027 年度开放专业与截止日期需在官网重新核实',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-jlu-csc-bilateral-type-a': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type A: Tuition+Dorm subsidy+¥2,500–¥3,500/mo+Insurance',
      zh: 'CSC A 类国别双边：免学费、住宿补助、¥2,500–¥3,500/月生活费及医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Dispatching authorities set Jan–Apr window; JLU portal confirms pre-admission route',
      zh: '各国派遣机构在 1–4 月间设截止日；吉大官网提供 A 类预录取受理通道',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / General & Senior Scholar',
      zh: '本科 / 硕士 / 博士 / 普通与高级进修生',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens nominated by home-country dispatching authorities',
      zh: '经本国留学生派遣机构或驻华使馆推荐的非中国籍公民',
    },
    officialSourceUrl: 'https://cie.jlu.edu.cn/info/1189/3601.htm',
    missingFieldsNote: {
      en: 'Exact 2027 closing date depends on applicant home-country dispatching authority',
      zh: '2027 具体网申截止日期因生源国驻外使馆/派遣部门而异',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-jlu-csc-high-level-postgraduate-type-b': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B: Tuition+Dorm subsidy+¥3,000 (MA)/¥3,500 (PhD)/mo+Ins.',
      zh: 'CSC B 类高水平：免学费、住宿补助、硕士 ¥3,000 / 博士 ¥3,500/月及医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Mar 1, 2026 · check cie.jlu.edu.cn for 2027 Type B date',
      zh: '2026 届已于 3 月 1 日截止 · 2027 届高水平截止日请查吉大国际教育学院',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate · Type B)',
      zh: '硕士 / 博士（高水平研究生项目 · B 类）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants applying directly to JLU',
      zh: '直接向吉林大学申报的非中国籍硕士、博士申请人',
    },
    officialSourceUrl: 'https://cie.jlu.edu.cn/info/1079/3598.htm',
    missingFieldsNote: {
      en: '2027 Type B closing date pending update on cie.jlu.edu.cn',
      zh: '2027 届 B 类精确截止时间待吉林大学官网新年度通知发布确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mve-ecs-nuaa-csc-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Silk Road: Tuition+Dorm+¥2,500–¥3,500/mo+Insurance',
      zh: 'CSC 丝绸之路：免学费与宿舍 + ¥2,500–¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed May 18, 2026 · 2027 Silk Road batch typically Apr–May',
      zh: '2026 届已于 5 月 18 日截止 · 2027 届预计春季至 5 月申报',
    },
    degreeScope: {
      en: 'Designated English-taught degree programs at NUAA',
      zh: '南航丝绸之路指定全英文授课学历专业',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from designated Belt & Road partner countries',
      zh: '指定共建“一带一路”国家的非中国籍申请人',
    },
    officialSourceUrl: 'https://cie.nuaa.edu.cn/2026/0317/c16510a394633/page.htm',
    missingFieldsNote: {
      en: '2027 eligible English majors and May closing date pending NUAA 2027 notice',
      zh: '2027 年指定全英文专业目录及 5 月截点待南航国际教育学院公告确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mve-jzh-njupt-csc-high-level-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC High-Level Postgrad std: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo',
      zh: 'CSC 高水平研究生标准：免学费宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月（以图内明细为准）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Type B postgraduate cycle (prior notice posted Oct 27; verify 2027 dates)',
      zh: '年度高水平研究生周期（上届 10 月末发布；2027 截止日请核查南邮官网）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to NJUPT',
      zh: '报考南京邮电大学研究生的非中国籍申请人',
    },
    officialSourceUrl: 'https://overseas.njupt.edu.cn/2025/1027/c4601a290722/page.htm',
    missingFieldsNote: {
      en: 'Image-only 2026 details not OCR-verified; confirm 2027 dates & majors on overseas.njupt.edu.cn',
      zh: '原公告含图片正文；2027 届适用专业与精确截止日须在南邮官网直接核对',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mve-jzh-njupt-csc-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Silk Road std: Tuition+Dorm+¥2,500–¥3,500/mo+Insurance',
      zh: 'CSC 丝绸之路标准：免学费与宿舍 + ¥2,500–¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Silk Road cycle (prior notice posted Apr 30; verify 2027 dates)',
      zh: '年度丝绸之路周期（上届 4 月底发布；2027 年日期请查南邮英文网）',
    },
    degreeScope: {
      en: 'Silk Road designated degree programs at NJUPT',
      zh: '南京邮电大学丝绸之路指定学历专业',
    },
    nationalityScope: {
      en: 'Eligible Belt & Road partner-country citizens',
      zh: '符合丝路国别要求的非中国籍公民',
    },
    officialSourceUrl: 'https://www.njupt.edu.cn/en/2026/0430/c13239a301295/page.htm',
    missingFieldsNote: {
      en: 'Image-only 2026 notice details withheld; verify 2027 Silk Road majors & dates on njupt.edu.cn',
      zh: '原公告正文为图片形式，2027 年开放专业与具体截止日期须在官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nnw-nxmu-silk-road-csc': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Silk Road: Tuition+Dorm+¥2,500–¥3,500/mo by degree+Insurance',
      zh: 'CSC 丝路全额：免学费与宿舍 + 按学历 ¥2,500–¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Silk Road cycle (verify 2027 closing date on nxmu.edu.cn)',
      zh: '年度丝绸之路申报窗口（2027 具体截止日请查宁夏医科大学官网）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Medical & Health sciences)',
      zh: '本科 / 硕士 / 博士（医学与健康学科）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from eligible Belt & Road countries',
      zh: '共建“一带一路”沿线国家非中国籍学生',
    },
    officialSourceUrl: 'https://www.nxmu.edu.cn/gjjy/info/1034/1325.htm',
    missingFieldsNote: {
      en: '2027 intake cutoff date not published on the referenced guide page',
      zh: '当前简章页面未标注 2027 年度申请截止时间',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-nxu-cgs-university-program': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B std: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC Type B 标准：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CSC University Program (~Jan–Mar typical; verify 2027 cutoff on hzjl.nxu.edu.cn)',
      zh: 'CSC 高校自主招生常规窗口为 1–3 月（2027 截点请查宁夏大学官网）',
    },
    degreeScope: {
      en: 'Master / Doctorate (CSC University Program)',
      zh: '硕士 / 博士（CSC 高校自主招生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Ningxia University',
      zh: '报考宁夏大学的非中国籍硕博研究生申请人',
    },
    officialSourceUrl: 'https://hzjl.nxu.edu.cn/info/1035/1639.htm',
    missingFieldsNote: {
      en: 'Archived NXU guide confirms implementation; verify 2027 cycle dates & benefits on portal',
      zh: '关联页为往期简章，2027 届具体日期与当年补助标准请以宁夏大学新通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nss-ncepu-csc-university': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed · verify 2027 University Program dates on ncepu.edu.cn',
      zh: '2026 届已关闭 · 2027 届华北电力大学高校项目日期请查官网更新',
    },
    degreeScope: {
      en: 'Master / Doctorate (Power, Energy & Engineering tracks)',
      zh: '硕士 / 博士（电力、能源与工程学科）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to North China Electric Power University',
      zh: '报考华北电力大学研究生的非中国籍申请人',
    },
    officialSourceUrl: 'https://xxgk.ncepu.edu.cn/dwjlyhzxx/48lhlxsgl/8a900bebdcee49398bbfb227bd3a1620.htm',
    missingFieldsNote: {
      en: '2027 intake window and exact closing date pending NCEPU 2027 notice',
      zh: '2027 年度网申起止时间待华北电力大学新简章公布确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-ne-neau-csc-high-level-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual High-Level Postgraduate window (verify 2027 cutoff on gjxy.neau.edu.cn)',
      zh: '高水平研究生年度招生窗口（2027 截止日请查东北农业大学国际学院官网）',
    },
    degreeScope: {
      en: 'Master / Doctorate (Agricultural & Life Sciences)',
      zh: '硕士 / 博士（农学与生命科学等重点学科）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants for eligible NEAU programs',
      zh: '报考东北农业大学适用硕博专业的非中国籍申请人',
    },
    officialSourceUrl: 'https://gjxy.neau.edu.cn/info/1012/2503.htm',
    missingFieldsNote: {
      en: 'Exact 2027 intake closing date pending NEAU 2027 notice',
      zh: '2027 届具体截止时间待东北农大国际教育学院新公告确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nnw-neepu-csc-high-level-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与校内宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Mar 1 · verify 2027 early-March cutoff on cie.neepu.edu.cn',
      zh: '2026 届已于 3 月 1 日截止 · 2027 届请核实东北电力大学 3 月初截点',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to NEEPU',
      zh: '报考东北电力大学硕士、博士专业的非中国籍申请人',
    },
    officialSourceUrl: 'https://cie.neepu.edu.cn/info/1159/2942.htm',
    missingFieldsNote: {
      en: '2027 closing date pending NEEPU 2027 recruitment notice',
      zh: '2027 届具体截止日期待东北电力大学新年度简章发布确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave3-depth-nenu-csc-high-level-graduates': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与校内住宿 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Feb 22, 2026 · verify 2027 late-Feb cutoff on iso.nenu.edu.cn',
      zh: '2026 届已于 2 月 22 日截止 · 2027 届请关注东北师大 2 月下旬截点',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Northeast Normal University',
      zh: '报考东北师范大学研究生的非中国籍申请人',
    },
    officialSourceUrl: 'https://iso.nenu.edu.cn/info/1038/2636.htm',
    missingFieldsNote: {
      en: '2027 application cutoff pending NENU 2027 scholarship announcement',
      zh: '2027 年具体关网时间待东北师范大学国际合作与交流处公告确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-pku-depth-cgs-advanced-graduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full or Partial Tuition + ¥3,000 (MA)/¥3,500 (PhD)/mo + Housing + Ins.',
      zh: 'CSC 全额/部分学费 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 住宿与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Verify 2027 PKU CGS Graduate cutoff on isd.pku.edu.cn (Agency 10001)',
      zh: '请在北大留学生办公室官网核对 2027 高水平研究生截止日（代码 10001）',
    },
    degreeScope: {
      en: 'Master / Doctorate (Advanced Graduate Program)',
      zh: '硕士 / 博士（北京大学高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants admitted via PKU departments',
      zh: '通过北京大学各院系复试考核的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://www.isd.pku.edu.cn/en/detail.php?id=819',
    missingFieldsNote: {
      en: 'Exact 2027 closing date depends on PKU school/department review schedule on isd.pku.edu.cn',
      zh: '2027 届各院系复试与最终奖学金评审截止日以 isd.pku.edu.cn 公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave4-depth-qdu-csc-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Silk Road: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 丝绸之路：免学费与校内住宿 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed May 25 · 2027 Silk Road Textile batch typically May',
      zh: '2026 届已于 5 月 25 日截止 · 2027 届预计春季至 5 月开放',
    },
    degreeScope: {
      en: 'Master / Doctorate (English-taught Textile Engineering)',
      zh: '硕士 / 博士（全英文授课纺织科学与工程专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants from eligible Belt & Road countries',
      zh: '符合条件的共建“一带一路”国家非中国籍学生',
    },
    officialSourceUrl: 'https://istudy.qdu.edu.cn/en/article?cid=22&detail=429',
    missingFieldsNote: {
      en: '2027 Textile Silk Road intake dates pending update on istudy.qdu.edu.cn',
      zh: '2027 年纺织专项开放日期待青岛大学国际教育学院官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-local-strong-qust-chinese-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC std: Tuition+Dorm+¥2,500–¥3,500/mo+Insurance (verify active tracks)',
      zh: 'CSC 标准：免学费与宿舍 + ¥2,500–¥3,500/月 + 医保（以当期简章为准）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC application route (verify 2027 cutoff on cic.qust.edu.cn)',
      zh: '年度 CSC 申请通道（2027 具体日期及开放项目请查青科大官网）',
    },
    degreeScope: {
      en: 'Master / Doctorate (and bilateral tracks per QUST notice)',
      zh: '硕士 / 博士（含国别双边及高校项目，以青科大通知为准）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting QUST & CSC eligibility rules',
      zh: '符合青岛科技大学及 CSC 招生条件的非中国籍公民',
    },
    officialSourceUrl: 'https://cic.qust.edu.cn/info/1124/1468.htm',
    missingFieldsNote: {
      en: 'General QUST CGS index route; exact 2027 closing date & tier breakdown to confirm on portal',
      zh: '青科大 CSC 总入口条目，2027 届具体截止日与资助明细须在官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-ne-qust-csc-high-level-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Jan 31, 2026 · verify 2027 late-Jan cutoff on cic.qust.edu.cn',
      zh: '2026 届已于 1 月 31 日截止 · 2027 届请关注青科大 1 月底节点',
    },
    degreeScope: {
      en: 'Master / Doctorate (All QUST graduate majors)',
      zh: '硕士 / 博士（覆盖青科大全部研究生专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to QUST',
      zh: '报考青岛科技大学硕士、博士专业的非中国籍申请人',
    },
    officialSourceUrl: 'https://cic.qust.edu.cn/info/1124/1468.htm',
    missingFieldsNote: {
      en: '2027 January/February closing date pending QUST 2027 graduate guide',
      zh: '2027 年具体 1–2 月截止日期以青岛科技大学新年度简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave5-west-snnu-csc-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Doctoral Silk Road: ¥3,500/mo + Tuition/Reg + Dorm + Insurance',
      zh: 'CSC 博士丝绸之路：¥3,500/月 + 免学费注册费 + 宿舍 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed May 22, 2026 · 2027 Silk Road PhD batch typically May',
      zh: '2026 届已于 5 月 22 日截止 · 2027 届博士丝路专项预计春季至 5 月',
    },
    degreeScope: {
      en: 'Doctorate (5 English-taught PhD programs at SNNU)',
      zh: '博士（陕西师范大学 5 个指定英文授课博士项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from designated Belt & Road partner countries',
      zh: '指定共建“一带一路”国家的非中国籍博士申请人',
    },
    officialSourceUrl: 'https://study.snnu.edu.cn/en/info/1066/1826.htm',
    missingFieldsNote: {
      en: '2027 eligible country list, PhD majors, and May closing date pending SNNU 2027 call',
      zh: '2027 年指定国别、博士专业清单及 5 月截止日期以陕师大新通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-sdu-csc-type-b': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B std (Agency 10422): Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo',
      zh: 'CSC B 类标准（代码 10422）：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'SDU 2027 brochures published Nov 16, 2026 · verify Type B batch date on istudy.sdu.edu.cn',
      zh: '山大 2027 招生简章已于 2026-11-16 发布 · B 类具体截止日请查 istudy.sdu.edu.cn',
    },
    degreeScope: {
      en: 'Master / Doctorate (CSC Type B University Program)',
      zh: '硕士 / 博士（CSC B 类高校自主招生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Shandong University',
      zh: '报考山东大学的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://istudy.sdu.edu.cn/info/1291/3949.htm',
    missingFieldsNote: {
      en: '2026 page used image-based schedule; confirm 2027 Type B batch cutoff on istudy.sdu.edu.cn',
      zh: '原 2026 页为图片版通知；2027 届 B 类具体批次截止日请在山大国际教育网核实',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mve-jzh-shou-csc-high-level-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior 2026 cycle closed Feb 1 · verify 2027 early-Feb cutoff on ieo.shou.edu.cn',
      zh: '上届（2026 届）2 月 1 日截止 · 2027 届请核实上海海洋大学 2 月初节点',
    },
    degreeScope: {
      en: 'Master / Doctorate (Marine, Fisheries & Graduate majors)',
      zh: '硕士 / 博士（海洋、水产及相关研究生专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Shanghai Ocean University',
      zh: '报考上海海洋大学适用硕博专业的非中国籍申请人',
    },
    officialSourceUrl: 'https://ieo.shou.edu.cn/2025/1126/c18223a348600/page.htm',
    missingFieldsNote: {
      en: '2027 closing date and active graduate majors list pending SHOU 2027 notice',
      zh: '2027 届具体关网时间与适用专业目录待上海海洋大学新简章确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nss-synu-csc-high-level': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC High-Level Postgrad std: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo',
      zh: 'CSC 高水平研究生标准：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Type B postgraduate window (verify 2027 cutoff on cie.synu.edu.cn)',
      zh: '年度高水平研究生申报窗口（2027 截止日与资助细则请查沈阳师大官网）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Shenyang Normal University',
      zh: '报考沈阳师范大学研究生的非中国籍申请人',
    },
    officialSourceUrl: 'https://cie.synu.edu.cn/zsjz/list.htm',
    missingFieldsNote: {
      en: 'Admissions index lists the track without exposing a 2027 deadline or funding table',
      zh: '招生索引页面未直接列出 2027 具体截止日及分项资助标准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-shzu-cgs-high-level-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC High-Level Postgrad std: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo',
      zh: 'CSC 高水平研究生标准：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC Type B cycle (verify 2027 admissions guide on shzu.edu.cn)',
      zh: '年度 CSC B 类招生周期（2027 具体简章与截止日请查石河子大学官网）',
    },
    degreeScope: {
      en: 'Master / Doctorate (incl. Energy & Materials Science)',
      zh: '硕士 / 博士（含能源与材料等学科方向）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Shihezi University',
      zh: '报考石河子大学硕博专业的非中国籍申请人',
    },
    officialSourceUrl: 'https://ncxy.shzu.edu.cn/2026/0323/c13505a229944/page.htm',
    missingFieldsNote: {
      en: 'Referenced page is a departmental news report; confirm 2027 admissions notice on SHZU international portal',
      zh: '当前链接为学院新闻报道，2027 届正式招生简章及截点请查石河子大学国际交流处',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave3-depth-sicau-cgs-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10626): Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Ins.',
      zh: 'CSC 全额（代码 10626）：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Mar 15, 2026 · verify 2027 mid-Mar cutoff on ic.sicau.edu.cn',
      zh: '2026 届已于 3 月 15 日截止 · 2027 届请关注川农大 3 月中旬节点',
    },
    degreeScope: {
      en: 'Master / Doctorate (Agriculture, Life Sciences & Related)',
      zh: '硕士 / 博士（农学、生命科学及相关学科）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Sichuan Agricultural University',
      zh: '报考四川农业大学研究生的非中国籍申请人',
    },
    officialSourceUrl: 'https://ic.sicau.edu.cn/info/1100/1670.htm',
    missingFieldsNote: {
      en: '2027 March closing date pending SICAU 2027 scholarship announcement',
      zh: '2027 年 3 月具体关网日期待四川农业大学国际学院官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-csw-swjtu-cgs-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Silk Road: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 丝绸之路：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior 2026 cycle closed early May · verify 2027 Silk Road dates on sie.swjtu.edu.cn',
      zh: '上届（2026 届）约 5 月初截止 · 2027 届请查西南交大国际教育学院',
    },
    degreeScope: {
      en: 'Master / Doctorate (Designated Silk Road disciplines)',
      zh: '硕士 / 博士（指定丝绸之路重点学科）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from eligible Belt & Road countries',
      zh: '符合丝路国别范围的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://sie.swjtu.edu.cn/info/1014/3182.htm',
    missingFieldsNote: {
      en: '2026 notice stated "early May" without exact day; 2027 schedule pending SWJTU update',
      zh: '原 2026 通知仅写“5 月初”；2027 年精确日期及专业列表待西南交大更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave5-west-swu-csc-silk-road-excellence-education-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Silk Road: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 丝绸之路：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed May 17, 2026 · 2027 Education Silk Road typically May',
      zh: '2026 届已于 5 月 17 日截止 · 2027 届教育学丝路专项预计春季至 5 月',
    },
    degreeScope: {
      en: 'Master / Doctorate (Designated Education programs at SWU)',
      zh: '硕士 / 博士（西南大学指定教育学硕博项目）',
    },
    nationalityScope: {
      en: 'Citizens of 10 designated Belt & Road partner countries per SWU call',
      zh: '西南大学简章指定的十个共建“一带一路”国家公民',
    },
    officialSourceUrl: 'https://admissions.swu.edu.cn/info/1023/1272.htm',
    missingFieldsNote: {
      en: '2027 participating country list and May closing date pending SWU 2027 call',
      zh: '2027 年指定国别与 5 月截点待西南大学国际学院新简章公布确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-nss-tyut-csc-high-level': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Mar 10 · verify 2027 early-March cutoff on is.tyut.edu.cn',
      zh: '2026 届 3 月 10 日截止 · 2027 届请核查太原理工大学 3 月初截止时间',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Taiyuan University of Technology',
      zh: '报考太原理工大学研究生的非中国籍申请人',
    },
    officialSourceUrl: 'https://is.tyut.edu.cn/html/article_content/202512/B032B115B48B464FA0613251289ADB9F.shtml',
    missingFieldsNote: {
      en: '2027 closing date pending TYUT 2027 graduate scholarship announcement',
      zh: '2027 年精确申请截止日期以太原理工大学官网新年度通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-local-tjfsu-china-link-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC China Link std: ¥3,000 (General)/¥3,500 (Senior)/mo + Tuition + Dorm',
      zh: 'CSC China Link 标准：普通进修 ¥3,000 / 高级进修 ¥3,500/月 + 免学费住宿',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2026-12-30',
    cycleWindowHint: {
      en: 'Active TJFSU batch deadline: Dec 30, 2026 (rolling CSC China Link batches)',
      zh: '天外当前批次截止日期：2026 年 12 月 30 日（CSC 短期交流分批受理）',
    },
    degreeScope: {
      en: 'General Scholar / Senior Scholar (Short-term scientific exchange)',
      zh: '普通进修生 / 高级进修生（短期科研与人文交流）',
    },
    nationalityScope: {
      en: 'Non-Chinese students/faculty from CSC partner foreign universities',
      zh: 'CSC 境外合作院校的非中国籍在读学生与青年学者',
    },
    officialSourceUrl: 'https://isa.tjfsu.edu.cn/info/1040/1874.htm',
    missingFieldsNote: {
      en: 'TJFSU notice confirms Dec 30, 2026 cutoff; verify exact monthly tier on CSC China Link portal',
      zh: '天外官网已确认 2026-12-30 截止日，具体月生活费按 CSC 进修生标准执行',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-breadth-sch-tju-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Silk Road: Tuition+Dorm+¥2,500–¥3,500/mo+Insurance',
      zh: 'CSC 丝绸之路：免学费与宿舍 + ¥2,500–¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 Silk Road closed May 18 (Note: TJU 2027 Type B closes Jan 15, Type A Feb 1)',
      zh: '2026 届丝路项目 5 月 18 日截止（注：天大 2027 Type B 1 月 15 日 · Type A 2 月 1 日）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Designated Silk Road programs)',
      zh: '本科 / 硕士 / 博士（天大丝绸之路指定项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from eligible Belt & Road countries',
      zh: '符合丝路国别条件的非中国籍公民',
    },
    officialSourceUrl: 'https://sie.tju.edu.cn/en/jxj/zgzfjxj/202604/t20260409_324590.html',
    missingFieldsNote: {
      en: '2027 Silk Road spring batch opening and May closing date pending on sie.tju.edu.cn',
      zh: '2027 年天大丝绸之路春季专项开放与截止日期以 sie.tju.edu.cn 新通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave7-tjufe-cgs-high-level-graduate-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Feb 15, 2026 · verify 2027 mid-Feb cutoff on inter.tjufe.edu.cn',
      zh: '2026 届已于 2 月 15 日截止 · 2027 届请核查天财 2 月中旬截点',
    },
    degreeScope: {
      en: 'Master / Doctorate (3-year Chinese-taught Finance & Economics)',
      zh: '硕士 / 博士（三年制中文授课财经类研究生）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting HSK & CSC rules',
      zh: '符合汉语水平及 CSC 条件的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://inter.tjufe.edu.cn/info/1020/1683.htm',
    missingFieldsNote: {
      en: '2027 cycle closing date pending TUFE 2027 international admissions update',
      zh: '2027 届申请截止时间待天津财经大学国际教育学院更新通知',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sch-mew-ne-tjutcm-csc-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Mar 1 · verify 2027 early-March cutoff on iec.tjutcm.edu.cn',
      zh: '2026 届 3 月 1 日截止 · 2027 届请关注天津中医药大学 3 月初截点',
    },
    degreeScope: {
      en: 'Master / Doctorate (Chinese-taught Traditional Chinese Medicine)',
      zh: '硕士 / 博士（中文授课中医药研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants meeting TJUTCM & CSC rules',
      zh: '符合天津中医药大学及 CSC 要求的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://iec.tjutcm.edu.cn/info/1042/4595.htm',
    missingFieldsNote: {
      en: '2027 exact March closing day pending TJUTCM 2027 guide',
      zh: '2027 年精确截止日以天津中医药大学新年度简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave4-sch-ujn-chinese-government-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Page notes Mar 15 without year · verify 2027 cutoff on isao.ujn.edu.cn',
      zh: '官网页面标注 3 月 15 日但未标明年份 · 2027 确切截点请查济南大学官网',
    },
    degreeScope: {
      en: 'Master / Doctorate',
      zh: '硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to University of Jinan',
      zh: '报考济南大学硕士、博士专业的非中国籍申请人',
    },
    officialSourceUrl: 'https://isao.ujn.edu.cn/English/SCHOLARSHIP.htm',
    missingFieldsNote: {
      en: 'Recurring Mar 15 reference lacks explicit 2027 year label on scholarship page',
      zh: '页面所列 3 月 15 日未标注具体年度，需确认 2027 届准确截止日期',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-whut-csc-type-b-university-program': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B std: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC Type B 标准：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed · verify 2027 Type B rounds on sie.whut.edu.cn',
      zh: '2026 届已关闭 · 2027 届 B 类高校自主招生轮次请查武汉理工官网',
    },
    degreeScope: {
      en: 'Master / Doctorate (CSC Type B Chinese University Program)',
      zh: '硕士 / 博士（CSC Type B 高校自主招生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants applying through WHUT',
      zh: '通过武汉理工大学受理渠道申报的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://sie.whut.edu.cn/english/ist/po/202602/t20260227_1385159.shtml',
    missingFieldsNote: {
      en: '2027 Type B schedule and internal pre-admission dates pending WHUT update',
      zh: '2027 届校内初审与 CSC 网申截止日待武汉理工大学国际教育学院更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave3-sch-xisu-chinese-government-bilateral': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Bilateral Type A std: Tuition+Dorm+¥2,500–¥3,500/mo+Insurance',
      zh: 'CSC 双边 A 类标准：免学费与宿舍 + ¥2,500–¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Type A Bilateral (dispatching authority window Jan–Apr; XISU pre-admit on portal)',
      zh: '国别双边 A 类（各国派遣机构窗口多在 1–4 月；西外提供预录取受理）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Scholar (Type A Bilateral)',
      zh: '本科 / 硕士 / 博士 / 进修生（国别双边项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying via home-country dispatching authorities',
      zh: '通过生源国驻外使领馆或派遣部门申请的非中国籍公民',
    },
    officialSourceUrl: 'https://six.xisu.edu.cn/jxj/zgzfjxj1/gbsbxm.htm',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff depends on sending-country dispatching authority and XISU pre-admission schedule',
      zh: '2027 具体截止日以各国派遣机构通知及西安外国语大学预录取日程为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mew-csw-xtu-cgs-high-level-postgraduate-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全额：免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Mar 1 · verify 2027 early-March cutoff on gjjlc.xtu.edu.cn',
      zh: '2026 届 3 月 1 日截止 · 2027 届请留意湘潭大学 3 月初截止节点',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Xiangtan University',
      zh: '报考湘潭大学研究生的非中国籍申请人',
    },
    officialSourceUrl: 'https://gjjlc.xtu.edu.cn/info/1024/2752.htm',
    missingFieldsNote: {
      en: '2027 application closing date pending XTU 2027 brochure',
      zh: '2027 年具体申请截止日期待湘潭大学国际交流处发布新简章后确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mve-jzh-yzu-csc-high-level-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC High-Level Postgrad std: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo',
      zh: 'CSC 高水平研究生标准：免学费宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed Feb 15 · verify 2027 mid-Feb cutoff on coe.yzu.edu.cn',
      zh: '2026 届 2 月 15 日截止 · 2027 届请核查扬州大学 2 月中旬截点',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgraduate)',
      zh: '硕士 / 博士（高水平研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Yangzhou University',
      zh: '报考扬州大学硕士、博士专业的非中国籍申请人',
    },
    officialSourceUrl: 'https://coe.yzu.edu.cn/en/info/1028/1252.htm',
    missingFieldsNote: {
      en: '2027 detailed funding guide and closing date pending YZU portal update',
      zh: '2027 年度详细简章与精确关网时间待扬州大学海外教育学院更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-mve-jzh-zust-csc-silk-road-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'CSC Silk Road Master std: ¥3,000/mo + Tuition + Dorm + Insurance',
      zh: 'CSC 丝绸之路硕士标准：¥3,000/月 + 免学费、宿舍与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 cycle closed May 25 · 2027 Silk Road batch typically Apr–May',
      zh: '2026 届 5 月 25 日截止 · 2027 届丝路项目预计春季至 5 月申报',
    },
    degreeScope: {
      en: 'Master (Designated Silk Road program at ZUST)',
      zh: '硕士（浙江科技大学丝绸之路指定专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from eligible Belt & Road countries',
      zh: '符合丝路国别条件的非中国籍申请人',
    },
    officialSourceUrl: 'https://ies.zust.edu.cn/ch/info/1118/4021.htm',
    missingFieldsNote: {
      en: '2027 Silk Road major list and May closing date pending ZUST 2027 call',
      zh: '2027 年指定专业与 5 月截点待浙江科技大学国际教育学院新通知确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-zjut-high-level-graduate-csc-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC Type B：免学费、宿舍、医保 + 硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2026 ZJUT portal closed Dec 31, 2025 · verify 2027/28 cutoff on gjxy.zjut.edu.cn',
      zh: '2026 届校内系统已于 2025-12-31 截止 · 2027/28 届请关注年底截点',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Graduate · Type B)',
      zh: '硕士 / 博士（高水平研究生项目 · Type B）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants applying via ZJUT & CSC systems',
      zh: '同时通过浙工大与 CSC 系统申报的非中国籍硕博生',
    },
    officialSourceUrl: 'https://www.gjxy.zjut.edu.cn/index.php/en/scholarship/chinese-government-scholarship',
    missingFieldsNote: {
      en: '2027/2028 ZJUT internal deadline pending new announcement on gjxy.zjut.edu.cn',
      zh: '2027/2028 入学批次校内系统截止时间待浙江工业大学官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-sparse-depth-0808-zzu-2026-master-full-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'CSC Master Full: Tuition+Dorm+¥3,000/mo+Medical Insurance',
      zh: 'CSC 硕士全额：免学费、校内住宿、¥3,000/月生活费及医疗保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC graduate window (~Jan–Mar typical; verify 2027 cutoff on international.zzu.edu.cn)',
      zh: '年度 CSC 研究生窗口（通常 1–3 月；2027 截点请查郑州大学国际教育学院）',
    },
    degreeScope: {
      en: 'Master (Full Scholarship Programs at ZZU)',
      zh: '硕士研究生（郑州大学全额奖学金项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese master applicants meeting ZZU & CSC criteria',
      zh: '符合郑州大学及 CSC 招生条件的非中国籍硕士申请人',
    },
    officialSourceUrl: 'https://international.zzu.edu.cn/',
    missingFieldsNote: {
      en: 'Direct article URL & 2027 cutoff date pending verification on international.zzu.edu.cn',
      zh: '具体简章子页链接及 2027 年度精确截止日期须在郑州大学官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  'shantou-university-scholarship-1b608264f2af9414d1450467': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full std: Tuition+Dorm+¥2,500–¥3,500/mo+Insurance',
      zh: 'CSC 标准全奖：免学费住宿 + ¥2,500–¥3,500/月津贴 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CSC annual cycle (Jan–Mar typical; verify 2027 on sie.stu.edu.cn)',
      zh: 'CSC 年度常规周期（通常 1–3 月；2027 截点请在汕头大学官网核实）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CSC criteria',
      zh: '符合 CSC 条件的非中国籍申请者',
    },
    officialSourceUrl: 'https://sie.stu.edu.cn/study.aspx?flowNo=11',
    missingFieldsNote: {
      en: 'Live sie.stu.edu.cn page timed out outside CN on 2026-12-12; verify 2027 dates on portal',
      zh: '境外访问官网偶发超时，请在汕头大学国际学院门户核实 2027 准确日期',
    },
    verifiedAt: '2026-12-19',
  },
  'ningxia-university-scholarship-f0a40bd51c2c0b6fa89c3f7d': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000 (MA)/¥3,500 (PhD)/mo+Insurance',
      zh: 'CSC 全免学费与宿舍 + 硕士 ¥3,000 / 博士 ¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CSC Type B annual window (~Jan–Mar)',
      zh: 'CSC Type B 年度申报窗口（一般 1–3 月）',
    },
    degreeScope: {
      en: 'Master / Doctorate (CSC Type B)',
      zh: '硕士 / 博士研究生（CSC 自主招生）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CSC graduate age rules',
      zh: '符合 CSC 硕博年龄与学历要求的非中国籍学生',
    },
    officialSourceUrl: 'https://hzjl.nxu.edu.cn/info/1035/1639.htm',
    missingFieldsNote: {
      en: 'Exact 2027 closing day pending on hzjl.nxu.edu.cn',
      zh: '2027 具体关网日期请持续核对宁夏大学官网',
    },
    verifiedAt: '2026-12-19',
  },
  'guangzhou-university-of-chinese-medicine-scholarship-a5394af67aa1bbee5e0f2169': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full Postgrad: Tuition+Dorm+¥3,000–¥3,500/mo+Insurance',
      zh: 'CSC 高水平研究生：全免学费住宿 + ¥3,000–¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual graduate CSC window (Dec–Feb/Mar)',
      zh: '年度高水平研究生申报窗口（约 12 月至 3 月）',
    },
    degreeScope: {
      en: 'Master / Doctorate (TCM & Health)',
      zh: '硕士 / 博士（中医药高水平研究生）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants',
      zh: '非中国籍硕博研究生',
    },
    officialSourceUrl: 'https://studyoverseas.gzucm.edu.cn/info/1171/2091.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 PDF attachment cutoff on studyoverseas.gzucm.edu.cn',
      zh: '2027 年度附件简章具体截止日期以广州中医药大学官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  'harbin-engineering-university-scholarship-29611584ba500501bd55d87d': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'ICLT: Full tuition + Dorm + ¥2,500/mo + Insurance',
      zh: 'ICLT 国际中文教师奖学金：全免学费住宿 + ¥2,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC Spring (Oct 31) & Fall (~May 15) batches',
      zh: '按 CLEC 春季（10 月底）/ 秋季（约 5 月中）批次申报',
    },
    degreeScope: {
      en: 'Chinese Study & MTCSOL',
      zh: '汉语研修及国际中文教育硕士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 (in-service teachers to 45)',
      zh: '16–35 周岁非中国籍人士（在职教师放宽至 45 岁）',
    },
    officialSourceUrl: 'https://studyheu.hrbeu.edu.cn/jxj1/gjzwjsjxj.htm',
    missingFieldsNote: {
      en: 'Check exact HEU batch intake availability for 2027 on studyheu.hrbeu.edu.cn',
      zh: '请核实 2027 当期在哈尔滨工程大学可申请的入学批次',
    },
    verifiedAt: '2026-12-19',
  },
  'henan-university-scholarship-1be3a89630ea5a02fe4d0207': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+Dorm+¥3,000–¥3,500/mo+Insurance',
      zh: 'CSC 全免学费住宿 + ¥3,000–¥3,500/月生活费 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle closed Jan 16 (verify 2027 on dwhy.henu.edu.cn)',
      zh: '参考上届截止：1 月 16 日（以 2027 新通知为准）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgrad)',
      zh: '高水平研究生项目（硕博）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants',
      zh: '非中国籍硕博研究生',
    },
    officialSourceUrl: 'https://dwhy.henu.edu.cn/info/1254/5768.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 January/February portal cutoff on dwhy.henu.edu.cn',
      zh: '2027 届具体截至 1 月还是 2 月以官网新简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'shanxi-university-scholarship-751dc2fa332cdcbb842f2c10': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: Tuition+App Fee Waiver+Dorm+¥3,000–¥3,500/mo+Ins.',
      zh: 'CSC 全额：免学费与报名费 + 免费宿舍 + ¥3,000–¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CSC annual cycle (verify 2027 portal dates on siee.sxu.edu.cn)',
      zh: 'CSC 年度招收周期（请在官网确认 2027 日期）',
    },
    degreeScope: {
      en: 'Master / Doctorate (CSC majors)',
      zh: '硕士 / 博士（CSC 适用专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens + CNY 20k bank proof where asked',
      zh: '非中国籍公民（部分步骤需配合资金担保证明）',
    },
    officialSourceUrl: 'https://siee.sxu.edu.cn/lxsxm/jxjjs/4cc3d168cd6f433d88553b3924558018.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 closing cutoff on siee.sxu.edu.cn',
      zh: '2027 截止日以山西大学国际教育交流学院公布为准',
    },
    verifiedAt: '2026-12-19',
  },
  'sichuan-agricultural-university-scholarship-01e2baef31aad64e77bf6d8f': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10626): Tuition+Dorm+¥3,000–¥3,500/mo+Ins.',
      zh: 'CSC 全额（代码 10626）：全免学费住宿 + ¥3,000–¥3,500/月 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle: Dec 1 – Mar 15 (verify 2027 on ghc.sicau.edu.cn)',
      zh: '参考上届窗口：12 月 1 日 – 3 月 15 日',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Postgrad)',
      zh: '硕士 / 博士（高水平研究生）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants (Agency 10626)',
      zh: '非中国籍硕博申请人（受理机构编号 10626）',
    },
    officialSourceUrl: 'https://ghc.sicau.edu.cn/info/1102/7669.htm',
    missingFieldsNote: {
      en: 'Exact 2027 Mar closing day pending on ghc.sicau.edu.cn',
      zh: '2027 届精确关网日期以川农大官网通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'beihang-university-scholarship-dc5dc745fa687b027ec8b3ec': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'Full CSC scholarship (1-yr Master stipend + Dorm + Insurance)',
      zh: 'CSC 全额奖学金（含 1 年生活费、宿舍及综合医保）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-02-28',
    cycleWindowHint: {
      en: 'Pre-admit Feb 28 · CSC Mar 29, 2027',
      zh: '北航预录取 2 月 28 日 · CSC 网申 3 月 29 日',
    },
    degreeScope: {
      en: "Master's (YES China 2027/2028)",
      zh: '硕士项目（2027/2028 青年卓越奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens under age 45',
      zh: '45 周岁以下非中国籍公民',
    },
    officialSourceUrl: 'https://is.buaa.edu.cn/info/1252/2151.htm',
    verifiedAt: '2026-12-19',
  },
  'exp-csc-type-a-bilateral': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥2,500 (UG) / ¥3,000 (MA & Gen Scholar) / ¥3,500 (PhD & Sr Scholar)/mo',
      zh: '本科 ¥2,500 / 硕士及普进 ¥3,000 / 博士及高进 ¥3,500/月 + 免学费住宿',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Dispatching authorities & Chinese embassies typically close Jan–Apr (TJU pre-admit Feb 1, 2027)',
      zh: '各国驻华使馆/派遣机构多在 1–4 月截止（如天大 Type A 预录取 2027-02-01）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / General & Senior Scholar',
      zh: '本科 / 硕士 / 博士 / 普通进修生 / 高级进修生',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens nominated through bilateral home-country dispatching authorities',
      zh: '经生源国驻外使领馆或双边派遣部门推荐的非中国籍公民',
    },
    officialSourceUrl: 'https://www.campuschina.org/',
    missingFieldsNote: {
      en: 'Exact 2027 deadline varies by country dispatching authority; verify embassy notice & university pre-admission',
      zh: '2027 具体截止日因生源国派遣部门而异，请同步核实本国使馆及高校预录取截点',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-type-b-high-level-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥3,000/mo (Master) / ¥3,500/mo (Doctorate) + Full Tuition + Dorm + Insurance',
      zh: '硕士 ¥3,000/月 · 博士 ¥3,500/月 + 全免学费、校内住宿及综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'University-specific windows run Dec 2026 – Mar 2027 (e.g., DUT Feb 15, Nankai final Mar 29)',
      zh: '各高校自招窗口多在 2026-12 至 2027-03（如大连理工 2-15、南开终轮 3-29）',
    },
    degreeScope: {
      en: 'Master / Doctorate (Designated Chinese Universities)',
      zh: '硕士 / 博士（中国政府奖学金高水平研究生指定高校）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying directly to designated Chinese universities (Type B)',
      zh: '直接向中国指定接收高校申报的非中国籍硕士、博士申请人',
    },
    officialSourceUrl: 'https://studyinchina.csc.edu.cn/#/login',
    missingFieldsNote: {
      en: 'Each host university sets its own agency number and 2027 closing round (Dec–Mar)',
      zh: '各接收高校独立设定受理机构代码及 2027 分轮次截止日期',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-mofcom-degree': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥3,000 (MA)/¥3,500 (PhD)/mo + Tuition + Dorm + One-off settlement ¥3,000 + Round-trip airfare',
      zh: '硕士 ¥3,000 / 博士 ¥3,500/月 + 免学费住宿 + ¥3,000 安置费 + 往返国际机票',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'MOFCOM embassy nomination cycle typically runs Feb–Apr annually',
      zh: '商务部援外学历项目通常于每年 2–4 月经驻外使馆经商处受理推荐',
    },
    degreeScope: {
      en: 'Master (1–2 yr) / Doctorate (3 yr) — English-taught policy & development tracks',
      zh: '硕士（1–2 年制）/ 博士（3 年制）全英文援外公共政策与发展专项',
    },
    nationalityScope: {
      en: 'Mid-career officials & professionals from developing countries under age 45 with ≥3 yrs experience',
      zh: '发展中国家 45 周岁以下具备 3 年以上工作经验的在职官员或骨干人员',
    },
    officialSourceUrl: 'https://www.campuschina.org/',
    missingFieldsNote: {
      en: '2027 MOFCOM program catalog and country-specific Economic & Commercial Counsellor Office cutoffs vary by country',
      zh: '2027 年度具体项目高校清单及截止日以各驻外使馆经商处当年通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-anso-young-talents': {
    tuition: 'full',
    stipendCnyPerMonth: 6000,
    stipendRangeNote: {
      en: '¥3,000/mo (MA) · ¥6,000 or ¥7,000/mo (PhD, post-qualifying) + Tuition + Travel + Insurance',
      zh: '硕士 ¥3,000/月 · 博士 ¥6,000 或 ¥7,000/月（通过考核后）+ 免学费、旅费补助及医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual USTC & UCAS intake typically closes ~Feb 15 – Feb 28 (UCAS CGS/ANSO Feb 28, 2027)',
      zh: '年度通常于 2 月中下旬截止（参考国科大 CGS/ANSO 通道 2027-02-28 截止）',
    },
    degreeScope: {
      en: 'Master / Doctorate (STEM & Interdisciplinary at UCAS & USTC)',
      zh: '硕士 / 博士（中国科学院大学及中国科学技术大学理工科培养）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting ANSO age & academic requirements (non-UCAS/USTC current enrollees)',
      zh: '符合 ANSO 年龄与学术条件的非中国籍申请者（不含两校在读同类学历生）',
    },
    officialSourceUrl: 'https://www.anso.org.cn/',
    missingFieldsNote: {
      en: 'Confirm exact 2027 ANSO portal cutoff separately on anso.org.cn, USTC, and UCAS admissions pages',
      zh: '2027 届 ANSO 系统及科大/国科大各自精确截点请以各自招生简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-unesco-great-wall': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥3,000/mo (General Scholar) · ¥3,500/mo (Senior Scholar) + Tuition + Dorm + Insurance + UNESCO airfare',
      zh: '普通进修 ¥3,000 / 高级进修 ¥3,500/月 + 免学费、住宿、医保 + UNESCO 国际机票',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Co-sponsored annual call via National Commissions for UNESCO typically closes Feb–Mar',
      zh: '每年通过各国联合国教科文组织全委会提名受理，通常 2–3 月截止',
    },
    degreeScope: {
      en: 'General Scholar / Senior Scholar (1-year non-degree visiting study/research)',
      zh: '普通进修生 / 高级进修生（1 年期来华进修与科研访问）',
    },
    nationalityScope: {
      en: 'Citizens of UNESCO developing Member States nominated via National Commissions for UNESCO',
      zh: '经本国联合国教科文组织全国委员会提名的发展中会员国公民',
    },
    officialSourceUrl: 'https://www.campuschina.org/',
    missingFieldsNote: {
      en: '2027 nomination deadline is set per country by the local National Commission for UNESCO',
      zh: '2027 年度具体提名截点由各国教科文组织全委会单独公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-marine-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥3,000/mo (Master) / ¥3,500/mo (Doctorate) + Tuition + Dorm + Insurance',
      zh: '硕士 ¥3,000/月 · 博士 ¥3,500/月 + 全免学费、校内住宿及综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Co-funded by SOA/MNR & MOE; partner ocean universities typically close Mar–Apr',
      zh: '自然资源部与教育部联合设立，涉海合作高校通常于每年 3–4 月截止受理',
    },
    degreeScope: {
      en: 'Master / Doctorate (Oceanography, Marine Sciences & Maritime Engineering)',
      zh: '硕士 / 博士（海洋科学、海洋工程及涉海相关专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from coastal states of South China Sea, Pacific, Indian Ocean & developing regions',
      zh: '南海周边、太平洋、印度洋沿海及发展中国家的非中国籍公民',
    },
    officialSourceUrl: 'https://www.campuschina.org/',
    missingFieldsNote: {
      en: '2027 host university quotas (OUC, XMU, ZJU, Tongji, etc.) and closing dates pending annual notice',
      zh: '2027 年度各涉海承接高校名额与具体截止日以当年招生简章为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-china-aun': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥3,000/mo (Master) / ¥3,500/mo (Doctorate) + Tuition + Dorm + Insurance',
      zh: '硕士 ¥3,000/月 · 博士 ¥3,500/月 + 全免学费、校内住宿及综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'AUN Secretariat nomination cycle typically runs Dec–Feb/Mar (30 seats/yr benchmark)',
      zh: '东盟大学联盟秘书处受理推荐，常规窗口为每年 12 月至次年 2–3 月',
    },
    degreeScope: {
      en: 'Master / Doctorate (Graduate study across designated Chinese universities)',
      zh: '硕士 / 博士（赴中国指定高水平大学攻读研究生学位）',
    },
    nationalityScope: {
      en: 'Citizens of ASEAN member states nominated through the ASEAN University Network (AUN)',
      zh: '经东盟大学联盟（AUN）秘书处及成员高校推荐的东盟国家公民',
    },
    officialSourceUrl: 'https://www.campuschina.org/',
    missingFieldsNote: {
      en: '2027 AUN Secretariat nomination cutoff to confirm on AUN & CampusChina notices',
      zh: '2027 届具体推荐截止时间以东盟大学联盟及 CSC 当年通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-eu-window': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥2,500 (UG) / ¥3,000 (MA & Gen) / ¥3,500 (PhD & Sr)/mo + Tuition + Dorm + Insurance',
      zh: '本科 ¥2,500 / 硕士及普进 ¥3,000 / 博士及高进 ¥3,500/月 + 免学费住宿与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'EU Window via Mission of China to the EU & partner universities typically closes Jan–Apr',
      zh: '欧盟窗口项目通过驻欧盟使团及合作院校申报，通常于 1–4 月截止',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / General & Senior Scholar',
      zh: '本科 / 硕士 / 博士 / 普通进修生 / 高级进修生',
    },
    nationalityScope: {
      en: 'Citizens of European Union member states meeting CSC age & academic rules',
      zh: '符合 CSC 年龄及学历条件的欧盟成员国公民',
    },
    officialSourceUrl: 'https://www.campuschina.org/',
    missingFieldsNote: {
      en: '2027 exact deadline posted annually by Mission of the PRC to the EU & CSC',
      zh: '2027 年度精确截点以中国驻欧盟使团教育处及国家留学基金委通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-pif-program': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥2,500 (UG) / ¥3,000 (MA & Gen) / ¥3,500 (PhD & Sr)/mo + Tuition + Dorm + Insurance',
      zh: '本科 ¥2,500 / 硕士及普进 ¥3,000 / 博士及高进 ¥3,500/月 + 免学费住宿与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Pacific Islands Forum Secretariat nomination cycle typically closes Jan–Mar',
      zh: '太平洋岛国论坛秘书处年度受理推荐，常规截止期为 1–3 月',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / General & Senior Scholar',
      zh: '本科 / 硕士 / 博士 / 普通及高级进修生',
    },
    nationalityScope: {
      en: 'Citizens of Pacific Islands Forum developing member states',
      zh: '太平洋岛国论坛（PIF）相关成员国公民',
    },
    officialSourceUrl: 'https://www.campuschina.org/',
    missingFieldsNote: {
      en: '2027 PIF Secretariat submission deadline varies by island member state nomination schedule',
      zh: '2027 年度申报截止日以太平洋岛国论坛秘书处当期通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-wmo-program': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: '¥2,500/mo (UG) · ¥3,000/mo (Master) + Tuition + Dorm + Insurance (or partial tuition/dorm track)',
      zh: '本科 ¥2,500/月 · 硕士 ¥3,000/月 + 免学费、校内住宿及综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'WMO Secretariat & NUIST/HOHAI/OUC nomination cycle typically closes Feb–Mar',
      zh: '世界气象组织秘书处受理提名，常规于每年 2–3 月截止申报',
    },
    degreeScope: {
      en: 'Bachelor / Master (Meteorology, Hydrology & Climate Sciences)',
      zh: '本科 / 硕士（气象学、水文学与气候科学方向）',
    },
    nationalityScope: {
      en: 'Applicants from developing WMO member states nominated by National Meteorological Services',
      zh: '经本国气象部门及世界气象组织（WMO）推荐的发展中国家公民',
    },
    officialSourceUrl: 'https://www.campuschina.org/',
    missingFieldsNote: {
      en: '2027 WMO nomination window and host university quota (e.g., NUIST) pending annual circular',
      zh: '2027 年具体推荐截止日及承接院校名额（如南信大等）以 WMO 当年通告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-yes-china': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full CSC Master Package: Tuition + Dorm + ¥3,000–¥3,500/mo + Insurance + Airfare',
      zh: 'CSC 全额硕士资助：免学费、住宿、¥3,000–¥3,500/月生活费、医保及国际机票',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-03-29',
    cycleWindowHint: {
      en: 'CSC portal closes Mar 29, 2027 (University pre-admission earlier, e.g., BUAA Feb 28)',
      zh: 'CSC 系统截止 2027-03-29（高校预录取更早，如北航 2027-02-28）',
    },
    degreeScope: {
      en: 'Master (1+1 / 1-yr intensive English-taught Executive & Governance tracks)',
      zh: '硕士（1 年制或 1+1 全英文授课治理、工程与管理卓越项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese mid-career officials/professionals under age 45 with ≥3 yrs work experience',
      zh: '45 周岁以下具备 3 年以上工作经验的非中国籍在职骨干与青年学者',
    },
    officialSourceUrl: 'https://studyinchina.csc.edu.cn/#/login',
    verifiedAt: '2026-12-19',
  },
  'exp-csc-silk-road': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥2,500 (UG) / ¥3,000 (MA) / ¥3,500 (PhD)/mo + Tuition + Dorm + Insurance',
      zh: '本科 ¥2,500 / 硕士 ¥3,000 / 博士 ¥3,500/月 + 免学费、校内住宿与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Host university Silk Road tracks run Dec–May (e.g., Tongji Mar 20, ECNU/HUST Apr 30, 2027)',
      zh: '各承接高校独立开放（如 2027 届同济 3-20、华东师大与华科本科 4-30 截止）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Designated Silk Road programs by university)',
      zh: '本科 / 硕士 / 博士（各承接高校指定的丝绸之路重点学科）',
    },
    nationalityScope: {
      en: 'Citizens of designated Belt & Road partner countries per each host university call',
      zh: '各项目承接高校简章指定的共建“一带一路”国家公民',
    },
    officialSourceUrl: 'https://www.campuschina.org/',
    missingFieldsNote: {
      en: 'Country list, eligible majors, and 2027 deadline depend on the specific host university project',
      zh: '适用国别、招生专业与 2027 截点因具体立项高校而异，须核查高校专项简章',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-china-link': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥3,000/mo (General Scholar) / ¥3,500/mo (Senior Scholar) + Tuition + Dorm + Insurance',
      zh: '普通进修 ¥3,000 / 高级进修 ¥3,500/月 + 免学费、宿舍与综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Rolling CSC China Link batches through 2027 (TJFSU current batch Dec 30, 2026)',
      zh: 'CSC China Link 全年分批滚动受理（如天外当前批次 2026-12-30 截止）',
    },
    degreeScope: {
      en: 'General Scholar / Senior Scholar (1–12 months short-term research exchange)',
      zh: '普通进修生 / 高级进修生（1–12 个月短期科研与学术交流）',
    },
    nationalityScope: {
      en: 'Non-Chinese students/faculty under age 45 (Gen) or 50 (Sr) from CSC foreign partner institutions',
      zh: 'CSC 国外合作院校 45 岁以下（普进）或 50 岁以下（高进）在读学生及教师',
    },
    officialSourceUrl: 'https://studyinchina.csc.edu.cn/#/login',
    missingFieldsNote: {
      en: 'Applicants must obtain a Chinese host university pre-admission notice before each monthly/quarterly CSC batch cutoff',
      zh: '须先取得中方接收高校邀请/预录取材料，再按 CSC 分批时间节点提交',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-clec-cis-one-semester': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: '¥2,500/mo + Full Tuition + Free Dorm + Comprehensive Medical Insurance',
      zh: '¥2,500/月生活费 + 免学费 + 免费校内宿舍 + 综合医疗保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Spring 2027 closed Oct 31, 2026 · Fall 2027 batch typically closes ~May 15',
      zh: '2027 春季批已于 2026-10-31 截止 · 2027 秋季批通常约 5 月 15 日截止',
    },
    degreeScope: {
      en: 'One-Semester Study (5 months non-degree Chinese language & culture)',
      zh: '一学期研修生（5 个月汉语言及中华文化研修）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 (HSK 3 ≥180 or HSKK benchmark; no prior study in China >6 mos)',
      zh: '16–35 周岁非中国籍（一般需 HSK3 级 180 分及以上，且无 6 个月以上来华留学经历）',
    },
    officialSourceUrl: 'https://cis.chinese.cn/',
    missingFieldsNote: {
      en: 'Exact Fall 2027 CLEC batch closing date to confirm on cis.chinese.cn spring guide',
      zh: '2027 年秋季入学批次具体关网日期以语合中心春季正式招生办法为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-clec-cis-one-year': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: '¥2,500/mo + Full Tuition + Free Dorm + Comprehensive Medical Insurance',
      zh: '¥2,500/月生活费 + 免学费 + 免费校内宿舍 + 综合医疗保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'September intake only; CLEC Fall batch typically closes ~May 15 annually',
      zh: '仅限每年 9 月入学；常规约每年 5 月 15 日截止申报',
    },
    degreeScope: {
      en: 'One-Academic-Year Study (11 months Chinese Language, Literature & History)',
      zh: '一学年研修生（11 个月汉语言、中国文学与历史研修）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 meeting CLEC HSK 3/4 & HSKK thresholds',
      zh: '16–35 周岁符合 CLEC 对应专业 HSK 3/4 级及 HSKK 要求的非中国籍学生',
    },
    officialSourceUrl: 'https://cis.chinese.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 September-intake closing date pending CLEC 2027 annual guide on cis.chinese.cn',
      zh: '2027 年 9 月入学一学年研修具体截点待 cis.chinese.cn 新年度简章公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-clec-cis-master': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: '¥3,000/mo + Full Tuition + Free Dorm + Comprehensive Medical Insurance (2 yrs)',
      zh: '¥3,000/月生活费 + 免学费 + 免费校内宿舍 + 综合医保（资助期限 2 年）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'September intake only; CLEC annual MTCSOL batch typically closes ~May 15',
      zh: '仅限每年 9 月入学；国际中文教育硕士常规约 5 月 15 日截止',
    },
    degreeScope: {
      en: 'Master of Teaching Chinese to Speakers of Other Languages (MTCSOL)',
      zh: '国际中文教育硕士专业学位（MTCSOL）',
    },
    nationalityScope: {
      en: 'Non-Chinese bachelor graduates aged ≤35 (HSK 5 ≥210 & HSKK Intermediate ≥60)',
      zh: '35 周岁以下本科学历非中国籍（一般需 HSK5 ≥210 分及 HSKK 中级 ≥60 分）',
    },
    officialSourceUrl: 'https://cis.chinese.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 MTCSOL closing date and host university interview dates pending on cis.chinese.cn',
      zh: '2027 年硕士批次精确关网日及院校面试时间以语合中心与各承接高校通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-clec-cis-phd': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: '¥3,500/mo + Full Tuition + Free Dorm + Comprehensive Medical Insurance (4 yrs)',
      zh: '¥3,500/月生活费 + 免学费 + 免费校内宿舍 + 综合医保（资助期限 4 年）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'September intake only; CLEC doctoral cycle typically closes ~May 15 annually',
      zh: '仅限每年 9 月入学；国际中文教育博士常规约 5 月 15 日截止',
    },
    degreeScope: {
      en: 'Doctorate in International Chinese Language Education (ICLE)',
      zh: '国际中文教育博士研究生（学制及资助一般为 4 年）',
    },
    nationalityScope: {
      en: 'Non-Chinese master graduates aged ≤40 (HSK 6 ≥200 & HSKK Advanced ≥60)',
      zh: '40 周岁以下硕士学历非中国籍（一般需 HSK6 ≥200 分及 HSKK 高级 ≥60 分）',
    },
    officialSourceUrl: 'https://cis.chinese.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 PhD closing date and host university faculty acceptance steps pending on cis.chinese.cn',
      zh: '2027 年博士批次精确截点及院校导师审核流程以 cis.chinese.cn 公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-csc-cas-twas-doctoral': {
    tuition: 'full',
    stipendCnyPerMonth: 6000,
    stipendRangeNote: {
      en: '¥6,000/mo (Year 1) to ¥7,000/mo (post-qualifying) + Tuition + Dorm/Travel + Ins.',
      zh: '博士 ¥6,000/月（通过资格考核后升至 ¥7,000/月）+ 免学费、住宿/旅费及医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Operated via ANSO-CAS-TWAS/UNESCO PhD channel at UCAS & USTC; closes ~Feb 15–28',
      zh: '依托国科大与中科大 ANSO-CAS-TWAS 联合渠道招收，通常 2 月中下旬截止',
    },
    degreeScope: {
      en: 'Doctorate (4-year STEM & Natural Sciences PhD at CAS institutes / UCAS / USTC)',
      zh: '博士研究生（中国科学院各研究所、国科大、中科大 4 年制理工科博士）',
    },
    nationalityScope: {
      en: 'Citizens of developing countries (under age 35) with supervisor acceptance from CAS/UCAS/USTC',
      zh: '35 周岁以下发展中国家公民，须获得中科院/国科大/中科大导师接收函',
    },
    officialSourceUrl: 'https://english.ucas.ac.cn/index.php/admission/international-students',
    missingFieldsNote: {
      en: 'Confirm exact 2027 ANSO-CAS-TWAS sub-track cutoff on english.ucas.ac.cn & anso.org.cn',
      zh: '2027 年度 CAS-TWAS 子项目确切网申截点请核对国科大及 ANSO 官网',
    },
    verifiedAt: '2026-12-19',
  },
}

export const SHARD_ADDITIONS: Scholarship[] = [
  {
    id: 'exp-csc-type-a-bilateral',
    slug: 'exp-csc-type-a-bilateral',
    name: {
      en: 'Chinese Government Scholarship — Type A Bilateral Program',
      zh: '中国政府奖学金—国别双边项目（Type A）',
    },
    providerType: 'csc',
    universityIds: [
      'uni-peking-university',
      'uni-tsinghua-university',
      'uni-fudan-university',
      'uni-shanghai-jiao-tong-university',
      'uni-zhejiang-university',
      'uni-renmin-university-of-china',
      'uni-tianjin-university',
      'uni-beijing-language-and-culture-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://www.campuschina.org/',
    summary: {
      en: 'Flagship government-to-government CSC Type A scholarship awarded through Chinese embassies and dispatching authorities worldwide for Bachelor, Master, Doctorate, and visiting scholar study.',
      zh: '由中国驻外使领馆或各国双边派遣机构推荐受理的国家级全额奖学金主通道，覆盖本科、硕士、博士及进修项目，免学费与宿舍并按月发放生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen in good health with valid passport and high school/bachelor/master diploma per target level',
        zh: '身心健康、持有效外国护照且符合对应学历层次前置学历要求的非中国籍公民',
      },
      {
        en: 'Age limits: <25 (Bachelor), <35 (Master), <40 (Doctorate), <45 (General Scholar), <50 (Senior Scholar)',
        zh: '年龄限制：本科 <25 岁、硕士 <35 岁、博士 <40 岁、普进 <45 岁、高进 <50 岁',
      },
      {
        en: 'Must apply through the designated dispatching authority of the applicant’s home country (Type A agency number)',
        zh: '须通过生源国驻外使领馆或官方派遣机构（Type A 受理机构代码）提交申请并获推荐',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-type-b-high-level-postgraduate',
    slug: 'exp-csc-type-b-high-level-postgraduate',
    name: {
      en: 'Chinese Government Scholarship — Type B High-Level Postgraduate Program',
      zh: '中国政府奖学金—高水平研究生项目（Type B）',
    },
    providerType: 'csc',
    universityIds: [
      'uni-tsinghua-university',
      'uni-peking-university',
      'uni-fudan-university',
      'uni-shanghai-jiao-tong-university',
      'uni-zhejiang-university',
      'uni-nanjing-university',
      'uni-university-of-science-and-technology-of-china',
      'uni-harbin-institute-of-technology',
      'uni-xian-jiaotong-university',
      'uni-wuhan-university',
      'uni-sun-yat-sen-university',
      'uni-huazhong-university-of-science-and-technology',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://studyinchina.csc.edu.cn/#/login',
    summary: {
      en: 'Flagship university-routed CSC Type B full scholarship supporting Master’s (¥3,000/mo) and Doctoral (¥3,500/mo) candidates admitted directly by designated Chinese universities.',
      zh: '由中国指定高水平大学直接受理初审与推荐的 CSC Type B 全额研究生奖学金，覆盖学费、住宿、综合医保及硕士 ¥3,000/博士 ¥3,500 月度生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen holding a Bachelor’s degree (<35) for Master’s or Master’s degree (<40) for Doctorate',
        zh: '非中国籍公民；申请硕士须持学士学位且 <35 岁，申请博士须持硕士学位且 <40 岁',
      },
      {
        en: 'Direct application to a designated Chinese university using its Type B agency number (typically Dec–Mar)',
        zh: '须直接向指定接收高校提交网申并填报该校 Type B 受理机构编号（常规截止 12 月至次年 3 月）',
      },
      {
        en: 'Strong academic record; supervisor pre-acceptance letter strongly advised for research and PhD tracks',
        zh: '学业成绩优异；科研与博士项目强烈建议提前获取目标高校导师预接收意向函',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-mofcom-degree',
    slug: 'exp-csc-mofcom-degree',
    name: {
      en: 'MOFCOM Degree Scholarship Program (Ministry of Commerce of China)',
      zh: '商务部援外学历学位教育奖学金（MOFCOM）',
    },
    providerType: 'csc',
    universityIds: [
      'uni-peking-university',
      'uni-tsinghua-university',
      'uni-renmin-university-of-china',
      'uni-fudan-university',
      'uni-university-of-international-business-and-economics',
      'uni-china-foreign-affairs-university',
      'uni-beijing-normal-university',
      'uni-zhejiang-university',
      'uni-sun-yat-sen-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://www.campuschina.org/',
    summary: {
      en: 'Sponsored by the Ministry of Commerce (MOFCOM) and administered via CSC for mid-career officials and professionals from developing countries pursuing English-taught Master’s or PhD degrees in China, including round-trip airfare and settlement allowance.',
      zh: '中国商务部主办、CSC 统筹招录的援外学历教育全额奖学金，面向发展中国家在职官员及骨干人员攻读全英文硕博学位，除免学费住宿与月生活费外还含一次性安置费及往返机票。',
    },
    eligibility: [
      {
        en: 'Citizen of an eligible developing country under age 45 with a Bachelor’s degree and ≥3 years of relevant work experience',
        zh: '45 周岁以下、来自受援发展中国家、具有本科及以上学历及 3 年以上相关工作经验的在职人员',
      },
      {
        en: 'Official recommendation from the Economic and Commercial Counsellor’s Office of the Chinese Embassy or relevant national ministry',
        zh: '须经驻外中国使馆经商处或所在国政府主管部门审核推荐',
      },
      {
        en: 'Proficient in English (most MOFCOM degree tracks are delivered in English)',
        zh: '具备良好的英语授课听说读写能力（项目以全英文授课为主）',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-anso-young-talents',
    slug: 'exp-csc-anso-young-talents',
    name: {
      en: 'ANSO Scholarship for Young Talents (CAS / UCAS / USTC)',
      zh: '国际科学组织联盟“ANSO”青年人才奖学金',
    },
    providerType: 'csc',
    universityIds: [
      'uni-university-of-chinese-academy-of-sciences',
      'uni-university-of-science-and-technology-of-china',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 6000,
    },
    deadline: null,
    applicationUrl: 'https://www.anso.org.cn/',
    summary: {
      en: 'Prestigious STEM-focused graduate fellowship by the Alliance of National and International Science Organizations for the Belt and Road Regions (ANSO), hosted at UCAS and USTC with enhanced PhD stipends (¥6,000–¥7,000/mo).',
      zh: '“一带一路”国际科学组织联盟（ANSO）设立的高规格理工科硕博奖学金，由中国科学院大学与中国科学技术大学联合培养，博士月生活费可达 ¥6,000–¥7,000 并免学费含旅费与医保。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen fluent in English or Chinese; not currently enrolled in a degree program at UCAS or USTC',
        zh: '精通英语或汉语的非中国籍公民；且当前未在国科大或中科大攻读同类学位',
      },
      {
        en: 'Age ≤30 for Master’s applicants and ≤35 for PhD applicants (per ANSO annual eligibility rules)',
        zh: '年龄要求一般为硕士申请者 ≤30 周岁、博士申请者 ≤35 周岁',
      },
      {
        en: 'Supervisor acceptance from a UCAS/CAS institute or USTC school is essential before submission',
        zh: '须在提交网申前取得国科大/中科院研究所或中科大导师的正式接收意向',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-unesco-great-wall',
    slug: 'exp-csc-unesco-great-wall',
    name: {
      en: 'UNESCO / People’s Republic of China — The Great Wall Co-Sponsored Fellowship',
      zh: '中国 / 联合国教科文组织“长城奖学金”项目',
    },
    providerType: 'csc',
    universityIds: [
      'uni-peking-university',
      'uni-tsinghua-university',
      'uni-beijing-normal-university',
      'uni-east-china-normal-university',
      'uni-fudan-university',
      'uni-zhejiang-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://www.campuschina.org/',
    summary: {
      en: 'Full 1-year non-degree visiting fellowship co-sponsored by China and UNESCO for General and Senior Scholars from developing UNESCO Member States, combining CSC tuition/dorm/stipend with UNESCO travel support.',
      zh: '中国政府与联合国教科文组织（UNESCO）联合设立的 1 年期来华进修学者奖学金，面向发展中会员国普通与高级进修生，提供全免学费、住宿、月生活费及 UNESCO 国际旅费补助。',
    },
    eligibility: [
      {
        en: 'Citizen of an invited developing UNESCO Member State nominated via the home National Commission for UNESCO',
        zh: '受邀发展中会员国公民，须经本国联合国教科文组织全国委员会正式提名推荐',
      },
      {
        en: 'General Scholars (<45) with ≥2 years university study; Senior Scholars (<50) holding Master’s or Associate Professor title',
        zh: '普通进修生须 <45 岁且具两年以上大学学历；高级进修生须 <50 岁且具硕士或副教授及以上职称',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-marine-scholarship',
    slug: 'exp-csc-marine-scholarship',
    name: {
      en: 'Marine Scholarship of China (MNR & MOE)',
      zh: '中国海洋奖学金（自然资源部 / 教育部）',
    },
    providerType: 'csc',
    universityIds: [
      'uni-ocean-university-of-china',
      'uni-xiamen-university',
      'uni-zhejiang-university',
      'uni-tongji-university',
      'uni-shanghai-ocean-university',
      'uni-guangdong-ocean-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://www.campuschina.org/',
    summary: {
      en: 'Joint Ministry of Natural Resources and Ministry of Education full scholarship for Master’s and Doctoral students from coastal developing nations specializing in oceanography and marine sciences at designated Chinese universities.',
      zh: '自然资源部与教育部联合设立的全额专项奖学金，资助沿海与发展中国家优秀学生赴中国海洋大学、厦门大学、浙江大学、同济大学等高校攻读涉海硕博学位。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen from coastal countries/regions around the South China Sea, Indian Ocean, Pacific, or Africa',
        zh: '来自南海周边、印度洋、太平洋及非洲等沿海与发展中国家的非中国籍公民',
      },
      {
        en: 'Master’s applicants (<40) with Bachelor’s; Doctoral applicants (<45) with Master’s in oceanography or related STEM fields',
        zh: '硕士申请人 <40 岁、博士申请人 <45 岁，具备海洋科学或相关理工学科背景',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-china-aun',
    slug: 'exp-csc-china-aun',
    name: {
      en: 'Chinese Government Scholarship — China-AUN Program',
      zh: '中国政府奖学金—中国—东盟大学联盟（China-AUN）项目',
    },
    providerType: 'csc',
    universityIds: [
      'uni-peking-university',
      'uni-tsinghua-university',
      'uni-fudan-university',
      'uni-xiamen-university',
      'uni-sun-yat-sen-university',
      'uni-guangxi-university',
      'uni-yunnan-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://www.campuschina.org/',
    summary: {
      en: 'Full Master’s and Doctoral CSC scholarship established by China’s Ministry of Education for the ASEAN University Network (AUN) Secretariat to nominate outstanding ASEAN scholars.',
      zh: '中国教育部设立、委托东盟大学联盟（AUN）秘书处推荐的专项全额研究生奖学金，资助东盟十国优秀学生来华攻读硕士或博士学位。',
    },
    eligibility: [
      {
        en: 'Citizen of an ASEAN member state in good health, nominated via the AUN Secretariat',
        zh: '东盟成员国公民，经东盟大学联盟（AUN）秘书处统一审核提名',
      },
      {
        en: 'Bachelor’s degree (<35) for Master’s or Master’s degree (<40) for Doctorate; HSK/English per host university',
        zh: '申请硕士须具学士学位且 <35 岁，博士须具硕士学位且 <40 岁，语言须达到目标高校要求',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-eu-window',
    slug: 'exp-csc-eu-window',
    name: {
      en: 'Chinese Government Scholarship — EU Window Program',
      zh: '中国政府奖学金—欧盟窗口项目',
    },
    providerType: 'csc',
    universityIds: [
      'uni-peking-university',
      'uni-tsinghua-university',
      'uni-fudan-university',
      'uni-shanghai-jiao-tong-university',
      'uni-renmin-university-of-china',
      'uni-beijing-foreign-studies-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://www.campuschina.org/',
    summary: {
      en: 'Dedicated bilateral CSC scholarship window managed with the Mission of the People’s Republic of China to the European Union, funding EU member-state degree and exchange students in China.',
      zh: '面向欧盟成员国公民设立的专项中国政府奖学金通道，由中国驻欧盟使团教育处受理协调，覆盖本硕博学位及来华进修学习。',
    },
    eligibility: [
      {
        en: 'Citizen of a European Union member state meeting standard CSC degree and age requirements',
        zh: '欧盟成员国公民，满足对应学历层次及 CSC 年龄与健康标准',
      },
      {
        en: 'Recommended through the Office for Education and Culture at the Mission of China to the EU or partner institutions',
        zh: '通过中国驻欧盟使团教育文化处或指定欧洲合作高校通道推荐申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-pif-program',
    slug: 'exp-csc-pif-program',
    name: {
      en: 'Chinese Government Scholarship — PIF (Pacific Islands Forum) Program',
      zh: '中国政府奖学金—太平洋岛国论坛（PIF）项目',
    },
    providerType: 'csc',
    universityIds: [
      'uni-sun-yat-sen-university',
      'uni-xiamen-university',
      'uni-ocean-university-of-china',
      'uni-china-agricultural-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://www.campuschina.org/',
    summary: {
      en: 'Full CSC scholarship operated with the Pacific Islands Forum Secretariat to fund students and scholars from Pacific Island nations across Bachelor, Master, Doctoral, and visiting scholar tracks.',
      zh: '教育部与太平洋岛国论坛（PIF）秘书处合作设立的全额来华奖学金项目，支持岛国学生及学者来华攻读本硕博学位或开展进修。',
    },
    eligibility: [
      {
        en: 'Citizen of a developing Pacific Islands Forum member state nominated via the PIF Secretariat',
        zh: '太平洋岛国论坛发展中成员国公民，经 PIF 秘书处审核推荐',
      },
      {
        en: 'Standard CSC age & academic thresholds (<25 Bachelor, <35 Master, <40 Doctorate)',
        zh: '符合 CSC 标准学历与年龄限制（本科 <25 岁、硕士 <35 岁、博士 <40 岁）',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-wmo-program',
    slug: 'exp-csc-wmo-program',
    name: {
      en: 'Chinese Government Scholarship — WMO (World Meteorological Organization) Fellowship',
      zh: '中国政府奖学金—世界气象组织（WMO）专项奖学金',
    },
    providerType: 'csc',
    universityIds: [
      'uni-nanjing-university-of-information-science-and-technology',
      'uni-hohai-university',
      'uni-ocean-university-of-china',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://www.campuschina.org/',
    summary: {
      en: 'Full CSC fellowship co-operated with the World Meteorological Organization (WMO) supporting undergraduate and Master’s studies in meteorology, hydrology, and climate sciences at NUIST, Hohai, and OUC.',
      zh: '中国政府与世界气象组织（WMO）联合设立的专项奖学金，重点资助发展中国家学员赴南京信息工程大学、河海大学及中国海洋大学攻读气象与水文类本硕学位。',
    },
    eligibility: [
      {
        en: 'Applicant from a developing WMO Member State endorsed by the national Meteorological/Hydrological Service and WMO',
        zh: '来自发展中 WMO 成员国，须获本国气象/水文主管部门及 WMO 秘书处推荐',
      },
      {
        en: 'Undergraduate (<25) or Master’s (<35) background in meteorology, atmospheric science, or hydrology',
        zh: '本科申请人 <25 岁、硕士申请人 <35 岁，具有大气科学、气象或水文学背景',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-yes-china',
    slug: 'exp-csc-yes-china',
    name: {
      en: 'Youth of Excellence Scheme of China Program (YES China)',
      zh: '中国政府来华留学卓越奖学金项目（YES China）',
    },
    providerType: 'csc',
    universityIds: [
      'uni-peking-university',
      'uni-tsinghua-university',
      'uni-fudan-university',
      'uni-shanghai-jiao-tong-university',
      'uni-zhejiang-university',
      'uni-beihang-university',
      'uni-chongqing-university',
      'uni-east-china-normal-university',
      'uni-renmin-university-of-china',
      'uni-university-of-international-business-and-economics',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: '2027-03-29',
    applicationUrl: 'https://studyinchina.csc.edu.cn/#/login',
    summary: {
      en: 'Flagship CSC English-taught Master’s fellowship (1-yr or 1+1 model) cultivating global governance and engineering leaders under 45 with ≥3 years of work experience; 2027 CSC portal closes March 29, 2027 (university pre-admission closes earlier).',
      zh: '国家留学基金委旗舰英文授课硕士专项（1 年制或 1+1 模式），面向 45 岁以下具 3 年以上工作经验的在职骨干及青年学者；2027 年 CSC 网申截止 2027-03-29（高校预录取更早）。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen under age 45 holding a Bachelor’s degree or above, in good physical and mental health',
        zh: '45 周岁以下非中国籍公民，具有大学本科及以上学历，身心健康',
      },
      {
        en: 'At least 3 years of full-time work experience (public sector, enterprise, research, or international organization) and strong English proficiency',
        zh: '具有至少 3 年工作经验（政府部门、高校院所、企事业单位或国际组织骨干），英语流利',
      },
      {
        en: 'Must obtain a pre-admission letter from a participating Chinese university before submitting on CSC portal by 2027-03-29',
        zh: '须先取得承接高校出具的预录取通知书，并于 2027-03-29 前完成 CSC 系统网申',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-silk-road',
    slug: 'exp-csc-silk-road',
    name: {
      en: 'Chinese Government Scholarship — Silk Road Program',
      zh: '中国政府奖学金—“丝绸之路”项目',
    },
    providerType: 'csc',
    universityIds: [
      'uni-fudan-university',
      'uni-tongji-university',
      'uni-xiamen-university',
      'uni-huazhong-university-of-science-and-technology',
      'uni-east-china-normal-university',
      'uni-dalian-university-of-technology',
      'uni-tianjin-university',
      'uni-central-china-normal-university',
      'uni-southwest-jiaotong-university',
      'uni-nanjing-university-of-aeronautics-and-astronautics',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://www.campuschina.org/',
    summary: {
      en: 'Ministry of Education Silk Road full scholarship administered via designated host universities for Bachelor, Master, and Doctoral talents from Belt and Road partner countries across priority disciplines.',
      zh: '教育部“丝绸之路”高层次人才专项奖学金，由立项高校直接受理招收共建“一带一路”国家本硕博新生，全额覆盖学费、住宿、综合医保及按学历标准发放月生活费。',
    },
    eligibility: [
      {
        en: 'Citizen of a Belt and Road partner country designated in the host university’s annual Silk Road call',
        zh: '承接高校当年度“丝绸之路”项目简章指定国别范围内的共建国家公民',
      },
      {
        en: 'Standard CSC age/degree limits (<25 Bachelor with CSCA where required, <35 Master, <40 Doctorate)',
        zh: '符合对应学历年龄限制（本科 <25 岁且部分高校需 CSCA，硕士 <35 岁，博士 <40 岁）',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-china-link',
    slug: 'exp-csc-china-link',
    name: {
      en: 'China Link Scholarship Program (CSC Short-Term Research Exchange)',
      zh: '中国政府奖学金—“China Link”短期科研与学术交流项目',
    },
    providerType: 'csc',
    universityIds: [
      'uni-china-university-of-geosciences-wuhan',
      'uni-tianjin-foreign-studies-university',
      'uni-chengdu-university-of-technology',
      'uni-wenzhou-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://studyinchina.csc.edu.cn/#/login',
    summary: {
      en: 'CSC short-term visiting fellowship (1–12 months) enabling enrolled foreign students and young faculty from partner institutions to conduct research or coursework in China with full tuition, dorm, insurance, and ¥3,000–¥3,500/mo stipend.',
      zh: 'CSC 设立的 1–12 个月短期科研交流专项奖学金，支持境外合作高校在读生及青年教师来华访学研修，全免学费住宿、提供医保并按普通/高级进修生发放 ¥3,000–¥3,500/月生活费。',
    },
    eligibility: [
      {
        en: 'Currently enrolled full-time student or faculty member at a foreign university partnered with a participating Chinese host',
        zh: '中方项目高校境外合作院校的在读全日制学生或教研人员',
      },
      {
        en: 'Age <45 for General Scholar (undergrad/master students) or <50 for Senior Scholar (PhD students/faculty)',
        zh: '普通进修生（本硕在读）<45 周岁；高级进修生（博士在读及教师）<50 周岁',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-clec-cis-one-semester',
    slug: 'exp-csc-clec-cis-one-semester',
    name: {
      en: 'International Chinese Language Teachers Scholarship (CLEC/CIS) — One-Semester Study',
      zh: '国际中文教师奖学金（CLEC）— 一学期研修生项目',
    },
    providerType: 'csc',
    universityIds: [
      'uni-beijing-language-and-culture-university',
      'uni-east-china-normal-university',
      'uni-beijing-normal-university',
      'uni-shanghai-international-studies-university',
      'uni-tongji-university',
      'uni-shaanxi-normal-university',
      'uni-harbin-engineering-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 2500,
    },
    deadline: null,
    applicationUrl: 'https://cis.chinese.cn/',
    summary: {
      en: 'CLEC-administered 5-month full scholarship covering tuition, campus dormitory, comprehensive insurance, and ¥2,500/mo stipend for international Chinese language and culture study at over 150 host universities.',
      zh: '中外语言交流合作中心（语合中心）主办的 5 个月期全额奖学金，免学费、免费宿舍、含综合医保并提供 ¥2,500/月生活费，适合短期提升汉语及中国文化素养的国际学习者。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen aged 16–35 (in-service Chinese language teachers up to age 45) in good health',
        zh: '16–35 周岁非中国籍公民（在职中文教师放宽至 45 周岁），身心健康',
      },
      {
        en: 'HSK 3 ≥180 (or HSKK score per track) and no prior China study experience exceeding 6 months',
        zh: '须具备 HSK3 级 ≥180 分（或相应 HSKK 成绩），且原则上未曾有超过 6 个月在华留学经历',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-clec-cis-one-year',
    slug: 'exp-csc-clec-cis-one-year',
    name: {
      en: 'International Chinese Language Teachers Scholarship (CLEC/CIS) — One-Year Study',
      zh: '国际中文教师奖学金（CLEC）— 一学年研修生项目',
    },
    providerType: 'csc',
    universityIds: [
      'uni-beijing-language-and-culture-university',
      'uni-beijing-normal-university',
      'uni-east-china-normal-university',
      'uni-nanjing-normal-university',
      'uni-shanghai-international-studies-university',
      'uni-beijing-foreign-studies-university',
      'uni-minzu-university-of-china',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 2500,
    },
    deadline: null,
    applicationUrl: 'https://cis.chinese.cn/',
    summary: {
      en: 'CLEC 11-month September-intake full fellowship covering tuition, dormitory, comprehensive medical insurance, and ¥2,500/mo stipend across Chinese Language Teaching, Chinese Literature, and Chinese History tracks.',
      zh: '语合中心设立的 11 个月（9 月入学）全额汉语言研修奖学金，含国际中文教育、汉语言文学、中国历史等方向，覆盖学费、校内宿舍、医保及 ¥2,500/月生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen aged 16–35 (teachers to 45) recommended by a Confucius Institute, HSK test center, or Chinese embassy',
        zh: '16–35 周岁非中国籍（在职教师放宽至 45 岁），由孔子学院、HSK 考点或驻外使领馆推荐',
      },
      {
        en: 'Minimum HSK 3 ≥270 (or HSK 4 ≥180/210 depending on track) and HSKK ≥60',
        zh: '须达到对应专业方向的 HSK（如 HSK3 ≥270 或 HSK4 ≥180/210）及 HSKK ≥60 分要求',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-clec-cis-master',
    slug: 'exp-csc-clec-cis-master',
    name: {
      en: 'International Chinese Language Teachers Scholarship (CLEC/CIS) — MTCSOL Master’s',
      zh: '国际中文教师奖学金（CLEC）— 国际中文教育硕士（MTCSOL）',
    },
    providerType: 'csc',
    universityIds: [
      'uni-beijing-language-and-culture-university',
      'uni-beijing-normal-university',
      'uni-east-china-normal-university',
      'uni-fudan-university',
      'uni-peking-university',
      'uni-nanjing-normal-university',
      'uni-shandong-university',
      'uni-xiamen-university',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://cis.chinese.cn/',
    summary: {
      en: '2-year full Master’s scholarship by CLEC for future international Chinese teachers pursuing MTCSOL, providing full tuition, campus dormitory, comprehensive insurance, and ¥3,000/mo living stipend.',
      zh: '语合中心资助的 2 年制国际中文教育硕士（MTCSOL）全额奖学金，免学费与校内住宿、提供综合医保及 ¥3,000/月生活补助，着重培养海外中文教学骨干教师。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen aged ≤35 holding a Bachelor’s degree with strong academic standing',
        zh: '35 周岁以下非中国籍公民，具有大学本科学历且学业成绩良好',
      },
      {
        en: 'HSK Level 5 ≥210 and HSKK Intermediate ≥60; priority for applicants committing to Chinese teaching post-graduation',
        zh: '一般须具备 HSK5 级 ≥210 分及 HSKK 中级 ≥60 分；毕业后愿从事中文教学者优先',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-clec-cis-phd',
    slug: 'exp-csc-clec-cis-phd',
    name: {
      en: 'International Chinese Language Teachers Scholarship (CLEC/CIS) — Doctorate in ICLE',
      zh: '国际中文教师奖学金（CLEC）— 国际中文教育博士项目',
    },
    providerType: 'csc',
    universityIds: [
      'uni-beijing-language-and-culture-university',
      'uni-peking-university',
      'uni-beijing-normal-university',
      'uni-east-china-normal-university',
      'uni-shandong-university',
      'uni-minzu-university-of-china',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3500,
    },
    deadline: null,
    applicationUrl: 'https://cis.chinese.cn/',
    summary: {
      en: '4-year doctoral scholarship by CLEC for advanced researchers and senior Chinese language educators, covering full tuition, campus accommodation, comprehensive insurance, and ¥3,500/mo stipend.',
      zh: '语合中心设立的 4 年制国际中文教育博士全额奖学金，面向资深中文教师与研究型人才，全免学费与住宿、提供综合医保及 ¥3,500/月生活补助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizen aged ≤40 holding a Master’s degree in Chinese teaching, linguistics, or education',
        zh: '40 周岁以下非中国籍公民，具有国际中文教育、语言学或教育学等相关硕士学位',
      },
      {
        en: 'HSK Level 6 ≥200 and HSKK Advanced ≥60, plus two professor recommendation letters and host faculty endorsement',
        zh: '一般须具备 HSK6 级 ≥200 分及 HSKK 高级 ≥60 分，并提交两名教授推荐信及拟就读院校审核意见',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-csc-cas-twas-doctoral',
    slug: 'exp-csc-cas-twas-doctoral',
    name: {
      en: 'CAS / ANSO / TWAS Doctoral Fellowship Route (UCAS & USTC)',
      zh: '中国科学院—ANSO / TWAS 博士研究生联合奖学金通道',
    },
    providerType: 'csc',
    universityIds: [
      'uni-university-of-chinese-academy-of-sciences',
      'uni-university-of-science-and-technology-of-china',
    ],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 6000,
    },
    deadline: null,
    applicationUrl: 'https://english.ucas.ac.cn/index.php/admission/international-students',
    summary: {
      en: 'High-stipend 4-year STEM doctoral fellowship across Chinese Academy of Sciences institutes, UCAS, and USTC for developing-country researchers, providing ¥6,000–¥7,000/mo plus tuition, housing, and international travel support.',
      zh: '依托中国科学院各研究所、国科大及中科大开展的 4 年制理工科博士奖学金通道，面向发展中国家科研人才，提供每月 ¥6,000–¥7,000 高额生活补助及学费、住宿与旅费支持。',
    },
    eligibility: [
      {
        en: 'Citizen of an eligible developing country (not holding Chinese citizenship) under age 35 with a Master’s degree',
        zh: '35 周岁以下发展中国家非中国籍公民，已获得或即将获得相关理工科硕士学位',
      },
      {
        en: 'Formal supervisor acceptance letter from a CAS institute, UCAS, or USTC faculty member and English/Chinese proficiency',
        zh: '须事先取得中科院研究所、国科大或中科大导师正式接收函，并符合英文或中文授课语言要求',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
]
