import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 27 (139 programmes): slice(139, 278) of the 556
 * remaining uncovered official programmes sorted ascending by programme slug.
 *
 * Strictly grounded in content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json; missing course lists, deadlines,
 * teaching languages and fees are never invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })
type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Lang = 'C' | 'E' | 'EC' | 'B' | 'U'
type Cycle = { ay: string; st: string; ds: string; it: string; va: string; op?: string; cl?: string; tu?: [number, string, string]; fee?: number; note?: [string, string] }
type Fact = { s: string; u: string; ne: string; nz?: string; d: Degree; c: string; l: Lang; m?: number; mx?: number; dt?: [string, string]; a?: boolean; v: string; ps: string; va: string; lr?: [string, string][]; cy?: Cycle }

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
  U: { label: t('not specified in the catalogue record', '未载明'), policy: t('Catalogue teaching language: not specified in the verified record.', '目录授课语言：已核实记录未载明。'), key: t('language-test', '语言考试') },
}
const LR_TEXT: Record<string, LocalizedText> = {
  'other::①申请中文授课专业，汉语水平须达到HSK五级180分（含）以上；母语为汉语者经我校认定，可免除提供HSK成绩；本科阶段采用中文授课的申请者，可提供有学校出具的《本科阶段中文授课证明》代替HSK成绩；': t('HSK Level 5 (180 or above) for Chinese-taught programmes; native Chinese speakers recognized by the university may be exempted from HSK, and applicants whose undergraduate programme was taught in Chinese may submit a university-issued Certificate of Chinese-Medium Undergraduate Instruction instead', '中文授课专业须达HSK五级180分（含）以上；母语为汉语者经学校认定可免交HSK成绩，本科阶段采用中文授课者可提交学校出具的《本科阶段中文授课证明》代替HSK成绩'),
  'HSK::HSK五级180分（含）以上。': t('HSK Level 5 (180 or above)', 'HSK五级180分（含）以上'),
  'other::本项目为中文授课项目。申请者需提供我院认可的中文考试成绩或前置学位课程以中文授课的证明。可接受的考试包括但不限于HSK(汉语水平考试)等。\n\nThis program takes Chinese as the medium of instruction. Applicants should provide Chinese proficiency test score recognized by our school, or proof that their prior degree program was taught in Chinese. Accepted tests are not limited to HSK.': t('Chinese-medium programme; applicants must provide a school-recognized Chinese proficiency test score (including but not limited to HSK) or proof that their prior degree programme was taught in Chinese', '中文授课项目；申请者须提供学院认可的中文考试成绩（包括但不限于HSK）或前置学位课程以中文授课的证明'),
  'other::No language-test threshold is stated on the official program page': t('No language-test threshold is stated on the official programme page', '官方专业页面未载明语言考试门槛'),
  'other::English or Chinese proficiency required per bilingual track (see official guide)': t('English or Chinese proficiency required per bilingual track (see the official guide)', '按双语方向要求英语或汉语能力（见官方招生简章）'),
  'HSK::5级210分及以上；高中阶段中文授课者可提供高中授课语言证明代替HSK证书；马来西亚华文独立中学学生可提交统考（UEC）成绩单作为替代文件。': t('HSK Level 5 (210 or above); applicants taught in Chinese in senior high school may submit proof of Chinese-medium high-school instruction instead of an HSK certificate, and Malaysian Independent Chinese Secondary School students may submit UEC transcripts', 'HSK五级210分及以上；高中阶段中文授课者可提供高中授课语言证明代替HSK证书，马来西亚华文独立中学学生可提交统考（UEC）成绩单'),
  'HSK::Chinese-medium: HSK level5 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK.': t('HSK Level 5 (210 or above) for Chinese-medium study; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK', '中文授课须达HSK五级210分及以上；前置学位以中文授课的高校证明可替代HSK成绩'),
  'HSK::Chinese-medium: HSK level4 with210 points or above; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK.': t('HSK Level 4 (210 or above) for Chinese-medium study; a university certificate showing Chinese as the prior-degree teaching medium may replace HSK', '中文授课须达HSK四级210分及以上；前置学位以中文授课的高校证明可替代HSK成绩'),
}
const NOTE_EN: Record<string, string> = {
  '申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；': 'Application window: 30 September 2026 to 31 May 2027 (CSC Type B applicants should wait for the 2027 scholarship guide before applying). Application fee: CNY 500 paid online after admission (waived for CSC recipients). Tuition shown is for reference only; final tuition and scholarship follow the Tianjin University admission notice. Autumn registration is normally late August to early September; new students must bring original degree certificates and official verification letters for eligibility re-check. Medical and accidental-injury insurance: CNY 800/year.',
  '申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n首年学费150000元；第二、第三年每年30000元。150000 RMB/year for Year 1; 30000 RMB/year for Year 2–3\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；': 'Application window: 30 September 2026 to 31 May 2027 (CSC Type B applicants should wait for the 2027 scholarship guide before applying). Application fee: CNY 500 paid online after admission (waived for CSC recipients). Year 1 tuition CNY 150,000/year; Years 2–3 CNY 30,000/year (reference figures subject to the admission notice). Autumn registration is normally late August to early September with original degree certificate and verification re-check. Medical and accidental-injury insurance: CNY 800/year.',
  '申请报名起止时间：即日起至2027年5月15日17:00（北京时间）\n截止具体时间：报名截止时间：2027-05-15 17:00:00\n硕士学制：一般为二年；以项目录取通知确认。\n3. 上传申请材料的同时须在线支付申请费（中国政府奖学金申请者也须支付申请费）。请在安全场所上网申请、支付申请费，因自己操作失误或网上支付帐号和密码泄露造成的损失，我院概不负责。网上支付申请费前务必慎重考虑，因各种原因不能申请者，已支付的申请费不予退还。无论申请成功与否，申请费不予退还。\n2. 意外伤害及住院医疗保险费：800元/学年': 'Application deadline: 15 May 2027 at 17:00 (Beijing time). Master duration is generally 2 years, subject to the admission notice. Application fee is paid online when uploading documents (also required for CSC applicants) and is non-refundable regardless of outcome. Accidental-injury and hospitalization medical insurance: CNY 800/academic year.',
  '2027年秋季入学，一般在9月份。申请时间均为北京时间；自费生申请2026年12月1日开始，2027年5月31日截止。中文授课经管法类学费26000元人民币/年，报名费400元不予退回。本周期不采用中国政府奖学金B类2月20日或厦门大学新生奖学金4月30日截止时间。HSK替代文件仅按官方语言条款提交，不代表免除本专业CSCA考试。': 'Autumn 2027 entry, normally in September; all times Beijing time. Self-funded application window: 1 December 2026 to 31 May 2027. Tuition for Chinese-taught economics/management/law programmes: CNY 26,000/year; non-refundable application fee CNY 400. Separate CSC Type B (20 Feb) and XMU Freshman Scholarship (30 Apr) deadlines do not apply to this cycle. HSK substitutes follow official language rules and do not waive CSCA examinations.',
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
  const ovEn = f.ne + ' is a ' + (durAdj ? durAdj.en + ' ' : '') + deg.tag.en + ' programme offered by ' + locEn + '. Catalogue teaching language: ' + lm.label.en + '; discipline: ' + disc.en + '. ' + (dur ? (durAdj ? '' : 'Recorded duration: ' + dur.en + '. ') : 'Standard duration is not stated in the verified record; confirm on the official page. ') + cy.en + ' (Programme record status: ' + f.ps + ', checked ' + f.va + '.)'
  const ovZh = (f.nz ?? f.ne) + '是' + locZh + '开设的' + (durAdj ? durAdj.zh : '') + deg.tag.zh + '项目。目录标注授课语言为' + lm.label.zh + '，学科归类为' + disc.zh + '。' + (dur ? (durAdj ? '' : '记录学制：' + dur.zh + '。') : '已核实记录未载明标准学制，请以官方页面为准。') + cy.zh + '（项目记录状态：' + f.ps + '，核验于' + f.va + '。）'
  const lrItems = f.lr?.length ? f.lr.map(([k, v]) => LR_TEXT[k + '::' + v] ?? t(k + ' ' + v, k + ' ' + v)) : null
  const lrEn = lrItems ? ' Language benchmark(s) on record: ' + lrItems.map((i) => i.en).join('; ') + '.' + (lrItems.length > 1 ? ' Listed together without stating whether they are alternatives; the university’s notice decides.' : '') : ' No ' + lm.key.en + ' threshold is recorded; confirm accepted tests and scores on the official page.'
  const lrZh = lrItems ? '记录中的语言要求：' + lrItems.map((i) => i.zh).join('；') + '。' + (lrItems.length > 1 ? '记录并列列出，未说明是否为任选其一，以学校招生简章为准。' : '') : '本项目记录中未载明' + lm.key.zh + '门槛；认可的考试及分数请以官方页面为准。'
  const mats: LocalizedText[] = [f.a ? t('Apply through the official application link recorded for this programme and avoid unofficial agents or look-alike sites.', '请通过本项目记录的官方申请链接提交申请，避免使用非官方中介或仿冒网站。') : t('No dedicated application link is recorded for this programme; use the university’s official international admissions page.', '本项目未记录专属申请链接；请使用学校官方国际学生招生页面。'), t('The verified record does not list required documents; use the official programme page linked from this listing for the full checklist.', '已核实记录未列明所需材料；完整清单请以本页链接的官方专业页面为准。')]
  if (f.cy?.note) {
    const [ne, nz] = f.cy.note
    const noteEn = ne || NOTE_EN[nz] || nz
    const noteZh = nz || ne
    if (noteEn || noteZh) mats.push(t('Note from the admission-cycle record: ' + noteEn, '招生批次记录中的说明：' + noteZh))
  }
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
  "tianjin-university": {
    "en": "Tianjin University",
    "zh": "天津大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "tsinghua-university": {
    "en": "Tsinghua University",
    "zh": "清华大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "university-of-international-business-and-economics": {
    "en": "University of International Business and Economics",
    "zh": "对外经济贸易大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "university-of-chinese-academy-of-sciences": {
    "en": "University of Chinese Academy of Sciences",
    "zh": "中国科学院大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "university-of-science-and-technology-beijing": {
    "en": "University of Science and Technology Beijing",
    "zh": "北京科技大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "university-of-science-and-technology-of-china": {
    "en": "University of Science and Technology of China",
    "zh": "中国科学技术大学",
    "ce": "Hefei",
    "cz": "合肥"
  },
  "shanghai-university": {
    "en": "Shanghai University",
    "zh": "上海大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "wenzhou-kean-university": {
    "en": "Wenzhou-Kean University",
    "zh": "温州肯恩大学",
    "ce": "Wenzhou",
    "cz": "温州"
  },
  "wenzhou-university": {
    "en": "Wenzhou University",
    "zh": "温州大学",
    "ce": "Wenzhou",
    "cz": "温州"
  },
  "wuhan-textile-university": {
    "en": "Wuhan Textile University",
    "zh": "武汉纺织大学",
    "ce": "Wuhan",
    "cz": "武汉"
  },
  "wuhan-university": {
    "en": "Wuhan University",
    "zh": "武汉大学",
    "ce": "Wuhan",
    "cz": "武汉"
  },
  "xiamen-university": {
    "en": "Xiamen University",
    "zh": "厦门大学",
    "ce": "Xiamen",
    "cz": "厦门"
  }
}

const FACTS: Fact[] = [
  {
    "s": "tju-master-3b0ffd064df7",
    "u": "tianjin-university",
    "ne": "Industrial Catalysis",
    "nz": "工业催化",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-3d72c44322d9",
    "u": "tianjin-university",
    "ne": "Business Administration",
    "nz": "工商管理学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-3ea8ec86a64b",
    "u": "tianjin-university",
    "ne": "Materials Physics and Chemistry",
    "nz": "材料物理与化学",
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
    "s": "tju-master-472cd7d3c15d",
    "u": "tianjin-university",
    "ne": "Intelligent Medical Engineering",
    "nz": "智能医学工程（工）",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-480a19c25482",
    "u": "tianjin-university",
    "ne": "Biomedical Engineering",
    "nz": "生物医学工程（工）",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-484439615fe4",
    "u": "tianjin-university",
    "ne": "Master of Philosophy in Laws",
    "nz": "法学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-4928ae172379",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-4a2541e49e27",
    "u": "tianjin-university",
    "ne": "Mathematics",
    "nz": "数学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-4bafabe8654f",
    "u": "tianjin-university",
    "ne": "Geotechnical Mechanics and Engineering",
    "nz": "岩土力学与工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-4cb79e128a18",
    "u": "tianjin-university",
    "ne": "Instruments Science and Technology",
    "nz": "仪器科学与技术",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-59e7cc6ae4cb",
    "u": "tianjin-university",
    "ne": "Urban Planning",
    "nz": "城乡规划",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-5a1ec71f47db",
    "u": "tianjin-university",
    "ne": "Graduate Education",
    "nz": "研究生教育学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-5e3c2cf93af5",
    "u": "tianjin-university",
    "ne": "Chemical Energy Industry",
    "nz": "能源化工",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-5ed2f0826643",
    "u": "tianjin-university",
    "ne": "Environmental Science",
    "nz": "环境科学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-5f7fa98912bf",
    "u": "tianjin-university",
    "ne": "Artificial Intelligence and Big Data",
    "nz": "人工智能与大数据",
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
        150000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n首年学费150000元；第二、第三年每年30000元。150000 RMB/year for Year 1; 30000 RMB/year for Year 2–3\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-636849f64606",
    "u": "tianjin-university",
    "ne": "Heat Supply, Gas Supply, Ventilation and Air-conditioner Engineering",
    "nz": "供热、供燃气、通风及空调工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-692b09ab0250",
    "u": "tianjin-university",
    "ne": "Renewable Energy Construction Engineering",
    "nz": "新能源建设工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-6d671ffb2fc8",
    "u": "tianjin-university",
    "ne": "Integrated Circuit Science and Engineering",
    "nz": "集成电路科学与工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-71772bff255d",
    "u": "tianjin-university",
    "ne": "Juris Master",
    "nz": "法律（非法学）",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-728dc478c935",
    "u": "tianjin-university",
    "ne": "Chemical Process Machinery",
    "nz": "化工过程机械",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-74de3c6ddf47",
    "u": "tianjin-university",
    "ne": "Biomedical Engineering",
    "nz": "生物医学工程（医）",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-78646b1014b6",
    "u": "tianjin-university",
    "ne": "Applied Chemistry",
    "nz": "应用化学（电化学方向）",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-78e5900b72bf",
    "u": "tianjin-university",
    "ne": "Applied Psychology",
    "nz": "心理学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-7b15e1c41571",
    "u": "tianjin-university",
    "ne": "Environmental Engineering",
    "nz": "环境工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-7b1927324648",
    "u": "tianjin-university",
    "ne": "Civil Engineering",
    "nz": "土木工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-7ff70a5fe026",
    "u": "tianjin-university",
    "ne": "Chinese Literature",
    "nz": "中国语言文学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 24,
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-8155da0b2984",
    "u": "tianjin-university",
    "ne": "Biophysics",
    "nz": "生物物理学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-82d1e3f61f3e",
    "u": "tianjin-university",
    "ne": "Electronic Science and Technology",
    "nz": "电子科学与技术",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-85e8916ac231",
    "u": "tianjin-university",
    "ne": "Polymer Materials Engineering",
    "nz": "高分子材料工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-8a6916411d8f",
    "u": "tianjin-university",
    "ne": "Polymer Materials Science and Engineering",
    "nz": "高分子材料科学与工程",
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
    "s": "tju-master-8b831d08c9c2",
    "u": "tianjin-university",
    "ne": "Electrical Engineering",
    "nz": "电气工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-8ec9dde5d547",
    "u": "tianjin-university",
    "ne": "Mechanical Engineering",
    "nz": "机械工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-9138eb299f6f",
    "u": "tianjin-university",
    "ne": "Geography",
    "nz": "地理学",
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
    "s": "tju-master-982a99b04389",
    "u": "tianjin-university",
    "ne": "Design",
    "nz": "设计",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-9cbc53f54ae3",
    "u": "tianjin-university",
    "ne": "Applied Chemistry",
    "nz": "应用化学（精细化工方向）",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-a3379bb257e0",
    "u": "tianjin-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-a5d35055ef93",
    "u": "tianjin-university",
    "ne": "Mechanics",
    "nz": "力学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-a73f698d2b2a",
    "u": "tianjin-university",
    "ne": "Control Science and Engineering",
    "nz": "控制科学与工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-ab600c842c5d",
    "u": "tianjin-university",
    "ne": "Energy Storage Science and Engineering",
    "nz": "储能科学与工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-abd383a90785",
    "u": "tianjin-university",
    "ne": "Synthetic Biology",
    "nz": "合成生物学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-ac85bf901844",
    "u": "tianjin-university",
    "ne": "Information and Communication Engineering",
    "nz": "信息与通信工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-b6892aac4447",
    "u": "tianjin-university",
    "ne": "Chemical Engineering",
    "nz": "化学工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-b7dd078a2aa3",
    "u": "tianjin-university",
    "ne": "Architecture",
    "nz": "建筑",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-c1082a39cf09",
    "u": "tianjin-university",
    "ne": "Intercultural Education",
    "nz": "跨文化教育",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-c40ed8e61eb5",
    "u": "tianjin-university",
    "ne": "Biology",
    "nz": "生物学",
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
        150000,
        "academic-year",
        "reference"
      ],
      "fee": 500,
      "note": [
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n首年学费150000元；第二、第三年每年30000元。150000 RMB/year for Year 1; 30000 RMB/year for Year 2–3\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-c6b83a6b5413",
    "u": "tianjin-university",
    "ne": "Marine Economic Management",
    "nz": "海洋经济管理",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-c70ec2eb94fd",
    "u": "tianjin-university",
    "ne": "Disaster and Emergency Medicine",
    "nz": "救援医学（医）",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-c7525c01b6f3",
    "u": "tianjin-university",
    "ne": "Marine Resources and Environment",
    "nz": "海洋资源与环境",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-c754e90f34d0",
    "u": "tianjin-university",
    "ne": "Power Engineering and Engineering Thermophysics",
    "nz": "动力工程及工程热物理",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-c9be51e947b3",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-cb542b37a2a5",
    "u": "tianjin-university",
    "ne": "Material Science",
    "nz": "材料学",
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
    "s": "tju-master-ccced1343c72",
    "u": "tianjin-university",
    "ne": "English Language and Literature",
    "nz": "英文语言文学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-ce9c5797777f",
    "u": "tianjin-university",
    "ne": "System Engineering",
    "nz": "系统工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-d0449b2d2b70",
    "u": "tianjin-university",
    "ne": "Marine Technology",
    "nz": "海洋技术",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-d073f5d6c7fb",
    "u": "tianjin-university",
    "ne": "Ocean and Naval Structure Engineering",
    "nz": "船舶与海洋工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-d1eeaea06104",
    "u": "tianjin-university",
    "ne": "Hydraulic Engineering",
    "nz": "水利工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-d35267d059ae",
    "u": "tianjin-university",
    "ne": "Pedagogy",
    "nz": "教育学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-d51bd164b71b",
    "u": "tianjin-university",
    "ne": "Energy Chemical Engineering",
    "nz": "能源化工",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-d59fc7ac1ad4",
    "u": "tianjin-university",
    "ne": "Resources and Environment",
    "nz": "资源与环境",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-dcfe4b82439a",
    "u": "tianjin-university",
    "ne": "Optical Engineering",
    "nz": "光学工程",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-e2e870f9836d",
    "u": "tianjin-university",
    "ne": "Public Administration",
    "nz": "公共管理学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-ec8f6176c03e",
    "u": "tianjin-university",
    "ne": "Physics",
    "nz": "物理学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-ed382dea07d5",
    "u": "tianjin-university",
    "ne": "International Chinese Language Education",
    "nz": "国际中文教育",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 24,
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-f5f32688db80",
    "u": "tianjin-university",
    "ne": "Foreign Linguistics and Applied Linguistics",
    "nz": "外国语言学及应用语言学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-f742ddbec997",
    "u": "tianjin-university",
    "ne": "Biology",
    "nz": "生物学",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tju-master-fcd83bfbfdcc",
    "u": "tianjin-university",
    "ne": "Industrial Design",
    "nz": "工业设计",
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
        "",
        "申请时间：2026年9月30日至2027年5月31日（中国政府奖学金B类申请者请务必在我校发布2027年奖学金招生简章后再进行申请。）\n1.报名费：500元（录取后线上缴纳，中国政府奖学金获得者无需支付）；\n备注：此学费标准仅供参考，学费和奖学金以天津大学录取通知书为准。\n2.天津大学秋季注册时间通常为8月底至9月初，新生入学时须携带所要求的学位证原件供学校复核入学资格，并提供毕业学校或认证机构出具的学位证明认证件原件。经验证不符合入学条件者，取消入学资格。\n本招生信息对应自费/普通申请时间；中国政府奖学金B类另待2027年奖学金招生简章。\n3.意外伤害及住院医疗保险费：800元/年；"
      ]
    }
  },
  {
    "s": "tsinghua-sigs-085404-01-master",
    "u": "tsinghua-university",
    "ne": "Computer Technology",
    "nz": "计算机技术",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 24,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "lr": [
      [
        "other",
        "本项目为中文授课项目。申请者需提供我院认可的中文考试成绩或前置学位课程以中文授课的证明。可接受的考试包括但不限于HSK(汉语水平考试)等。\n\nThis program takes Chinese as the medium of instruction. Applicants should provide Chinese proficiency test score recognized by our school, or proof that their prior degree program was taught in Chinese. Accepted tests are not limited to HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "cl": "2027-05-15",
      "tu": [
        33000,
        "academic-year",
        "confirmed"
      ],
      "fee": 800,
      "note": [
        "",
        "申请报名起止时间：即日起至2027年5月15日17:00（北京时间）\n截止具体时间：报名截止时间：2027-05-15 17:00:00\n硕士学制：一般为二年；以项目录取通知确认。\n3. 上传申请材料的同时须在线支付申请费（中国政府奖学金申请者也须支付申请费）。请在安全场所上网申请、支付申请费，因自己操作失误或网上支付帐号和密码泄露造成的损失，我院概不负责。网上支付申请费前务必慎重考虑，因各种原因不能申请者，已支付的申请费不予退还。无论申请成功与否，申请费不予退还。\n2. 意外伤害及住院医疗保险费：800元/学年"
      ]
    }
  },
  {
    "s": "tsinghua-university-business-administration-master",
    "u": "tsinghua-university",
    "ne": "Business Administration",
    "nz": "工商管理",
    "d": "master",
    "c": "business",
    "l": "U",
    "v": "identity",
    "ps": "archived",
    "va": "2026-08-26"
  },
  {
    "s": "tsinghua-university-master-9003b7dbb7fb61c2390b8141",
    "u": "tsinghua-university",
    "ne": "Master of Finance Program",
    "nz": "金融硕士项目",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "uibe-international-foundation-spring-2027",
    "u": "university-of-international-business-and-economics",
    "ne": "International Foundation Program — Spring 2027",
    "nz": "国际学生预科项目（2027年春季）",
    "d": "foundation",
    "c": "business",
    "l": "U",
    "m": 4,
    "a": true,
    "v": "facts",
    "ps": "stale",
    "va": "2026-07-28",
    "lr": [
      [
        "other",
        "No language-test threshold is stated on the official program page"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "op": "2026-10-01",
      "cl": "2026-12-31",
      "tu": [
        15600,
        "semester",
        "confirmed"
      ],
      "fee": 660,
      "note": [
        "The official recurring window is October 1–December 31 for the February–June spring semester and may close earlier when places are filled. The program lasts about 16 weeks. A CNY 2,000 non-refundable tuition deposit is credited toward tuition; the one-year option costs CNY 30,300.",
        "官方年度规则为春季学期（2月至6月）在10月1日至12月31日申请，名额满时可能提前关闭；项目约16周。2,000元不可退学费定金计入学费，一学年选项学费30,300元。"
      ]
    }
  },
  {
    "s": "university-of-chinese-academy-of-sciences-master-f4b7596dca626c646bf030fa",
    "u": "university-of-chinese-academy-of-sciences",
    "ne": "Innovation Management",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "university-of-international-business-and-economics-bachelor-b105b1cd91164de046858a10",
    "u": "university-of-international-business-and-economics",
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
    "s": "university-of-science-and-technology-beijing-bachelor-3005c11823218f5c89a7d1cc",
    "u": "university-of-science-and-technology-beijing",
    "ne": "“汉语言+人工智能”北科-北语联合学士学位项目",
    "nz": "“汉语言+人工智能”北科-北语联合学士学位项目",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "university-of-science-and-technology-beijing-computer-science-and-techno",
    "u": "university-of-science-and-technology-beijing",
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
    "s": "university-of-science-and-technology-of-china-bachelor-3bd32496e540becd152bfe3b",
    "u": "university-of-science-and-technology-of-china",
    "ne": "Electronic Information Engineering",
    "nz": "电子信息工程",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "university-of-science-and-technology-of-china-bachelor-3bfcf9de746cfa7c6bbf2f34",
    "u": "university-of-science-and-technology-of-china",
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
    "s": "university-of-science-and-technology-of-china-bachelor-52d2329664353c77c6b8c421",
    "u": "university-of-science-and-technology-of-china",
    "ne": "Artificial Intelligence",
    "nz": "人工智能",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "university-of-science-and-technology-of-china-bachelor-c26d01de4e178d4c5e435e39",
    "u": "university-of-science-and-technology-of-china",
    "ne": "Data Science and Big Data Technology",
    "nz": "数据科学与大数据技术",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "university-of-science-and-technology-of-china-bachelor-cbc47a9d8c0397b779823cb8",
    "u": "university-of-science-and-technology-of-china",
    "ne": "Cybersecurity",
    "nz": "网络空间安全",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-10"
  },
  {
    "s": "university-of-science-and-technology-of-china-chemistry-bachelor",
    "u": "university-of-science-and-technology-of-china",
    "ne": "Chemistry",
    "nz": "化学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "university-of-science-and-technology-of-china-physics-bachelor",
    "u": "university-of-science-and-technology-of-china",
    "ne": "Physics",
    "nz": "物理学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "ustb-environmental-science-and-engineering-master-chinese",
    "u": "university-of-science-and-technology-beijing",
    "ne": "Environmental Science and Engineering",
    "nz": "环境科学与工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 24,
    "mx": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "op": "2026-11-01",
      "cl": "2027-06-15",
      "tu": [
        31600,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "2027 general graduate-admission scope for the Chinese-taught master route, with the published application period 1 November 2026 to 15 June 2027. Scholarship application periods and scholarship-specific age criteria differ and are not applied to this general window. Enrollment is generally in early September; the exact date is determined by the Admission Notice and official email. Tuition is CNY31,600 per year and the application fee is CNY600, non-refundable regardless of admission outcome. The standard master duration is generally 2–3 years; the catalogue supplies no major-specific narrower duration, and no full-time label or specific named master award is inferred. Manual confirmation is required for the unresolved age boundary: both 2027 graduate guides say generally 40 years old or younger (Chinese: 一般40周岁（含）以下), whereas the 2027 English prospectus master column says Under the age of 40. No source-priority statement was found, so neither a unified age threshold nor an age-based eligibility match is asserted. The personal-statement length is 硕士1000字以上 in the Chinese graduate guide and At least 1,000 words in the English graduate guide; the English prospectus also says Above 1000 Words. All are retained without converting characters to words or imposing a resolved count boundary. HSK5 is required, but no numeric score, certificate expiry period or Chinese-medium exemption is established in the reviewed general guides. Supervisor acceptance and published research evidence are optional. This is a master route: no undergraduate CSCA or English-track IELTS/TOEFL conditions are imported. New students must bring original degree and graduation certificates for enrollment re-verification. The official HTTPS application portal was reachable with standard TLS and HTTP200, displaying bilingual Online Application/Pick-up Services and a 2027 admission notice; no account was accessed or application submitted.",
        "适用2027一般研究生招生的中文硕士路线，公布申请期为2026年11月1日至2027年6月15日；奖学金申请时间及专门年龄标准另定，不移植到本一般窗口。通常每年9月初入学，精确日期以录取通知书和官方邮件为准。中文硕士学费每年31600元，报名费600元且无论是否录取均不退。硕士学制一般2–3年，目录未逐专业缩小范围，未推定全日制属性或具体命名的硕士学位类型。年龄边界须人工确认：两份2027研究生专项指南写“一般40周岁（含）以下”/generally40 years old or younger，而2027英文总招生介绍的硕士列写“Under the age of 40”；未找到版本优先声明，不断言统一年龄门槛、不用于年龄资格匹配。个人陈述中文原文“硕士1000字以上”，英文研究生指南“At least 1,000 words”，英文总介绍另写“Above 1000 Words”，均保留，不作字词换算或统一边界。须通过HSK五级，所核一般指南未给出数字分数、证书年限或中文前置学历免试。导师接收函及论文等研究成果为可选材料。不移植本科CSCA或英文授课路线的雅思、托福要求。报到时需携带学位证及毕业证原件复审入学资格。校方HTTPS入口已通过普通TLS读取、HTTP200，显示中英在线申请、申请跟进及2027招生公告；未登录账户或提交申请。"
      ]
    }
  },
  {
    "s": "ustb-information-and-communications-engineering-master-chinese",
    "u": "university-of-science-and-technology-beijing",
    "ne": "Information and Communications Engineering",
    "nz": "信息与通信工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 24,
    "mx": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "op": "2026-11-01",
      "cl": "2027-06-15",
      "tu": [
        31600,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "2027 general graduate-admission scope for the Chinese-taught master route, with the published application period 1 November 2026 to 15 June 2027. Scholarship application periods and scholarship-specific age criteria differ and are not applied to this general window. Enrollment is generally in early September; the exact date is determined by the Admission Notice and official email. Tuition is CNY31,600 per year and the application fee is CNY600, non-refundable regardless of admission outcome. The standard master duration is generally 2–3 years; the catalogue supplies no major-specific narrower duration, and no full-time label or specific named master award is inferred. Manual confirmation is required for the unresolved age boundary: both 2027 graduate guides say generally 40 years old or younger (Chinese: 一般40周岁（含）以下), whereas the 2027 English prospectus master column says Under the age of 40. No source-priority statement was found, so neither a unified age threshold nor an age-based eligibility match is asserted. The personal-statement length is 硕士1000字以上 in the Chinese graduate guide and At least 1,000 words in the English graduate guide; the English prospectus also says Above 1000 Words. All are retained without converting characters to words or imposing a resolved count boundary. HSK5 is required, but no numeric score, certificate expiry period or Chinese-medium exemption is established in the reviewed general guides. Supervisor acceptance and published research evidence are optional. This is a master route: no undergraduate CSCA or English-track IELTS/TOEFL conditions are imported. New students must bring original degree and graduation certificates for enrollment re-verification. The official HTTPS application portal was reachable with standard TLS and HTTP200, displaying bilingual Online Application/Pick-up Services and a 2027 admission notice; no account was accessed or application submitted.",
        "适用2027一般研究生招生的中文硕士路线，公布申请期为2026年11月1日至2027年6月15日；奖学金申请时间及专门年龄标准另定，不移植到本一般窗口。通常每年9月初入学，精确日期以录取通知书和官方邮件为准。中文硕士学费每年31600元，报名费600元且无论是否录取均不退。硕士学制一般2–3年，目录未逐专业缩小范围，未推定全日制属性或具体命名的硕士学位类型。年龄边界须人工确认：两份2027研究生专项指南写“一般40周岁（含）以下”/generally40 years old or younger，而2027英文总招生介绍的硕士列写“Under the age of 40”；未找到版本优先声明，不断言统一年龄门槛、不用于年龄资格匹配。个人陈述中文原文“硕士1000字以上”，英文研究生指南“At least 1,000 words”，英文总介绍另写“Above 1000 Words”，均保留，不作字词换算或统一边界。须通过HSK五级，所核一般指南未给出数字分数、证书年限或中文前置学历免试。导师接收函及论文等研究成果为可选材料。不移植本科CSCA或英文授课路线的雅思、托福要求。报到时需携带学位证及毕业证原件复审入学资格。校方HTTPS入口已通过普通TLS读取、HTTP200，显示中英在线申请、申请跟进及2027招生公告；未登录账户或提交申请。"
      ]
    }
  },
  {
    "s": "ustb-management-science-and-engineering-master-chinese",
    "u": "university-of-science-and-technology-beijing",
    "ne": "Management Science and Engineering",
    "nz": "管理科学与工程",
    "d": "master",
    "c": "business",
    "l": "C",
    "m": 24,
    "mx": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "op": "2026-11-01",
      "cl": "2027-06-15",
      "tu": [
        31600,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "2027 general graduate-admission scope for the Chinese-taught master route, with the published application period 1 November 2026 to 15 June 2027. Scholarship application periods and scholarship-specific age criteria differ and are not applied to this general window. Enrollment is generally in early September; the exact date is determined by the Admission Notice and official email. Tuition is CNY31,600 per year and the application fee is CNY600, non-refundable regardless of admission outcome. The standard master duration is generally 2–3 years; the catalogue supplies no major-specific narrower duration, and no full-time label or specific named master award is inferred. Manual confirmation is required for the unresolved age boundary: both 2027 graduate guides say generally 40 years old or younger (Chinese: 一般40周岁（含）以下), whereas the 2027 English prospectus master column says Under the age of 40. No source-priority statement was found, so neither a unified age threshold nor an age-based eligibility match is asserted. The personal-statement length is 硕士1000字以上 in the Chinese graduate guide and At least 1,000 words in the English graduate guide; the English prospectus also says Above 1000 Words. All are retained without converting characters to words or imposing a resolved count boundary. HSK5 is required, but no numeric score, certificate expiry period or Chinese-medium exemption is established in the reviewed general guides. Supervisor acceptance and published research evidence are optional. This is a master route: no undergraduate CSCA or English-track IELTS/TOEFL conditions are imported. New students must bring original degree and graduation certificates for enrollment re-verification. The official HTTPS application portal was reachable with standard TLS and HTTP200, displaying bilingual Online Application/Pick-up Services and a 2027 admission notice; no account was accessed or application submitted.",
        "适用2027一般研究生招生的中文硕士路线，公布申请期为2026年11月1日至2027年6月15日；奖学金申请时间及专门年龄标准另定，不移植到本一般窗口。通常每年9月初入学，精确日期以录取通知书和官方邮件为准。中文硕士学费每年31600元，报名费600元且无论是否录取均不退。硕士学制一般2–3年，目录未逐专业缩小范围，未推定全日制属性或具体命名的硕士学位类型。年龄边界须人工确认：两份2027研究生专项指南写“一般40周岁（含）以下”/generally40 years old or younger，而2027英文总招生介绍的硕士列写“Under the age of 40”；未找到版本优先声明，不断言统一年龄门槛、不用于年龄资格匹配。个人陈述中文原文“硕士1000字以上”，英文研究生指南“At least 1,000 words”，英文总介绍另写“Above 1000 Words”，均保留，不作字词换算或统一边界。须通过HSK五级，所核一般指南未给出数字分数、证书年限或中文前置学历免试。导师接收函及论文等研究成果为可选材料。不移植本科CSCA或英文授课路线的雅思、托福要求。报到时需携带学位证及毕业证原件复审入学资格。校方HTTPS入口已通过普通TLS读取、HTTP200，显示中英在线申请、申请跟进及2027招生公告；未登录账户或提交申请。"
      ]
    }
  },
  {
    "s": "ustb-metallurgical-engineering-master-chinese",
    "u": "university-of-science-and-technology-beijing",
    "ne": "Metallurgical Engineering",
    "nz": "冶金工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 24,
    "mx": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "op": "2026-11-01",
      "cl": "2027-06-15",
      "tu": [
        31600,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "2027 general graduate-admission scope for the Chinese-taught master route, with the published application period 1 November 2026 to 15 June 2027. Scholarship application periods and scholarship-specific age criteria differ and are not applied to this general window. Enrollment is generally in early September; the exact date is determined by the Admission Notice and official email. Tuition is CNY31,600 per year and the application fee is CNY600, non-refundable regardless of admission outcome. The standard master duration is generally 2–3 years; the catalogue supplies no major-specific narrower duration, and no full-time label or specific named master award is inferred. Manual confirmation is required for the unresolved age boundary: both 2027 graduate guides say generally 40 years old or younger (Chinese: 一般40周岁（含）以下), whereas the 2027 English prospectus master column says Under the age of 40. No source-priority statement was found, so neither a unified age threshold nor an age-based eligibility match is asserted. The personal-statement length is 硕士1000字以上 in the Chinese graduate guide and At least 1,000 words in the English graduate guide; the English prospectus also says Above 1000 Words. All are retained without converting characters to words or imposing a resolved count boundary. HSK5 is required, but no numeric score, certificate expiry period or Chinese-medium exemption is established in the reviewed general guides. Supervisor acceptance and published research evidence are optional. This is a master route: no undergraduate CSCA or English-track IELTS/TOEFL conditions are imported. New students must bring original degree and graduation certificates for enrollment re-verification. The official HTTPS application portal was reachable with standard TLS and HTTP200, displaying bilingual Online Application/Pick-up Services and a 2027 admission notice; no account was accessed or application submitted.",
        "适用2027一般研究生招生的中文硕士路线，公布申请期为2026年11月1日至2027年6月15日；奖学金申请时间及专门年龄标准另定，不移植到本一般窗口。通常每年9月初入学，精确日期以录取通知书和官方邮件为准。中文硕士学费每年31600元，报名费600元且无论是否录取均不退。硕士学制一般2–3年，目录未逐专业缩小范围，未推定全日制属性或具体命名的硕士学位类型。年龄边界须人工确认：两份2027研究生专项指南写“一般40周岁（含）以下”/generally40 years old or younger，而2027英文总招生介绍的硕士列写“Under the age of 40”；未找到版本优先声明，不断言统一年龄门槛、不用于年龄资格匹配。个人陈述中文原文“硕士1000字以上”，英文研究生指南“At least 1,000 words”，英文总介绍另写“Above 1000 Words”，均保留，不作字词换算或统一边界。须通过HSK五级，所核一般指南未给出数字分数、证书年限或中文前置学历免试。导师接收函及论文等研究成果为可选材料。不移植本科CSCA或英文授课路线的雅思、托福要求。报到时需携带学位证及毕业证原件复审入学资格。校方HTTPS入口已通过普通TLS读取、HTTP200，显示中英在线申请、申请跟进及2027招生公告；未登录账户或提交申请。"
      ]
    }
  },
  {
    "s": "ustb-safety-science-and-engineering-master-chinese",
    "u": "university-of-science-and-technology-beijing",
    "ne": "Safety Science and Engineering",
    "nz": "安全科学与工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 24,
    "mx": 36,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "op": "2026-11-01",
      "cl": "2027-06-15",
      "tu": [
        31600,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "2027 general graduate-admission scope for the Chinese-taught master route, with the published application period 1 November 2026 to 15 June 2027. Scholarship application periods and scholarship-specific age criteria differ and are not applied to this general window. Enrollment is generally in early September; the exact date is determined by the Admission Notice and official email. Tuition is CNY31,600 per year and the application fee is CNY600, non-refundable regardless of admission outcome. The standard master duration is generally 2–3 years; the catalogue supplies no major-specific narrower duration, and no full-time label or specific named master award is inferred. Manual confirmation is required for the unresolved age boundary: both 2027 graduate guides say generally 40 years old or younger (Chinese: 一般40周岁（含）以下), whereas the 2027 English prospectus master column says Under the age of 40. No source-priority statement was found, so neither a unified age threshold nor an age-based eligibility match is asserted. The personal-statement length is 硕士1000字以上 in the Chinese graduate guide and At least 1,000 words in the English graduate guide; the English prospectus also says Above 1000 Words. All are retained without converting characters to words or imposing a resolved count boundary. HSK5 is required, but no numeric score, certificate expiry period or Chinese-medium exemption is established in the reviewed general guides. Supervisor acceptance and published research evidence are optional. This is a master route: no undergraduate CSCA or English-track IELTS/TOEFL conditions are imported. New students must bring original degree and graduation certificates for enrollment re-verification. The official HTTPS application portal was reachable with standard TLS and HTTP200, displaying bilingual Online Application/Pick-up Services and a 2027 admission notice; no account was accessed or application submitted.",
        "适用2027一般研究生招生的中文硕士路线，公布申请期为2026年11月1日至2027年6月15日；奖学金申请时间及专门年龄标准另定，不移植到本一般窗口。通常每年9月初入学，精确日期以录取通知书和官方邮件为准。中文硕士学费每年31600元，报名费600元且无论是否录取均不退。硕士学制一般2–3年，目录未逐专业缩小范围，未推定全日制属性或具体命名的硕士学位类型。年龄边界须人工确认：两份2027研究生专项指南写“一般40周岁（含）以下”/generally40 years old or younger，而2027英文总招生介绍的硕士列写“Under the age of 40”；未找到版本优先声明，不断言统一年龄门槛、不用于年龄资格匹配。个人陈述中文原文“硕士1000字以上”，英文研究生指南“At least 1,000 words”，英文总介绍另写“Above 1000 Words”，均保留，不作字词换算或统一边界。须通过HSK五级，所核一般指南未给出数字分数、证书年限或中文前置学历免试。导师接收函及论文等研究成果为可选材料。不移植本科CSCA或英文授课路线的雅思、托福要求。报到时需携带学位证及毕业证原件复审入学资格。校方HTTPS入口已通过普通TLS读取、HTTP200，显示中英在线申请、申请跟进及2027招生公告；未登录账户或提交申请。"
      ]
    }
  },
  {
    "s": "vm-shu-drama-film-professional-master",
    "u": "shanghai-university",
    "ne": "Drama and Film (Professional Master)",
    "nz": "戏剧与影视（专业学位硕士）",
    "d": "master",
    "c": "art-design",
    "l": "C",
    "m": 30,
    "v": "identity",
    "ps": "draft",
    "va": "2026-11-16",
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "previous-cycle-reference",
      "it": "autumn",
      "va": "2026-11-16",
      "tu": [
        29000,
        "academic-year",
        "reference"
      ],
      "note": [
        "2026 historical reference only. No 2027 deadline or fee is inferred.",
        "仅2026历史参考，不推断2027日期或费用。"
      ]
    }
  },
  {
    "s": "vm-tsinghua-sigs-iadi-master",
    "u": "tsinghua-university",
    "ne": "Intelligent Art and Design Innovation",
    "nz": "智能艺术创新设计",
    "d": "master",
    "c": "art-design",
    "l": "B",
    "m": 24,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-12-05",
    "lr": [
      [
        "other",
        "English or Chinese proficiency required per bilingual track (see official guide)"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-12-05",
      "cl": "2027-05-15",
      "note": [
        "Only explicitly reviewed dates and CNY fees are structured. Unknown fees and application charges remain null.",
        "仅结构化经明确复核的日期及人民币学费；未知学费及申请费保持空值。"
      ]
    }
  },
  {
    "s": "wenzhou-kean-university-master-6c850ce8f63eed4c4d39992a",
    "u": "wenzhou-kean-university",
    "ne": "Architecture (M.Arch.)",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-31"
  },
  {
    "s": "wenzhou-university-bachelor-561f8b9a598ef5375478fe66",
    "u": "wenzhou-university",
    "ne": "Business Administration",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "wuhan-textile-university-master-48cc1ec484b222b5b7969be9",
    "u": "wuhan-textile-university",
    "ne": "Master of Translation and Interpreting",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "wuhan-university-master-0d334a10cb7cba3a85fb2753",
    "u": "wuhan-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "xiamen-university-bachelor-chinese-020201k",
    "u": "xiamen-university",
    "ne": "财政学",
    "nz": "财政学",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "5级210分及以上；高中阶段中文授课者可提供高中授课语言证明代替HSK证书；马来西亚华文独立中学学生可提交统考（UEC）成绩单作为替代文件。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "",
        "2027年秋季入学，一般在9月份。申请时间均为北京时间；自费生申请2026年12月1日开始，2027年5月31日截止。中文授课经管法类学费26000元人民币/年，报名费400元不予退回。本周期不采用中国政府奖学金B类2月20日或厦门大学新生奖学金4月30日截止时间。HSK替代文件仅按官方语言条款提交，不代表免除本专业CSCA考试。"
      ]
    }
  },
  {
    "s": "xiamen-university-bachelor-chinese-020202",
    "u": "xiamen-university",
    "ne": "税收学",
    "nz": "税收学",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "5级210分及以上；高中阶段中文授课者可提供高中授课语言证明代替HSK证书；马来西亚华文独立中学学生可提交统考（UEC）成绩单作为替代文件。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "",
        "2027年秋季入学，一般在9月份。申请时间均为北京时间；自费生申请2026年12月1日开始，2027年5月31日截止。中文授课经管法类学费26000元人民币/年，报名费400元不予退回。本周期不采用中国政府奖学金B类2月20日或厦门大学新生奖学金4月30日截止时间。HSK替代文件仅按官方语言条款提交，不代表免除本专业CSCA考试。"
      ]
    }
  },
  {
    "s": "xiamen-university-bachelor-chinese-020301k",
    "u": "xiamen-university",
    "ne": "金融学",
    "nz": "金融学",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "5级210分及以上；高中阶段中文授课者可提供高中授课语言证明代替HSK证书；马来西亚华文独立中学学生可提交统考（UEC）成绩单作为替代文件。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "",
        "2027年秋季入学，一般在9月份。申请时间均为北京时间；自费生申请2026年12月1日开始，2027年5月31日截止。中文授课经管法类学费26000元人民币/年，报名费400元不予退回。本周期不采用中国政府奖学金B类2月20日或厦门大学新生奖学金4月30日截止时间。HSK替代文件仅按官方语言条款提交，不代表免除本专业CSCA考试。"
      ]
    }
  },
  {
    "s": "xiamen-university-bachelor-chinese-020302",
    "u": "xiamen-university",
    "ne": "金融工程",
    "nz": "金融工程",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "5级210分及以上；高中阶段中文授课者可提供高中授课语言证明代替HSK证书；马来西亚华文独立中学学生可提交统考（UEC）成绩单作为替代文件。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "",
        "2027年秋季入学，一般在9月份。申请时间均为北京时间；自费生申请2026年12月1日开始，2027年5月31日截止。中文授课经管法类学费26000元人民币/年，报名费400元不予退回。本周期不采用中国政府奖学金B类2月20日或厦门大学新生奖学金4月30日截止时间。HSK替代文件仅按官方语言条款提交，不代表免除本专业CSCA考试。"
      ]
    }
  },
  {
    "s": "xiamen-university-bachelor-chinese-020401",
    "u": "xiamen-university",
    "ne": "国际经济与贸易",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "lr": [
      [
        "HSK",
        "5级210分及以上；高中阶段中文授课者可提供高中授课语言证明代替HSK证书；马来西亚华文独立中学学生可提交统考（UEC）成绩单作为替代文件。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-17",
      "op": "2026-12-01",
      "cl": "2027-05-31",
      "tu": [
        26000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "",
        "2027年秋季入学，一般在9月份。申请时间均为北京时间；自费生申请2026年12月1日开始，2027年5月31日截止。中文授课经管法类学费26000元人民币/年，报名费400元不予退回。本周期不采用中国政府奖学金B类2月20日或厦门大学新生奖学金4月30日截止时间。HSK替代文件仅按官方语言条款提交，不代表免除本专业CSCA考试。"
      ]
    }
  },
  {
    "s": "xiamen-university-doctorate-chinese-010100-1d212891",
    "u": "xiamen-university",
    "ne": "Philosophy",
    "nz": "哲学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-030101-4d40fd13",
    "u": "xiamen-university",
    "ne": "Jurisprudence",
    "nz": "法学理论",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-030103-4d40fd13",
    "u": "xiamen-university",
    "ne": "Constitutional Law and Administrative Law",
    "nz": "宪法学与行政法学",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-030104-4d40fd13",
    "u": "xiamen-university",
    "ne": "Criminal Law",
    "nz": "刑法学",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-030105-4d40fd13",
    "u": "xiamen-university",
    "ne": "Civil and Commercial Law",
    "nz": "民商法学",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-030106-4d40fd13",
    "u": "xiamen-university",
    "ne": "Procedural Law",
    "nz": "诉讼法学",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-030107-4d40fd13",
    "u": "xiamen-university",
    "ne": "Economic Law",
    "nz": "经济法学",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-030108-4d40fd13",
    "u": "xiamen-university",
    "ne": "Environment and Resources Protection Law",
    "nz": "环境与资源保护法学",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-030109-4d40fd13",
    "u": "xiamen-university",
    "ne": "International Law",
    "nz": "国际法学",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-0301z1-d25f127b",
    "u": "xiamen-university",
    "ne": "Intellectual Property Law",
    "nz": "知识产权法学",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-0301z2-4d40fd13",
    "u": "xiamen-university",
    "ne": "Fiscal and Tax Law",
    "nz": "财税法学",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-0301z3-4d40fd13",
    "u": "xiamen-university",
    "ne": "Law of the Sea",
    "nz": "海洋法学",
    "d": "doctorate",
    "c": "law-ir",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-050101-ae21eadd",
    "u": "xiamen-university",
    "ne": "Theory of Literature and Art",
    "nz": "文艺学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050102-ae21eadd",
    "u": "xiamen-university",
    "ne": "Linguistics and Applied Linguistics",
    "nz": "语言学及应用语言学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050103-ae21eadd",
    "u": "xiamen-university",
    "ne": "Chinese Philology",
    "nz": "汉语言文字学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050105-ae21eadd",
    "u": "xiamen-university",
    "ne": "Ancient Chinese Literature",
    "nz": "中国古代文学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050106-ae21eadd",
    "u": "xiamen-university",
    "ne": "Chinese Modern Contemporary Literature",
    "nz": "中国现当代文学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050108-ae21eadd",
    "u": "xiamen-university",
    "ne": "Comparative Literature and World Literature",
    "nz": "比较文学与世界文学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050201-59970a92",
    "u": "xiamen-university",
    "ne": "English Language and Literature",
    "nz": "英语语言文学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050202-c52fbb35",
    "u": "xiamen-university",
    "ne": "Russian Language and Literature",
    "nz": "俄语语言文学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050203-ec760d25",
    "u": "xiamen-university",
    "ne": "French Language and Literature",
    "nz": "法语语言文学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050204-c52fbb35",
    "u": "xiamen-university",
    "ne": "German Language and Literature",
    "nz": "德语语言文学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050211-c5a0bbdc",
    "u": "xiamen-university",
    "ne": "Foreign Linguistics and Applied Linguistics",
    "nz": "外国语言学及应用语言学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050301-69f1cd62",
    "u": "xiamen-university",
    "ne": "Journalism",
    "nz": "新闻学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-050302-69f1cd62",
    "u": "xiamen-university",
    "ne": "Communication",
    "nz": "传播学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-0503z1-69f1cd62",
    "u": "xiamen-university",
    "ne": "Advertising",
    "nz": "广告学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-060100-57fb15d3",
    "u": "xiamen-university",
    "ne": "Archaeology",
    "nz": "考古学",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-060200-57fb15d3",
    "u": "xiamen-university",
    "ne": "Chinese History",
    "nz": "中国史",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-060300-57fb15d3",
    "u": "xiamen-university",
    "ne": "World History",
    "nz": "世界史",
    "d": "doctorate",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
    "s": "xiamen-university-doctorate-chinese-070101-98643ef9",
    "u": "xiamen-university",
    "ne": "Fundamental Mathematics",
    "nz": "基础数学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-070102-98643ef9",
    "u": "xiamen-university",
    "ne": "Computational Mathematics",
    "nz": "计算数学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-070103-98643ef9",
    "u": "xiamen-university",
    "ne": "Probability Theory and Mathematical Statistics",
    "nz": "概率论与数理统计",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-070104-98643ef9",
    "u": "xiamen-university",
    "ne": "Applied Mathematics",
    "nz": "应用数学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-070201-4a154e07",
    "u": "xiamen-university",
    "ne": "Theoretical Physics",
    "nz": "理论物理",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-070205-4a154e07",
    "u": "xiamen-university",
    "ne": "Condensed Matter Physics",
    "nz": "凝聚态物理",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-070207-4a154e07",
    "u": "xiamen-university",
    "ne": "Optics",
    "nz": "光学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-0702j4-195b85e3",
    "u": "xiamen-university",
    "ne": "Data Science in Health and Intellectual Medicine",
    "nz": "健康大数据与智能医学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-0702z1-4a154e07",
    "u": "xiamen-university",
    "ne": "Biophysics and Soft Condensed Matter",
    "nz": "生物物理和软凝聚态",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-0702z2-606dc954",
    "u": "xiamen-university",
    "ne": "Astrophysics and Cosmology",
    "nz": "天体物理与宇宙学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-0702z3-4a154e07",
    "u": "xiamen-university",
    "ne": "Quantum Science and Technology",
    "nz": "量子科学与技术",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-070301-d7c6369c",
    "u": "xiamen-university",
    "ne": "Inorganic Chemistry",
    "nz": "无机化学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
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
    "s": "xiamen-university-doctorate-chinese-070302-d7c6369c",
    "u": "xiamen-university",
    "ne": "Analytical Chemistry",
    "nz": "分析化学",
    "d": "doctorate",
    "c": "science",
    "l": "C",
    "m": 48,
    "mx": 96,
    "a": true,
    "v": "complete",
    "ps": "verified",
    "va": "2026-10-14",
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
        34000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Self-funded international admission for autumn 2027: December 1, 2026 to May 31, 2027, Beijing time. Application fee CNY 400 is paid online and non-refundable; unpaid applications are not processed. Tuition is per academic year, excludes textbooks and is subject to approved fee standards. Campus housing is limited; insurance is CNY 800/year.",
        "2027年秋季国际学生自费申请；2026年12月1日至2027年5月31日，北京时间。申请费400元，网上报名时缴纳且不退；未缴费不受理。按学年收费、不含教材，最终以物价部门核准为准。校内床位有限；保险800元/年。"
      ]
    }
  }
]

export const PROGRAM_DETAIL_SHARD_27: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
