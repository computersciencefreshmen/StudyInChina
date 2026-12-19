import type { Scholarship } from '../types'
import type { ScholarshipEnrichment } from '../scholarship-2027-enrichment'

export const SHARD_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  'gap-wave7-nau-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full, partial, individual & HSK tiers (per NAU rules)',
      zh: '全额、部分、单项及 HSK 奖学金梯度（按南审校级标准）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Recurring institutional review: Sep–Oct (confirm 2027 notice)',
      zh: '常规校内评定窗口：9 月至 10 月（待 2027 当期通知确认）',
    },
    degreeScope: {
      en: 'Degree & Chinese Language Students',
      zh: '国际学历生与汉语进修生',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens enrolled or admitted at NAU',
      zh: '南京审计大学录取或在校的非中国籍国际学生',
    },
    officialSourceUrl:
      'https://lxsy.nau.edu.cn/_upload/article/files/c2/a0/641c09464e27ac58077b6658bd2a/d0954462-566a-4fd7-a885-47bfe8aede61.pdf',
    missingFieldsNote: {
      en: '2027 cycle opening notice & exact dormitory/living subsidy breakdown to confirm on lxsy.nau.edu.cn',
      zh: '2027 年度开放通知及住宿、生活费具体明细需以南审国际学院当期公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave7-ynufe-da-yi-scholarship': {
    tuition: 'none',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CNY 5,000/yr merit grant (approx. 5–10 enrolled recipients)',
      zh: '一次性/年度奖励 ¥5,000/年（约 5–10 名在校生）',
    },
    accommodation: 'none',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Post-enrollment campus review per annual YUFE notice',
      zh: '入学后按云南财经大学校内通知定期评定',
    },
    degreeScope: {
      en: 'Enrolled International Students (YUFE)',
      zh: '云南财经大学在校国际学生',
    },
    nationalityScope: {
      en: 'Non-Chinese students already enrolled at YUFE',
      zh: '已在云南财经大学注册就读的非中国籍学生',
    },
    officialSourceUrl: 'https://www.ynufe.edu.cn/en/info/1351/1941.htm',
    missingFieldsNote: {
      en: '2027 post-enrollment nomination dates announced internally by YUFE International Student Office',
      zh: '2027 年度校内申报具体日期由云南财大国际学生管理部门另行通知',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave7-ytu-high-level-student-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tier 1: 1-yr Tuition + Dorm · Tier 2: 1-yr Tuition waiver',
      zh: '一档免一学年学费与住宿 · 二档免一学年学费',
    },
    accommodation: 'full',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/summer graduate review (confirm 2027 notice)',
      zh: '年度高水平研究生奖学金评审（待 2027 新通知确认）',
    },
    degreeScope: {
      en: 'Master / Doctorate (High-Level Graduate)',
      zh: '高水平国际硕士 / 博士研究生',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Yantai University',
      zh: '报考烟台大学高水平研究生项目的非中国籍申请人',
    },
    officialSourceUrl: 'https://isc.ytu.edu.cn/info/1031/1507.htm',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date & renewal terms for subsequent years to confirm on isc.ytu.edu.cn',
      zh: '2027 具体截止日及后续学年续评条件以烟台大学国际教育交流学院公布为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave7-zafu-university-awards': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '50% tuition waiver (Degree) or CNY 6,000 (Language)',
      zh: '学历生减免 50% 学费 · 语言生奖励 ¥6,000（按年度评审）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Autumn intake admission review (confirm 2027 bulletin)',
      zh: '随秋季国际学生招生同步审核（待 2027 简章确认）',
    },
    degreeScope: {
      en: 'Degree (Bachelor / Graduate) & Chinese Language',
      zh: '学历生（本/硕/博）及汉语进修生',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants to Zhejiang A&F University',
      zh: '报考浙江农林大学的非中国籍国际学生',
    },
    officialSourceUrl: 'https://iec.zafu.edu.cn/info/1008/6736.htm',
    missingFieldsNote: {
      en: '2027 intake cutoff and renewal GPA requirements pending updated ZAFU admission guide',
      zh: '2027 届截止日期及年度续评绩点要求待浙农林大新版简章发布后确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-2-bwu-international-student-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'First- & second-class awards (Beijing Municipal + BWU funds)',
      zh: '依托北京市与校级经费设立一、二等奖学金（分档减免学费）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/autumn assessment per BWU regulations',
      zh: '按北京物资学院年度或学期奖学金评定公告申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Language (BWU)',
      zh: '本科 / 硕士 / 语言进修生（北京物资学院）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens admitted to or studying at BWU',
      zh: '北京物资学院录取或在校的非中国籍学生',
    },
    officialSourceUrl:
      'https://is.bwu.edu.cn/beijingwuzixueyuanwaiguoliuxueshengjiangxuejinguanlibanfa.pdf',
    missingFieldsNote: {
      en: 'Current-year RMB tier values and 2027 application deadline not published in standing rules PDF',
      zh: '当期各等次人民币资助额度与 2027 截止日未在常设管理办法中列明',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-2-cuz-undergraduate-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '3 undergraduate tuition-waiver tiers (partial to full Year-1)',
      zh: '国际本科生三档学费减免奖学金（具体档位按评定结果核定）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Considered alongside annual undergraduate admission cycle',
      zh: '随浙江传媒学院年度国际本科招生周期评审',
    },
    degreeScope: {
      en: 'Bachelor (Undergraduate)',
      zh: '国际本科生',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate applicants to CUZ',
      zh: '报考浙江传媒学院的非中国籍本科新生',
    },
    officialSourceUrl: 'https://sie.cuz.edu.cn/English/Application1/Scholarship.htm',
    missingFieldsNote: {
      en: 'Exact 2027 closing date and per-tier RMB waiver percentages to verify on sie.cuz.edu.cn',
      zh: '2027 精确截止日与三档具体减免比例待浙江传媒学院国际处更新确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-2-nwupl-belt-road-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition + Dorm + Insurance + living allowance',
      zh: '免学费 + 校内住宿 + 综合医保 + 基本生活补贴',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/summer selection window (confirm 2027 notice)',
      zh: '年度春季/夏季遴选窗口（待西北政法大学 2027 通知确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Belt & Road)',
      zh: '本科 / 硕士 / 博士（“一带一路”专项）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from Belt & Road partner countries',
      zh: '来自“一带一路”沿线国家的非中国籍优秀新生',
    },
    officialSourceUrl: 'https://gjc.nwupl.edu.cn/lhlh/zcfg/87727.htm',
    missingFieldsNote: {
      en: 'Exact monthly living-allowance figure & 2027 application cutoff to verify with NWUPL International Office',
      zh: '月生活补贴具体定额及 2027 申请截止日须向西北政法大学国际处核实',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-2-suep-university-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Classes 1–3: up to Full Tuition + Dorm + Insurance + Stipend',
      zh: '校级一至三等奖：最高含全额学费、住宿、医保及生活资助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated with annual admission intake (spring/early summer)',
      zh: '随上海电力大学年度国际招生同步评审（通常春末夏初）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (SUEP)',
      zh: '本科 / 硕士 / 博士（上海电力大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to SUEP',
      zh: '报考上海电力大学的非中国籍学历生',
    },
    officialSourceUrl:
      'https://fao.shiep.edu.cn/_upload/article/files/5a/08/9d8d7e404f879c420bed0297b055/261babb3-636a-4aa3-a43c-13ed593abddc.pdf',
    missingFieldsNote: {
      en: 'Separate 2027 scholarship-only cutoff and exact tier stipend figures pending 2027 brochure',
      zh: '2027 年度独立截止日期与各等次月生活费细则待新版招生简章公布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-bit-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Multi-tier: partial tuition up to Tuition + Dorm + Stipend + Ins.',
      zh: '多档梯度：从部分学费减免到全额学费、住宿、生活费及保险',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical annual window: Oct – Apr (confirm 2027 rounds on isc.bit.edu.cn)',
      zh: '往年常规批次窗口：10 月至次年 4 月（待北理工 2027 轮次确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (BIT)',
      zh: '本科 / 硕士 / 博士（北京理工大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants meeting BIT academic & language rules',
      zh: '符合北理工学术与语言要求的非中国籍申请者',
    },
    officialSourceUrl:
      'https://isc.bit.edu.cn/aboutbit/faq/3714638c555d436b815ec089176975e4.htm',
    missingFieldsNote: {
      en: '2027 round-by-round deadlines & monthly stipend schedule pending BIT 2027 guide',
      zh: '2027 各批次关网时间与具体生活费档位待北理工留办新简章确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-csust-outstanding-international-student-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '1st, 2nd, 3rd & individual merit awards (enrolled/incoming)',
      zh: '设一、二、三等奖及单项优秀奖（具体额度按当期公告核定）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual academic evaluation (confirm 2027 notice on csust.edu.cn)',
      zh: '年度评奖周期（待长沙理工大学国际学院 2027 通知确认）',
    },
    degreeScope: {
      en: 'Full-Time International Degree Students',
      zh: '全日制来华学历国际学生',
    },
    nationalityScope: {
      en: 'Non-Chinese full-time students at CSUST',
      zh: '长沙理工大学全日制非中国籍学生',
    },
    officialSourceUrl: 'https://www.csust.edu.cn/gjxy/info/1190/2346.htm',
    missingFieldsNote: {
      en: 'Current-year RMB award amounts and 2027 nomination dates not published in standing rules',
      zh: '当期各等次具体人民币金额及 2027 申报截止日未在常设制度中公布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-gznu-chinese-language-scholarship-fall-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full: Tuition+Dorm+Ins · Half: 50% Tuition+Dorm+Ins',
      zh: '全额：免学费+住宿+医保 · 半额：免 50% 学费+住宿+医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior Fall reference cutoff: May 30 (verify 2027 language notice)',
      zh: '参考往年秋季截止：5 月 30 日（待 2027 语言生简章确认）',
    },
    degreeScope: {
      en: 'Non-Degree Chinese Language Study',
      zh: '非学历汉语进修生',
    },
    nationalityScope: {
      en: 'Self-sponsored non-Chinese language applicants to GZNU',
      zh: '申请贵州师范大学汉语进修的外国籍个人申请人',
    },
    officialSourceUrl: 'https://sie.gznu.edu.cn/info/1771/89595.htm',
    missingFieldsNote: {
      en: '2027 Fall Chinese-language scholarship quota & deadline pending sie.gznu.edu.cn update',
      zh: '2027 秋季汉语进修奖学金名额与截止日待贵州师大官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-hdu-sonis-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '1st Class: Yr-1 Tuition + Dorm · 2nd Class: Yr-1 Tuition',
      zh: '一等奖免第一学年学费与住宿 · 二等奖免第一学年学费',
    },
    accommodation: 'partial',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated with annual degree admission (typically spring)',
      zh: '随杭州电子科技大学年度国际学历招生同步评定（通常春季）',
    },
    degreeScope: {
      en: 'New International Degree Students (Year 1)',
      zh: '国际学历新生（第一学年资助）',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming degree applicants to HDU',
      zh: '报考杭州电子科技大学的非中国籍学历新生',
    },
    officialSourceUrl:
      'https://intedu.hdu.edu.cn/intedu_en/2026/0317/c13972a290327/page.htm',
    missingFieldsNote: {
      en: '2027 intake admission/scholarship closing date to confirm on intedu.hdu.edu.cn',
      zh: '2027 届具体申请截止日期需在杭州电子科技大学国际教育学院官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-hqu-international-chinese-language-teachers-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'CLEC Full: Tuition + Dorm + ¥2,500/mo + Insurance',
      zh: 'CLEC 全额：免学费 + 宿舍 + ¥2,500/月生活费 + 综合医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior Fall reference cutoff: May 15 (CLEC + HQU dual portal)',
      zh: '参考往年秋季截止：5 月 15 日（须同步填报 CLEC 与华大系统）',
    },
    degreeScope: {
      en: '4-Yr Bachelor / 11-Mo & 5-Mo Chinese Education (ICLT)',
      zh: '四年制本科 / 11 个月及 5 个月国际中文教育研修',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK & age rules',
      zh: '符合 CLEC HSK 与年龄要求的非中国籍学生',
    },
    officialSourceUrl: 'https://zsc.hqu.edu.cn/info/1081/8892.htm',
    missingFieldsNote: {
      en: '2027 CLEC batch host availability & HQU internal cutoff to verify on zsc.hqu.edu.cn',
      zh: '2027 年度华侨大学可接收批次及校内网申截止日以招生处公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-jsu-presidential-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Separate Bachelor, Master & PhD tuition/housing grant tiers',
      zh: '本科、硕士、博士分层次设学费减免与住宿补贴档位',
    },
    accommodation: 'full',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Upload form during JSU online admission (rolling/spring cycle)',
      zh: '随江苏大学网申系统同步提交申请表（待 2027 轮次日期确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (JSU)',
      zh: '本科 / 硕士 / 博士（江苏大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree freshmen applying to Jiangsu University',
      zh: '报考江苏大学学历项目的非中国籍新生',
    },
    officialSourceUrl:
      'https://oec.ujs.edu.cn/en/SCHOLARSHIPS/JSU_Presidential_Scholarship.htm',
    missingFieldsNote: {
      en: '2027 cutoff date & exact RMB reduction by degree tier to verify on oec.ujs.edu.cn',
      zh: '2027 截止日期及本硕博各档具体减免额度以江大海外教育学院公布为准',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-mnnu-outstanding-international-student-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 1000,
    stipendRangeNote: {
      en: 'Grad: ¥34,000/yr (¥22k tuition + ¥12k living = ¥1,000/mo eq.)',
      zh: '硕博 ¥34,000/学年（学费 ¥22,000 + 生活费 ¥12,000，折合 ¥1,000/月）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior annual cycle cutoff: Jun 20 (verify 2027 admission guide)',
      zh: '参考往年截止：6 月 20 日（以闽南师大 2027 招生简章为准）',
    },
    degreeScope: {
      en: 'Master / PhD / Bachelor / Language / Prep',
      zh: '硕博 / 本科 / 语言进修 / 预科新生',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming students at Minnan Normal University',
      zh: '闽南师范大学招收的非中国籍国际新生',
    },
    officialSourceUrl: 'https://oes.mnnu.edu.cn/info/1024/5857.htm',
    missingFieldsNote: {
      en: '2027 June closing date and Bachelor/Language RMB tiers to confirm on oes.mnnu.edu.cn',
      zh: '2027 年 6 月具体截止日及本科/语言生各档金额待官网新简章确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-nufe-international-student-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Freshmen, academic & special awards (tiered tuition/grant support)',
      zh: '涵盖新生、学业与专项奖学金（按校级分档资助）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual freshman & continuing-student review (confirm 2027 window)',
      zh: '年度新生及在校生评定窗口（待南京财经大学 2027 通知确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master (NUFE)',
      zh: '本科 / 硕士（南京财经大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants and enrolled students at NUFE',
      zh: '南京财经大学非中国籍新生及在校生',
    },
    officialSourceUrl: 'https://english.nufe.edu.cn/info/1105/1478.htm',
    missingFieldsNote: {
      en: '2027 application deadline and exact freshman award amounts pending english.nufe.edu.cn update',
      zh: '2027 申请截止日及新生档位具体金额待南财英文官网更新确认',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-nxu-international-student-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Institutional degree scholarship (amounts confirmed per annual notice)',
      zh: '宁夏大学校级来华留学奖学金（具体资助标准以当年简章为准）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring admission review (confirm 2027 notice on hzjl.nxu.edu.cn)',
      zh: '年度春季招生期间评审（待宁夏大学国际教育学院 2027 通知确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Ningxia University',
      zh: '报考宁夏大学学历项目的非中国籍学生',
    },
    officialSourceUrl: 'https://hzjl.nxu.edu.cn/info/1035/1639.htm',
    missingFieldsNote: {
      en: 'Current RMB tuition/stipend tiers and 2027 closing date not yet published for 2027 intake',
      zh: '2027 届学费减免比例、月生活费标准与截止日期尚待学校新通知公布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-nxu-ningxia-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Ningxia Regional Gov grant at NXU (per annual provincial quota)',
      zh: '宁夏回族自治区政府来华留学奖学金（宁大受理名额按年核定）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Spring provincial nomination cycle via NXU',
      zh: '通常于春季随宁夏大学自治区政府奖学金推荐批次办理',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate',
      zh: '本科 / 硕士 / 博士',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants nominated by Ningxia University',
      zh: '经宁夏大学推荐申报自治区政府奖学金的非中国籍学生',
    },
    officialSourceUrl: 'https://hzjl.nxu.edu.cn/info/1035/1639.htm',
    missingFieldsNote: {
      en: '2027 regional stipend table and exact closing date pending NXU/Ningxia Education Dept notice',
      zh: '2027 年度生活费标准与截止日期待宁夏教育厅及宁大官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-scut-international-scholarship-excellence': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Merit selection from self-sponsored applicants (amounts per cycle)',
      zh: '从自费学历申请人中择优评定（无需单独申请，额度按当期发布）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Automatic review alongside self-sponsored admission rounds',
      zh: '随华南理工大学自费国际学生各录取批次自动参评',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Self-sponsored)',
      zh: '本科 / 硕士 / 博士（自费生自动参评通道）',
    },
    nationalityScope: {
      en: 'Non-Chinese self-sponsored degree applicants at SCUT',
      zh: '报考华南理工大学自费学历项目的非中国籍新生',
    },
    officialSourceUrl: 'https://sie.scut.edu.cn/29046/list.htm',
    missingFieldsNote: {
      en: '2027 tuition-waiver percentage/RMB amounts and intake cutoff to confirm on sie.scut.edu.cn',
      zh: '2027 届具体资助金额与各学位批次申请截止时间需在华工国际教育学院核实',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-sdnu-international-chinese-language-teachers-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'CLEC ICLT standard: Tuition + Dorm + Stipend + Insurance',
      zh: '参照 CLEC 国际中文教师奖学金标准：免学费+住宿+生活费+医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC Spring (~Oct 31) & Fall (~Apr 15 / May 15) batches',
      zh: '按 CLEC 春季（约 10 月底）/ 秋季（约 4 月中或 5 月中）批次申报',
    },
    degreeScope: {
      en: 'Chinese Language & International Chinese Education (ICLT)',
      zh: '汉语研修及国际中文教育学历项目（ICLT）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK & age rules',
      zh: '符合 CLEC HSK 与年龄条件的非中国籍申请者',
    },
    officialSourceUrl: 'https://www.cie.sdnu.edu.cn/lxsgz/jxj/kzxyjxj/xsjxjxm.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 SDNU host tracks and exact CLEC cutoff on cie.sdnu.edu.cn',
      zh: '2027 年度山师大可接收项目类别与精确截止日须在国际教育学院官网核对',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-sdu-international-chinese-language-teachers': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'CLEC ICLT standard: Tuition + Dorm + ¥2,500–¥3,000/mo + Ins.',
      zh: '参照 CLEC 国际中文教师奖学金标准：全免学费住宿 + 月生活费 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC annual Spring/Fall host batches via SDU & cis.chinese.cn',
      zh: '遵循 CLEC 春/秋年度批次（通过 cis.chinese.cn 与山大审核）',
    },
    degreeScope: {
      en: 'Chinese Study / MTCSOL / BA Teaching Chinese',
      zh: '汉语进修 / 国际中文教育硕士 / 汉语言本科',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens aged 16–35 (in-service teachers to 45)',
      zh: '16–35 周岁非中国籍人士（在职中文教师放宽至 45 岁）',
    },
    officialSourceUrl: 'https://istudy.sdu.edu.cn/info/1291/3947.htm',
    missingFieldsNote: {
      en: '2027 SDU-specific batch dates & monthly tier schedule pending text update on istudy.sdu.edu.cn',
      zh: '2027 山大具体批次时间表及分项目生活费细则待留学山大官网文本更新',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-shzu-bingtuan-government-scholarship': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'XPCC (Bingtuan) Gov Scholarship at SHZU (amount per notice)',
      zh: '新疆生产建设兵团来华留学生政府奖学金（石河子大学受理）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring nomination cycle (prior round around March)',
      zh: '年度春季申报推荐（往期参考 3 月前后）',
    },
    degreeScope: {
      en: 'Master / Graduate (Shihezi University)',
      zh: '国际硕士 / 研究生学历项目（石河子大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants to Shihezi University',
      zh: '报考石河子大学研究生的非中国籍申请人',
    },
    officialSourceUrl: 'https://ncxy.shzu.edu.cn/2026/0323/c13505a229944/page.htm',
    missingFieldsNote: {
      en: 'Exact tuition/stipend coverage and 2027 closing date not published in SHZU report',
      zh: '具体学费/生活费资助标准及 2027 申报截止日未在石河子大学报道中公布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-suibe-international-student-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Multi-program institutional awards evaluated per semester/year',
      zh: '校级多项奖学金（每学期或学年末按成绩与表现评定发放）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Semester/academic-year internal review per SUIBE ISO notice',
      zh: '每学期或学年按上经贸留学生办公室公告开展评审',
    },
    degreeScope: {
      en: 'Degree & Language Students (SUIBE)',
      zh: '上海对外经贸大学国际学历生及语言生',
    },
    nationalityScope: {
      en: 'Non-Chinese students admitted or enrolled at SUIBE',
      zh: '上海对外经贸大学录取或在校的非中国籍学生',
    },
    officialSourceUrl: 'https://www.suibe.edu.cn/sis/jxjsz_17118/list.psp',
    missingFieldsNote: {
      en: 'Per-award RMB amounts, degree restrictions & 2027 review dates posted internally per term',
      zh: '各分项奖学金人民币额度、适用层次及 2027 评审时间每学期另行通知',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-suibe-shanghai-government-scholarship-2026': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SGS Class A (Full+Stipend), Class B (Tuition+Ins), Class C',
      zh: '上海市政府奖学金 A 类（全免+生活费）、B 类（学费+医保）、C 类',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual Shanghai Gov window via SUIBE (typically Dec – Mar/Apr)',
      zh: '上海市政府奖学金年度窗口（通常 12 月至次年 3–4 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (SUIBE SGS)',
      zh: '本科 / 硕士 / 博士（上经贸上海市政府奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to SUIBE',
      zh: '报考上海对外经贸大学的非中国籍学历申请人',
    },
    officialSourceUrl: 'https://www.suibe.edu.cn/wsc/2025/1229/c19498a192095/page.htm',
    missingFieldsNote: {
      en: '2027 SUIBE SGS cutoff date and monthly Class A stipend confirmation pending 2027 guide',
      zh: '2027 届上经贸上海市奖具体截止日与 A 类月生活费标准待新版指南发布',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-zjut-freshman-scholarship-2026': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Merit-based freshman scholarship (exact tiers per ZJUT review)',
      zh: '面向优秀国际本科新生的校级新生奖学金（具体档位随录取评定）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated with ZJUT undergraduate online admission (spring/summer)',
      zh: '随浙江工业大学国际本科网申同步评审（通常春夏两季）',
    },
    degreeScope: {
      en: 'Bachelor (Undergraduate Freshman)',
      zh: '国际本科新生',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate applicants with strong academic record',
      zh: '学业成绩优异的非中国籍本科新生申请人',
    },
    officialSourceUrl:
      'https://www.gjxy.zjut.edu.cn/index.php/en/prospectivestudents/undergraduate',
    missingFieldsNote: {
      en: '2027 undergraduate cutoff and exact RMB tuition reduction tiers not published on overview page',
      zh: '2027 本科申请截止日及各档具体学费减免额度未在英文概览页列明',
    },
    verifiedAt: '2026-12-19',
  },
  'gap-wave8-zufe-international-student-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Freshman, continuing-degree & individual awards (per ZUFE tiers)',
      zh: '设新生奖学金、在读学历生奖学金及单项奖（具体分档见官网简章）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Usual institutional review season: Mar – Jul (confirm 2027 dates)',
      zh: '常规校内评审窗口：每年 3 月至 7 月（待 2027 具体日期确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (ZUFE)',
      zh: '本科 / 硕士 / 博士（浙江财经大学）',
    },
    nationalityScope: {
      en: 'Foreign-passport applicants and degree students at ZUFE',
      zh: '持外国护照的浙江财经大学新生及在读学历生',
    },
    officialSourceUrl: 'https://sie.zufe.edu.cn/jxj1/xgjxsjxj.htm',
    missingFieldsNote: {
      en: 'Exact 2027 RMB tier table (published as image on ZUFE portal) and cutoff to verify on sie.zufe.edu.cn',
      zh: '各档具体金额（官网以图片形式发布）及 2027 截止日须在浙财国际学院官网确认',
    },
    verifiedAt: '2026-12-19',
  },
  'guangxi-university-scholarship-9fb1d7cee3d940c50988190f': {
    tuition: 'unknown',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'GXU Top Discipline Scholarship (benefits per annual GXU guide)',
      zh: '广西大学优势学科来华留学生奖学金（资助标准以当年简章为准）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual graduate/priority-discipline intake (spring cycle)',
      zh: '随广西大学优势学科国际招生年度春季周期评审',
    },
    degreeScope: {
      en: 'Graduate / Priority Discipline Tracks (GXU)',
      zh: '广西大学优势学科国际学位项目',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants admitted to GXU top disciplines',
      zh: '报考广西大学优势学科的非中国籍申请人',
    },
    officialSourceUrl:
      'https://gjxy.gxu.edu.cn/gjxy_en/Scholarship/GXU_Top_Discipline_Scholarship.htm',
    missingFieldsNote: {
      en: '2027 stipend, tuition-waiver tier & application cutoff to confirm on gjxy.gxu.edu.cn',
      zh: '2027 届学费、生活费具体资助标准与截止日期须在广美国际学院官网核实',
    },
    verifiedAt: '2026-12-19',
  },
  'guilin-medical-university-scholarship-d25479c4d111ccf99a0b7d84': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Outstanding international student merit grant (per GLMU tiers)',
      zh: '桂林医科大学优秀来华留学生奖学金（按校级评定等级发放）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual evaluation window per GLMU International Education Center',
      zh: '按桂林医科大学国际教育交流中心年度评审通知办理',
    },
    degreeScope: {
      en: 'Medical Undergraduate / Graduate (GLMU)',
      zh: '医学本科 / 研究生来华留学生（桂林医科大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese medical students enrolled or admitted at GLMU',
      zh: '桂林医科大学在读或拟录取的非中国籍医学留学生',
    },
    officialSourceUrl: 'https://www.glmu.edu.cn/gjjyjlzx/info/1174/2449.htm',
    missingFieldsNote: {
      en: '2027 award amounts and application deadline pending GLMU notice',
      zh: '2027 年度具体奖金额度与申报截止日待桂林医科大学官网新通知确认',
    },
    verifiedAt: '2026-12-19',
  },
  'hainan-normal-university-scholarship-ecc2d9ba882e03aefeb29559': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: 'CLEC ICLT standard: Tuition + Dorm + ¥2,500/mo (confirm 2027)',
      zh: '参照 CLEC 国际中文教师奖学金：免学费+住宿+¥2,500/月（待 2027 确认）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'CLEC annual host batches (verify 2027 HNNU host quota)',
      zh: '按 CLEC 年度国际中文教师奖学金批次受理（核实 2027 接收名额）',
    },
    degreeScope: {
      en: 'Chinese Language & International Chinese Education',
      zh: '国际中文教育 / 汉语进修项目',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens meeting CLEC HSK benchmarks',
      zh: '符合 CLEC HSK 与年龄要求的非中国籍学生',
    },
    officialSourceUrl: 'https://webplus.hainnu.edu.cn/_s74/2021/0107/c1347a107337/page.psp',
    missingFieldsNote: {
      en: 'Catalog references 2021 host notice; confirm active 2027 HNNU CLEC track on hainnu.edu.cn',
      zh: '现有目录源自往期简章，2027 年度海南师大在招项目须以官网最新公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'henan-university-of-technology-scholarship-2d7f9d8de38c3ec71f8c3dae': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '1st: Tuition+Dorm · 2nd: Tuition · 3rd: 50% Tuition',
      zh: '一等免学费+双人间宿舍 · 二等免学费 · 三等免半额学费',
    },
    accommodation: 'full',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Fall degree entrance scholarship window (confirm 2027 cutoff)',
      zh: '秋季入学国际学生新生入学奖学金周期（待 2027 截止日确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master (Freshman)',
      zh: '本科 / 硕士新生',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants with USD 5,000+ bank statement',
      zh: '需提供 ≥5,000 美元银行存款或收入证明的非中国籍申请人',
    },
    officialSourceUrl: 'https://sie.haut.edu.cn/info/1298/17096.htm',
    missingFieldsNote: {
      en: 'Confirm 2027 Fall cutoff on sie.haut.edu.cn',
      zh: '2027 秋季具体截止日期请以河南工大国际学院通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'hutb-international-students-inclusive-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Performance-based: up to ¥5,500 (Lang) / ¥16,800 (Postgrad)',
      zh: '按在校表现评定：语言生最高 ¥5,500 · 硕士研究生最高 ¥16,800',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated by enrolled-student performance; no standalone cutoff',
      zh: '按在校学习表现年度评定，无独立前置网申截止日',
    },
    degreeScope: {
      en: 'Master / Chinese Language (Enrolled)',
      zh: '硕士研究生 / 汉语进修生（在校生评定）',
    },
    nationalityScope: {
      en: 'Non-Chinese students enrolled at HUTB',
      zh: '湖南工商大学在读非中国籍国际学生',
    },
    officialSourceUrl: 'https://iec.hutb.edu.cn/xwzx/tzgg/content_90133',
    missingFieldsNote: {
      en: '2027 evaluation dates and undergraduate eligibility details to verify on iec.hutb.edu.cn',
      zh: '2027 年度评定时间表及本科覆盖细则以湖南工商大学国际学院通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'jxnu-international-student-university-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'JXNU university scholarship route (tiers per annual notice)',
      zh: '江西师范大学校级来华留学生奖学金（资助标准按当年通知核定）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/summer admission guide cycle (confirm 2027 notice)',
      zh: '随年度招生简章发布（往期参考 2–5 月，待 2027 通知确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (JXNU)',
      zh: '本科 / 硕士 / 博士（江西师范大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Jiangxi Normal University',
      zh: '报考江西师范大学的非中国籍学历生申请人',
    },
    officialSourceUrl: 'https://laihua.jxnu.edu.cn/2026/0226/c5944a289932/page.htm',
    missingFieldsNote: {
      en: 'Exact 2027 award amounts & application deadline not published on verified guide page',
      zh: '2027 届具体资助金额与申请截止日期尚待江师大国际教育学院公布',
    },
    verifiedAt: '2026-12-19',
  },
  'moe-4131012050-scholarship-44c6aace5c984cf65fa30be7': {
    tuition: 'full',
    stipendCnyPerMonth: 1200,
    stipendRangeNote: {
      en: 'Class 1–2: Tuition + ¥1,200/mo (10 mos) + Dorm + Ins.',
      zh: '一二类免学费 + ¥1,200/月（发 10 个月）+ 宿舍 + 医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: '2027-05-31',
    cycleWindowHint: {
      en: 'Annual cycle: Dec – May (2027 cutoff: May 31, 2027)',
      zh: '每年申请窗口：12 月至次年 5 月（2027 截止：2027 年 5 月 31 日）',
    },
    degreeScope: {
      en: 'Degree Students (Classes 1–5)',
      zh: '来华学历新生（一至五类资助梯度）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants to Shanghai Business School',
      zh: '报考上海商学院的非中国籍国际学生',
    },
    officialSourceUrl: 'https://iec.sbs.edu.cn/Web/Show/1499',
    verifiedAt: '2026-12-19',
  },
  'nanjing-university-of-information-science-and-technology-scholarship-f4cec24e3274126533c72bb6': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '1st Class: 100% tuition · 2nd Class: 50% tuition',
      zh: '一等免全额学费 · 二等免 50% 学费（龙山新生奖学金）',
    },
    accommodation: 'unknown',
    deadline2027: '2027-04-30',
    cycleWindowHint: {
      en: '2027 deadline: Apr 30, 2027',
      zh: '2027 申请截止：2027 年 4 月 30 日',
    },
    degreeScope: {
      en: 'Bachelor & Graduate (Longshan Freshman)',
      zh: '本科学历与研究生新生（龙山奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming degree applicants to NUIST',
      zh: '报考南京信息工程大学的非中国籍学历新生',
    },
    officialSourceUrl:
      'https://gjy.nuist.edu.cn/english/NUISTExcellentFreshmenScholarship/list.htm',
    verifiedAt: '2026-12-19',
  },
  'peking-university-international-student': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition + living stipend + medical insurance',
      zh: '全额或部分学费 + 生活费津贴 + 医疗保险（依年级与类别核定）',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Graduate portal ~Oct – Mar · Undergrad auto-considered with admission',
      zh: '研究生常规 10 月至次年 3 月申报 · 本科随录取自动参评',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (PKU)',
      zh: '本科 / 硕士 / 博士（北京大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Peking University',
      zh: '报考北京大学学历项目的非中国籍国际学生',
    },
    officialSourceUrl: 'https://www.isd.pku.edu.cn/en/detail.php?id=819',
    missingFieldsNote: {
      en: '2027 PKU graduate scholarship closing date & RMB stipend tiers pending isd.pku.edu.cn 2027 notice',
      zh: '2027 届北大研究生奖学金具体截止日与分档生活费标准待留学生办公室公布',
    },
    verifiedAt: '2026-12-19',
  },
  'qingdao-university-scholarship-bd5049676d49ebbdef32f739': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: "Full President's PhD Package (Tuition + Dorm + Stipend + Ins.)",
      zh: '全额“校长奖学金”博士资助（学费 + 宿舍 + 生活费 + 医保）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Prior cycle cutoff: Apr 20 (Doctoral · ~5 seats)',
      zh: '参考往年截止：4 月 20 日（博士生计划约 5 名）',
    },
    degreeScope: {
      en: 'Doctorate (Incoming PhD)',
      zh: '博士研究生新生',
    },
    nationalityScope: {
      en: 'Outstanding non-Chinese doctoral applicants to QDU',
      zh: '报考青岛大学的优秀非中国籍博士新生',
    },
    officialSourceUrl: 'https://istudy.qdu.edu.cn/cn/article?cid=73&pid=68&detail=421',
    missingFieldsNote: {
      en: 'Monthly stipend figure & 2027 announcement to verify on istudy.qdu.edu.cn',
      zh: '月生活费具体数额与 2027 简章截止日待青岛大学国际教育学院官网确认',
    },
    verifiedAt: '2026-12-19',
  },
  'shanghai-university-scholarship-7273c9d9e6d168e3f4a8ca40': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SHU institutional scholarship (Class A–C / tuition & living tiers)',
      zh: '上海大学外国留学生奖学金（分档覆盖学费或全额综合资助）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual SHU scholarship intake (typically spring · apply.shu.edu.cn)',
      zh: '随上海大学年度网申开放（通常春季批次 · apply.shu.edu.cn）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (SHU)',
      zh: '本科 / 硕士 / 博士（上海大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Shanghai University',
      zh: '报考上海大学学历项目的非中国籍国际学生',
    },
    officialSourceUrl: 'https://apply.shu.edu.cn/news/detail?id=32',
    missingFieldsNote: {
      en: '2027 SHU tier stipends, dorm policy & closing date to confirm on apply.shu.edu.cn',
      zh: '2027 届具体生活费档位、住宿覆盖及关网日期以上海大学报名系统通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'shenzhen-university-scholarship-79b5f8ef985e96fdf6c94b47': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SZU Liyuan Scholarship (Tuition waiver & tiered living grant)',
      zh: '深圳大学荔园奖学金（全额免学费及分档生活补助）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Degree admissions & spring/fall evaluation',
      zh: '随深圳大学博士/研究生入学简章同期评审',
    },
    degreeScope: {
      en: 'Graduate / Doctorate (SZU)',
      zh: '深圳大学研究生 / 博士新生奖学金',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants (CNY 30,000 financial proof noted)',
      zh: '非中国籍申请者（部分学位申请需 ¥3 万资金证明）',
    },
    officialSourceUrl: 'https://lxs.szu.edu.cn/info/1168/8627.htm',
    missingFieldsNote: {
      en: 'Exact 2027 quota & living allowance per SZU yearly admissions notice',
      zh: '年度名额与生活补助标准以深圳大学官网当季通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'shenzhen-university-scholarship-bc742015ded181da4a87ba7b': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'SZU institutional/Universiade-linked student award (per SZU notice)',
      zh: '深圳大学校级/市级联动来华留学生奖学金（按当季简章核定）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring nomination window via SZU International Office',
      zh: '通常于每年春季通过深圳大学国际交流学院申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (SZU)',
      zh: '本科 / 硕士 / 博士（深圳大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese students admitted or enrolled at Shenzhen University',
      zh: '深圳大学录取或在校的非中国籍学生',
    },
    officialSourceUrl: 'https://lxs.szu.edu.cn/lxsh/jxj/jxjsq/szsdyjxj.htm',
    missingFieldsNote: {
      en: '2027 award amount breakdown & cutoff date to verify on lxs.szu.edu.cn',
      zh: '2027 年度具体资助金额及申报截止时间需在深大留学生网确认',
    },
    verifiedAt: '2026-12-19',
  },
  'sichuan-international-studies-university-scholarship-c5da32fa9fbe397752bc4689': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: "SISU President's Scholarship (merit tuition/grant tiers per rules)",
      zh: '四川外国语大学校长奖学金（按校级评定等级减免学费或发放资助）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual evaluation window via studyinsisu.sisu.edu.cn',
      zh: '随川外年度国际学生奖学金通知评审（studyinsisu.sisu.edu.cn）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Language (SISU)',
      zh: '本科 / 硕士 / 语言生（四川外国语大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants and enrolled students at SISU',
      zh: '四川外国语大学非中国籍新生及在校留学生',
    },
    officialSourceUrl: 'https://studyinsisu.sisu.edu.cn/jxj/scwgydxxcjxj/index.htm',
    missingFieldsNote: {
      en: '2027 tier amounts & application cutoff pending current SISU circular',
      zh: '2027 届各等次金额与申报截止日待川外国际合作与交流处新通知确认',
    },
    verifiedAt: '2026-12-19',
  },
  'sustech-president': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CNY 68,000/yr total package (Tuition + Dorm + Ins. + Living)',
      zh: '本科全奖 ¥68,000/学年（含学费、宿舍、医保及生活补助，最长 4 年）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Auto-considered if passing SUSTech online test/interview (spring)',
      zh: '须参加并通过南科大线上测试/面试方可自动参评（免试者不参评）',
    },
    degreeScope: {
      en: 'Bachelor Only (4-Yr, Annual Review)',
      zh: '仅限国际本科生（最长 4 年，年度复评）',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate applicants passing SUSTech assessment',
      zh: '通过南方科技大学线上测试与面试的非中国籍本科申请人',
    },
    officialSourceUrl: 'https://infoadmin.sustech.edu.cn/tabcontent?xxlmm=8%2C9',
    missingFieldsNote: {
      en: 'Exact 2027 intake test/admission cutoff and monthly living-cash split to verify with SUSTech',
      zh: '2027 届具体入学测试截止日及生活费按月拆分数额以南科大招办为准',
    },
    verifiedAt: '2026-12-19',
  },
  'sustech-tuition-waiver': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full tuition waiver (CNY 30,000/yr published tuition value)',
      zh: '全额减免官方公布的每年 ¥30,000 学费（不含住宿及生活费）',
    },
    accommodation: 'none',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Auto-considered for online test/interview passers (spring rounds)',
      zh: '通过南科大线上测试/面试后自动纳入评定（免试者不适用）',
    },
    degreeScope: {
      en: 'Bachelor Only (Tuition Waiver)',
      zh: '仅限国际本科生（全额学费减免）',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate applicants passing SUSTech test/interview',
      zh: '通过南方科技大学线上测试与面试的非中国籍本科新生',
    },
    officialSourceUrl: 'https://infoadmin.sustech.edu.cn/tabcontent?xxlmm=8%2C9',
    missingFieldsNote: {
      en: '2027 round closing dates & insurance requirement details to verify on infoadmin.sustech.edu.cn',
      zh: '2027 各轮次具体截止日及医保自理说明以南方科技大学官网为准',
    },
    verifiedAt: '2026-12-19',
  },
  'szu-liyuan-doctoral-spring-2027': {
    tuition: 'full',
    stipendCnyPerMonth: 6000,
    stipendRangeNote: {
      en: 'Tuition waiver + ¥4,000–¥6,000/mo (3 tiers) + ≥¥12k/yr research',
      zh: '全免学费 + ¥4,000–¥6,000/月（三档）+ 导师科研补贴 ≥¥12,000/年',
    },
    accommodation: 'none',
    insurance: false,
    deadline2027: null,
    cycleWindowHint: {
      en: 'March 2027 PhD admission window: Oct 10 – Nov 30, 2026 (no separate cutoff)',
      zh: '2027 年 3 月博士招生窗口：2026 年 10 月 10 日 – 11 月 30 日',
    },
    degreeScope: {
      en: 'Doctorate (2027 Spring PhD Intake)',
      zh: '博士新生（2027 年 3 月春季入学）',
    },
    nationalityScope: {
      en: 'Non-Chinese PhD applicants <40 with supervisor recommendation & CNY 30k proof',
      zh: '40 岁以下非中国籍博士申请人（须导师推荐及 ≥¥30,000 存款证明）',
    },
    officialSourceUrl: 'https://lxs.szu.edu.cn/info/1168/8627.htm',
    missingFieldsNote: {
      en: 'Dormitory (¥750–8,000/sem) & insurance (¥800/yr) paid by student; separate quota not published',
      zh: '校内住宿与 ¥800/年保险需自理；单独分档名额与续奖细则须向深大确认',
    },
    verifiedAt: '2026-12-19',
  },
  'wenzhou-medical-university-undergraduate-freshman': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Cash award after full tuition: ¥20,000 / ¥10,000 / ¥5,000 by exam rank',
      zh: '入学缴费后按测试排名发放：¥20,000 / ¥10,000 / ¥5,000 新生奖励',
    },
    accommodation: 'none',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Awarded by WMU MBBS/BDS entrance-exam rank during annual admission',
      zh: '随温州医科大学 MBBS/BDS 年度招生入学考试排名自动评定',
    },
    degreeScope: {
      en: 'Bachelor (MBBS / BDS Freshman)',
      zh: '临床医学 MBBS / 口腔医学 BDS 本科新生',
    },
    nationalityScope: {
      en: 'Non-Chinese MBBS/BDS freshmen admitted to Wenzhou Medical University',
      zh: '被温州医科大学 MBBS/BDS 项目录取的非中国籍新生',
    },
    officialSourceUrl:
      'https://sis.wmu.edu.cn/en/Admission/Undergraduate_Program/Admission_Brochure.htm',
    missingFieldsNote: {
      en: '2027 MBBS/BDS admission cutoff date & exact tier recipient quotas to verify on sis.wmu.edu.cn',
      zh: '2027 届本科招生截止日与各等次获奖名额比例以温医大国际教育学院公布为准',
    },
    verifiedAt: '2026-12-19',
  },
  'wtu-university-international-students': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'WTU partial university-level award (amount confirmed per cycle)',
      zh: '武汉纺织大学校级部分资助奖学金（具体金额按当期简章核定）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated with WTU annual international admission cycle',
      zh: '随武汉纺织大学年度来华留学招生周期评审（待 2027 日期确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master (WTU)',
      zh: '本科 / 硕士（武汉纺织大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants to Wuhan Textile University',
      zh: '报考武汉纺织大学的非中国籍国际学生',
    },
    officialSourceUrl: 'https://iec.wtu.edu.cn/info/1060/4292.htm',
    missingFieldsNote: {
      en: 'Exact RMB amount, dorm coverage & 2027 deadline not published in retained WTU guide',
      zh: '具体减免金额、住宿覆盖及 2027 截止日期尚未在官网简章中列明',
    },
    verifiedAt: '2026-12-19',
  },
  'xian-jiaotong-university-international-student': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'XJTU Siyuan / Freshman undergraduate tiers (verify 2027 PDF)',
      zh: '西安交通大学国际本科新生奖学金分档资助（以 2027 官方简章为准）',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual undergraduate admission rounds (typically Nov – May)',
      zh: '随西安交大国际本科招生轮次评审（往期通常 11 月至次年 5 月）',
    },
    degreeScope: {
      en: 'Bachelor (Undergraduate Freshman)',
      zh: '国际本科新生',
    },
    nationalityScope: {
      en: 'Non-Chinese undergraduate applicants to Xi’an Jiaotong University',
      zh: '报考西安交通大学本科项目的非中国籍新生',
    },
    officialSourceUrl: 'https://sie.xjtu.edu.cn/en/BKYY.pdf',
    missingFieldsNote: {
      en: 'Exact 2027 tier waiver schedule & round cutoffs pending XJTU 2027 undergraduate brochure',
      zh: '2027 届具体学费/生活费分档标准与各批次截止日待西交大国际教育学院公布',
    },
    verifiedAt: '2026-12-19',
  },
  'xmu-new-international-students-bachelor-chinese-2027-first': {
    tuition: 'full',
    stipendCnyPerMonth: 2500,
    stipendRangeNote: {
      en: '¥2,500/mo + Full tuition (5-seat university pool, Chinese-taught BA)',
      zh: '¥2,500/月 + 免全额学费（全校中文本科一等名额池 5 名）',
    },
    accommodation: 'unknown',
    deadline2027: '2027-04-30',
    cycleWindowHint: {
      en: '2027 cycle: Dec 1, 2026 – Apr 30, 2027',
      zh: '2027 申请期：2026 年 12 月 1 日 – 2027 年 4 月 30 日',
    },
    degreeScope: {
      en: 'Bachelor (Chinese-Taught 1st Class)',
      zh: '中文本科新生（一等新生奖学金，不含英文授课项目）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens ≤25 meeting XMU Chinese-taught BA rules',
      zh: '入学当年 9 月 1 日前不超过 25 周岁、符合厦大中文本科条件的非中国籍新生',
    },
    officialSourceUrl: 'https://admissions.xmu.edu.cn/cn/info/1063/8993.htm',
    missingFieldsNote: {
      en: 'Dormitory, insurance, stipend payout months & concurrent-award rules not confirmed in source',
      zh: '住宿、保险、生活费发放月数及并奖限制未在原文中确认',
    },
    verifiedAt: '2026-12-19',
  },
  // --- 14 New Flagship 985/211/Medical/Engineering Additions (exp-uni-985b-*) ---
  'exp-uni-985b-uestc-new-international-student': {
    tuition: 'full',
    stipendCnyPerMonth: 1500,
    stipendRangeNote: {
      en: '1st Class: Tuition+Dorm+Ins+¥1,500/mo · 2nd/3rd: Tuition+Dorm/Ins',
      zh: '一等全额：学费+住宿+医保+¥1,500/月 · 二/三等免学费（部分含住宿/医保）',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Typical annual intake window: late Dec – Mar 31 (verify 2027 on en.uestc.edu.cn)',
      zh: '往年常规窗口：12 月下旬至次年 3 月 31 日（待电子科大 2027 简章确认）',
    },
    degreeScope: {
      en: 'Master / Doctorate (New Graduate Entrants)',
      zh: '来华硕士 / 博士研究生新生（留学成电新生奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese graduate applicants (<35 MA, <40 PhD) to UESTC',
      zh: '报考电子科技大学的非中国籍硕博新生（硕士<35岁、博士<40岁）',
    },
    officialSourceUrl: 'https://en.uestc.edu.cn/Admissions.htm',
    missingFieldsNote: {
      en: 'Exact 2027 Mar closing day & tier quotas pending UESTC 2027 graduate guide',
      zh: '2027 年具体截止日及各等次名额比例以电子科大国际教育学院当期通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-scu-belt-road-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition, housing & stipend tiers for B&R partner tracks',
      zh: '面向“一带一路”共建国家生源设全额或部分学费、住宿及生活补助梯度',
    },
    accommodation: 'partial',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring/summer selection via SCU Overseas Students Office',
      zh: '每年春季/夏季随四川大学留学生办公室专项通知申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Belt & Road)',
      zh: '本科 / 硕士 / 博士（四川大学“一带一路”专项）',
    },
    nationalityScope: {
      en: 'Non-Chinese citizens from Belt & Road partner countries',
      zh: '来自“一带一路”沿线及南亚合作国家的非中国籍优秀新生',
    },
    officialSourceUrl: 'https://global.scu.edu.cn/oso/',
    missingFieldsNote: {
      en: '2027 country-quota allocations, exact stipend & closing date to confirm on global.scu.edu.cn/oso',
      zh: '2027 年度国别资助配额、月生活费定额与截止日待川大留学生办公室发布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-cqu-university-enterprise-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Tuition waiver & industry-partner living support (per CQU agreement)',
      zh: '学费减免及校企合作生活资助（具体标准依年度合作项目简章核定）',
    },
    accommodation: 'partial',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring intake alongside CQU admission (typically Dec – Apr)',
      zh: '随重庆大学年度来华招生周期评审（往期通常 12 月至次年 4 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Engineering & Applied Tracks)',
      zh: '本科 / 硕士 / 博士（工程与校企联合培养方向）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants admitted to designated CQU partner tracks',
      zh: '被重庆大学相关学科或校企合作项目录取的非中国籍学历新生',
    },
    officialSourceUrl: 'https://study.cqu.edu.cn/',
    missingFieldsNote: {
      en: '2027 partner-enterprise quota, monthly stipend & deadline pending study.cqu.edu.cn notice',
      zh: '2027 年度合作企业名额、月补助标准与截止日待重大留学官网更新',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-seu-president-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: '1st Cat: Tuition+Dorm+Ins+≥¥20,000/yr living · 2nd Cat: Tuition+Ins',
      zh: '一等：免学费+住宿+医保+生活费（≥¥20,000/年）· 二等：免学费+医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual SEU graduate/degree window (typically Dec – Mar/Apr on fs.seu.edu.cn)',
      zh: '东南大学年度奖学金申请窗口（通常 12 月至次年 3–4 月 · fs.seu.edu.cn）',
    },
    degreeScope: {
      en: 'Master / Doctorate (Primary) & Degree Entrants',
      zh: '硕士 / 博士研究生为主（东南大学校长奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants in good health holding required prior degree',
      zh: '身心健康、持对应前置学位的非中国籍国际学生申请人',
    },
    officialSourceUrl: 'https://cis.seu.edu.cn/',
    missingFieldsNote: {
      en: 'Exact 2027 cutoff date & PhD/Master monthly living-stipend breakdown pending cis.seu.edu.cn 2027 guide',
      zh: '2027 精确申请截止日及硕博月生活费发放标准待东南大学海外教育学院公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-sdu-outstanding-international-student': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full: Tuition+Dorm+Stipend+Ins · Partial: Full Tuition+Ins',
      zh: '全额：免学费+住宿+生活费+医保 · 部分：免全额学费+医保',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring cycle via SDU application portal (typically Jan – Mar/Apr)',
      zh: '年度春季通过山大国际学生网申系统申请（通常 1 月至 3–4 月）',
    },
    degreeScope: {
      en: 'Bachelor (<25) / Master (<35) / Doctorate (<40)',
      zh: '本科（<25岁）/ 硕士（<35岁）/ 博士（<40岁）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants not holding concurrent Chinese scholarships',
      zh: '未同时获得其他中国政府或山大资助的非中国籍优秀学历新生',
    },
    officialSourceUrl:
      'https://www.istudy.sdu.edu.cn/english/Home/Overview_of_Scholarships1.htm',
    missingFieldsNote: {
      en: '2027 exact deadline & degree-level monthly RMB stipend figures pending SDU 2027 notice',
      zh: '2027 年具体截止日期及各学历层次月生活费标准以山大当年通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-jlu-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'JLU institutional & Golden Bean awards (tuition waiver + living tiers)',
      zh: '吉林大学校级及“金豆”留学生奖学金（覆盖全额/部分学费与生活资助）',
    },
    accommodation: 'partial',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring application & campus evaluation via apply.jlu.edu.cn',
      zh: '年度春季通过吉大国际学生服务系统申报或校内评审（apply.jlu.edu.cn）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (JLU)',
      zh: '本科 / 硕士 / 博士（吉林大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants and enrolled degree students at Jilin University',
      zh: '吉林大学非中国籍新生及在读优秀学历留学生',
    },
    officialSourceUrl: 'https://cie.jlu.edu.cn/',
    missingFieldsNote: {
      en: '2027 category-specific RMB amounts, dorm allocation & cutoff pending cie.jlu.edu.cn',
      zh: '2027 届各分档具体金额、住宿标准与申报截止日待吉大国际教育学院公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-dlut-excellent-freshman-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or 50% first-year tuition waiver for top incoming self-funded students',
      zh: '面向优秀自费学历新生设全额或 50% 第一学年学费减免及学业激励',
    },
    accommodation: 'none',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated during annual spring/summer admission at DUT (sie.dlut.edu.cn)',
      zh: '随大连理工大学年度国际招生春季/夏季批次同步评定（sie.dlut.edu.cn）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Freshman & Academic Merit)',
      zh: '本科 / 硕士 / 博士（优秀新生与学业奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese self-sponsored degree applicants admitted to DUT',
      zh: '被大连理工大学录取的非中国籍自费学历新生',
    },
    officialSourceUrl: 'https://sie.dlut.edu.cn/English.htm',
    missingFieldsNote: {
      en: '2027 intake cutoff and tier quotas pending DUT School of International Education notice',
      zh: '2027 年度申请截止日与各等次名额比例以大工国际教育学院新通知为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-csu-freshman-academic-excellence': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'CSU Freshman & Academic Excellence tiers (tuition waiver + living support)',
      zh: '中南大学优秀国际新生与学业奖学金（分档减免学费及发放生活补助）',
    },
    accommodation: 'partial',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual CSU portal cycle (typically Feb – May on intl.csu.edu.cn)',
      zh: '年度通过中南大学国际学生服务系统申报（通常 2 月至 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Freshman & Enrolled Merit)',
      zh: '本科 / 硕士 / 博士（新生及在读学业优秀奖）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree students admitted to or enrolled at CSU',
      zh: '中南大学录取或在校的非中国籍学历国际学生',
    },
    officialSourceUrl: 'https://intl.csu.edu.cn/index.htm',
    missingFieldsNote: {
      en: '2027 exact closing date & RMB tier breakdown pending intl.csu.edu.cn 2027 notice',
      zh: '2027 届精确截止日期与各等次人民币资助标准待中南大学国际教育学院公布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-npu-president-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'NPU President Excellence/Privileged: up to Full Tuition+Dorm+Stipend',
      zh: '西工大校长奖学金卓越/特等奖：最高覆盖全额学费、住宿与生活费补助',
    },
    accommodation: 'full',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual spring admission batches via admission.nwpu.edu.cn (Nov – May)',
      zh: '随西北工业大学年度网申批次同期申报（常规 11 月至次年 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (NPU)',
      zh: '本科 / 硕士 / 博士（西北工业大学校长奖学金）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants meeting NPU academic & language standards',
      zh: '符合西工大学术与语言门槛的非中国籍学历新生',
    },
    officialSourceUrl: 'https://studyat.nwpu.edu.cn/',
    missingFieldsNote: {
      en: '2027 batch cutoffs & monthly RMB stipend by degree level to confirm on studyat.nwpu.edu.cn',
      zh: '2027 各轮次截止日与本硕博分档月生活费金额待西工大国际教育学院确认',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-ouc-president-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition waiver + living stipend for top-tier awardees',
      zh: '全额或部分学费减免；高档位含生活费补助及部分医保资助',
    },
    accommodation: 'unknown',
    insurance: true,
    deadline2027: null,
    cycleWindowHint: {
      en: 'Concurrent with OUC spring admissions (typically Mar – May)',
      zh: '与中国海洋大学春季国际招生同步进行（往期通常 3 月至 5 月）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (OUC)',
      zh: '本科 / 硕士 / 博士（中国海洋大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese degree applicants to Ocean University of China',
      zh: '报考中国海洋大学学历项目的非中国籍新生',
    },
    officialSourceUrl: 'https://sie.ouc.edu.cn/',
    missingFieldsNote: {
      en: '2027 cutoff date, dorm policy & monthly stipend schedule pending sie.ouc.edu.cn notice',
      zh: '2027 年度截止日期、住宿覆盖与月生活费数额待海大国际教育学院更新',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-blcu-new-international-student-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Merit award for self-funded degree freshmen (up to Year-1 tuition waiver)',
      zh: '面向优秀自费学历新生设立（最高可覆盖第一学年学费减免）',
    },
    accommodation: 'none',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Evaluated with annual BLCU degree admissions (spring window)',
      zh: '随北京语言大学年度国际学历招生春季批次评审（待 2027 简章确认）',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate (Self-Funded Freshmen)',
      zh: '本科 / 硕士 / 博士（自费国际新生）',
    },
    nationalityScope: {
      en: 'Non-Chinese self-sponsored degree applicants admitted to BLCU',
      zh: '被北京语言大学录取的非中国籍自费学历新生',
    },
    officialSourceUrl: 'https://admission.blcu.edu.cn/',
    missingFieldsNote: {
      en: '2027 cutoff date, exact tier percentages & renewal terms to confirm on admission.blcu.edu.cn',
      zh: '2027 截止日、各等次具体减免比例与续评规则待北语来华招生网确认',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-uibe-international-excellence-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Freshman & academic excellence grants (tiered cash/tuition support)',
      zh: '贸大来华留学新生奖与学业优秀奖（分档发放奖金或学费补助）',
    },
    accommodation: 'none',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual/semi-annual review via UIBE School of International Education',
      zh: '按对外经济贸易大学国际学院年度或学期评定公告申报',
    },
    degreeScope: {
      en: 'Bachelor / Master / Doctorate / Non-Degree (UIBE)',
      zh: '本科 / 硕士 / 博士 / 进修生（对外经济贸易大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese applicants and enrolled students at UIBE',
      zh: '对外经济贸易大学非中国籍新生及在校国际学生',
    },
    officialSourceUrl: 'https://sie.uibe.edu.cn/',
    missingFieldsNote: {
      en: '2027 award amounts and nomination deadlines pending sie.uibe.edu.cn current notice',
      zh: '2027 年度各等次具体奖金金额与申报截止日待贸大国际学院官网发布',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-sufe-undergraduate-freshman-scholarship': {
    tuition: 'partial',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Partial fee waiver or semester stipend for top BA freshmen (auto-screened)',
      zh: '面向优秀国际本科新生提供部分学费减免或学期补助（未获上海市奖可自动转评）',
    },
    accommodation: 'none',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Concurrent with SUFE Dec – Mar/Apr BA admission & SGS window',
      zh: '与上财 12 月至次年 3–4 月本科招生及上海市奖窗口同步评审',
    },
    degreeScope: {
      en: 'Bachelor (Undergraduate Freshman)',
      zh: '国际本科新生（上海财经大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese incoming bachelor students at SUFE',
      zh: '被上海财经大学录取的非中国籍本科新生',
    },
    officialSourceUrl: 'https://intlstu.sufe.edu.cn/',
    missingFieldsNote: {
      en: '2027 exact RMB fee-waiver tiers & closing date pending intlstu.sufe.edu.cn update',
      zh: '2027 届具体减免档位金额与截止日期以上海财经大学国际文化交流学院公告为准',
    },
    verifiedAt: '2026-12-19',
  },
  'exp-uni-985b-njmu-doctoral-graduate-scholarship': {
    tuition: 'full',
    stipendCnyPerMonth: null,
    stipendRangeNote: {
      en: 'Full or partial tuition & merit support for graduate/medical degree entrants',
      zh: '面向医学硕博及优秀国际新生设全额或部分学费减免与学业资助',
    },
    accommodation: 'unknown',
    deadline2027: null,
    cycleWindowHint: {
      en: 'Annual NMU spring/summer portal cycle (admission.njmu.edu.cn)',
      zh: '随南京医科大学年度国际学生招生网申窗口同步评定',
    },
    degreeScope: {
      en: 'Master / Doctorate / Medical Degree Freshmen',
      zh: '医学硕士 / 博士及优秀学历新生（南京医科大学）',
    },
    nationalityScope: {
      en: 'Non-Chinese medical & health-science degree applicants to NMU',
      zh: '报考南京医科大学医学及相关学科的非中国籍学历新生',
    },
    officialSourceUrl: 'https://intladmission.njmu.edu.cn/',
    missingFieldsNote: {
      en: '2027 exact closing date, graduate stipend amounts & quotas pending intladmission.njmu.edu.cn',
      zh: '2027 申请截止日、硕博生活补助数额与名额比例以南医大国际教育学院公布为准',
    },
    verifiedAt: '2026-12-19',
  },
}

export const SHARD_ADDITIONS: Scholarship[] = [
  {
    id: 'exp-uni-985b-uestc-new-international-student',
    slug: 'exp-uni-985b-uestc-new-international-student',
    name: {
      en: 'UESTC University Scholarship for New International Students',
      zh: '电子科技大学“留学成电”新生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-university-of-electronic-science-and-technology-of-china'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: 1500,
    },
    deadline: null,
    applicationUrl: 'https://en.uestc.edu.cn/Admissions.htm',
    summary: {
      en: 'University-funded graduate entrance award at UESTC: First Class covers tuition, on-campus dorm, insurance, and CNY 1,500/month; Second (PhD) and Third (Master) classes cover tuition and insurance (with dorm for PhD). Annual intake typically runs late December through March.',
      zh: '电子科技大学面向新招收国际硕博研究生的校级新生奖学金：一等全奖涵盖学费、校内住宿、医保及每月 ¥1,500 生活费；二等（博士）及三等（硕士）减免学费并含医保（博士含住宿）。往年申请窗口通常为 12 月下旬至次年 3 月底。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health applying to UESTC Master (<35) or PhD (<40) programs.',
        zh: '身心健康的非中国籍公民，申请电子科技大学硕士（<35 岁）或博士（<40 岁）项目。',
      },
      {
        en: 'Must meet academic, language (IELTS/TOEFL or HSK), and supervisor-acceptance requirements for the chosen program.',
        zh: '须满足所申报专业的学术前置学历、语言成绩（IELTS/TOEFL 或 HSK）及导师接收要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-scu-belt-road-scholarship',
    slug: 'exp-uni-985b-scu-belt-road-scholarship',
    name: {
      en: 'Sichuan University Belt & Road International Student Scholarship',
      zh: '四川大学“一带一路”来华留学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-sichuan-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://global.scu.edu.cn/oso/',
    summary: {
      en: 'Dedicated Sichuan University institutional initiative supporting high-achieving degree and regional-cooperation applicants from Belt & Road partner countries with full or partial tuition waivers, housing support, and insurance. Confirm exact 2027 allocations with SCU Overseas Students Office.',
      zh: '四川大学面向“一带一路”共建国家优秀生源设立的校级专项奖学金，视项目与等级提供全额或部分学费减免、住宿支持及综合医保。2027 年度具体名额与补助细则以川大留学生办公室最新公告为准。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens from Belt & Road partner countries applying to SCU degree programs.',
        zh: '来自“一带一路”共建国家的非中国籍学历项目申请人。',
      },
      {
        en: 'Strong prior academic performance and compliance with SCU language and admission criteria.',
        zh: '既往学业成绩优异，且符合四川大学对应专业的语言及录取条件。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-cqu-university-enterprise-scholarship',
    slug: 'exp-uni-985b-cqu-university-enterprise-scholarship',
    name: {
      en: 'Chongqing University Freshman & University-Enterprise Scholarship',
      zh: '重庆大学国际新生及校企合作奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-chongqing-university'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'partial',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://study.cqu.edu.cn/',
    summary: {
      en: 'Institutional and industry-partnered funding track at Chongqing University providing tuition reductions and project-linked living support for qualified international degree entrants across engineering and applied fields. Exact 2027 partner quotas and stipends are confirmed per intake notice.',
      zh: '重庆大学联合合作企业面向国际学历新生设立的校级及校企资助项目，重点支持工科及应用学科学生，提供学费减免及协议约定生活资助。2027 届合作名额与月资助标准以当年简章为准。',
    },
    eligibility: [
      {
        en: 'Non-Chinese applicants admitted to eligible Chongqing University degree or joint-training programs.',
        zh: '被重庆大学相关学历项目或校企联合培养项目录取的非中国籍新生。',
      },
      {
        en: 'Meet CQU academic, age, and language entry rules with good conduct.',
        zh: '品行端正并满足重庆大学学历项目的学术、年龄与语言入学要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-seu-president-scholarship',
    slug: 'exp-uni-985b-seu-president-scholarship',
    name: {
      en: 'Southeast University President Scholarship',
      zh: '东南大学校长奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-southeast-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://cis.seu.edu.cn/',
    summary: {
      en: 'SEU flagship institutional scholarship with two main tiers: Category 1 waives tuition, registration, insurance, and campus housing plus an annual living allowance (typically >= CNY 20,000/yr, primarily for PhD/top Master entrants); Category 2 waives tuition, registration, and insurance.',
      zh: '东南大学旗舰校级奖学金，主要分两档：一等奖免注册费、学费、综合医保与校内住宿，并提供年度生活费补助（一般不低于 ¥20,000/年，重点面向博士及顶尖硕士生）；二等奖免注册费、学费与综合医保。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens in good health holding a bachelor’s degree (for Master) or master’s degree (for PhD).',
        zh: '身心健康的非中国籍公民，申请硕士须具本科学历、申请博士须具硕士学历。',
      },
      {
        en: 'Submit online application on fs.seu.edu.cn with transcripts, two recommendation letters, and 800+ word study plan.',
        zh: '须在东南大学网申系统提交成绩单、两封推荐信及不少于 800 字的学习/研究计划。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-sdu-outstanding-international-student',
    slug: 'exp-uni-985b-sdu-outstanding-international-student',
    name: {
      en: 'Shandong University Scholarship for Outstanding International Students',
      zh: '山东大学优秀国际学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-shandong-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl:
      'https://www.istudy.sdu.edu.cn/english/Home/Overview_of_Scholarships1.htm',
    summary: {
      en: 'SDU institutional merit scholarship for incoming Bachelor, Master, and PhD students. Full awards cover tuition, dorm/housing allowance, monthly stipend, and comprehensive insurance; partial awards cover full tuition and insurance for the standard study duration.',
      zh: '山东大学面向来华攻读本、硕、博学位的优秀国际新生设立的校级奖学金：全额奖涵盖学费、校内住宿或补贴、月生活费及综合医保；部分奖涵盖全额学费与综合医保，资助期限对应基本学制。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens under 25 (Bachelor), 35 (Master), or 40 (PhD) with strong academic achievement.',
        zh: '非中国籍公民，本科申请者不超过 25 岁、硕士不超过 35 岁、博士不超过 40 岁，学业成绩优异。',
      },
      {
        en: 'Cannot concurrently hold other Chinese Government or Shandong University scholarships.',
        zh: '资助期内不得同时享受其他中国政府或山东大学奖学金。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-jlu-international-student-scholarship',
    slug: 'exp-uni-985b-jlu-international-student-scholarship',
    name: {
      en: 'Jilin University International Student Scholarship',
      zh: '吉林大学来华留学生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-jilin-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://cie.jlu.edu.cn/',
    summary: {
      en: 'Jilin University institutional scholarship program (including incoming merit and Golden Bean awards) supporting outstanding international degree students with full or partial tuition waivers, insurance, and tiered living support through apply.jlu.edu.cn.',
      zh: '吉林大学校级来华留学生资助体系（含优秀新生及“金豆”奖学金项目），面向本硕博国际学生提供全额或部分学费减免、医保及分档生活资助，通过吉大国际学生服务系统申报。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens admitted to or enrolled in Jilin University degree programs.',
        zh: '被吉林大学学历项目录取或在校就读的非中国籍国际学生。',
      },
      {
        en: 'Meet JLU academic standing, attendance, and language proficiency requirements.',
        zh: '满足吉林大学学业成绩、出勤及对应授课语言水平要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-dlut-excellent-freshman-scholarship',
    slug: 'exp-uni-985b-dlut-excellent-freshman-scholarship',
    name: {
      en: 'DUT Outstanding International Freshman & Academic Scholarship',
      zh: '大连理工大学优秀国际新生与学业奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-dalian-university-of-technology'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'none',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://sie.dlut.edu.cn/English.htm',
    summary: {
      en: 'Complementary institutional merit award at Dalian University of Technology granting full or 50% first-year tuition waivers to top self-funded Bachelor, Master, and PhD entrants, alongside annual academic performance incentives.',
      zh: '大连理工大学面向自费来华本硕博新生设立的补充性校级奖学金，择优给予第一学年全额或 50% 学费减免，并配套在校学业优秀激励机制。',
    },
    eligibility: [
      {
        en: 'Self-sponsored non-Chinese degree applicants admitted to Dalian University of Technology.',
        zh: '被大连理工大学录取的自费非中国籍本硕博学历新生。',
      },
      {
        en: 'Ranked competitively in entrance evaluation without holding another full government scholarship.',
        zh: '入学综合评定排名靠前，且未同时享受其他全额政府奖学金。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-csu-freshman-academic-excellence',
    slug: 'exp-uni-985b-csu-freshman-academic-excellence',
    name: {
      en: 'Central South University Outstanding Freshman & Academic Scholarship',
      zh: '中南大学优秀国际新生与学业奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-central-south-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'partial',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://intl.csu.edu.cn/index.htm',
    summary: {
      en: 'CSU multi-level university scholarship covering undergraduate and graduate freshmen as well as high-performing enrolled students, offering tuition waivers, partial housing/insurance support, and merit awards via CSU’s international student service portal.',
      zh: '中南大学面向本硕博国际新生及在读优秀学生设立的多层次校级奖学金，提供学费减免、部分住宿/医保支持及学业奖励，通过中南大学国际学生服务系统统一申报。',
    },
    eligibility: [
      {
        en: 'Non-Chinese applicants or enrolled degree students at Central South University with strong academic records.',
        zh: '学业成绩优异的中南大学非中国籍学历项目申请人或在校生。',
      },
      {
        en: 'Meet CSU degree, language, and annual academic review standards.',
        zh: '符合中南大学对应学历项目的语言要求及年度学业评审标准。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-npu-president-scholarship',
    slug: 'exp-uni-985b-npu-president-scholarship',
    name: {
      en: 'Northwestern Polytechnical University President Scholarship',
      zh: '西北工业大学校长奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-northwestern-polytechnical-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'full',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://studyat.nwpu.edu.cn/',
    summary: {
      en: 'NPU flagship institutional scholarship (Excellence and Privileged tiers) for incoming Bachelor, Master, and PhD students in aerospace, engineering, and sciences, covering up to full tuition, campus accommodation, medical insurance, and living stipend.',
      zh: '西北工业大学面向空天、工程及理学等领域国际本硕博新生设立的旗舰校级奖学金（含卓越奖与特等奖等档位），最高覆盖全额学费、校内住宿、医疗保险及月生活补助。',
    },
    eligibility: [
      {
        en: 'Non-Chinese degree applicants meeting NPU academic GPA, age, and English/Chinese proficiency thresholds.',
        zh: '满足西北工业大学成绩绩点、年龄及英/中文授课语言门槛的非中国籍学历新生。',
      },
      {
        en: 'Apply concurrently in the NPU International Student Application System across annual admission batches.',
        zh: '须在西北工业大学国际学生网申系统随年度招生批次同步提交申请。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-ouc-president-scholarship',
    slug: 'exp-uni-985b-ouc-president-scholarship',
    name: {
      en: "Ocean University of China President's Scholarship",
      zh: '中国海洋大学校长奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-ocean-university-of-china'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: true,
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://sie.ouc.edu.cn/',
    summary: {
      en: "Merit-based university scholarship at Ocean University of China for incoming undergraduate, master's, and doctoral students, offering full or partial tuition waivers, insurance support for eligible brackets, and monthly living stipends for top-ranked awardees.",
      zh: '中国海洋大学面向来华攻读本、硕、博学位的优秀国际学生设立的校级奖学金，提供全额或部分学费减免，高档位含生活费津贴及医保支持，通常于春季招生窗口同步评选。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to full-time Bachelor, Master, or PhD programs at OUC.',
        zh: '报考中国海洋大学全日制本科、硕士或博士项目的非中国籍新生。',
      },
      {
        en: 'Demonstrate strong academic merit and meet OUC admission and language requirements.',
        zh: '学业成绩优良并符合中国海洋大学专业录取及语言要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-blcu-new-international-student-scholarship',
    slug: 'exp-uni-985b-blcu-new-international-student-scholarship',
    name: {
      en: 'BLCU New International Students Scholarship',
      zh: '北京语言大学来华留学新生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-beijing-language-and-culture-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'none',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://admission.blcu.edu.cn/',
    summary: {
      en: 'Institutional merit scholarship established by Beijing Language and Culture University to support outstanding self-funded international undergraduate and graduate entrants, typically providing full or partial Year-1 tuition waivers.',
      zh: '北京语言大学为鼓励优秀自费来华学历新生设立的校级新生奖学金，面向本科及研究生新生，通常提供第一学年全额或部分学费减免。',
    },
    eligibility: [
      {
        en: 'Self-funded non-Chinese degree freshmen admitted to BLCU.',
        zh: '被北京语言大学录取的自费非中国籍本硕博学历新生。',
      },
      {
        en: 'Meet BLCU HSK/language thresholds and strong entrance evaluation standing.',
        zh: '满足北语入学语言/HSK 要求且综合录取成绩突出。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-uibe-international-excellence-scholarship',
    slug: 'exp-uni-985b-uibe-international-excellence-scholarship',
    name: {
      en: 'UIBE International Student Excellence Scholarship',
      zh: '对外经济贸易大学来华留学生优秀奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-university-of-international-business-and-economics'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://sie.uibe.edu.cn/',
    summary: {
      en: 'Institutional freshman and academic-performance scholarship series at UIBE rewarding top incoming and enrolled international students across economics, business, finance, and law with tiered tuition offsets or cash merit awards.',
      zh: '对外经济贸易大学校级来华留学生新生与学业优秀奖学金体系，面向经管、金融、法学等专业优秀新生及在校生，按学期或学年评定发放分档学费减免或现金奖励。',
    },
    eligibility: [
      {
        en: 'Non-Chinese incoming or enrolled international students in good academic standing at UIBE.',
        zh: '对外经济贸易大学学业表现优良的非中国籍新生或在校国际学生。',
      },
      {
        en: 'Meet UIBE GPA, attendance, and conduct standards for the evaluation cycle.',
        zh: '符合贸大当期评审规定的成绩绩点、出勤率与在校表现要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-sufe-undergraduate-freshman-scholarship',
    slug: 'exp-uni-985b-sufe-undergraduate-freshman-scholarship',
    name: {
      en: 'SUFE Undergraduate Freshman Scholarship',
      zh: '上海财经大学国际本科新生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-shanghai-university-of-finance-and-economics'],
    programIds: [],
    coverage: {
      tuition: 'partial',
      accommodation: 'none',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://intlstu.sufe.edu.cn/',
    summary: {
      en: "Institutional undergraduate freshman grant at Shanghai University of Finance and Economics offering partial fee waivers or semester stipends; bachelor applicants who apply for the Shanghai Government Scholarship and receive a SUFE offer are also automatically considered.",
      zh: '上海财经大学国际本科新生校级奖学金，为优秀本科新生提供部分学费减免或学期补助；同时申报上海市政府奖学金并获上财本科录取的申请人可自动纳入该校级奖学金转评。',
    },
    eligibility: [
      {
        en: 'Non-Chinese incoming undergraduate students admitted to SUFE.',
        zh: '被上海财经大学录取的非中国籍国际本科新生。',
      },
      {
        en: 'Strong high-school academic credentials and performance in SUFE admission evaluation.',
        zh: '具备优异的高中阶段学业成绩并在上财入学考核中表现突出。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
  {
    id: 'exp-uni-985b-njmu-doctoral-graduate-scholarship',
    slug: 'exp-uni-985b-njmu-doctoral-graduate-scholarship',
    name: {
      en: 'Nanjing Medical University Graduate & Freshman Scholarship',
      zh: '南京医科大学国际研究生与新生奖学金',
    },
    providerType: 'university',
    universityIds: ['uni-nanjing-medical-university'],
    programIds: [],
    coverage: {
      tuition: 'full',
      accommodation: 'unknown',
      insurance: 'unknown',
      stipendCnyPerMonth: null,
    },
    deadline: null,
    applicationUrl: 'https://intladmission.njmu.edu.cn/',
    summary: {
      en: 'Institutional merit funding at Nanjing Medical University supporting incoming international Master, Doctoral, and top-ranked medical degree entrants with full or tiered tuition waivers alongside Nanjing Municipal and Jiangsu Jasmine routes.',
      zh: '南京医科大学面向国际硕士、博士及优秀医学学历新生设立的校级奖学金，提供全额或分档学费资助，可与南京市政府奖学金及江苏省茉莉花奖学金通道统筹申报。',
    },
    eligibility: [
      {
        en: 'Non-Chinese citizens applying to NMU Master, PhD, or medical degree programs.',
        zh: '报考南京医科大学医学硕士、博士或医学本科学历项目的非中国籍新生。',
      },
      {
        en: 'Meet NMU academic, prerequisite-science, and English/Chinese proficiency criteria.',
        zh: '符合南京医科大学前置学历、医学基础学科及英/中文语言要求。',
      },
    ],
    sourceIds: [],
    verifiedAt: '2026-12-19',
    reviewAfter: '2027-06-30',
    status: 'verified',
  },
]
