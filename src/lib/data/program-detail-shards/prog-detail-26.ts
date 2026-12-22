import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 26 (139 programmes): first 139 uncovered official
 * programmes, sorted ascending by programme slug (slice(0, 139) of 556).
 *
 * Strictly grounded in content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json; missing course lists, deadlines,
 * teaching languages and fees are never invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })
type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Cycle = { ay: string; st: string; ds: string; it: string; va: string; op?: string; cl?: string; tu?: [number, string, string]; fee?: number; note?: [string, string] }
type Fact = { s: string; u: string; ne: string; nz?: string; d: Degree; c: string; l: string; m?: number; mx?: number; a?: boolean; v: string; ps: string; va: string; lr?: [string, string][]; cy?: Cycle }

const DEGREE: Record<Degree, { tag: LocalizedText; qual: LocalizedText; prior: LocalizedText | null }> = {
  bachelor: { tag: t('bachelor degree', '本科'), qual: t('Bachelor degree programme (undergraduate). The exact degree title awarded is not stated in the verified record.', '本科层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Bachelor entry under Chinese national rules generally requires completed senior secondary education or an equivalent qualification; the university’s notice sets the exact standard.', '按中国国家规定，本科入学一般须完成高中阶段教育或具同等学历；具体标准以学校招生简章为准。') },
  master: { tag: t('master degree', '硕士'), qual: t('Master degree programme (postgraduate). The exact degree title awarded is not stated in the verified record.', '硕士层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Master entry generally requires a bachelor degree or an equivalent qualification; the university’s notice sets the exact standard.', '硕士入学一般须具有学士学位或同等学历；具体标准以学校招生简章为准。') },
  doctorate: { tag: t('doctoral', '博士'), qual: t('Doctoral degree programme. The exact degree title awarded is not stated in the verified record.', '博士层次学历学位项目；已核实记录未载明具体授予的学位名称。'), prior: t('Doctoral entry generally requires a master degree or an equivalent qualification; the university’s notice sets the exact standard.', '博士入学一般须具有硕士学位或同等学历；具体标准以学校招生简章为准。') },
  language: { tag: t('non-degree language', '非学历语言'), qual: t('Non-degree language study; no degree is awarded according to the catalogue category.', '非学历语言学习项目；按目录类别不授予学位。'), prior: null },
  foundation: { tag: t('non-degree foundation', '非学历预科'), qual: t('Non-degree foundation / pre-university study; no degree is awarded according to the catalogue category.', '非学历预科/基础阶段项目；按目录类别不授予学位。'), prior: null },
  other: { tag: t('non-degree', '非学历'), qual: t('Non-degree study; the verified record does not state a qualification awarded.', '非学历项目；已核实记录未载明授予何种证书。'), prior: null },
}

const DISC: Record<string, LocalizedText> = { engineering: t('engineering', '工学'), business: t('business and economics', '商科与经济管理'), medicine: t('medicine and health', '医学与健康'), 'chinese-education': t('Chinese language and education', '汉语与教育'), humanities: t('humanities', '人文学科'), 'law-ir': t('law and international relations', '法学与国际关系'), science: t('natural science', '理学'), 'art-design': t('art and design', '艺术与设计'), other: t('general / interdisciplinary studies', '综合/跨学科') }
const VERIFY: Record<string, LocalizedText> = {
  complete: t('The programme record is fully verified against the official source; course-level syllabi are still not reproduced.', '本项目记录已对照官方来源完整核实；但仍未逐门列出课程大纲。'),
  facts: t('Core facts on record (teaching language, duration where shown, official links) were checked against official sources; module-level course content was not.', '记录中的核心事实（授课语言、已列明的学制、官方链接）已对照官方来源核对；具体课程内容未核对。'),
  identity: t('Only the programme identity (name, university and official link) is verified so far; treat everything else as unconfirmed until you check the official page.', '目前仅核实了项目身份信息（名称、院校和官方链接）；其他信息请以官方页面为准，视为尚未确认。'),
  none: t('Verification scope is not recorded; check the official page for every detail.', '未记录核实范围；所有细节请以官方页面为准。'),
}
const LR_TEXT: Record<string, LocalizedText> = {
  "HSK::Level 3, 180 with HSKK": t("HSK Level 3, score 180 with HSKK", "HSK三级180分且须提供HSKK成绩"),
  "HSK::Level 3, 180 for four language/history/philosophy directions; score required for TCM and Taiji": t("HSK Level 3, score 180 for four language/history/philosophy directions; HSK score required for TCM and Taiji", "语言/历史/哲学四个方向须HSK三级180分；中医与太极方向须提供HSK成绩"),
  "other::HSKK required for four language/history/philosophy directions; preferred for TCM and Taiji": t("HSKK required for four language/history/philosophy directions; preferred for TCM and Taiji", "语言/历史/哲学四个方向须提供HSKK成绩；中医与太极方向优先考虑"),
  "HSK::原则上HSK3及180分以上或同等水平；未达标但有预科学习需求者根据学生情况另行安排。": t("In principle HSK Level 3 (180+) or equivalent; applicants below this threshold who need preparatory study will be arranged on a case-by-case basis", "原则上HSK3级180分以上或同等水平；未达标但有预科学习需求者根据学生情况另行安排"),
  "HSK::Level 3, 180 for Chinese Language and Literature; HSK score required for TCM": t("HSK Level 3, score 180 for Chinese Language and Literature; HSK score required for TCM", "汉语言文学方向须HSK三级180分；中医方向须提供HSK成绩"),
  "other::HSKK required for Chinese Language and Literature; preferred for TCM": t("HSKK required for Chinese Language and Literature; preferred for TCM", "汉语言文学方向须提供HSKK成绩；中医方向优先考虑"),
  "HSK::Level 3, 180 for Chinese education/literature/history/philosophy; an HSK score for TCM/Taiji": t("HSK Level 3, score 180 for Chinese education/literature/history/philosophy; an HSK score required for TCM/Taiji", "国际中文教育/文学/历史/哲学方向须HSK三级180分；中医/太极方向须提供HSK成绩"),
  "other::HSKK required for Chinese education/literature/history/philosophy and preferred for TCM/Taiji": t("HSKK required for Chinese education/literature/history/philosophy and preferred for TCM/Taiji", "国际中文教育/文学/历史/哲学方向须提供HSKK成绩，中医/太极方向优先考虑"),
  "HSK::Level 3, at least 180 points": t("HSK Level 3, at least 180 points", "HSK三级至少180分"),
  "other::An HSKK score report is required; no minimum score is published for the one-semester route": t("An HSKK score report is required; no minimum score is published for the one-semester route", "须提供HSKK成绩报告；一学期项目未公布最低分数线"),
  "other::HSK Level 5 total at least 200 with Writing at least 60, or an equivalent certificate such as documentation of Chinese as a native language.": t("HSK Level 5 total at least 200 with Writing at least 60, or an equivalent certificate such as documentation of Chinese as a native language", "HSK五级总分不低于200分且写作不低于60分，或同等证明（如汉语为母语的相关证明）"),
  "HSK::Level 3, 180": t("HSK Level 3, score 180", "HSK三级180分"),
  "other::HSKK required": t("HSKK score report required", "须提供HSKK成绩"),
  "HSK::HSK Level 3: 180; an HSKK score is also required for the International Chinese Language Education / Chinese Language and Literature one-semester track.": t("HSK Level 3: 180; an HSKK score is also required for the International Chinese Language Education / Chinese Language and Literature one-semester track", "HSK三级180分；国际中文教育/汉语言文学一学期项目另须提供HSKK成绩"),
  "HSK::4级200分及以上，成绩须在有效期内；按2027-2028年度中文授课专业目录本专业条款申请。": t("HSK Level 4 score 200 or above within its validity period; apply under this major’s terms in the 2027-2028 Chinese-taught catalogue", "HSK四级200分及以上，成绩须在有效期内；按2027-2028年度中文授课专业目录本专业条款申请"),
  "other::①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；": t("For Chinese-taught programmes, HSK Level 5 score 180 or above is required; native Chinese speakers or applicants whose master’s study was taught in Chinese may be exempted from HSK upon university verification", "申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩"),
  "other::①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；": t("For Chinese-taught programmes, HSK Level 5 score 180 or above is required; native Chinese speakers may be exempted upon university verification, and applicants whose bachelor’s study was taught in Chinese may submit an official university certificate of Chinese-medium instruction in lieu of HSK", "申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供由学校出具的《本科阶段中文授课证明》代替HSK成绩"),
  "HSK::HSK五级180分（含）以上。": t("HSK Level 5, score 180 or above", "HSK五级180分（含）以上"),
}
const INTAKE: Record<string, LocalizedText> = { autumn: t('autumn', '秋季'), spring: t('spring', '春季'), other: t('other-intake', '其他') }
const PERIOD: Record<string, LocalizedText> = { program: t('for the whole programme', '全项目合计'), semester: t('per semester', '每学期'), 'academic-year': t('per academic year', '每学年'), month: t('per month', '每月'), other: t('(billing period not stated)', '（计费周期未载明）') }
const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
const durNoun = (m: number, mx?: number): LocalizedText => {
  if (mx && mx > m) return m % 12 === 0 && mx % 12 === 0 ? t(m + '-' + mx + ' months (' + m / 12 + '-' + mx / 12 + ' years)', m + '—' + mx + '个月（' + m / 12 + '—' + mx / 12 + '年）') : t(m + '-' + mx + ' months', m + '—' + mx + '个月')
  return m % 12 === 0 ? t(m + ' months (' + m / 12 + (m === 12 ? ' year)' : ' years)'), m + '个月（' + m / 12 + '年）') : t(m + ' months', m + '个月')
}
function cycleText(c?: Cycle): LocalizedText {
  if (!c) return t('No admission-cycle row exists for this programme in the verified record yet, so no application window, tuition or application fee is shown here.', '已核实记录中尚无本项目的招生批次数据，因此本页不显示申请时间、学费或申请费。')
  const it = INTAKE[c.it] ?? INTAKE.other
  let en = c.ds === 'published' ? (c.op && c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official window from ' + c.op + ' to ' + c.cl + '.' : c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official application deadline of ' + c.cl + '.' : 'The ' + c.ay + ' ' + it.en + ' cycle records a published official intake.') : c.ds === 'previous-cycle-reference' ? 'Only a previous-cycle (' + c.ay + ') reference is on record; treat it as historical rather than dates for the next intake.' : c.ds === 'rolling' ? 'The ' + c.ay + ' ' + it.en + ' cycle is recorded as rolling admission.' : 'The ' + c.ay + ' ' + it.en + ' cycle in the record has no published application dates yet.'
  let zh = c.ds === 'published' ? (c.op && c.cl ? '本页' + c.ay + '学年' + it.zh + '批次记录了官方申请窗口：' + c.op + '至' + c.cl + '。' : c.cl ? '本页' + c.ay + '学年' + it.zh + '批次记录的官方申请截止日期为' + c.cl + '。' : '本页' + c.ay + '学年' + it.zh + '批次为已公布官方招生批次。') : c.ds === 'previous-cycle-reference' ? '记录中仅有往届（' + c.ay + '学年）参考信息，应视为历史资料，而非下一届的申请日期。' : c.ds === 'rolling' ? c.ay + '学年' + it.zh + '批次记录为滚动录取。' : '记录中' + c.ay + '学年' + it.zh + '批次尚未公布申请日期。'
  en += c.st === 'verified' ? ' That cycle row was verified on ' + c.va + '.' : c.st === 'stale' ? ' That cycle row was last checked on ' + c.va + ' and is flagged for re-verification.' : ' That cycle row is a draft placeholder.'
  zh += c.st === 'verified' ? '该批次数据核实于' + c.va + '。' : c.st === 'stale' ? '该批次数据最后核对于' + c.va + '（已标记待复核）。' : '该批次数据为草稿占位。'
  if (c.tu) { const [n, per, ts] = c.tu; const p = PERIOD[per] ?? PERIOD.other; en += ' Tuition on record: CNY ' + fmt(n) + ' ' + p.en + ' (' + (ts === 'confirmed' ? 'marked confirmed' : 'reference figure') + ').'; zh += '记录学费：' + p.zh + fmt(n) + '元（' + (ts === 'confirmed' ? '已确认' : '参考标准') + '）。' }
  if (c.fee != null) { en += ' Application fee on record: CNY ' + fmt(c.fee) + '.'; zh += '记录申请费：' + fmt(c.fee) + '元。' }
  return t(en, zh)
}
function build(f: Fact): ProgramDetails {
  const u = UNIS[f.u]; const deg = DEGREE[f.d]; const disc = DISC[f.c] ?? DISC.other
  const both = f.l === 'EC'; const unspec = f.l === 'U'; const lang = both ? t('English and Chinese', '英文和中文') : f.l === 'E' ? t('English', '英文') : unspec ? t('not specified in the catalogue record', '未载明') : t('Chinese', '中文')
  const durAdj = f.m != null ? (f.mx && f.mx > f.m ? durNoun(f.m, f.mx) : f.m % 12 === 0 ? t(f.m + '-month (' + f.m / 12 + '-year)', f.m + '个月（' + f.m / 12 + '年）') : t(f.m + '-month', f.m + '个月')) : null
  const dur = f.m != null ? durNoun(f.m, f.mx) : null; const cy = cycleText(f.cy)
  const locEn = u.ce ? u.en + ' (' + u.ce + ')' : u.en; const locZh = u.cz ? u.zh + '（' + u.cz + '）' : u.zh
  const ovEn = f.ne + ' is a ' + (durAdj ? durAdj.en + ' ' : '') + deg.tag.en + ' programme offered by ' + locEn + '. Catalogue teaching language: ' + lang.en + '; discipline: ' + disc.en + '. ' + (durAdj ? '' : 'Standard duration is not stated in the verified record; confirm on the official page. ') + cy.en + ' (Programme record status: ' + f.ps + ', checked ' + f.va + '.)'
  const ovZh = (f.nz ?? f.ne) + '是' + locZh + '开设的' + (durAdj ? durAdj.zh : '') + deg.tag.zh + '项目。目录标注授课语言为' + lang.zh + '，学科归类为' + disc.zh + '。' + (durAdj ? '' : '已核实记录未载明标准学制，请以官方页面为准。') + cy.zh + '（项目记录状态：' + f.ps + '，核验于' + f.va + '。）'
  const lpPrefix = both ? t('Catalogue teaching languages: English and Chinese; the record does not say which courses use which language.', '目录标注授课语言：英文和中文；记录未说明哪些课程使用哪种语言。') : f.l === 'E' ? t('Catalogue teaching language: English.', '目录标注授课语言：英文。') : unspec ? t('Catalogue teaching language: not specified in the verified record.', '目录授课语言：已核实记录未载明。') : t('Catalogue teaching language: Chinese.', '目录标注授课语言：中文。')
  const lrItems = f.lr?.length ? f.lr.map(([k, v]) => LR_TEXT[k + '::' + v] ?? t(k + ' ' + v, k + ' ' + v)) : null
  const lrEn = lrItems ? ' Language benchmark(s) on record: ' + lrItems.map((i) => i.en).join('; ') + '.' + (lrItems.length > 1 ? ' Listed together without stating whether they are alternatives; the university’s notice decides.' : '') : ' No ' + (both || unspec ? 'language-test' : f.l === 'E' ? 'English-proficiency' : 'HSK') + ' threshold is recorded; confirm accepted tests and scores on the official page.'
  const lrZh = lrItems ? '记录中的语言要求：' + lrItems.map((i) => i.zh).join('；') + '。' + (lrItems.length > 1 ? '记录并列列出，未说明是否为任选其一，以学校招生简章为准。' : '') : '本项目记录中未载明' + (both || unspec ? '语言考试' : f.l === 'E' ? '英语水平' : 'HSK') + '门槛；认可的考试及分数请以官方页面为准。'
  const mats: LocalizedText[] = [f.a ? t('Apply through the official application link recorded for this programme and avoid unofficial agents or look-alike sites.', '请通过本项目记录的官方申请链接提交申请，避免使用非官方中介或仿冒网站。') : t('No dedicated application link is recorded for this programme; use the university’s official international admissions page.', '本项目未记录专属申请链接；请使用学校官方国际学生招生页面。'), t('The verified record does not list required documents; use the official programme page linked from this listing for the full checklist.', '已核实记录未列明所需材料；完整清单请以本页链接的官方专业页面为准。')]
  if (f.cy?.note) { const [ne, nz] = f.cy.note; if (ne || nz) mats.push(t('Note from the admission-cycle record: ' + (ne || nz), '招生批次记录中的说明：' + (nz || ne))) }
  return {
    faculty: t(u.en + ' (the specific school or department is not named in the verified record)', u.zh + '（已核实记录未注明具体学院或系所）'),
    overview: t(ovEn, ovZh), qualification: deg.qual, studyMode: 'full-time',
    languagePolicy: t(lpPrefix.en + lrEn, lpPrefix.zh + lrZh),
    curriculumHighlights: [t('Catalogue discipline classification: ' + disc.en + '.', '目录学科归类：' + disc.zh + '。'), dur ? t('Standard duration on record: ' + dur.en + '.', '记录的标准学制：' + dur.zh + '。') : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'), VERIFY[f.v] ?? VERIFY.none, t('The verified catalogue sources do not list individual courses or modules; confirm the syllabus, research directions and supervisor options on the official programme page.', '已核实的目录资料未逐门列出课程或模块；课程大纲、研究方向及导师安排请以学校官方专业页面为准。')],
    eligibility: [...(deg.prior ? [deg.prior] : []), t('Nationality, age, health, financial and prior-qualification rules are set by the university’s own notice; none of them are reproduced in the verified record for this programme.', '国籍、年龄、健康、经济能力及前置学历等具体规则由学校招生简章规定；已核实记录未转载本项目的这些条件。'), ...(f.d === 'master' || f.d === 'doctorate' ? [t('Research-degree applications commonly involve a study plan and referee letters, but this programme’s exact list is not in the record.', '研究型学位申请通常涉及学习/研究计划和推荐信，但本项目的具体清单未载入记录。')] : [])],
    applicationMaterials: mats,
  }
}

const UNIS: Record<string, { en: string; zh: string; ce: string; cz: string }> = {
  "shanghai-maritime-university": {
    "en": "Shanghai Maritime University",
    "zh": "上海海事大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-normal-university": {
    "en": "Shanghai Normal University",
    "zh": "上海师范大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-ocean-university": {
    "en": "Shanghai Ocean University",
    "zh": "上海海洋大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-theatre-academy": {
    "en": "Shanghai Theatre Academy",
    "zh": "上海戏剧学院",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-university": {
    "en": "Shanghai University",
    "zh": "上海大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-university-of-finance-and-economics": {
    "en": "Shanghai University of Finance and Economics",
    "zh": "上海财经大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-university-of-traditional-chinese-medicine": {
    "en": "Shanghai University of Traditional Chinese Medicine",
    "zh": "上海中医药大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shantou-university": {
    "en": "Shantou University",
    "zh": "汕头大学",
    "ce": "Shantou",
    "cz": "汕头"
  },
  "shanxi-university": {
    "en": "Shanxi University",
    "zh": "山西大学",
    "ce": "Taiyuan",
    "cz": "太原市"
  },
  "shenyang-normal-university": {
    "en": "Shenyang Normal University",
    "zh": "沈阳师范大学",
    "ce": "Shenyang",
    "cz": "沈阳市"
  },
  "shenzhen-technology-university": {
    "en": "Shenzhen Technology University",
    "zh": "深圳技术大学",
    "ce": "Shenzhen",
    "cz": "深圳"
  },
  "sichuan-agricultural-university": {
    "en": "Sichuan Agricultural University",
    "zh": "四川农业大学",
    "ce": "Chengdu",
    "cz": "成都"
  },
  "shanghai-international-studies-university": {
    "en": "Shanghai International Studies University",
    "zh": "上海外国语大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shanghai-jiao-tong-university": {
    "en": "Shanghai Jiao Tong University",
    "zh": "上海交通大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "shaanxi-normal-university": {
    "en": "Shaanxi Normal University",
    "zh": "陕西师范大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "soochow-university": {
    "en": "Soochow University",
    "zh": "苏州大学",
    "ce": "Suzhou",
    "cz": "苏州"
  },
  "south-china-agricultural-university": {
    "en": "South China Agricultural University",
    "zh": "华南农业大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "south-china-normal-university": {
    "en": "South China Normal University",
    "zh": "华南师范大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "south-china-university-of-technology": {
    "en": "South China University of Technology",
    "zh": "华南理工大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "southeast-university": {
    "en": "Southeast University",
    "zh": "东南大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "southern-medical-university": {
    "en": "Southern Medical University",
    "zh": "南方医科大学",
    "ce": "Guangzhou",
    "cz": "广州"
  },
  "southern-university-of-science-and-technology": {
    "en": "Southern University of Science and Technology",
    "zh": "南方科技大学",
    "ce": "Shenzhen",
    "cz": "深圳"
  },
  "southwest-university": {
    "en": "Southwest University",
    "zh": "西南大学",
    "ce": "Chongqing",
    "cz": "重庆"
  },
  "southwestern-university-of-finance-and-economics": {
    "en": "Southwestern University of Finance and Economics",
    "zh": "西南财经大学",
    "ce": "Chengdu",
    "cz": "成都"
  },
  "tianjin-normal-university": {
    "en": "Tianjin Normal University",
    "zh": "天津师范大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "tianjin-university-of-traditional-chinese-medicine": {
    "en": "Tianjin University of Traditional Chinese Medicine",
    "zh": "天津中医药大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "tianjin-foreign-studies-university": {
    "en": "Tianjin Foreign Studies University",
    "zh": "天津外国语大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "tianjin-university": {
    "en": "Tianjin University",
    "zh": "天津大学",
    "ce": "Tianjin",
    "cz": "天津"
  }
}

const FACTS: Fact[] = [
  {
    "s": "shanghai-maritime-computer-science-and-technology-bachelor-chinese",
    "u": "shanghai-maritime-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-05-30",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "This listing uses the self-financed window. The programme catalogue lists Chinese Proficiency in Science Subjects and Mathematics as required, with Physics in its elective column. Use Chinese CSCA papers for this Chinese-taught route. The portal is linked by the university. The academic term starts in September, with the specific date in the admission letter.",
        "本条按自费申请窗口。目录列理科中文、数学为相关必考科目，物理列在选考栏；中文授课轨道用中文试卷。申请入口由学校公布。9 月开学，具体日期以录取通知书为准。"
      ]
    }
  },
  {
    "s": "shanghai-maritime-electronic-and-information-engineering-bachelor-chinese",
    "u": "shanghai-maritime-university",
    "ne": "Electronic and Information Engineering",
    "nz": "电子信息工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-05-30",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "This listing uses the self-financed window. The programme catalogue lists Chinese Proficiency in Science Subjects and Mathematics as required, with Physics in its elective column. Use Chinese CSCA papers for this Chinese-taught route. The portal is linked by the university. The academic term starts in September, with the specific date in the admission letter.",
        "本条按自费申请窗口。目录列理科中文、数学为相关必考科目，物理列在选考栏；中文授课轨道用中文试卷。申请入口由学校公布。9 月开学，具体日期以录取通知书为准。"
      ]
    }
  },
  {
    "s": "shanghai-maritime-network-engineering-bachelor-chinese",
    "u": "shanghai-maritime-university",
    "ne": "Network Engineering",
    "nz": "网络工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-05-30",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "This listing uses the self-financed window. The programme catalogue lists Chinese Proficiency in Science Subjects and Mathematics as required, with Physics in its elective column. Use Chinese CSCA papers for this Chinese-taught route. The portal is linked by the university. The academic term starts in September, with the specific date in the admission letter.",
        "本条按自费申请窗口。目录列理科中文、数学为相关必考科目，物理列在选考栏；中文授课轨道用中文试卷。申请入口由学校公布。9 月开学，具体日期以录取通知书为准。"
      ]
    }
  },
  {
    "s": "shanghai-normal-university-chinese-improvement-autumn-2026",
    "u": "shanghai-normal-university",
    "ne": "Chinese Language Improvement Class",
    "nz": "汉语提高班",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 4,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-28",
      "cl": "2026-08-31",
      "tu": [
        6000,
        "program",
        "confirmed"
      ],
      "fee": 450
    }
  },
  {
    "s": "shanghai-normal-university-iclt-one-semester-language",
    "u": "shanghai-normal-university",
    "ne": "International Chinese Language Teachers Scholarship One-Semester Study",
    "nz": "国际中文教师奖学金一学期研修",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "HSK",
        "Level 3, 180 with HSKK"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-08-10",
      "cl": "2026-10-31"
    }
  },
  {
    "s": "shanghai-ocean-university-aquaculture-bachelor",
    "u": "shanghai-ocean-university",
    "ne": "Aquaculture",
    "nz": "水产养殖学",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "shanghai-ocean-university-language-2d2959db5ee58c8a38ea1331",
    "u": "shanghai-ocean-university",
    "ne": "Short-term Chinese Program",
    "d": "language",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "shanghai-ocean-university-marine-science-bachelor",
    "u": "shanghai-ocean-university",
    "ne": "Marine Science",
    "nz": "海洋科学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-0ce74aba58d30af70e483eca",
    "u": "shanghai-theatre-academy",
    "ne": "表演（木偶）",
    "nz": "表演（木偶）",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-22ec9555d5dc4c246c28223f",
    "u": "shanghai-theatre-academy",
    "ne": "舞蹈编导",
    "nz": "舞蹈编导",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-65c186cc03f318246921f438",
    "u": "shanghai-theatre-academy",
    "ne": "表演（戏曲音乐）",
    "nz": "表演（戏曲音乐）",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-73cf736bbd59b975cf4d084c",
    "u": "shanghai-theatre-academy",
    "ne": "艺术管理",
    "nz": "艺术管理",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-788e07f25159cbaa13c923a1",
    "u": "shanghai-theatre-academy",
    "ne": "戏剧教育",
    "nz": "戏剧教育",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-8c36eba82a44ffba774ad150",
    "u": "shanghai-theatre-academy",
    "ne": "戏剧学",
    "nz": "戏剧学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-9086335b2f7757f2c7ab4b17",
    "u": "shanghai-theatre-academy",
    "ne": "音乐剧",
    "nz": "音乐剧",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-931623e7fc22db1f0de2583a",
    "u": "shanghai-theatre-academy",
    "ne": "作曲与作曲技术理论",
    "nz": "作曲与作曲技术理论",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-b46ac88413d146a56208e558",
    "u": "shanghai-theatre-academy",
    "ne": "戏剧影视导演（戏曲）",
    "nz": "戏剧影视导演（戏曲）",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-c195349828f997939b15e4d5",
    "u": "shanghai-theatre-academy",
    "ne": "影视摄影与制作",
    "nz": "影视摄影与制作",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-c9c3c6050190eaf8c81c3ffb",
    "u": "shanghai-theatre-academy",
    "ne": "舞蹈表演（芭蕾舞）",
    "nz": "舞蹈表演（芭蕾舞）",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-e56b6b3a1a95c36d43ec3556",
    "u": "shanghai-theatre-academy",
    "ne": "舞蹈表演（国标舞）",
    "nz": "舞蹈表演（国标舞）",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-e58860157872c75f92c0f1f9",
    "u": "shanghai-theatre-academy",
    "ne": "绘画",
    "nz": "绘画",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-e663407805511d65a8c42554",
    "u": "shanghai-theatre-academy",
    "ne": "广播电视编导",
    "nz": "广播电视编导",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-e7ca415175b694ad733d1be9",
    "u": "shanghai-theatre-academy",
    "ne": "数字演艺设计",
    "nz": "数字演艺设计",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-f31bcdd50a655249055d9b45",
    "u": "shanghai-theatre-academy",
    "ne": "播音与主持艺术",
    "nz": "播音与主持艺术",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-f5cdb26bb8c4d2464851ed7a",
    "u": "shanghai-theatre-academy",
    "ne": "戏剧影视文学",
    "nz": "戏剧影视文学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-bachelor-f9ccdeb5154d7a32761cf9fe",
    "u": "shanghai-theatre-academy",
    "ne": "戏剧影视美术设计",
    "nz": "戏剧影视美术设计",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanghai-theatre-academy-doctorate-6337490cf891264dece8fcb5",
    "u": "shanghai-theatre-academy",
    "ne": "剧本创作与编剧理论",
    "nz": "剧本创作与编剧理论",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "shanghai-university-language-50c07576b4518693b604c090",
    "u": "shanghai-university",
    "ne": "2021 Fall SHU Online Chinese Language Tutor Program",
    "nz": "2021 Fall SHU Online Chinese Language Tutor Program",
    "d": "language",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "shanghai-university-of-finance-and-economics-bachelor-f488ff77bbcb4bf10113428d",
    "u": "shanghai-university-of-finance-and-economics",
    "ne": "会计学",
    "nz": "会计学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "shanghai-university-of-traditional-chinese-medicine-chinese-materia-medi",
    "u": "shanghai-university-of-traditional-chinese-medicine",
    "ne": "Chinese Materia Medica",
    "nz": "中药学",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "shanghai-university-one-semester-business-chinese-program-language",
    "u": "shanghai-university",
    "ne": "One-Semester Business Chinese Program",
    "nz": "2026年秋季上海大学商务汉语项目（一学期）",
    "d": "language",
    "c": "business",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "other",
      "va": "2026-08-26",
      "cl": "2026-06-30",
      "tu": [
        9900,
        "semester",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Official-source review 2026-08-26. Historical cycle only: the deadline has passed and no later deadline is inferred. Official route requirements: foreign passport; high school education or above; age 18-60; HSK 4 score 180.",
        "官方来源核查于2026-08-26。仅作往届周期参考：截止日期已过，不推断后续轮次日期。官方招生路径要求：持外国护照；高中及以上学历；年龄18-60周岁；HSK四级180分。"
      ]
    }
  },
  {
    "s": "shanghai-university-one-semester-intensive-chinese-language-program-lang",
    "u": "shanghai-university",
    "ne": "One-Semester Intensive Chinese Language Program",
    "nz": "2026年秋季上海大学长期汉语进修项目（一学期）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "shanghai-university-one-year-intensive-chinese-language-program-language",
    "u": "shanghai-university",
    "ne": "One-Year Intensive Chinese Language Program",
    "nz": "2026年秋季上海大学长期汉语进修项目（一学年）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "spring",
      "va": "2026-08-26",
      "cl": "2026-01-15",
      "tu": [
        19800,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Official-source review 2026-08-26. Historical cycle only: the deadline has passed and no later deadline is inferred. Official route requirements: non-Chinese citizen; valid ordinary foreign passport; high school education or above; age usually 18-60.",
        "官方来源核查于2026-08-26。仅作往届周期参考：截止日期已过，不推断后续轮次日期。官方招生路径要求：非中国籍公民；持有效普通外国护照；高中及以上学历；年龄一般为18-60周岁。"
      ]
    }
  },
  {
    "s": "shantou-university-computer-science-and-technology-bachelor",
    "u": "shantou-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-29"
  },
  {
    "s": "shantou-university-international-economics-and-trade-bachelor",
    "u": "shantou-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "U",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-29"
  },
  {
    "s": "shantou-university-language-7236172926f91972d433ad57",
    "u": "shantou-university",
    "ne": "Chinese Language Course",
    "nz": "Chinese Language Course",
    "d": "language",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "shanxi-university-computer-science-and-technology-bachelor",
    "u": "shanxi-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-07-27",
      "cl": "2026-06-30",
      "fee": 500
    }
  },
  {
    "s": "shanxi-university-international-economics-and-trade-bachelor",
    "u": "shanxi-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-07-27",
      "cl": "2026-06-30",
      "fee": 500
    }
  },
  {
    "s": "shenyang-normal-university-bachelor-5f2686e481a2e184e86cb132",
    "u": "shenyang-normal-university",
    "ne": "汉语国际教育",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "shenzhen-technology-university-bachelor-1f69f0134d5294e43131b7a0",
    "u": "shenzhen-technology-university",
    "ne": "Data Science and Technology",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "shu-iclt-one-semester-spring-2027",
    "u": "shanghai-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-26",
    "lr": [
      [
        "HSK",
        "Level 3, 180 for four language/history/philosophy directions; score required for TCM and Taiji"
      ],
      [
        "other",
        "HSKK required for four language/history/philosophy directions; preferred for TCM and Taiji"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-08-26",
      "cl": "2026-10-31",
      "note": [
        "Directions: International Chinese Language Education, Chinese Language and Literature, Chinese History, Chinese Philosophy, Traditional Chinese Medicine, and Taiji Culture. Non-degree applicants use the central scholarship system. Four-week group-only routes are excluded from the public individual-application catalog. Official-source review 2026-08-26. The deadline shown here is current or upcoming as of the review date. Funding note: full tuition under scholarship. Official route requirements: HSK 3 score 180; HSKK score required.",
        "方向：国际中文教育、汉语言文学、中国历史、中国哲学、中医和太极文化。非学历申请人使用奖学金中央系统。仅接受团体申请的四周项目不进入个人申请公开目录。"
      ]
    }
  },
  {
    "s": "shu-international-foundation-one-semester-spring-2027",
    "u": "shanghai-university",
    "ne": "International Foundation Programme (One Semester)",
    "nz": "国际预科项目（一学期）",
    "d": "foundation",
    "c": "other",
    "l": "C",
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-18",
    "lr": [
      [
        "HSK",
        "原则上HSK3及180分以上或同等水平；未达标但有预科学习需求者根据学生情况另行安排。"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-18",
      "op": "2026-09-30",
      "cl": "2026-12-30",
      "tu": [
        26000,
        "semester",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "Starts in March 2027; the exact date follows the admission notice. This non-degree undergraduate foundation project has engineering/science and humanities/economics/management directions and is primarily Chinese-taught. Curriculum may change with progression requirements and academic ability; the detailed timetable follows registration. Successful completion, HSK4/5 at least 180 and a passed CSCA test permit an application to a September Shanghai University undergraduate programme, not guaranteed admission. Pay the non-refundable CNY500 application fee within two weeks of preliminary approval or the application will no longer be accepted. After the electronic admission notice, pay tuition in full; formal admission documents are emailed after payment evidence is confirmed. CNY26000 per semester includes tuition, CSCA preparation, HSK mock testing and undergraduate-application guidance. Group comprehensive insurance bought in China is required for registration and costs CNY400 per semester. Dormitory prices are CNY140/70/35 per bed per day for single/double/four-person rooms, excluding electricity and incidental fees, subject to adjustment and limited availability; arrange safe off-campus housing if unavailable. Applicants bear exchange-rate differences and transaction charges; overseas remittances use US dollars and domestic remittances use CNY, following official school instructions. Minimum cohort size is ten; otherwise the project does not open and tuition paid is refunded under the school refund rules. Merit scholarships may be applied for, with criteria to be announced and no award promised. False application information cancels application, admission or study eligibility. The school retains final interpretation of project policies.",
        "2027年3月开学，具体日期以录取通知书为准；本项目为非学历本科预备教育，含理工、人文经管两个方向，主要中文授课。培养方案可按升学要求和学术能力调整，报到后提供详细课表。顺利结业、汉语达到HSK4/5级180分及以上且通过CSCA测试者，可申请当年9月上海大学本科，并非自动录取。初审确认后两周内支付500元不退申请费，逾期不再受理；电子录取通知后支付全额学费，学校确认付款凭据后邮件发放正式录取材料。26000元/学期包含学费、CSCA备考、HSK模考、本科申请指导。须在中国购买团体综合保险，400元/一学期。住宿按元/床/天：单人间140、双人间70、四人间35，不含电费等杂费，可能调整；宿位紧张，未订到者自行在校外寻找安全住所。汇率差和手续费由本人承担；境外汇款使用美元，境内使用人民币，须按校方正式通知支付。每项目至少10人，不足则不开班，已缴学费退还，退费标准参见学校官网。奖学金可由成绩和表现优异者申请，细则另行发布，未承诺获奖。材料或信息虚假将取消申请、录取或学习资格。学校保留有关政策最终解释权。"
      ]
    }
  },
  {
    "s": "shutcm-hearing-and-speech-rehabilitation-bachelor-chinese",
    "u": "shanghai-university-of-traditional-chinese-medicine",
    "ne": "听力与言语康复学专业",
    "nz": "听力与言语康复学专业",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-06-30",
      "tu": [
        28000,
        "academic-year",
        "confirmed"
      ],
      "fee": 450,
      "note": [
        "2027 Chinese-taught bachelor admission; four-year Bachelor of Science major, taught alongside Chinese students. September 2027 intake (exact dates per Admission Notice and registration instructions). The official Chinese major name is preserved; the English translation and full-time status are not independently verified. Formal admission is decided on merit based on application review and CSCA results.",
        "2027年中文授课本科招生，四年制理学学位专业，与中国学生合班。2027年9月入学，具体日期依录取通知书和报到须知。专业名称保留官方中文原文；英文译名和全日制属性尚未独立核验。正式录取根据材料审核和CSCA成绩择优决定。"
      ]
    }
  },
  {
    "s": "shutcm-iclt-one-semester-spring-2027",
    "u": "shanghai-university-of-traditional-chinese-medicine",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "HSK",
        "Level 3, 180 for Chinese Language and Literature; HSK score required for TCM"
      ],
      [
        "other",
        "HSKK required for Chinese Language and Literature; preferred for TCM"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "cl": "2026-10-31",
      "note": [
        "Directions include Chinese Language and Literature and Traditional Chinese Medicine. Submit through the central portal and the SHUTCM application system. Group-only four-week routes are excluded.",
        "方向包括汉语言文学和中医。须通过中央系统和上海中医药大学申请系统提交；仅接受团体申请的四周项目已排除。"
      ]
    }
  },
  {
    "s": "shutcm-nursing-bachelor-chinese",
    "u": "shanghai-university-of-traditional-chinese-medicine",
    "ne": "护理学专业",
    "nz": "护理学专业",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-06-30",
      "tu": [
        28000,
        "academic-year",
        "confirmed"
      ],
      "fee": 450,
      "note": [
        "2027 Chinese-taught bachelor admission; four-year Bachelor of Science major, taught alongside Chinese students. September 2027 intake (exact dates per Admission Notice and registration instructions). The official Chinese major name is preserved; the English translation and full-time status are not independently verified. Formal admission is decided on merit based on application review and CSCA results.",
        "2027年中文授课本科招生，四年制理学学位专业，与中国学生合班。2027年9月入学，具体日期依录取通知书和报到须知。专业名称保留官方中文原文；英文译名和全日制属性尚未独立核验。正式录取根据材料审核和CSCA成绩择优决定。"
      ]
    }
  },
  {
    "s": "shutcm-occupational-therapy-bachelor-chinese",
    "u": "shanghai-university-of-traditional-chinese-medicine",
    "ne": "康复作业治疗专业",
    "nz": "康复作业治疗专业",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-06-30",
      "tu": [
        28000,
        "academic-year",
        "confirmed"
      ],
      "fee": 450,
      "note": [
        "2027 Chinese-taught bachelor admission; four-year Bachelor of Science major, taught alongside Chinese students. September 2027 intake (exact dates per Admission Notice and registration instructions). The official Chinese major name is preserved; the English translation and full-time status are not independently verified. Formal admission is decided on merit based on application review and CSCA results.",
        "2027年中文授课本科招生，四年制理学学位专业，与中国学生合班。2027年9月入学，具体日期依录取通知书和报到须知。专业名称保留官方中文原文；英文译名和全日制属性尚未独立核验。正式录取根据材料审核和CSCA成绩择优决定。"
      ]
    }
  },
  {
    "s": "shutcm-physical-therapy-bachelor-chinese",
    "u": "shanghai-university-of-traditional-chinese-medicine",
    "ne": "康复物理治疗专业",
    "nz": "康复物理治疗专业",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-06-30",
      "tu": [
        28000,
        "academic-year",
        "confirmed"
      ],
      "fee": 450,
      "note": [
        "2027 Chinese-taught bachelor admission; four-year Bachelor of Science major, taught alongside Chinese students. September 2027 intake (exact dates per Admission Notice and registration instructions). The official Chinese major name is preserved; the English translation and full-time status are not independently verified. Formal admission is decided on merit based on application review and CSCA results.",
        "2027年中文授课本科招生，四年制理学学位专业，与中国学生合班。2027年9月入学，具体日期依录取通知书和报到须知。专业名称保留官方中文原文；英文译名和全日制属性尚未独立核验。正式录取根据材料审核和CSCA成绩择优决定。"
      ]
    }
  },
  {
    "s": "shutcm-rehabilitation-therapy-bachelor-chinese",
    "u": "shanghai-university-of-traditional-chinese-medicine",
    "ne": "康复治疗学专业",
    "nz": "康复治疗学专业",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-06-30",
      "tu": [
        28000,
        "academic-year",
        "confirmed"
      ],
      "fee": 450,
      "note": [
        "2027 Chinese-taught bachelor admission; four-year Bachelor of Science major, taught alongside Chinese students. September 2027 intake (exact dates per Admission Notice and registration instructions). The official Chinese major name is preserved; the English translation and full-time status are not independently verified. Formal admission is decided on merit based on application review and CSCA results.",
        "2027年中文授课本科招生，四年制理学学位专业，与中国学生合班。2027年9月入学，具体日期依录取通知书和报到须知。专业名称保留官方中文原文；英文译名和全日制属性尚未独立核验。正式录取根据材料审核和CSCA成绩择优决定。"
      ]
    }
  },
  {
    "s": "sichuan-agricultural-university-bachelor-911bd3747661524c81de6fba",
    "u": "sichuan-agricultural-university",
    "ne": "International Economics and Trade",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "sichuan-agricultural-university-language-81cc016a30650614aafce573",
    "u": "sichuan-agricultural-university",
    "ne": "Chinese Language Learning Program 2026",
    "nz": "Chinese Language Learning Program 2026",
    "d": "language",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "sisu-iclt-one-semester-spring-2027",
    "u": "shanghai-international-studies-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-09-28",
    "lr": [
      [
        "HSK",
        "Level 3, 180 for Chinese education/literature/history/philosophy; an HSK score for TCM/Taiji"
      ],
      [
        "other",
        "HSKK required for Chinese education/literature/history/philosophy and preferred for TCM/Taiji"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-09-28",
      "cl": "2026-10-31",
      "note": [
        "Spring 2027 deadline: 31 October 2026. The process section describes a March 1–May 15 registration period without a separate spring opening, so opening remains unconfirmed. Both central and SISU scholarship submissions and a school application fee are required; the fee amount is not stated.",
        "2027年春季截止日为2026年10月31日。流程部分仅列3月1日至5月15日注册期，未单列春季开放日，因此开放时间仍待确认。须同时完成中央奖学金系统和上外奖学金通道申请并缴纳学校申请费；金额未说明。"
      ]
    }
  },
  {
    "s": "sjtu-iclt-one-semester-spring-2027",
    "u": "shanghai-jiao-tong-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Chinese Language and Literature (Spring 2027)",
    "nz": "国际中文教师奖学金一学期汉语言文学研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "v": "facts",
    "ps": "stale",
    "va": "2026-10-13",
    "lr": [
      [
        "HSK",
        "Level 3, at least 180 points"
      ],
      [
        "other",
        "An HSKK score report is required; no minimum score is published for the one-semester route"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-13",
      "op": "2026-03-01",
      "cl": "2026-10-31",
      "note": [
        "March 2027 one-semester Chinese Language and Literature scholarship route. Applications March 1–October 31, 2026, Beijing time; the November 10 deadline belongs to recommending institutions and host review. Award funding lasts at most five months; exact teaching dates, integer-month course duration and instructional language are not published. Require HSK Level 3 at least 180 and an HSKK score report, valid for two years; no minimum HSKK score is given. Applicants must be non-Chinese, friendly to China, law-abiding, without criminal record, physically/mentally healthy, in good academic/conduct standing and interested in Chinese education. Age 16–35 as of September 1, 2026; in-service Chinese teachers up to 45. Similar semester/year award recipients within three years are normally ineligible. Submit passport page, score reports and institutional recommendation; under-18s need a China guardian attestation, and in-service teachers need employer proof and recommendation. Non-Chinese/English materials need notarized supporting documents. Degree-only diploma/transcript and postgraduate reference requirements are not imposed on this semester route. Apply through the scholarship section of chinese.cn, choose SJTU first, and complete nomination after school preliminary review. Register as the Admission Notice directs. Funding covers tuition, CNY 1,100 per person/month accommodation allowance (already including CLEC CNY 700), CNY 2,500 per person/month living allowance and CNY 400/person semester insurance. Accommodation allowance is not a dormitory price or a free-dorm guarantee; campus rooms require advance reservation and full payment. Stipend is prorated after the 15th and may be suspended for qualifying absence, withdrawal or discipline. Self-funded tuition and application fee remain unannounced. Contact cisjtu@sjtu.edu.cn, +86-21-34203849.",
        "2027年3月入学的一学期汉语言文学奖学金路线。申请期为2026年3月1日至10月31日（北京时间）；11月10日是推荐机构和接收院校审核截止，并非学生报名截止。资助最长五个月，具体授课日期、精确月数学制及授课语言未公布。要求HSK三级至少180分及HSKK成绩报告，成绩有效期两年；未公布HSKK最低分。申请者须为非中国籍人士，对华友好、无犯罪记录、遵纪守法、身心健康、品学兼优，有志于中文教育相关工作。年龄按2026年9月1日计算为16至35岁，在职中文教师可放宽至45岁；近三年获同类学期或学年奖学金者原则上不录取。提交护照照片页、成绩报告和推荐机构推荐信；未满18岁须在华监护人委托证明，在职教师另须在职证明和单位推荐。非中文或英文材料须相应公证文件。学历项目专属的学历成绩单和研究生导师推荐要求不套用于本研修路线。通过chinese.cn奖学金板块申请，第一志愿选上海交大，初审后按通知完成在线提名，按录取通知报到。资助包括学费、每人每月1100元住宿补贴（已包含语合中心700元）、每人每月2500元生活费及每人每学期400元保险。住宿补贴并非宿舍房价或免费入住保证，校内住宿须提前预约并全额付住宿费。15日后报到生活费按半月发放，符合规定的离境、退学或纪律处分可停发。自费学费及申请费未公布。咨询：cisjtu@sjtu.edu.cn，+86-21-34203849。"
      ]
    }
  },
  {
    "s": "sjtu-pre-university-chinese-half-year-spring-2027",
    "u": "shanghai-jiao-tong-university",
    "ne": "Pre-University Chinese Program (0.5 year)",
    "d": "foundation",
    "c": "other",
    "l": "C",
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-18",
    "lr": [
      [
        "other",
        "HSK Level 5 total at least 200 with Writing at least 60, or an equivalent certificate such as documentation of Chinese as a native language."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-18",
      "cl": "2027-01-15",
      "tu": [
        36800,
        "program",
        "confirmed"
      ],
      "fee": 800,
      "note": [
        "Spring registration is in mid-February 2027; the exact date will appear in the Admission Notice. The 0.5-year route is one semester joining the ongoing one-year cohort, with limited places for outstanding mid-term transfer students. The curriculum table lists the second semester as 10 weeks including examinations. Each language route offers three subject tracks: science, engineering and agriculture; medicine; and humanities and social sciences. Listed undergraduate majors describe future study interests. Admission to a bachelor programme requires its own assessment; the notice describes priority after passing the official assessment. The curriculum may change for progression requirements and student ability; select one or two major electives and one general elective each semester. Applications receive comprehensive review and may require an integrative test or interview, with arrangements emailed. Pay the non-refundable CNY800 application fee before submitting. After pre-admission, confirm enrollment by paying tuition within two weeks. Spring Admission Notices are issued in batches from the end of January. Download the electronic notice from the application system; paper copies are supplied at registration. Tuition includes CSCA preparation, HSK mock examinations and undergraduate application guidance. Group Comprehensive Insurance in Mainland China is required for registration; the published standard is CNY800 per academic year. Qibao Campus guarantees university-assigned four-person accommodation at CNY700 per month. At least ten students must enroll in each programme; otherwise the programme is canceled and tuition refunded in full. Freshman Scholarships are restricted to new one-year autumn-start students. Outstanding Student Scholarships depend on semester examination results; scholarships cannot be applied to tuition fees. False, inaccurate or incomplete application information can cancel application, enrollment or study eligibility. Check the nationality documentation and spring guardian reference date in the application checklist.",
        "春季报到时间为2027年2月中旬，具体日期以录取通知书为准。0.5年制项目为插班进入在读一年制班级的单学期项目，仅面向优秀插班生提供有限名额。课程表列明第二学期共10周（含考试）。各语言方向均设理工农、医学及人文社科三个专业分流；所列本科专业仅代表未来学习意向。升入本科须通过相应考核，简章说明通过官方考核后可获优先录取资格。课程可能根据升学要求及学生水平调整，每学期须选修1至2门专业选修课及1门通识选修课。申请将进行综合评审，可能需要参加综合测试或面试，具体安排另行电邮通知。提交前须缴纳不退还的800元报名费；预录取后须在两周内缴纳学费以确认入学资格。春季录取通知书自1月底起分批发放，可在申请系统下载电子版，报到时领取纸质版。学费包含CSCA备考、HSK模考及本科申请指导。报到须购买中国内地团体综合保险，公布标准为每年800元。七宝校区保证提供学校分配的四人间住宿，每月700元。每个项目至少须有10名学生注册，否则项目取消并全额退还学费。新生奖学金仅限秋季入学的一年级新生申请；优秀学生奖学金依据学期考试成绩评定，不可直接抵扣学费。虚假、不准确或不完整的申请信息可能导致取消申请、注册或就读资格。请对照申请材料清单核查国籍证明及春季监护人参考日期。"
      ]
    }
  },
  {
    "s": "snnu-iclt-one-semester-spring-2027",
    "u": "shaanxi-normal-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "HSK",
        "Level 3, 180"
      ],
      [
        "other",
        "HSKK required"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "cl": "2026-10-31",
      "note": [
        "Directions: International Chinese Language Education, Chinese Language and Literature, Chinese History, and Chinese Philosophy. Applicants must submit in both the central scholarship portal and the SNNU system. The official guide does not state the teaching language, list-price tuition or application fee.",
        "方向：国际中文教育、汉语言文学、中国历史和中国哲学。申请人须同时在奖学金中央系统和陕西师范大学系统提交申请。官方简章未公布授课语言、标价学费和申请费。"
      ]
    }
  },
  {
    "s": "soochow-university-bachelor-3c643f8b524ad061ff56fda5",
    "u": "soochow-university",
    "ne": "金融学",
    "nz": "金融学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "soochow-university-bachelor-664731bc026d3400e5a399b0",
    "u": "soochow-university",
    "ne": "软件工程",
    "nz": "软件工程",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "soochow-university-bachelor-8a342ce898379154183eeb6a",
    "u": "soochow-university",
    "ne": "国际经济与贸易",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "soochow-university-bachelor-9670592fe173bf98b2f6ec9c",
    "u": "soochow-university",
    "ne": "网络工程",
    "nz": "网络工程",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "soochow-university-bachelor-e58a14f4b226411b2b3c1311",
    "u": "soochow-university",
    "ne": "计算机科学与技术",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "soochow-university-csca-foundation-program-for-international-students-on",
    "u": "soochow-university",
    "ne": "CSCA Foundation Program for International Students (One Academic Year)",
    "nz": "苏州大学CSCA国际学生中文预科项目（一学年）",
    "d": "foundation",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-07-27",
      "cl": "2026-07-30"
    }
  },
  {
    "s": "soochow-university-international-chinese-language-teachers-scholarship-o",
    "u": "soochow-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Chinese Language Education and Literature",
    "nz": "国际中文教师奖学金一学期研修生：国际中文教育、汉语言文学",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-10",
    "lr": [
      [
        "HSK",
        "HSK Level 3: 180; an HSKK score is also required for the International Chinese Language Education / Chinese Language and Literature one-semester track."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-08-10",
      "op": "2026-03-01",
      "cl": "2026-10-31"
    }
  },
  {
    "s": "south-china-agricultural-university-master-273a3e84f68259f385fc8e1d",
    "u": "south-china-agricultural-university",
    "ne": "Forest protection",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "south-china-normal-university-human-resource-management-bachelor",
    "u": "south-china-normal-university",
    "ne": "Human Resource Management",
    "nz": "人力资源管理",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "south-china-university-of-technology-general-chinese-program-language",
    "u": "south-china-university-of-technology",
    "ne": "General Chinese Program",
    "nz": "普通汉语项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "south-china-university-of-technology-intensive-chinese-program-language",
    "u": "south-china-university-of-technology",
    "ne": "Intensive Chinese Program",
    "nz": "汉语强化项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-27",
      "tu": [
        18200,
        "academic-year",
        "confirmed"
      ]
    }
  },
  {
    "s": "southeast-university-bachelor-325d3dfe4bc5612eaaddf9e4",
    "u": "southeast-university",
    "ne": "电子商务",
    "nz": "电子商务",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "southeast-university-pre-university-program-foundation",
    "u": "southeast-university",
    "ne": "Pre-University Program",
    "nz": "预科项目",
    "d": "foundation",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "southern-medical-university-clinical-medicine-bachelor",
    "u": "southern-medical-university",
    "ne": "Clinical Medicine",
    "nz": "临床医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "U",
    "m": 60,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-29"
  },
  {
    "s": "southern-university-of-science-and-technology-chinese-language-program-language",
    "u": "southern-university-of-science-and-technology",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "a": true,
    "v": "none",
    "ps": "draft",
    "va": "2026-07-16",
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-16"
    }
  },
  {
    "s": "southwest-university-animal-science-bachelor-chinese",
    "u": "southwest-university",
    "ne": "动物科学",
    "nz": "动物科学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "4级200分及以上，成绩须在有效期内；按2027-2028年度中文授课专业目录本专业条款申请。"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2027-01-01",
      "cl": "2027-06-15",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "2027 autumn self-funded applications run from January 1 to June 15, 2027 (official timezone not specified); new students enroll in early September. The major catalogue specifies the 2027-2028 academic year. Language entry requires a valid HSK Level 4 score of 200 or above; 180 only exempts the CSCA specialized Chinese test and does not lower the admission threshold. The arts/science track for the Chinese test is unspecified, while the other three CSCA subjects remain required. Tuition is CNY 20,000 per academic year and the CNY 500 application fee is non-refundable; deadlines of other scholarship rounds do not apply.",
        "2027年秋季自费申请为2027年1月1日至6月15日，官方未明确说明申请时区；新生于9月初入学。专业目录明确标为2027-2028学年度。入学语言要求为有效HSK四级200分及以上；180分仅为CSCA专业中文免考条件，不能用于降低入学门槛。中文测试文理方向未说明，其他三门CSCA科目均保留。学费20000元/学年，报名费500元不退；不使用其他奖学金轮次的截止日。"
      ]
    }
  },
  {
    "s": "southwest-university-aquaculture-bachelor-chinese",
    "u": "southwest-university",
    "ne": "水产养殖学",
    "nz": "水产养殖学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "4级200分及以上，成绩须在有效期内；按2027-2028年度中文授课专业目录本专业条款申请。"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2027-01-01",
      "cl": "2027-06-15",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "2027 autumn self-funded applications run from January 1 to June 15, 2027 (official timezone not specified); new students enroll in early September. The major catalogue specifies the 2027-2028 academic year. Language entry requires a valid HSK Level 4 score of 200 or above; 180 only exempts the CSCA specialized Chinese test and does not lower the admission threshold. The arts/science track for the Chinese test is unspecified, while the other three CSCA subjects remain required. Tuition is CNY 20,000 per academic year and the CNY 500 application fee is non-refundable; deadlines of other scholarship rounds do not apply.",
        "2027年秋季自费申请为2027年1月1日至6月15日，官方未明确说明申请时区；新生于9月初入学。专业目录明确标为2027-2028学年度。入学语言要求为有效HSK四级200分及以上；180分仅为CSCA专业中文免考条件，不能用于降低入学门槛。中文测试文理方向未说明，其他三门CSCA科目均保留。学费20000元/学年，报名费500元不退；不使用其他奖学金轮次的截止日。"
      ]
    }
  },
  {
    "s": "southwest-university-chinese-language-program-language",
    "u": "southwest-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "a": true,
    "v": "none",
    "ps": "draft",
    "va": "2026-07-16",
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-16"
    }
  },
  {
    "s": "southwest-university-education-bachelor",
    "u": "southwest-university",
    "ne": "Education",
    "nz": "教育学",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-26",
    "cy": {
      "ay": "2027-2028",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-26",
      "tu": [
        18000,
        "academic-year",
        "reference"
      ],
      "note": [
        "Official-source review 2026-08-26. The reviewed official source did not announce an exact application date.",
        "官方来源核查于2026-08-26。所核查的官方来源未公布确切申请日期。"
      ]
    }
  },
  {
    "s": "southwest-university-horticulture-bachelor-chinese",
    "u": "southwest-university",
    "ne": "园艺",
    "nz": "园艺",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "4级200分及以上，成绩须在有效期内；按2027-2028年度中文授课专业目录本专业条款申请。"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2027-01-01",
      "cl": "2027-06-15",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "2027 autumn self-funded applications run from January 1 to June 15, 2027 (official timezone not specified); new students enroll in early September. The major catalogue specifies the 2027-2028 academic year. Language entry requires a valid HSK Level 4 score of 200 or above; 180 only exempts the CSCA specialized Chinese test and does not lower the admission threshold. The arts/science track for the Chinese test is unspecified, while the other three CSCA subjects remain required. Tuition is CNY 20,000 per academic year and the CNY 500 application fee is non-refundable; deadlines of other scholarship rounds do not apply.",
        "2027年秋季自费申请为2027年1月1日至6月15日，官方未明确说明申请时区；新生于9月初入学。专业目录明确标为2027-2028学年度。入学语言要求为有效HSK四级200分及以上；180分仅为CSCA专业中文免考条件，不能用于降低入学门槛。中文测试文理方向未说明，其他三门CSCA科目均保留。学费20000元/学年，报名费500元不退；不使用其他奖学金轮次的截止日。"
      ]
    }
  },
  {
    "s": "southwest-university-landscape-architecture-bachelor-chinese",
    "u": "southwest-university",
    "ne": "风景园林",
    "nz": "风景园林",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "4级200分及以上，成绩须在有效期内；按2027-2028年度中文授课专业目录本专业条款申请。"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2027-01-01",
      "cl": "2027-06-15",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "2027 autumn self-funded applications run from January 1 to June 15, 2027 (official timezone not specified); new students enroll in early September. The major catalogue specifies the 2027-2028 academic year. Language entry requires a valid HSK Level 4 score of 200 or above; 180 only exempts the CSCA specialized Chinese test and does not lower the admission threshold. The arts/science track for the Chinese test is unspecified, while the other three CSCA subjects remain required. Tuition is CNY 20,000 per academic year and the CNY 500 application fee is non-refundable; deadlines of other scholarship rounds do not apply.",
        "2027年秋季自费申请为2027年1月1日至6月15日，官方未明确说明申请时区；新生于9月初入学。专业目录明确标为2027-2028学年度。入学语言要求为有效HSK四级200分及以上；180分仅为CSCA专业中文免考条件，不能用于降低入学门槛。中文测试文理方向未说明，其他三门CSCA科目均保留。学费20000元/学年，报名费500元不退；不使用其他奖学金轮次的截止日。"
      ]
    }
  },
  {
    "s": "southwest-university-landscape-gardening-bachelor-chinese",
    "u": "southwest-university",
    "ne": "园林",
    "nz": "园林",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "4级200分及以上，成绩须在有效期内；按2027-2028年度中文授课专业目录本专业条款申请。"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2027-01-01",
      "cl": "2027-06-15",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "2027 autumn self-funded applications run from January 1 to June 15, 2027 (official timezone not specified); new students enroll in early September. The major catalogue specifies the 2027-2028 academic year. Language entry requires a valid HSK Level 4 score of 200 or above; 180 only exempts the CSCA specialized Chinese test and does not lower the admission threshold. The arts/science track for the Chinese test is unspecified, while the other three CSCA subjects remain required. Tuition is CNY 20,000 per academic year and the CNY 500 application fee is non-refundable; deadlines of other scholarship rounds do not apply.",
        "2027年秋季自费申请为2027年1月1日至6月15日，官方未明确说明申请时区；新生于9月初入学。专业目录明确标为2027-2028学年度。入学语言要求为有效HSK四级200分及以上；180分仅为CSCA专业中文免考条件，不能用于降低入学门槛。中文测试文理方向未说明，其他三门CSCA科目均保留。学费20000元/学年，报名费500元不退；不使用其他奖学金轮次的截止日。"
      ]
    }
  },
  {
    "s": "southwestern-university-of-finance-and-economics-bachelor-6d780959e44e5f02db08873f",
    "u": "southwestern-university-of-finance-and-economics",
    "ne": "汉语言文学",
    "nz": "汉语言文学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "sufe-applied-statistics-master-chinese",
    "u": "shanghai-university-of-finance-and-economics",
    "ne": "Master of Applied Statistics",
    "nz": "应用统计硕士",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 24,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        25000,
        "semester",
        "confirmed"
      ],
      "fee": 830,
      "note": [
        "2027 general international master’s admission, Chinese-taught, two years full-time and four semesters, with enrollment in September 2027. Tuition is the stated per-semester rate, subject to the university’s published annual rates. The CNY830 application fee is non-refundable; current SUFE students graduating in the admission year are exempt upon supplying the required campus-card/enrollment evidence. The Chinese qualification source states a bachelor’s degree; the English source adds “or its equivalent”. The common bachelor-degree/expected-graduation requirement is retained; equivalency cases require SUFE confirmation, with no automatic eligibility decision. Age is 18–45 inclusive; no age-calculation date is given. Acceptance confirmation is separately due 20 June 2027, and tuition payment by 15 July 2027 at 23:59 Beijing time; neither is the application deadline. Scholarship and self-funded applications share the same system, but scholarship conditions and deadlines are separately governed and are not imported into this general admission scope. All dates are Beijing time.",
        "2027年来华留学生硕士通用招生，中文授课，两年全日制、共四学期，2027年9月入学。学费按官方每学期标准记录，并以学校当年公布标准为准。报名费830元且不予退还；本校应届毕业生凭校园卡照片及学习证明免报名费。中文学历要求为已取得学士学位，英文另列“or its equivalent”；保留共同可确认的学士学位或预计毕业要求，同等资格个案须由上财确认，不自动判断资格。年龄18–45周岁均含，未指定计龄日期。确认就读另于2027年6月20日前完成，学费另于2027年7月15日23:59（北京时间）前缴纳，均不替代申请截止日。奖学金与自费共用报名系统，但奖学金条件及截止日期另定，本通用申请范围不移植其规则。全部日期均为北京时间。"
      ]
    }
  },
  {
    "s": "sufe-international-chinese-education-master-chinese",
    "u": "shanghai-university-of-finance-and-economics",
    "ne": "Master of International Chinese Education",
    "nz": "国际中文教育硕士",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "m": 24,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-23",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        25000,
        "semester",
        "confirmed"
      ],
      "fee": 830,
      "note": [
        "2027 general international master’s admission, Chinese-taught, two years full-time and four semesters, with enrollment in September 2027. Tuition is the stated per-semester rate, subject to the university’s published annual rates. The CNY830 application fee is non-refundable; current SUFE students graduating in the admission year are exempt upon supplying the required campus-card/enrollment evidence. The Chinese qualification source states a bachelor’s degree; the English source adds “or its equivalent”. The common bachelor-degree/expected-graduation requirement is retained; equivalency cases require SUFE confirmation, with no automatic eligibility decision. Age is 18–45 inclusive; no age-calculation date is given. Acceptance confirmation is separately due 20 June 2027, and tuition payment by 15 July 2027 at 23:59 Beijing time; neither is the application deadline. Scholarship and self-funded applications share the same system, but scholarship conditions and deadlines are separately governed and are not imported into this general admission scope. All dates are Beijing time.",
        "2027年来华留学生硕士通用招生，中文授课，两年全日制、共四学期，2027年9月入学。学费按官方每学期标准记录，并以学校当年公布标准为准。报名费830元且不予退还；本校应届毕业生凭校园卡照片及学习证明免报名费。中文学历要求为已取得学士学位，英文另列“or its equivalent”；保留共同可确认的学士学位或预计毕业要求，同等资格个案须由上财确认，不自动判断资格。年龄18–45周岁均含，未指定计龄日期。确认就读另于2027年6月20日前完成，学费另于2027年7月15日23:59（北京时间）前缴纳，均不替代申请截止日。奖学金与自费共用报名系统，但奖学金条件及截止日期另定，本通用申请范围不移植其规则。全部日期均为北京时间。"
      ]
    }
  },
  {
    "s": "tianjin-normal-university-bachelor-3fb4f397b6f029b58efa50e6",
    "u": "tianjin-normal-university",
    "ne": "汉语国际教育",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "tianjin-university-of-traditional-chinese-medicine-traditional-chinese-m",
    "u": "tianjin-university-of-traditional-chinese-medicine",
    "ne": "Traditional Chinese Medicine",
    "nz": "中医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-27",
      "fee": 500
    }
  },
  {
    "s": "tjfsu-modern-educational-technology-master-chinese",
    "u": "tianjin-foreign-studies-university",
    "ne": "Modern Educational Technology",
    "nz": "现代教育技术",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-12-03",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-12-03",
      "cl": "2027-06-30",
      "tu": [
        19400,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "Official 2027 self-funded master admission, September 2027 intake, deadline 30 June 2027. The initial application calendar opening is not published in these reviewed sources; only the deadline is confirmed; current opening is not confirmed. Three selected programmes are English-taught; Diplomacy and Modern Educational Technology are Chinese-taught. Source boundaries require university confirmation: October 2026 dedicated master guides say under 35 / 35周岁以下, while the November 2026 handbook master row says ≤35; a person exactly 35 must not be automatically accepted or rejected. No age-reference date or date-of-birth cutoff is invented. October guides accept two professor or associate-professor recommendation letters, while the handbook says two professor letters; confirm associate-professor-only cases. Chinese bank wording is 4万元人民币以上, while English says more than 40,000 RMB; a balance of exactly CNY 40,000 requires confirmation, without declaring a unified inclusive threshold. These conditions require individual university confirmation. Tuition is CNY 19,400 per academic year, excluding textbooks; application fee CNY 500, insurance 800/year, mandatory on-campus double-room housing 50/day; all listed fees are non-refundable once paid. The source prints an HTTP application address; an archived anonymous standard-TLS observation confirms the same delegated host/path over HTTPS. No authenticated programme menu, submitted application or account access was inspected. October guides require written tests and interview after materials review; the handbook’s shorter process summary does not explicitly waive them. The handbook’s 31 December 2027 deadline / March 2028 intake belongs only to scholars, not this master round. Undergraduate-only CSCA and other teaching-language conditions are not transferred. General language proof allows the stated equivalent-English certificate; no native-language, prior-MOI, job-language exemption or English-score validity period is invented. English names in the November handbook are used; October English translations differ for English Language and Literature and Discipline Teaching (English), with the same Chinese name, school, language and duration independently matched.",
        "官方2027年自费硕士招生，2027年9月入学，申请截止日期为2027年6月30日。所核查来源未公布具体开放起始日，仅确认截止日期，当前是否已开放未予确认。所选三个专业为英文授课；外交学与现代教育技术为中文授课。来源口径差异须向学校核实：2026年10月硕士专门简章写明35周岁以下（under 35），而2026年11月手册硕士栏写明≤35；年满35周岁者不应被自动视为符合或不符合，未推定年龄基准日或出生日期截止线。10月简章接受两位教授或副教授推荐信，而手册写明两位教授推荐信，仅持副教授推荐信的情况须向学校确认。银行存款证明中文表述为4万元人民币以上，英文为more than 40,000 RMB，恰好4万元的情况须确认，未作统一含本数口径推断。学费每学年19,400元（不含教材费），报名费500元，保险800元/年，校内双人间住宿费50元/天（须住校），所列费用一经缴纳概不退还。来源印有HTTP申请地址，归档匿名标准TLS观测确认同一委托主机/路径支持HTTPS；未登录检查受限项目菜单或提交界面。10月简章要求材料审核后参加笔试和面试，手册中较简略的流程说明未明确免除该环节。手册所列2027年12月31日截止/2028年3月入学仅适用于进修生，不适用于本硕士批次。仅限本科的CSCA及其他授课语种条件不予套用。通用语言证明认可所述同等英语水平证书，未推定母语、前置英文授课、工作语言豁免或成绩有效期。专业英文名称采用11月手册版本（10月版中英语语言文学与学科教学（英语）译法不同，已通过同一中文名称、学院、语种和学制独立核对匹配）。"
      ]
    }
  },
  {
    "s": "tjnu-iclt-one-semester-spring-2027",
    "u": "tianjin-normal-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "HSK",
        "Level 3, 180"
      ],
      [
        "other",
        "HSKK required"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "cl": "2026-10-31",
      "note": [
        "One-semester international Chinese-language study. Apply through the central scholarship portal. The school guide does not state the list-price tuition, application fee or teaching language.",
        "一学期国际中文研修。通过奖学金中央系统申请；学校简章未公布标价学费、申请费和授课语言。"
      ]
    }
  },
  {
    "s": "tju-doctorate-108587",
    "u": "tianjin-university",
    "ne": "Material Process Engineering",
    "nz": "材料加工工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108588",
    "u": "tianjin-university",
    "ne": "Material Science",
    "nz": "材料学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108589",
    "u": "tianjin-university",
    "ne": "Polymer Materials Science and Engineering",
    "nz": "高分子材料科学与工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108593",
    "u": "tianjin-university",
    "ne": "Materials Physics and Chemistry",
    "nz": "材料物理与化学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108617",
    "u": "tianjin-university",
    "ne": "Business Administration",
    "nz": "工商管理学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108618",
    "u": "tianjin-university",
    "ne": "Public Management",
    "nz": "公共管理学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108619",
    "u": "tianjin-university",
    "ne": "Management Science and Engineering",
    "nz": "管理科学与工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108620",
    "u": "tianjin-university",
    "ne": "System Engineering",
    "nz": "系统工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108649",
    "u": "tianjin-university",
    "ne": "Environmental Science",
    "nz": "环境科学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108651",
    "u": "tianjin-university",
    "ne": "Heat Supply, Gas Supply, Ventilation and Air-conditioner Engineering",
    "nz": "供热、供燃气、通风及空调工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108653",
    "u": "tianjin-university",
    "ne": "Environmental Engineering",
    "nz": "环境工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108686",
    "u": "tianjin-university",
    "ne": "Architecture",
    "nz": "建筑学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        39000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108688",
    "u": "tianjin-university",
    "ne": "Urban and Rural Planning",
    "nz": "城乡规划学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        39000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108691",
    "u": "tianjin-university",
    "ne": "Landscape Architecture",
    "nz": "风景园林",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        39000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108721",
    "u": "tianjin-university",
    "ne": "Geotechnical Mechanics and Engineering",
    "nz": "岩土力学与工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108722",
    "u": "tianjin-university",
    "ne": "Ocean and Naval Structure Engineering",
    "nz": "船舶与海洋工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108723",
    "u": "tianjin-university",
    "ne": "Natural Calamities Prevention and Protection Engineering",
    "nz": "防灾减灾工程及防护工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108724",
    "u": "tianjin-university",
    "ne": "Renewable Energy Construction Engineering",
    "nz": "新能源建设工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108725",
    "u": "tianjin-university",
    "ne": "Marine Resources and Environment",
    "nz": "海洋资源与环境",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108726",
    "u": "tianjin-university",
    "ne": "Structural Engineering",
    "nz": "结构工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108727",
    "u": "tianjin-university",
    "ne": "Bridge and Tunnel Engineering",
    "nz": "桥梁与隧道工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108728",
    "u": "tianjin-university",
    "ne": "Hydraulic Engineering",
    "nz": "水利工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108729",
    "u": "tianjin-university",
    "ne": "Geotechnical Engineering",
    "nz": "岩土工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108730",
    "u": "tianjin-university",
    "ne": "Civil Engineering",
    "nz": "土木工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108783",
    "u": "tianjin-university",
    "ne": "Industrial Catalysis",
    "nz": "工业催化",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108784",
    "u": "tianjin-university",
    "ne": "Chemical Engineering",
    "nz": "化学工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108785",
    "u": "tianjin-university",
    "ne": "Applied Chemistry",
    "nz": "应用化学（精细化工方向）",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108786",
    "u": "tianjin-university",
    "ne": "Applied Chemistry",
    "nz": "应用化学（电化学方向）",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108787",
    "u": "tianjin-university",
    "ne": "Chemical Technology",
    "nz": "化学工艺",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108788",
    "u": "tianjin-university",
    "ne": "Chemical Energy Industry",
    "nz": "能源化工",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108789",
    "u": "tianjin-university",
    "ne": "Polymer Materials Engineering",
    "nz": "高分子材料工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108790",
    "u": "tianjin-university",
    "ne": "Chemical Process Machinery",
    "nz": "化工过程机械",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108807",
    "u": "tianjin-university",
    "ne": "Doctor of Philosophy in Laws",
    "nz": "法学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108814",
    "u": "tianjin-university",
    "ne": "Physics",
    "nz": "物理学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108815",
    "u": "tianjin-university",
    "ne": "Chemistry",
    "nz": "化学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108816",
    "u": "tianjin-university",
    "ne": "Biophysics",
    "nz": "生物物理学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108826",
    "u": "tianjin-university",
    "ne": "Mathematics",
    "nz": "数学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108839",
    "u": "tianjin-university",
    "ne": "Country and Region Studies",
    "nz": "区域国别学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108846",
    "u": "tianjin-university",
    "ne": "Biomedical Engineering",
    "nz": "生物医学工程（医）",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108847",
    "u": "tianjin-university",
    "ne": "Intelligent Medical Engineering",
    "nz": "智能医学工程（工）",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108848",
    "u": "tianjin-university",
    "ne": "Biomedical Engineering",
    "nz": "生物医学工程（工）",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108871",
    "u": "tianjin-university",
    "ne": "Synthetic Biology",
    "nz": "合成生物学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-doctorate-108872",
    "u": "tianjin-university",
    "ne": "Biological Engineering",
    "nz": "生物工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者或硕士阶段使用汉语教学的申请者，经我校认定，可免除提供HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        38000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid upon admission; CSC recipients are exempt). Tuition figures are for reference only; final tuition is subject to the official Admission Notice. 2. TJU autumn registration is usually in late August or early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/academic year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请）\n1.报名费：500元（录取后缴纳，中国政府奖学金获得者无需缴纳）；\n此学费标准仅供参考，具体学费标准以正式录取通知书为准。\n2.天津大学秋季注册时间通常在8月底或9月初。新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/学年；"
      ]
    }
  },
  {
    "s": "tju-master-03e0a1f258cc",
    "u": "tianjin-university",
    "ne": "Country and Region Studies",
    "nz": "区域国别学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-05f901f0fbc2",
    "u": "tianjin-university",
    "ne": "Disaster and Emergency Medicine",
    "nz": "救援医学（工）",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-081e9a244fb1",
    "u": "tianjin-university",
    "ne": "Landscape Architecture",
    "nz": "风景园林",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        31000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-0d7adcca7313",
    "u": "tianjin-university",
    "ne": "Master of Laws",
    "nz": "法律（法学）",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-124a877bbe48",
    "u": "tianjin-university",
    "ne": "Food Science and Engineering",
    "nz": "食品科学与工程",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-13bf6fc56309",
    "u": "tianjin-university",
    "ne": "Biological Engineering",
    "nz": "生物工程",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-142098e26777",
    "u": "tianjin-university",
    "ne": "Chemistry",
    "nz": "化学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-15ff88b713d9",
    "u": "tianjin-university",
    "ne": "Applied Economics",
    "nz": "应用经济学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-177ee5f380ba",
    "u": "tianjin-university",
    "ne": "Material Process Engineering",
    "nz": "材料加工工程",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "lr": [
      [
        "HSK",
        "HSK五级180分（含）以上。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "General self-funded 2027 master admission: 30 September 2026–31 May 2027. The same guide explicitly describes autumn registration, normally in late August or early September; the exact registration date is set by the admission notice. Tuition is a reference rate, subject to the admission notice. Age is unresolved at 35: Chinese says no older than 35 while English says under 35; age is not treated as a confirmed eligibility threshold. The Chinese HSK-exemption text requires university recognition of native Chinese or a university-issued undergraduate Chinese-instruction certificate; English summarises native Chinese and Chinese-medium undergraduate exemptions. Exemption eligibility requires TJU confirmation and is not treated as automatic. Research-plan length is stated as at least 1000字 in Chinese and at least 1000 words in English; no cross-language conversion or hard word-count match is made. No English-MBA GPA, work-experience, special English score or architecture portfolio rule is applied to these five ordinary Chinese-taught programmes. Scholarship application periods are separate. All listed fees are non-refundable once paid.",
        "2027年一般自费硕士申请期为2026年9月30日至2027年5月31日。同年指南明确秋季注册，通常为8月底至9月初，具体报到日以录取通知为准。学费为参考标准，以录取通知书为准。年龄35岁边界待核：中文为“不超过35周岁”，英文为“under the age of 35”，不作为已确认的资格门槛。中文HSK豁免涉及母语汉语者须经学校认定、或学校出具本科阶段中文授课证明；英文简述母语汉语及本科中文授课豁免，实际适用须向校方确认，不认定自动豁免。研究计划中文为“不少于1000字”，英文为“1000 words at least”，不换算字数与英文词数，也不作确定的词数匹配。不套用英语MBA的GPA、工作经验、特殊英语分数或建筑专业作品集要求；奖学金申请期另查对应指南。各项费用按指南一经缴纳不予退还。"
      ]
    }
  },
  {
    "s": "tju-master-1ce153d0934f",
    "u": "tianjin-university",
    "ne": "Electronic Information",
    "nz": "电子信息",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-1d965bf2a615",
    "u": "tianjin-university",
    "ne": "Management Science and Engineering",
    "nz": "管理科学与工程",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-315f808cfca4",
    "u": "tianjin-university",
    "ne": "Marine Science",
    "nz": "海洋科学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-3ada420e9958",
    "u": "tianjin-university",
    "ne": "Chemical Technology",
    "nz": "化学工艺",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-09-30",
      "cl": "2027-05-31",
      "tu": [
        30000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "Application period: September 30, 2026 to May 31, 2027 (CSC Type B applicants must wait for TJU’s 2027 scholarship guide before applying). 1. Application fee: CNY 500 (paid online upon admission; CSC recipients are exempt). Note: Tuition figures are for reference only; tuition and scholarships are subject to the TJU Admission Notice. 2. TJU autumn registration is usually in late August to early September; new students must bring the original required degree certificate and an original degree verification report from the issuing institution or accreditation agency for eligibility check (ineligible entrants will be disqualified). This notice reflects the self-funded/regular window; CSC Type B awaits the 2027 scholarship guide. 3. Accidental injury and hospitalization medical insurance: CNY 800/year.",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  }
]

export const PROGRAM_DETAIL_SHARD_26: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
