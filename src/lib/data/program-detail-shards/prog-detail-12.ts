import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 12 (61 programmes): remaining official, not-yet-covered
 * English-taught and bilingual programmes at universities whose slug starts with
 * t-w (slice 62..123 ascending by slug: Tianjin, Tongji, Tsinghua, UESTC, UIBE,
 * USTB, UNNC, Wenzhou-Kean, Wuhan Textile, Wuhan, and Wuhan University of Technology).
 *
 * Every statement is derived strictly from content/data/programs.json,
 * universities.json, cities.json, and admission-cycles.json. Structured facts
 * (teaching language, duration, recorded faculty, qualification, language
 * thresholds, cycle dates, tuition, and fee figures) are carried verbatim in
 * FACTS below; prose is assembled from those facts without inventing course
 * lists, deadlines, tuition, or degree titles.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })

type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type UniInfo = { en: string; zh: string; ce: string; cz: string }
type Cycle = {
  ay: string
  ds: string
  it: string
  op?: string
  cl?: string
  tu?: [number, string, string]
  fee?: number
}
type Flag = 'tju' | 'wku' | 'hist' | 'sigs' | 'imem'
type Fact = {
  s: string
  u: string
  ne: string
  nz?: string
  d: Degree
  di: string
  l: string
  m?: number
  a?: boolean
  v: string
  ps: string
  fe?: string
  fz?: string
  qe?: string
  qz?: string
  cm?: [string, string]
  fl?: Flag
  lr?: [string, string][]
  cy?: Cycle
}

const UNIS: Record<string, UniInfo> = {
  tju: { en: "Tianjin University", zh: "天津大学", ce: "Tianjin", cz: "天津" },
  tongji: { en: "Tongji University", zh: "同济大学", ce: "Shanghai", cz: "上海" },
  thu: { en: "Tsinghua University", zh: "清华大学", ce: "Beijing", cz: "北京" },
  uestc: { en: "University of Electronic Science and Technology of China", zh: "电子科技大学", ce: "Chengdu", cz: "成都" },
  uibe: { en: "University of International Business and Economics", zh: "对外经济贸易大学", ce: "Beijing", cz: "北京" },
  ustb: { en: "University of Science and Technology Beijing", zh: "北京科技大学", ce: "Beijing", cz: "北京" },
  unnc: { en: "University of Nottingham Ningbo China", zh: "宁波诺丁汉大学", ce: "Ningbo", cz: "宁波" },
  wku: { en: "Wenzhou-Kean University", zh: "温州肯恩大学", ce: "Wenzhou", cz: "温州" },
  wtu: { en: "Wuhan Textile University", zh: "武汉纺织大学", ce: "Wuhan", cz: "武汉" },
  whu: { en: "Wuhan University", zh: "武汉大学", ce: "Wuhan", cz: "武汉" },
  whut: { en: "Wuhan University of Technology", zh: "武汉理工大学", ce: "Wuhan", cz: "武汉" },
}

const DEGREE: Record<Degree, { tag: LocalizedText; qual: LocalizedText; prior: LocalizedText | null }> = {
  bachelor: {
    tag: t('bachelor degree', '本科'),
    qual: t(
      'Bachelor degree programme (undergraduate). The exact degree title awarded is not stated in the verified record.',
      '本科层次学历学位项目；已核实记录未载明具体授予的学位名称。',
    ),
    prior: t(
      'Bachelor entry under Chinese national rules generally requires completed senior secondary education or an equivalent qualification; confirm the university notice for exact standards.',
      '按中国国家规定，本科入学一般须完成高中阶段教育或具同等学历；具体标准以学校招生简章为准。',
    ),
  },
  master: {
    tag: t('master degree', '硕士'),
    qual: t(
      'Master degree programme (postgraduate). The exact degree title awarded is not stated in the verified record.',
      '硕士层次学历学位项目；已核实记录未载明具体授予的学位名称。',
    ),
    prior: t(
      'Master entry generally requires a bachelor degree or an equivalent qualification; confirm the university notice for exact standards.',
      '硕士入学一般须具有学士学位或同等学历；具体标准以学校招生简章为准。',
    ),
  },
  doctorate: {
    tag: t('doctoral', '博士'),
    qual: t(
      'Doctoral degree programme (postgraduate). The exact degree title awarded is not stated in the verified record.',
      '博士层次学历学位项目；已核实记录未载明具体授予的学位名称。',
    ),
    prior: t(
      'Doctoral entry generally requires a master degree or an equivalent qualification; confirm the university notice for exact standards.',
      '博士入学一般须具有硕士学位或同等学历；具体标准以学校招生简章为准。',
    ),
  },
  language: {
    tag: t('language', '语言进修'),
    qual: t('Non-degree language programme.', '非学历语言进修项目。'),
    prior: null,
  },
  foundation: {
    tag: t('foundation', '预科'),
    qual: t('Non-degree foundation programme.', '非学历预科项目。'),
    prior: null,
  },
  other: {
    tag: t('programme', '项目'),
    qual: t('Programme classification is not further specified in the verified record.', '已核实记录未进一步说明项目类别。'),
    prior: null,
  },
}

const DISC: Record<string, LocalizedText> = {
  engineering: t('engineering', '工程'),
  business: t('business and economics', '商科与经济'),
  medicine: t('medicine and health sciences', '医学与健康科学'),
  science: t('natural sciences', '理学'),
  humanities: t('humanities and communication', '人文与传播'),
  'art-design': t('architecture, art, and design', '建筑、艺术与设计'),
  'law-ir': t('law, public policy, and international relations', '法学、公共管理与国际关系'),
  other: t('its listed academic field', '所属学科领域'),
}

const PERIOD: Record<string, LocalizedText> = {
  'academic-year': t('per academic year', '每学年'),
  program: t('for the full programme', '全项目合计'),
  semester: t('per semester', '每学期'),
  month: t('per month', '每月'),
}

const INTAKE: Record<string, LocalizedText> = {
  autumn: t('autumn intake', '秋季入学'),
  spring: t('spring intake', '春季入学'),
  other: t('scheduled intake', '当期入学'),
}

const STATUS_ZH: Record<string, string> = {
  verified: '已核实',
  stale: '需复核（旧快照）',
  draft: '草稿／历史参考',
}

const FACTS: Fact[] = [
  {s:"tju-doctorate-108731",u:"tju",ne:"Geotechnical Mechanics and Engineering",nz:"岩土力学与工程",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"School of Civil Engineering",fz:"建筑工程学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108732",u:"tju",ne:"Ocean and Naval Structure Engineering",nz:"船舶与海洋工程",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"School of Civil Engineering",fz:"建筑工程学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108733",u:"tju",ne:"Natural Calamities Prevention and Protection Engineering",nz:"防灾减灾工程及防护工程",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"School of Civil Engineering",fz:"建筑工程学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108734",u:"tju",ne:"Renewable Energy Construction Engineering",nz:"新能源建设工程",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"School of Civil Engineering",fz:"建筑工程学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108735",u:"tju",ne:"Marine Resources and Environment",nz:"海洋资源与环境",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"School of Civil Engineering",fz:"建筑工程学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108736",u:"tju",ne:"Structural Engineering",nz:"结构工程",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"School of Civil Engineering",fz:"建筑工程学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108737",u:"tju",ne:"Bridge and Tunnel Engineering",nz:"桥梁与隧道工程",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"School of Civil Engineering",fz:"建筑工程学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108738",u:"tju",ne:"Hydraulic Engineering",nz:"水利工程",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"School of Civil Engineering",fz:"建筑工程学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108739",u:"tju",ne:"Geotechnical Engineering",nz:"岩土工程",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"School of Civil Engineering",fz:"建筑工程学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108782",u:"tju",ne:"Chemical Engineering",nz:"化学工程",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"School of Chemical Engineering and Technology",fz:"化工学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108813",u:"tju",ne:"Physics",nz:"物理学",d:"doctorate",di:"other",l:"English",m:36,a:true,v:"2026-10-13",ps:"verified",fe:"School of Science",fz:"理学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108817",u:"tju",ne:"Biophysics",nz:"生物物理学",d:"doctorate",di:"other",l:"English",m:36,a:true,v:"2026-10-13",ps:"verified",fe:"School of Science",fz:"理学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108818",u:"tju",ne:"Chemistry",nz:"化学",d:"doctorate",di:"other",l:"English",m:36,a:true,v:"2026-10-13",ps:"verified",fe:"School of Science",fz:"理学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108849",u:"tju",ne:"Biomedical Engineering",nz:"生物医学工程（医）",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"Medical School",fz:"医学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108850",u:"tju",ne:"Intelligent Medical Engineering",nz:"智能医学工程（工）",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"Medical School",fz:"医学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tju-doctorate-108851",u:"tju",ne:"Biomedical Engineering",nz:"生物医学工程（工）",d:"doctorate",di:"other",l:"English",m:48,a:true,v:"2026-10-13",ps:"verified",fe:"Medical School",fz:"医学院",qe:"Doctoral degree (PhD-level postgraduate degree)",qz:"博士研究生学位",fl:"tju",lr:[["English (IELTS/TOEFL)","IELTS >= 6.0 or TOEFL >= 80 (native-speaker or English-medium master exemptions may apply)"]],cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-30",cl:"2027-05-31",tu:[38000,"academic-year","reference"],fee:500}},
  {s:"tongji-university-architecture-international-class-bachelor",u:"tongji",ne:"Architecture (International Class)",d:"bachelor",di:"art-design",l:"English",a:true,v:"2026-07-26",ps:"stale"},
  {s:"tongji-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-bach",u:"tongji",ne:"Bachelor of Medicine and Bachelor of Surgery (MBBS)",d:"bachelor",di:"medicine",l:"English",a:true,v:"2026-07-26",ps:"stale"},
  {s:"tongji-university-civil-engineering-international-class-bachelor",u:"tongji",ne:"Civil Engineering (International Class)",d:"bachelor",di:"engineering",l:"English",a:true,v:"2026-07-26",ps:"stale"},
  {s:"tsinghua-university-computer-science-bachelor",u:"thu",ne:"Computer Science and Technology",nz:"计算机科学与技术",d:"bachelor",di:"engineering",l:"Chinese and English",m:48,a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-doctoral-program-in-advanced-computing-doctorate",u:"thu",ne:"Doctoral Program in Advanced Computing",nz:"高级计算博士项目",d:"doctorate",di:"engineering",l:"English",a:true,v:"2026-07-29",ps:"stale",lr:[["IELTS","6.5"],["TOEFL","85"]]},
  {s:"tsinghua-university-doctoral-program-in-communication-and-global-development-doctorate",u:"thu",ne:"Doctoral Program in Communication and Global Development",nz:"传播与全球发展博士项目",d:"doctorate",di:"humanities",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-doctoral-program-in-global-health-doctorate",u:"thu",ne:"Doctoral Program in Global Health",nz:"全球健康博士项目",d:"doctorate",di:"medicine",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-doctoral-program-in-mathematics-doctorate",u:"thu",ne:"Doctoral Program in Mathematics",nz:"数学博士项目",d:"doctorate",di:"science",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-doctoral-program-in-precision-medicine-and-healthcare-doctorate",u:"thu",ne:"Doctoral Program in Precision Medicine and Healthcare",nz:"精准医学与健康博士项目",d:"doctorate",di:"medicine",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-english-doctoral-program-in-environmental-science-engineering-and-management-doctorate",u:"thu",ne:"English Doctoral Program in Environmental Science, Engineering and Management",nz:"环境科学、工程与管理英文博士项目",d:"doctorate",di:"engineering",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-international-doctoral-program-of-materials-science-and-engineering-doctorate",u:"thu",ne:"International Doctoral Program of Materials Science and Engineering",nz:"材料科学与工程国际博士项目",d:"doctorate",di:"engineering",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-international-master-of-applied-psychology-master",u:"thu",ne:"International Master of Applied Psychology",nz:"应用心理学国际硕士项目",d:"master",di:"science",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-international-master-of-engineering-management-master",u:"thu",ne:"International Master of Engineering Management",nz:"国际工程管理硕士项目",d:"master",di:"business",l:"English",a:true,v:"2026-07-29",ps:"stale",fl:"imem",cy:{ay:"2026-2027",ds:"previous-cycle-reference",it:"autumn",tu:[78000,"program","reference"],fee:800}},
  {s:"tsinghua-university-international-master-of-public-administration-master",u:"thu",ne:"International Master of Public Administration",nz:"国际公共管理硕士项目",d:"master",di:"law-ir",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-international-master-program-of-materials-science-and-engineering-master",u:"thu",ne:"International Master Program of Materials Science and Engineering",nz:"材料科学与工程国际硕士项目",d:"master",di:"engineering",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-logistics-engineering-and-management-master",u:"thu",ne:"Logistics Engineering and Management",nz:"物流工程与管理硕士项目",d:"master",di:"business",l:"English",a:true,v:"2026-07-29",ps:"stale",cm:["Shenzhen International Graduate School (Shenzhen campus; programme code 125604)","深圳国际研究生院（深圳校区，官方专业代码 125604）"],fl:"sigs",cy:{ay:"2027-2028",ds:"published",it:"autumn",op:"2026-09-18",cl:"2027-05-15",tu:[30000,"academic-year","confirmed"],fee:800}},
  {s:"tsinghua-university-master-of-global-industrial-innovation-master",u:"thu",ne:"Master of Global Industrial Innovation",nz:"全球产业创新硕士项目",d:"master",di:"business",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-master-of-international-affairs-global-governance-master",u:"thu",ne:"Master of International Affairs, Global Governance",nz:"国际事务与全球治理硕士项目",d:"master",di:"law-ir",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-master-of-urban-systems-in-human-habitats-master",u:"thu",ne:"Master of Urban Systems in Human Habitats",nz:"人居环境城市系统硕士项目",d:"master",di:"engineering",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-masters-program-in-chinese-politics-foreign-policy-and-international-relations-master",u:"thu",ne:"Master's Program in Chinese Politics, Foreign Policy and International Relations",nz:"中国政治、外交政策与国际关系硕士项目",d:"master",di:"law-ir",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-masters-program-in-data-science-and-information-technology-master",u:"thu",ne:"Master's Program in Data Science and Information Technology",nz:"数据科学与信息技术硕士项目",d:"master",di:"engineering",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-masters-program-in-electronic-and-information-engineering-master",u:"thu",ne:"Master's Program in Electronic and Information Engineering",nz:"电子与信息工程硕士项目",d:"master",di:"engineering",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-masters-program-in-environmental-science-and-new-energy-technology-master",u:"thu",ne:"Master's Program in Environmental Science and New Energy Technology",nz:"环境科学与新能源技术硕士项目",d:"master",di:"engineering",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-masters-program-in-future-industry-and-technology-master",u:"thu",ne:"Master's Program in Future Industry and Technology",nz:"未来产业与技术硕士项目",d:"master",di:"engineering",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-masters-program-in-general-medicine-master",u:"thu",ne:"Master's Program in General Medicine",nz:"全科医学硕士项目",d:"master",di:"medicine",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"tsinghua-university-masters-program-in-precision-medicine-and-healthcare-master",u:"thu",ne:"Master's Program in Precision Medicine and Healthcare",nz:"精准医学与健康硕士项目",d:"master",di:"medicine",l:"English",a:true,v:"2026-07-29",ps:"stale"},
  {s:"university-of-electronic-science-and-technology-of-china-control-science",u:"uestc",ne:"Control Science and Engineering",d:"master",di:"engineering",l:"English",a:true,v:"2026-07-26",ps:"stale"},
  {s:"university-of-electronic-science-and-technology-of-china-electrical-engi",u:"uestc",ne:"Electrical Engineering",d:"master",di:"engineering",l:"English",a:true,v:"2026-07-26",ps:"stale"},
  {s:"university-of-electronic-science-and-technology-of-china-foreign-languag",u:"uestc",ne:"Foreign Languages and Literatures",d:"master",di:"humanities",l:"English",a:true,v:"2026-07-26",ps:"stale"},
  {s:"university-of-international-business-and-economics-international-economi",u:"uibe",ne:"International Economics and Trade",d:"bachelor",di:"business",l:"English",a:true,v:"2026-07-26",ps:"stale",cy:{ay:"2026-2027",ds:"published",it:"spring",op:"2026-10-20",cl:"2026-12-31",fee:660}},
  {s:"university-of-science-and-technology-beijing-environmental-engineering-b",u:"ustb",ne:"Environmental Engineering",d:"bachelor",di:"engineering",l:"English",a:true,v:"2026-07-26",ps:"stale"},
  {s:"university-of-science-and-technology-beijing-materials-science-and-engin",u:"ustb",ne:"Materials Science and Engineering",d:"bachelor",di:"engineering",l:"English",a:true,v:"2026-07-26",ps:"stale"},
  {s:"vm-tongji-design-thinking-sustainable-future-master",u:"tongji",ne:"Master of Design: Design Thinking and Sustainable Future",nz:"设计硕士：设计思维与可持续未来",d:"master",di:"art-design",l:"English",m:24,v:"2026-11-16",ps:"draft",qe:"Master of Design: Design Thinking and Sustainable Future",qz:"设计硕士：设计思维与可持续未来",fl:"hist",cy:{ay:"2026-2027",ds:"previous-cycle-reference",it:"autumn",cl:"2026-03-20"}},
  {s:"vm-unnc-digital-screen-production-master",u:"unnc",ne:"MA Digital Screen Production",nz:"数字影视制作文学硕士",d:"master",di:"art-design",l:"English",m:12,v:"2026-11-16",ps:"draft",qe:"MA Digital Screen Production",qz:"数字影视制作文学硕士",fl:"hist",cy:{ay:"2026-2027",ds:"previous-cycle-reference",it:"autumn"}},
  {s:"vm-unnc-international-communications-master",u:"unnc",ne:"MA International Communications Studies",nz:"国际传播文学硕士",d:"master",di:"art-design",l:"English",m:12,v:"2026-11-16",ps:"draft",qe:"MA International Communications Studies",qz:"国际传播文学硕士",fl:"hist",cy:{ay:"2027-2028",ds:"not-announced",it:"autumn"}},
  {s:"wenzhou-kean-university-architecture-bfa",u:"wku",ne:"Bachelor of Fine Arts in Architecture",nz:"建筑学艺术学士",d:"bachelor",di:"art-design",l:"English",m:48,a:true,v:"2026-07-28",ps:"stale",fl:"wku",lr:[["TOEFL","iBT 79 or paper-based 550; tests after 2026-01-21 use minimum 4.0 on the new scale"],["IELTS","6.0"],["other","Duolingo English Test 105"]],cy:{ay:"2026-2027",ds:"published",it:"spring",cl:"2026-11-01",tu:[68000,"academic-year","confirmed"],fee:400}},
  {s:"wenzhou-kean-university-finance-bs",u:"wku",ne:"Bachelor of Science in Finance",nz:"金融学理学学士",d:"bachelor",di:"business",l:"English",m:48,a:true,v:"2026-07-28",ps:"stale",fl:"wku",lr:[["TOEFL","iBT 79 or paper-based 550; tests after 2026-01-21 use minimum 4.0 on the new scale"],["IELTS","6.0"],["other","Duolingo English Test 105"]],cy:{ay:"2026-2027",ds:"published",it:"spring",cl:"2026-11-01",tu:[68000,"academic-year","confirmed"],fee:400}},
  {s:"wenzhou-kean-university-global-business-bs",u:"wku",ne:"Bachelor of Science in Global Business",nz:"全球商务理学学士",d:"bachelor",di:"business",l:"English",m:48,a:true,v:"2026-07-28",ps:"stale",fl:"wku",lr:[["TOEFL","iBT 79 or paper-based 550; tests after 2026-01-21 use minimum 4.0 on the new scale"],["IELTS","6.0"],["other","Duolingo English Test 105"]],cy:{ay:"2026-2027",ds:"published",it:"spring",cl:"2026-11-01",tu:[68000,"academic-year","confirmed"],fee:400}},
  {s:"wuhan-textile-university-business-administration-english-master",u:"wtu",ne:"Business Administration",nz:"工商管理",d:"master",di:"business",l:"English",m:24,a:true,v:"2026-08-25",ps:"stale"},
  {s:"wuhan-textile-university-computer-science-and-technology-english-master",u:"wtu",ne:"Computer Science and Technology",nz:"计算机科学与技术",d:"master",di:"engineering",l:"English",m:24,a:true,v:"2026-08-25",ps:"stale"},
  {s:"wuhan-textile-university-textile-engineering-english-master",u:"wtu",ne:"Textile Engineering",nz:"纺织工程",d:"master",di:"engineering",l:"English",m:24,a:true,v:"2026-08-25",ps:"stale"},
  {s:"wuhan-university-bachelor-of-medicine-and-bachelor-of-surgery-mbbs-bache",u:"whu",ne:"Bachelor of Medicine and Bachelor of Surgery (MBBS)",nz:"临床医学（MBBS）",d:"bachelor",di:"medicine",l:"English",a:true,v:"2026-07-26",ps:"stale"},
  {s:"wuhan-university-bachelor-of-software-engineering-bachelor",u:"whu",ne:"Bachelor of Software Engineering",nz:"软件工程（英文授课本科）",d:"bachelor",di:"engineering",l:"English",a:true,v:"2026-07-26",ps:"stale"},
  {s:"wuhan-university-of-technology-applied-economics-master",u:"whut",ne:"Applied Economics",nz:"应用经济学",d:"master",di:"business",l:"English",a:true,v:"2026-07-27",ps:"stale"},
  {s:"wuhan-university-of-technology-civil-engineering-master",u:"whut",ne:"Civil Engineering",nz:"土木工程",d:"master",di:"engineering",l:"English",a:true,v:"2026-07-27",ps:"stale"},
]

const fmtCny = (n: number) => n.toLocaleString('en-US')

function describeDuration(m?: number): LocalizedText {
  if (!m) {
    return t(
      'The verified record does not state a duration for this programme.',
      '已核实记录未载明本项目学制。',
    )
  }
  const yrs = m / 12
  const yrEn = Number.isInteger(yrs) ? (yrs === 1 ? '1 year' : yrs + ' years') : m + ' months'
  const yrZh = Number.isInteger(yrs) ? yrs + '年' : m + '个月'
  return t(
    'Recorded duration: ' + yrEn + ' (' + m + ' months).',
    '记录学制：' + yrZh + '（' + m + '个月）。',
  )
}

function describeCycle(cy?: Cycle, fl?: Flag): LocalizedText {
  if (!cy) {
    return t(
      'No structured admission cycle, deadline, tuition fee, or application fee is recorded in the verified snapshot; check the university admissions page for the active cycle.',
      '已核实快照未收录结构化招生周期、截止日期、学费或申请费；请以学校招生页面公布的当前周期为准。',
    )
  }
  const intake = INTAKE[cy.it] ?? t('intake', '入学')
  const enParts: string[] = ['Recorded cycle: ' + cy.ay + ' ' + intake.en + '.']
  const zhParts: string[] = ['记录周期：' + cy.ay + '学年' + intake.zh + '。']

  if (cy.ds === 'published' && cy.op && cy.cl) {
    enParts.push('Published application window: ' + cy.op + ' to ' + cy.cl + '.')
    zhParts.push('已公布申请窗口：' + cy.op + '至' + cy.cl + '。')
  } else if (cy.ds === 'published' && cy.cl) {
    enParts.push('Published application deadline: ' + cy.cl + '.')
    zhParts.push('已公布申请截止日期：' + cy.cl + '。')
  } else if (cy.ds === 'previous-cycle-reference') {
    if (cy.cl) {
      enParts.push('Previous-cycle reference deadline: ' + cy.cl + ' (not certified as a 2027 deadline).')
      zhParts.push('上一周期参考截止日期：' + cy.cl + '（未认证为2027年截止日）。')
    } else {
      enParts.push('Previous-cycle historical reference only; no 2027 application deadline is inferred.')
      zhParts.push('仅作上一周期历史参考，不推断2027年申请日期。')
    }
  } else if (cy.ds === 'not-announced') {
    enParts.push('Application dates are not yet announced.')
    zhParts.push('申请日期尚未公布。')
  }

  if (cy.tu) {
    const [amt, per, st] = cy.tu
    const pTxt = PERIOD[per] ?? t(per, per)
    const stEn = st === 'confirmed' ? 'confirmed' : 'reference'
    const stZh = st === 'confirmed' ? '已确认' : '参考标准'
    enParts.push('Tuition (' + stEn + '): CNY ' + fmtCny(amt) + ' ' + pTxt.en + '.')
    zhParts.push('学费（' + stZh + '）：人民币' + fmtCny(amt) + '元（' + pTxt.zh + '）。')
  } else {
    enParts.push('Tuition is not recorded in this cycle entry.')
    zhParts.push('该周期条目未载明学费。')
  }

  if (cy.fee != null) {
    enParts.push('Application fee: CNY ' + fmtCny(cy.fee) + '.')
    zhParts.push('报名／申请费：人民币' + fmtCny(cy.fee) + '元。')
  } else {
    enParts.push('Application fee is not recorded.')
    zhParts.push('未载明报名／申请费。')
  }

  if (fl === 'tju') {
    enParts.push('Self-funded/general window noted above; CSC Type B applicants must await the 2027 scholarship guide. The CNY 500 fee is paid post-admission (waived for CSC scholars); recorded medical insurance is CNY 800 per academic year.')
    zhParts.push('上述窗口对应自费／普通申请；中国政府奖学金B类须等待2027年奖学金简章。报名费500元录取后缴纳（CSC获得者免缴）；记录的意外伤害及住院医疗保险费为800元／学年。')
  } else if (fl === 'wku') {
    enParts.push('Spring 2027 entry is open to transfer students only; first-year applicants may enter only in the fall intake.')
    zhParts.push('2027年春季入学仅面向转学生；大学一年级新生仅可申请秋季入学。')
  } else if (fl === 'sigs') {
    enParts.push('Applications close at 17:00 Beijing time on 15 May 2027. Scholarship applicants are advised to apply before December 2026 (guidance only, not a guaranteed separate deadline).')
    zhParts.push('申请于2027年5月15日北京时间17:00截止。奖学金申请者宜于2026年12月前提交（仅为建议，非另行保证的截止日）。')
  } else if (fl === 'imem') {
    enParts.push('The official 2026 table lists CNY 39,000 in each of two years (CNY 78,000 total); no 2027 date or fee is inferred.')
    zhParts.push('2026年官方表格列明两年各人民币39,000元（合计78,000元）；未推断任何2027年日期或费用。')
  } else if (fl === 'hist') {
    enParts.push('Retained as historical evidence only; 2027 admission availability, deadlines, and fees are not certified.')
    zhParts.push('仅保留历史证据，未认证2027年招生开放、截止日期或费用。')
  }

  return t(enParts.join(' '), zhParts.join(''))
}

function buildEntry(f: Fact): ProgramDetails {
  const u = UNIS[f.u]
  const deg = DEGREE[f.d]
  const disc = DISC[f.di] ?? DISC.other
  const dur = describeDuration(f.m)
  const cyc = describeCycle(f.cy, f.fl)
  const dispZh = f.nz ?? f.ne
  const isBilingual = f.l === 'Chinese and English'
  const langEn = isBilingual ? 'bilingual (Chinese and English)' : 'English-taught'
  const langZh = isBilingual ? '中英双语授课' : '英文授课'

  const faculty: LocalizedText = f.fe && f.fz
    ? t(f.fe + ', ' + u.en + '.', u.zh + f.fz + '。')
    : t(
      'Academic school or department is not specified in the verified record; confirm directly with ' + u.en + ' international admissions.',
      '已核实记录未载明具体院系，请向' + u.zh + '国际招生部门核实。',
    )

  const overviewEn = [
    f.ne + ' is a ' + langEn + ' ' + deg.tag.en + ' programme at ' + u.en + ' (' + u.ce + ').',
    dur.en,
    f.a
      ? 'An online application portal link is recorded alongside the official programme notice.'
      : 'No separate application portal URL is recorded; consult the official programme notice.',
    cyc.en,
    'Record snapshot status: ' + f.ps + ' (checked ' + f.v + '). Verify current rules with ' + u.en + ' before applying.',
  ].join(' ')

  const overviewZh = [
    dispZh + '是' + u.zh + '（' + u.cz + '）开设的' + langZh + deg.tag.zh + '项目' + (f.nz ? '。' : '（英文记录名）。'),
    dur.zh,
    f.a
      ? '记录同时包含官方项目页面与在线申请入口链接。'
      : '已核实记录未单独收录在线申请入口链接，请查阅官方项目通知。',
    cyc.zh,
    '记录状态：' + (STATUS_ZH[f.ps] ?? f.ps) + '（核验日期：' + f.v + '）。递交前请以' + u.zh + '最新招生公告为准。',
  ].join('')

  const qualification: LocalizedText = f.qe && f.qz
    ? t(f.qe + '.', f.qz + '。')
    : deg.qual

  let languagePolicy: LocalizedText
  if (f.lr && f.lr.length > 0) {
    const reqEn = f.lr.map(([test, min]) => test + ': ' + min).join('; ')
    const reqZh = f.lr.map(([test, min]) => test + '：' + min).join('；')
    if (f.fl === 'tju') {
      languagePolicy = t(
        'Teaching language: ' + f.l + '. Recorded entry thresholds: IELTS 6.0 or TOEFL 80 (minimum). Applicants from recognised English-speaking countries or with an English-medium master degree certificate may request exemption under the university guide.',
        '授课语言：英文。记录入学语言要求：雅思6.0（含）或托福80分（含）以上；学校认定的英语母语国家申请者，或提供硕士阶段全英文授课证明者，可按简章申请豁免。',
      )
    } else {
      languagePolicy = t(
        'Teaching language: ' + f.l + '. Recorded language thresholds: ' + reqEn + '. Confirm accepted test dates, exemptions, and any secondary Chinese-language requirement with the university.',
        '授课语言：' + (isBilingual ? '中文与英文' : '英文') + '。记录语言门槛：' + reqZh + '。请向学校确认成绩有效期、豁免规则及是否另有中文要求。',
      )
    }
  } else {
    languagePolicy = t(
      'Teaching language is recorded as ' + f.l + '. Specific language test scores (such as IELTS, TOEFL, or HSK thresholds) are not stated in the verified record; confirm exact requirements with ' + u.en + '.',
      '记录授课语言为' + (isBilingual ? '中文与英文' : '英文') + '。已核实记录未载明具体语言考试分数线（如雅思、托福或HSK），请向' + u.zh + '核实。',
    )
  }

  const curriculumHighlights: LocalizedText[] = [
    t(
      'The verified record does not publish a course-by-course syllabus, credit total, or module list for ' + f.ne + '. No courses are assumed or inferred here.',
      '已核实记录未收录「' + dispZh + '」的逐门课程表、学分总数或模块清单，本页不作推测或补写。',
    ),
    t(
      'Listed discipline area: ' + disc.en + ' (' + f.l + ' instruction). Request the current training plan or prospectus from ' + u.en + ' to review core courses, lab or clinical components, and thesis requirements.',
      '记录所属学科领域：' + disc.zh + '（' + (isBilingual ? '中英双语' : '英文') + '授课）。如需了解核心课程、实验／临床环节与论文要求，请向' + u.zh + '索取当期培养方案或简章。',
    ),
  ]
  if (f.fl === 'tju') {
    curriculumHighlights.push(t(
      'Under Tianjin University doctoral regulations, candidates who complete the prescribed curriculum, pass assessments, and defend a dissertation receive a doctoral graduation certificate and degree upon review.',
      '按天津大学博士培养规定，完成教学计划、考核合格并通过学位论文答辩者，经审查后颁发博士研究生毕业证书并授予博士学位。',
    ))
  } else if (f.fl === 'sigs') {
    curriculumHighlights.push(t(
      'Delivered at Tsinghua Shenzhen International Graduate School (official programme code 125604); confirm track curriculum and supervisor matching in the 2027 official catalogue.',
      '由清华大学深圳国际研究生院开设（官方专业代码125604）；具体课程设置与导师匹配规则请以2027年官方专业目录为准。',
    ))
  } else if (f.fl === 'hist') {
    curriculumHighlights.push(t(
      'This entry preserves 2026-cycle official evidence only; confirm whether the same track and curriculum structure run in 2027.',
      '本条目仅保留2026周期官方证据，请向学校核实2027年是否延续相同项目与课程结构。',
    ))
  }

  const eligibility: LocalizedText[] = []
  if (f.fl === 'tju') {
    eligibility.push(
      t(
        'Non-Chinese citizens in good physical and mental health who abide by Chinese law and Tianjin University regulations. Former Chinese citizens who acquired foreign nationality are reviewed under MOE document Jiao Wai Han [2020] No. 12.',
        '非中国籍公民，品行良好、身心健康，遵守中国法律法规及天津大学规章制度；对原为中国公民、后加入外国国籍者，执行教育部教外函〔2020〕12号文件。',
      ),
      t(
        'Must hold a master degree and be no older than 40 years of age under the recorded 2027 international doctoral guide.',
        '按2027年国际博士招生简章记录，须具有硕士学位且年龄不超过40周岁。',
      ),
    )
  } else {
    eligibility.push(t(
      'Open to eligible international (non-Chinese citizen) applicants meeting ' + u.en + ' nationality, health, and age rules for the active intake.',
      '面向符合' + u.zh + '当期国籍、健康及年龄要求的国际（非中国籍）申请者。',
    ))
    if (deg.prior) eligibility.push(deg.prior)
    if (f.fl === 'wku') {
      eligibility.push(t(
        'The recorded Spring 2027 cycle accepts transfer students only; first-year undergraduate applicants must apply for the fall intake.',
        '记录的2027年春季周期仅接受转学生申请；大学一年级本科新生须申请秋季入学。',
      ))
    }
  }
  if (f.lr && f.lr.length > 0) {
    eligibility.push(t(
      'Language threshold in record: ' + f.lr.map(([test, min]) => test + ' ' + min).join('; ') + '.',
      '记录语言要求：' + f.lr.map(([test, min]) => test + ' ' + min).join('；') + '。',
    ))
  } else {
    eligibility.push(t(
      'Specific GPA, age cap, and English/Chinese proficiency cutoffs are not recorded here; verify against the official admissions guide.',
      '已核实记录未列明具体绩点、年龄上限或语言分数线，请以学校官方招生简章为准。',
    ))
  }

  const applicationMaterials: LocalizedText[] = f.fl === 'tju'
    ? [
      t('Degree certificates (from bachelor stage onward) and complete academic transcripts; originals or notarised scans. Graduating students may submit pre-graduation certificates and current transcripts, supplying final documents upon enrolment.', '自本科阶段起的学历证书与全部课程成绩单原件或公证件扫描件（应届生可先交预毕业证明与现有成绩单，录取后补交）。'),
      t('Passport biodata page (valid beyond 1 September 2027) and English proficiency proof (IELTS 6.0 / TOEFL 80 or eligible exemption).', '护照首页扫描件（有效期须晚于2027年9月1日）及英语能力证明（雅思6.0／托福80或符合条件的豁免证明）。'),
      t('Continuous CV since high school, a signed study/research plan of at least 1,000 words, two recommendation letters from associate professors or higher, and the professor acceptance form if obtained.', '自高中起连续学习经历简历、不少于1000字且由导师签字的研究计划、两名副教授及以上职称专家推荐信，以及教授接收意向表（如有）。'),
      t('Foreigner Physical Examination Form (dated after 30 September 2026), non-criminal record certificate (within 6 months), and for applicants currently in China, visa page plus certificate of good conduct from the current school.', '《外国人体格检查表》（2026年9月30日后有效）、无犯罪记录证明（申请前6个月内），以及在华申请者护照签证页与现校在校表现良好证明。'),
      t('Supporting attachments as applicable (bank deposit or sponsor income proof for self-funded applicants, scholarship forms, publications, or portfolio for architecture-related tracks). All non-Chinese/English documents require notarised translations.', '视申请类别提交其他附件（自费申请者存款或担保人收入证明、奖学金申请表、已发表论文或作品集等）；非中英文文件须附公证翻译件。'),
    ]
    : [
      t(
        'Exact document checklists are not published in the verified record for this programme. The items below reflect standard Chinese-university baseline requirements; confirm final uploads with ' + u.en + '.',
        '已核实记录未发布本项目完整材料清单；以下为一般高校国际招生基础要求，具体提交项请以' + u.zh + '官方简章为准。',
      ),
      t(
        'Valid passport biodata page, highest diploma/degree certificate (or expected graduation letter), and official academic transcripts (notarised Chinese or English translations where required).',
        '有效护照首页、最高学历学位证明（或预毕业证明）及官方成绩单（如需，须附中文或英文公证翻译件）。',
      ),
      t(
        f.d === 'bachelor'
          ? 'Language test score report (if required), personal statement or study plan, and any school-specific financial or recommendation documents.'
          : 'Language test score report (if required), study or research proposal, CV, and two academic recommendation letters.',
        f.d === 'bachelor'
          ? '语言成绩证明（如要求）、个人陈述或学习计划，以及学校要求的其他担保或推荐材料。'
          : '语言成绩证明（如要求）、学习／研究计划、个人简历及两封学术推荐信。',
      ),
      t(
        'Foreigner Physical Examination Form and non-criminal record certificate when requested by the admissions office or visa rules.',
        '按学校招生办或签证要求提交《外国人体格检查表》及无犯罪记录证明。',
      ),
    ]

  const entry: ProgramDetails = {
    faculty,
    overview: t(overviewEn, overviewZh),
    qualification,
    studyMode: 'full-time',
    languagePolicy,
    curriculumHighlights,
    eligibility,
    applicationMaterials,
  }
  if (f.cm) {
    entry.campus = t(f.cm[0], f.cm[1])
  }
  return entry
}

export const PROGRAM_DETAIL_SHARD_12: Record<string, ProgramDetails> = Object.fromEntries(
  FACTS.map((f) => [f.s, buildEntry(f)]),
)
