import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  'exp-gap2-sues-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SUES Scholarship: full/partial tuition + insurance; SGS Class A adds dorm & monthly stipend (Class B covers tuition + insurance)',
      zh: '校级奖学金含全额/部分学费及医保；上海市政府奖学金 A 类另含住宿及月生活费，B 类含学费及医保',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admission & scholarship window via SUES online portal (typically spring – early summer); annual review required',
      zh: '每年随上海工程技术大学来华留学生网申同步开放（通常春至初夏），须参加年度评审',
    },
    degreeScope: {
      en: 'Bachelor & Master (Chinese-taught and English-taught tracks)',
      zh: '本科及硕士项目（覆盖中文授课及全英文授课项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting SUES degree entry and language rules (HSK 4 >= 180 for SGS tracks)',
      zh: '符合上工程学历录取及语言标准的非中国籍申请者（申报政府奖学金通常需 HSK 4 级 180 分及以上）',
    },
    officialSourceUrl: 'https://infopub.sues.edu.cn/zwhzbx/',
    missingFieldsNote: {
      en: 'Exact 2027 deadline, SGS quota split, and partial-tuition ratios depend on the annual SUES CIE guide.',
      zh: '2027 年精确申报截止日、政府奖学金名额及校级部分减免比例以当年国际教育学院简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-sdju-shanghai-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SGS Class A: tuition + dorm + living stipend + insurance; Class B: tuition + insurance (subject to annual review)',
      zh: '上海市政府奖学金 A 类含学费、住宿、生活费及医保；B 类含学费及综合医保（均须参加年度评审）',
    },
    accommodation: 'partial',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring – summer cycle (typically Mar – Jun) via SDJU portal and Study in Shanghai platform',
      zh: '年度春季至夏季开放申报（通常 3 月至 6 月），须同步通过上电机网申及“留学上海”平台填报',
    },
    degreeScope: {
      en: 'Bachelor & Master (incoming and continuing international degree students)',
      zh: '本科及硕士（来华学历新生及通过年审的在校国际学生）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens in good health meeting SDJU academic and HSK/English entry standards',
      zh: '身心健康且符合上海电机学院学历与语言录取标准的非中国籍公民',
    },
    officialSourceUrl: 'https://ies.sdju.edu.cn/8725/',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and monthly SGS Class A stipend benchmark are published annually by Shanghai Municipal Education Commission and SDJU.',
      zh: '2027 年精确截止日期及 A 类月生活补助标准以当年上海市教委及上海电机学院国际教育学院通知为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-sspu-international-student-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tiered university awards (Class 1/2/3 & Freshman Scholarship) plus SGS Class B tuition/insurance channel',
      zh: '设校级外国留学生奖学金（一/二/三等）、新生奖学金，并可申报上海市政府奖学金 B 类通道',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Freshman awards reviewed with spring/summer admission; continuing student awards assessed each autumn',
      zh: '新生奖学金随春夏季入学申请同步评定，在校生奖学金通常于每年秋季学期开展年度评审公示',
    },
    degreeScope: {
      en: 'Bachelor & Master (incoming freshmen and enrolled international students)',
      zh: '本科及硕士（来华留学新生及在校国际学生）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens admitted to SSPU degree programs with strong academic and attendance records',
      zh: '获上海第二工业大学学历项目录取且学业、考勤表现优良的非中国籍公民',
    },
    officialSourceUrl: 'https://lxs.sspu.edu.cn/zsxx/list.htm',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date and tiered CNY award amounts are announced in SSPU International Students Office annual notices.',
      zh: '2027 年具体申报截止日期及校级各等级具体金额以二工大外国留学生事务办公室当年公告为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-gench-shanghai-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SGS Class A (tuition + dorm + stipend + insurance) and Class B (tuition + insurance) for eligible degree students',
      zh: '上海市政府奖学金 A 类（免学费、宿舍、生活费及医保）与 B 类（免学费及综合医保）',
    },
    accommodation: 'partial',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring – early summer window via Study in Shanghai and Shanghai Jian Qiao University international admissions',
      zh: '年度春季至初夏通过“留学上海”平台及上海建桥学院国际教育招生渠道同步申报',
    },
    degreeScope: {
      en: 'Bachelor (full-time international undergraduate entrants)',
      zh: '本科（全日制国际学历新生）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting Shanghai Jian Qiao University entry and language requirements',
      zh: '符合上海建桥学院入学与语言要求且身心健康的非中国籍公民',
    },
    officialSourceUrl: 'https://www.gench.edu.cn/lxsjy/list.htm',
    missingFieldsNote: {
      en: 'Exact 2027 deadline, quota allocation, and monthly stipend rate depend on the annual Study in Shanghai and GENCH notice.',
      zh: '2027 年截止日期、当年资助名额及生活费标准以“留学上海”官网及建桥学院当年招生简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-nyush-international-financial-aid-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Automatic merit scholarship review + need-based institutional grants (billed in USD; fixed at entry & renewable 4 years)',
      zh: '入学自动评审学术优异奖学金，并可凭 CSS Profile 申请助学金（美元计价；入学一次核定，满足学分可续 4 年）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Aligned with NYU Shanghai Early Decision and Regular Decision admission rounds (CSS Profile school code 2785)',
      zh: '与上海纽约大学 ED / RD 本科录取轮次同步截止（助学金须提交 CSS Profile，代码 2785）',
    },
    degreeScope: {
      en: 'Bachelor (full-time undergraduate international applicants)',
      zh: '本科（全日制非中国籍本科新生）',
    },
    nationalityScope: {
      en: 'International (non-Chinese) undergraduate applicants; need-based aid requires timely custodial/noncustodial CSS Profile',
      zh: '非中国籍本科申请者；申请助学金须按期提交监护及非监护父母 CSS Profile 家庭经济信息',
    },
    officialSourceUrl: 'https://shanghai.nyu.edu/cn/page/zhao-sheng-zheng-ce',
    missingFieldsNote: {
      en: 'Awards are calculated in USD against NYU Shanghai tuition/fees and are not re-evaluated upward in later years.',
      zh: '奖助学金以美元核定并抵扣学费杂费，入学后保持全日制学分（每学期 12+ 学分）可延续原额，通常不二次上调。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-nua-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'CSC Type B (Agency 10331): full tuition + dorm + insurance + ¥3,000–¥3,500/mo; Jiangsu Gov & Nanjing Gov tiers also offered',
      zh: 'CSC B 类（机构代码 10331）全免学费、住宿、医保并含硕士 ¥3,000/博士 ¥3,500 月生活费；另设江苏省及南京市政府奖学金',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CSC Type B typically Nov – Mar; Jiangsu & Nanjing Government tracks follow annual spring municipal/provincial notices',
      zh: 'CSC 高水平研究生通常 11 月至次年 3 月申报；江苏省及南京市政府奖学金按当年春季通知执行',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (CSC Type B for Master & PhD; Gov tracks span UG & PG)',
      zh: '本科 / 硕士 / 博士（CSC B 类面向硕博，省市政府项目覆盖本硕博）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting NUA artistic portfolio/audition and CSC/provincial academic criteria',
      zh: '符合南京艺术学院专业作品集考核及各级奖学金学历、年龄与语言要求的非中国籍公民',
    },
    officialSourceUrl: 'https://gjy.nua.edu.cn/890/listm.htm',
    missingFieldsNote: {
      en: 'Exact 2027 CSC Type B pre-admission cutoff and provincial/municipal quota rules to confirm with NUA School of International Education.',
      zh: '2027 年南艺 CSC B 类预录取截止日及省市奖学金名额以南京艺术学院国际教育学院当年公告为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-njit-international-freshman-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'NJIT International Freshman Scholarship & President Scholarship (plus Jiangsu Gov Scholarship eligibility from Year 2)',
      zh: '南京工程学院来华留学生新生奖学金与校长奖学金（入读满一年后可按规定申报江苏省政府奖学金）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Submitted alongside degree admission via njit.at0086.cn during the annual spring – summer intake window',
      zh: '在年度春夏季招生窗口通过 njit.at0086.cn 网申系统提交入学申请时同步提交奖学金申请表',
    },
    degreeScope: {
      en: 'Bachelor & Master (incoming international degree students)',
      zh: '本科及硕士（来华学历新生及在读优秀生）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens in good health meeting NJIT academic and language admission standards',
      zh: '身心健康且符合南京工程学院学历与语言录取标准的非中国籍公民',
    },
    officialSourceUrl: 'https://soe.njit.edu.cn/en/Scholarships.htm',
    missingFieldsNote: {
      en: 'Exact 2027 submission cutoff and tier-by-tier tuition/living fee waiver amounts to confirm on soe.njit.edu.cn.',
      zh: '2027 年具体申报截止日期及各奖学金等级具体减免额度以南京工程学院海外教育学院最新办法为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-jit-international-freshman-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Undergraduate freshman award referenced at ¥13,500; continuing students eligible for annual merit awards & Nanjing Gov track',
      zh: '本科新生奖学金参考标准为 ¥13,500；次年起依据学年成绩与综合表现评选在校生奖学金，并可申报南京市政府奖学金',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring – summer intake via jit.at0086.cn/student; continuing awards reviewed annually after Year 1',
      zh: '每年春夏季通过金陵科技学院来华留学生报名系统（jit.at0086.cn/student）申报；在校生奖学金按学年考评',
    },
    degreeScope: {
      en: 'Bachelor (incoming international undergraduates & continuing students)',
      zh: '本科（来华留学本科新生及在校生）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens admitted to JIT degree programs in good standing',
      zh: '获金陵科技学院本科录取且品学兼优的非中国籍公民',
    },
    officialSourceUrl: 'https://zsb.jit.edu.cn/c5/20260407/i1412.phtml',
    missingFieldsNote: {
      en: 'Exact 2027 application cutoff and tier distribution for continuing years follow the annual JIT International Education College guide.',
      zh: '2027 年精确申请截止日期及二年级起各档位评定名额以金陵科技学院国际教育学院当年招生简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-zwu-zhejiang-ningbo-government-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Zhejiang Provincial Gov & Ningbo Municipal Gov Scholarships supporting tuition waivers or fixed grants',
      zh: '涵盖浙江省政府来华留学生奖学金与宁波市政府来华留学生奖学金，提供学费减免或定额资助',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual provincial/municipal selection organized by ZWU International College (typically spring – early autumn)',
      zh: '由浙江万里学院国际学院按浙江省教育厅及宁波市当年文件组织推荐与评审（通常春至初秋）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Long-term Language (per annual provincial & municipal quota)',
      zh: '本科 / 硕士 / 长期进修生（具体资助层次以当年省市下达文件为准）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens studying at or admitted to ZWU meeting academic, attendance, and HSK rules',
      zh: '在浙江万里学院就读或获录取、学业与考勤良好且符合汉语水平要求的非中国籍学生',
    },
    officialSourceUrl: 'https://gjjl.zwu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and per-tier CNY disbursement depend on annual Zhejiang and Ningbo government allocations.',
      zh: '2027 年精确申报截止日及各档资助金额以浙江省及宁波市当年下达名额与万里学院通知为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-zjsru-zhejiang-government-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Zhejiang Provincial Gov Scholarship (Class B UG ¥20,000/yr benchmark; Class C language/special) + university merit awards',
      zh: '浙江省政府来华留学生奖学金（参考标准：本科 B 类约 ¥20,000/年，另有 C 类进修/专项）及校内国际生评优资助',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Administered annually by ZJSRU College of International Education alongside provincial allocation notices',
      zh: '由浙江树人学院国际教育学院根据浙江省教育厅年度通知组织申报、考勤审核与公示',
    },
    degreeScope: {
      en: 'Bachelor & Long-term Chinese Language programs',
      zh: '本科及长期汉语进修项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting ZJSRU admission, attendance, and academic integrity requirements',
      zh: '符合浙江树人学院录取、出勤率及学术诚信考核标准的非中国籍学生',
    },
    officialSourceUrl: 'https://english.zjsru.edu.cn/Admissions/Programs_for_International_Students/Undergraduate_Program.htm',
    missingFieldsNote: {
      en: 'Exact 2027 submission cutoff and Zhejiang Gov Class B/C quota at ZJSRU depend on annual provincial allocation.',
      zh: '2027 年具体申报截止时间及该校省政府奖学金 B/C 类配额以当年省教育厅及学校公告为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-hzcu-international-student-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'HZCU Freshman & Outstanding Academic Achievement Scholarships alongside Zhejiang Provincial & Hangzhou Municipal Gov tracks',
      zh: '涵盖浙大城市学院国际学生新生奖学金、学业优秀奖学金，并对接浙江省及杭州市政府来华留学生奖学金',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Freshman scholarships reviewed during spring/summer admission; academic achievement awards evaluated for enrolled students',
      zh: '新生奖学金随春夏季入学申请同步评审；学业优秀奖学金面向在校注册国际学生按学年评定',
    },
    degreeScope: {
      en: 'Bachelor (incoming freshmen and enrolled international undergraduates)',
      zh: '本科（国际新生及在读本科学历生）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens admitted to or enrolled in HZCU degree programs',
      zh: '获浙大城市学院本科录取或在读的非中国籍国际学生',
    },
    officialSourceUrl: 'https://english.hzcu.edu.cn/info/1016/1239.htm',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date and exact CNY waiver amounts (against ~¥18,000/yr UG reference tuition) to confirm via admission@hzcu.edu.cn.',
      zh: '2027 年精确截止时间及各档减免额度（参考本科学费约 ¥18,000/学年）以官网最新招生简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-nbt-international-student-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Year 1 Freshman Scholarship & Years 2–4 Excellence Scholarship (up to full tuition) + Ningbo Municipal Gov (non-stacking)',
      zh: '含一年级国际新生奖学金及二至四年级优秀国际学生奖学金（最高全额档），可与宁波市政府奖学金参评（荣誉兼得、奖金就高）',
    },
    accommodation: 'unknown',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Freshman award fixed in Admission Notice; continuing student review opens each September via School of International Education',
      zh: '新生奖学金随《录取通知书》核定；老生优秀奖学金通常于每年 9 月开学初组织综合测评与公示',
    },
    degreeScope: {
      en: 'Bachelor (Year 1 Freshman & Years 2–4 self-funded international degree students)',
      zh: '本科（一年级新生及二至四年级学制内自费学历国际学生）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens holding valid passports with zero tuition arrears or visa overstays and passing grades',
      zh: '持有效外国护照、无签证逾期或欠费记录且各科成绩合格及以上的非中国籍学生',
    },
    officialSourceUrl: 'https://wyxy.nbt.edu.cn/gjjy2026/Study_at_NingboTech.htm',
    missingFieldsNote: {
      en: 'Exact 2027 freshman application deadline and tier-specific CNY payouts are confirmed per annual admission notice.',
      zh: '2027 年新生网申具体截止时间及各档实发金额以浙大宁波理工学院国际教育学院当年简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-nbu-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CSC full coverage (UG/PG) + Zhejiang Gov (Class A ~¥30,000/yr PG, Class B ~¥20,000/yr UG) + Ningbo Gov & NBU Freshman awards',
      zh: '含 CSC 全额项目、浙江省政府奖学金（参考硕博 A 类约 ¥30,000/年、本科 B 类约 ¥20,000/年）、宁波市政府及宁大新生奖学金',
    },
    accommodation: 'partial',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CSC/Zhejiang/Ningbo tracks open sequentially from winter through late spring via icnbu.nbu.edu.cn',
      zh: 'CSC、浙江省及宁波市政府与校级新生奖学金通常自冬季至次年春末陆续通过 icnbu.nbu.edu.cn 开放申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Non-degree Chinese Language (varies by track)',
      zh: '本科 / 硕士 / 博士 / 中文进修（按不同奖学金类别适用）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting age limits (UG <30, Master <35, PhD <40) and HSK/IELTS requirements',
      zh: '符合年龄上限（本科 <30 岁、硕士 <35 岁、博士 <40 岁）及相应语言成绩的非中国籍公民',
    },
    officialSourceUrl: 'https://icnbu.nbu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 cutoffs differ across CSC, Zhejiang Gov, Ningbo Gov, and NBU Freshman tracks; some provincial grants reimburse after tuition payment.',
      zh: '2027 年各轨道截止日不同；部分省市政府奖学金采用先缴学费后评定返还/补助机制，详询 admissions@nbu.edu.cn。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-qhu-csc-university-program': {
    tuition: 'full',
    stipendCnyPerMonth: 3000,
    stipendRangeNote: {
      en: 'Full CSC University Program: tuition waiver + free campus dorm + insurance + ¥3,000/mo (Master, 3 yrs) / ¥3,500/mo (PhD, 4 yrs)',
      zh: 'CSC 高校自主招生全额资助：免学费、免费校内宿舍、综合医保及硕士 ¥3,000/月（3年）/博士 ¥3,500/月（4年）生活费',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSC University Program submission typically opens Mar 1 – Apr 15 via CSC portal and QHU Foreign Affairs Office',
      zh: '年度申报窗口通常为 3 月 1 日至 4 月 15 日，通过 CSC 网申系统及青海大学外事办公室同步提交',
    },
    degreeScope: {
      en: 'Master (3 years) & Doctorate (4 years)',
      zh: '全日制硕士研究生（3 年）及博士研究生（4 年）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens in good health: Master (<35, HSK 4+ or English test) / PhD (<40)',
      zh: '非中国籍健康公民：硕士 <35 周岁（中文授课需 HSK 4 级及以上）、博士 <40 周岁，未在华连续在读或毕业满一年以上',
    },
    officialSourceUrl: 'https://wsb1.qhu.edu.cn/lxqd/zsjz.htm',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date and available degree catalog to confirm with QHU Foreign Affairs Office prior to CSC submission.',
      zh: '2027 年具体截止日及当年开放专业目录请于网申前向青海大学外事办公室核实。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-shcm-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SHCM Class A (full tuition + dorm + insurance + stipend), Class B (tuition + insurance), Class C (merit award) + SGS & CSC tracks',
      zh: '上音校级 A 类（免学费、宿舍、医保及补贴）、B 类（免学费及医保）、C 类（在校优等生奖励）及助学金，并衔接上海市政府与 CSC',
    },
    accommodation: 'partial',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual admission & scholarship window runs autumn through spring with music audition/portfolio review',
      zh: '年度申报随上海音乐学院国际教育学院招考周期（秋至春季）推进，需提交演奏/演唱等专业作品材料',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Exchange (Class A/B/C & SGS/CSC tracks)',
      zh: '本科 / 硕士 / 博士 / 交换生（按校级 A/B/C 类及政府奖学金分轨适用）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting SHCM musical audition and academic qualification rules',
      zh: '符合上海音乐学院专业作品与面试要求、持有效外国护照的非中国籍学生',
    },
    officialSourceUrl: 'https://www.shcmusic.edu.cn/1659/',
    missingFieldsNote: {
      en: 'Exact 2027 audition dates, Class A/B/C quota, and monthly stipend figures are published in the annual SHCM CIE guide.',
      zh: '2027 年专业考核日期、校级各等名额及月度补贴额度以当年上海音乐学院国际教育学院简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-sus-president-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SUS President Scholarship Full (tuition + dorm + living allowance + insurance) & Partial tiers + Shanghai Government Scholarship',
      zh: '上海体育大学校长奖学金设全额档（学费、宿舍、生活费及综合医保）与部分档，并衔接上海市政府奖学金 A/B 类',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring cycle via admission.sus.edu.cn (SGS applicants also register on Study in Shanghai)',
      zh: '每年春季通过上海体育大学国际学生在线申请系统（admission.sus.edu.cn）开放申报（政府奖须同步填报“留学上海”）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士学历项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens (UG <=25, Master <=30–35, PhD <=40) with HSK 5+ or IELTS 6.5 / TOEFL 80+ (flexible for elite athletes)',
      zh: '非中国籍公民（参考年龄本科 <=25、硕士 <=30–35、博士 <=40 岁），中文授课需 HSK 5 级以上、英文授课需雅思 6.5/托福 80+（高水平运动员可适当放宽）',
    },
    officialSourceUrl: 'https://admission.sus.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date and monthly CNY stipend figure for the President Scholarship full tier to confirm on admission.sus.edu.cn.',
      zh: '2027 年精确截止日期及校长奖学金全额档具体月生活费金额以 admission.sus.edu.cn 最新简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-utibet-csc-silk-road-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CSC Bilateral & Silk Road programs administered at Project 211 Tibet University (full tuition, dorm, insurance & CSC stipend)',
      zh: '211/双一流高校西藏大学承接的中国政府奖学金国别双边及丝绸之路等专项（涵盖学费、住宿、医保及生活补助）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Bilateral CSC track follows sending-country embassy deadlines (typically Jan – Mar); Silk Road/institutional tracks per annual notice',
      zh: '国别双边项目按驻外使馆或派出机构年度时间（通常 1–3 月）申报，具体接收计划由西藏大学交流合作处发布',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Non-degree Chinese & Tibetan Language (per annual CSC quota)',
      zh: '本科 / 硕士 / 博士 / 语言进修生（具体开放层次以当年西藏大学国际生招生简章为准）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CSC eligibility and Tibet University health/altitude-adaptation rules',
      zh: '符合中国政府奖学金申请条件及西藏大学入学体检与高原适应要求的非中国籍公民',
    },
    officialSourceUrl: 'https://gjc.utibet.edu.cn/info/1061/1441.htm',
    missingFieldsNote: {
      en: 'Exact 2027 quota availability for Silk Road vs Bilateral tracks and Tibetan-language study stipends to confirm with utibet.edu.cn.',
      zh: '2027 年丝绸之路专项或国别双边具体年度接收名额及各学历层次月补助以西藏大学交流合作处最新通知为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-wku-international-merit-graduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'UG Full (GPA >= 3.5 or TOEFL >= 98 / IELTS >= 7.0) & Half (GPA >= 3.0) tuition waivers; PG Full/Half + GTA/GRA; Zhejiang Gov',
      zh: '本科新生全免/半免学费（GPA >= 3.5/3.0 或雅思 >= 7.0/6.5 等可续 4 年）；研究生设全免/半免及 GTA/GRA 助研助教，另衔接浙江省政府奖学金',
    },
    accommodation: 'partial',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual fall admission & scholarship consideration typically runs through Jun 30 at admission.wku.edu.cn',
      zh: '秋季入学新生及研究生奖学金通常随入学申请同步评审，往年截止参考为 6 月 30 日',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士项目',
    },
    nationalityScope: {
      en: 'International / non-Chinese incoming students meeting WKU GPA and English proficiency benchmarks',
      zh: '符合温州肯恩大学绩点与英语水平标准的国际新生及研究生（本科可按年审续奖至多 4 年）',
    },
    officialSourceUrl: 'https://admission.wku.edu.cn/en/internationalstudents',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date, graduate dorm waiver eligibility, and GTA/GRA monthly stipend figures to confirm via globaladmissions@wku.edu.cn.',
      zh: '2027 年精确截止日期、研究生住宿减免名额及助研助教津贴标准请向 globaladmissions@wku.edu.cn 核实。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-ybu-jilin-government-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Jilin Provincial Government (Changbai Mountain) Scholarship & CSC tracks covering tuition, campus dorm, insurance & living allowance',
      zh: '吉林省政府外国留学生奖学金（长白山奖学金）及延边大学 CSC 通道，通常覆盖学费、校内住宿、综合医保及基本生活津贴',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring cycle via YBU International Exchange & Cooperation Office (liuxue.ybu.edu.cn) per Jilin Education Department notice',
      zh: '每年春季按吉林省教育厅通知由延边大学国际交流合作处留学生管理科（liuxue.ybu.edu.cn）组织评审与报送',
    },
    degreeScope: {
      en: 'Bachelor & Master (Jilin Gov priority for Master <35 with HSK); CSC covers PG',
      zh: '本科及硕士（吉林省政府项目常见面向 35 岁以下硕士新生及学历生；CSC 覆盖研究生）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens in good health meeting YBU HSK, study-plan (>=800 chars), and recommendation requirements',
      zh: '身心健康且符合延边大学 HSK、800 字以上学习计划及两封副教授以上推荐信要求的非中国籍公民',
    },
    officialSourceUrl: 'https://liuxue.ybu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 Jilin Provincial submission cutoff and monthly CNY stipend benchmark depend on the annual provincial notice.',
      zh: '2027 年吉林省政府奖学金精确截止日期及各学历月度生活费标准以当年吉林省教育厅及延边大学通知为准。',
    },
    verifiedAt: '2026-12-20',
  },
}

export const SHARD_ADDITIONS: Scholarship[] = [
  {
    id: 'exp-gap2-sues-international-student-scholarship',
    slug: 'exp-gap2-sues-international-student-scholarship',
    name: {
      en: 'Shanghai University of Engineering Science International Student Scholarship (SUES & SGS)',
      zh: '上海工程技术大学国际学生校级奖学金（含上海市政府奖学金通道）',
    },
    providerType: 'university',
    universityIds: ['uni-moe-4131010856'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://infopub.sues.edu.cn/zwhzbx/',
    summary: {
      en: 'Institutional and municipal scholarship options at Shanghai University of Engineering Science (SUES), offering SUES Scholarships (full/partial tuition plus comprehensive medical insurance for Chinese- and English-taught degrees) alongside Shanghai Government Scholarship Class A and Class B pathways.',
      zh: '上海工程技术大学面向中英文授课来华留学本硕生设立的奖学金体系，包括免全额或部分学费及综合医保的校级奖学金，以及可同步申报的上海市外国留学生政府奖学金 A/B 类通道。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to full-time SUES Bachelor or Master degree programs via the online admission portal',
        zh: '通过上海工程技术大学国际留学生在线报名系统申报全日制本硕学历项目的非中国籍公民',
      },
      {
        en: 'SGS applicants generally require HSK 4 (180+) alongside strong academic standing and annual renewal review',
        zh: '申报上海市政府奖学金通常须具备 HSK 4 级 180 分及以上成绩，并须通过每学年的奖学金年度评审',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-sdju-shanghai-government-scholarship',
    slug: 'exp-gap2-sdju-shanghai-government-scholarship',
    name: {
      en: 'Shanghai Government Scholarship at Shanghai DianJi University',
      zh: '上海电机学院上海市外国留学生政府奖学金',
    },
    providerType: 'province',
    universityIds: ['uni-moe-4131011458'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://ies.sdju.edu.cn/8725/',
    summary: {
      en: 'Shanghai Municipal Government Scholarship pathway hosted by Shanghai DianJi University (SDJU), providing Class A full support (tuition, campus housing, living stipend, and medical insurance) and Class B support (tuition and comprehensive insurance) for incoming and continuing degree students.',
      zh: '上海电机学院承接的上海市外国留学生政府奖学金项目，设 A 类全额资助（含学费、住宿费、生活费与综合医保）及 B 类部分资助（含学费与综合医保），覆盖新生与通过年审的在校学历生。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health holding high school or bachelor credentials with strong academic and language scores',
        zh: '身心健康、具备相应前置学历且学业成绩与汉语/英语水平优良的非中国籍公民',
      },
      {
        en: 'Apply concurrently on the SDJU international portal and Study in Shanghai platform during the spring–summer cycle; subject to annual review',
        zh: '通常于每年 3–6 月同步在上海电机学院国际学生系统及“留学上海”平台申报，在校期间须参加年度评审',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-sspu-international-student-scholarship',
    slug: 'exp-gap2-sspu-international-student-scholarship',
    name: {
      en: 'Shanghai Polytechnic University International Student Scholarship',
      zh: '上海第二工业大学外国留学生校级及新生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-moe-4131012044'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://lxs.sspu.edu.cn/zsxx/list.htm',
    summary: {
      en: 'Institutional scholarship scheme at Shanghai Polytechnic University (SSPU) comprising tiered Freshman Scholarships and Class 1/2/3 University Scholarships for enrolled international students, alongside Shanghai Government Scholarship Class B nominations.',
      zh: '上海第二工业大学外国留学生事务办公室统筹的校级资助体系，包含面向优异新生的入学奖学金、面向在校生的分等级奖学金（一/二/三等），以及上海市政府奖学金 B 类申报渠道。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to or enrolled in SSPU degree programs with strong academic and attendance performance',
        zh: '获上海第二工业大学学历项目录取或在读、学业成绩与出勤表现优异的非中国籍学生',
      },
      {
        en: 'Evaluated by the SSPU International Students Office during intake admission and annual autumn review notices',
        zh: '新生随录取阶段评定，在校生通常于每年秋季学期参加综合评审与公示',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-gench-shanghai-government-scholarship',
    slug: 'exp-gap2-gench-shanghai-government-scholarship',
    name: {
      en: 'Shanghai Government Scholarship at Shanghai Jian Qiao University',
      zh: '上海建桥学院上海市外国留学生政府奖学金',
    },
    providerType: 'province',
    universityIds: ['uni-moe-4131012799'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.gench.edu.cn/lxsjy/list.htm',
    summary: {
      en: 'Shanghai Government Scholarship (SGS) participation at Shanghai Jian Qiao University—one of Shanghai’s approved host institutions—supporting eligible incoming international undergraduates under Class A (full tuition, housing, stipend, insurance) and Class B (tuition and insurance) tiers.',
      zh: '上海建桥学院作为上海市外国留学生政府奖学金接收高校开展的资助项目，支持符合条件的来华留学新生申请 A 类（含学费、住宿、生活费及医保）与 B 类（含学费及综合医保）政府奖学金。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting GENCH undergraduate entry and Chinese/English language standards',
        zh: '符合上海建桥学院本科入学及语言水平要求的非中国籍公民',
      },
      {
        en: 'Submitted through the official Study in Shanghai portal alongside GENCH international admission registration',
        zh: '须通过“留学上海”官方网站在线填报志愿并配合建桥学院国际教育招生办公室审核',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-nyush-international-financial-aid-scholarship',
    slug: 'exp-gap2-nyush-international-financial-aid-scholarship',
    name: {
      en: 'NYU Shanghai International Merit & Need-Based Financial Aid',
      zh: '上海纽约大学国际生学术优异及助学金计划',
    },
    providerType: 'university',
    universityIds: ['uni-moe-4131016404'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://shanghai.nyu.edu/cn/page/zhao-sheng-zheng-ce',
    summary: {
      en: 'Institutional merit scholarships and need-based financial aid grants for international undergraduates at NYU Shanghai. Merit awards are evaluated automatically upon admission, while need-based grants require the CSS Profile (school code 2785) and renew across four years at fixed entry amounts.',
      zh: '上海纽约大学面向非中国籍本科新生设立的校内资助体系：学术优异奖学金随入学申请自动评审，助学金则凭 CSS Profile（代码 2785）核定，按美元抵扣学费杂费并在满足学分条件下稳定续发四年。',
    },
    eligibility: [
      {
        en: 'Non-Chinese undergraduate applicants admitted through Early Decision or Regular Decision rounds',
        zh: '通过上海纽约大学 ED 或 RD 轮次获本科录取的非中国籍申请者',
      },
      {
        en: 'Need-based aid requires custodial and noncustodial CSS Profile submission by the corresponding admission round deadline',
        zh: '申请助学金须按对应录取轮次截止日提交监护及非监护父母 CSS Profile，且入学后每学期须修满 12+ 学分',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-nua-international-student-scholarship',
    slug: 'exp-gap2-nua-international-student-scholarship',
    name: {
      en: 'Nanjing University of the Arts CSC & Provincial/Municipal Scholarships',
      zh: '南京艺术学院来华留学生奖学金（CSC、江苏省及南京市政府项目）',
    },
    providerType: 'csc',
    universityIds: ['uni-moe-4132010331'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://gjy.nua.edu.cn/890/listm.htm',
    summary: {
      en: 'Comprehensive funding channels at Nanjing University of the Arts (CSC Agency 10331), including full CSC Type B High-Level Postgraduate scholarships (tuition, housing, insurance, and ¥3,000–¥3,500/mo stipends) plus Jiangsu Provincial and Nanjing Municipal Government awards.',
      zh: '南京艺术学院（CSC 机构代码 10331）国际学生奖学金体系，涵盖全额 CSC B 类高水平研究生项目（含学费、住宿、医保及硕士 ¥3,000/博士 ¥3,500 月生活费），并衔接江苏省政府及南京市政府奖学金。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting NUA artistic audition/portfolio standards and CSC or provincial degree requirements',
        zh: '符合南京艺术学院专业作品考核及对应学历、年龄与语言标准的非中国籍公民',
      },
      {
        en: 'CSC Type B applicants must apply via both studyinchina.csc.edu.cn (code 10331) and NUA School of International Education',
        zh: 'CSC B 类申请者须同步在国家留学基金委系统（代码 10331）及南艺国际教育学院提交申请材料',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-njit-international-freshman-scholarship',
    slug: 'exp-gap2-njit-international-freshman-scholarship',
    name: {
      en: 'Nanjing Institute of Technology International Freshman & President Scholarship',
      zh: '南京工程学院来华留学生新生奖学金及校长奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-moe-4132011276'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://soe.njit.edu.cn/en/Scholarships.htm',
    summary: {
      en: 'Institutional scholarship program at Nanjing Institute of Technology featuring incoming International Freshman Scholarships and President Scholarships for outstanding students, alongside Jiangsu Government Scholarship eligibility after Year 1.',
      zh: '南京工程学院面向来华留学生设立的校级奖学金体系，包括来华留学生新生奖学金和校长奖学金，在校学习满一年后优秀学生还可按规定申报江苏省政府奖学金。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health applying to NJIT Bachelor or Master programs',
        zh: '身心健康、申请南京工程学院本科或硕士学历项目的非中国籍公民',
      },
      {
        en: 'Submit the NJIT Scholarship Application Form directly through njit.at0086.cn during degree admission',
        zh: '须在 njit.at0086.cn 网申系统提交入学申请时同步提交《南京工程学院来华留学生奖学金申请表》',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-jit-international-freshman-scholarship',
    slug: 'exp-gap2-jit-international-freshman-scholarship',
    name: {
      en: 'Jinling Institute of Technology International Freshman Scholarship',
      zh: '金陵科技学院来华留学新生及在校生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-moe-4132013573'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://zsb.jit.edu.cn/c5/20260407/i1412.phtml',
    summary: {
      en: 'Incoming and continuing international student scholarships at Jinling Institute of Technology (JIT), featuring undergraduate freshman grants (referenced at ¥13,500), merit evaluations from Year 2 onward, and Nanjing Municipal Government Scholarship nominations.',
      zh: '金陵科技学院来华留学生奖学金体系，涵盖本科新生奖学金（参考额度 ¥13,500）、自二年级起依据学年成绩与综合表现评选的在校生奖学金，以及南京市政府外国留学生奖学金推荐渠道。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to JIT undergraduate programs via jit.at0086.cn/student',
        zh: '通过 jit.at0086.cn/student 报名系统获金陵科技学院本科录取的非中国籍学生',
      },
      {
        en: 'Continuing awards from Year 2 are determined annually based on prior-year GPA and overall campus conduct',
        zh: '次年及后续学年奖学金依据上一学年学业成绩及在校综合表现按校级实施办法评定',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-zwu-zhejiang-ningbo-government-scholarship',
    slug: 'exp-gap2-zwu-zhejiang-ningbo-government-scholarship',
    name: {
      en: 'Zhejiang Provincial & Ningbo Municipal Government Scholarship at ZWU',
      zh: '浙江万里学院浙江省及宁波市政府来华留学生奖学金',
    },
    providerType: 'province',
    universityIds: ['uni-moe-4133010876'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://gjjl.zwu.edu.cn/',
    summary: {
      en: 'Provincial and municipal merit scholarships administered by Zhejiang Wanli University (ZWU) in Ningbo, connecting eligible international degree and long-term students to Zhejiang Provincial Government and Ningbo Municipal Government awards.',
      zh: '浙江万里学院依托宁波区位与浙江省教育厅政策组织评选的政府奖学金项目，面向品学兼优的来华学历及进修国际学生提供浙江省政府及宁波市政府来华留学生奖学金资助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to or enrolled at Zhejiang Wanli University in good academic standing',
        zh: '获浙江万里学院录取或在读且遵守校纪校规、成绩优良的非中国籍留学生',
      },
      {
        en: 'Evaluated by ZWU International College per annual Zhejiang Education Department and Ningbo municipal quotas',
        zh: '由浙江万里学院国际学院依据省市主管部门当年下达名额、出勤及汉语水平（HSK）要求择优推荐',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-zjsru-zhejiang-government-scholarship',
    slug: 'exp-gap2-zjsru-zhejiang-government-scholarship',
    name: {
      en: 'Zhejiang Provincial Government International Student Scholarship at ZJSRU',
      zh: '浙江树人学院浙江省政府来华留学生奖学金',
    },
    providerType: 'province',
    universityIds: ['uni-moe-4133011842'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://english.zjsru.edu.cn/Admissions/Programs_for_International_Students/Undergraduate_Program.htm',
    summary: {
      en: 'Zhejiang Provincial Government Scholarship for International Students administered through Zhejiang Shuren University (ZJSRU) College of International Education, supporting undergraduate degree entrants (Class B benchmark) and long-term Chinese study (Class C).',
      zh: '由浙江树人学院国际教育学院组织申报的浙江省政府来华留学生奖学金项目，主要资助来校攻读本科学位的优秀国际学生（B 类参考标准）及长期汉语进修生（C 类）与校内评优项目。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens enrolled in or admitted to ZJSRU degree or long-term Chinese programs',
        zh: '报考或就读浙江树人学院本科学历及长期语言进修项目的非中国籍学生',
      },
      {
        en: 'Selection enforces strict attendance, academic integrity, and passing coursework assessments',
        zh: '评审严格考核学生课堂考勤、学术诚信与各科成绩，违纪或考试不合格者不予参评',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-hzcu-international-student-scholarship',
    slug: 'exp-gap2-hzcu-international-student-scholarship',
    name: {
      en: 'Hangzhou City University International Student Scholarship',
      zh: '浙大城市学院国际学生新生及学业优秀奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-moe-4133013021'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://english.hzcu.edu.cn/info/1016/1239.htm',
    summary: {
      en: 'Multi-track international funding at Hangzhou City University (HZCU), combining HZCU Freshman Scholarships and Outstanding Academic Achievement Scholarships for enrolled students with Zhejiang Provincial and Hangzhou Municipal Government scholarship pathways.',
      zh: '浙大城市学院为国际学生设立的多层级奖学金体系，包括校级国际学生新生奖学金、在校生学业优秀奖学金，并对接浙江省政府及杭州市政府来华留学生奖学金项目。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to or enrolled in full-time HZCU undergraduate programs',
        zh: '报考或就读浙大城市学院全日制本科项目的非中国籍国际学生',
      },
      {
        en: 'Freshman awards are assessed at admission; academic achievement scholarships evaluate annual GPA and conduct',
        zh: '新生奖学金随入学录取评估，学业优秀奖学金面向在读国际学生按学年成绩与表现评审',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-nbt-international-student-scholarship',
    slug: 'exp-gap2-nbt-international-student-scholarship',
    name: {
      en: 'NingboTech University International Freshman & Excellence Scholarship',
      zh: '浙大宁波理工学院国际新生及优秀国际学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-moe-4133013022'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://wyxy.nbt.edu.cn/gjjy2026/Study_at_NingboTech.htm',
    summary: {
      en: 'Institutional scholarship track at NingboTech University comprising the Year 1 International Freshman Scholarship (confirmed via Admission Notice) and Years 2–4 Excellence Scholarship (up to full-tuition tiers), alongside Ningbo Municipal Government Scholarship eligibility under a highest-tier payout rule.',
      zh: '浙大宁波理工学院校级国际学生资助体系，包含限一年级新生的国际新生奖学金（以录取通知书为准）和二至四年级优秀国际学生奖学金（含全额档等），并与宁波市政府奖学金按“荣誉兼得、奖金就高”原则评审。',
    },
    eligibility: [
      {
        en: 'Non-Chinese self-funded degree students holding valid foreign passports with zero visa overstay or fee arrears',
        zh: '持有效外国护照、在学制内正常修读且无签证逾期或欠费记录的自费学历国际学生',
      },
      {
        en: 'Continuing students must pass all courses in the academic year and undergo September comprehensive evaluation',
        zh: '在校生申请须本学年各科成绩均达合格及以上，并参与每年 9 月学校综合测评与公示',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-nbu-international-student-scholarship',
    slug: 'exp-gap2-nbu-international-student-scholarship',
    name: {
      en: 'Ningbo University International Student Scholarship (CSC & Zhejiang/Ningbo Gov)',
      zh: '宁波大学来华留学生奖学金（CSC、浙江省及宁波市政府项目）',
    },
    providerType: 'university',
    universityIds: ['uni-ningbo-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://icnbu.nbu.edu.cn/',
    summary: {
      en: 'Double First-Class Ningbo University (NBU) international funding portfolio covering CSC full scholarships, Zhejiang Provincial Government awards (Class A ~¥30,000/yr PG, Class B ~¥20,000/yr UG), Ningbo Municipal Government Scholarships, and NBU Freshman Scholarships.',
      zh: '双一流高校宁波大学国际教育学院统筹的奖学金体系，涵盖中国政府奖学金（全额含学费、住宿、生活费与医保）、浙江省政府奖学金（参考硕博 A 类约 ¥30,000/年、本科 B 类约 ¥20,000/年）、宁波市政府及宁大新生奖学金。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting age caps (UG <30, Master <35, PhD <40) and HSK or English proficiency rules',
        zh: '身心健康、符合年龄要求（本科 <30 岁、硕士 <35 岁、博士 <40 岁）及中英文语言成绩标准的非中国籍公民',
      },
      {
        en: 'Apply via NBU International Student Portal (icnbu.nbu.edu.cn) and corresponding CSC or provincial channels',
        zh: '须通过宁波大学国际教育学院网申系统及对应 CSC/省市政府渠道提交申请',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-qhu-csc-university-program',
    slug: 'exp-gap2-qhu-csc-university-program',
    name: {
      en: 'Qinghai University Chinese Government Scholarship (University Program)',
      zh: '青海大学中国政府奖学金（高校自主招生项目）',
    },
    providerType: 'csc',
    universityIds: ['uni-qinghai-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 3000,
    },
    deadline: null,
    applicationUrl: 'https://wsb1.qhu.edu.cn/lxqd/zsjz.htm',
    summary: {
      en: 'Full Chinese Government Scholarship (University Autonomous Enrollment Program) hosted by Project 211 Qinghai University in Xining, covering tuition, free on-campus dormitory, medical insurance, and CSC monthly stipends for 3-year Master and 4-year PhD degrees.',
      zh: '西宁 211/双一流高校青海大学承接的中国政府奖学金“中国高校自主招生项目”，全额免除学费并含免费校内宿舍、综合医疗保险及按月发放生活费，资助全日制硕士（3 年）与博士（4 年）研究生。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health: Master (<35, bachelor degree) or PhD (<40, master degree), with HSK 4+ for Chinese-taught tracks',
        zh: '非中国籍健康公民：硕士须具学士学位且年龄 <35 岁，博士须具硕士学位且年龄 <40 岁，中文授课项目须达 HSK 4 级及以上',
      },
      {
        en: 'Submit online applications during the Mar 1 – Apr 15 reference window via the CSC system and QHU Foreign Affairs Office',
        zh: '通常于每年 3 月 1 日至 4 月 15 日期间通过 CSC 网申系统及青海大学外事办公室同步申报并接受年度评审',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-shcm-international-student-scholarship',
    slug: 'exp-gap2-shcm-international-student-scholarship',
    name: {
      en: 'Shanghai Conservatory of Music International Student Scholarship (SHCM & SGS)',
      zh: '上海音乐学院来华留学生奖助学金（校级及上海市政府奖学金）',
    },
    providerType: 'university',
    universityIds: ['uni-shanghai-conservatory-of-music'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.shcmusic.edu.cn/1659/',
    summary: {
      en: 'Institutional and government scholarships at Double First-Class Shanghai Conservatory of Music (SHCM), spanning SHCM Class A (full tuition, dorm, insurance, stipend for exchange/outstanding entrants), Class B (tuition + insurance), Class C merit awards, need-based aid, SGS, and CSC Type B.',
      zh: '双一流高校上海音乐学院设立的来华留学生奖助学金体系，涵盖校级 A 类（免学费、住宿费、医保及生活补贴）、B 类（免学费及医保）、C 类（在校优等生奖励）与困难助学金，并设上海市政府及 CSC 高水平研究生项目。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens holding valid passports who pass SHCM music performance/composition portfolio and audition evaluations',
        zh: '持有效外国护照、身心健康并通过上海音乐学院演奏/演唱作品集与专业考核的非中国籍申请者',
      },
      {
        en: 'Submit notarized transcripts, two associate-professor+ recommendation letters, study plan, and artistic recordings',
        zh: '须提交经公证的学历成绩单、副教授及以上推荐信、学习计划及本人音乐专业作品音视频材料',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-sus-president-scholarship',
    slug: 'exp-gap2-sus-president-scholarship',
    name: {
      en: 'Shanghai University of Sport President International Student Scholarship',
      zh: '上海体育大学国际学生校长奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-shanghai-university-of-sport'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://admission.sus.edu.cn/',
    summary: {
      en: 'Flagship institutional scholarship established by Double First-Class Shanghai University of Sport (SUS) since 2018, awarding Full (tuition, housing, living stipend, comprehensive insurance) and Partial funding across Bachelor, Master, and Doctoral degrees alongside Shanghai Government Scholarships.',
      zh: '双一流高校上海体育大学（原上海体育学院）自 2018 年起设立的国际学生校长奖学金，分全额奖学金（含学费、住宿费、生活费及综合医保）与部分奖学金，面向本硕博学历生并与上海市政府奖学金并行。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting age caps (UG <=25, Master <=30–35, PhD <=40) and athletic/academic credentials',
        zh: '非中国籍公民，符合相应学历及年龄要求（参考本科 <=25 岁、硕士 <=30–35 岁、博士 <=40 岁），高水平运动员可适当放宽',
      },
      {
        en: 'HSK 5+ for Chinese-taught sport programs or IELTS 6.5 / TOEFL 80+ for English-taught programs; apply via admission.sus.edu.cn',
        zh: '中文授课体育专业通常须 HSK 5 级及以上，全英文授课须雅思 6.5 或托福 80+，通过 admission.sus.edu.cn 在线申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-utibet-csc-silk-road-scholarship',
    slug: 'exp-gap2-utibet-csc-silk-road-scholarship',
    name: {
      en: 'Tibet University Chinese Government Scholarship (Bilateral & Silk Road Track)',
      zh: '西藏大学中国政府奖学金（国别双边及丝绸之路项目）',
    },
    providerType: 'csc',
    universityIds: ['uni-tibet-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://gjc.utibet.edu.cn/info/1061/1441.htm',
    summary: {
      en: 'Chinese Government Scholarship (CSC Bilateral and Silk Road special tracks) hosted by Project 211 / Double First-Class Tibet University in Lhasa, administered by the Office of International Exchange and Cooperation for eligible degree and language students.',
      zh: '拉萨 211/双一流高校西藏大学承接的中国政府奖学金（含国别双边项目及丝绸之路专项），由西藏大学交流合作处（留学生部）归口管理，支持符合条件的外籍留学生赴藏攻读学历或研修。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting CSC age/academic criteria and Tibet University plateau-health medical clearance',
        zh: '符合中国政府奖学金学历与年龄条件、并通过西藏大学入境体检与高原适应评估的非中国籍公民',
      },
      {
        en: 'Apply via the CSC portal (studyinchina.csc.edu.cn) or sending-country embassy alongside Tibet University admission verification',
        zh: '须通过国家留学基金委系统或驻外使馆国别双边渠道申报，并经西藏大学交流合作处确认年度接收名额',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-wku-international-merit-graduate-scholarship',
    slug: 'exp-gap2-wku-international-merit-graduate-scholarship',
    name: {
      en: 'Wenzhou-Kean University International Merit & Graduate Scholarship',
      zh: '温州肯恩大学国际学生新生及研究生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-wenzhou-kean-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://admission.wku.edu.cn/en/internationalstudents',
    summary: {
      en: 'Ongoing institutional merit and graduate funding at Sino-US joint venture Wenzhou-Kean University (WKU), offering Full and Half Freshmen Scholarships (GPA >= 3.5/3.0 or TOEFL >= 98/87 or IELTS >= 7.0/6.5, renewable up to 4 years), Graduate Full/Half tuition & dorm waivers, GTA/GRA assistantships, and Zhejiang Provincial Government Scholarships.',
      zh: '中美合作大学温州肯恩大学设立的国际学生校级奖学金，涵盖本科全额/半额新生奖学金（GPA >= 3.5/3.0 或雅思 >= 7.0/6.5 等，达标可续 4 年）、研究生全免/半免学费与住宿减免、助研助教岗位（GTA/GRA）及浙江省政府奖学金。',
    },
    eligibility: [
      {
        en: 'Non-Chinese incoming undergraduates meeting WKU GPA or English proficiency benchmarks (TOEFL/IELTS/Duolingo)',
        zh: '符合温州肯恩大学绩点或英语标化成绩要求（托福/雅思/多邻国）的非中国籍本科新生及研究生申请者',
      },
      {
        en: 'Annual renewal up to 4 years depends on maintaining required CGPA and full-time good standing',
        zh: '本科新生奖学金在四年学制内按学年复审续发，须保持规定 GPA 与在校良好记录',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-ybu-jilin-government-scholarship',
    slug: 'exp-gap2-ybu-jilin-government-scholarship',
    name: {
      en: 'Jilin Provincial Government Scholarship at Yanbian University',
      zh: '延边大学吉林省政府外国留学生奖学金（含 CSC 通道）',
    },
    providerType: 'province',
    universityIds: ['uni-yanbian-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://liuxue.ybu.edu.cn/',
    summary: {
      en: 'Jilin Provincial Government Scholarship for International Students (Changbai Mountain Scholarship) and CSC admission channels hosted at Project 211 / Double First-Class Yanbian University in Yanji, covering tuition waivers, campus housing, comprehensive medical insurance, and basic living stipends.',
      zh: '延吉 211/双一流高校延边大学承办的吉林省政府外国留学生奖学金（长白山奖学金）及中国政府奖学金通道，通常涵盖学费减免、校内住宿费、综合医疗保险及基本生活津贴。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health; Jilin Gov Master track requires bachelor degree, age under 35, and HSK certification',
        zh: '身心健康的非中国籍公民；申请吉林省政府硕士项目须具学士学位、年龄 35 周岁以下并持有效 HSK 成绩',
      },
      {
        en: 'Submit Jilin Gov application form, notarized credentials, >=800-character study plan, and two associate-professor+ recommendation letters to YBU',
        zh: '须向延边大学国际交流合作处留学生管理科提交省政府奖学金申请表、公证学历成绩单、800 字以上学习计划及两封副教授以上推荐信',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
]
