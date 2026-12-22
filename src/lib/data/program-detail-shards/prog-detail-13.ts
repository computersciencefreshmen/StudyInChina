import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 13 (54 programmes): remaining official, not-yet-covered
 * English-taught and bilingual programmes at universities whose slug starts with x-z.
 * Strictly derived from content/data/programs.json, universities.json, cities.json,
 * and admission-cycles.json without fabricating courses, deadlines, or fees.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })
type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Cycle = { ay: string; st: string; ds: string; it: string; va: string; op?: string; cl?: string; tu?: [number, string, string]; ts?: [string, string]; fee?: number; note?: [string, string] }
type Fact = { s: string; u: string; ne: string; nz?: string; d: Degree; c: string; l: string; m?: number; a?: boolean; v: string; ps: string; va: string; lr?: [string, string][]; cy?: Cycle }
const UNIS: Record<string, { en: string; zh: string; ce: string; cz: string }> = {
  "xiamen-university": {
    "en": "Xiamen University",
    "zh": "厦门大学",
    "ce": "Xiamen",
    "cz": "厦门"
  },
  "xian-jiaotong-liverpool-university": {
    "en": "Xi’an Jiaotong-Liverpool University",
    "zh": "西交利物浦大学",
    "ce": "Suzhou",
    "cz": "苏州"
  },
  "xian-jiaotong-university": {
    "en": "Xi'an Jiaotong University",
    "zh": "西安交通大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "xidian-university": {
    "en": "Xidian University",
    "zh": "西安电子科技大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "xinjiang-university": {
    "en": "Xinjiang University",
    "zh": "新疆大学",
    "ce": "Urumqi",
    "cz": "乌鲁木齐"
  },
  "xuzhou-medical-university": {
    "en": "Xuzhou Medical University",
    "zh": "徐州医科大学",
    "ce": "Xuzhou",
    "cz": "徐州"
  },
  "yangtze-university": {
    "en": "Yangtze University",
    "zh": "长江大学",
    "ce": "Jingzhou",
    "cz": "荆州"
  },
  "yangzhou-university": {
    "en": "Yangzhou University",
    "zh": "扬州大学",
    "ce": "Yangzhou",
    "cz": "扬州"
  },
  "yunnan-university-of-finance-and-economics": {
    "en": "Yunnan University of Finance and Economics",
    "zh": "云南财经大学",
    "ce": "Kunming",
    "cz": "昆明"
  },
  "yunnan-university": {
    "en": "Yunnan University",
    "zh": "云南大学",
    "ce": "Kunming",
    "cz": "昆明"
  },
  "zhejiang-af-university": {
    "en": "Zhejiang A&F University",
    "zh": "浙江农林大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "zhejiang-gongshang-university": {
    "en": "Zhejiang Gongshang University",
    "zh": "浙江工商大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "zhejiang-normal-university": {
    "en": "Zhejiang Normal University",
    "zh": "浙江师范大学",
    "ce": "Jinhua",
    "cz": "金华"
  },
  "zhejiang-university-of-science-and-technology": {
    "en": "Zhejiang University of Science and Technology",
    "zh": "浙江科技大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "zhejiang-university-of-technology": {
    "en": "Zhejiang University of Technology",
    "zh": "浙江工业大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "zhejiang-university": {
    "en": "Zhejiang University",
    "zh": "浙江大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "zhengzhou-university": {
    "en": "Zhengzhou University",
    "zh": "郑州大学",
    "ce": "Zhengzhou",
    "cz": "郑州"
  },
  "zhongnan-university-of-economics-and-law": {
    "en": "Zhongnan University of Economics and Law",
    "zh": "中南财经政法大学",
    "ce": "Wuhan",
    "cz": "武汉"
  }
}
const DEGREE: Record<Degree, { tag: LocalizedText; qual: LocalizedText; prior: LocalizedText | null }> = {
  bachelor: { tag: t('bachelor degree', '本科'), qual: t('Bachelor degree programme (undergraduate). The exact degree title awarded is not stated in the verified record.', '本科层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Bachelor entry under Chinese national rules generally requires completed senior secondary education or an equivalent qualification; confirm the university notice for exact standards.', '按中国国家规定，本科入学一般须完成高中阶段教育或具同等学历；具体标准以学校招生简章为准。') },
  master: { tag: t('master degree', '硕士'), qual: t('Master degree programme (postgraduate). The exact degree title awarded is not stated in the verified record.', '硕士层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Master entry generally requires a bachelor degree or an equivalent qualification; confirm the university notice for exact standards.', '硕士入学一般须具有学士学位或同等学历；具体标准以学校招生简章为准。') },
  doctorate: { tag: t('doctoral', '博士'), qual: t('Doctoral degree programme. The exact degree title awarded is not stated in the verified record.', '博士层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Doctoral entry generally requires a master degree or an equivalent qualification; confirm the university notice for exact standards.', '博士入学一般须具有硕士学位或同等学历；具体标准以学校招生简章为准。') },
  language: { tag: t('non-degree language', '非学历语言'), qual: t('Non-degree language study; no degree is awarded according to the catalogue category.', '非学历语言学习项目；按目录类别不授予学位。'), prior: null },
  foundation: { tag: t('non-degree foundation', '非学历预科'), qual: t('Non-degree foundation / pre-university study; no degree is awarded according to the catalogue category.', '非学历预科/基础阶段项目；按目录类别不授予学位。'), prior: null },
  other: { tag: t('non-degree', '非学历'), qual: t('Non-degree study; the verified record does not state a qualification awarded.', '非学历项目；已核实记录未载明授予何种证书。'), prior: null },
}
const DISC: Record<string, LocalizedText> = { engineering: t('engineering', '工学'), business: t('business and economics', '商科与经济管理'), medicine: t('medicine and health', '医学与健康'), 'chinese-education': t('Chinese language and education', '汉语与教育'), humanities: t('humanities', '人文学科'), 'law-ir': t('law and international relations', '法学与国际关系'), science: t('natural science', '理学'), 'art-design': t('art and design', '艺术与设计'), other: t('general / interdisciplinary studies', '综合/跨学科') }
const VERIFY: Record<string, LocalizedText> = { complete: t('The programme record is fully verified against the official source; course-level syllabi are still not reproduced.', '本项目记录已对照官方来源完整核实；但仍未逐门列出课程大纲。'), facts: t('Core facts on record (teaching language, duration where shown, official links) were checked against official sources; module-level course content was not.', '记录中的核心事实（授课语言、已列明的学制、官方链接）已对照官方来源核对；具体课程内容未核对。'), identity: t('Only the programme identity (name, university, and official link) is verified so far; treat other details as unconfirmed until you check the official page.', '目前仅核实了项目身份信息（名称、院校和官方链接）；其他信息请以官方页面为准，视为尚未确认。'), none: t('Verification scope is not recorded; check the official page for every detail.', '未记录核实范围；所有细节请以官方页面为准。') }
const LR_ZH: Record<string, string> = {
  'TOEFL::iBT 80 or above; XMU institution code C310.': '托福iBT 80分及以上；厦门大学院校代码C310。',
  'IELTS::Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt.': '学术类雅思6.0分及以上，或前置全英文授课证明／厦门大学认可的同等证明；官方英语国家申请者可豁免。',
  'IELTS::6.0 overall (academic), with at least 5.0 in each component': '学术类雅思总分6.0分及以上，且各单项不低于5.0分',
  'TOEFL::75 iBT, with at least 15 in each component': '托福iBT 75分及以上，且各单项不低于15分',
  'other::CAE 170 or Duolingo 100; IB/A-level or another accepted standardized score may support exemption. Math, Physics, Chemistry and Biology high-school results must each be at least 70%.': 'CAE 170分或多邻国100分；IB/A-Level或其他受认可标准化成绩可作为豁免依据。高中数学、物理、化学及生物成绩均须达到70%及以上。',
}
const NOTE_EN_ZH_MAP: Record<string, string> = {
  '2027年秋季国际学生自费入学申请，截止2027年5月31日，北京时间；奖学金另有截止日期。报名费网上申请时缴纳且不退；按学年收费、不含教材费，最终以物价部门批准为准。住宿有限，保险800元/年。正式入学日以学校通知为准。创意与创新学院本科采用4+0双学位模式，全部在厦门大学完成；符合授予条件可获厦门大学和英国创意艺术大学学士学位证书。': 'Self-funded international admission for autumn 2027 closes on 31 May 2027, Beijing time (scholarships have separate deadlines). The application fee is paid online and non-refundable; tuition is billed per academic year, excludes textbooks, and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year. The Institute of Creativity and Innovation undergraduate track uses a 4+0 dual-degree model completed entirely at Xiamen University.',
  '2027年秋季国际学生自费入学申请，截止2027年5月31日，北京时间；奖学金另有截止日期。报名费网上申请时缴纳且不退；按学年收费、不含教材费，最终以物价部门批准为准。住宿有限，保险800元/年。英语硕士原则上须5人及以上开班。正式入学日以学校通知为准。': 'Self-funded international admission for autumn 2027 closes on 31 May 2027, Beijing time (scholarships have separate deadlines). The application fee is paid online and non-refundable; tuition is billed per academic year, excludes textbooks, and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year. English-taught master tracks generally require at least 5 enrolled students to open.',
}
const INTAKE: Record<string, LocalizedText> = { autumn: t('autumn', '秋季'), spring: t('spring', '春季'), other: t('other-intake', '其他批次') }
const PERIOD: Record<string, LocalizedText> = { program: t('for the whole programme', '全项目合计'), semester: t('per semester', '每学期'), 'academic-year': t('per academic year', '每学年'), month: t('per month', '每月'), other: t('(billing period not stated)', '（计费周期未载明）') }
const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
const durTxt = (m: number): LocalizedText => m % 12 === 0 ? t(m + '-month (' + m / 12 + '-year)', m + '个月（' + m / 12 + '年）') : t(m + '-month', m + '个月')
function cycleText(c?: Cycle): LocalizedText {
  if (!c) return t('No admission-cycle row exists for this programme in the verified record yet, so no application window, tuition, or application fee is shown here.', '已核实记录中尚无本项目的招生批次数据，因此本页不显示申请时间、学费或申请费。')
  const it = INTAKE[c.it] ?? INTAKE.other
  let en = c.ds === 'published' ? (c.op && c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official window from ' + c.op + ' to ' + c.cl + '.' : c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official application deadline of ' + c.cl + '.' : 'The ' + c.ay + ' ' + it.en + ' cycle records a published official intake.') : c.ds === 'previous-cycle-reference' ? 'Only a previous-cycle (' + c.ay + ') reference is on record; treat it as historical rather than dates for the next intake.' : c.ds === 'rolling' ? 'The ' + c.ay + ' ' + it.en + ' cycle is recorded as rolling admission.' : 'The ' + c.ay + ' ' + it.en + ' cycle in the record has no published application dates yet.'
  let zh = c.ds === 'published' ? (c.op && c.cl ? '本页' + c.ay + '学年' + it.zh + '批次记录了官方申请窗口：' + c.op + '至' + c.cl + '。' : c.cl ? '本页' + c.ay + '学年' + it.zh + '批次记录的官方申请截止日期为' + c.cl + '。' : '本页' + c.ay + '学年' + it.zh + '批次为已公布官方招生批次。') : c.ds === 'previous-cycle-reference' ? '记录中仅有往届（' + c.ay + '学年）参考信息，应视为历史资料，而非下一届的申请日期。' : c.ds === 'rolling' ? c.ay + '学年' + it.zh + '批次记录为滚动录取。' : '记录中' + c.ay + '学年' + it.zh + '批次尚未公布申请日期。'
  en += c.st === 'verified' ? ' Cycle verified on ' + c.va + '.' : c.st === 'stale' ? ' Cycle last checked on ' + c.va + ' (flagged for re-verification).' : ' Cycle row is a draft placeholder.'
  zh += c.st === 'verified' ? '该批次数据核实于' + c.va + '。' : c.st === 'stale' ? '该批次数据最后核对于' + c.va + '（已标记待复核）。' : '该批次数据为草稿占位。'
  if (c.tu) { const [n, per, ts] = c.tu; const p = PERIOD[per] ?? PERIOD.other; en += ' Tuition on record: CNY ' + fmt(n) + ' ' + p.en + ' (' + (ts === 'confirmed' ? 'confirmed' : 'reference figure') + ').'; zh += '记录学费：' + p.zh + fmt(n) + '元（' + (ts === 'confirmed' ? '已确认' : '参考标准') + '）。' }
  if (c.ts) { en += ' ' + c.ts[0]; zh += c.ts[1] }
  if (c.fee != null) { en += ' Application fee on record: CNY ' + fmt(c.fee) + '.'; zh += '记录申请费：' + fmt(c.fee) + '元。' }
  return t(en, zh)
}
function build(f: Fact): ProgramDetails {
  const u = UNIS[f.u]; const deg = DEGREE[f.d]; const disc = DISC[f.c] ?? DISC.other; const both = f.l === 'EC'
  const lang = both ? t('English and Chinese', '英文和中文') : t('English', '英文'); const dur = f.m != null ? durTxt(f.m) : null; const cy = cycleText(f.cy)
  const locEn = u.ce ? u.en + ' (' + u.ce + ')' : u.en; const locZh = u.cz ? u.zh + '（' + u.cz + '）' : u.zh
  const ovEn = f.ne + ' is a ' + (dur ? dur.en + ' ' : '') + deg.tag.en + ' programme at ' + locEn + '. Catalogue teaching language: ' + lang.en + '; discipline: ' + disc.en + '. ' + (dur ? '' : 'Standard duration is not stated in the verified record; confirm on the official page. ') + cy.en + ' (Programme record status: ' + f.ps + ', checked ' + f.va + '.)'
  const ovZh = (f.nz ?? f.ne) + '是' + locZh + '开设的' + (dur ? dur.zh : '') + deg.tag.zh + '项目。目录标注授课语言为' + lang.zh + '，学科归类为' + disc.zh + '。' + (dur ? '' : '已核实记录未载明标准学制，请以官方页面为准。') + cy.zh + '（项目记录状态：' + f.ps + '，核验于' + f.va + '。）'
  const lrEn = f.lr?.length ? ' Recorded benchmarks: ' + f.lr.map(([k, v]) => k + ': ' + v).join('; ') + '.' : ' No English-proficiency test score threshold is recorded; confirm accepted tests and scores on the official page.'
  const lrZh = f.lr?.length ? '记录语言要求：' + f.lr.map(([k, v]) => LR_ZH[k + '::' + v] ?? (k + '：' + v)).join('；') + '。' : '记录中未载明英语水平考试分数线；认可考试及分数请以官方页面为准。'
  const mats: LocalizedText[] = [f.a ? t('Apply through the official application link recorded for this programme.', '请通过本项目记录的官方申请链接提交申请。') : t('No dedicated application link is recorded; use the university official international admissions page.', '本项目未记录专属申请链接，请使用学校官方国际招生页面。'), t('The verified record does not list required documents; confirm the full checklist on the official programme page.', '已核实记录未列明所需申请材料；完整材料清单请以官方专业页面为准。')]
  if (f.cy?.note) { const [ne, nz] = f.cy.note; const nEn = ne || NOTE_EN_ZH_MAP[nz] || nz; const nZh = nz || ne; if (nEn || nZh) mats.push(t('Note from the admission-cycle record: ' + nEn, '招生批次记录说明：' + nZh)) }
  return {
    faculty: t(u.en + ' (specific school or department not named in the verified record)', u.zh + '（已核实记录未注明具体学院或系所）'),
    overview: t(ovEn, ovZh), qualification: deg.qual, studyMode: 'full-time',
    languagePolicy: t((both ? 'Catalogue teaching languages: English and Chinese.' : 'Catalogue teaching language: English.') + lrEn, (both ? '目录标注授课语言：英文和中文。' : '目录标注授课语言：英文。') + lrZh),
    curriculumHighlights: [t('Catalogue discipline classification: ' + disc.en + '.', '目录学科归类：' + disc.zh + '。'), dur ? t('Standard duration on record: ' + dur.en + '.', '记录的标准学制：' + dur.zh + '。') : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'), VERIFY[f.v] ?? VERIFY.none, t('The verified catalogue sources do not list individual courses or modules; confirm the syllabus on the official programme page.', '已核实目录资料未逐门列出课程或模块；课程大纲请以官方专业页面为准。')],
    eligibility: [...(deg.prior ? [deg.prior] : []), t('Nationality, age, health, financial, and prior-qualification rules are set by the university official notice and are not reproduced in full here.', '国籍、年龄、健康、经济能力及前置学历等具体规则以学校官方简章为准。'), ...(f.d === 'master' || f.d === 'doctorate' ? [t('Postgraduate applications commonly require a study/research plan and recommendation letters; confirm exact requirements on the official page.', '硕博研究生申请通常需提交学习/研究计划及推荐信，具体要求请以官方页面为准。')] : [])],
    applicationMaterials: mats,
  }
}
const FACTS: Fact[] = [
  {
    "s": "xiamen-university-doctorate-english-070702-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Chemistry",
    "nz": "海洋化学",
    "d": "doctorate",
    "c": "science",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        55000,
        "academic-year",
        "confirmed"
      ],
      "ts": [
        "Four-year doctorate: CNY 55000 per academic year for the first 3 years; tuition is free in year 4.",
        "4年制博士:前三年每学年学费55000元；第4年免学费。"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-english-070703-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Biology",
    "nz": "海洋生物学",
    "d": "doctorate",
    "c": "science",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        55000,
        "academic-year",
        "confirmed"
      ],
      "ts": [
        "Four-year doctorate: CNY 55000 per academic year for the first 3 years; tuition is free in year 4.",
        "4年制博士:前三年每学年学费55000元；第4年免学费。"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-english-070704-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Geology",
    "nz": "海洋地质",
    "d": "doctorate",
    "c": "science",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        55000,
        "academic-year",
        "confirmed"
      ],
      "ts": [
        "Four-year doctorate: CNY 55000 per academic year for the first 3 years; tuition is free in year 4.",
        "4年制博士:前三年每学年学费55000元；第4年免学费。"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-english-0707z1-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Physics",
    "nz": "海洋物理",
    "d": "doctorate",
    "c": "science",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        55000,
        "academic-year",
        "confirmed"
      ],
      "ts": [
        "Four-year doctorate: CNY 55000 per academic year for the first 3 years; tuition is free in year 4.",
        "4年制博士:前三年每学年学费55000元；第4年免学费。"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-english-0707z2-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Biotechnology",
    "nz": "海洋生物技术",
    "d": "doctorate",
    "c": "science",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        55000,
        "academic-year",
        "confirmed"
      ],
      "ts": [
        "Four-year doctorate: CNY 55000 per academic year for the first 3 years; tuition is free in year 4.",
        "4年制博士:前三年每学年学费55000元；第4年免学费。"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-english-0707z3-e74ff989",
    "u": "xiamen-university",
    "ne": "Response to climate change",
    "nz": "气候变化应对",
    "d": "doctorate",
    "c": "science",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        55000,
        "academic-year",
        "confirmed"
      ],
      "ts": [
        "Four-year doctorate: CNY 55000 per academic year for the first 3 years; tuition is free in year 4.",
        "4年制博士:前三年每学年学费55000元；第4年免学费。"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-english-071002-775ff991",
    "u": "xiamen-university",
    "ne": "Zoology",
    "nz": "动物学",
    "d": "doctorate",
    "c": "science",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        55000,
        "academic-year",
        "confirmed"
      ],
      "ts": [
        "Four-year doctorate: CNY 55000 per academic year for the first 3 years; tuition is free in year 4.",
        "4年制博士:前三年每学年学费55000元；第4年免学费。"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-english-071010-775ff991",
    "u": "xiamen-university",
    "ne": "Biochemistry and Molecular Biology",
    "nz": "生物化学与分子生物学",
    "d": "doctorate",
    "c": "science",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        55000,
        "academic-year",
        "confirmed"
      ],
      "ts": [
        "Four-year doctorate: CNY 55000 per academic year for the first 3 years; tuition is free in year 4.",
        "4年制博士:前三年每学年学费55000元；第4年免学费。"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-english-0830z1-d8f50765",
    "u": "xiamen-university",
    "ne": "Environmental Management",
    "nz": "环境管理",
    "d": "doctorate",
    "c": "science",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-14",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        55000,
        "academic-year",
        "confirmed"
      ],
      "ts": [
        "Four-year doctorate: CNY 55000 per academic year for the first 3 years; tuition is free in year 4.",
        "4年制博士:前三年每学年学费55000元；第4年免学费。"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-environmental-design-bachelor",
    "u": "xiamen-university",
    "ne": "Environmental Design",
    "nz": "环境设计",
    "d": "bachelor",
    "c": "art-design",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        90000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "",
        "2027年秋季国际学生自费入学申请，截止2027年5月31日，北京时间；奖学金另有截止日期。报名费网上申请时缴纳且不退；按学年收费、不含教材费，最终以物价部门批准为准。住宿有限，保险800元/年。正式入学日以学校通知为准。创意与创新学院本科采用4+0双学位模式，全部在厦门大学完成；符合授予条件可获厦门大学和英国创意艺术大学学士学位证书。"
      ]
    }
  },
  {
    "s": "xiamen-university-marine-affairs-0707j3-master-english",
    "u": "xiamen-university",
    "ne": "Marine Affairs",
    "nz": "海洋事务",
    "d": "master",
    "c": "science",
    "l": "E",
    "m": 24,
    "a": true,
    "v": "complete",
    "ps": "draft",
    "va": "2026-10-13",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "fee": 400,
      "note": [
        "",
        "2027年秋季国际学生自费入学申请，截止2027年5月31日，北京时间；奖学金另有截止日期。报名费网上申请时缴纳且不退；按学年收费、不含教材费，最终以物价部门批准为准。住宿有限，保险800元/年。英语硕士原则上须5人及以上开班。正式入学日以学校通知为准。"
      ]
    }
  },
  {
    "s": "xiamen-university-marine-affairs-0830j3-master-english",
    "u": "xiamen-university",
    "ne": "Marine Affairs",
    "nz": "海洋事务",
    "d": "master",
    "c": "engineering",
    "l": "E",
    "m": 24,
    "a": true,
    "v": "complete",
    "ps": "draft",
    "va": "2026-10-13",
    "lr": [
      [
        "TOEFL",
        "iBT 80 or above; XMU institution code C310."
      ],
      [
        "IELTS",
        "Academic 6.0 or above, or prior English medium certificate / XMU-recognized equivalent; official-English-language-country applicants exempt."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "fee": 400,
      "note": [
        "",
        "2027年秋季国际学生自费入学申请，截止2027年5月31日，北京时间；奖学金另有截止日期。报名费网上申请时缴纳且不退；按学年收费、不含教材费，最终以物价部门批准为准。住宿有限，保险800元/年。英语硕士原则上须5人及以上开班。正式入学日以学校通知为准。"
      ]
    }
  },
  {
    "s": "vm-xjtlu-industrial-design-master",
    "u": "xian-jiaotong-liverpool-university",
    "ne": "MDes Industrial Design",
    "nz": "工业设计硕士",
    "d": "master",
    "c": "art-design",
    "l": "E",
    "m": 24,
    "a": true,
    "v": "identity",
    "ps": "draft",
    "va": "2026-11-16",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-11-16",
      "note": [
        "2026 historical reference only. No 2027 deadline or fee is inferred.",
        "仅2026历史参考，不推断2027日期或费用。"
      ]
    }
  },
  {
    "s": "xian-jiaotong-university-clinical-medicine-mbbs-bachelor",
    "u": "xian-jiaotong-university",
    "ne": "Clinical Medicine (MBBS)",
    "nz": "临床医学（MBBS）",
    "d": "bachelor",
    "c": "medicine",
    "l": "E",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-25"
  },
  {
    "s": "xian-jiaotong-university-electrical-engineering-and-automation-bachelor",
    "u": "xian-jiaotong-university",
    "ne": "Electrical Engineering and Automation",
    "nz": "电气工程及其自动化",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-25"
  },
  {
    "s": "xian-jiaotong-university-energy-and-power-engineering-bachelor",
    "u": "xian-jiaotong-university",
    "ne": "Energy and Power Engineering",
    "nz": "能源与动力工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-25"
  },
  {
    "s": "xian-jiaotong-university-intelligent-manufacturing-engineering-bachelor",
    "u": "xian-jiaotong-university",
    "ne": "Intelligent Manufacturing Engineering",
    "nz": "智能制造工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-25"
  },
  {
    "s": "xian-jiaotong-university-materials-science-and-engineering-bachelor",
    "u": "xian-jiaotong-university",
    "ne": "Materials Science and Engineering",
    "nz": "材料科学与工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-08-25"
  },
  {
    "s": "xidian-university-computer-science-and-technology-master",
    "u": "xidian-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "master",
    "c": "engineering",
    "l": "EC",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "xidian-university-electronic-science-and-technology-master",
    "u": "xidian-university",
    "ne": "Electronic Science and Technology",
    "nz": "电子科学与技术",
    "d": "master",
    "c": "engineering",
    "l": "EC",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "xidian-university-information-and-communication-engineering-master",
    "u": "xidian-university",
    "ne": "Information and Communication Engineering",
    "nz": "信息与通信工程",
    "d": "master",
    "c": "engineering",
    "l": "EC",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "gap-wave5-west-xju-computer-science-master-english-master",
    "u": "xinjiang-university",
    "ne": "Computer Science and Technology (English-taught Master)",
    "nz": "计算机科学与技术（英文授课硕士）",
    "d": "master",
    "c": "engineering",
    "l": "E",
    "m": 24,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-31",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-breadth-xzhmu-b-clinical-medicine-en-bachelor",
    "u": "xuzhou-medical-university",
    "ne": "Clinical Medicine (English-taught)",
    "nz": "临床医学（英文授课）",
    "d": "bachelor",
    "c": "medicine",
    "l": "E",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "note": [
        "The International Education School's official 2026 notice confirms the English-taught undergraduate Clinical Medicine route for foreign students.",
        "徐州医科大学国际教育学院2026年官方简章确认面向外国留学生的英文授课临床医学本科项目。"
      ]
    }
  },
  {
    "s": "gap-local-strong-yangtzeu-m-oil-gas-well-engineering-en-master",
    "u": "yangtze-university",
    "ne": "Oil and Gas Well Engineering",
    "nz": "油气井工程",
    "d": "master",
    "c": "engineering",
    "l": "E",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        22000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-scws-yangtze-computer-science-bachelor-bachelor",
    "u": "yangtze-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-scws-yangtze-crop-science-master-master",
    "u": "yangtze-university",
    "ne": "Crop Science",
    "nz": "作物学",
    "d": "master",
    "c": "other",
    "l": "E",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        22000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mew-scws-yangtze-mechanical-engineering-master-master",
    "u": "yangtze-university",
    "ne": "Mechanical Engineering",
    "nz": "机械工程",
    "d": "master",
    "c": "engineering",
    "l": "E",
    "m": 36,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-04",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-04",
      "tu": [
        22000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-yzu-animal-science-master-master",
    "u": "yangzhou-university",
    "ne": "Animal Science",
    "nz": "畜牧学硕士",
    "d": "master",
    "c": "other",
    "l": "E",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-03",
      "cl": "2026-05-30",
      "note": [
        "The official international curriculum confirms the English-taught Animal Science master's program and a normal research duration of three years.",
        "官方国际培养方案确认英文授课畜牧学硕士，通常研究年限为三年。"
      ]
    }
  },
  {
    "s": "gap-wave7-ynufe-project-management-master-master",
    "u": "yunnan-university-of-finance-and-economics",
    "ne": "Project Management (English-taught Master's Program)",
    "nz": "项目管理（英文授课硕士）",
    "d": "master",
    "c": "business",
    "l": "E",
    "m": 24,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-01",
      "tu": [
        23000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave3-depth-ynu-software-engineering-bachelor-english-bachelor",
    "u": "yunnan-university",
    "ne": "Software Engineering (English-taught Bachelor)",
    "nz": "软件工程（英文授课本科）",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-30",
      "tu": [
        16000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave7-zafu-computer-science-bachelor-bachelor",
    "u": "zhejiang-af-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-01",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave7-zafu-forestry-bachelor-bachelor",
    "u": "zhejiang-af-university",
    "ne": "Forestry",
    "nz": "林学",
    "d": "bachelor",
    "c": "other",
    "l": "E",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-01",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave7-zafu-international-economics-trade-bachelor-bachelor",
    "u": "zhejiang-af-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "E",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-01",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-01",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-zjgsu-b-accounting-en-bachelor",
    "u": "zhejiang-gongshang-university",
    "ne": "Accounting",
    "nz": "会计学",
    "d": "bachelor",
    "c": "business",
    "l": "E",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-zjgsu-b-ecommerce-en-bachelor",
    "u": "zhejiang-gongshang-university",
    "ne": "E-commerce",
    "nz": "电子商务",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-zjgsu-b-international-business-en-bachelor",
    "u": "zhejiang-gongshang-university",
    "ne": "International Business",
    "nz": "国际商务",
    "d": "bachelor",
    "c": "business",
    "l": "E",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-zjgsu-b-international-law-en-bachelor",
    "u": "zhejiang-gongshang-university",
    "ne": "Law (International Law)",
    "nz": "法学（国际法）",
    "d": "bachelor",
    "c": "law-ir",
    "l": "E",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-zjnu-computer-science-master-english-master",
    "u": "zhejiang-normal-university",
    "ne": "Computer Science and Technology (English-taught Master)",
    "nz": "计算机科学与技术（英文授课硕士）",
    "d": "master",
    "c": "engineering",
    "l": "E",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        24000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-wave4-depth-zjnu-mathematics-master-english-master",
    "u": "zhejiang-normal-university",
    "ne": "Mathematics (English-taught Master)",
    "nz": "数学（英文授课硕士）",
    "d": "master",
    "c": "science",
    "l": "E",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        24000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-strong-zust-b-computer-science-en-bachelor",
    "u": "zhejiang-university-of-science-and-technology",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-local-strong-zust-b-international-economics-trade-en-bachelor",
    "u": "zhejiang-university-of-science-and-technology",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "E",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-30",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-30",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "gap-mve-jzh-zust-chinese-robotics-language",
    "u": "zhejiang-university-of-science-and-technology",
    "ne": "Chinese Language plus Robotics Program",
    "nz": "汉语+机器人项目",
    "d": "language",
    "c": "chinese-education",
    "l": "EC",
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-03",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-03",
      "cl": "2026-07-30",
      "tu": [
        17000,
        "program",
        "confirmed"
      ],
      "note": [
        "ZUST's official notice confirms a zero-beginner Chinese plus robotics route, two phases from October 2026 to June 2027, at CNY 17,000 total tuition.",
        "浙科大官方通知确认零基础汉语+机器人两阶段项目，2026年10月至2027年6月，总学费17000元。"
      ]
    }
  },
  {
    "s": "zhejiang-university-of-technology-chemical-engineering-and-technology-bachelor",
    "u": "zhejiang-university-of-technology",
    "ne": "Chemical Engineering and Technology",
    "nz": "化学工程与工艺",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-29"
  },
  {
    "s": "zhejiang-university-of-technology-computer-science-and-technology-bachelor",
    "u": "zhejiang-university-of-technology",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-29"
  },
  {
    "s": "zhejiang-university-of-technology-environmental-engineering-bachelor",
    "u": "zhejiang-university-of-technology",
    "ne": "Environmental Engineering",
    "nz": "环境工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-29"
  },
  {
    "s": "zhejiang-university-of-technology-mechanical-engineering-bachelor",
    "u": "zhejiang-university-of-technology",
    "ne": "Mechanical Engineering",
    "nz": "机械工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-29"
  },
  {
    "s": "zhejiang-university-of-technology-pharmaceutical-science-bachelor",
    "u": "zhejiang-university-of-technology",
    "ne": "Pharmaceutical Science",
    "nz": "药学",
    "d": "bachelor",
    "c": "medicine",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-29"
  },
  {
    "s": "zhejiang-university-biomedical-engineering-bachelor",
    "u": "zhejiang-university",
    "ne": "Biomedical Engineering",
    "nz": "生物医学工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "E",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25",
    "lr": [
      [
        "IELTS",
        "6.0 overall (academic), with at least 5.0 in each component"
      ],
      [
        "TOEFL",
        "75 iBT, with at least 15 in each component"
      ],
      [
        "other",
        "CAE 170 or Duolingo 100; IB/A-level or another accepted standardized score may support exemption. Math, Physics, Chemistry and Biology high-school results must each be at least 70%."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-08-25",
      "cl": "2026-05-31",
      "tu": [
        42800,
        "academic-year",
        "confirmed"
      ],
      "fee": 800
    }
  },
  {
    "s": "gap-sparse-depth-0808-zzu-architecture-master-master",
    "u": "zhengzhou-university",
    "ne": "Architecture",
    "nz": "建筑学",
    "d": "master",
    "c": "other",
    "l": "E",
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-08"
  },
  {
    "s": "gap-sparse-depth-0808-zzu-medical-foundation-foundation",
    "u": "zhengzhou-university",
    "ne": "International Medical Foundation Program",
    "nz": "国际医学预科项目",
    "d": "foundation",
    "c": "medicine",
    "l": "E",
    "m": 12,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-08",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-08-08",
      "tu": [
        15000,
        "program",
        "reference"
      ]
    }
  },
  {
    "s": "zhengzhou-university-anesthesiology-bachelor",
    "u": "zhengzhou-university",
    "ne": "Anesthesiology",
    "nz": "麻醉学",
    "d": "bachelor",
    "c": "other",
    "l": "E",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "zhengzhou-university-international-trade-bachelor",
    "u": "zhengzhou-university",
    "ne": "International Trade",
    "nz": "国际贸易",
    "d": "bachelor",
    "c": "business",
    "l": "E",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "zhongnan-university-of-economics-and-law-chinese-law-master",
    "u": "zhongnan-university-of-economics-and-law",
    "ne": "Chinese Law",
    "nz": "中国法",
    "d": "master",
    "c": "law-ir",
    "l": "E",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "zhongnan-university-of-economics-and-law-finance-master",
    "u": "zhongnan-university-of-economics-and-law",
    "ne": "Finance",
    "nz": "金融学",
    "d": "master",
    "c": "business",
    "l": "E",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  }
]
export const PROGRAM_DETAIL_SHARD_13: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
