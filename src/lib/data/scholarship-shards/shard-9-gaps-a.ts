import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  'exp-gap2-bnbu-international-freshman-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full (¥110k–¥132k/yr), 50%, or 30% tuition waiver + up to 4-yr Housing Waiver',
      zh: '全免（¥11万–¥13.2万/学年）、50% 或 30% 学费减免，另可叠加最长 4 年住宿费减免',
    },
    accommodation: 'full',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated alongside BNBU degree admissions (typically autumn – spring)',
      zh: '随北师港浸大本科学位入学申请同步评审（通常秋至春季）',
    },
    degreeScope: {
      en: 'Bachelor (Full-time international degree entrants)',
      zh: '本科（全日制国际生新生）',
    },
    nationalityScope: {
      en: 'Foreign passport holders / non-Chinese international applicants meeting BNBU admission criteria',
      zh: '符合北师港浸大本科录取条件的持外国护照国际申请者',
    },
    officialSourceUrl: 'https://ido.bnbu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 intake cutoff date and medical insurance coverage terms depend on annual IDO & admission notices.',
      zh: '2027 年精确申请截止日及医疗保险安排以国际发展处与招生办当年简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-buct-presidential-bgs-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Presidential (PhD): full/tiered tuition, dorm, insurance & stipend; BGS: 1-yr or half-yr tuition waiver',
      zh: '校长奖学金（博士）含全额或分档学费、宿舍、医保及生活补助；北京市政府奖学金减免 1 学年或半学年学费',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual BUCT online cycle typically closes around May – June via study.buct.edu.cn',
      zh: '北京化工大学年度网申通常于 5 月至 6 月左右截止（通过 study.buct.edu.cn 提交）',
    },
    degreeScope: {
      en: 'Bachelor (<25) / Master (<35) / Doctorate (<40) & non-degree tracks',
      zh: '本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）及进修项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens in good health not concurrently holding CSC scholarships',
      zh: '身心健康且未同时获得中国政府奖学金（CSC）的非中国籍公民',
    },
    officialSourceUrl: 'https://en-sie.buct.edu.cn/main.htm',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and Presidential PhD monthly stipend figure to confirm on en-sie.buct.edu.cn.',
      zh: '2027 年精确截止日期及校长奖学金博士月生活费标准需在 en-sie.buct.edu.cn 当年简章复核。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-bucm-bgs-freshman-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition waiver under Beijing Government Scholarship & BUCM Freshman tracks',
      zh: '北京市外国留学生奖学金及北中医新生奖学金提供全额或部分学费减免',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Beijing Government / BUCM intake window typically runs Jan – Jun',
      zh: '北京市政府及北中医校级新生奖学金年度窗口通常为 1 月至 6 月',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (TCM, Acupuncture, Chinese Materia Medica & allied programs)',
      zh: '本科 / 硕士 / 博士（中医学、针灸推拿学、中药学等相关专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting BUCM language (HSK) and academic entrance requirements',
      zh: '符合北京中医药大学汉语水平（HSK）及学业录取要求的非中国籍公民',
    },
    officialSourceUrl: 'https://iec.bucm.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 BGS quota, closing date, and dorm/insurance add-ons depend on annual IEC BUCM notice.',
      zh: '2027 年名额分配、精确截止时间及住宿/医保配套以北京中医药大学国际学院当年公告为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-cnu-bgs-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Class A/B/C tiers covering full or partial tuition (with housing/stipend in higher tiers)',
      zh: '分 A/B/C 等级资助，覆盖全额或部分学费（高档位另含住宿或生活补助）',
    },
    accommodation: 'partial',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual degree & Beijing Government Scholarship window typically runs Mar – Jun',
      zh: '年度学历项目及北京市政府奖学金申报窗口通常为 3 月至 6 月',
    },
    degreeScope: {
      en: 'Bachelor (<25) / Master (<35) / Doctorate (<40) & language/foundation tracks',
      zh: '本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）及语言预科项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens holding valid foreign passports and not holding competing gov awards',
      zh: '持有效外国护照且未兼得其他中国政府同类奖学金的非中国籍公民',
    },
    officialSourceUrl: 'https://cie.cnu.edu.cn/lhlx/rxsq/index.htm',
    missingFieldsNote: {
      en: 'Exact 2027 CNU submission deadline and RMB living allowance per tier to confirm on cie.cnu.edu.cn.',
      zh: '2027 年首都师范大学精确申报截止日期及各档具体补助金额请以 cie.cnu.edu.cn 通知为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-cafa-bgs-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition remission under CAFA Beijing Municipal Government Scholarship rules',
      zh: '按《中央美术学院北京市政府奖学金管理办法》提供全额或部分学费资助',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Reviewed during CAFA international admissions & annual merit evaluations (typically spring)',
      zh: '随中央美术学院国际生招生及在校生年度评审同步开展（通常在春季）',
    },
    degreeScope: {
      en: 'Foundation / Bachelor / Master / Doctorate in Fine Arts & Design',
      zh: '美术与设计类预科 / 本科 / 硕士 / 博士项目',
    },
    nationalityScope: {
      en: 'Foreign passport holders admitted to CAFA degree or foundation programs',
      zh: '获中央美术学院学历或预科项目录取的外国籍国际学生',
    },
    officialSourceUrl: 'https://www.cafa.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 award tier amounts, application deadline, and housing/insurance terms to confirm via CAFA International Office.',
      zh: '2027 年具体资助档位金额、截止日及住宿/医保细则请以央美留学生办公室最新简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-ccom-bgs-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Beijing Foreign Students tuition funding (up to 4 yrs degree; 1 yr visiting); priority for PhD & top MA/BA',
      zh: '北京市外国留学生奖学金学费资助（学历生不超 4 学年、进修生不超 1 学年），优先向博士及优异硕博本科倾斜',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated alongside CCOM degree admission exams and annual department nominations',
      zh: '结合中央音乐学院入学考试成绩（自费博士及优异硕本新生）与各系年度推荐同步评审',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate & Senior/General Visiting Scholars (Music)',
      zh: '本科 / 硕士 / 博士及高级/普通进修生（音乐类专业）',
    },
    nationalityScope: {
      en: 'Incoming self-funded degree entrants & enrolled foreign students at CCOM',
      zh: '拟入读或已在中央音乐学院正式注册学习的外国留学生',
    },
    officialSourceUrl: 'https://liuxue.ccom.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 tier monetary breakdown and cutoff dates are published annually at liuxue.ccom.edu.cn.',
      zh: '2027 年具体分档金额及申报时间节点以中央音乐学院留学生网年度通知为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-ccmusic-bgs-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition offset under Beijing Municipal Government Scholarship (BGS)',
      zh: '北京市政府外国留学生奖学金提供的全额或部分学费抵扣/减免',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual evaluation alongside China Conservatory admissions & continuing-student review (spring)',
      zh: '随中国音乐学院国际生招生及在校生年度评审同步实施（通常在春季）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate & Visiting Music Programs',
      zh: '本科 / 硕士 / 博士及音乐进修项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens holding valid foreign passports meeting HSK & audition standards',
      zh: '持有效外国护照且满足汉语水平与专业考核要求的非中国籍学生',
    },
    officialSourceUrl: 'https://gjjl.ccmusic.edu.cn/lxs/index.htm',
    missingFieldsNote: {
      en: 'Exact 2027 quota, tier amounts, and cutoff date to confirm with CCMUSIC International Exchange Office.',
      zh: '2027 年名额数量、分档资助额及申报截止日需向中国音乐学院国际交流处核实。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-cjlu-zhejiang-freshmen-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CJLU Freshmen (1st Class: 100% 1-yr tuition; 2nd/3rd tiers) & Zhejiang Gov Class A (PG) / Class B (UG)',
      zh: '中量大新生奖（一等免 1 学年学费，另设二三等）及浙江省政府奖学金 A 类（研究生）/ B 类（本科生）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CJLU & Zhejiang Provincial application cycle typically runs Mar – Jun',
      zh: '中国计量大学新生奖及浙江省政府奖学金年度申报周期通常为 3 月至 6 月',
    },
    degreeScope: {
      en: 'Bachelor & Master / Postgraduate Degree Programs',
      zh: '本科及硕士研究生学历项目',
    },
    nationalityScope: {
      en: 'Non-Chinese degree entrants meeting CJLU academic and IELTS/TOEFL/HSK benchmarks',
      zh: '符合中国计量大学学历与语言（IELTS/TOEFL/HSK）标准的非中国籍新生',
    },
    officialSourceUrl: 'https://gjjyxy.cjlu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date, 2nd/3rd class percentages, and Zhejiang Gov RMB stipends to confirm on gjjyxy.cjlu.edu.cn.',
      zh: '2027 年截止日期、新生二三等减免比例及省奖具体补助标准以 gjjyxy.cjlu.edu.cn 最新简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-gdpu-institutional-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Institutional merit awards & tuition fee reductions for eligible GDPU degree/continuing students',
      zh: '面向符合条件的新生及由语言转入学历项目的在读生提供校内奖学金及学费减免支持',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated annually per GDPU School of International Education admissions prospectus (spring – summer)',
      zh: '依据广东药科大学国际教育学院年度招生简章于春夏季节评审',
    },
    degreeScope: {
      en: 'Bachelor / Master / Chinese Language Transition Students',
      zh: '本科 / 硕士及汉语进修转学历项目国际学生',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens enrolled or applying to GDPU degree programs in good academic standing',
      zh: '在读或报考广东药科大学学历项目且学业表现优良的非中国籍学生',
    },
    officialSourceUrl: 'https://sie.gdpu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 institutional award amounts and application deadline vary by annual prospectus on sie.gdpu.edu.cn.',
      zh: '2027 年校内奖学金具体资助金额与申请截止日期以 sie.gdpu.edu.cn 当年招生简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-hbu-president-hebei-gov-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'HBU President Scholarship & Hebei Provincial Gov Scholarship (tuition waiver + living/housing in top tiers)',
      zh: '河北大学校长奖学金及河北省政府来华留学生奖学金（覆盖学费减免，高档位含住宿或生活资助）',
    },
    accommodation: 'partial',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual application window via HBU CIEE typically open spring – early summer',
      zh: '通过河北大学国际交流与教育学院申报，年度窗口通常为春季至初夏',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Self-funded non-Chinese degree applicants and continuing students at Hebei University',
      zh: '报考或就读河北大学学历项目的自费非中国籍优秀学生',
    },
    officialSourceUrl: 'https://ciee.hbu.edu.cn/en/home/list?did=6&pid=5',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date and RMB stipend tiers for Hebei Gov / HBU President awards to confirm on ciee.hbu.edu.cn.',
      zh: '2027 年申报截止日及省奖/校长奖各档具体生活补助额度请以 ciee.hbu.edu.cn 简章为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-jiangnan-taihu-jiangsu-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Taihu Scholarship (self-funded merit), President Scholarship (tuition-exempt honor) & Jiangsu Gov Scholarship',
      zh: '太湖奖学金（奖励优秀自费生）、校长奖学金（奖励免学费优等生）及留学江苏政府奖学金（本硕博分档资助）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'President & Taihu annual evaluation runs Sep – Oct; Jiangsu Gov follows provincial spring cycle',
      zh: '校长奖学金与太湖奖学金每年 9–10 月评定；留学江苏政府奖学金按江苏省厅春季周期申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (plus Belt & Road Gong Tiecheng UG awards)',
      zh: '本科 / 硕士 / 博士（另含面向“一带一路”本科生的龚铁城奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree students at Jiangnan University (Taihu targets self-funded students)',
      zh: '江南大学非中国籍学历国际学生（太湖奖学金专门面向自费在读生）',
    },
    officialSourceUrl: 'https://studyabroad.jiangnan.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 RMB tier amounts and provincial intake cutoff dates to confirm on studyabroad.jiangnan.edu.cn.',
      zh: '2027 年各奖项具体人民币资助标准及省奖截止时间以 studyabroad.jiangnan.edu.cn 最新通知为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-bift-bgs-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Class A covers 1-yr full tuition; Class B/C/D offer partial tuition waivers',
      zh: 'A 类一般覆盖一学年全额学费，B/C/D 类提供部分学费减免',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Submitted alongside BIFT degree admissions & annual evaluation (typically spring)',
      zh: '随北京服装学院学历项目入学申请同步提交或参与年度评定（通常在春季）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Fashion, Art, Design & Engineering)',
      zh: '本科 / 硕士 / 博士（服装设计、艺术及工程相关学科）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens holding valid foreign passports with portfolio/HSK eligibility',
      zh: '持有效外国护照且满足作品集与汉语水平要求的非中国籍申请者',
    },
    officialSourceUrl: 'https://gjy.bift.edu.cn/zsxx/6e3639c5d7b04bb080a6cd4f9e1e1dcf.htm',
    missingFieldsNote: {
      en: 'Exact 2027 BGS closing date and Class B/C/D waiver percentages to confirm on gjy.bift.edu.cn.',
      zh: '2027 年精确申请截止日及 B/C/D 类减免比例请以北服国际学院官网 gjy.bift.edu.cn 为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-bigc-bgs-institutional-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Beijing Gov tuition waiver (~¥20,000/yr) + BIGC Scholarship dorm fee waiver (~¥19,000/yr)',
      zh: '北京市政府奖学金约 ¥20,000/学年学费减免 + 北京印刷学院校级奖学金约 ¥19,000/学年住宿费减免',
    },
    accommodation: 'full',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Automatic merit consideration upon BIGC degree admission application (no separate form)',
      zh: '提交北京印刷学院学历学位入学申请时自动纳入奖学金评审（无需单独申报）',
    },
    degreeScope: {
      en: 'Bachelor & Master (Degree programs)',
      zh: '本科及硕士学历项目',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants evaluated competitively on academic merit',
      zh: '根据学术成绩择优评审的非中国籍学历项目申请者',
    },
    officialSourceUrl: 'https://sie.bigc.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 admission round cutoff and medical insurance inclusion to confirm on sie.bigc.edu.cn.',
      zh: '2027 年入学轮次截止时间及医疗保险是否单列以 sie.bigc.edu.cn 最新说明为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-bua-international-bgs-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Beijing Gov Class A/B/C (tuition/housing) + BUA Scholarship (full/partial tuition after 1 yr study)',
      zh: '北京市政府奖学金 A/B/C 类（学费及住宿支持）+ 北京农学院校级奖学金（在读满一年后按成绩评定全免或部分学费）',
    },
    accommodation: 'partial',
    deadline2027: null,
    cycleWindowHint: {
      en: 'BGS open to incoming & current students annually; BUA institutional review after 1 academic year',
      zh: '北京市政府奖学金按年度面向新生与在校生申报；校内奖学金在入读满一学年后按成绩评定',
    },
    degreeScope: {
      en: 'Foundation / Bachelor / Master / Doctorate',
      zh: '预科 / 本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting BUA academic and HSK proficiency standards',
      zh: '符合北京农学院学历与汉语（HSK）要求的非中国籍学生',
    },
    officialSourceUrl: 'https://english.bua.edu.cn/lnternational_Students/Admission.htm',
    missingFieldsNote: {
      en: 'Exact 2027 BGS submission window and tiered tuition waiver rates to confirm with BUA International Office.',
      zh: '2027 年北京市政府奖学金申报窗口及校内奖各档减免比例以北京农学院国际合作与交流处通知为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-ccmu-bgs-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Beijing Foreign Students Scholarship covering full or partial tuition & living support per CCMU review',
      zh: '北京市外国留学生奖学金，按首都医科大学评审办法提供全额或部分学费及生活补助支持',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual evaluation per CCMU International School notices (typically spring semester)',
      zh: '按首都医科大学国际学院年度通知开展评审（通常在春季学期）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Clinical & Medical Sciences)',
      zh: '本科 / 硕士 / 博士（临床医学及相关医药学科）',
    },
    nationalityScope: {
      en: 'Enrolled or incoming self-funded non-Chinese medical students meeting CCMU merit criteria',
      zh: '符合首都医科大学学业成绩要求的在读或拟入学非中国籍自费医学留学生',
    },
    officialSourceUrl: 'https://gjxy.ccmu.edu.cn/zsxx_8209/',
    missingFieldsNote: {
      en: 'Exact 2027 application dates, tier breakdown, and first-year eligibility rules to confirm on gjxy.ccmu.edu.cn.',
      zh: '2027 年申报时间、分档资助额及首学年参评资格以 gjxy.ccmu.edu.cn 最新通知为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-cupes-bgs-csc-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'BGS Class A/B/C (tuition & housing tiers); CSC High-Level PG track adds full stipend & insurance',
      zh: '北京市外国留学生奖学金分 A/B/C 类（免学费及住宿等）；CSC 高水平研究生项目含全额生活费与医保',
    },
    accommodation: 'partial',
    deadline2027: null,
    cycleWindowHint: {
      en: 'BGS reviewed annually per CUPES rules; reference CSC High-Level PG cutoff: ~Mar 10',
      zh: '北京市外国留学生奖学金按年度办法评审；CSC 高水平研究生项目参考截止时间约为 3 月 10 日',
    },
    degreeScope: {
      en: 'Foundation / Bachelor / Master (<35) / Doctorate (<40) & Language tracks',
      zh: '预科 / 本科 / 硕士（<35岁）/ 博士（<40岁）及语言进修项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens in good health meeting CUPES HSK & athletic/academic criteria',
      zh: '身心健康且符合首都体育学院汉语水平及专业要求的非中国籍公民',
    },
    officialSourceUrl: 'https://sie-lb.cupes.edu.cn/lxsq/xmjs/bsxm/413eed781a2e475189b7d72fa1ade3f2.htm',
    missingFieldsNote: {
      en: 'Exact 2027 BGS and CSC High-Level PG closing dates to confirm on sie.cupes.edu.cn.',
      zh: '2027 年北京市奖学金及 CSC 高水平研究生项目精确截止时间请以首都体育学院国际教育学院官网为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-nacta-bgs-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Class A: tuition + dorm + stipend + insurance; Class B: tuition + dorm + insurance; Class C: tuition + insurance',
      zh: 'A 类含学费、住宿、生活费及医保；B 类含学费、住宿及医保；C 类含学费及综合医疗保险',
    },
    accommodation: 'partial',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Class A/B/C awards evaluated annually for incoming & current theatre-arts students',
      zh: '分设 A/B/C 三类资助，面向新录取及在读戏曲专业国际学生按年评审',
    },
    degreeScope: {
      en: 'Bachelor (<25) / Master (<35) / Doctorate (<40) & 1-yr Foundation/Visiting',
      zh: '本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）及不超过 1 学年的预科/进修生',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens holding valid foreign passports with artistic/academic merit',
      zh: '持有效外国护照且具备优异戏曲艺术专业水平或学业成绩的非中国籍公民',
    },
    officialSourceUrl: 'https://www.nacta.edu.cn/xwgg/zsxx/lxszs/11f444989cf341169e6ff5155b79c33d.htm',
    missingFieldsNote: {
      en: 'Exact 2027 application cutoff date and Class A RMB monthly stipend amount to confirm with NACTA.',
      zh: '2027 年申报截止日及 A 类生活费具体月发金额以中国戏曲学院国际交流与合作处通知为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-bda-bgs-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition, dorm subsidy, living stipend (select tiers) & comprehensive insurance',
      zh: '依据《北京舞蹈学院来华留学生政府奖学金管理及实施办法》提供全额或部分学费、住宿、生活津贴及医保支持',
    },
    accommodation: 'partial',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual evaluation following BDA Foreign Student Admission Guide & government scholarship rules',
      zh: '依据北京舞蹈学院外国留学生招生指南及来华留学生政府奖学金办法按年评审',
    },
    degreeScope: {
      en: 'Bachelor / Master & Dance Performance / Choreography Degree Programs',
      zh: '本科及硕士（舞蹈表演、编导等相关学历项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens admitted through BDA international auditions and academic screening',
      zh: '通过北京舞蹈学院国际学生专业考核与学业审核的非中国籍学生',
    },
    officialSourceUrl: 'https://international.bda.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 tier monetary breakdown and application deadline to confirm at international.bda.edu.cn.',
      zh: '2027 年各奖学金档位金额及申请截止日期请于 international.bda.edu.cn 核实。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-buu-bgs-international-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '1st Class covers 1-yr or 1-semester tuition; 2nd Class covers 50% tuition offset',
      zh: '一等奖学金可抵扣一学年或一学期学费，二等奖学金一般对应半额学费减免',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated annually by BUU colleges & International Exchange Office per municipal/school rules',
      zh: '依据《北京联合大学外国留学生奖学金管理暂行办法》由各二级学院及国际处按年度评审公示',
    },
    degreeScope: {
      en: 'Bachelor & Chinese Language Programs',
      zh: '本科及汉语言进修项目',
    },
    nationalityScope: {
      en: 'Non-Chinese students admitted to or enrolled at Beijing Union University in good standing',
      zh: '获北京联合大学录取或在校就读且品学兼优的非中国籍国际学生',
    },
    officialSourceUrl: 'https://www.buu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 application deadline and college-level quota allocations to confirm via BUU International Office.',
      zh: '2027 年具体申报截止日期及各学院名额分配以北京联合大学国际交流与合作处通知为准。',
    },
    verifiedAt: '2026-12-20',
  },
  'exp-gap2-sumhs-shanghai-gov-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'SGS Class A: tuition + dorm + insurance + ¥2,500/mo (BA); Class B: tuition + insurance',
      zh: '上海市政府奖学金 A 类含全免学费、住宿、医保及本科 ¥2,500/月生活费；B 类含学费及综合医疗保险',
    },
    accommodation: 'partial',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Study in Shanghai / SUMHS SGS window typically opens Feb – Apr',
      zh: '每年通常于 2 月至 4 月通过“留学上海”平台及上海健康医学院国际教育学院窗口申报',
    },
    degreeScope: {
      en: 'Bachelor (Clinical, Nursing, Biomedical Engineering & Health Sciences)',
      zh: '本科（临床医学、护理学、生物医学工程及健康科学相关专业）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting HSK (typically HSK 4+) and health-sciences entry criteria',
      zh: '符合汉语水平（通常 HSK 4 级及以上）及医学健康类入学要求的非中国籍公民',
    },
    officialSourceUrl: 'https://iec.sumhs.edu.cn/lxszs/list.htm',
    missingFieldsNote: {
      en: 'Exact 2027 SGS spring submission deadline to confirm on iec.sumhs.edu.cn and Study in Shanghai.',
      zh: '2027 年上海市政府奖学金精确网申截止时间请以 iec.sumhs.edu.cn 及“留学上海”公告为准。',
    },
    verifiedAt: '2026-12-20',
  },
}

export const SHARD_ADDITIONS: Scholarship[] = [
  {
    id: 'exp-gap2-bnbu-international-freshman-scholarship',
    slug: 'exp-gap2-bnbu-international-freshman-scholarship',
    name: {
      en: 'BNBU International Undergraduate Freshman Scholarship',
      zh: '北师香港浸会大学国际本科新生入学奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-beijing-normal-hong-kong-baptist-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://admission.bnbu.edu.cn/',
    summary: {
      en: 'Merit-based freshman funding at Beijing Normal–Hong Kong Baptist University (Zhuhai) offering full (¥110,000–¥132,000/yr), 50%, or 30% tuition waivers plus up to 4-year on-campus housing waivers for top international entrants.',
      zh: '北师香港浸会大学（珠海）面向优秀外国籍高中毕业生设立的新生入学奖学金，设全免（¥11万–¥13.2万/学年）、50% 或 30% 学费减免，并可搭配最长四年宿舍住宿费减免。',
    },
    eligibility: [
      {
        en: 'Foreign passport holders applying to full-time undergraduate degree programs at BNBU',
        zh: '报考北师香港浸会大学全日制本科专业的外籍高中毕业生',
      },
      {
        en: 'Assessed on academic transcripts, high school credentials, and admission interview performance',
        zh: '依据高中阶段学业成绩、国际学历背景及入学面试表现择优评定',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-buct-presidential-bgs-scholarship',
    slug: 'exp-gap2-buct-presidential-bgs-scholarship',
    name: {
      en: 'BUCT Presidential & Beijing Government International Scholarship',
      zh: '北京化工大学校长奖学金及北京市政府奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-beijing-university-of-chemical-technology'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://en-sie.buct.edu.cn/main.htm',
    summary: {
      en: 'Institutional and municipal funding at Beijing University of Chemical Technology spanning the BUCT Presidential Scholarship for PhD innovators (tuition, dorm, insurance & stipend) and Beijing Government full/half-year tuition waivers.',
      zh: '北京化工大学来华留学核心资助体系，涵盖面向博士研究生的校长奖学金（含学费、住宿、医保及生活补助）以及面向学历生和进修生的北京市政府全学年/半学年学费减免奖学金。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting age caps (UG <25, Master <35, PhD <40) and language benchmarks',
        zh: '符合年龄限制（本科 <25、硕士 <35、博士 <40 岁）及语言要求的非中国籍公民',
      },
      {
        en: 'Presidential PhD applicants require a BUCT supervisor pre-acceptance letter; BGS excludes CSC holders',
        zh: '博士校长奖学金须附北化导师接收意向函；北京市政府奖学金不可与 CSC 兼得',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-bucm-bgs-freshman-scholarship',
    slug: 'exp-gap2-bucm-bgs-freshman-scholarship',
    name: {
      en: 'BUCM International Student & Beijing Government Scholarship',
      zh: '北京中医药大学来华留学生及北京市外国留学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-beijing-university-of-chinese-medicine'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://iec.bucm.edu.cn/',
    summary: {
      en: 'Tuition-focused awards at Beijing University of Chinese Medicine combining Beijing Foreign Students Scholarship tiers and BUCM Freshman Scholarships for outstanding TCM, acupuncture, and Chinese materia medica entrants.',
      zh: '北京中医药大学面向中医学、针灸推拿学、中药学等特色专业国际学生设立的北京市外国留学生奖学金与校级新生奖学金，提供全额或部分学费减免。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to BUCM undergraduate, master, or doctoral degree programs',
        zh: '获北京中医药大学本硕博学历项目录取的优秀非中国籍公民',
      },
      {
        en: 'Must meet HSK proficiency and BUCM entrance examination/interview criteria',
        zh: '须达到对应专业汉语水平（HSK）及学院入学考核或面试要求',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-cnu-bgs-international-scholarship',
    slug: 'exp-gap2-cnu-bgs-international-scholarship',
    name: {
      en: 'Capital Normal University Beijing Government Scholarship',
      zh: '首都师范大学北京市外国留学生政府奖学金',
    },
    providerType: 'city',
    universityIds: ['uni-capital-normal-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://cie.cnu.edu.cn/lhlx/rxsq/index.htm',
    summary: {
      en: 'Beijing Municipal Government Scholarship administered by Capital Normal University College of International Education across tiered Class A/B/C grants covering full or partial tuition for degree and non-degree entrants.',
      zh: '首都师范大学国际文化学院承办的北京市外国留学生政府奖学金，设 A/B/C 分档资助，覆盖全日制学历生及部分进修项目的全额或部分学费。',
    },
    eligibility: [
      {
        en: 'Foreign passport holders in good health meeting CNU age limits (UG <25, MA <35, PhD <40)',
        zh: '持有效外国护照、身心健康且符合学历年龄规定（本 <25、硕 <35、博 <40 岁）',
      },
      {
        en: 'Open to incoming degree applicants and eligible self-funded continuing students not holding other government awards',
        zh: '面向新申请学历生及未获其他各级政府同类奖学金的在读优秀自费生',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-cafa-bgs-international-scholarship',
    slug: 'exp-gap2-cafa-bgs-international-scholarship',
    name: {
      en: 'CAFA Beijing Municipal Government International Student Scholarship',
      zh: '中央美术学院北京市政府外国留学生奖学金',
    },
    providerType: 'city',
    universityIds: ['uni-central-academy-of-fine-arts'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.cafa.edu.cn/',
    summary: {
      en: 'Municipal tuition funding administered under the Central Academy of Fine Arts Beijing Government Scholarship regulations, providing full or partial tuition remission for fine arts and design international students.',
      zh: '依据《中央美术学院北京市政府奖学金管理办法》实施的来华留学专项经费资助，为央美美术、设计及艺术理论类优秀国际学生提供全额或部分学费减免。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to CAFA foundation, bachelor, master, or doctoral programs',
        zh: '获中央美术学院预科、本科、硕士或博士项目录取的非中国籍学生',
      },
      {
        en: 'Evaluated based on portfolio review, academic transcripts, and annual study performance',
        zh: '依据专业作品集考核、入学学业成绩及在校年度综合表现评审',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-ccom-bgs-international-scholarship',
    slug: 'exp-gap2-ccom-bgs-international-scholarship',
    name: {
      en: 'CCOM Beijing Foreign Students Scholarship',
      zh: '中央音乐学院北京市外国留学生奖学金',
    },
    providerType: 'city',
    universityIds: ['uni-central-conservatory-of-music'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://liuxue.ccom.edu.cn/',
    summary: {
      en: 'Dedicated municipal tuition scholarship at the Central Conservatory of Music prioritizing doctoral entrants, top-scoring master/bachelor examinees, and department-nominated continuing students (up to 4 years for degrees).',
      zh: '中央音乐学院“北京市外国留学生奖学金”，学费资助最长 4 学年（进修生不超 1 学年），优先资助录取的自费博士及入学考试成绩优异的硕博本科新生与在校优等生。',
    },
    eligibility: [
      {
        en: 'Admitted self-funded PhD students and top-scoring MA/BA entrance examinees at CCOM',
        zh: '获中央音乐学院录取的自费博士生及入学考试成绩优异的硕士、本科新生',
      },
      {
        en: 'Continuing international students nominated by CCOM academic departments',
        zh: '由中央音乐学院各教学系择优推荐并在校正式注册的外国留学生',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-ccmusic-bgs-international-scholarship',
    slug: 'exp-gap2-ccmusic-bgs-international-scholarship',
    name: {
      en: 'China Conservatory of Music Beijing Government Scholarship',
      zh: '中国音乐学院北京市政府外国留学生奖学金',
    },
    providerType: 'city',
    universityIds: ['uni-china-conservatory-of-music'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://gjjl.ccmusic.edu.cn/lxs/index.htm',
    summary: {
      en: 'Beijing Municipal Government tuition offset scholarship at China Conservatory of Music supporting incoming and continuing international music students across composition, performance, and musicology tracks.',
      zh: '中国音乐学院面向国际学生设立的北京市政府外国留学生奖学金，用于减免或抵扣作曲、音乐表演及音乐学等专业新生与在校生的学费。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens holding valid foreign passports admitted to China Conservatory degree or visiting tracks',
        zh: '持有效外国护照且获中国音乐学院学历或进修项目录取的非中国籍学生',
      },
      {
        en: 'Must satisfy Chinese language (HSK) and conservatory professional audition standards',
        zh: '须满足相应汉语水平（HSK）要求并通过学院专业考核及年度评定',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-cjlu-zhejiang-freshmen-scholarship',
    slug: 'exp-gap2-cjlu-zhejiang-freshmen-scholarship',
    name: {
      en: 'CJLU Freshmen & Zhejiang Provincial Government Scholarship',
      zh: '中国计量大学国际学生新生奖学金及浙江省政府来华留学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-china-jiliang-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://gjjyxy.cjlu.edu.cn/',
    summary: {
      en: 'Combined institutional and provincial funding at China Jiliang University featuring the CJLU Freshmen Scholarship (1st Class full 1st-year tuition; 2nd/3rd tiers) alongside Zhejiang Government Class A (PG) and Class B (UG) grants.',
      zh: '中国计量大学校级与省级双轨资助项目，包括校级国际新生奖学金（一等奖免首学年全额学费，设二三等奖）及浙江省政府来华留学生奖学金（A 类研究生、B 类本科生）。',
    },
    eligibility: [
      {
        en: 'Non-Chinese degree entrants applying to CJLU Bachelor or Master programs',
        zh: '报考中国计量大学全日制本科或硕士学历项目的非中国籍新生',
      },
      {
        en: 'Evaluated on prior academic transcripts and IELTS, TOEFL, or HSK proficiency scores',
        zh: '依据前置学历成绩单及雅思、托福或 HSK 语言成绩综合择优评审',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-gdpu-institutional-scholarship',
    slug: 'exp-gap2-gdpu-institutional-scholarship',
    name: {
      en: 'GDPU International Student Institutional & Tuition Waiver Scholarship',
      zh: '广东药科大学来华留学生校内奖学金及学费减免项目',
    },
    providerType: 'university',
    universityIds: ['uni-guangdong-pharmaceutical-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.gdpu.edu.cn/zsyjy/gjxszs.htm',
    summary: {
      en: 'University-level merit and transition tuition relief administered by Guangdong Pharmaceutical University School of International Education for international degree entrants and language-to-degree students, complementing provincial awards.',
      zh: '广东药科大学国际教育学院设立的校内国际学生奖学金及学费减免政策，面向优秀学历生及汉语进修转入专业学习的学生提供年度学费优惠或奖励。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens enrolled in or transitioning into GDPU pharmacy/medicine degree programs',
        zh: '就读或由语言项目转入广东药科大学医药类学历专业的非中国籍国际学生',
      },
      {
        en: 'Strong academic standing, attendance, and compliance with university regulations',
        zh: '学业成绩优异、出勤率良好且遵守中国法律法规与校纪校规',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-hbu-president-hebei-gov-scholarship',
    slug: 'exp-gap2-hbu-president-hebei-gov-scholarship',
    name: {
      en: 'Hebei University President & Hebei Provincial Government Scholarship',
      zh: '河北大学校长奖学金及河北省政府来华留学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-hebei-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://ciee.hbu.edu.cn/en/home/list?did=6&pid=5',
    summary: {
      en: 'Institutional and provincial funding at Hebei University (Baoding) spanning the HBU President Scholarship and Hebei Provincial Government Scholarship, offering tuition waivers and tiered living or housing assistance across degree levels.',
      zh: '河北大学（保定）面向优秀自费国际学生设立的校长奖学金及河北省政府来华留学生奖学金，覆盖本科与研究生层次的学费减免及分档住宿/生活费资助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese self-funded applicants or continuing students in HBU Bachelor, Master, or PhD programs',
        zh: '报考或就读河北大学本硕博项目的自费非中国籍优秀学生',
      },
      {
        en: 'Must apply through HBU College of International Exchange and Education (CIEE)',
        zh: '须通过河北大学国际交流与教育学院按年度简章提交申请材料',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-jiangnan-taihu-jiangsu-scholarship',
    slug: 'exp-gap2-jiangnan-taihu-jiangsu-scholarship',
    name: {
      en: 'Jiangnan University Taihu, President & Jiangsu Government Scholarship',
      zh: '江南大学太湖奖学金、校长奖学金及留学江苏政府奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-jiangnan-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://studyabroad.jiangnan.edu.cn/',
    summary: {
      en: 'Multi-track degree scholarships at Double First-Class Jiangnan University (Wuxi), spanning the Taihu Scholarship for self-funded students, President Scholarship for tuition-waived honorees, and Jiangsu Provincial Government Scholarship.',
      zh: '双一流高校江南大学（无锡）多轨奖学金体系，涵盖面向自费优等生的太湖奖学金、面向免学费优等生的校长奖学金，以及留学江苏政府奖学金（本硕博分档资助）。',
    },
    eligibility: [
      {
        en: 'Non-Chinese full-time Bachelor, Master, or PhD students at Jiangnan University',
        zh: '江南大学全日制本科、硕士及博士非中国籍学历国际学生',
      },
      {
        en: 'Taihu & President awards require strong academic/research performance; Gong Tiecheng awards target Belt & Road undergraduates',
        zh: '太湖与校长奖学金依学业科研及综合表现每年 9–10 月评定；另设面向“一带一路”本科生的龚铁城奖学金',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-bift-bgs-international-scholarship',
    slug: 'exp-gap2-bift-bgs-international-scholarship',
    name: {
      en: 'BIFT Beijing Government International Student Scholarship',
      zh: '北京服装学院北京市政府外国留学生奖学金',
    },
    providerType: 'city',
    universityIds: ['uni-moe-4111010012'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://gjy.bift.edu.cn/zsxx/6e3639c5d7b04bb080a6cd4f9e1e1dcf.htm',
    summary: {
      en: 'Beijing Municipal Government tuition grant at Beijing Institute of Fashion Technology across Class A–D tiers (Class A covers full 1-year tuition), supporting fashion, design, and engineering international students.',
      zh: '北京服装学院北京市政府外国留学生奖学金，设 A/B/C/D 等级（A 类一般免除一学年全额学费），资助服装设计、艺术与工程类优秀学历国际学生。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens holding valid foreign passports applying to BIFT degree programs',
        zh: '持有效外国护照报考北京服装学院本科或研究生学历项目的非中国籍公民',
      },
      {
        en: 'Assessed on application credentials, art/design portfolio, interview, and HSK proficiency',
        zh: '依据入学申请材料、艺术作品集、面试表现及 HSK 汉语水平综合评定',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-bigc-bgs-institutional-scholarship',
    slug: 'exp-gap2-bigc-bgs-institutional-scholarship',
    name: {
      en: 'BIGC Institutional & Beijing Municipal Government Scholarship',
      zh: '北京印刷学院校级住宿奖学金及北京市政府学费奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-moe-4111010015'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'full',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://sie.bigc.edu.cn/apply/a9bc20ec94704c408e16a51060702536.htm',
    summary: {
      en: 'Merit-based funding at Beijing Institute of Graphic Communication combining the Beijing Municipal Government Scholarship (~¥20,000/yr tuition waiver) and BIGC Institutional Scholarship (~¥19,000/yr accommodation waiver), automatically reviewed on admission.',
      zh: '北京印刷学院面向国际学位生设立的双轨奖学金，包括北京市政府奖学金（约 ¥20,000/学年学费减免）及北印校级奖学金（约 ¥19,000/学年住宿费减免），申请学位时自动纳入评审。',
    },
    eligibility: [
      {
        en: 'International applicants to BIGC undergraduate or master degree programs',
        zh: '报考北京印刷学院全日制本科或硕士学历项目的国际学生',
      },
      {
        en: 'No separate application required; competitively awarded based on academic merit',
        zh: '无需单独提交奖学金申请表，学校依据学业成绩择优自动评定',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-bua-international-bgs-scholarship',
    slug: 'exp-gap2-bua-international-bgs-scholarship',
    name: {
      en: 'BUA International Student & Beijing Government Scholarship',
      zh: '北京农学院来华留学生奖学金及北京市政府奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-moe-4111010020'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://english.bua.edu.cn/lnternational_Students/Admission.htm',
    summary: {
      en: 'Combined Beijing Government (Class A/B/C tuition and housing support) and Beijing University of Agriculture institutional tuition waivers (awarded after 1 year of study based on academic performance).',
      zh: '北京农学院来华留学生资助体系，涵盖北京市政府奖学金（A/B/C 类学费与住宿资助）及北京农学院校级奖学金（在读满一学年后按学业综合表现评定全免或部分学费）。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting BUA degree or foundation entry and HSK proficiency requirements',
        zh: '符合北京农学院学历或预科录取标准及汉语水平（HSK）要求的非中国籍学生',
      },
      {
        en: 'BUA institutional scholarships evaluate students after completing at least one academic year at BUA',
        zh: '校级奖学金须在北京农学院学习满一学年后依据GPA及综合表现申报',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-ccmu-bgs-international-scholarship',
    slug: 'exp-gap2-ccmu-bgs-international-scholarship',
    name: {
      en: 'Capital Medical University Beijing Foreign Students Scholarship',
      zh: '首都医科大学北京市外国留学生奖学金',
    },
    providerType: 'city',
    universityIds: ['uni-moe-4111010025'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://gjxy.ccmu.edu.cn/zsxx_8209/',
    summary: {
      en: 'Beijing Foreign Students Scholarship administered by Capital Medical University International School to offset tuition or living expenses for high-achieving international students in clinical and biomedical degrees.',
      zh: '首都医科大学国际学院组织评审的北京市外国留学生奖学金，用于资助临床医学及相关医药学科成绩优异的来华留学生学费或生活开支。',
    },
    eligibility: [
      {
        en: 'Self-funded non-Chinese students enrolled in or admitted to CCMU medical degree programs',
        zh: '获首都医科大学医学学历项目录取或在校就读的自费非中国籍学生',
      },
      {
        en: 'Merit review based on academic GPA, clinical/course performance, and CCMU International School rules',
        zh: '依据在校或前置学业成绩及首都医科大学国际学院年度评定办法择优授予',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-cupes-bgs-csc-scholarship',
    slug: 'exp-gap2-cupes-bgs-csc-scholarship',
    name: {
      en: 'CUPES Beijing Foreign Students & Postgraduate Scholarship',
      zh: '首都体育学院北京市外国留学生奖学金（含硕博研究轨道）',
    },
    providerType: 'city',
    universityIds: ['uni-moe-4111010029'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://sie-lb.cupes.edu.cn/lxsq/xmjs/bsxm/413eed781a2e475189b7d72fa1ade3f2.htm',
    summary: {
      en: 'Municipal and graduate scholarship pathways at Capital University of Physical Education and Sports, covering Beijing Foreign Students Scholarship Class A/B/C (tuition & housing) alongside CSC High-Level Postgraduate full support.',
      zh: '首都体育学院来华留学生奖学金体系，涵盖北京市外国留学生奖学金 A/B/C 类（免学费与住宿资助）及 CSC 高水平研究生全额奖学金项目。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health applying to CUPES foundation, bachelor, master, doctoral, or language tracks',
        zh: '身心健康且报考首都体育学院预科、本硕博或语言项目的非中国籍公民',
      },
      {
        en: 'Language benchmarks typically HSK 4+ (Master) or HSK 5+ (PhD) for Chinese-taught degrees',
        zh: '中文授课硕博项目通常需分别达到 HSK 4 级及 HSK 5 级及以上水平',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-nacta-bgs-international-scholarship',
    slug: 'exp-gap2-nacta-bgs-international-scholarship',
    name: {
      en: 'NACTA Beijing Government Scholarship for International Students',
      zh: '中国戏曲学院北京来华留学生政府奖学金',
    },
    providerType: 'city',
    universityIds: ['uni-moe-4111010049'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.nacta.edu.cn/xwgg/zsxx/lxszs/11f444989cf341169e6ff5155b79c33d.htm',
    summary: {
      en: 'Beijing Municipal Government Scholarship at The National Academy of Chinese Theatre Arts across Class A (tuition, dorm, stipend, insurance), Class B (tuition, dorm, insurance), and Class C (tuition & insurance) for up to full degree duration.',
      zh: '中国戏曲学院“北京来华留学生政府奖学金”，设 A 类（学费、住宿、生活费及医保）、B 类（学费、住宿及医保）和 C 类（学费及医保），覆盖本科、硕博及不超过一学年的进修生。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens meeting age limits (UG <25, MA <35, PhD <40) and Chinese language rules',
        zh: '符合年龄要求（本 <25、硕 <35、博 <40 岁）及汉语水平要求的非中国籍公民',
      },
      {
        en: 'Priority for applicants with distinguished theatre-arts portfolios or awards',
        zh: '在戏曲艺术专业领域拥有突出作品或获奖经历的申请者优先考虑',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-bda-bgs-international-scholarship',
    slug: 'exp-gap2-bda-bgs-international-scholarship',
    name: {
      en: 'Beijing Dance Academy Beijing Government International Scholarship',
      zh: '北京舞蹈学院北京市外国留学生政府奖学金',
    },
    providerType: 'city',
    universityIds: ['uni-moe-4111010051'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://international.bda.edu.cn/',
    summary: {
      en: 'Beijing Municipal Government Scholarship implemented under Beijing Dance Academy international student regulations, supporting full or partial tuition waivers, dormitory subsidies, stipends in top tiers, and medical insurance.',
      zh: '依据《北京舞蹈学院来华留学生政府奖学金管理及实施办法》设立的北京市政府奖学金，覆盖全额或部分学费、校内住宿补助、部分档位生活津贴及综合医疗保险。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to BDA Bachelor or Master dance programs',
        zh: '获北京舞蹈学院本科或硕士舞蹈类学历项目录取的非中国籍学生',
      },
      {
        en: 'Evaluated via BDA professional dance audition, academic records, and annual review',
        zh: '结合专业舞蹈考核、学业成绩及在校年度评定结果择优资助',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-buu-bgs-international-scholarship',
    slug: 'exp-gap2-buu-bgs-international-scholarship',
    name: {
      en: 'Beijing Union University Beijing Government & Institutional Scholarship',
      zh: '北京联合大学北京市政府奖学金及校级外国留学生奖学金',
    },
    providerType: 'city',
    universityIds: ['uni-moe-4111011417'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://www.buu.edu.cn/',
    summary: {
      en: 'Municipal and institutional tuition scholarships at Beijing Union University awarded across 1st Class (1-year or 1-semester tuition waiver) and 2nd Class (50% tuition waiver) tiers for degree and language students.',
      zh: '北京联合大学依据北京市及校级外国留学生奖学金管理办法设立的资助项目，分设一等奖（抵扣一学年或一学期学费）和二等奖（半额学费减免），覆盖本科生及语言生。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to or studying in BUU undergraduate or language programs',
        zh: '获北京联合大学录取或在校就读的本科及语言项目非中国籍学生',
      },
      {
        en: 'Reviewed annually by academic departments and BUU International Exchange Office',
        zh: '由所在二级学院教研室及学校国际交流与合作处按年度综合评定并公示',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-gap2-sumhs-shanghai-gov-scholarship',
    slug: 'exp-gap2-sumhs-shanghai-gov-scholarship',
    name: {
      en: 'SUMHS Shanghai Government Scholarship (SGS Class A & B)',
      zh: '上海健康医学院上海市外国留学生政府奖学金（A/B 类）',
    },
    providerType: 'city',
    universityIds: ['uni-moe-4131010262'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: true,
      stipendCnyPerMonth: 2500,
    },
    deadline: null,
    applicationUrl: 'https://iec.sumhs.edu.cn/lxszs/list.htm',
    summary: {
      en: 'Shanghai Government Scholarship hosted by Shanghai University of Medicine & Health Sciences across Class A (full tuition, campus housing, comprehensive insurance & ¥2,500/mo UG stipend) and Class B (tuition & insurance).',
      zh: '上海健康医学院作为“上海市外国留学生政府奖学金”接收高校承办的资助项目，设 A 类（免学费、校内住宿、综合医保及本科 ¥2,500/月生活费）及 B 类（免学费及综合医保）。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to SUMHS health sciences & medical undergraduate degrees',
        zh: '报考上海健康医学院临床、护理、生物医学工程等本科专业的非中国籍公民',
      },
      {
        en: 'Chinese-taught tracks typically require HSK 4+ and standard Study in Shanghai physical exam/clearance',
        zh: '中文授课项目通常须达 HSK 4 级及以上，并符合“留学上海”体检与无犯罪记录要求',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-20',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
]
