import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 14 (60 programmes): uncovered official programmes at
 * universities whose slug starts with a-f, sorted ascending by programme slug.
 *
 * Strictly grounded in content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json; missing course lists, deadlines
 * and fees are never invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })
type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Cycle = { ay: string; st: string; ds: string; it: string; va: string; op?: string; cl?: string; tu?: [number, string, string]; fee?: number; note?: [string, string] }
type Fact = { s: string; u: string; ne: string; nz?: string; d: Degree; c: string; l: string; m?: number; dt?: string; a?: boolean; v: string; ps: string; va: string; lr?: [string, string][]; cy?: Cycle }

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
  'HSK::Level4, total score180 or above; valid CSCA results are separately required.': t('HSK Level 4, total score 180 or above; valid CSCA results are separately required.', 'HSK四级总分180分及以上；须另行提供有效的CSCA成绩。'),
  'HSK::TCSOL: HSK Level 4 total 180 or above; other majors: HSK Level 5 total 180 or above. Applicants with prior/current academic qualifications taught in Chinese are exempt from submitting HSK score reports.': t('TCSOL: HSK Level 4 total 180 or above; other majors: HSK Level 5 total 180 or above (exempt if prior/current academic qualification is taught in Chinese).', '国际中文教育方向须HSK四级总分180分及以上，其他专业须HSK五级总分180分及以上；前置或现读学历为中文授课者可免交HSK成绩报告。'),
  'HSK::Level 3, 180': t('HSK Level 3, score 180', 'HSK三级180分'),
  'HSK::HSK五级及以上，成绩不低于180分；须提交有效期两年内的成绩报告。': t('HSK Level 5 or above with a score of at least 180; a score report valid within two years is required.', 'HSK五级及以上，成绩不低于180分；须提交有效期两年内的成绩报告。'),
  'other::BFSU School of Chinese Language and Literature entrance examination': t('BFSU School of Chinese Language and Literature entrance examination', '北京外国语大学中国语言文学学院入学考试'),
  'other::HSKK required': t('HSKK required', '须提供HSKK成绩'),
}
const DT_TEXT: Record<string, LocalizedText> = { 'one semester or one academic year': t('one semester or one academic year', '一学期或一学年') }
const NOTE_ZH_TO_EN: Record<string, string> = {
  '本条仅适用于2027年中文授课本科项目。正式录取日期：2027年7月；入学日期：2027年9月，具体日期以录取通知书为准。CSCA最低分数未在所核验文件中公布。来源仅声明2027年，未将其改写为2027–2028学年。费用未在本轮核心字段中发布。': 'Applies to 2027 Chinese-taught bachelor programmes only. Official admission date: July 2027; enrolment: September 2027 (exact dates per Admission Notice). Minimum CSCA score and fees are not published in the verified core fields; the source specifies 2027 only without rewriting it as 2027-2028.',
}
const INTAKE: Record<string, LocalizedText> = { autumn: t('autumn', '秋季'), spring: t('spring', '春季'), other: t('other-intake', '其他') }
const PERIOD: Record<string, LocalizedText> = { program: t('for the whole programme', '全项目合计'), semester: t('per semester', '每学期'), 'academic-year': t('per academic year', '每学年'), month: t('per month', '每月'), other: t('(billing period not stated)', '（计费周期未载明）') }
const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
const durNoun = (m: number): LocalizedText => (m % 12 === 0 ? t(m + ' months (' + m / 12 + (m === 12 ? ' year)' : ' years)'), m + '个月（' + m / 12 + '年）') : t(m + ' months', m + '个月'))
function cycleText(c?: Cycle): LocalizedText {
  if (!c) return t('No admission-cycle row exists for this programme in the verified record yet, so no application window, tuition or application fee is shown here.', '已核实记录中尚无本项目的招生批次数据，因此本页不显示申请时间、学费或申请费。')
  const it = INTAKE[c.it] ?? INTAKE.other; const ayZh = c.ay.includes('-') ? c.ay + '学年' : c.ay + '年'
  let en = c.ds === 'published' ? (c.op && c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official window from ' + c.op + ' to ' + c.cl + '.' : c.cl ? 'The ' + c.ay + ' ' + it.en + ' cycle records an official application deadline of ' + c.cl + '.' : 'The ' + c.ay + ' ' + it.en + ' cycle records a published official intake.') : c.ds === 'previous-cycle-reference' ? 'Only a previous-cycle (' + c.ay + ') reference is on record; treat it as historical rather than dates for the next intake.' : c.ds === 'rolling' ? 'The ' + c.ay + ' ' + it.en + ' cycle is recorded as rolling admission.' : 'The ' + c.ay + ' ' + it.en + ' cycle in the record has no published application dates yet.'
  let zh = c.ds === 'published' ? (c.op && c.cl ? '本页' + ayZh + it.zh + '批次记录了官方申请窗口：' + c.op + '至' + c.cl + '。' : c.cl ? '本页' + ayZh + it.zh + '批次记录的官方申请截止日期为' + c.cl + '。' : '本页' + ayZh + it.zh + '批次为已公布官方招生批次。') : c.ds === 'previous-cycle-reference' ? '记录中仅有往届（' + ayZh + '）参考信息，应视为历史资料，而非下一届的申请日期。' : c.ds === 'rolling' ? ayZh + it.zh + '批次记录为滚动录取。' : '记录中' + ayZh + it.zh + '批次尚未公布申请日期。'
  en += c.st === 'verified' ? ' That cycle row was verified on ' + c.va + '.' : c.st === 'stale' ? ' That cycle row was last checked on ' + c.va + ' and is flagged for re-verification.' : ' That cycle row is a draft placeholder.'
  zh += c.st === 'verified' ? '该批次数据核实于' + c.va + '。' : c.st === 'stale' ? '该批次数据最后核对于' + c.va + '（已标记待复核）。' : '该批次数据为草稿占位。'
  if (c.tu) { const [n, per, ts] = c.tu; const p = PERIOD[per] ?? PERIOD.other; en += ' Tuition on record: CNY ' + fmt(n) + ' ' + p.en + ' (' + (ts === 'confirmed' ? 'marked confirmed' : 'reference figure') + ').'; zh += '记录学费：' + p.zh + fmt(n) + '元（' + (ts === 'confirmed' ? '已确认' : '参考标准') + '）。' }
  if (c.fee != null) { en += ' Application fee on record: CNY ' + fmt(c.fee) + '.'; zh += '记录申请费：' + fmt(c.fee) + '元。' }
  return t(en, zh)
}
const LANG_META: Record<string, { label: LocalizedText; policy: LocalizedText; key: LocalizedText }> = {
  E: { label: t('English', '英文'), policy: t('Catalogue teaching language: English.', '目录标注授课语言：英文。'), key: t('English-proficiency', '英语水平') },
  C: { label: t('Chinese', '中文'), policy: t('Catalogue teaching language: Chinese.', '目录标注授课语言：中文。'), key: t('HSK', 'HSK') },
  EC: { label: t('English and Chinese', '英文和中文'), policy: t('Catalogue teaching languages: English and Chinese; the record does not say which courses use which language.', '目录标注授课语言：英文和中文；记录未说明哪些课程使用哪种语言。'), key: t('language-test', '语言考试') },
  TBC: { label: t('to be confirmed', '待确认'), policy: t('Catalogue teaching language is marked as to be confirmed; verify the medium of instruction on the official page.', '目录标注授课语言为待确认；请以官方页面为准。'), key: t('language-test', '语言考试') },
  U: { label: t('not stated in the verified record', '已核实记录未载明'), policy: t('Teaching language is not stated in the verified catalogue record; check the official page for the medium of instruction.', '已核实目录记录未载明授课语言；具体授课语种请以官方页面为准。'), key: t('language-test', '语言考试') },
}
function build(f: Fact): ProgramDetails {
  const u = UNIS[f.u]; const deg = DEGREE[f.d]; const disc = DISC[f.c] ?? DISC.other; const lm = LANG_META[f.l] ?? LANG_META.U
  const durAdj = f.m != null ? (f.m % 12 === 0 ? t(f.m + '-month (' + f.m / 12 + '-year)', f.m + '个月（' + f.m / 12 + '年）') : t(f.m + '-month', f.m + '个月')) : null
  const dur = f.m != null ? durNoun(f.m) : f.dt ? (DT_TEXT[f.dt] ?? t(f.dt, f.dt)) : null; const cy = cycleText(f.cy)
  const locEn = u.ce ? u.en + ' (' + u.ce + ')' : u.en; const locZh = u.cz ? u.zh + '（' + u.cz + '）' : u.zh
  const ovEn = f.ne + ' is a ' + (durAdj ? durAdj.en + ' ' : '') + deg.tag.en + ' programme offered by ' + locEn + '. Catalogue teaching language: ' + lm.label.en + '; discipline: ' + disc.en + '. ' + (dur ? (durAdj ? '' : 'Recorded duration: ' + dur.en + '. ') : 'Standard duration is not stated in the verified record; confirm on the official page. ') + cy.en + ' (Programme record status: ' + f.ps + ', checked ' + f.va + '.)'
  const ovZh = (f.nz ?? f.ne) + '是' + locZh + '开设的' + (durAdj ? durAdj.zh : '') + deg.tag.zh + '项目。目录标注授课语言：' + lm.label.zh + '；学科归类为' + disc.zh + '。' + (dur ? (durAdj ? '' : '记录学制：' + dur.zh + '。') : '已核实记录未载明标准学制，请以官方页面为准。') + cy.zh + '（项目记录状态：' + f.ps + '，核验于' + f.va + '。）'
  const lrItems = f.lr?.length ? f.lr.map(([k, v]) => LR_TEXT[k + '::' + v] ?? t(k + ' ' + v, k + ' ' + v)) : null
  const lrEn = lrItems ? ' Language benchmark(s) on record: ' + lrItems.map((i) => i.en).join('; ') + '.' + (lrItems.length > 1 ? ' Listed together without stating whether they are alternatives; the university’s notice decides.' : '') : ' No ' + lm.key.en + ' threshold is recorded; confirm accepted tests and scores on the official page.'
  const lrZh = lrItems ? '记录中的语言要求：' + lrItems.map((i) => i.zh).join('；') + '。' + (lrItems.length > 1 ? '记录并列列出，未说明是否为任选其一，以学校招生简章为准。' : '') : '本项目记录中未载明' + lm.key.zh + '门槛；认可的考试及分数请以官方页面为准。'
  const mats: LocalizedText[] = [f.a ? t('Apply through the official application link recorded for this programme and avoid unofficial agents or look-alike sites.', '请通过本项目记录的官方申请链接提交申请，避免使用非官方中介或仿冒网站。') : t('No dedicated application link is recorded for this programme; use the university’s official international admissions page.', '本项目未记录专属申请链接；请使用学校官方国际学生招生页面。'), t('The verified record does not list required documents; use the official programme page linked from this listing for the full checklist.', '已核实记录未列明所需材料；完整清单请以本页链接的官方专业页面为准。')]
  if (f.cy?.note) { const [ne, nz] = f.cy.note; const enNote = ne || NOTE_ZH_TO_EN[nz] || nz; const zhNote = nz || ne; if (enNote || zhNote) mats.push(t('Note from the admission-cycle record: ' + enNote, '招生批次记录中的说明：' + zhNote)) }
  return {
    faculty: t(u.en + ' (the specific school or department is not named in the verified record)', u.zh + '（已核实记录未注明具体学院或系所）'),
    overview: t(ovEn, ovZh), qualification: deg.qual, studyMode: 'full-time',
    languagePolicy: t(lm.policy.en + lrEn, lm.policy.zh + lrZh),
    curriculumHighlights: [t('Catalogue discipline classification: ' + disc.en + '.', '目录学科归类：' + disc.zh + '。'), dur ? t('Standard duration on record: ' + dur.en + '.', '记录的标准学制：' + dur.zh + '。') : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'), VERIFY[f.v] ?? VERIFY.none, t('The verified catalogue sources do not list individual courses or modules; confirm the syllabus, research directions and supervisor options on the official programme page.', '已核实的目录资料未逐门列出课程或模块；课程大纲、研究方向及导师安排请以学校官方专业页面为准。')],
    eligibility: [...(deg.prior ? [deg.prior] : []), t('Nationality, age, health, financial and prior-qualification rules are set by the university’s own notice; none of them are reproduced in the verified record for this programme.', '国籍、年龄、健康、经济能力及前置学历等具体规则由学校招生简章规定；已核实记录未转载本项目的这些条件。'), ...(f.d === 'master' || f.d === 'doctorate' ? [t('Research-degree applications commonly involve a study plan and referee letters, but this programme’s exact list is not in the record.', '研究型学位申请通常涉及学习/研究计划和推荐信，但本项目的具体清单未载入记录。')] : [])],
    applicationMaterials: mats,
  }
}

const UNIS: Record<string, { en: string; zh: string; ce: string; cz: string }> = {
  "anhui-university": {
    "en": "Anhui University",
    "zh": "安徽大学",
    "ce": "Hefei",
    "cz": "合肥"
  },
  "beihang-university": {
    "en": "Beihang University",
    "zh": "北京航空航天大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-foreign-studies-university": {
    "en": "Beijing Foreign Studies University",
    "zh": "北京外国语大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-forestry-university": {
    "en": "Beijing Forestry University",
    "zh": "北京林业大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-institute-of-technology": {
    "en": "Beijing Institute of Technology",
    "zh": "北京理工大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-jiaotong-university": {
    "en": "Beijing Jiaotong University",
    "zh": "北京交通大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-language-and-culture-university": {
    "en": "Beijing Language and Culture University",
    "zh": "北京语言大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-normal-university": {
    "en": "Beijing Normal University",
    "zh": "北京师范大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-sport-university": {
    "en": "Beijing Sport University",
    "zh": "北京体育大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-technology-and-business-university": {
    "en": "Beijing Technology and Business University",
    "zh": "北京工商大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-university-of-chinese-medicine": {
    "en": "Beijing University of Chinese Medicine",
    "zh": "北京中医药大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-university-of-posts-and-telecommunications": {
    "en": "Beijing University of Posts and Telecommunications",
    "zh": "北京邮电大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "beijing-university-of-technology": {
    "en": "Beijing University of Technology",
    "zh": "北京工业大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "central-academy-of-drama": {
    "en": "Central Academy of Drama",
    "zh": "中央戏剧学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "central-china-normal-university": {
    "en": "Central China Normal University",
    "zh": "华中师范大学",
    "ce": "Wuhan",
    "cz": "武汉"
  },
  "central-conservatory-of-music": {
    "en": "Central Conservatory of Music",
    "zh": "中央音乐学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "central-university-of-finance-and-economics": {
    "en": "Central University of Finance and Economics",
    "zh": "中央财经大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "changan-university": {
    "en": "Chang’an University",
    "zh": "长安大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "china-academy-of-art": {
    "en": "China Academy of Art",
    "zh": "中国美术学院",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "china-conservatory-of-music": {
    "en": "China Conservatory of Music",
    "zh": "中国音乐学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "china-foreign-affairs-university": {
    "en": "China Foreign Affairs University",
    "zh": "外交学院",
    "ce": "Beijing",
    "cz": "北京"
  },
  "china-pharmaceutical-university": {
    "en": "China Pharmaceutical University",
    "zh": "中国药科大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "china-university-of-geosciences-beijing": {
    "en": "China University of Geosciences (Beijing)",
    "zh": "中国地质大学（北京）",
    "ce": "Beijing",
    "cz": "北京"
  },
  "china-university-of-geosciences-wuhan": {
    "en": "China University of Geosciences (Wuhan)",
    "zh": "中国地质大学（武汉）",
    "ce": "Wuhan",
    "cz": "武汉"
  },
  "china-university-of-mining-and-technology-beijing": {
    "en": "China University of Mining and Technology-Beijing",
    "zh": "中国矿业大学（北京）",
    "ce": "Beijing",
    "cz": "北京"
  },
  "china-university-of-petroleum-beijing": {
    "en": "China University of Petroleum (Beijing)",
    "zh": "中国石油大学（北京）",
    "ce": "Beijing",
    "cz": "北京"
  },
  "china-university-of-petroleum-east-china": {
    "en": "China University of Petroleum (East China)",
    "zh": "中国石油大学（华东）",
    "ce": "Qingdao",
    "cz": "青岛"
  },
  "communication-university-of-china": {
    "en": "Communication University of China",
    "zh": "中国传媒大学",
    "ce": "Beijing",
    "cz": "北京"
  }
}

const FACTS: Fact[] = [
  {
    "s": "anhui-university-computer-science-and-technology-bachelor",
    "u": "anhui-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25"
  },
  {
    "s": "anhui-university-international-economics-and-trade-bachelor",
    "u": "anhui-university",
    "ne": "International Economics and Trade",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-25"
  },
  {
    "s": "beihang-university-communication-engineering-bachelor",
    "u": "beihang-university",
    "ne": "Communication Engineering",
    "nz": "通信工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "HSK五级及以上，成绩不低于180分；须提交有效期两年内的成绩报告。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2026-11-01",
      "cl": "2027-05-30",
      "note": [
        "",
        "本条仅适用于2027年中文授课本科项目。正式录取日期：2027年7月；入学日期：2027年9月，具体日期以录取通知书为准。CSCA最低分数未在所核验文件中公布。来源仅声明2027年，未将其改写为2027–2028学年。费用未在本轮核心字段中发布。"
      ]
    }
  },
  {
    "s": "beihang-university-computer-science-and-technology-bachelor",
    "u": "beihang-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "lr": [
      [
        "HSK",
        "HSK五级及以上，成绩不低于180分；须提交有效期两年内的成绩报告。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2026-11-01",
      "cl": "2027-05-30",
      "note": [
        "",
        "本条仅适用于2027年中文授课本科项目。正式录取日期：2027年7月；入学日期：2027年9月，具体日期以录取通知书为准。CSCA最低分数未在所核验文件中公布。来源仅声明2027年，未将其改写为2027–2028学年。费用未在本轮核心字段中发布。"
      ]
    }
  },
  {
    "s": "beihang-university-electronic-information-engineering-bachelor",
    "u": "beihang-university",
    "ne": "Electronic Information Engineering",
    "nz": "电子信息工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "HSK五级及以上，成绩不低于180分；须提交有效期两年内的成绩报告。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2026-11-01",
      "cl": "2027-05-30",
      "note": [
        "",
        "本条仅适用于2027年中文授课本科项目。正式录取日期：2027年7月；入学日期：2027年9月，具体日期以录取通知书为准。CSCA最低分数未在所核验文件中公布。来源仅声明2027年，未将其改写为2027–2028学年。费用未在本轮核心字段中发布。"
      ]
    }
  },
  {
    "s": "beihang-university-flight-vehicle-design-and-engineering-bachelor",
    "u": "beihang-university",
    "ne": "Flight Vehicle Design and Engineering",
    "nz": "Flight Vehicle Design and Engineering",
    "d": "bachelor",
    "c": "art-design",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "beihang-university-materials-science-and-engineering-bachelor",
    "u": "beihang-university",
    "ne": "Materials Science and Engineering",
    "nz": "材料科学与工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "lr": [
      [
        "HSK",
        "HSK五级及以上，成绩不低于180分；须提交有效期两年内的成绩报告。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2026-11-01",
      "cl": "2027-05-30",
      "note": [
        "",
        "本条仅适用于2027年中文授课本科项目。正式录取日期：2027年7月；入学日期：2027年9月，具体日期以录取通知书为准。CSCA最低分数未在所核验文件中公布。来源仅声明2027年，未将其改写为2027–2028学年。费用未在本轮核心字段中发布。"
      ]
    }
  },
  {
    "s": "beihang-university-nanomaterials-and-technology-bachelor",
    "u": "beihang-university",
    "ne": "Nanomaterials and Technology",
    "nz": "纳米材料与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "HSK五级及以上，成绩不低于180分；须提交有效期两年内的成绩报告。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "stale",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2026-11-01",
      "cl": "2027-05-30",
      "note": [
        "",
        "本条仅适用于2027年中文授课本科项目。正式录取日期：2027年7月；入学日期：2027年9月，具体日期以录取通知书为准。CSCA最低分数未在所核验文件中公布。来源仅声明2027年，未将其改写为2027–2028学年。费用未在本轮核心字段中发布。"
      ]
    }
  },
  {
    "s": "beijing-foreign-studies-university-bachelor-9379b1e10ed4858d60995693",
    "u": "beijing-foreign-studies-university",
    "ne": "Computer Science & Technology (Language Intelligence)",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-25"
  },
  {
    "s": "beijing-forestry-university-chinese-language-program-language",
    "u": "beijing-forestry-university",
    "ne": "Chinese Language Program",
    "nz": "汉语项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "beijing-institute-of-technology-bachelor-8d419ae2120ddc8d49436198",
    "u": "beijing-institute-of-technology",
    "ne": "Artificial Intelligence",
    "nz": "人工智能",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "beijing-jiaotong-university-chinese-language-program-language",
    "u": "beijing-jiaotong-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修生项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "beijing-jiaotong-university-preparatory-program-for-international-studen",
    "u": "beijing-jiaotong-university",
    "ne": "Preparatory Program for International Students",
    "nz": "留学生预科",
    "d": "foundation",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "beijing-language-and-culture-university-chinese-language-bachelor",
    "u": "beijing-language-and-culture-university",
    "ne": "Chinese Language",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-18",
    "lr": [
      [
        "HSK",
        "Level4, total score180 or above; valid CSCA results are separately required."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-18",
      "cl": "2027-02-01",
      "tu": [
        25800,
        "academic-year",
        "confirmed"
      ],
      "fee": 800,
      "note": [
        "Spring 2027 applications close on 1 February 2027. The catalogue lists March and September entry; exact commencement and registration follow the Admission Notice. The study campus is Hainan or Beijing according to the university’s published training arrangement, with different annual fees. Years 1–2 provide broad-category training, followed by major specialization in years 3–4. Review the assigned study arrangement before accepting an offer. The 2027 catalogue refers applicants to the general application guide for eligibility and materials; closed 2026 dates in that guide are not used. Scholarships and a choice of campus are not guaranteed.",
        "2027年春季报名截止日期为2月1日；目录列明每年3月、9月入学，具体开学及报到时间以录取通知书为准。按学校公布的培养方案在海南或北京校区就读，各校区年学费不同；第1–2年为大类培养，第3–4年进入专业分流。接受录取前请核对学校安排的就读校区。2027目录引导申请人参考通用报名指南的资格和材料要求，该指南中已关闭的2026报名日期未被沿用。奖学金和自行选择校区均无保证。"
      ]
    }
  },
  {
    "s": "beijing-language-and-culture-university-international-foundation-foundation",
    "u": "beijing-language-and-culture-university",
    "ne": "International Foundation Program",
    "nz": "国际预科项目",
    "d": "foundation",
    "c": "chinese-education",
    "l": "TBC",
    "a": true,
    "v": "none",
    "ps": "draft",
    "va": "2026-07-16",
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-16"
    }
  },
  {
    "s": "beijing-language-and-culture-university-master-74be0cdd3e5599bf96b169ee",
    "u": "beijing-language-and-culture-university",
    "ne": "Applied Economics (Master)",
    "nz": "应用经济学(硕士)",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "beijing-language-and-culture-university-teaching-chinese-bachelor",
    "u": "beijing-language-and-culture-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-18",
    "lr": [
      [
        "HSK",
        "Level4, total score180 or above; valid CSCA results are separately required."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-18",
      "cl": "2027-02-01",
      "tu": [
        25800,
        "academic-year",
        "confirmed"
      ],
      "fee": 800,
      "note": [
        "Spring 2027 applications close on 1 February 2027. The catalogue lists March and September entry; exact commencement and registration follow the Admission Notice. The study campus is Hainan or Beijing according to the university’s published training arrangement, with different annual fees. Years 1–2 provide broad-category training, followed by major specialization in years 3–4. Review the assigned study arrangement before accepting an offer. The 2027 catalogue refers applicants to the general application guide for eligibility and materials; closed 2026 dates in that guide are not used. Scholarships and a choice of campus are not guaranteed.",
        "2027年春季报名截止日期为2月1日；目录列明每年3月、9月入学，具体开学及报到时间以录取通知书为准。按学校公布的培养方案在海南或北京校区就读，各校区年学费不同；第1–2年为大类培养，第3–4年进入专业分流。接受录取前请核对学校安排的就读校区。2027目录引导申请人参考通用报名指南的资格和材料要求，该指南中已关闭的2026报名日期未被沿用。奖学金和自行选择校区均无保证。"
      ]
    }
  },
  {
    "s": "beijing-language-and-culture-university-translation-master",
    "u": "beijing-language-and-culture-university",
    "ne": "Translation and Interpreting",
    "nz": "翻译",
    "d": "master",
    "c": "humanities",
    "l": "TBC",
    "a": true,
    "v": "none",
    "ps": "draft",
    "va": "2026-07-16",
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-07-16"
    }
  },
  {
    "s": "beijing-normal-university-chinese-as-a-second-language-bachelor",
    "u": "beijing-normal-university",
    "ne": "Chinese as a Second Language",
    "nz": "Chinese as a Second Language",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "beijing-normal-university-chinese-taught-undergraduate-credit-nondegree",
    "u": "beijing-normal-university",
    "ne": "Chinese-taught Undergraduate Credit Program (General Advanced Studies Student)",
    "nz": "中文授课本科学分项目（普通进修生）",
    "d": "other",
    "c": "other",
    "l": "C",
    "dt": "one semester or one academic year",
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-18",
    "lr": [
      [
        "HSK",
        "TCSOL: HSK Level 4 total 180 or above; other majors: HSK Level 5 total 180 or above. Applicants with prior/current academic qualifications taught in Chinese are exempt from submitting HSK score reports."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-18",
      "op": "2026-10-10",
      "cl": "2026-12-15",
      "tu": [
        11600,
        "semester",
        "confirmed"
      ],
      "fee": 450,
      "note": [
        "The official page body explicitly offers March 2027 entry with applications from 10 October to 15 December 2026. December 20 is only the re-submission deadline when the university requests supplementary materials. The page retains a 2020 publication stamp and a closed autumn 2026 section; neither is rolled forward. Its linked majors catalogue is labelled 2026, so this is the named non-degree credit route, without certifying a new 2027 list of individual majors. Fees vary by subject group and study length; the displayed numeric amount is the Liberal Arts semester rate. No scholarship or admission is promised. The fresh official brochure supplies the HTTPS application URL; the portal was not independently fetched or its login tested in this recovery batch.",
        "官方正文明确2027年3月入学、2026年10月10日至12月15日申请；12月20日仅为学校要求补件后的再次提交期限。页面保留2020发布时间及已关闭的2026秋季条目，均未滚动推算。其专业目录链接仍标2026年，本记录仅确认所述非学历学分项目，不认证新的2027具体专业清单。学费按学科及修读期限区分，数值为文科学期标准。不承诺奖学金或录取。HTTPS申请链接来自本次新抓取的官方简章；本恢复批次未独立抓取门户或验证其登录。"
      ]
    }
  },
  {
    "s": "beijing-normal-university-computer-science-and-technology-bachelor",
    "u": "beijing-normal-university",
    "ne": "Computer Science and Technology",
    "nz": "Computer Science and Technology",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "beijing-normal-university-international-economics-and-trade-bachelor",
    "u": "beijing-normal-university",
    "ne": "International Economics and Trade",
    "nz": "International Economics and Trade",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "beijing-sport-university-master-38ea00e056e2ac8be4832433",
    "u": "beijing-sport-university",
    "ne": "Communication",
    "nz": "传播学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "beijing-sport-university-physical-education-bachelor",
    "u": "beijing-sport-university",
    "ne": "Physical Education",
    "nz": "体育教育",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "beijing-sport-university-sports-training-bachelor",
    "u": "beijing-sport-university",
    "ne": "Sports Training",
    "nz": "运动训练",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "beijing-technology-and-business-university-master-ca26b1f32f4988515580deab",
    "u": "beijing-technology-and-business-university",
    "ne": "Industrial Economics",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "beijing-university-of-chinese-medicine-acupuncture-and-tuina-bachelor",
    "u": "beijing-university-of-chinese-medicine",
    "ne": "Acupuncture and Tuina",
    "nz": "针灸推拿学",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "beijing-university-of-chinese-medicine-traditional-chinese-medicine-bach",
    "u": "beijing-university-of-chinese-medicine",
    "ne": "Traditional Chinese Medicine",
    "nz": "中医学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "beijing-university-of-chinese-medicine-traditional-chinese-orthopedics-a",
    "u": "beijing-university-of-chinese-medicine",
    "ne": "Traditional Chinese Orthopedics and Traumatology",
    "nz": "中医骨伤科学",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "beijing-university-of-posts-and-telecommunications-bachelor-56490bf3037059494e3ad83c",
    "u": "beijing-university-of-posts-and-telecommunications",
    "ne": "Communication Engineering",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "beijing-university-of-technology-bachelor-81ab79132ee5eac6898002d7",
    "u": "beijing-university-of-technology",
    "ne": "Robotic Engineering",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "beijing-university-of-technology-computer-science-and-technology-bachelo",
    "u": "beijing-university-of-technology",
    "ne": "Computer Science and Technology",
    "nz": "Computer Science and Technology",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "beijing-university-of-technology-mechanical-engineering-bachelor",
    "u": "beijing-university-of-technology",
    "ne": "Mechanical Engineering",
    "nz": "Mechanical Engineering",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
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
    "s": "bfsu-general-chinese-training-spring-2027",
    "u": "beijing-foreign-studies-university",
    "ne": "General Chinese Training Program — Spring 2027",
    "nz": "普通汉语进修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 4,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-26",
    "lr": [
      [
        "other",
        "BFSU School of Chinese Language and Literature entrance examination"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-08-26",
      "cl": "2026-12-15",
      "tu": [
        12000,
        "semester",
        "reference"
      ],
      "fee": 800,
      "note": [
        "The official rule is “Spring: December 15, each year”; this 2027 spring cycle applies that published recurring rule. One semester is about 18 weeks; the one-academic-year option costs CNY 24,000. The official page does not state the teaching language. Official-source review 2026-08-26. The deadline shown here is current or upcoming as of the review date. Official route requirements: senior high school diploma or above; pass the SCLL entrance examination.",
        "官方规则为“春季：每年12月15日”；本周期按该公开年度规则对应2027年春季。一学期约18周，一学年选项学费24,000元。官方页面未明确授课语言。"
      ]
    }
  },
  {
    "s": "bfsu-iclt-one-semester-spring-2027",
    "u": "beijing-foreign-studies-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-08-26",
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
      "va": "2026-08-26",
      "cl": "2026-12-30",
      "note": [
        "Source conflict reviewed on 2026-09-16: the BFSU table gives 30 December 2026, whereas the cited CLEC 2026 guide gives 31 October 2026 for March 2027 entry. The BFSU page also conflicts internally on January versus March entry. Deadline and intake details remain unavailable pending official clarification; historical values are retained only for audit.",
        "2026年9月16日复核发现来源冲突：北外表格列2026年12月30日，所引语合中心2026办法对2027年3月入学列2026年10月31日；北外页面还存在1月与3月开学的内部冲突。截止日及入学细节等待官方澄清，旧值仅留作审计。"
      ]
    }
  },
  {
    "s": "blcu-iclt-one-semester-spring-2027",
    "u": "beijing-language-and-culture-university",
    "ne": "International Chinese Language Teachers Scholarship — One-Semester Study (Spring 2027)",
    "nz": "国际中文教师奖学金一学期研修项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "m": 5,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-09-28",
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
      "va": "2026-09-28",
      "op": "2026-03-01",
      "cl": "2026-10-31",
      "note": [
        "Directions: International Chinese Language Education and Chinese Language and Literature. Applicants need a recommending institution. The official guide does not require a second BLCU application system and does not state the teaching language, list-price tuition or application fee. Official-source review 2026-08-26. The deadline shown here is current or upcoming as of the review date. Funding note: full tuition under scholarship. Official route requirements: HSK 3 score 180; HSKK required.",
        "方向：国际中文教育和汉语言文学。申请人须通过推荐机构。官方简章未要求第二个北语报名系统，也未公布授课语言、标价学费和申请费。"
      ]
    }
  },
  {
    "s": "central-academy-of-drama-master-ec4d4ac17fe7a4be384f3bdf",
    "u": "central-academy-of-drama",
    "ne": "Traditional Chinese Opera and Quyi",
    "nz": "戏曲与曲艺",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "central-china-normal-university-general-chinese-language-program-languag",
    "u": "central-china-normal-university",
    "ne": "General Chinese Language Program",
    "nz": "普通汉语进修项目",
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
      "ds": "published",
      "it": "other",
      "va": "2026-07-27",
      "op": "2026-03-01",
      "cl": "2026-08-10"
    }
  },
  {
    "s": "central-china-normal-university-intensive-chinese-foundation-program-fou",
    "u": "central-china-normal-university",
    "ne": "Intensive Chinese (Foundation) Program",
    "nz": "汉语强化（预科）项目",
    "d": "foundation",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "other",
      "va": "2026-07-27",
      "op": "2026-03-01",
      "cl": "2026-08-10"
    }
  },
  {
    "s": "central-conservatory-of-music-music-performance-bachelor",
    "u": "central-conservatory-of-music",
    "ne": "Music Performance",
    "nz": "音乐表演",
    "d": "bachelor",
    "c": "art-design",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "central-conservatory-of-music-musicology-bachelor",
    "u": "central-conservatory-of-music",
    "ne": "Musicology",
    "nz": "音乐学",
    "d": "bachelor",
    "c": "art-design",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "central-university-of-finance-and-economics-bachelor-8dafa4c02998d8d581b81720",
    "u": "central-university-of-finance-and-economics",
    "ne": "Information Management and Information Systems (Data Analytics and Management)",
    "nz": "信息管理与信息系统(数据分析与管理)",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "changan-university-international-chinese-education-master",
    "u": "changan-university",
    "ne": "International Chinese Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-28",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "cl": "2026-10-31"
    }
  },
  {
    "s": "changan-university-self-funded-chinese-language",
    "u": "changan-university",
    "ne": "Self-Funded Chinese Language Program",
    "nz": "自费汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-28"
  },
  {
    "s": "china-academy-of-art-design-master",
    "u": "china-academy-of-art",
    "ne": "Design",
    "nz": "设计学",
    "d": "master",
    "c": "art-design",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "china-academy-of-art-fine-arts-master",
    "u": "china-academy-of-art",
    "ne": "Fine Arts",
    "nz": "美术学",
    "d": "master",
    "c": "art-design",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "china-conservatory-of-music-music-performance-bachelor",
    "u": "china-conservatory-of-music",
    "ne": "Music Performance",
    "nz": "音乐表演",
    "d": "bachelor",
    "c": "art-design",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "china-conservatory-of-music-musicology-bachelor",
    "u": "china-conservatory-of-music",
    "ne": "Musicology",
    "nz": "音乐学",
    "d": "bachelor",
    "c": "art-design",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "china-foreign-affairs-university-diplomacy-bachelor",
    "u": "china-foreign-affairs-university",
    "ne": "Diplomacy",
    "nz": "外交学",
    "d": "bachelor",
    "c": "law-ir",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "china-pharmaceutical-university-clinical-pharmacy-bachelor",
    "u": "china-pharmaceutical-university",
    "ne": "Clinical Pharmacy",
    "nz": "临床药学",
    "d": "bachelor",
    "c": "medicine",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "china-university-of-geosciences-beijing-master-c2158fa6c0b6b420d33ab134",
    "u": "china-university-of-geosciences-beijing",
    "ne": "Physical Education",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "china-university-of-geosciences-wuhan-foundation-346d8c7d32dca64bbe078230",
    "u": "china-university-of-geosciences-wuhan",
    "ne": "2027 CSCA Pre-University Program",
    "d": "foundation",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "china-university-of-geosciences-wuhan-master-29e28a3b598f473b1c858216",
    "u": "china-university-of-geosciences-wuhan",
    "ne": "Law Training Program of Academic Master’s Degree",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "china-university-of-geosciences-wuhan-master-65d7d7827d260a87283c240c",
    "u": "china-university-of-geosciences-wuhan",
    "ne": "Groundwater Science and Engineering",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "china-university-of-mining-and-technology-beijing-master-1b4e41132fe5c00e31a87e3f",
    "u": "china-university-of-mining-and-technology-beijing",
    "ne": "Safety Science and Engineering",
    "nz": "安全科学与工程",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-01"
  },
  {
    "s": "china-university-of-petroleum-beijing-bachelor-4d6ec83c4a843b21dd50c6de",
    "u": "china-university-of-petroleum-beijing",
    "ne": "Chemical Engineering and Technics",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "china-university-of-petroleum-east-china-petroleum-engineering-bachelor",
    "u": "china-university-of-petroleum-east-china",
    "ne": "Petroleum Engineering",
    "nz": "石油工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-08-03",
      "tu": [
        20000,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "china-university-of-petroleum-east-china-resource-exploration-engineerin",
    "u": "china-university-of-petroleum-east-china",
    "ne": "Resource Exploration Engineering",
    "nz": "资源勘查工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "communication-university-of-china-bachelor-f6fd0ebd4f1a50347cdbd210",
    "u": "communication-university-of-china",
    "ne": "Chinese Language and Literature",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "communication-university-of-china-chinese-language-preparatory-program-l",
    "u": "communication-university-of-china",
    "ne": "Chinese Language Preparatory Program",
    "nz": "汉语预科项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "other",
      "va": "2026-07-27",
      "fee": 800
    }
  }
]

export const PROGRAM_DETAIL_SHARD_14: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
