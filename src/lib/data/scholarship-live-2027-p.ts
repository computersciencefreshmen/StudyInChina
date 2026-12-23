import type { ScholarshipEnrichment } from './scholarship-2027-enrichment'

/**
 * Wave P live-verified 2027 enrichment overlay for 40 additional flagship
 * provincial, municipal, and C9/985/211 scholarships from the merged catalog
 * that are not in BASE_SCHOLARSHIP_2027_ENRICHMENT or
 * LIVE_2027_SCHOLARSHIP_ENRICHMENT_O.
 *
 * deadline2027 is populated ONLY when explicitly confirmed on an official
 * .edu.cn or .gov.cn 2027 notice for that program; decentralized umbrella
 * scholarships and unconfirmed 2027 notices remain null with honest
 * cycleWindowHint and missingFieldsNote values.
 */
export const LIVE_2027_SCHOLARSHIP_ENRICHMENT_P: Record<string, ScholarshipEnrichment> = {
  'exp-prov-ne-jiangsu-jasmine-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Decentralized Jiangsu provincial award; full or partial tuition/living tiers per jsjyt.edu.cn',
      zh: '江苏省级统筹分档资助，按教育厅及各接收高校简章覆盖学费或生活补助',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual provincial window Jan 1 – May 30 (host priority cutoffs Apr 30 – May 30, 2027)',
      zh: '常规省级申报窗口 1 月 1 日 – 5 月 30 日（各高校优先截止多为 4 月底至 5 月底）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese citizens applying via Study in Jiangsu and host university portals',
      zh: '通过“留学江苏”平台及目标高校双系统申报的非中国籍学生',
    },
    officialSourceUrl: 'https://english.jsjyt.edu.cn/',
    missingFieldsNote: {
      en: 'Decentralized province-wide program; confirm host-specific 2027 closing date and monthly stipend on target university .edu.cn portal',
      zh: '全省各高校独立受理、截止日与月度生活费不统一，请以目标高校官网 2027 简章为准',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-ne-zhejiang-government-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Annual grant benchmark: CNY 20,000/yr (UG) · CNY 30,000/yr (Master/PhD)',
      zh: '省级年度定额参考：本科 ¥20,000/学年 · 硕士/博士 ¥30,000/学年',
    },
    accommodation: 'none',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Decentralized by host (ZJU 2027 verified cutoff: Feb 28, 2027; other hosts vary)',
      zh: '各接收高校独立设定截止日（浙江大学 2027 官方核实截止：2027-02-28）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese incoming degree students not holding concurrent Chinese government awards',
      zh: '未兼得其他中国政府奖学金的非中国籍来浙学历新生',
    },
    officialSourceUrl: 'https://iec.zcmu.edu.cn/en/scholarship/zhejiang-provincial-government-scholarship',
    missingFieldsNote: {
      en: 'Umbrella provincial record; no single province-wide cutoff (verify host .edu.cn deadline such as ZJU Feb 28, 2027)',
      zh: '省级统筹项目无单一全省截止日，请核实具体接收高校（如浙大 2027-02-28）截止时间',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-ne-shandong-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Provincial grant allocated through designated Shandong host universities',
      zh: '由山东省教育厅下达指标并经指定省内高校评审发放',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Host-set spring deadlines typically Apr – Jun (e.g. QUST ~Apr 30 · UJN ~Jun 10)',
      zh: '各高校自主设定春季截止日，通常在 4–6 月（如青科大 4-30、济大 6-10）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese students applying via Shandong host university portals (sister-city track via embassies)',
      zh: '通过山东高校国际学生系统申报的非中国籍学生（友城渠道经使馆/外办推荐）',
    },
    officialSourceUrl: 'https://www.sdjzu.edu.cn/english/International_Admissions/Academic_Education/Scholarship_policy.htm',
    missingFieldsNote: {
      en: 'No single province-wide 2027 deadline or uniform monthly stipend published; verify target host .edu.cn notice',
      zh: '无统一全省 2027 截止日及分学历月补助标准，须查阅目标高校官网通知',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-ne-shanghai-government-class-a': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SGS Class A Full: tuition waiver, on-campus dorm, monthly stipend, and medical insurance',
      zh: '上海市奖 A 类全额资助：免学费、校内宿舍、月生活费与综合医疗保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Host-specific 2027 cutoffs: Fudan Dec 10, 2026 · Tongji PG Mar 20 · SJTU Mar 31 · ECNU/ECUPL Apr 30, 2027',
      zh: '各高校 2027 截止不同：复旦 2026-12-10 · 同济研 3-20 · 上交 3-31 · 华师大/华政 4-30',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese degree applicants admitted through participating Shanghai universities',
      zh: '通过上海市接收高校申报的非中国籍学历新生',
    },
    officialSourceUrl: 'https://study.edu.sh.gov.cn/',
    missingFieldsNote: {
      en: 'Umbrella municipal program; host deadlines span Dec 2026 to Apr 30, 2027 — verify exact target university cutoff',
      zh: '市级统筹项目各高校截止时间跨度大（2026-12 至 2027-04-30），请核实目标高校日期',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-ne-shanghai-government-class-b': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SGS Class B Partial: tuition waiver and comprehensive medical insurance (no dorm/stipend)',
      zh: '上海市奖 B 类部分资助：免学费与综合医疗保险（不含住宿与月生活费）',
    },
    accommodation: 'none',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Host-specific 2027 cutoffs: Fudan Dec 10, 2026 · Tongji PG Mar 20 · SJTU Mar 31 · ECNU/ECUPL Apr 30, 2027',
      zh: '各高校 2027 截止不同：复旦 2026-12-10 · 同济研 3-20 · 上交 3-31 · 华师大/华政 4-30',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese degree applicants admitted through participating Shanghai universities',
      zh: '通过上海市接收高校申报的非中国籍学历新生',
    },
    officialSourceUrl: 'https://study.edu.sh.gov.cn/',
    missingFieldsNote: {
      en: 'Umbrella municipal program; host deadlines span Dec 2026 to Apr 30, 2027 — verify exact target university cutoff',
      zh: '市级统筹项目各高校截止时间不同（2026-12 至 2027-04-30），请核实目标高校日期',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-ne-tianjin-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition waiver and stipend tiers per annual Tianjin Municipal Education Commission allocation',
      zh: '按天津市教委年度核定标准分档提供学费减免与生活补助',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Host-set 2027 windows (e.g. TJU Sep 30, 2026 – May 31, 2027; UG priority ~Apr 1; university nomination Jun 15)',
      zh: '各高校自主设定（如天大 2026-09-30 至 2027-05-31；本科优先约 4 月初；6-15 上报）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese degree applicants via designated Tianjin universities',
      zh: '通过天津市指定接收高校申报的非中国籍学历生',
    },
    officialSourceUrl: 'https://sie.tju.edu.cn/en/jxj/tjszfjxj/',
    missingFieldsNote: {
      en: 'Decentralized municipal record; verify exact 2027 closing date and living allowance tier with target Tianjin host',
      zh: '市级统筹无单一截止日，具体日期与生活费额度请以目标天津高校官网为准',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-ne-beijing-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tiered awards (Classes A–C) ranging from tuition-only waiver to comprehensive packages per host university',
      zh: '按各高校分档方案（A/B/C 类），涵盖学费全免/减免至综合资助不等',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Host-set 2027 windows span Nov 2026 – Jun 2027 (e.g. BIT May 1 · PKU PG ~May 31 · USTB ~Jun 15)',
      zh: '各高校窗口跨 2026-11 至 2027-06（如北理工 5-1 · 北大研约 5-31 · 北科大约 6-15）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate (UG often Year 2+ at select hosts)', zh: '本科 / 硕士 / 博士（部分高校本科限二年级及以上）' },
    nationalityScope: {
      en: 'Non-Chinese citizens applying directly via participating Beijing universities',
      zh: '通过北京市各接收高校在线系统申报的非中国籍学生',
    },
    officialSourceUrl: 'https://english.beijing.gov.cn/',
    missingFieldsNote: {
      en: 'No single city-wide deadline; Tsinghua restricts BGS to continuing UG Year 2+ — verify target host .edu.cn notice',
      zh: '北京市无统一截止日（部分高校如清华本科限在校生评定），请核实目标高校通知',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-ne-liaoning-provincial-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'Doctoral provincial framework: full tuition, free dorm, and CNY 3,500/mo stipend (per DUT guide)',
      zh: '辽宁省级博士资助标准参考：免学费、免费宿舍及 ¥3,500/月生活费（参照大工简章）',
    },
    accommodation: 'full',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Host-set windows Dec 2026 – Apr 2027 (DUT verified PhD cutoff: Feb 15, 2027)',
      zh: '各高校窗口约 2026-12 至 2027-04（大连理工博士核实截止：2027-02-15）',
    },
    degreeScope: { en: 'Doctorate (incoming PhD under age 40; select tracks vary by host)', zh: '博士研究生（40 周岁以下新入学博士为主）' },
    nationalityScope: {
      en: 'Non-Chinese Master-degree holders not holding concurrent CSC funding',
      zh: '具有硕士学位且未兼得 CSC 等奖学金的非中国籍申请者',
    },
    officialSourceUrl: 'https://sie.dlut.edu.cn/English.htm',
    missingFieldsNote: {
      en: 'Umbrella provincial record; verify host-specific 2027 cutoff (DUT closes Feb 15, 2027) on target Liaoning .edu.cn site',
      zh: '省级统筹项目各校截止日不一（大工为 2027-02-15），请核实目标辽宁高校公告',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-ne-anhui-provincial-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Annual provincial quota allocated to participating Anhui universities; tiers vary by host',
      zh: '安徽省教育厅按年度下达各高校指标，具体资助标准由各校简章公布',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Provincial quota assigned late Nov; host windows typically Dec – Apr/May',
      zh: '省级指标通常 11 月底核定；各高校申报窗口多为 12 月至次年 4–5 月',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese students applying via designated Anhui university portals',
      zh: '通过安徽省接收高校在线系统申报的非中国籍学生',
    },
    officialSourceUrl: 'https://english.ahmu.edu.cn/5316/list.htm',
    missingFieldsNote: {
      en: 'No unified province-wide 2027 cutoff or RMB stipend table published centrally on .gov.cn/.edu.cn',
      zh: '未公布全省统一 2027 截止日及生活补助定额，请查阅目标安徽高校官网',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-sw-guangdong-outstanding': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Annual award verified on scut.edu.cn/gdufs.edu.cn: CNY 10,000 (UG) · CNY 20,000 (MA) · CNY 30,000 (PhD)',
      zh: '官网核实一次性年度标准：本科 ¥10,000 · 硕士 ¥20,000 · 博士 ¥30,000',
    },
    accommodation: 'none',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Host-set windows typically May 1 – Jun 30 (BIT Zhuhai 2027 verified cutoff: May 1, 2027)',
      zh: '各高校通常 5 月 1 日至 6 月底截止（北理工珠海 2027 核实截止：2027-05-01）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese incoming or enrolled degree students at Guangdong universities',
      zh: '广东省内高校新录取或在读非中国籍学历生',
    },
    officialSourceUrl: 'https://www.scut.edu.cn/en/',
    missingFieldsNote: {
      en: 'Decentralized provincial award; confirm exact internal nomination cutoff on target Guangdong host .edu.cn page',
      zh: '省级统筹各校校内推荐截止日不同，请查阅目标广东高校国际学院公告',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-sw-hubei-government': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Provincial funding tiers administered by designated Hubei universities',
      zh: '由湖北省指定高校按年度指标评审并发放',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Host-set spring windows typically Feb – Jun (many close late Apr to Jun 30)',
      zh: '各高校春季窗口通常 2–6 月（多集中在 4 月底至 6 月 30 日）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants via Hubei host university portals',
      zh: '通过湖北省接收高校在线系统申请的非中国籍学生',
    },
    officialSourceUrl: 'https://en.whu.edu.cn/',
    missingFieldsNote: {
      en: 'No single province-wide 2027 deadline or uniform stipend figure confirmed on .edu.cn/.gov.cn',
      zh: '无全省统一 2027 截止日及统一月补助数额，须查阅目标湖北高校官网',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-sw-hunan-government': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Provincial award managed directly by participating Hunan universities',
      zh: '由湖南省内指定高校国际教育学院统筹评审发放',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Decentralized windows typically Jan – Jun/Jul aligned with university admission rounds',
      zh: '无统一省级截止日，通常 1 月至 6–7 月随各高校招生批次受理',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese students nominated by Hunan host institutions',
      zh: '由湖南省接收高校推荐的非中国籍学历生',
    },
    officialSourceUrl: 'https://intl.csu.edu.cn/index.htm',
    missingFieldsNote: {
      en: '2027 host-specific cutoffs and stipend amounts not fixed centrally on .edu.cn',
      zh: '2027 各校具体截止日与资助档位未在省级层面统一公布',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-sw-shaanxi-sanqin': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Annual merit award reference: CNY 13,000 (UG) · CNY 20,000 (MA) · CNY 25,000 (PhD)',
      zh: '年度奖学金参考标准：本科 ¥13,000 · 硕士 ¥20,000 · 博士 ¥25,000',
    },
    accommodation: 'none',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Enrolled self-funded Year 2+ cycle; host calls typically open Sep – Oct each autumn',
      zh: '主要面向二年级及以上在读自费学历生，各校常规于每年 9–10 月启动评审',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate (Year 2+ enrolled students)', zh: '本科 / 硕士 / 博士（二年级及以上在读生）' },
    nationalityScope: {
      en: 'Self-funded non-Chinese degree students in Shaanxi (no concurrent CSC award)',
      zh: '在陕在读自费且未兼得 CSC 等资助的非中国籍学历生',
    },
    officialSourceUrl: 'https://www.nwu.edu.cn/',
    missingFieldsNote: {
      en: 'No single province-wide 2027 cutoff; confirm exact autumn review window on target Shaanxi university .edu.cn notice',
      zh: '无统一全省截止日，请于目标陕西高校官网查阅当学年秋季评定通知',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-sw-chongqing-mayor': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Municipal award tiers set by Chongqing Education Commission and host universities',
      zh: '按重庆市教委标准及各接收高校简章分档资助',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Host-set cycles typically Dec/Jan – Apr/Jun (prior CQU cutoff late Apr)',
      zh: '各高校通常 12–1 月开放至次年 4–6 月（参考重大往年 4 月底）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese degree applicants via designated Chongqing universities',
      zh: '通过重庆市指定接收高校申报的非中国籍学历生',
    },
    officialSourceUrl: 'https://english.cqu.edu.cn/',
    missingFieldsNote: {
      en: 'Decentralized municipal program; 2027 host-specific cutoff dates pending confirmation on each university .edu.cn page',
      zh: '市级项目由各高校独立受理，2027 具体截止日待各校官网更新确认',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-sw-chengdu-belt-and-road': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'UESTC reference: tuition, on-campus dorm, and insurance for UG; plus living allowance for MA/PhD',
      zh: '参照电子科大标准：本科免学费、住宿与保险；硕博另含生活补助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Host-set spring cycles (typically Feb – Apr; select SWUFE tracks run to Jun 30)',
      zh: '各高校春季周期通常为 2–4 月（部分高校专项可延至 6-30）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese citizens from Belt and Road partner countries',
      zh: '“一带一路”沿线合作国家非中国籍学生',
    },
    officialSourceUrl: 'https://en.uestc.edu.cn/',
    missingFieldsNote: {
      en: 'No single municipal 2027 closing day; verify exact host deadline and monthly graduate stipend on target Chengdu .edu.cn portal',
      zh: '无统一成都市截止日，精确关网日期与研究生月补助额度以目标高校官网为准',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-prov-sw-gansu-silk-road': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Gansu provincial Silk Road award distributed through designated host universities',
      zh: '甘肃省政府“丝绸之路”奖学金，经指定接收高校评审发放',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Traditional provincial window Jan 1 – Mar 30 (host cutoffs late Feb – Mar 30)',
      zh: '常规省级申报窗口 1 月 1 日 – 3 月 30 日（各校截止多为 2 月底至 3 月底）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese students from Belt and Road partner nations',
      zh: '“一带一路”沿线国家非中国籍学生',
    },
    officialSourceUrl: 'https://apply.lzu.edu.cn/en/site/login',
    missingFieldsNote: {
      en: '2027 official Gansu provincial notice not yet confirmed directly on .edu.cn/.gov.cn; verify host cutoff',
      zh: '2027 年度甘肃省官方通知尚未直接在 .edu.cn/.gov.cn 核实，请复核目标高校',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-c9-tsinghua-freshman': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Covers full, half, or partial first-year undergraduate tuition (Year 2+ eligible for BGS)',
      zh: '覆盖第一学年全额、半额或部分学费（二年级起可申北京市政府奖学金）',
    },
    accommodation: 'none',
    deadline2027: '2027-02-28',
    cycleWindowHint: {
      en: '2027 verified R2: Nov 21, 2026 – Feb 28, 2027 (R1 closed Nov 20, 2026 for Design/Arts)',
      zh: '2027 官方核实二轮：2026-11-21 至 2027-02-28（设计/美术一轮 11-20 已截止）',
    },
    degreeScope: { en: 'Bachelor (Incoming Freshmen)', zh: '本科（国际新生）' },
    nationalityScope: {
      en: 'Non-Chinese citizens applying via international.join-tsinghua.edu.cn',
      zh: '通过清华大学国际本科网申系统报名的非中国籍新生',
    },
    officialSourceUrl: 'https://international.join-tsinghua.edu.cn/',
    missingFieldsNote: {
      en: 'Does not include monthly living stipend; renewal/BGS evaluated annually from Year 2',
      zh: '不含月度生活费；二年级起按学业表现参评后续奖学金',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-c9-tsinghua-csc-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: tuition, dorm/housing allowance, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额资助：免学费与住宿、综合医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2-step process; department deadlines vary (Sep – Feb, priority benchmark ~mid-Dec)',
      zh: '两步申请制；各院系截止时间不一（通常 9 月至次年 2 月，优先轮约 12 月中）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC Type B & Type A)', zh: '硕士 / 博士（CSC 高水平及双边）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants admitted/recommended by a Tsinghua department',
      zh: '获清华大学目标院系预录取/推荐的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://yz.tsinghua.edu.cn/en/info/1027/1117.htm',
    missingFieldsNote: {
      en: 'No single university-wide 2027 cutoff; confirm exact deadline in the target department catalog on yz.tsinghua.edu.cn',
      zh: '全校无单一统一截止日，须核对 yz.tsinghua.edu.cn 目标院系招生备注',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-c9-fudan-postgraduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B (Agency 10246) & SGS full/partial packages per Fudan ISO guide',
      zh: '涵盖 CSC Type B（代码 10246）全奖及上海市政府奖学金全额/部分资助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2027 R1 main scholarship window: Nov 5 – Dec 10, 2026 (closed; R2 Mar 1–31, 2027 general admission)',
      zh: '2027 一轮主奖学金窗口 2026-11-05 至 12-10（已截止；二轮 2027-03-01–31 为普通招生）',
    },
    degreeScope: { en: 'Master / Doctorate', zh: '硕士 / 博士研究生' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants via iso.fudan.edu.cn',
      zh: '通过复旦大学留学生办公室系统申报的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://iso.fudan.edu.cn/isoenglish/7650/list.htm',
    missingFieldsNote: {
      en: 'Primary 2027 CSC/SGS window closed Dec 10, 2026; verify whether any Silk Road/school-specific R2 seats remain',
      zh: '2027 主奖学金窗口已于 2026-12-10 关闭；请核查二轮是否含院系专项资助',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-c9-sjtu-postgraduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SJTU Scholarships & SGS (CSC Type B Agency 10248 separate: final Feb 15, 2027)',
      zh: '交大校级与上海市奖资助（CSC Type B 代码 10248 单独终轮 2027-02-15 截止）',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: '2027-03-31',
    cycleWindowHint: {
      en: '2027 verified SJTU/SGS cutoff: Mar 31, 2027 (CSC R1 Dec 15, 2026 · final Feb 15, 2027)',
      zh: '2027 官网核实交大/市奖截止：2027-03-31（CSC 一轮 12-15 · 终轮 2027-02-15）',
    },
    degreeScope: { en: 'Master / Doctorate', zh: '硕士 / 博士研究生' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants via apply.sjtu.edu.cn',
      zh: '通过上海交大留学网申系统申报的非中国籍研究生',
    },
    officialSourceUrl: 'https://global.sjtu.edu.cn/en/study-sjtu/prospective/scholarships/846',
    missingFieldsNote: {
      en: 'Monthly stipend amount depends on award tier (SJTU Fellowship vs tuition waiver vs SGS); verify tier table on portal',
      zh: '月生活费依获评类别（交大资助/学费减免/上海市奖）而异，详见交大官网细则',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-c9-zju-postgraduate-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Zhejiang Gov PG: CNY 30,000/yr (CSC Type B full track closed Dec 31, 2026)',
      zh: '浙江省政府研究生奖学金 ¥30,000/年（CSC Type B 全奖 2026-12-31 截止）',
    },
    accommodation: 'unknown',
    deadline2027: '2027-02-28',
    cycleWindowHint: {
      en: '2027 verified Zhejiang Gov & general PG round: Feb 28, 2027 (ZIBS/special tracks May 31)',
      zh: '2027 官网核实省奖与主轮截止：2027-02-28（ZIBS 等部分专项 5-31）',
    },
    degreeScope: { en: 'Master / Doctorate', zh: '硕士 / 博士研究生' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants via iczu.zju.edu.cn',
      zh: '通过浙江大学国际教育学院系统申报的非中国籍研究生',
    },
    officialSourceUrl: 'https://iczu.zju.edu.cn/admissionsen/',
    missingFieldsNote: {
      en: 'Confirm specific sub-program exception dates (e.g. ZIBS May 31, 2027) and tuition/dorm coverage on ZJU portal',
      zh: 'ZIBS 等特定项目截止日及具体学费住宿覆盖情况请以浙大简章为准',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-c9-ustc-fellowship-pg': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'USTC Fellowship/CAS-ANSO/CSC graduate funding tracks covering tuition, insurance, and stipend tiers',
      zh: '中科大研究生奖学金体系（含校奖/CAS-ANSO/CSC），覆盖学费、保险与分档生活津贴',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Reported 2027 cycle: CSC ~Jan 20 · USTC/CAS-ANSO ~Feb 28 · UG ~Mar 31 (verify on ic.ustc.edu.cn)',
      zh: '公开周期参考：CSC 约 1-20 · 中科大/CAS-ANSO 约 2-28 · 本科约 3-31（待官网复核）',
    },
    degreeScope: { en: 'Master / Doctorate', zh: '硕士 / 博士研究生' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants via USTC Online Application System',
      zh: '通过中国科学技术大学国际学院系统申报的非中国籍研究生',
    },
    officialSourceUrl: 'https://ic.ustc.edu.cn/en/',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff not confirmed directly in .edu.cn snippet (third-party guides cite Feb 28, 2027); verify on ic.ustc.edu.cn',
      zh: '精确 2027 截止日尚未在 .edu.cn 正文直接核实（第三方参考 2027-02-28），请直查官网',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-c9-nju-international-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'NJU institutional/CSC graduate funding tracks; exact non-CSC RMB tier varies by program',
      zh: '南京大学国际学生校级/CSC 资助渠道，非 CSC 分档金额随项目而异',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Verified CSC website cutoff on nju.edu.cn: Mar 17, 2027 (NJU pre-admit step earlier)',
      zh: 'nju.edu.cn 核实 CSC 网申截止：2027-03-17（校内预录取阶段更早）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese degree applicants via nju.17gz.org',
      zh: '通过南京大学国际学生系统申报的非中国籍学历新生',
    },
    officialSourceUrl: 'https://hwxy.nju.edu.cn/English/',
    missingFieldsNote: {
      en: 'Standalone 2027 NJU institutional scholarship closing day not yet confirmed directly on hwxy.nju.edu.cn',
      zh: '2027 南大校级奖学金独立截止日尚未在 hwxy.nju.edu.cn 直接确认',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-c9-hit-international-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'HIT University-level scholarship tiers (separate from CSC Type B Agency 10213)',
      zh: '哈工大校级国际学生奖学金分档资助（与 CSC 代码 10213 分开申报）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Reported 2027 cycle: CSC Type B ~Feb 20 · HIT Scholarship ~Apr 20 · self-funded May 31',
      zh: '周期参考：CSC B 类约 2-20 · 哈工大校奖约 4-20 · 自费截止 5-31',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants via apply.hit.edu.cn (cannot combine multiple scholarships)',
      zh: '通过哈工大系统申报的非中国籍新生（不可同时兼申多项奖学金）',
    },
    officialSourceUrl: 'https://studyathit.hit.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 HIT Scholarship cutoff not confirmed directly in .edu.cn snippet (verify Apr 20, 2027 on studyathit.hit.edu.cn)',
      zh: '2027 校奖精确截止日尚未在 .edu.cn 正文直核（参考 4-20），请核实官网',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985a-bnu-new-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'Full tuition + insurance + CNY 2,000 (UG) / CNY 2,500 (MA) / CNY 3,000 (PhD)/mo',
      zh: '免全额学费 + 综合医保 + 本科 ¥2,000 / 硕士 ¥2,500 / 博士 ¥3,000/月',
    },
    accommodation: 'none',
    insurance: true,
    deadline2027: '2027-03-10',
    cycleWindowHint: {
      en: '2027 verified windows: PG Nov 15, 2026 – Mar 10, 2027 · UG Nov 15, 2026 – Mar 15, 2027',
      zh: '2027 官网核实窗口：研究生 2026-11-15 至 2027-03-10 · 本科至 2027-03-15',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese incoming full-time degree students not holding other funding',
      zh: '未获其他资助的非中国籍全日制学历新生',
    },
    officialSourceUrl: 'https://admission-is.bnu.edu.cn/english/index.html',
    missingFieldsNote: {
      en: 'Mar 10, 2027 is the PG cutoff (UG closes Mar 15, 2027); CSC track may close earlier (~late Jan)',
      zh: '2027-03-10 为研究生截止日（本科 2027-03-15）；CSC 通道截止更早',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985a-ruc-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: tuition, dorm, insurance, CNY 3,000 (MA) / CNY 3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费与宿舍、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-01-15',
    cycleWindowHint: {
      en: '2027 verified mandatory R1 (CSC Type B): Nov 5, 2026 – Jan 15, 2027 (17:00 GMT+8)',
      zh: '2027 官网核实 CSC Type B 必选一轮：2026-11-05 至 2027-01-15（17:00）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC Type B High-Level)', zh: '硕士 / 博士（CSC 高水平研究生）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants submitting dual RUC and CSC applications',
      zh: '须同步完成人大与 CSC 双系统申报的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://iso.ruc.edu.cn/ENGLISH/index.htm',
    missingFieldsNote: {
      en: 'R2 (Feb 15 – Apr 30, 2027) does NOT accept CSC Type B applications; confirm department-specific rules',
      zh: '二轮（2027-02-15 至 04-30）不受理 CSC Type B 申请，请核查院系细则',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985a-whu-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10486): tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额（代码 10486）：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Reported 2027 CSC Type B deadline: ~Feb 25, 2027 (Agency 10486; verify on admission.whu.edu.cn)',
      zh: '公开周期参考：约 2027-02-25 截止（代码 10486；请于官网直核）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC Type B)', zh: '硕士 / 博士（CSC 高水平研究生）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants submitting dual WHU and CSC portals',
      zh: '须同步完成武大与 CSC 双系统申报的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://admission.whu.edu.cn/',
    missingFieldsNote: {
      en: 'Feb 25, 2027 cited by secondary guides; confirm exact 2027 closing time directly on admission.whu.edu.cn',
      zh: '2027-02-25 来自第三方汇总，请在 admission.whu.edu.cn 官网核实精确日期',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985a-hust-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10487): tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额（代码 10487）：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-02-25',
    cycleWindowHint: {
      en: '2027 verified HUST deadline: Feb 25, 2027 (includes online language test & CNY 800 fee)',
      zh: '2027 官网核实截止：2027-02-25（须同步完成语言测试与 ¥800 报名费）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC Type B)', zh: '硕士 / 博士（CSC 高水平研究生）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants applying via admission.hust.edu.cn (Agency 10487)',
      zh: '通过华科系统申报并获提名后填报 CSC 系统的非中国籍研究生',
    },
    officialSourceUrl: 'https://iso.hust.edu.cn/',
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985a-nankai-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10055): tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额（代码 10055）：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-03-10',
    cycleWindowHint: {
      en: '2027 verified Nankai portal cutoff: Mar 10, 2027 (CSC portal late Mar: ~Mar 20–29, 2027)',
      zh: '2027 官网核实南开系统截止：2027-03-10（CSC 系统约 3 月 20–29 日）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC Type B)', zh: '硕士 / 博士（CSC 高水平研究生）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants securing Nankai pre-admission (Agency 10055)',
      zh: '通过南开大学预录取审核的非中国籍硕博申请人（代码 10055）',
    },
    officialSourceUrl: 'https://sie.nankai.edu.cn/sch/list.htm',
    missingFieldsNote: {
      en: 'Mar 10, 2027 is the internal Nankai platform step; confirm exact CSC system closing day per sub-program notice',
      zh: '2027-03-10 为南开校内系统节点，CSC 平台终审日期以具体项目通知为准',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985a-sysu-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: tuition, dorm, insurance, CNY 3,000 (MA) / CNY 3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费与宿舍、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: '2027 guide not yet published on iso.sysu.edu.cn as of Dec 2026 (prior cycle Jan – Apr)',
      zh: '截至 2026-12 中大官网尚未发布 2027 简章（往年窗口为 1–4 月）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC High-Level Graduate)', zh: '硕士 / 博士（CSC 高水平研究生）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants via apply.sysu.edu.cn',
      zh: '通过中山大学国际学生系统申报的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://iso.sysu.edu.cn/',
    missingFieldsNote: {
      en: 'Official 2027 SYSU CSC deadline pending publication on iso.sysu.edu.cn (verify Agency code on current guide)',
      zh: '2027 正式截止日期与受理机构代码待 iso.sysu.edu.cn 新简章公布核对',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985a-scut-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full: tuition, dorm, insurance, CNY 3,000 (MA) / CNY 3,500 (PhD)/mo',
      zh: 'CSC 全额：免学费与宿舍、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-03-31',
    cycleWindowHint: {
      en: '2027 SCUT Prospectus CSC deadline: Mar 31, 2027 (self-funded PG closes Jun 15)',
      zh: '2027 华工简章 CSC 截止：2027-03-31（自费研究生至 6-15）',
    },
    degreeScope: { en: 'Master / Doctorate (CSC High-Level Postgraduate)', zh: '硕士 / 博士（CSC 高水平研究生）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants via sie.scut.edu.cn and campuschina.org',
      zh: '通过华南理工国际教育学院及 CSC 平台申报的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://sie.scut.edu.cn/',
    missingFieldsNote: {
      en: 'Sub-programs such as Youth of Excellence or Bilateral Type A follow separate earlier cutoffs',
      zh: '青年卓越或双边 A 类等专项截止日可能更早，请另行核对简章',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985a-xmu-csc-high-level-postgrad': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10384): tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额（代码 10384）：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-02-20',
    cycleWindowHint: {
      en: '2027 verified window: Dec 1, 2026 – Feb 20, 2027 (Agency 10384; High-Level PG & Silk Road)',
      zh: '2027 官网核实窗口：2026-12-01 至 2027-02-20（代码 10384）',
    },
    degreeScope: { en: 'Master / Doctorate (High-Level PG & Silk Road)', zh: '硕士 / 博士（高水平研究生与丝路）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants submitting CSC and application.xmu.edu.cn portals',
      zh: '须同步完成 CSC 与厦大网申系统申报的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://admissions.xmu.edu.cn/',
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985a-tongji-excellence-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tongji institutional excellence tiers for Fall 2027 Master and Doctoral applicants',
      zh: '同济大学 2027 秋季硕博国际学生卓越奖学金分档资助',
    },
    accommodation: 'unknown',
    deadline2027: '2027-03-20',
    cycleWindowHint: {
      en: '2027 verified PG window: Jan 10 – Mar 20, 2027 (CSC Type B closed Dec 20, 2026; UG SGS Mar 31)',
      zh: '2027 官网核实研究生窗口：2027-01-10 至 03-20（CSC 已于 2026-12-20 截止）',
    },
    degreeScope: { en: 'Master / Doctorate', zh: '硕士 / 博士研究生' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants via study.tongji.edu.cn',
      zh: '通过同济大学留学网申报的非中国籍研究生',
    },
    officialSourceUrl: 'https://study.tongji.edu.cn/',
    missingFieldsNote: {
      en: 'Exact tuition/stipend coverage breakdown per Excellence award class to verify in 2027 Tongji brochure',
      zh: '各等次学费/生活费具体金额请对照 2027 同济奖学金简章附件确认',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985b-seu-president-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Category I: tuition, app/book fees, dorm, ins. + stipend (annual ref CNY 20k–30k+); Cat III partial',
      zh: '一类免学费、报名/教材费、宿舍及医保并含年生活费（参考 ¥2–3 万+）；三类部分资助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-05-30',
    cycleWindowHint: {
      en: '2027 verified SEU window: Nov 2026 – May 30, 2027 (CSC Type B earlier ~Feb 28)',
      zh: '2027 官网核实总窗口：2026-11 至 2027-05-30（CSC Type B 约 2 月底）',
    },
    degreeScope: { en: 'Master / Doctorate (Cat I mainly PhD & top MA; UG batches separate)', zh: '硕士 / 博士（一类主要面向博士与优秀硕士）' },
    nationalityScope: {
      en: 'Non-Chinese applicants via fs.seu.edu.cn (800+ word research proposal required)',
      zh: '通过东南大学在线系统申报的非中国籍申请人（须附 800 词以上研究计划）',
    },
    officialSourceUrl: 'https://cis.seu.edu.cn/',
    missingFieldsNote: {
      en: 'Early batch submission recommended; confirm exact 2027 monthly stipend per category on cis.seu.edu.cn',
      zh: '建议早期批次提交；各等次 2027 精确月生活费以 cis.seu.edu.cn 为准',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985b-npu-president-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Elite/First tiers: full tuition waiver, dorm, and stipend options (lower tiers partial tuition)',
      zh: '卓越/一等奖免学费与宿舍并含生活补助（其余等次部分或全额学费减免）',
    },
    accommodation: 'full',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Reported 2027 rolling batches: PG final ~Apr 30 · UG final ~May 20 (verify on studyat.nwpu.edu.cn)',
      zh: '公开批次参考：研究生终轮约 2027-04-30 · 本科约 2027-05-20（待官网直核）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants via admission.nwpu.edu.cn',
      zh: '通过西北工业大学国际学生系统申报的非中国籍新生',
    },
    officialSourceUrl: 'https://studyat.nwpu.edu.cn/',
    missingFieldsNote: {
      en: 'Batch deadlines (Apr 30 PG / May 20 UG 2027) cited by secondary summaries; confirm directly on studyat.nwpu.edu.cn',
      zh: '各批次日期（研 4-30 / 本 5-20）来源于第三方汇总，请在 studyat.nwpu.edu.cn 直核',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-uni-985b-uestc-new-international-student': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Institutional freshman awards; separate from CSC Type B and YES China tracks',
      zh: '电子科大校级新生奖学金（与 CSC Type B 及青年卓越专项分开）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: '2027 UG Autumn verified: Dec 1, 2026 – Jun 15, 2027 (YES China Mar 25; CSC PG ~Mar 1)',
      zh: '2027 本科秋季核实：2026-12-01 至 2027-06-15（青年卓越 3-25 · CSC 研约 3-1）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants (UG applicants must complete CSCA test before cutoff)',
      zh: '非中国籍申请人（本科新生须在截止前完成 CSCA 测试）',
    },
    officialSourceUrl: 'https://en.uestc.edu.cn/Admissions.htm',
    missingFieldsNote: {
      en: 'Standalone 2027 university scholarship closing day & RMB tier table not separated on en.uestc.edu.cn snippet',
      zh: '校级新生奖学金独立截止日及分档金额需在电子科大官网进一步核实',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-gap-lzu-csc-university-program': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10730): tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额（代码 10730）：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-02-28',
    cycleWindowHint: {
      en: '2027 verified PG scholarship cutoff: Feb 28, 2027 (UG May 15, 2027; general to Jun 30)',
      zh: '2027 官网核实研究生奖学金截止：2027-02-28（本科 5-15；普通招生至 6-30）',
    },
    degreeScope: { en: 'Master / Doctorate (UG scholarship track May 15 with CSCA)', zh: '硕士 / 博士（本科奖学金 5-15 截止，须 CSCA）' },
    nationalityScope: {
      en: 'Non-Chinese applicants via apply.lzu.edu.cn (Agency 10730)',
      zh: '通过兰州大学网申系统申报的非中国籍申请人（代码 10730）',
    },
    officialSourceUrl: 'https://apply.lzu.edu.cn/en/site/login',
    verifiedAt: '2026-12-23',
  },
  'exp-gap-cau-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Type B (Agency 10019) & BGS routes; CSC covers tuition, dorm, ins., CNY 3,000–3,500/mo',
      zh: '涵盖 CSC B 类（代码 10019）及北京市政府奖学金渠道；CSC 含学费住宿医保与生活费',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual window typically Nov/Dec – Feb/Mar (self-funded general tracks to May 31)',
      zh: '常规 CSC 窗口 11–12 月至次年 2–3 月（自费常规招生可延至 5-31）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants (UG CGS requires CSCA score report)',
      zh: '非中国籍申请人（本科 CGS 申请人须提交 CSCA 成绩单）',
    },
    officialSourceUrl: 'https://admissions.cau.edu.cn/en/',
    missingFieldsNote: {
      en: 'Exact 2027 CSC Type B closing day not yet confirmed directly on admissions.cau.edu.cn',
      zh: '2027 CSC Type B 精确截止日尚未在 admissions.cau.edu.cn 官网直接核实',
    },
    verifiedAt: '2026-12-23',
  },
  'exp-gap-ustb-chancellor-dingxin-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'USTB Dingxin / Chancellor Scholarship (PG recommended to prioritize CSC High-Level track)',
      zh: '北科大鼎新/校长奖学金（硕博建议同步优先申报 CSC 高水平研究生项目）',
    },
    accommodation: 'unknown',
    deadline2027: '2027-04-30',
    cycleWindowHint: {
      en: '2027 verified window: Nov 1, 2026 – Apr 30, 2027 (BGS window runs to ~Jun 15, 2027)',
      zh: '2027 官网核实窗口：2026-11-01 至 2027-04-30（北京市奖约至 6-15）',
    },
    degreeScope: { en: 'Bachelor / Master / Doctorate', zh: '本科 / 硕士 / 博士' },
    nationalityScope: {
      en: 'Non-Chinese applicants via onlineapply.ustb.edu.cn',
      zh: '通过北京科技大学国际学生在线系统申报的非中国籍学生',
    },
    officialSourceUrl: 'https://iscen.ustb.edu.cn/',
    missingFieldsNote: {
      en: 'Verify exact monthly stipend figure and accommodation tier by award class in USTB 2027 guide',
      zh: '各等次具体月生活费及住宿标准请对照北科大 2027 奖学金简章核实',
    },
    verifiedAt: '2026-12-23',
  },
  'gap-sch-mew-nss-dut-csc-high-level': {
    tuition: 'full',
    stipendCnyPerMonth: 3500,
    stipendRangeNote: {
      en: 'CSC Full (Agency 10141): tuition, dorm, insurance, CNY 3,000 (MA) / 3,500 (PhD)/mo',
      zh: 'CSC 全额（代码 10141）：免学费住宿、医保及硕士 ¥3,000 / 博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-02-15',
    cycleWindowHint: {
      en: '2027 verified window: Nov 1, 2026 – Feb 15, 2027 (20:00 Beijing Time, Agency 10141)',
      zh: '2027 官网核实窗口：2026-11-01 至 2027-02-15（北京时间 20:00，代码 10141）',
    },
    degreeScope: { en: 'Master / Doctorate (High-Level PG & Silk Road)', zh: '硕士 / 博士（高水平研究生与丝路）' },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants submitting both campuschina.org and iso.dlut.edu.cn',
      zh: '须同步完成 CSC 与大连理工网申系统的非中国籍硕博申请人',
    },
    officialSourceUrl: 'https://sie.dlut.edu.cn/English/Scholarship1/CSC_Scholarship/Chinese_University_Program.htm',
    verifiedAt: '2026-12-23',
  },
}
