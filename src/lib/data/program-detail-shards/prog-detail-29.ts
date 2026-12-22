import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 29 (139 programmes): final slice (.slice(417)) of the 556
 * uncovered official programmes sorted ascending by programme slug, bringing
 * uncovered official programmes to 0 across all 2,486 official records.
 *
 * Strictly grounded in content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json; missing course lists, deadlines,
 * teaching languages and fees are never invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })
type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Lang = 'C' | 'E' | 'EC' | 'B' | 'TBC' | 'U'
type Cycle = { ay: string; st: string; ds: string; it: string; va: string; op?: string; cl?: string; tu?: [number, string, string]; fee?: number; note?: [string, string] }
type Fact = { s: string; u: string; ne?: string; nz?: string; d: Degree; c: string; l: Lang; m?: number; mx?: number; dt?: [string, string]; a?: boolean; v: string; ps: string; va: string; fac?: [string, string]; lr?: [string, string][]; cy?: Cycle }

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
const LANG_META: Record<Lang, { label: LocalizedText; policy: LocalizedText; key: LocalizedText }> = {
  E: { label: t('English', '英文'), policy: t('Catalogue teaching language: English.', '目录标注授课语言：英文。'), key: t('English-proficiency', '英语水平') },
  C: { label: t('Chinese', '中文'), policy: t('Catalogue teaching language: Chinese.', '目录标注授课语言：中文。'), key: t('HSK', 'HSK') },
  EC: { label: t('English and Chinese', '英文和中文'), policy: t('Catalogue teaching languages: English and Chinese; the record does not say which courses use which language.', '目录标注授课语言：英文和中文；记录未说明哪些课程使用哪种语言。'), key: t('language-test', '语言考试') },
  B: { label: t('bilingual', '双语'), policy: t('Catalogue teaching language: bilingual (specific language pair not stated in the catalogue record).', '目录标注授课语言：双语（目录未列明具体语种组合）。'), key: t('language-test', '语言考试') },
  TBC: { label: t('to be confirmed', '待确认'), policy: t('Catalogue teaching language is marked as to be confirmed; verify the medium of instruction on the official page.', '目录标注授课语言为待确认；请以官方页面为准。'), key: t('language-test', '语言考试') },
  U: { label: t('not specified in the catalogue record', '未载明'), policy: t('Catalogue teaching language: not specified in the verified record.', '目录授课语言：已核实记录未载明。'), key: t('language-test', '语言考试') },
}
const LR_TEXT: Record<string, LocalizedText> = {
  'HSK::Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK.': t('Chinese-medium: HSK Level 5 with 210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK', '中文授课：HSK五级210分及以上；前置学历为中文授课者可提交学校出具的中文授课证明代替HSK'),
  'HSK::Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK.': t('Chinese-medium: HSK Level 4 with 210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK', '中文授课：HSK四级210分及以上；前置学历为中文授课者可提交学校出具的中文授课证明代替HSK'),
  'HSK::Level 6': t('HSK Level 6', 'HSK六级'),
  'HSK::HSK2~3 or equivalent; Chinese-native-language HSK exemption requires XJTU approval.': t('HSK 2-3 or equivalent; Chinese-native-language HSK exemption requires XJTU approval', 'HSK二至三级或同等水平；母语为汉语者申请HSK免试须经西安交通大学批准'),
  'HSK::HSK4 or above or equivalent; Chinese-native-language HSK exemption requires XJTU approval.': t('HSK 4 or above or equivalent; Chinese-native-language HSK exemption requires XJTU approval', 'HSK四级及以上或同等水平；母语为汉语者申请HSK免试须经西安交通大学批准'),
  'HSK::Level 3, 180': t('HSK Level 3, 180', 'HSK三级180分'),
  'other::HSKK required': t('HSKK required', '须提供HSKK成绩'),
  'HSK::Level 3, 180 for language/history/philosophy directions; HSK score required for TCM and Taiji': t('HSK Level 3 (180) for language/history/philosophy directions; HSK score required for TCM and Taiji', '语言、历史、哲学方向须达HSK三级180分；中医与太极方向须提供HSK成绩'),
  'other::HSKK required for language/history/philosophy directions; preferred for TCM and Taiji': t('HSKK required for language/history/philosophy directions; preferred for TCM and Taiji', '语言、历史、哲学方向须提供HSKK成绩；中医与太极方向优先考虑提供HSKK成绩'),
  'HSK::4级，成绩不低于210分。': t('HSK Level 4, score 210 or above', 'HSK四级，成绩不低于210分'),
}
const NOTE_ZH: Record<string, string> = {
  "The Advanced Program starts in February 2027 and lasts 18 weeks. Confirm the exact registration date with XJTU. Tuition is CNY13,800 for the full programme in either Humanities (Business and Social Science) or Science and Engineering. The ordinary International Foundation Program (IFP) requires an average high-school grade of 60%. The separate “1+4” Foundation-Bachelor pathway requires 70% and comprehensive undergraduate review and interview. That pathway's conditional undergraduate admission also requires successful foundation completion, Chinese proficiency equivalent to HSK4 and a qualifying CSCA report. Ordinary IFP students apply for a bachelor programme during foundation study and participate in the undergraduate review; foundation enrollment does not guarantee a bachelor place. The language requirement for this advanced route is HSK2~3 or equivalent. A Chinese-native-language HSK exemption requires XJTU approval. The standard application fee is CNY500. Applicants for the “Five Central Asian Countries” International Student Education and Training Program Scholarship pay CNY800 instead. The application fee is non-refundable regardless of admission outcome; payment becomes available in the system after initial review. Graduating applicants may apply with mock-examination transcripts. The document checklist also requests the original and notarized diploma and entrance-examination transcripts; confirm the required timing and acceptable substitutions with XJTU. Submit a complete, authentic and accurate application online in Chinese or English; paper applications are not accepted. Under-18 applicants need guardian authorization. Classes are small and grouped by intended major and current Chinese proficiency. Study covers general and academic Chinese, core subjects and intercultural skills, with visa, application, scholarship-policy and university-life guidance.": '强化班（Advanced Program）2027年2月开课，学制18周，具体报到日期请向西安交通大学确认。人文经管（文科/商科与社会科学）或理工科全项目学费均为13800元。普通国际预科项目（IFP）要求高中平均成绩达60%；单设的“1+4”预本贯通路径要求达70%并通过本科综合评审及面试，其有条件本科录取还须顺利完成预科学习、汉语水平相当于HSK四级并提交合格CSCA成绩报告。普通IFP学生在预科学习期间另行申请本科项目并参加本科评审，入读预科不保证获得本科名额。本强化班语言要求为HSK二至三级或同等水平，母语为汉语者申请免试须经西安交通大学批准。标准报名费为500元，“中亚五国”国际学生教育培养专项奖学金申请人报名费为800元；无论录取与否报名费均不予退还，初审通过后在系统内缴费。应届毕业生可凭模拟考试成绩单申请；材料清单另列明须提供毕业证书及高考/入学考试成绩单原件与公证件，具体提交时间及可接受的替代材料请向西安交通大学确认。须用中文或英文在线提交完整、真实、准确的申请，不接受纸质申请；未满18周岁须提交监护人授权文件。实行按拟读专业及现有汉语水平分班的小班教学，课程涵盖通用与学术汉语、核心基础课程、跨文化交际能力，并提供签证、升学申请、奖学金政策及校园生活指导。',
  "The Intensive Program starts in April 2027 and lasts 11 weeks. Confirm the exact registration date with XJTU. Tuition is CNY8,800 for the full programme in either Humanities (Business and Social Science) or Science and Engineering. The ordinary International Foundation Program (IFP) requires an average high-school grade of 60%. The separate “1+4” Foundation-Bachelor pathway requires 70% and comprehensive undergraduate review and interview. That pathway's conditional undergraduate admission also requires successful foundation completion, Chinese proficiency equivalent to HSK4 and a qualifying CSCA report. Ordinary IFP students apply for a bachelor programme during foundation study and participate in the undergraduate review; foundation enrollment does not guarantee a bachelor place. The language requirement for this intensive route is HSK4 or above or equivalent. A Chinese-native-language HSK exemption requires XJTU approval. The standard application fee is CNY500. Applicants for the “Five Central Asian Countries” International Student Education and Training Program Scholarship pay CNY800 instead. The application fee is non-refundable regardless of admission outcome; payment becomes available in the system after initial review. Graduating applicants may apply with mock-examination transcripts. The document checklist also requests the original and notarized diploma and entrance-examination transcripts; confirm the required timing and acceptable substitutions with XJTU. Submit a complete, authentic and accurate application online in Chinese or English; paper applications are not accepted. Under-18 applicants need guardian authorization. Classes are small and grouped by intended major and current Chinese proficiency. Study covers general and academic Chinese, core subjects and intercultural skills, with visa, application, scholarship-policy and university-life guidance.": '集训班（Intensive Program）2027年4月开课，学制11周，具体报到日期请向西安交通大学确认。人文经管（文科/商科与社会科学）或理工科全项目学费均为8800元。普通国际预科项目（IFP）要求高中平均成绩达60%；单设的“1+4”预本贯通路径要求达70%并通过本科综合评审及面试，其有条件本科录取还须顺利完成预科学习、汉语水平相当于HSK四级并提交合格CSCA成绩报告。普通IFP学生在预科学习期间另行申请本科项目并参加本科评审，入读预科不保证获得本科名额。本集训班语言要求为HSK四级及以上或同等水平，母语为汉语者申请免试须经西安交通大学批准。标准报名费为500元，“中亚五国”国际学生教育培养专项奖学金申请人报名费为800元；无论录取与否报名费均不予退还，初审通过后在系统内缴费。应届毕业生可凭模拟考试成绩单申请；材料清单另列明须提供毕业证书及高考/入学考试成绩单原件与公证件，具体提交时间及可接受的替代材料请向西安交通大学确认。须用中文或英文在线提交完整、真实、准确的申请，不接受纸质申请；未满18周岁须提交监护人授权文件。实行按拟读专业及现有汉语水平分班的小班教学，课程涵盖通用与学术汉语、核心基础课程、跨文化交际能力，并提供签证、升学申请、奖学金政策及校园生活指导。',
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
  const u = UNIS[f.u]; const deg = DEGREE[f.d]; const disc = DISC[f.c] ?? DISC.other; const lm = LANG_META[f.l]
  const durAdj = f.m != null ? (f.mx && f.mx > f.m ? durNoun(f.m, f.mx) : f.m % 12 === 0 ? t(f.m + '-month (' + f.m / 12 + '-year)', f.m + '个月（' + f.m / 12 + '年）') : t(f.m + '-month', f.m + '个月')) : null
  const dur = f.m != null ? durNoun(f.m, f.mx) : f.dt ? t(f.dt[0], f.dt[1]) : null; const cy = cycleText(f.cy)
  const locEn = u.ce ? u.en + ' (' + u.ce + ')' : u.en; const locZh = u.cz ? u.zh + '（' + u.cz + '）' : u.zh
  const ovEn = (f.ne ?? f.nz ?? f.s) + ' is a ' + (durAdj ? durAdj.en + ' ' : '') + deg.tag.en + ' programme offered by ' + locEn + '. Catalogue teaching language: ' + lm.label.en + '; discipline: ' + disc.en + '. ' + (dur ? (durAdj ? '' : 'Recorded duration: ' + dur.en + '. ') : 'Standard duration is not stated in the verified record; confirm on the official page. ') + cy.en + ' (Programme record status: ' + f.ps + ', checked ' + f.va + '.)'
  const ovZh = (f.nz ?? f.ne ?? f.s) + '是' + locZh + '开设的' + (durAdj ? durAdj.zh : '') + deg.tag.zh + '项目。目录标注授课语言为' + lm.label.zh + '，学科归类为' + disc.zh + '。' + (dur ? (durAdj ? '' : '记录学制：' + dur.zh + '。') : '已核实记录未载明标准学制，请以官方页面为准。') + cy.zh + '（项目记录状态：' + f.ps + '，核验于' + f.va + '。）'
  const lrItems = f.lr?.length ? f.lr.map(([k, v]) => LR_TEXT[k + '::' + v] ?? t(k + ' ' + v, k + ' ' + v)) : null
  const lrEn = lrItems ? ' Language benchmark(s) on record: ' + lrItems.map((i) => i.en).join('; ') + '.' + (lrItems.length > 1 ? ' Listed together without stating whether they are alternatives; the university’s notice decides.' : '') : ' No ' + lm.key.en + ' threshold is recorded; confirm accepted tests and scores on the official page.'
  const lrZh = lrItems ? '记录中的语言要求：' + lrItems.map((i) => i.zh).join('；') + '。' + (lrItems.length > 1 ? '记录并列列出，未说明是否为任选其一，以学校招生简章为准。' : '') : '本项目记录中未载明' + lm.key.zh + '门槛；认可的考试及分数请以官方页面为准。'
  const mats: LocalizedText[] = [f.a ? t('Apply through the official application link recorded for this programme and avoid unofficial agents or look-alike sites.', '请通过本项目记录的官方申请链接提交申请，避免使用非官方中介或仿冒网站。') : t('No dedicated application link is recorded for this programme; use the university’s official international admissions page.', '本项目未记录专属申请链接；请使用学校官方国际学生招生页面。'), t('The verified record does not list required documents; use the official programme page linked from this listing for the full checklist.', '已核实记录未列明所需材料；完整清单请以本页链接的官方专业页面为准。')]
  if (f.cy?.note) {
    const [ne, nz] = f.cy.note
    const noteEn = ne || nz
    const noteZh = nz || NOTE_ZH[ne] || ne
    if (noteEn || noteZh) mats.push(t('Note from the admission-cycle record: ' + noteEn, '招生批次记录中的说明：' + noteZh))
  }
  return {
    faculty: f.fac ? t(f.fac[0], f.fac[1]) : t(u.en + ' (the specific school or department is not named in the verified record)', u.zh + '（已核实记录未注明具体学院或系所）'),
    overview: t(ovEn, ovZh), qualification: deg.qual, studyMode: 'full-time',
    languagePolicy: t(lm.policy.en + lrEn, lm.policy.zh + lrZh),
    curriculumHighlights: [t('Catalogue discipline classification: ' + disc.en + '.', '目录学科归类：' + disc.zh + '。'), dur ? t('Standard duration on record: ' + dur.en + '.', '记录的标准学制：' + dur.zh + '。') : t('Standard duration: not stated in the verified record.', '标准学制：已核实记录未载明。'), VERIFY[f.v] ?? VERIFY.none, t('The verified catalogue sources do not list individual courses or modules; confirm the syllabus, research directions and supervisor options on the official programme page.', '已核实的目录资料未逐门列出课程或模块；课程大纲、研究方向及导师安排请以学校官方专业页面为准。')],
    eligibility: [...(deg.prior ? [deg.prior] : []), t('Nationality, age, health, financial and prior-qualification rules are set by the university’s own notice; none of them are reproduced in the verified record for this programme.', '国籍、年龄、健康、经济能力及前置学历等具体规则由学校招生简章规定；已核实记录未转载本项目的这些条件。'), ...(f.d === 'master' || f.d === 'doctorate' ? [t('Research-degree applications commonly involve a study plan and referee letters, but this programme’s exact list is not in the record.', '研究型学位申请通常涉及学习/研究计划和推荐信，但本项目的具体清单未载入记录。')] : [])],
    applicationMaterials: mats,
  }
}

const UNIS: Record<string, { en: string; zh: string; ce: string; cz: string }> = {
  "xiamen-university": {
    "en": "Xiamen University",
    "zh": "厦门大学",
    "ce": "Xiamen",
    "cz": "厦门"
  },
  "xian-international-studies-university": {
    "en": "Xi’an International Studies University",
    "zh": "西安外国语大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "xiangtan-university": {
    "en": "Xiangtan University",
    "zh": "湘潭大学",
    "ce": "Xiangtan",
    "cz": "湘潭"
  },
  "xidian-university": {
    "en": "Xidian University",
    "zh": "西安电子科技大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "xinjiang-normal-university": {
    "en": "Xinjiang Normal University",
    "zh": "新疆师范大学",
    "ce": "Urumqi",
    "cz": "乌鲁木齐"
  },
  "xinjiang-university": {
    "en": "Xinjiang University",
    "zh": "新疆大学",
    "ce": "Urumqi",
    "cz": "乌鲁木齐"
  },
  "xian-jiaotong-university": {
    "en": "Xi'an Jiaotong University",
    "zh": "西安交通大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "xuzhou-medical-university": {
    "en": "Xuzhou Medical University",
    "zh": "徐州医科大学",
    "ce": "Xuzhou",
    "cz": "徐州"
  },
  "yanbian-university": {
    "en": "Yanbian University",
    "zh": "延边大学",
    "ce": "Yanji",
    "cz": "延吉市"
  },
  "yunnan-university": {
    "en": "Yunnan University",
    "zh": "云南大学",
    "ce": "Kunming",
    "cz": "昆明"
  },
  "zhejiang-chinese-medical-university": {
    "en": "Zhejiang Chinese Medical University",
    "zh": "浙江中医药大学",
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
  "zhejiang-sci-tech-university": {
    "en": "Zhejiang Sci-Tech University",
    "zh": "浙江理工大学",
    "ce": "Hangzhou",
    "cz": "杭州"
  },
  "zhejiang-university": {
    "en": "Zhejiang University",
    "zh": "浙江大学",
    "ce": "Hangzhou",
    "cz": "杭州"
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

const FACTS: Fact[] = [
  {
    "s": "xiamen-university-master-chinese-055100-2c70df4e",
    "u": "xiamen-university",
    "ne": "Translation and Interpreting",
    "nz": "翻译",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Foreign Languages and Cultures",
      "外文学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-055200-69f1cd62",
    "u": "xiamen-university",
    "ne": "Journalism and Communication (Professional Degree)",
    "nz": "新闻与传播",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Journalism and Communication",
      "新闻传播学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-060100-57fb15d3",
    "u": "xiamen-university",
    "ne": "Archaeology",
    "nz": "考古学",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of History and Cultural Heritage",
      "历史与文化遗产学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-060200-57fb15d3",
    "u": "xiamen-university",
    "ne": "Chinese History",
    "nz": "中国史",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of History and Cultural Heritage",
      "历史与文化遗产学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-060300-57fb15d3",
    "u": "xiamen-university",
    "ne": "World History",
    "nz": "世界史",
    "d": "master",
    "c": "humanities",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of History and Cultural Heritage",
      "历史与文化遗产学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-070100-98643ef9",
    "u": "xiamen-university",
    "ne": "Mathematics",
    "nz": "数学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Mathematical Sciences",
      "数学科学学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-070200-4a154e07",
    "u": "xiamen-university",
    "ne": "Physics",
    "nz": "物理学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Physical Science and Technology",
      "物理科学与技术学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0702j4-195b85e3",
    "u": "xiamen-university",
    "ne": "Data Science in Health and Intellectual Medicine",
    "nz": "健康大数据与智能医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Medicine",
      "医学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-070300-d7c6369c",
    "u": "xiamen-university",
    "ne": "Chemistry",
    "nz": "化学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Chemistry and Chemical Engineering",
      "化学化工学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-070400-606dc954",
    "u": "xiamen-university",
    "ne": "Astronomy",
    "nz": "天文学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Physical Science and Technology",
      "物理科学与技术学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-070701-e74ff989",
    "u": "xiamen-university",
    "ne": "Physical Oceanography",
    "nz": "物理海洋学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Ocean and Earth Sciences",
      "海洋与地球学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-070702-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Chemistry",
    "nz": "海洋化学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Ocean and Earth Sciences",
      "海洋与地球学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-070703-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Biology",
    "nz": "海洋生物学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Ocean and Earth Sciences",
      "海洋与地球学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-070704-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Geology",
    "nz": "海洋地质",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Ocean and Earth Sciences",
      "海洋与地球学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0707z1-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Physics",
    "nz": "海洋物理",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Ocean and Earth Sciences",
      "海洋与地球学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0707z2-e74ff989",
    "u": "xiamen-university",
    "ne": "Marine Biotechnology",
    "nz": "海洋生物技术",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Ocean and Earth Sciences",
      "海洋与地球学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0707z3-e74ff989",
    "u": "xiamen-university",
    "ne": "Response to climate change",
    "nz": "气候变化应对",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Ocean and Earth Sciences",
      "海洋与地球学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-071000-195b85e3",
    "u": "xiamen-university",
    "ne": "Biology",
    "nz": "生物学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Medicine",
      "医学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-071000-775ff991",
    "u": "xiamen-university",
    "ne": "Biology",
    "nz": "生物学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Life Sciences",
      "生命科学学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0710j4-195b85e3",
    "u": "xiamen-university",
    "ne": "Data Science in Health and Intellectual Medicine",
    "nz": "健康大数据与智能医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Medicine",
      "医学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0710j6-5b3e6023",
    "u": "xiamen-university",
    "ne": "Translational Medicine",
    "nz": "转化医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Public Health",
      "公共卫生学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-071300-d8f50765",
    "u": "xiamen-university",
    "ne": "Ecology",
    "nz": "生态学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of the Environment and Ecology",
      "环境与生态学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-071400-98643ef9",
    "u": "xiamen-university",
    "ne": "Statistics",
    "nz": "统计学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Mathematical Sciences",
      "数学科学学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-080200-1dbe3982",
    "u": "xiamen-university",
    "ne": "Mechanical Engineering",
    "nz": "机械工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Intelligent Manufacturing (Pen-Tung Sah Institute of Micro-Nano Science and Technology)",
      "智能制造学院（萨本栋微米纳米科学技术研究院）"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0802j1-5b3e6023",
    "u": "xiamen-university",
    "ne": "Intelligent Instrument and Equipment",
    "nz": "智能仪器与装备",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Public Health",
      "公共卫生学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0802j6-5b3e6023",
    "u": "xiamen-university",
    "ne": "Translational Medicine",
    "nz": "转化医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Public Health",
      "公共卫生学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-080500-91c39c88",
    "u": "xiamen-university",
    "ne": "Materials Science and Engineering",
    "nz": "材料科学与工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Materials",
      "材料学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-080900-b18304a1",
    "u": "xiamen-university",
    "ne": "Electronics Science and Technology",
    "nz": "电子科学与技术",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Electronic Science and Engineering",
      "电子科学与技术学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-080903-4a154e07",
    "u": "xiamen-university",
    "ne": "Microelectronics and Solid Electronics",
    "nz": "微电子学与固体电子学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Physical Science and Technology",
      "物理科学与技术学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0809z2-e042487f",
    "u": "xiamen-university",
    "ne": "Opto-Electronic Engineering",
    "nz": "光电工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "Institute of Flexible Electronics (IFE, Future Technologies)",
      "柔性电子（未来技术）研究院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-081000-518a4ff4",
    "u": "xiamen-university",
    "ne": "Informatics and Communication Engineering",
    "nz": "信息与通信工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Informatics",
      "信息学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-081200-11c18372",
    "u": "xiamen-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Informatics",
      "信息学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-081200-24f0c660",
    "u": "xiamen-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Film",
      "电影学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0812j4-195b85e3",
    "u": "xiamen-university",
    "ne": "Data Science in Health and Intellectual Medicine",
    "nz": "健康大数据与智能医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Medicine",
      "医学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0812j6-5b3e6023",
    "u": "xiamen-university",
    "ne": "Translational Medicine",
    "nz": "转化医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Public Health",
      "公共卫生学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-081300-de4c7a8b",
    "u": "xiamen-university",
    "ne": "Architecture",
    "nz": "建筑学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Architecture and Civil Engineering",
      "建筑与土木工程学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-0813z1-5996915b",
    "u": "xiamen-university",
    "ne": "Urban and Regional Planning",
    "nz": "城市与区域规划",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Architecture and Civil Engineering",
      "建筑与土木工程学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-081400-26c19747",
    "u": "xiamen-university",
    "ne": "Civil Engineering",
    "nz": "土木工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Architecture and Civil Engineering",
      "建筑与土木工程学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-081704-e042487f",
    "u": "xiamen-university",
    "ne": "Applied Chemistry",
    "nz": "应用化学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "Institute of Flexible Electronics (IFE, Future Technologies)",
      "柔性电子（未来技术）研究院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-082500-c64d7289",
    "u": "xiamen-university",
    "ne": "Aeronautical and Astronautical Science and Technology",
    "nz": "航空宇航科学与技术",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Aerospace Engineering",
      "航空航天学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-083001-d8f50765",
    "u": "xiamen-university",
    "ne": "Environmental Science",
    "nz": "环境科学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of the Environment and Ecology",
      "环境与生态学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-083002-d8f50765",
    "u": "xiamen-university",
    "ne": "Environmental Engineering",
    "nz": "环境工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of the Environment and Ecology",
      "环境与生态学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085100-de4c7a8b",
    "u": "xiamen-university",
    "ne": "Architecture",
    "nz": "建筑",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Architecture and Civil Engineering",
      "建筑与土木工程学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085401-b18304a1",
    "u": "xiamen-university",
    "ne": "New-generation Electronic Information Technology",
    "nz": "新一代电子信息技术（含量子技术等）",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Electronic Science and Engineering",
      "电子科学与技术学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085402-518a4ff4",
    "u": "xiamen-university",
    "ne": "Communication Engineering",
    "nz": "通信工程（含宽带网络、移动通信等）",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Informatics",
      "信息学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085403-3a702864",
    "u": "xiamen-university",
    "ne": "Integrated Circuit Engineering",
    "nz": "集成电路工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Integrated Circuits",
      "集成电路学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085404-11c18372",
    "u": "xiamen-university",
    "ne": "Computer Technology",
    "nz": "计算机技术",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Informatics",
      "信息学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085405-0e5d4a25",
    "u": "xiamen-university",
    "ne": "Software Engineering",
    "nz": "软件工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Informatics",
      "信息学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085405-24f0c660",
    "u": "xiamen-university",
    "ne": "Software Engineering",
    "nz": "软件工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Film",
      "电影学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085406-1dbe3982",
    "u": "xiamen-university",
    "ne": "Control Engineering",
    "nz": "控制工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Intelligent Manufacturing (Pen-Tung Sah Institute of Micro-Nano Science and Technology)",
      "智能制造学院（萨本栋微米纳米科学技术研究院）"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085407-1dbe3982",
    "u": "xiamen-university",
    "ne": "Instrument and Meter Engineering",
    "nz": "仪器仪表工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Intelligent Manufacturing (Pen-Tung Sah Institute of Micro-Nano Science and Technology)",
      "智能制造学院（萨本栋微米纳米科学技术研究院）"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085408-4a154e07",
    "u": "xiamen-university",
    "ne": "Opto-Electronic Information Engineering",
    "nz": "光电信息工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Physical Science and Technology",
      "物理科学与技术学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085408-b18304a1",
    "u": "xiamen-university",
    "ne": "Opto-Electronic Information Engineering",
    "nz": "光电信息工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Electronic Science and Engineering",
      "电子科学与技术学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085410-3cae0adc",
    "u": "xiamen-university",
    "ne": "Artificial Intelligent",
    "nz": "人工智能",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "Institute of Artificial Intelligence",
      "人工智能研究院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085410-ecd87717",
    "u": "xiamen-university",
    "ne": "Artificial Intelligent",
    "nz": "人工智能",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Informatics",
      "信息学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085500-1dbe3982",
    "u": "xiamen-university",
    "ne": "Mechanical Engineering (MEng)",
    "nz": "机械",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Intelligent Manufacturing (Pen-Tung Sah Institute of Micro-Nano Science and Technology)",
      "智能制造学院（萨本栋微米纳米科学技术研究院）"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085601-4a154e07",
    "u": "xiamen-university",
    "ne": "Material Engineering",
    "nz": "材料工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Physical Science and Technology",
      "物理科学与技术学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085601-91c39c88",
    "u": "xiamen-university",
    "ne": "Material Engineering",
    "nz": "材料工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Materials",
      "材料学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085601-e042487f",
    "u": "xiamen-university",
    "ne": "Material Engineering",
    "nz": "材料工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "Institute of Flexible Electronics (IFE, Future Technologies)",
      "柔性电子（未来技术）研究院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085601-f0596f53",
    "u": "xiamen-university",
    "ne": "Material Engineering",
    "nz": "材料工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Chemistry and Chemical Engineering",
      "化学化工学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085602-f0596f53",
    "u": "xiamen-university",
    "ne": "Chemical Engineering",
    "nz": "化学工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Chemistry and Chemical Engineering",
      "化学化工学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085701-d8f50765",
    "u": "xiamen-university",
    "ne": "Environmental Engineering",
    "nz": "环境工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of the Environment and Ecology",
      "环境与生态学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085701-e74ff989",
    "u": "xiamen-university",
    "ne": "Environmental Engineering",
    "nz": "环境工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Ocean and Earth Sciences",
      "海洋与地球学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085803-175b099f",
    "u": "xiamen-university",
    "ne": "Nuclear Engineering",
    "nz": "核能工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Energy",
      "能源学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085807-175b099f",
    "u": "xiamen-university",
    "ne": "Clean Energy Technology",
    "nz": "清洁能源技术",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Energy",
      "能源学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085808-175b099f",
    "u": "xiamen-university",
    "ne": "Energy Storage",
    "nz": "储能技术",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Energy",
      "能源学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085808-4a154e07",
    "u": "xiamen-university",
    "ne": "Energy Storage",
    "nz": "储能技术",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Physical Science and Technology",
      "物理科学与技术学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085901-26c19747",
    "u": "xiamen-university",
    "ne": "Civil Engineering",
    "nz": "土木工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Architecture and Civil Engineering",
      "建筑与土木工程学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-085903-26c19747",
    "u": "xiamen-university",
    "ne": "Marine Engineering",
    "nz": "海洋工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Architecture and Civil Engineering",
      "建筑与土木工程学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-086000-5b3e6023",
    "u": "xiamen-university",
    "ne": "Biological and Pharmaceutical Engineering",
    "nz": "生物与医药",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Public Health",
      "公共卫生学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-089901-175b099f",
    "u": "xiamen-university",
    "ne": "Advanced Energy",
    "nz": "先进能源",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Energy",
      "能源学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-089902-1dbe3982",
    "u": "xiamen-university",
    "ne": "Intelligent Instrument",
    "nz": "智能仪器",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Intelligent Manufacturing (Pen-Tung Sah Institute of Micro-Nano Science and Technology)",
      "智能制造学院（萨本栋微米纳米科学技术研究院）"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-100100-195b85e3",
    "u": "xiamen-university",
    "ne": "Basic Medicine",
    "nz": "基础医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Medicine",
      "医学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-1001z1-195b85e3",
    "u": "xiamen-university",
    "ne": "Neurosciences",
    "nz": "神经科学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Medicine",
      "医学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-100200-195b85e3",
    "u": "xiamen-university",
    "ne": "Clinical Medicine*",
    "nz": "临床医学*",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Medicine",
      "医学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-100208-5b3e6023",
    "u": "xiamen-university",
    "ne": "Clinical Laboratory Diagnostics",
    "nz": "临床检验诊断学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Public Health",
      "公共卫生学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-1002j4-195b85e3",
    "u": "xiamen-university",
    "ne": "Data Science in Health and Intellectual Medicine",
    "nz": "健康大数据与智能医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Medicine",
      "医学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-1002j6-5b3e6023",
    "u": "xiamen-university",
    "ne": "Translational Medicine",
    "nz": "转化医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Public Health",
      "公共卫生学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-1002z1-195b85e3",
    "u": "xiamen-university",
    "ne": "Clinical Nursing",
    "nz": "临床护理学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Medicine",
      "医学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-1002z2-195b85e3",
    "u": "xiamen-university",
    "ne": "Integrated Traditional Chinese Medicine and Western Medicine",
    "nz": "中西医结合医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Medicine",
      "医学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-100400-5b3e6023",
    "u": "xiamen-university",
    "ne": "Public Health and Preventive Medicine",
    "nz": "公共卫生与预防医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Public Health",
      "公共卫生学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-1004j6-5b3e6023",
    "u": "xiamen-university",
    "ne": "Translational Medicine",
    "nz": "转化医学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Public Health",
      "公共卫生学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-100700-083d44fc",
    "u": "xiamen-university",
    "ne": "Pharmacy",
    "nz": "药学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Pharmaceutical Sciences",
      "药学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-100706-195b85e3",
    "u": "xiamen-university",
    "ne": "Pharmacology",
    "nz": "药理学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Medicine",
      "医学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-105300-5b3e6023",
    "u": "xiamen-university",
    "ne": "Public Health",
    "nz": "公共卫生",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Public Health",
      "公共卫生学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-105500-083d44fc",
    "u": "xiamen-university",
    "ne": "Pharmacy",
    "nz": "药学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Pharmaceutical Sciences",
      "药学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-107401-5b3e6023",
    "u": "xiamen-university",
    "ne": "Social Medicine and Health Management",
    "nz": "社会医学与卫生事业管理",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Public Health",
      "公共卫生学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-120100-fd56087a",
    "u": "xiamen-university",
    "ne": "Management Science and Engineering",
    "nz": "管理科学与工程",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Management",
      "管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-120201-ea5ab388",
    "u": "xiamen-university",
    "ne": "Accounting",
    "nz": "会计学",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Management",
      "管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-120202-d554fcd2",
    "u": "xiamen-university",
    "ne": "Corporate Management",
    "nz": "企业管理",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Management",
      "管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-120203-f9edb6a9",
    "u": "xiamen-university",
    "ne": "Tourism Management",
    "nz": "旅游管理",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Management",
      "管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-120204-fd56087a",
    "u": "xiamen-university",
    "ne": "Technology Economics and Management",
    "nz": "技术经济及管理",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Management",
      "管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-1202z1-26cbe2b8",
    "u": "xiamen-university",
    "ne": "Finance (Degree of Management)",
    "nz": "财务学",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Management",
      "管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-1202z2-a6252552",
    "u": "xiamen-university",
    "ne": "Marketing",
    "nz": "市场营销学",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Management",
      "管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-1202z3-d554fcd2",
    "u": "xiamen-university",
    "ne": "Entrepreneurship",
    "nz": "创业学",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Management",
      "管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-125300-ea5ab388",
    "u": "xiamen-university",
    "ne": "Accounting",
    "nz": "会计",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Management",
      "管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-125700-ea5ab388",
    "u": "xiamen-university",
    "ne": "Auditing",
    "nz": "审计",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Management",
      "管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-130100-736bac9b",
    "u": "xiamen-university",
    "ne": "Art Studies",
    "nz": "艺术学",
    "d": "master",
    "c": "art-design",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Film",
      "电影学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-140100-3a702864",
    "u": "xiamen-university",
    "ne": "Integrated Circuit Science and Engineering",
    "nz": "集成电路科学与工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "School of Integrated Circuits",
      "集成电路学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-140500-3cae0adc",
    "u": "xiamen-university",
    "ne": "Cognitive Science and Technology",
    "nz": "智能科学与技术",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "Institute of Artificial Intelligence",
      "人工智能研究院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xiamen-university-master-chinese-1454s1-e74ff989",
    "u": "xiamen-university",
    "ne": "Ocean Technology and Engineering",
    "nz": "海洋技术与工程",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "mx": 60,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
    "fac": [
      "College of Ocean and Earth Sciences",
      "海洋与地球学院"
    ],
    "lr": [
      [
        "HSK",
        "Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK."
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
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  },
  {
    "s": "xian-international-studies-university-master-0f774868ddfbe236af833a1c",
    "u": "xian-international-studies-university",
    "ne": "Master of Translation Program for International Students",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "xian-international-studies-university-new-sinology-translation-master",
    "u": "xian-international-studies-university",
    "ne": "Master of Translation under the New Sinology Program",
    "nz": "新汉学计划外国留学生翻译硕士",
    "d": "master",
    "c": "humanities",
    "l": "U",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "HSK",
        "Level 6"
      ]
    ]
  },
  {
    "s": "xian-international-studies-university-regular-chinese-language",
    "u": "xian-international-studies-university",
    "ne": "Regular Chinese Language Program",
    "nz": "汉语长期进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-28",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "not-announced",
      "it": "spring",
      "va": "2026-07-28",
      "tu": [
        7300,
        "semester",
        "reference"
      ],
      "note": [
        "Official program reference: one semester or longer; 20 periods/week (45 minutes each). The reference table lists CNY 7,300 tuition, 400 registration and 500 insurance per semester, or 14,600 tuition, 600 registration and 1,000 insurance per academic year. December 20 is the recurring spring deadline without a stated year. English text explicitly dates spring teaching to 2026; Chinese text dates autumn teaching to September 2026–January/July 2027. These do not confirm the Spring 2027 teaching calendar, exact application dates or current fees. Application opening is unannounced; age 16–60 has a documented older-applicant health/guarantor exception. Contact admission@xisu.edu.cn.",
        "官网项目参考：一学期及以上；每周20课时，每课时45分钟。费用表列出学费7300元、报名注册费400元、保险500元/学期；一学年分别为14600、600、1000元。春季12月20日截止为未注明年份的常年规则。英文春季教学日程明确为2026年；中文秋季教学日程为2026年9月至2027年1月或7月，均不能证明2027春季日程、精确申请日期或当期费用。开放日期未公布；16–60岁规则同时列有高龄申请者健康证明和担保例外。联系：admission@xisu.edu.cn。"
      ]
    }
  },
  {
    "s": "xiangtan-university-chinese-language-training-program-one-academic-year-",
    "u": "xiangtan-university",
    "ne": "Chinese Language Training Program (One Academic Year)",
    "nz": "汉语进修项目（一学年）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "xiangtan-university-chinese-language-training-program-one-semester-langu",
    "u": "xiangtan-university",
    "ne": "Chinese Language Training Program (One Semester)",
    "nz": "汉语进修项目（一学期）",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "xidian-university-bachelor-05cca8e52784b6d19edf5cf6",
    "u": "xidian-university",
    "ne": "Applied Physics",
    "nz": "应用物理学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "xidian-university-bachelor-5584fc2f995d3e7153af3da4",
    "u": "xidian-university",
    "ne": "Intelligent Science and Technology",
    "nz": "智能科学与技术",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "xidian-university-bachelor-99fa976c8d44932d64d3404c",
    "u": "xidian-university",
    "ne": "Software Engineering",
    "nz": "软件工程",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "xidian-university-bachelor-b399954508126e8b9dca31d7",
    "u": "xidian-university",
    "ne": "Information and Computational Science",
    "nz": "信息与计算科学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "xidian-university-bachelor-b3d2efae801018f71403054b",
    "u": "xidian-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "xinjiang-normal-university-bachelor-ea28ae239a0270098836dc65",
    "u": "xinjiang-normal-university",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "xinjiang-university-master-15fcf46aeb21b358c1ee5f24",
    "u": "xinjiang-university",
    "nz": "国际中文教育",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "xjtu-ifp-advanced-chinese-taught-18-weeks",
    "u": "xian-jiaotong-university",
    "ne": "International Foundation Program — Advanced Program (18 weeks, Chinese-taught)",
    "d": "foundation",
    "c": "other",
    "l": "C",
    "dt": [
      "18 weeks",
      "18周"
    ],
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-18",
    "fac": [
      "International Foundation Program Center, School of International Education, Xi’an Jiaotong University",
      "西安交通大学国际教育学院国际预科中心"
    ],
    "lr": [
      [
        "HSK",
        "HSK2~3 or equivalent; Chinese-native-language HSK exemption requires XJTU approval."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-18",
      "op": "2026-10-01",
      "cl": "2027-01-15",
      "tu": [
        13800,
        "program",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "The Advanced Program starts in February 2027 and lasts 18 weeks. Confirm the exact registration date with XJTU. Tuition is CNY13,800 for the full programme in either Humanities (Business and Social Science) or Science and Engineering. The ordinary International Foundation Program (IFP) requires an average high-school grade of 60%. The separate “1+4” Foundation-Bachelor pathway requires 70% and comprehensive undergraduate review and interview. That pathway's conditional undergraduate admission also requires successful foundation completion, Chinese proficiency equivalent to HSK4 and a qualifying CSCA report. Ordinary IFP students apply for a bachelor programme during foundation study and participate in the undergraduate review; foundation enrollment does not guarantee a bachelor place. The language requirement for this advanced route is HSK2~3 or equivalent. A Chinese-native-language HSK exemption requires XJTU approval. The standard application fee is CNY500. Applicants for the “Five Central Asian Countries” International Student Education and Training Program Scholarship pay CNY800 instead. The application fee is non-refundable regardless of admission outcome; payment becomes available in the system after initial review. Graduating applicants may apply with mock-examination transcripts. The document checklist also requests the original and notarized diploma and entrance-examination transcripts; confirm the required timing and acceptable substitutions with XJTU. Submit a complete, authentic and accurate application online in Chinese or English; paper applications are not accepted. Under-18 applicants need guardian authorization. Classes are small and grouped by intended major and current Chinese proficiency. Study covers general and academic Chinese, core subjects and intercultural skills, with visa, application, scholarship-policy and university-life guidance.",
        ""
      ]
    }
  },
  {
    "s": "xjtu-ifp-intensive-chinese-taught-11-weeks",
    "u": "xian-jiaotong-university",
    "ne": "International Foundation Program — Intensive Program (11 weeks, Chinese-taught)",
    "d": "foundation",
    "c": "other",
    "l": "C",
    "dt": [
      "11 weeks",
      "11周"
    ],
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-18",
    "fac": [
      "International Foundation Program Center, School of International Education, Xi’an Jiaotong University",
      "西安交通大学国际教育学院国际预科中心"
    ],
    "lr": [
      [
        "HSK",
        "HSK4 or above or equivalent; Chinese-native-language HSK exemption requires XJTU approval."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-18",
      "op": "2026-10-01",
      "cl": "2027-03-12",
      "tu": [
        8800,
        "program",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "The Intensive Program starts in April 2027 and lasts 11 weeks. Confirm the exact registration date with XJTU. Tuition is CNY8,800 for the full programme in either Humanities (Business and Social Science) or Science and Engineering. The ordinary International Foundation Program (IFP) requires an average high-school grade of 60%. The separate “1+4” Foundation-Bachelor pathway requires 70% and comprehensive undergraduate review and interview. That pathway's conditional undergraduate admission also requires successful foundation completion, Chinese proficiency equivalent to HSK4 and a qualifying CSCA report. Ordinary IFP students apply for a bachelor programme during foundation study and participate in the undergraduate review; foundation enrollment does not guarantee a bachelor place. The language requirement for this intensive route is HSK4 or above or equivalent. A Chinese-native-language HSK exemption requires XJTU approval. The standard application fee is CNY500. Applicants for the “Five Central Asian Countries” International Student Education and Training Program Scholarship pay CNY800 instead. The application fee is non-refundable regardless of admission outcome; payment becomes available in the system after initial review. Graduating applicants may apply with mock-examination transcripts. The document checklist also requests the original and notarized diploma and entrance-examination transcripts; confirm the required timing and acceptable substitutions with XJTU. Submit a complete, authentic and accurate application online in Chinese or English; paper applications are not accepted. Under-18 applicants need guardian authorization. Classes are small and grouped by intended major and current Chinese proficiency. Study covers general and academic Chinese, core subjects and intercultural skills, with visa, application, scholarship-policy and university-life guidance.",
        ""
      ]
    }
  },
  {
    "s": "xju-iclt-one-semester-spring-2027",
    "u": "xinjiang-university",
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
        "Directions: International Chinese Language Education, Chinese Language and Literature, Chinese History, and Chinese Philosophy. Applicants must use both the central scholarship portal and the Xinjiang University system. The official guide does not state the teaching language, list-price tuition or application fee.",
        "方向：国际中文教育、汉语言文学、中国历史和中国哲学。申请人须同时使用奖学金中央系统和新疆大学系统。官方简章未公布授课语言、标价学费和申请费。"
      ]
    }
  },
  {
    "s": "xuzhou-medical-university-bachelor-4a71ebe13f5774ef8c0eeb12",
    "u": "xuzhou-medical-university",
    "ne": "Bachelor Program in Anesthesiology (English Medium)",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "yanbian-university-chinese-language-bachelor",
    "u": "yanbian-university",
    "ne": "Chinese Language",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "yanbian-university-chinese-language-study-program-language",
    "u": "yanbian-university",
    "ne": "Chinese Language Study Program",
    "nz": "汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "ynu-iclt-one-semester-spring-2027",
    "u": "yunnan-university",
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
        "International Chinese Language Education. Submit through the central scholarship portal and Yunnan University international student system. The Spring 2027 cycle label follows the guide year, its published spring intake and the October 31, 2026 deadline. A template error in the unrelated four-week section is excluded.",
        "国际中文教育。须通过奖学金中央系统和云南大学国际学生系统提交。 “2027年春季”由简章年度、已公布的春季批次及2026年10月31日截止日期共同对应；无关四周项目中的模板错误已隔离。"
      ]
    }
  },
  {
    "s": "yunnan-university-bachelor-54f7f47edcc07873d97aef08",
    "u": "yunnan-university",
    "nz": "人工智能",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "zcmu-iclt-one-semester-spring-2027",
    "u": "zhejiang-chinese-medical-university",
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
        "Level 3, 180 for language/history/philosophy directions; HSK score required for TCM and Taiji"
      ],
      [
        "other",
        "HSKK required for language/history/philosophy directions; preferred for TCM and Taiji"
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
        "Directions include International Chinese Language Education, Chinese Language and Literature, Chinese History, Chinese Philosophy, Traditional Chinese Medicine and Taiji Culture. Submit through the central portal and the ZCMU application system. The host review deadline is November 10, 2026.",
        "方向包括国际中文教育、汉语言文学、中国历史、中国哲学、中医和太极文化。须通过中央系统和浙江中医药大学申请系统提交；接收院校审核截止日期为2026年11月10日。"
      ]
    }
  },
  {
    "s": "zhejiang-gongshang-university-bachelor-f70026fc5f0580e3ce6489b2",
    "u": "zhejiang-gongshang-university",
    "nz": "金融学院CFA项目",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-25"
  },
  {
    "s": "zhejiang-gongshang-university-chinese-language-program-language",
    "u": "zhejiang-gongshang-university",
    "ne": "Chinese Language Program",
    "nz": "汉语进修项目",
    "d": "language",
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
      "it": "other",
      "va": "2026-07-16"
    }
  },
  {
    "s": "zhejiang-gongshang-university-finance-master",
    "u": "zhejiang-gongshang-university",
    "ne": "Finance",
    "nz": "金融学",
    "d": "master",
    "c": "business",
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
    "s": "zhejiang-normal-applied-economics-master-chinese",
    "u": "zhejiang-normal-university",
    "ne": "Applied Economics",
    "nz": "应用经济学",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "fac": [
      "College of Economics and Management & China-Africa International Business School",
      "经济与管理学院（中非国际商学院）"
    ],
    "lr": [
      [
        "HSK",
        "4级，成绩不低于210分。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "op": "2027-02-01",
      "cl": "2027-06-30",
      "tu": [
        22000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "This entry uses the 2027 general Chinese-taught master application window; scholarship schedules have their own scopes. The catalogue independently lists this programme’s three-year duration, September intake, annual CNY22,000 tuition and HSK4≥210 condition. The CNY30,000 bank statement is financial evidence, not tuition. The English guide declares that the Chinese version prevails; its Malaysian Chinese-school HSK-certificate exemption is absent from the Chinese guide, so applicants seeking it should obtain school confirmation. Passport validity follows the Chinese guide’s “later than 28 February 2028” wording. The exact registration date is specified in the admission notice.",
        "本条使用2027年一般中文硕士申请窗口，奖学金时间另按各自范围。目录逐行确认本专业3年学制、9月入学、每年22000元学费和HSK4≥210要求。3万元存款证明是资金材料，并非学费。英文简章声明有差异以中文为准；英文版的马来西亚华文独中HSK证书豁免未在中文版列出，拟适用者需向学校确认。护照有效期按中文“晚于2028年2月28日”列示，具体报到日期以录取通知书为准。"
      ]
    }
  },
  {
    "s": "zhejiang-normal-biology-master-chinese",
    "u": "zhejiang-normal-university",
    "ne": "Biology",
    "nz": "生物学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "fac": [
      "College of Life Sciences",
      "生命科学学院"
    ],
    "lr": [
      [
        "HSK",
        "4级，成绩不低于210分。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "op": "2027-02-01",
      "cl": "2027-06-30",
      "tu": [
        22000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "This entry uses the 2027 general Chinese-taught master application window; scholarship schedules have their own scopes. The catalogue independently lists this programme’s three-year duration, September intake, annual CNY22,000 tuition and HSK4≥210 condition. The CNY30,000 bank statement is financial evidence, not tuition. The English guide declares that the Chinese version prevails; its Malaysian Chinese-school HSK-certificate exemption is absent from the Chinese guide, so applicants seeking it should obtain school confirmation. Passport validity follows the Chinese guide’s “later than 28 February 2028” wording. The exact registration date is specified in the admission notice.",
        "本条使用2027年一般中文硕士申请窗口，奖学金时间另按各自范围。目录逐行确认本专业3年学制、9月入学、每年22000元学费和HSK4≥210要求。3万元存款证明是资金材料，并非学费。英文简章声明有差异以中文为准；英文版的马来西亚华文独中HSK证书豁免未在中文版列出，拟适用者需向学校确认。护照有效期按中文“晚于2028年2月28日”列示，具体报到日期以录取通知书为准。"
      ]
    }
  },
  {
    "s": "zhejiang-normal-ecology-master-chinese",
    "u": "zhejiang-normal-university",
    "ne": "Ecology",
    "nz": "生态学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "fac": [
      "College of Life Sciences",
      "生命科学学院"
    ],
    "lr": [
      [
        "HSK",
        "4级，成绩不低于210分。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "op": "2027-02-01",
      "cl": "2027-06-30",
      "tu": [
        22000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "This entry uses the 2027 general Chinese-taught master application window; scholarship schedules have their own scopes. The catalogue independently lists this programme’s three-year duration, September intake, annual CNY22,000 tuition and HSK4≥210 condition. The CNY30,000 bank statement is financial evidence, not tuition. The English guide declares that the Chinese version prevails; its Malaysian Chinese-school HSK-certificate exemption is absent from the Chinese guide, so applicants seeking it should obtain school confirmation. Passport validity follows the Chinese guide’s “later than 28 February 2028” wording. The exact registration date is specified in the admission notice.",
        "本条使用2027年一般中文硕士申请窗口，奖学金时间另按各自范围。目录逐行确认本专业3年学制、9月入学、每年22000元学费和HSK4≥210要求。3万元存款证明是资金材料，并非学费。英文简章声明有差异以中文为准；英文版的马来西亚华文独中HSK证书豁免未在中文版列出，拟适用者需向学校确认。护照有效期按中文“晚于2028年2月28日”列示，具体报到日期以录取通知书为准。"
      ]
    }
  },
  {
    "s": "zhejiang-normal-optical-engineering-master-chinese",
    "u": "zhejiang-normal-university",
    "ne": "Optical Engineering",
    "nz": "光学工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "fac": [
      "College of Physics and Electronic Information Engineering",
      "物理与电子信息工程学院"
    ],
    "lr": [
      [
        "HSK",
        "4级，成绩不低于210分。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "op": "2027-02-01",
      "cl": "2027-06-30",
      "tu": [
        22000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "This entry uses the 2027 general Chinese-taught master application window; scholarship schedules have their own scopes. The catalogue independently lists this programme’s three-year duration, September intake, annual CNY22,000 tuition and HSK4≥210 condition. The CNY30,000 bank statement is financial evidence, not tuition. The English guide declares that the Chinese version prevails; its Malaysian Chinese-school HSK-certificate exemption is absent from the Chinese guide, so applicants seeking it should obtain school confirmation. Passport validity follows the Chinese guide’s “later than 28 February 2028” wording. The exact registration date is specified in the admission notice.",
        "本条使用2027年一般中文硕士申请窗口，奖学金时间另按各自范围。目录逐行确认本专业3年学制、9月入学、每年22000元学费和HSK4≥210要求。3万元存款证明是资金材料，并非学费。英文简章声明有差异以中文为准；英文版的马来西亚华文独中HSK证书豁免未在中文版列出，拟适用者需向学校确认。护照有效期按中文“晚于2028年2月28日”列示，具体报到日期以录取通知书为准。"
      ]
    }
  },
  {
    "s": "zhejiang-normal-physics-master-chinese",
    "u": "zhejiang-normal-university",
    "ne": "Physics",
    "nz": "物理学",
    "d": "master",
    "c": "science",
    "l": "C",
    "m": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "fac": [
      "College of Physics and Electronic Information Engineering",
      "物理与电子信息工程学院"
    ],
    "lr": [
      [
        "HSK",
        "4级，成绩不低于210分。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "op": "2027-02-01",
      "cl": "2027-06-30",
      "tu": [
        22000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "This entry uses the 2027 general Chinese-taught master application window; scholarship schedules have their own scopes. The catalogue independently lists this programme’s three-year duration, September intake, annual CNY22,000 tuition and HSK4≥210 condition. The CNY30,000 bank statement is financial evidence, not tuition. The English guide declares that the Chinese version prevails; its Malaysian Chinese-school HSK-certificate exemption is absent from the Chinese guide, so applicants seeking it should obtain school confirmation. Passport validity follows the Chinese guide’s “later than 28 February 2028” wording. The exact registration date is specified in the admission notice.",
        "本条使用2027年一般中文硕士申请窗口，奖学金时间另按各自范围。目录逐行确认本专业3年学制、9月入学、每年22000元学费和HSK4≥210要求。3万元存款证明是资金材料，并非学费。英文简章声明有差异以中文为准；英文版的马来西亚华文独中HSK证书豁免未在中文版列出，拟适用者需向学校确认。护照有效期按中文“晚于2028年2月28日”列示，具体报到日期以录取通知书为准。"
      ]
    }
  },
  {
    "s": "zhejiang-normal-university-bachelor-9aaa641b14e8b36e08d2f268",
    "u": "zhejiang-normal-university",
    "nz": "汉语言(仅招留学生)",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "zhejiang-sci-tech-university-design-master",
    "u": "zhejiang-sci-tech-university",
    "ne": "Design",
    "nz": "设计学",
    "d": "master",
    "c": "art-design",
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
    "s": "zhejiang-sci-tech-university-textile-engineering-bachelor",
    "u": "zhejiang-sci-tech-university",
    "ne": "Textile Engineering",
    "nz": "纺织工程",
    "d": "bachelor",
    "c": "engineering",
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
    "s": "zhejiang-university-bachelor-51c49d1720cfa8890de38fa1",
    "u": "zhejiang-university",
    "ne": "Global Communication and Management (GCM)",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "zhejiang-university-computer-science-bachelor",
    "u": "zhejiang-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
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
    "s": "zhejiang-university-of-science-and-technology-master-a42e3cce2900987e04f9895a",
    "u": "zhejiang-university-of-science-and-technology",
    "ne": "Computer Technology",
    "nz": "计算机技术",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "zhejiang-university-of-technology-bachelor-e1eb28bb5ff565f906220562",
    "u": "zhejiang-university-of-technology",
    "ne": "Applied Chemistry",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "zhengzhou-university-bachelor-4a159101a87167c8c08532a8",
    "u": "zhengzhou-university",
    "nz": "工商管理",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "zhongnan-university-of-economics-and-law-master-b832771542da7f74dfe32c7c",
    "u": "zhongnan-university-of-economics-and-law",
    "ne": "Intellectual Property Law",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-01"
  }
]

export const PROGRAM_DETAIL_SHARD_29: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
