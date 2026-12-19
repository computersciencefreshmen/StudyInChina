import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  'exp-gap-polyu-entry-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition waiver + up to HK$70,000/yr living allowance (for top non-local merit awards)',
      zh: '全额或部分学费减免，优秀获奖者另可获最高每年港币 70,000 元生活津贴',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Rolling merit assessment alongside PolyU eAdmission rounds (autumn – spring)',
      zh: '随香港理工大学 eAdmission 录取批次滚动评审（秋至春季）',
    },
    degreeScope: {
      en: 'Undergraduate (international/non-local entrants)',
      zh: '本科（非本地及国际新生）',
    },
    nationalityScope: {
      en: 'Non-local / international applicants presenting IB, GCE A-Level, or equivalent credentials',
      zh: '持 IB、GCE A-Level 或同等国际学历的非本地及国际申请者',
    },
    officialSourceUrl: 'https://www.polyu.edu.hk/',
    missingFieldsNote: {
      en: 'Monetary living allowance is denominated in HKD (not CNY); exact 2027 cutoff & hostel/insurance terms depend on offer tier.',
      zh: '生活津贴以港币发放（非人民币）；2027 年精确截止日期、宿舍与医保安排以正式录取通知书为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-cityuhk-entrance-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Top tier: full tuition + up to HK$60,000/yr living allowance; Full/Half Tuition tiers also offered',
      zh: '顶尖档：全额学费减免 + 每年最高港币 60,000 元生活津贴；另设全额及半额学费档',
    },
    accommodation: 'partial',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Automatic evaluation upon CityUHK non-local undergraduate admission application (Nov – Mar)',
      zh: '随城大非本地本科入学申请自动评审（通常 11 月至次年 3 月）',
    },
    degreeScope: {
      en: 'Bachelor (full-time UGC-funded undergraduate programs)',
      zh: '本科（全日制教资会资助学士学位课程）',
    },
    nationalityScope: {
      en: 'International / non-local students admitted via international qualifications',
      zh: '凭国际学历入读的国际及非本地新生',
    },
    officialSourceUrl: 'https://www.cityu.edu.hk/admo/',
    missingFieldsNote: {
      en: 'Stipend is denominated in HKD (up to HK$60,000/yr covers hall & partial living costs); exact 2027 intake cutoff varies by round.',
      zh: '生活补助以港币发放（最高 HK$60,000/年，用于住宿及部分生活费）；2027 各轮次截止日期以城大招生网为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-hkbu-admission-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'UG: full/half tuition waivers; Business IPS PG: full tuition + HK$100,000 living allowance',
      zh: '本科设全免或半免学费；商学院国际研究生奖学金含全额学费及 HK$100,000 生活津贴',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Automatic consideration upon HKBU admission submission (main rounds Nov – Apr)',
      zh: '提交浸大入学申请时自动纳入评审（主要轮次为 11 月至次年 4 月）',
    },
    degreeScope: {
      en: 'Undergraduate & selected Taught Postgraduate programs',
      zh: '本科及部分授课型硕士项目',
    },
    nationalityScope: {
      en: 'Non-local / international students (IPS prioritizes non-Greater China nationalities)',
      zh: '非本地及国际申请者（商学院 IPS 面向大中华区以外国籍）',
    },
    officialSourceUrl: 'https://admissions.hkbu.edu.hk/',
    missingFieldsNote: {
      en: 'Award figures are in HKD; 2027 round closing dates and renewal GPA thresholds vary by faculty.',
      zh: '奖学金额度以港币计价；2027 年各学院轮次截止时间及续期绩点要求以官网为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-um-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Master Type A: 100% tuition + dorm + MOP 4,000/mo TAship; PhD UMPS: MOP 20,000/mo',
      zh: '硕士 A 类：全免学费 + 宿舍 + 每月 4,000 澳门元助教津贴；博士 UMPS：每月 20,000 澳门元',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Automatic review for Master ISS; PhD UMPS rounds typically open Aug – Feb/Mar',
      zh: '硕士国际生奖学金免单独申报随录取评审；博士 UMPS 通常每年 8 月至次年 2–3 月开放',
    },
    degreeScope: {
      en: 'Master & Doctorate (ISS Type A/B/C and UM PhD Scholarship)',
      zh: '硕士及博士（国际生奖学金 A/B/C 类及澳大博士奖学金）',
    },
    nationalityScope: {
      en: 'Master ISS: valid foreign passport holders (priority outside Greater China); PhD: all nationalities',
      zh: '硕士 ISS 面向持有效外国护照者；博士 UMPS 不限国籍择优授予',
    },
    officialSourceUrl: 'https://grs.um.edu.mo/',
    missingFieldsNote: {
      en: 'Stipends are denominated in MOP (Macau Pataca); exact 2027 round cutoffs and medical coverage depend on track.',
      zh: '津贴以澳门元（MOP）发放；2027 精确批次截止时间及医保安排以澳大研究生院简章为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-nwafu-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full tier: tuition + dorm + insurance + CSC-benchmark stipend (¥3,000/mo Master, ¥3,500/mo PhD); Partial tiers also offered',
      zh: '全额档含免学费、住宿、医保及参考 CSC 标准生活费（硕士 ¥3,000/月、博士 ¥3,500/月）；另设部分资助档',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring intake window (typically Dec – Apr) via NWAFU International College',
      zh: '年度春季申报窗口（通常 12 月至次年 4 月）通过西北农林科技大学国际学院申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens in good health meeting NWAFU academic and language entry rules',
      zh: '身心健康且符合西北农林科技大学学历与语言录取标准的非中国籍公民',
    },
    officialSourceUrl: 'https://gjs.nwafu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date and bachelor-level monthly stipend tier to confirm on gjs.nwafu.edu.cn.',
      zh: '2027 年具体申报截止日期及本科生档位生活补助标准以 gjs.nwafu.edu.cn 当年简章为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-lzu-csc-university-program': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full tuition + free dorm + insurance + ¥3,000/mo (Master) / ¥3,500/mo (PhD)',
      zh: '免学费 + 校内宿舍 + 综合医保 + 生活费（硕士 ¥3,000/月、博士 ¥3,500/月）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC Type B High-Level Postgraduate window (typically Nov – Mar)',
      zh: 'CSC 国家留学基金委高水平研究生项目年度窗口（通常 11 月至次年 3 月）',
    },
    degreeScope: {
      en: 'Master & Doctorate (CSC Type B University Program)',
      zh: '硕士及博士（CSC B 类高校研究生项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CSC age and academic eligibility criteria',
      zh: '符合中国政府奖学金年龄与学历要求的非中国籍公民',
    },
    officialSourceUrl: 'https://apply.lzu.edu.cn/en/site/login',
    missingFieldsNote: {
      en: 'Exact 2027 LZU CSC Type B submission deadline to confirm on SICE / apply.lzu.edu.cn.',
      zh: '2027 年兰州大学 CSC B 类网申精确截止日请以国际文化交流学院官网通知为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-cau-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'CSC full coverage: tuition + dorm + insurance + ¥3,000/mo (Master) / ¥3,500/mo (PhD); BGS tuition tiers also hosted',
      zh: 'CSC 全额含免学费、宿舍、医保及 ¥3,000/月（硕士）/ ¥3,500/月（博士）；校内亦承办北京市政府奖学金',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual cycle typically Jan – Mar for CSC (Agency 10019) and spring for Beijing Gov Scholarship',
      zh: 'CSC（机构代码 10019）通常 1–3 月申报，北京市政府奖学金于春季同期评审',
    },
    degreeScope: {
      en: 'Master & Doctorate (plus Beijing Gov tiers for eligible degree students)',
      zh: '硕士及博士（北京市政府奖学金另涵盖符合条件学历生）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying through CAU international admissions',
      zh: '通过中国农业大学国际学生招生系统申报的非中国籍申请者',
    },
    officialSourceUrl: 'https://admissions.cau.edu.cn/en/',
    missingFieldsNote: {
      en: 'Exact 2027 CAU portal cutoff dates vary between CSC Type B and Beijing Government tracks.',
      zh: '2027 年 CSC 高水平研究生与北京市政府奖学金具体截止日期以农大招生网当年公告为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-neu-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full gov tracks: tuition + dorm + insurance + ¥2,500 (UG) / ¥3,000 (Master) / ¥3,500 (PhD) per month',
      zh: '全额资助含免学费、宿舍、医保及生活费：本科 ¥2,500/月、硕士 ¥3,000/月、博士 ¥3,500/月',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual cycle via NEU SIE (CSC Agency 10145 & Liaoning Provincial Gov tracks, Nov – Apr)',
      zh: '通过东北大学国际教育学院申报（CSC 代码 10145 及辽宁省政府奖学金，通常 11 月至次年 4 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting NEU academic and language entry rules',
      zh: '符合东北大学学历与语言录取要求的非中国籍公民',
    },
    officialSourceUrl: 'https://www.sie.neu.edu.cn/ieenglish/',
    missingFieldsNote: {
      en: 'Exact 2027 closing dates differ between CSC Type B and Liaoning Provincial tracks; verify on sie.neu.edu.cn.',
      zh: '2027 年 CSC 与辽宁省政府奖学金截止时间不同，请以东北大学国际教育学院最新简章为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-muc-csc-university-program': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full tuition + dorm + ¥800/yr insurance + ¥3,000/mo (Master) / ¥3,500/mo (PhD)',
      zh: '免学费 + 校内宿舍 + 综合医保（¥800/年）+ 生活费（硕士 ¥3,000/月、博士 ¥3,500/月）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual cycle typically Jan – Mar via MUC (CSC Agency 10052) and lxs.muc.edu.cn',
      zh: '年度申报通常为 1–3 月，需同时通过 CSC（代码 10052）及民大系统提交',
    },
    degreeScope: {
      en: 'Master & Doctorate (CSC High-Level Postgraduate & YES China tracks)',
      zh: '硕士及博士（含高水平研究生项目及青年卓越奖学金项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens in good health meeting CSC age and academic limits',
      zh: '符合 CSC 年龄、学历与健康条件的非中国籍公民',
    },
    officialSourceUrl: 'https://cie.muc.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 MUC CSC Type B and YES China deadlines to confirm on cie.muc.edu.cn.',
      zh: '2027 年中央民族大学 CSC B 类与卓越青年奖学金精确截止日期以 cie.muc.edu.cn 通知为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-ustb-chancellor-dingxin-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full tier: tuition + dorm + insurance + ¥2,500 (UG) / ¥3,000 (Master) / ¥3,500 (PhD) per month; Partial tiers also offered',
      zh: '全额档：免学费、住宿、医保 + 生活费（本科 ¥2,500/月、硕士 ¥3,000/月、博士 ¥3,500/月）；另设部分资助档',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical annual window: Nov 1 – Apr 30 via onlineapply.ustb.edu.cn',
      zh: '常规年度申请窗口为 11 月 1 日至次年 4 月 30 日（onlineapply.ustb.edu.cn）',
    },
    degreeScope: {
      en: 'Bachelor (<30) / Master (<40) / Doctorate (<45)',
      zh: '本科（<30 岁）/ 硕士（<40 岁）/ 博士（<45 岁）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens in good health applying to USTB degree programs',
      zh: '身心健康且报考北京科技大学学历项目的非中国籍公民',
    },
    officialSourceUrl: 'https://iscen.ustb.edu.cn/',
    missingFieldsNote: {
      en: 'Confirm 2027 Dingxin / Chancellor Scholarship cutoff and full-vs-partial quota on iscen.ustb.edu.cn.',
      zh: '2027 年度“鼎新”校长奖学金精确截止日及全额/部分名额分配以北科大国际学生中心通知为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-cupb-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 2000,
    stipendRangeNote: {
      en: '1st Class (10 mos/yr): tuition + double dorm + insurance + ¥1,800–2,500 (UG) / ¥2,000 (Master) / ¥2,500 (PhD); 2nd/3rd Class partial',
      zh: '一等奖（按 10 个月发放）：免学费住宿医保 + 本科 ¥1,800–2,500/月、硕士 ¥2,000/月、博士 ¥2,500/月；二三等为部分减免',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring recruitment window via CUPB portal (cie-registration.cup.edu.cn)',
      zh: '每年春季通过中国石油大学（北京）国际学生系统（cie-registration.cup.edu.cn）申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (subject to annual review)',
      zh: '本科 / 硕士 / 博士（须参加年度评审）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens admitted to CUPB degree programs',
      zh: '获中国石油大学（北京）学历项目录取的非中国籍学生',
    },
    officialSourceUrl: 'https://www.cup.edu.cn/overseas/',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date and Class 1–3 allocation quotas to confirm on www.cup.edu.cn/overseas/.',
      zh: '2027 年申请截止日期及一二三等奖学金具体名额以官网最新招生简章为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-dhu-shanghai-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Type A Full: tuition + dorm + insurance + ¥2,500 (UG) / ¥3,000 (Master) / ¥3,500 (PhD); Type B: tuition + insurance',
      zh: 'A 类全额：免学费住宿医保 + 本科 ¥2,500/月、硕士 ¥3,000/月、博士 ¥3,500/月；B 类含免学费与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual cycle typically Jan – Apr for Shanghai Government Scholarship at Donghua University',
      zh: '东华大学上海市政府奖学金常规申报期为每年 1 月至 4 月',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying for degree study at Donghua University',
      zh: '申请东华大学学历项目的非中国籍公民',
    },
    officialSourceUrl: 'https://english.dhu.edu.cn/admissions/list.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 DHU Type A/B closing dates on english.dhu.edu.cn.',
      zh: '2027 年度东华大学 SGS A/B 类具体截止日期请以 english.dhu.edu.cn 公告为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-xjtlu-entry-and-pgrs-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: 5000,
    stipendRangeNote: {
      en: 'UG Entry: up to 50% tuition; PGT: 20%–50% tuition (MRes up to 100%); PhD PGRS Full: 100% tuition + up to ¥5,000/mo',
      zh: '本科入学最高减免 50% 学费；硕士 20%–50%（研究型最高 100%）；博士全额 PGRS 免全部学费并享最高 ¥5,000/月津贴',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Rolling UG/PG rounds (Early Bird UG typically Mar 31); PhD PGRS reviews in fixed annual batches',
      zh: '本硕随入学轮次滚动评审（本科早鸟通常 3 月底）；博士 PGRS 按年度固定批次评审',
    },
    degreeScope: {
      en: 'Bachelor / Master (Taught & MRes) / Doctorate (PGRS)',
      zh: '本科 / 硕士（授课型与研究型）/ 博士（PGRS）',
    },
    nationalityScope: {
      en: 'International and HK/Macao/Taiwan applicants (BRI Friendship PG track for eligible partner countries)',
      zh: '国际及港澳台申请者（另有面向“一带一路”合作国家的硕士奖学金）',
    },
    officialSourceUrl: 'https://www.xjtlu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 Early Bird & PGRS batch cutoffs and GTA duty terms to verify on xjtlu.edu.cn.',
      zh: '2027 年早鸟优惠与博士 PGRS 批次截止日期及助教要求以西浦官网公布为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-cufe-csc-high-level-postgraduate': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full tuition + dorm + insurance + ¥3,000/mo (Master) / ¥3,500/mo (PhD)',
      zh: '免学费 + 校内宿舍 + 综合医保 + 生活费（硕士 ¥3,000/月、博士 ¥3,500/月）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC Type B High-Level Graduate window typically Feb – Apr via CUFE SICE',
      zh: '中央财经大学 CSC 高水平研究生项目常规于每年 2–4 月申报',
    },
    degreeScope: {
      en: 'Master & Doctorate (Economics, Finance, Management, Law)',
      zh: '硕士及博士（经济、金融、管理与法学等学科）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CSC and CUFE admission requirements',
      zh: '符合 CSC 与中央财经大学招生条件的非中国籍公民',
    },
    officialSourceUrl: 'https://sice.cufe.edu.cn/admissions/',
    missingFieldsNote: {
      en: 'Exact 2027 submission deadline and eligible English/Chinese major list to confirm on sice.cufe.edu.cn.',
      zh: '2027 年具体申报截止日期及当年开放专业目录以中财国际文化交流学院通知为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-xidian-huashan-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 1700,
    stipendRangeNote: {
      en: '1st Class: tuition + dorm + ¥1,200 (UG) / ¥1,000–1,700 (Master) / ¥1,200–2,200 (PhD) per mo; 2nd/3rd Class tuition waivers',
      zh: '一等含免学费与住宿及生活费（本科约 ¥1,200/月、硕士 ¥1,000–1,700/月、博士 ¥1,200–2,200/月）；二三等免全额或部分学费',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual autumn intake closing window typically May 30 – Jun 10 via Xidian SIE',
      zh: '秋季入学“华山奖学金”常规截止窗口为每年 5 月底至 6 月 10 日前后',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens not concurrently holding other scholarships (e.g., CSC)',
      zh: '未同时获得中国政府奖学金等其他资助的非中国籍新生',
    },
    officialSourceUrl: 'https://sie.xidian.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 deadline & medical insurance inclusion to verify on sie.xidian.edu.cn.',
      zh: '2027 年精确截止日期及保险是否单独购买以西电国际教育学院最新简章为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-swufe-president-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 1500,
    stipendRangeNote: {
      en: 'Full tier: tuition + dorm + insurance + ~¥1,200–1,500/mo (Master) / ¥1,800+/mo (PhD); Partial tier covers tuition',
      zh: '全额档：免学费、住宿与医保，并提供生活费（硕士约 ¥1,200–1,500/月、博士约 ¥1,800+/月）；部分档免学费',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring cycle via SWUFE College of International Education (swufe.17gz.org)',
      zh: '年度春季评审，通过西南财经大学国际教育学院平台（swufe.17gz.org）申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to SWUFE degree programs',
      zh: '申请西南财经大学学历项目的非中国籍公民',
    },
    officialSourceUrl: 'https://international.swufe.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and monthly stipend tier by degree to confirm on international.swufe.edu.cn.',
      zh: '2027 年精确截止日及各学历层次月补助金额以西南财大国际教育学院当年公告为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-cuc-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'University & Beijing Gov tracks: full or half tuition waiver for one academic year (CSC tracks cover full stipend separately)',
      zh: '校级及北京市政府奖学金档位提供一学年全额或半额学费减免（CSC 轨道另含生活补助）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'New degree applicants evaluated alongside spring admissions; enrolled students reviewed annually',
      zh: '新生随春季入学申请同步评定，在校生按学年参加奖学金评审',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens admitted to Communication University of China',
      zh: '被中国传媒大学学历项目录取的非中国籍学生',
    },
    officialSourceUrl: 'https://icuc.cuc.edu.cn/',
    missingFieldsNote: {
      en: 'Institutional/Beijing Gov tiers cover tuition only (no fixed cash stipend); confirm 2027 dates on icuc.cuc.edu.cn.',
      zh: '校级及北京市奖学金主要为学费减免（不含固定月生活费）；2027 截止日以中传官网为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-zuel-study-in-zuel-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 1500,
    stipendRangeNote: {
      en: 'Category A/Full: tuition + dorm + insurance + ~¥1,500–2,500/mo stipend; lower tiers offer full or partial tuition waivers',
      zh: 'A 类/全额档含免学费、宿舍、医保及约 ¥1,500–2,500/月生活补助；其余档位提供全额或部分学费减免',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual autumn admission cycle typically closing around May via iesmis.zuel.edu.cn',
      zh: '秋季入学“留学中南大”奖学金常规于每年 5 月前后截止（iesmis.zuel.edu.cn）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Freshman & Current Student tracks)',
      zh: '本科 / 硕士 / 博士（含新生奖学金与在校生奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to ZUEL degree programs',
      zh: '报考中南财经政法大学学历项目的非中国籍公民',
    },
    officialSourceUrl: 'https://ies.zuel.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date and Category A–C stipend amounts to confirm on ies.zuel.edu.cn.',
      zh: '2027 年具体申报截止时间及 A/B/C 各档补助标准以中南大国际教育学院当年通知为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-sisu-csc-university-program': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full tuition + double dorm + insurance + ¥3,000/mo (Master) / ¥3,500/mo (PhD)',
      zh: '免学费 + 校内双人间宿舍 + 综合医保 + 生活费（硕士 ¥3,000/月、博士 ¥3,500/月）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC Type B High-Level Postgraduate window via SISU (Agency 10271, Jan – Mar)',
      zh: '每年 1–3 月通过上外及 CSC 系统申报（上外机构代码 10271）',
    },
    degreeScope: {
      en: 'Master (<35) & Doctorate (<40)',
      zh: '硕士（<35 岁）及博士（<40 岁）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting SISU language (HSK/IELTS/TOEFL) and degree rules',
      zh: '符合上外学历及语言成绩（HSK/IELTS/TOEFL）要求的非中国籍公民',
    },
    officialSourceUrl: 'https://www.oisa.shisu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 SISU CSC Type B portal cutoff to confirm on oisa.shisu.edu.cn.',
      zh: '2027 年上海外国语大学 CSC B 类网申截止日请以 oisa.shisu.edu.cn 公示为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-shutcm-shanghai-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'SGS Type A: tuition + dorm + insurance + ¥2,500 (UG) / ¥3,000 (Master) / ¥3,500 (PhD); Type B: tuition + insurance',
      zh: 'SGS A 类全额含免学费住宿医保及生活费（本科 ¥2,500/月、硕士 ¥3,000/月、博士 ¥3,500/月）；B 类含免学费与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring cycle via Study in Shanghai & apply.shutcm.edu.cn',
      zh: '每年春季通过“留学上海”及上海中医药大学系统（apply.shutcm.edu.cn）双轨申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (TCM, Chinese Medicine, Nursing, Health)',
      zh: '本科 / 硕士 / 博士（中医、中药、护理与健康科学）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to SHUTCM degree programs',
      zh: '申请上海中医药大学学历项目的非中国籍学生',
    },
    officialSourceUrl: 'https://iec.shutcm.edu.cn/en/',
    missingFieldsNote: {
      en: 'Exact 2027 SGS closing date and internal postgraduate degree stipend (¥4,000–8,000/yr) rules to verify on iec.shutcm.edu.cn.',
      zh: '2027 年 SGS 截止日期及校内研究生生活补助（¥4,000–8,000/年）细节以国际教育学院简章为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-njfu-freshmen-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 1000,
    stipendRangeNote: {
      en: '1st year: tuition waiver (all levels) + dorm & ¥1,000/mo (Master) or ¥1,500/mo (PhD) for 10 mos/yr; UG tuition-only',
      zh: '首学年免学费；硕士另含宿舍及 ¥1,000/月（发 10 个月）、博士含宿舍及 ¥1,500/月（发 10 个月）；本科仅免学费',
    },
    accommodation: 'full',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual incoming freshman cycle via NJFU College of International Education (iec.njfu.edu.cn)',
      zh: '每年新生入学季通过南京林业大学国际教育学院（iec.njfu.edu.cn）申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (1-yr freshman award; renewable via merit review)',
      zh: '本科 / 硕士 / 博士（首学年资助，后续学年可参评在校生学业奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming degree students admitted to Nanjing Forestry University',
      zh: '获南京林业大学学历项目录取的非中国籍新生',
    },
    officialSourceUrl: 'https://iec.njfu.edu.cn/',
    missingFieldsNote: {
      en: 'Students cover ¥600/yr medical insurance; exact 2027 NJFUS deadline to confirm on iec.njfu.edu.cn.',
      zh: '获奖学生须自理 ¥600/年综合医疗保险；2027 年申报截止日期以官网当年通知为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-shnu-shanghai-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'SGS Class A: tuition + dorm + insurance + monthly stipend (¥2,500 UG / ¥3,000 Master / ¥3,500 PhD); Class B: tuition + insurance',
      zh: 'SGS A 类含免学费住宿医保及生活费（本科 ¥2,500/月、硕士 ¥3,000/月、博士 ¥3,500/月）；B 类含免学费与医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring cycle via Study in Shanghai & apply.shnu.edu.cn (typically Feb – Apr)',
      zh: '每年 2–4 月通过“留学上海”平台及上师大系统（apply.shnu.edu.cn）同步申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying for SHNU degree programs',
      zh: '报考上海师范大学学历项目的非中国籍申请者',
    },
    officialSourceUrl: 'https://iao.shnu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 SHNU SGS Class A/B deadline and ICCS entrance award quotas to confirm on iao.shnu.edu.cn.',
      zh: '2027 年上师大 SGS A/B 类具体截止日期及对外汉语学院入学奖名额以 iao.shnu.edu.cn 为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-ahu-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 1500,
    stipendRangeNote: {
      en: 'Tuition waiver (¥15k UG / ¥18k Master / ¥24k PhD/yr) + ¥1,000 (UG) / ¥1,500 (Master) / ¥2,000 (PhD) per mo',
      zh: '免学费（本科 ¥1.5 万、硕士 ¥1.8 万、博士 ¥2.4 万/年）+ 月生活费（本科 ¥1,000、硕士 ¥1,500、博士 ¥2,000）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual notices typically published around March via Anhui University SIE (sie.ahu.edu.cn)',
      zh: '安徽大学国际教育学院通常于每年 3 月发布年度奖学金申报通知（sie.ahu.edu.cn）',
    },
    degreeScope: {
      en: 'Bachelor (<25, up to 4 yrs) / Master (<40, up to 3 yrs) / Doctorate (<45, up to 3 yrs)',
      zh: '本科（<25 岁，最长 4 年）/ 硕士（<40 岁，最长 3 年）/ 博士（<45 岁，最长 3 年）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens in good health not concurrently holding other scholarships',
      zh: '身心健康且未兼得其他奖学金的非中国籍申请者',
    },
    officialSourceUrl: 'https://sie.ahu.edu.cn/',
    missingFieldsNote: {
      en: 'Confirm 2027 application cutoff and dorm/insurance arrangements on sie.ahu.edu.cn.',
      zh: '2027 年申报截止日及校内住宿、医疗保险具体安排以安大国际教育学院简章为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-gzu-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 1000,
    stipendRangeNote: {
      en: 'Institutional / Guizhou Gov tiers cover tuition + dorm; top provincial/ASEAN tracks add ~¥1,000/mo stipend',
      zh: '贵州大学奖学金及省政府奖学金涵盖免学费与校内住宿；省级东盟专项等高档位另提供约 ¥1,000/月生活补助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring cycle via Guizhou University College of International Education (cie.gzu.edu.cn)',
      zh: '每年春季通过贵州大学国际教育学院（cie.gzu.edu.cn）统一申报评审',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens applying to Guizhou University degree programs (ASEAN tracks target ASEAN nationals)',
      zh: '申请贵州大学学历项目的非中国籍公民（东盟专项面向东盟国家生源）',
    },
    officialSourceUrl: 'https://cie.gzu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 deadline and degree-level monthly stipend breakdown to verify on cie.gzu.edu.cn.',
      zh: '2027 年具体截止日期及各学历档位补助细则以贵州大学国际教育学院最新简章为准。',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-gap-hkust-gz-postgraduate-studentship': {
    tuition: 'partial',
    stipendCnyPerMonth: 15000,
    stipendRangeNote: {
      en: 'PhD: ¥15,000/mo (up to 4 yrs); MPhil: ¥10,000/mo (up to 2 yrs); subsidized RPg tuition ¥40k–60k/yr (vs ¥150k self-funded)',
      zh: '博士 ¥15,000/月（最长 4 年）；研究型硕士 MPhil ¥10,000/月（最长 2 年）；享受研究型优惠学费（¥4–6 万/年）',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Rolling research postgraduate admission rounds (typically Sep – Jun for Fall intake)',
      zh: '随香港科技大学（广州）研究型硕博招生批次滚动评审（通常每年 9 月至次年 6 月）',
    },
    degreeScope: {
      en: 'MPhil (2 yrs) & PhD (4 yrs) Research Postgraduate programs',
      zh: 'MPhil 研究型硕士（2 年）及 PhD 博士（4 年）项目',
    },
    nationalityScope: {
      en: 'Merit-based for international and domestic full-time RPg admits fulfilling GTA duties',
      zh: '面向获港科大（广州）全日制研究型研究生录取并承担助教职责的海内外优秀学生',
    },
    officialSourceUrl: 'https://www.hkust-gz.edu.cn/',
    missingFieldsNote: {
      en: 'Note: PGS provides a living stipend alongside reduced RPg tuition (¥60,000/yr from 2027/28) rather than a tuition waiver; dorm & medical plans charged separately.',
      zh: '注：PGS 为高额生活津贴配优惠学费（2027/28 学年起 ¥60,000/年），并非全免学费；宿舍及医保费用另计。',
    },
    verifiedAt: '2026-12-19',
  },
}

export const SHARD_ADDITIONS: Scholarship[] = [
  {
    id: 'exp-gap-polyu-entry-scholarship',
    slug: 'exp-gap-polyu-entry-scholarship',
    name: {
      en: 'The Hong Kong Polytechnic University Entry Scholarship (International)',
      zh: '香港理工大学非本地生入学奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-hong-kong-polytechnic-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.polyu.edu.hk/',
    summary: {
      en: 'Competitive merit-based entry scholarships for international undergraduate entrants at PolyU, offering full or partial tuition waivers and up to HK$70,000 per year in living allowances for top awardees.',
      zh: '面向香港理工大学非本地本科新生的择优入学奖学金，涵盖全额或部分学费减免，优秀获奖者另可获最高每年港币 70,000 元生活津贴。',
    },
    eligibility: [
      {
        en: 'Non-local / international applicants admitted to full-time PolyU undergraduate degrees',
        zh: '获香港理工大学全日制本科录取的非本地及国际学生',
      },
      {
        en: 'Evaluated automatically via academic credentials (IB, GCE A-Level, or equivalent) and interview performance',
        zh: '凭国际学术成绩（IB、GCE A-Level 等）及面试表现自动纳入评审',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-cityuhk-entrance-scholarship',
    slug: 'exp-gap-cityuhk-entrance-scholarship',
    name: {
      en: 'City University of Hong Kong Entrance Scholarship for International Students',
      zh: '香港城市大学国际生入学奖学金计划',
    },
    providerType: 'university',
    universityIds: ['uni-city-university-of-hong-kong'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.cityu.edu.hk/admo/',
    summary: {
      en: 'Renewable entrance scholarships for high-achieving international undergraduates at CityUHK, spanning Top (full tuition + up to HK$60,000/yr allowance), Full Tuition, and Half Tuition tiers.',
      zh: '香港城市大学面向优秀国际本科生设立的可续期入学奖学金，设顶尖档（全额学费+最高每年 HK$60,000 补助）、全额学费及半额学费三档。',
    },
    eligibility: [
      {
        en: 'International / non-local applicants admitted to full-time UGC-funded bachelor programs at CityUHK',
        zh: '获香港城市大学全日制教资会资助本科项目录取的国际及非本地学生',
      },
      {
        en: 'No separate application required; renewal requires meeting annual CGPA thresholds',
        zh: '免单独申请，随入学评估自动评定；续期须达到学年最低绩点要求',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-hkbu-admission-scholarship',
    slug: 'exp-gap-hkbu-admission-scholarship',
    name: {
      en: 'Hong Kong Baptist University International Admission Scholarship',
      zh: '香港浸会大学国际生入学奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-hong-kong-baptist-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://admissions.hkbu.edu.hk/',
    summary: {
      en: 'Merit admission awards at HKBU covering full or half tuition for non-local undergraduates, alongside School of Business International Postgraduate Scholarships (full tuition + HK$100,000 allowance).',
      zh: '香港浸会大学面向非本地本科生提供全免或半免学费入学奖学金，商学院并设国际研究生奖学金（全额学费及 HK$100,000 生活津贴）。',
    },
    eligibility: [
      {
        en: 'Non-local / international entrants to HKBU undergraduate or eligible taught postgraduate programs',
        zh: '入读浸大本科或指定授课型硕士项目的非本地及国际新生',
      },
      {
        en: 'Automatic merit review upon admission submission based on academic records and interviews',
        zh: '提交入学申请后依据学业成绩及面试表现自动评审',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-um-international-student-scholarship',
    slug: 'exp-gap-um-international-student-scholarship',
    name: {
      en: 'University of Macau International Student & PhD Scholarship',
      zh: '澳门大学国际学生奖学金及博士奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-university-of-macau'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://grs.um.edu.mo/',
    summary: {
      en: 'University of Macau postgraduate funding spanning Master International Student Scholarships (Type A: 100% tuition, dorm & MOP 4,000/mo TAship; Type B/C waivers) and UM PhD Scholarships (MOP 20,000/mo).',
      zh: '澳门大学研究生奖学金涵盖硕士国际生奖学金（A 类免全额学费与宿舍并享每月 4,000 澳门元助教津贴）及博士生奖学金（每月 20,000 澳门元）。',
    },
    eligibility: [
      {
        en: 'Master ISS: valid foreign passport holders admitted to full-time UM master degrees (automatic review)',
        zh: '硕士国际生奖学金面向持有效外国护照的全日制硕士新生（免单独申报）',
      },
      {
        en: 'UM PhD Scholarship: open to outstanding doctoral applicants of all nationalities with simultaneous application',
        zh: '澳大博士奖学金面向各国籍优秀博士申请者，随博士网申同步提交',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-nwafu-international-student-scholarship',
    slug: 'exp-gap-nwafu-international-student-scholarship',
    name: {
      en: 'Northwest A&F University International Student Scholarship',
      zh: '西北农林科技大学来华留学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-northwest-a-and-f-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://gjs.nwafu.edu.cn/',
    summary: {
      en: 'Institutional scholarship at Project 985 Northwest A&F University offering Full (tuition, dorm, medical insurance & CSC-level monthly stipend) and Partial (1st/2nd Class tuition/dorm) support across Bachelor, Master, and PhD degrees.',
      zh: '985 高校西北农林科技大学校级来华留学生奖学金，全额档涵盖学费、宿舍、医保及对标 CSC 标准的月生活费，另设部分减免档位，覆盖本硕博学历生。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health applying to NWAFU bachelor, master, or doctoral programs',
        zh: '身心健康且报考西北农林科技大学本硕博项目的非中国籍公民',
      },
      {
        en: 'Priority consideration for agricultural, life, and environmental science degree applicants',
        zh: '优先资助农林、生命科学与环境科学等相关学科优秀申请者',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-lzu-csc-university-program',
    slug: 'exp-gap-lzu-csc-university-program',
    name: {
      en: 'Lanzhou University Chinese Government Scholarship (Type B)',
      zh: '兰州大学中国政府奖学金（高水平研究生项目）',
    },
    providerType: 'csc',
    universityIds: ['uni-lanzhou-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://apply.lzu.edu.cn/en/site/login',
    summary: {
      en: 'Full Chinese Government Scholarship (Type B University Program) hosted at Project 985 Lanzhou University, covering full tuition, dormitory accommodation, comprehensive insurance, and ¥3,000–¥3,500/month stipends.',
      zh: '985 高校兰州大学承办的中国政府奖学金 B 类高水平研究生项目，覆盖全额学费、校内住宿、综合医保及每月 ¥3,000–¥3,500 生活补助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens holding a bachelor degree (for Master) or master degree (for PhD)',
        zh: '持学士学位（申硕士）或硕士学位（申博士）的非中国籍公民',
      },
      {
        en: 'Must apply through both the CSC portal and Lanzhou University SICE admission system',
        zh: '须同步在国家留学基金委系统及兰州大学国际文化交流学院系统提交申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-cau-international-scholarship',
    slug: 'exp-gap-cau-international-scholarship',
    name: {
      en: 'China Agricultural University International Student Scholarship (CSC & BGS)',
      zh: '中国农业大学来华留学生奖学金（CSC 与北京市政府轨道）',
    },
    providerType: 'csc',
    universityIds: ['uni-china-agricultural-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://admissions.cau.edu.cn/en/',
    summary: {
      en: 'Graduate and degree funding at Project 985 China Agricultural University (CSC Agency 10019), providing full tuition waivers, campus housing, medical insurance, and ¥3,000/mo (Master) or ¥3,500/mo (PhD) stipends, alongside Beijing Government tuition awards.',
      zh: '985 高校中国农业大学（CSC 机构代码 10019）来华留学生资助体系，全额 CSC 轨道含学费、住宿、医保及硕士 ¥3,000/月、博士 ¥3,500/月生活费，并设北京市政府学费奖学金。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting CAU degree admission and language proficiency standards',
        zh: '符合中国农业大学学历录取及语言能力要求的非中国籍公民',
      },
      {
        en: 'Dual application required in CSC system (Agency 10019) and apply.cau.edu.cn for CSC Type B',
        zh: '申请 CSC B 类须在 CSC 系统（代码 10019）及 apply.cau.edu.cn 同步申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-neu-international-scholarship',
    slug: 'exp-gap-neu-international-scholarship',
    name: {
      en: 'Northeastern University International Student Scholarship (CSC & Liaoning Gov)',
      zh: '东北大学来华留学生奖学金（CSC 与辽宁省政府轨道）',
    },
    providerType: 'csc',
    universityIds: ['uni-northeastern-university-china'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://www.sie.neu.edu.cn/ieenglish/',
    summary: {
      en: 'Full scholarship programs administered by Project 985 Northeastern University in Shenyang (CSC Agency 10145 and Liaoning Provincial tracks), covering tuition, dormitories, insurance, and ¥2,500–¥3,500/month stipends.',
      zh: '沈阳 985 高校东北大学承办的来华留学生全额奖学金（含 CSC 代码 10145 及辽宁省政府奖学金），涵盖学费、校内住宿、医保及 ¥2,500–¥3,500/月生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to full-time NEU Bachelor, Master, or PhD programs',
        zh: '报考东北大学全日制本科、硕士或博士项目的非中国籍公民',
      },
      {
        en: 'Submit applications to both the relevant government portal and NEU School of International Education',
        zh: '须同步完成政府奖学金平台及东北大学国际教育学院网申',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-muc-csc-university-program',
    slug: 'exp-gap-muc-csc-university-program',
    name: {
      en: 'Minzu University of China Chinese Government Scholarship (Type B & YES China)',
      zh: '中央民族大学中国政府奖学金（高水平研究生及卓越青年项目）',
    },
    providerType: 'csc',
    universityIds: ['uni-minzu-university-of-china'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://cie.muc.edu.cn/',
    summary: {
      en: 'Full postgraduate funding at Project 985 Minzu University of China (CSC Agency 10052), covering tuition, on-campus housing, ¥800/yr medical insurance, and ¥3,000/mo (Master) or ¥3,500/mo (PhD) living stipends.',
      zh: '985 高校中央民族大学（CSC 代码 10052）高水平研究生及青年卓越奖学金项目，全额免除学费并含宿舍、每年 ¥800 综合医保及硕博每月 ¥3,000/¥3,500 生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health meeting CSC degree and age limits',
        zh: '符合中国政府奖学金学历与年龄要求且身心健康的非中国籍公民',
      },
      {
        en: 'Dual application via CSC portal (10052) and lxs.muc.edu.cn',
        zh: '须通过 CSC 系统（机构代码 10052）及民大留学生系统 lxs.muc.edu.cn 双轨申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-ustb-chancellor-dingxin-scholarship',
    slug: 'exp-gap-ustb-chancellor-dingxin-scholarship',
    name: {
      en: 'USTB Chancellor (Dingxin) International Student Scholarship',
      zh: '北京科技大学“鼎新”校长来华留学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-university-of-science-and-technology-beijing'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://iscen.ustb.edu.cn/',
    summary: {
      en: 'Flagship institutional scholarship at USTB awarding Full (tuition, dorm, medical insurance & ¥2,500–¥3,500/mo stipend) and Partial support across undergraduate, master, and doctoral degrees.',
      zh: '北京科技大学校级旗舰奖学金（“鼎新”校长奖学金），设全额与部分资助档，全额涵盖学费、校内住宿、医保及本科 ¥2,500/硕士 ¥3,000/博士 ¥3,500 月生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health: UG (<30), Master (<40), PhD (<45)',
        zh: '身心健康的非中国籍公民：本科 30 岁以下、硕士 40 岁以下、博士 45 岁以下',
      },
      {
        en: 'Select Dingxin / Chancellor Scholarship on onlineapply.ustb.edu.cn during Nov–Apr window; subject to annual review',
        zh: '通常于 11 月至次年 4 月在 onlineapply.ustb.edu.cn 勾选申报，须参加年度评审',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-cupb-international-student-scholarship',
    slug: 'exp-gap-cupb-international-student-scholarship',
    name: {
      en: 'China University of Petroleum (Beijing) International Student Scholarship',
      zh: '中国石油大学（北京）来华留学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-china-university-of-petroleum-beijing'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 2000,
    },
    deadline: null,
    applicationUrl: 'https://www.cup.edu.cn/overseas/',
    summary: {
      en: 'CUPB institutional scholarship with First Class (full tuition, double dorm, insurance & ¥1,800–¥2,500/mo for 10 mos/yr), Second Class (tuition + dorm + insurance), and Third Class (dorm + insurance) tiers.',
      zh: '中国石油大学（北京）校级来华留学生奖学金，一等含免学费、双人间住宿、医保及每年 10 个月 ¥1,800–¥2,500/月补助，二三等提供学费或住宿减免。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to CUPB Bachelor, Master, or PhD programs via cie-registration.cup.edu.cn',
        zh: '通过 cie-registration.cup.edu.cn 申请并获中石大（北京）本硕博录取的非中国籍学生',
      },
      {
        en: 'Subject to strict annual academic assessment for scholarship continuation',
        zh: '须通过年度学业评审方可继续享有次学年奖学金资助',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-dhu-shanghai-government-scholarship',
    slug: 'exp-gap-dhu-shanghai-government-scholarship',
    name: {
      en: 'Donghua University Shanghai Government Scholarship (SGS Type A & B)',
      zh: '东华大学上海市政府奖学金（A/B 类）',
    },
    providerType: 'city',
    universityIds: ['uni-donghua-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://english.dhu.edu.cn/admissions/list.htm',
    summary: {
      en: 'Shanghai Municipal Government Scholarship hosted at Double First-Class Donghua University: Type A covers full tuition, dorm, insurance, and ¥2,500–¥3,500/mo stipends; Type B covers tuition and insurance.',
      zh: '双一流高校东华大学承办的上海市政府奖学金：A 类全额含学费、住宿、医保及 ¥2,500–¥3,500/月生活费，B 类含全额学费与综合医保。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying for Bachelor, Master, or Doctoral study at Donghua University',
        zh: '申请东华大学本科、硕士或博士学历项目的非中国籍公民',
      },
      {
        en: 'Must meet academic merit and language proficiency criteria for the chosen medium of instruction',
        zh: '须符合所选授课语言及学业成绩门槛，按年度通知窗口申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-xjtlu-entry-and-pgrs-scholarship',
    slug: 'exp-gap-xjtlu-entry-and-pgrs-scholarship',
    name: {
      en: 'Xi’an Jiaotong-Liverpool University Entry & Postgraduate Research Scholarship',
      zh: '西交利物浦大学入学奖学金及博士研究奖学金（PGRS）',
    },
    providerType: 'university',
    universityIds: ['uni-xian-jiaotong-liverpool-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: 5000,
    },
    deadline: null,
    applicationUrl: 'https://www.xjtlu.edu.cn/',
    summary: {
      en: 'XJTLU merit funding across all degrees: up to 50% UG tuition reduction, 20%–50% PGT waivers (up to 100% MRes), and full PhD PGRS awards covering 100% tuition (¥99,000/yr) plus up to ¥5,000/month stipend.',
      zh: '西交利物浦大学本硕博奖学金体系：本科最高减免 50% 学费，硕士减免 20%–50%（MRes 最高 100%），博士全额 PGRS 免全额学费并享最高 ¥5,000/月生活津贴。',
    },
    eligibility: [
      {
        en: 'International and HK/Macao/Taiwan degree applicants (must select scholarship option during online application)',
        zh: '国际及港澳台学历申请者（须在网申系统内勾选并提交奖学金申请材料）',
      },
      {
        en: 'Full PhD PGRS recipients undertake designated Teaching or Research Assistant duties',
        zh: '全额博士 PGRS 获奖者须承担相应助教或助研工作职责',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-cufe-csc-high-level-postgraduate',
    slug: 'exp-gap-cufe-csc-high-level-postgraduate',
    name: {
      en: 'Central University of Finance and Economics CSC High-Level Postgraduate Scholarship',
      zh: '中央财经大学中国政府奖学金（高水平研究生项目）',
    },
    providerType: 'csc',
    universityIds: ['uni-central-university-of-finance-and-economics'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://sice.cufe.edu.cn/admissions/',
    summary: {
      en: 'Full CSC Type B postgraduate scholarship at Double First-Class CUFE in Beijing, covering full tuition, campus dormitory accommodation, medical insurance, and ¥3,000/month (Master) or ¥3,500/month (PhD) living stipends.',
      zh: '双一流高校中央财经大学承办的 CSC B 类高水平研究生项目，覆盖全额学费、校内住宿、综合医保及硕士 ¥3,000/月、博士 ¥3,500/月生活补助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting CSC postgraduate age and academic qualifications',
        zh: '符合 CSC 研究生项目年龄与学历要求的非中国籍公民',
      },
      {
        en: 'Apply via both CSC portal and CUFE School of International Cultural Exchange (SICE)',
        zh: '须同时通过 CSC 系统及中央财经大学国际文化交流学院完成申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-xidian-huashan-scholarship',
    slug: 'exp-gap-xidian-huashan-scholarship',
    name: {
      en: 'Xidian University Huashan Scholarship for International Students',
      zh: '西安电子科技大学“华山奖学金”',
    },
    providerType: 'university',
    universityIds: ['uni-xidian-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: 'unknown',
      stipendCnyPerMonth: 1700,
    },
    deadline: null,
    applicationUrl: 'https://sie.xidian.edu.cn/',
    summary: {
      en: 'Institutional scholarship at Double First-Class Xidian University: First Class covers tuition, dorm, and ¥1,000–¥2,200/month stipends across UG/Master/PhD; Second and Third Classes cover full or partial tuition.',
      zh: '双一流高校西安电子科技大学校级“华山奖学金”：一等含免学费、校内住宿及 ¥1,000–¥2,200/月生活费，二三等提供全额或部分学费减免。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health not concurrently receiving CSC or other scholarships',
        zh: '身心健康且未同时享受中国政府奖学金等其他资助的非中国籍申请者',
      },
      {
        en: 'Language proficiency required: HSK 4+ (Chinese-taught) or IELTS 6.0+/TOEFL 80+ (English-taught)',
        zh: '须达对应授课语言要求（中文授课通常 HSK 4 及以上，英文授课雅思 6.0/托福 80 及以上）',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-swufe-president-international-scholarship',
    slug: 'exp-gap-swufe-president-international-scholarship',
    name: {
      en: 'Southwestern University of Finance and Economics International Student Scholarship',
      zh: '西南财经大学来华留学生奖学金（含校长奖学金）',
    },
    providerType: 'university',
    universityIds: ['uni-southwestern-university-of-finance-and-economics'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 1500,
    },
    deadline: null,
    applicationUrl: 'https://international.swufe.edu.cn/',
    summary: {
      en: 'SWUFE institutional and Belt & Road scholarships in Chengdu offering Full (tuition, dorm, medical insurance & ~¥1,200–¥1,800+/mo stipend) and Partial (tuition-only) tiers for degree applicants.',
      zh: '双一流高校西南财经大学校级来华留学生奖学金（含校长及“一带一路”专项），全额档覆盖学费、宿舍、医保及约 ¥1,200–¥1,800+/月补助，部分档免学费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to full-time SWUFE Bachelor, Master, or PhD programs via swufe.17gz.org',
        zh: '通过 swufe.17gz.org 报考西南财经大学全日制本硕博学历项目的非中国籍公民',
      },
      {
        en: 'Continuation requires passing the annual university scholarship review',
        zh: '须通过学校年度奖学金评审方可续享次学年资助',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-cuc-international-student-scholarship',
    slug: 'exp-gap-cuc-international-student-scholarship',
    name: {
      en: 'Communication University of China International Student Scholarship',
      zh: '中国传媒大学来华留学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-communication-university-of-china'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://icuc.cuc.edu.cn/',
    summary: {
      en: 'Institutional and Beijing Municipal tuition awards at Double First-Class Communication University of China, granting full or half tuition waivers for one academic year to outstanding incoming and enrolled degree students.',
      zh: '双一流高校中国传媒大学校级及北京市政府来华留学生奖学金，面向优秀学历新生与在校生提供一学年全额或半额学费减免资助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to or enrolled in CUC Bachelor, Master, or Doctoral programs',
        zh: '被中国传媒大学本科、硕士或博士项目录取或就读的非中国籍学生',
      },
      {
        en: 'Incoming applicants are evaluated automatically upon admission; continuing students apply annually',
        zh: '新生随入学材料自动评审，在校生按学年参加校内评定',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-zuel-study-in-zuel-scholarship',
    slug: 'exp-gap-zuel-study-in-zuel-scholarship',
    name: {
      en: 'Study in ZUEL International Students Scholarship',
      zh: '中南财经政法大学“留学中南大”来华留学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-zhongnan-university-of-economics-and-law'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 1500,
    },
    deadline: null,
    applicationUrl: 'https://ies.zuel.edu.cn/',
    summary: {
      en: 'Institutional scholarship at Double First-Class ZUEL in Wuhan covering Freshman and Current Student tracks, with top tiers providing full tuition, dorm accommodation, medical insurance, and ¥1,500–¥2,500/mo stipends.',
      zh: '双一流高校中南财经政法大学“留学中南大”校级奖学金（含新生与在校生轨道），高档位覆盖全额学费、宿舍、医保及 ¥1,500–¥2,500/月生活补助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to full-time Bachelor, Master, or Doctoral programs at ZUEL',
        zh: '报考中南财经政法大学全日制本硕博学历项目的非中国籍公民',
      },
      {
        en: 'Submit online via ZUEL International Student Service System (iesmis.zuel.edu.cn)',
        zh: '须通过中南财经政法大学国际学生在线服务系统（iesmis.zuel.edu.cn）申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-sisu-csc-university-program',
    slug: 'exp-gap-sisu-csc-university-program',
    name: {
      en: 'Shanghai International Studies University CSC Scholarship (Type B)',
      zh: '上海外国语大学中国政府奖学金（高水平研究生项目）',
    },
    providerType: 'csc',
    universityIds: ['uni-shanghai-international-studies-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://www.oisa.shisu.edu.cn/',
    summary: {
      en: 'Full CSC High-Level Postgraduate Scholarship hosted at Double First-Class SISU (Agency 10271), covering full tuition, double-room campus housing, medical insurance, and ¥3,000/mo (Master) or ¥3,500/mo (PhD) stipends.',
      zh: '双一流高校上海外国语大学（CSC 代码 10271）高水平研究生项目，全额覆盖学费、校内双人间住宿、综合医保及硕士 ¥3,000/月、博士 ¥3,500/月生活补助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health: Master applicants (<35) and Doctoral applicants (<40)',
        zh: '身心健康且符合年龄要求（硕士 35 岁以下、博士 40 岁以下）的非中国籍公民',
      },
      {
        en: 'Must meet SISU HSK or IELTS/TOEFL entry requirements and submit dual CSC + SISU applications',
        zh: '须达上外 HSK 或雅思/托福成绩门槛，并在 CSC 与上外系统双轨提交申请',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-shutcm-shanghai-government-scholarship',
    slug: 'exp-gap-shutcm-shanghai-government-scholarship',
    name: {
      en: 'SHUTCM Shanghai Government Scholarship (SGS Type A & B)',
      zh: '上海中医药大学上海市政府奖学金（A/B 类）',
    },
    providerType: 'city',
    universityIds: ['uni-shanghai-university-of-traditional-chinese-medicine'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://iec.shutcm.edu.cn/en/',
    summary: {
      en: 'Shanghai Government Scholarship administered by Double First-Class SHUTCM for TCM and health-science degree applicants: Type A covers full tuition, dorm, insurance & ¥2,500–¥3,500/mo; Type B covers tuition & insurance.',
      zh: '双一流高校上海中医药大学承办的上海市政府奖学金：A 类全额含免学费、宿舍、医保及 ¥2,500–¥3,500/月补助，B 类含免学费与综合医保。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to full-time Bachelor, Master, or PhD programs at SHUTCM',
        zh: '报考上海中医药大学全日制本硕博学历项目的非中国籍公民',
      },
      {
        en: 'Dual application via Study in Shanghai portal and apply.shutcm.edu.cn',
        zh: '须在“留学上海”平台及上海中医药大学网申系统同步申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-njfu-freshmen-scholarship',
    slug: 'exp-gap-njfu-freshmen-scholarship',
    name: {
      en: 'Nanjing Forestry University Scholarship for Incoming Freshmen (NJFUS)',
      zh: '南京林业大学外国留学生新生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-nanjing-forestry-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: false,
      stipendCnyPerMonth: 1000,
    },
    deadline: null,
    applicationUrl: 'https://iec.njfu.edu.cn/',
    summary: {
      en: 'First-year entrance scholarship at Double First-Class Nanjing Forestry University providing full tuition waivers across UG/Master/PhD, plus free dorm and ¥1,000/mo (Master) or ¥1,500/mo (PhD) for 10 months/year.',
      zh: '双一流高校南京林业大学新生入学奖学金，覆盖本硕博首学年全免学费，硕博另含校内宿舍及每年 10 个月 ¥1,000/月（硕士）或 ¥1,500/月（博士）生活津贴。',
    },
    eligibility: [
      {
        en: 'Non-Chinese incoming degree freshmen admitted to Nanjing Forestry University',
        zh: '获南京林业大学学历项目录取的非中国籍新生',
      },
      {
        en: 'Covers first academic year; subsequent years eligible for NJFU Academic Scholarship via merit review',
        zh: '资助期为第一学年，后续学年可凭学业成绩参评南林大在校生学业奖学金',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-shnu-shanghai-government-scholarship',
    slug: 'exp-gap-shnu-shanghai-government-scholarship',
    name: {
      en: 'Shanghai Normal University Shanghai Government Scholarship (Class A & B)',
      zh: '上海师范大学上海市政府奖学金（A/B 类）',
    },
    providerType: 'city',
    universityIds: ['uni-shanghai-normal-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://iao.shnu.edu.cn/',
    summary: {
      en: 'Shanghai Municipal Government Scholarship at Shanghai Normal University across Bachelor, Master, and Doctoral degrees: Class A covers tuition, dorm, insurance & monthly stipend; Class B covers tuition & insurance.',
      zh: '上海师范大学承办的上海市政府外国留学生奖学金，覆盖本硕博学历生：A 类含免学费、宿舍、医保与月生活费，B 类含免学费及医保。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to full-time degree programs at Shanghai Normal University',
        zh: '报考上海师范大学全日制本硕博学历项目的非中国籍公民',
      },
      {
        en: 'Apply concurrently on Study in Shanghai and apply.shnu.edu.cn during the spring cycle',
        zh: '须于春季申请期内在“留学上海”及 apply.shnu.edu.cn 同步递交材料',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-ahu-international-student-scholarship',
    slug: 'exp-gap-ahu-international-student-scholarship',
    name: {
      en: 'Anhui University Scholarship for International Students',
      zh: '安徽大学来华留学生校级奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-anhui-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: false,
      stipendCnyPerMonth: 1500,
    },
    deadline: null,
    applicationUrl: 'https://sie.ahu.edu.cn/',
    summary: {
      en: 'Institutional scholarship at Double First-Class Anhui University waiving full annual tuition (¥15k UG / ¥18k Master / ¥24k PhD) and paying monthly stipends of ¥1,000 (UG), ¥1,500 (Master), or ¥2,000 (PhD).',
      zh: '双一流高校安徽大学校级来华留学生奖学金，免除全额学费（本科 ¥1.5 万、硕士 ¥1.8 万、博士 ¥2.4 万/年）并按月发放 ¥1,000/¥1,500/¥2,000 生活费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health: UG (<25), Master (<40), PhD (<45)',
        zh: '身心健康且符合年龄要求（本科 <25 岁、硕士 <40 岁、博士 <45 岁）的非中国籍公民',
      },
      {
        en: 'Strong academic record and not concurrently holding other scholarships; subject to annual review',
        zh: '学业成绩优良且未兼得其他奖学金，须参加年度考核续期',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-gzu-international-student-scholarship',
    slug: 'exp-gap-gzu-international-student-scholarship',
    name: {
      en: 'Guizhou University & Guizhou Government International Student Scholarship',
      zh: '贵州大学来华留学生奖学金（含贵州省政府东盟专项）',
    },
    providerType: 'university',
    universityIds: ['uni-guizhou-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 1000,
    },
    deadline: null,
    applicationUrl: 'https://cie.gzu.edu.cn/',
    summary: {
      en: 'Institutional and Guizhou Provincial scholarships at Double First-Class Guizhou University covering full/tiered tuition and campus accommodation, with provincial ASEAN/government tracks adding ~¥1,000/month living stipends.',
      zh: '双一流高校贵州大学校级及贵州省政府奖学金，覆盖全额或分档学费与校内住宿，省级及东盟专项另提供约 ¥1,000/月生活补助与医保。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to full-time Bachelor, Master, or PhD programs at Guizhou University',
        zh: '报考贵州大学全日制本硕博学历项目的非中国籍公民',
      },
      {
        en: 'Provincial ASEAN tracks prioritize eligible applicants from ASEAN member states',
        zh: '贵州省政府东盟专项优先面向东盟国家优秀生源开放申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap-hkust-gz-postgraduate-studentship',
    slug: 'exp-gap-hkust-gz-postgraduate-studentship',
    name: {
      en: 'HKUST(GZ) Postgraduate Studentship (MPhil & PhD)',
      zh: '香港科技大学（广州）研究型研究生奖学金（PGS）',
    },
    providerType: 'university',
    universityIds: ['uni-hkust-guangzhou'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: false,
      stipendCnyPerMonth: 15000,
    },
    deadline: null,
    applicationUrl: 'https://www.hkust-gz.edu.cn/',
    summary: {
      en: 'Merit-based research postgraduate studentship at The Hong Kong University of Science and Technology (Guangzhou) providing ¥15,000/month for PhD (up to 4 yrs) or ¥10,000/month for MPhil (up to 2 yrs) alongside reduced RPg tuition.',
      zh: '香港科技大学（广州）面向全日制研究型硕博生设立的 Postgraduate Studentship（PGS），博士每月 ¥15,000（最长 4 年）、MPhil 每月 ¥10,000（最长 2 年），并享优惠学费标准。',
    },
    eligibility: [
      {
        en: 'Full-time MPhil or PhD students admitted to HKUST(GZ) with strong academic merit and English proficiency',
        zh: '获香港科技大学（广州）全日制 MPhil 或 PhD 录取且学术及英语成绩优良的学生',
      },
      {
        en: 'Recipients fulfill Graduate Teaching Assistant (GTA) duties as part of training',
        zh: '获奖生须按培养要求承担研究生助教（GTA）工作',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
]
