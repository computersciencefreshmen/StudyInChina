import type { LocalizedText, ProgramDetails } from '../types'

/**
 * Program detail shard 24 (201 programmes): all remaining uncovered official programmes
 * at universities whose slug starts with m-r, sorted ascending by programme slug.
 *
 * Strictly grounded in content/data/programs.json, universities.json,
 * cities.json and admission-cycles.json; missing course lists, deadlines,
 * teaching languages and fees are never invented.
 */

const t = (en: string, zh: string): LocalizedText => ({ en, zh })
type Degree = 'bachelor' | 'master' | 'doctorate' | 'language' | 'foundation' | 'other'
type Lang = 'C' | 'E' | 'EC' | 'B' | 'TBC' | 'U'
type Cycle = { ay: string; st: string; ds: string; it: string; va: string; op?: string; cl?: string; tu?: [number, string, string]; fee?: number; note?: [string, string] }
type Fact = { s: string; u: string; ne: string; nz?: string; d: Degree; c: string; l: Lang; m?: number; mx?: number; dt?: [string, string]; a?: boolean; v: string; ps: string; va: string; fac?: [string, string]; lr?: [string, string][]; cy?: Cycle }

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
  'HSK::Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK.': t('HSK Level 5, total 180 or above (each subscore at least 60); Malaysian independent Chinese high school UEC may replace HSK', 'HSK五级总分180分及以上（各单项不低于60分）；马来西亚华文独立中学UEC可替代HSK'),
  'HSK::Level 4; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK.': t('HSK Level 4, total 180 or above (each subscore at least 60); Malaysian independent Chinese high school UEC may replace HSK', 'HSK四级总分180分及以上（各单项不低于60分）；马来西亚华文独立中学UEC可替代HSK'),
  'IELTS::5.5 or above, or TOEFL 70 or above (NJU code C288).': t('IELTS 5.5 or above, or TOEFL 70 or above (NJU code C288)', '雅思5.5分及以上，或托福70分及以上（南京大学代码C288）'),
  'HSK::Level 3, 180 for four language/history/philosophy directions; score required for Taiji': t('HSK Level 3 (180) for four language/history/philosophy directions; HSK score required for Taiji Culture', '汉语、历史、哲学四个方向须达HSK三级180分；太极文化方向须提供HSK成绩'),
  'other::HSKK required for four language/history/philosophy directions; preferred for Taiji Culture': t('HSKK required for four language/history/philosophy directions; preferred for Taiji Culture', '汉语、历史、哲学四个方向须提供HSKK成绩；太极文化方向优先考虑提供HSKK成绩'),
  'other::Official Chinese and English versions conflict; confirm the required HSK score with NEU': t('Official Chinese and English versions conflict; confirm the required HSK score with NEU', '官方中英文版本存在冲突；请向东北大学确认所需HSK分数'),
  'HSK::Level 5; minimum score not stated': t('HSK Level 5 (minimum score not stated)', 'HSK五级（未公布最低分数）'),
  'HSK::4级；官方未公布数值最低分。可提交初中和高中汉语授课证明以申请免试，须按学校要求审核。': t('HSK Level 4 (numeric minimum score not published); proof of Chinese-medium junior and senior high school instruction may be submitted to apply for exemption subject to university review', 'HSK四级；官方未公布数值最低分。可提交初中和高中汉语授课证明以申请免试，须按学校要求审核'),
  'other::HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese.': t('HSK Level 5 (200 or above) for Chinese-medium majors; language certificates and exemptions depend on the selected teaching medium', '中文授课专业须达HSK五级200分及以上；语言证书及免试条件以所选授课语种为准'),
  'other::School of Public Policy and Administration requires HSK level 6 (180 or above) for Chinese medium major applicants.\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese.': t('School of Public Policy and Administration requires HSK Level 6 (180 or above) for Chinese-medium major applicants; language certificates and exemptions depend on the selected teaching medium', '公共政策与管理学院中文授课专业须达HSK六级180分及以上；语言证书及免试条件以所选授课语种为准'),
  'HSK::HSK Band 5 or above. The reviewed Chinese-taught master’s requirements do not state a minimum numerical score, test-result validity period or exemption.': t('HSK Band 5 or above (the reviewed Chinese-taught master’s requirements do not state a minimum numerical score, validity period or exemption)', 'HSK五级及以上（所核中文授课硕士要求未公布最低数值分数、有效期或免试规则）'),
  'HSK::Level 3 or equivalent certificate': t('HSK Level 3 or equivalent certificate', 'HSK三级或同等证书'),
  'other::The spring guide lists Chinese-language classes at levels 101/102, 103/104, 201, 202, 301 and 302; it does not publish a minimum entry HSK score. Ask QDU about the appropriate class and any individual language requirements.': t('The spring guide lists Chinese-language classes at levels 101/102, 103/104, 201, 202, 301 and 302 without publishing a minimum entry HSK score; ask QDU about the appropriate class and requirements', '春季简章列出101/102、103/104、201、202、301、302分级汉语班，未公布入学最低HSK分数；具体分班及语言要求请咨询青岛大学'),
  'other::Chinese-language classes are offered at beginner, intermediate and advanced levels. The spring 2027 guide does not publish an entry HSK minimum; choose the programme matching your study plan and confirm the appropriate level with QUST.': t('Chinese-language classes are offered at beginner, intermediate and advanced levels and the spring 2027 guide does not publish an entry HSK minimum; confirm the appropriate level with QUST', '开设初级、中级和高级汉语班，2027春季简章未公布入学最低HSK分数；请结合学习计划向青岛科技大学确认具体分级'),
  'HSK::HSK Level 4 with score 180 or above. International graduates of Chinese-taught undergraduate programmes at universities in China are exempt from providing an HSK certificate.': t('HSK Level 4 with score 180 or above; international graduates of Chinese-taught undergraduate programmes at universities in China are exempt from providing an HSK certificate', 'HSK四级180分及以上；在中国高校完成中文授课本科学历的国际毕业生可免交HSK证书'),
}
const NOTE_EN: Record<string, string> = {
  '2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。': 'Autumn 2027 self-funded undergraduate intake; application window 1 March to 15 May per the official 2027 guide, with CSCA scores due by 15 May. Annual tuition follows the official arts or science/business schedule by catalogue subject/school; registration dates are set in the admission notice. Non-refundable application fee is paid after initial review; insurance is CNY 400/semester; on-campus housing is limited (first come, first served).',
  '本周期仅为2027年中文授课本科自费申请，起止为2026年11月1日至2027年5月31日；官方未说明申请时区。新生按录取通知于2027年8月底至9月初报到，官方未明确注明入学季。HSK要求为4级，未公布数值最低分；初、高中中文授课证明用于申请免试，不代表自动豁免或免除本专业CSCA科目。报名费400元不退，中文授课学费18000元/学年。': '2027 self-funded Chinese-taught undergraduate intake from 1 November 2026 to 31 May 2027 (official timezone and intake season not stated); registration is late August to early September 2027 per the admission notice. HSK Level 4 is required (numeric minimum not published; proof of Chinese-medium junior/senior high school instruction may be used to apply for exemption, without waiving CSCA). Non-refundable application fee CNY 400; tuition CNY 18,000/academic year.',
}
const NOTE_ZH: Record<string, string> = {
  'Intake season and calendar opening date are not explicitly stated; no autumn or opening date is inferred. HSK numeric minimum score is not specified. Malaysian Independent Chinese Secondary School language-certificate waiver is conditional and does not waive CSCA.': '入学季与起报日期未明确载明，不作推定；未公布HSK具体最低分；马来西亚华文独立中学语言证明免试须经审核且不免除CSCA。',
  'Spring HSK4 preparation: March–June 2027; exact dates subject to the admission notice. HSK 3 or an equivalent certificate required. Twenty class hours per week, Monday–Friday mornings; HSK4 vocabulary, grammar, exam practice, mock tests and Chinese culture. Non-Chinese citizens aged 16–35 at the program start in good physical and mental health. Documents: passport; current visa/residence permit for applicants in mainland China; latest diploma and all transcripts (original or notarized); Chinese language certificate; non-criminal record within six months; Foreigner Physical Examination Form valid for six months with the required photo, cross-seal, signatures and seals. Insurance CNY 400/semester; double-room dormitory at Youyi Campus quoted at CNY 600/month, without a published per-person/per-room distinction. Pay tuition in full to reserve a place; tuition is nonrefundable for personal non-enrollment or withdrawal after registration. Admissions: +86-29-88494381, ex.ifp@nwpu.edu.cn. All dates Beijing time. The 2027 page contains 2026 dates for other HSK4 routes and labels its attachment 2026; those routes and the unverified attachment are not used for this Spring cycle. Exact integer duration, instruction language, qualification/award, study-mode category and teaching campus are not announced in this guide. The official linked HTTP application host was independently probed over HTTPS on October 6 and returned HTTP 412; a usable HTTPS application entry remains unconfirmed.': '春季HSK四级备考班：2027年3—6月（具体日期以录取通知书为准）。须具备HSK三级或同等证书；每周一至周五上午共20课时，含HSK四级词汇、语法、模拟考试及中国文化。须为16—35周岁身心健康非中国籍公民；材料包括护照、在华签证/居留许可、最高学历及成绩单（原件或公证件）、汉语水平证书、6个月内无犯罪记录及6个月内有效的《外国人体格检查记录》。保险400元/学期；友谊校区双人间每月600元（未注明按人或按间）；须缴清学费预留名额，个人原因未报到或注册后退学不予退费。咨询：+86-29-88494381，ex.ifp@nwpu.edu.cn（均以北京时间为准）。简章未公布精确整数月学制、授课语言、证书类别、学习形式及授课校区；校方HTTP报名主机HTTPS探测返回412，可用HTTPS入口尚待确认。',
}
const npuNoteZh = (en: string): string => {
  const isPhd = en.includes('Fee Structure for PhD Program')
  const hasCsc = en.includes('carries the ✭')
  return '西北工业大学2027秋季全日制' + (isPhd ? '博士（4年；中文授课38000元/年，英文授课42000元/年）' : '硕士（2.5年；中文授课30000元/年，英文授课33000元/年）') + '仅限秋季入学，分四批申请（北京时间17:00截止）：第一批2026-11-01至2026-12-31，第二批2027-01-01至2027-02-28，第三批2027-03-01至2027-03-31，第四批2027-04-01至2027-04-30（CSC B类2027-02-28截止）。须通过学校官方在线入口申请，报名费600元（约90美元）不退；预录取须缴3000元押金，正常报到注册后于同年12月一次退还。保险800—1800元/年，双人间7200元/年' + (isPhd ? '、单人间10800元/年' : '') + '；8月初网上报到、8月底现场报到。' + (hasCsc ? '本目录专业标有✭，支持CSC中国政府奖学金高水平研究生项目，亦接受自费、校长奖学金及西安“一带一路”奖学金申请。' : '本目录专业未标有✭（不支持CSC高水平研究生项目标注），可申请自费、校长奖学金及西安“一带一路”奖学金。')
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
    const noteZh = nz || NOTE_ZH[ne] || (ne.includes('NPU online application portal') ? npuNoteZh(ne) : ne)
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
  "nanjing-university": {
    "en": "Nanjing University",
    "zh": "南京大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nanjing-university-of-aeronautics-and-astronautics": {
    "en": "Nanjing University of Aeronautics and Astronautics",
    "zh": "南京航空航天大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nanjing-university-of-chinese-medicine": {
    "en": "Nanjing University of Chinese Medicine",
    "zh": "南京中医药大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "nankai-university": {
    "en": "Nankai University",
    "zh": "南开大学",
    "ce": "Tianjin",
    "cz": "天津"
  },
  "northeastern-university-china": {
    "en": "Northeastern University",
    "zh": "东北大学",
    "ce": "Shenyang",
    "cz": "沈阳市"
  },
  "ningbo-university": {
    "en": "Ningbo University",
    "zh": "宁波大学",
    "ce": "Ningbo",
    "cz": "宁波"
  },
  "ningxia-medical-university": {
    "en": "Ningxia Medical University",
    "zh": "宁夏医科大学",
    "ce": "Yinchuan",
    "cz": "银川"
  },
  "ningxia-university": {
    "en": "Ningxia University",
    "zh": "宁夏大学",
    "ce": "Yinchuan",
    "cz": "银川"
  },
  "north-china-university-of-technology": {
    "en": "North China University of Technology",
    "zh": "北方工业大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "northeast-forestry-university": {
    "en": "Northeast Forestry University",
    "zh": "东北林业大学",
    "ce": "Harbin",
    "cz": "哈尔滨"
  },
  "northeast-normal-university": {
    "en": "Northeast Normal University",
    "zh": "东北师范大学",
    "ce": "Changchun",
    "cz": "长春市"
  },
  "northwest-a-and-f-university": {
    "en": "Northwest A&F University",
    "zh": "西北农林科技大学",
    "ce": "Yangling",
    "cz": "杨凌"
  },
  "northwest-normal-university": {
    "en": "Northwest Normal University",
    "zh": "西北师范大学",
    "ce": "Lanzhou",
    "cz": "兰州"
  },
  "northwest-university": {
    "en": "Northwest University",
    "zh": "西北大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "northwestern-polytechnical-university": {
    "en": "Northwestern Polytechnical University",
    "zh": "西北工业大学",
    "ce": "Xi'an",
    "cz": "西安"
  },
  "nanjing-university-of-information-science-and-technology": {
    "en": "Nanjing University of Information Science and Technology",
    "zh": "南京信息工程大学",
    "ce": "Nanjing",
    "cz": "南京"
  },
  "ocean-university-of-china": {
    "en": "Ocean University of China",
    "zh": "中国海洋大学",
    "ce": "Qingdao",
    "cz": "青岛"
  },
  "peking-university": {
    "en": "Peking University",
    "zh": "北京大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "qingdao-university": {
    "en": "Qingdao University",
    "zh": "青岛大学",
    "ce": "Qingdao",
    "cz": "青岛"
  },
  "qingdao-university-of-science-and-technology": {
    "en": "Qingdao University of Science and Technology",
    "zh": "青岛科技大学",
    "ce": "Qingdao",
    "cz": "青岛"
  },
  "renmin-university-of-china": {
    "en": "Renmin University of China",
    "zh": "中国人民大学",
    "ce": "Beijing",
    "cz": "北京"
  },
  "moe-4131010856": {
    "en": "Shanghai University of Engineering Science",
    "zh": "上海工程技术大学",
    "ce": "Shanghai",
    "cz": "上海"
  },
  "macau-university-of-science-and-technology": {
    "en": "Macau University of Science and Technology",
    "zh": "澳门科技大学",
    "ce": "Macao",
    "cz": "澳门"
  }
}

const FACTS: Fact[] = [
  {
    "s": "nanjing-university-biotechnology-bachelor",
    "u": "nanjing-university",
    "ne": "Biotechnology",
    "nz": "生物技术",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Life Sciences",
      "生命科学学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-chemistry-bachelor",
    "u": "nanjing-university",
    "ne": "Chemistry",
    "nz": "化学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Chemistry and Chemical Engineering",
      "化学化工学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-chinese-language-and-literature-bachelor",
    "u": "nanjing-university",
    "ne": "Chinese Language and Literature",
    "nz": "汉语言文学",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Liberal Arts",
      "文学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-chinese-language-bachelor",
    "u": "nanjing-university",
    "ne": "Chinese Language",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "Institute for International Students",
      "海外教育学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 4; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-computer-science-technology-bachelor",
    "u": "nanjing-university",
    "ne": "Computer Science & Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Computer Science",
      "计算机学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-ecology-bachelor",
    "u": "nanjing-university",
    "ne": "Ecology",
    "nz": "生态学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Life Sciences",
      "生命科学学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-editing-publishing-science-bachelor",
    "u": "nanjing-university",
    "ne": "Editing & Publishing Science",
    "nz": "编辑出版学",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "draft",
    "va": "2026-10-13",
    "fac": [
      "School of Information Management",
      "信息管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-electronic-information-science-technology-bachelor",
    "u": "nanjing-university",
    "ne": "Electronic Information Science & Technology",
    "nz": "电子信息科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Electronic Science and Engineering",
      "电子科学与工程学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-english-bachelor",
    "u": "nanjing-university",
    "ne": "English",
    "nz": "英语",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Foreign Studies",
      "外国语学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ],
      [
        "IELTS",
        "5.5 or above, or TOEFL 70 or above (NJU code C288)."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-environmental-engineering-bachelor",
    "u": "nanjing-university",
    "ne": "Environmental Engineering",
    "nz": "环境工程",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of the Environment",
      "环境学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-environmental-science-bachelor",
    "u": "nanjing-university",
    "ne": "Environmental Science",
    "nz": "环境科学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of the Environment",
      "环境学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-financial-engineering-business-school-bachelor",
    "u": "nanjing-university",
    "ne": "Financial Engineering",
    "nz": "金融工程",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "Business School",
      "商学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-financial-engineering-management-engineering-school-bachelor",
    "u": "nanjing-university",
    "ne": "Financial Engineering",
    "nz": "金融工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Management & Engineering",
      "工程管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-financial-management-bachelor",
    "u": "nanjing-university",
    "ne": "Financial Management",
    "nz": "财务管理",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "Business School",
      "商学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-general-administration-bachelor",
    "u": "nanjing-university",
    "ne": "General Administration",
    "nz": "行政管理",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Government",
      "政府管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-geology-bachelor",
    "u": "nanjing-university",
    "ne": "Geology",
    "nz": "地质学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Earth Sciences and Engineering",
      "地球科学与工程学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-human-resource-management-bachelor",
    "u": "nanjing-university",
    "ne": "Human Resource Management",
    "nz": "人力资源管理",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "Business School",
      "商学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-industrial-engineering-bachelor",
    "u": "nanjing-university",
    "ne": "Industrial Engineering",
    "nz": "工业工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Management & Engineering",
      "工程管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-information-and-computing-science-bachelor",
    "u": "nanjing-university",
    "ne": "Information and Computing Science",
    "nz": "信息与计算科学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Mathematics",
      "数学学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-information-management-information-system-bachelor",
    "u": "nanjing-university",
    "ne": "Information Management & Information System",
    "nz": "信息管理与信息系统",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "complete",
    "ps": "draft",
    "va": "2026-10-13",
    "fac": [
      "School of Information Management",
      "信息管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-integrated-circuit-design-and-integrated-system-bachelor",
    "u": "nanjing-university",
    "ne": "Integrated circuit design and integrated system",
    "nz": "集成电路设计与集成系统",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Electronic Science and Engineering",
      "电子科学与工程学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-korean-bachelor",
    "u": "nanjing-university",
    "ne": "Korean",
    "nz": "朝鲜语",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Foreign Studies",
      "外国语学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-labor-social-security-bachelor",
    "u": "nanjing-university",
    "ne": "Labor & Social Security",
    "nz": "劳动与社会保障",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Government",
      "政府管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-literature-of-theatre-film-television-bachelor",
    "u": "nanjing-university",
    "ne": "Literature of Theatre, Film & Television",
    "nz": "戏剧影视文学",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Liberal Arts",
      "文学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-material-chemistry-bachelor",
    "u": "nanjing-university",
    "ne": "Material Chemistry",
    "nz": "材料化学",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Engineering and Applied Sciences",
      "现代工程与应用科学学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-material-physics-bachelor",
    "u": "nanjing-university",
    "ne": "Material Physics",
    "nz": "材料物理",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Engineering and Applied Sciences",
      "现代工程与应用科学学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-mathematics-applied-mathematics-bachelor",
    "u": "nanjing-university",
    "ne": "Mathematics & Applied Mathematics",
    "nz": "数学与应用数学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Mathematics",
      "数学学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-microelectronics-science-and-engineering-bachelor",
    "u": "nanjing-university",
    "ne": "Microelectronics Science and Engineering",
    "nz": "微电子科学与工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Electronic Science and Engineering",
      "电子科学与工程学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-of-aeronautics-and-astronautics-bachelor-6eb57c53415ec77b51da4a4b",
    "u": "nanjing-university-of-aeronautics-and-astronautics",
    "ne": "Aeronautical Engineering",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "nanjing-university-of-chinese-medicine-acupuncture-moxibustion-and-tuina",
    "u": "nanjing-university-of-chinese-medicine",
    "ne": "Acupuncture, Moxibustion and Tuina",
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
    "s": "nanjing-university-of-chinese-medicine-traditional-chinese-medicine-bach",
    "u": "nanjing-university-of-chinese-medicine",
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
    "s": "nanjing-university-optical-information-science-and-engineering-bachelor",
    "u": "nanjing-university",
    "ne": "Optical information Science and Engineering",
    "nz": "光电信息科学与工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Engineering and Applied Sciences",
      "现代工程与应用科学学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-political-science-and-public-administration-bachelor",
    "u": "nanjing-university",
    "ne": "Political Science and Public Administration",
    "nz": "政治学与行政学",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Government",
      "政府管理学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-radio-television-science-bachelor",
    "u": "nanjing-university",
    "ne": "Radio & Television Science",
    "nz": "广播电视学",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Journalism and Communication",
      "新闻传播学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-social-work-bachelor",
    "u": "nanjing-university",
    "ne": "Social Work",
    "nz": "社会工作",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Social and Behavioral Sciences",
      "社会学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-sociology-bachelor",
    "u": "nanjing-university",
    "ne": "Sociology",
    "nz": "社会学",
    "d": "bachelor",
    "c": "humanities",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Social and Behavioral Sciences",
      "社会学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-statistics-bachelor",
    "u": "nanjing-university",
    "ne": "Statistics",
    "nz": "统计学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Mathematics",
      "数学学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-teaching-chinese-to-speakers-of-other-languages-bachelor",
    "u": "nanjing-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "Institute for International Students",
      "海外教育学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        21000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-telecommunications-engineering-bachelor",
    "u": "nanjing-university",
    "ne": "Telecommunications Engineering",
    "nz": "通信工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Electronic Science and Engineering",
      "电子科学与工程学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nanjing-university-urban-planning-bachelor",
    "u": "nanjing-university",
    "ne": "Urban Planning",
    "nz": "城乡规划",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Architecture and Urban Planning",
      "建筑与城市规划学院"
    ],
    "lr": [
      [
        "HSK",
        "Level 5; total 180 or above; each subscore at least 60. Malaysian independent Chinese high school UEC may replace HSK."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2027-03-01",
      "cl": "2027-05-15",
      "tu": [
        24000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "",
        "2027年秋季自费本科招生；申请窗口为官方2027指南所述3月1日至5月15日，CSCA成绩须5月15日前提交。每年学费按官方指南文科/理科商科收费及目录科目/学院类别对应；入学和报到日以录取通知书为准。申请费初审通过后支付、不退。保险400元/学期；宿舍房源紧张、先到先得。原指南报名地址HTTP301转至相同地址HTTPS且已实测200。"
      ]
    }
  },
  {
    "s": "nankai-iclt-one-semester-spring-2027",
    "u": "nankai-university",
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
        "Level 3, 180 for four language/history/philosophy directions; score required for Taiji"
      ],
      [
        "other",
        "HSKK required for four language/history/philosophy directions; preferred for Taiji Culture"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "stale",
      "ds": "published",
      "it": "spring",
      "va": "2026-07-28",
      "cl": "2026-10-31",
      "fee": 400,
      "note": [
        "Directions: Teaching Chinese to Speakers of Other Languages, Chinese Language and Literature, Chinese History, Chinese Philosophy, and Taiji Culture. Applicants must first submit in the Nankai system and pay the CNY 400 non-degree application fee, then submit through the central scholarship portal. X1/X2 visa holders are not eligible.",
        "方向：国际中文教育、汉语言文学、中国历史、中国哲学和太极文化。申请人须先在南开大学系统提交并支付非学历项目400元申请费，再通过奖学金中央系统提交。持X1/X2签证者不符合条件。"
      ]
    }
  },
  {
    "s": "nankai-university-chinese-language-and-literature-bachelor",
    "u": "nankai-university",
    "ne": "Chinese Language and Literature",
    "nz": "汉语言文学",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "nankai-university-chinese-language-business-chinese-bachelor",
    "u": "nankai-university",
    "ne": "Chinese Language (Business Chinese)",
    "nz": "汉语（商务汉语）",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "nankai-university-international-education-of-chinese-language-bachelor",
    "u": "nankai-university",
    "ne": "International Education of Chinese Language",
    "nz": "国际中文教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "a": true,
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-26"
  },
  {
    "s": "nankai-university-language-c6c218bfa25f6dda4554d54d",
    "u": "nankai-university",
    "ne": "Nankai University Chinese Language Study Programs for International Students Spring 2027",
    "nz": "2027年南开大学春季学期国际学生汉语进修项目",
    "d": "language",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "nankai-university-master-3330f98efe05e1a4e020abeb",
    "u": "nankai-university",
    "ne": "International Chinese Language Education",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "neu-iclt-one-semester-spring-2027",
    "u": "northeastern-university-china",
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
        "other",
        "Official Chinese and English versions conflict; confirm the required HSK score with NEU"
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
        "One-semester international Chinese-language study. Apply through the central scholarship portal; the NEU guide states that a separate NEU application is not required at the application stage. The Chinese table and English text conflict on the HSK score, so no score is published here.",
        "一学期国际中文研修。通过奖学金中央系统申请；东北大学指南明确申请阶段无需另行在校内系统报名。中文表格与英文正文的HSK分数冲突，因此本记录不发布具体分数。"
      ]
    }
  },
  {
    "s": "ningbo-university-bachelor-166aeb612c9a90da6ab77789",
    "u": "ningbo-university",
    "ne": "临床医学",
    "nz": "临床医学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-01"
  },
  {
    "s": "ningxia-medical-university-bachelor-1feeacf967f07cde1fe1c777",
    "u": "ningxia-medical-university",
    "ne": "Nursing",
    "nz": "护理学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "ningxia-medical-university-bachelor-736cf56bcf14a9c248a94dd6",
    "u": "ningxia-medical-university",
    "ne": "Pharmacy",
    "nz": "药学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "ningxia-medical-university-bachelor-b087f4c557285bb1dad31595",
    "u": "ningxia-medical-university",
    "ne": "Public Health",
    "nz": "公共卫生学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "ningxia-medical-university-bachelor-ba08216c31916846547443f5",
    "u": "ningxia-medical-university",
    "ne": "Chinese Medicine",
    "nz": "中医学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "ningxia-medical-university-doctorate-97133ecd015aecef0c4c87f9",
    "u": "ningxia-medical-university",
    "ne": "Public Health",
    "nz": "公共卫生学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "ningxia-medical-university-master-55b6be0b2b0405c7cf646fee",
    "u": "ningxia-medical-university",
    "ne": "Nursing",
    "nz": "护理学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "ningxia-medical-university-master-999bef456e7c311b14249a56",
    "u": "ningxia-medical-university",
    "ne": "Chinese Medicine",
    "nz": "中医学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "ningxia-medical-university-master-ca4c3fbab768e6c78b242f6a",
    "u": "ningxia-medical-university",
    "ne": "Public Health",
    "nz": "公共卫生学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "ningxia-medical-university-master-cc2544b124dd8308c0ad79d2",
    "u": "ningxia-medical-university",
    "ne": "Pharmacy",
    "nz": "药学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "ningxia-university-bachelor-e31823587733d59b08c2efe2",
    "u": "ningxia-university",
    "ne": "Chinese Language and Literature",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "north-china-university-of-technology-bachelor-4963b3a19620d86c1270cefe",
    "u": "north-china-university-of-technology",
    "ne": "国际经济与贸易",
    "nz": "国际经济与贸易",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "northeast-forestry-university-bachelor-db9d2532d3585c910c1271c5",
    "u": "northeast-forestry-university",
    "ne": "木材科学与工程",
    "nz": "木材科学与工程",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-29"
  },
  {
    "s": "northeast-forestry-university-forestry-bachelor",
    "u": "northeast-forestry-university",
    "ne": "Forestry",
    "nz": "林学",
    "d": "bachelor",
    "c": "science",
    "l": "C",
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
        16500,
        "academic-year",
        "reference"
      ]
    }
  },
  {
    "s": "northeast-normal-university-bachelor-0894c95994b049fc8cc8fc17",
    "u": "northeast-normal-university",
    "ne": "Musicology",
    "nz": "音乐学",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-16",
    "lr": [
      [
        "HSK",
        "Level 5; minimum score not stated"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-16",
      "cl": "2027-06-25",
      "tu": [
        19600,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Intake season and calendar opening date are not explicitly stated; no autumn or opening date is inferred. HSK numeric minimum score is not specified. Malaysian Independent Chinese Secondary School language-certificate waiver is conditional and does not waive CSCA.",
        ""
      ]
    }
  },
  {
    "s": "northeast-normal-university-bachelor-34153178d614b446eae8be53",
    "u": "northeast-normal-university",
    "ne": "Library Science",
    "nz": "图书馆学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-bachelor-4f55aad7fd9236ebdeccc205",
    "u": "northeast-normal-university",
    "ne": "Sculpture",
    "nz": "雕塑",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 60,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-16",
    "lr": [
      [
        "HSK",
        "Level 5; minimum score not stated"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-16",
      "cl": "2027-06-25",
      "tu": [
        19600,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Intake season and calendar opening date are not explicitly stated; no autumn or opening date is inferred. HSK numeric minimum score is not specified. Malaysian Independent Chinese Secondary School language-certificate waiver is conditional and does not waive CSCA.",
        ""
      ]
    }
  },
  {
    "s": "northeast-normal-university-bachelor-57bb48b1bf5c93e2647ba188",
    "u": "northeast-normal-university",
    "ne": "Environmental Design",
    "nz": "环境设计",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-bachelor-5d89d40370167679e83d0351",
    "u": "northeast-normal-university",
    "ne": "Chinese Language",
    "nz": "汉语言",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-bachelor-662309571cf32d4c86482051",
    "u": "northeast-normal-university",
    "ne": "International Politics",
    "nz": "国际政治",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-bachelor-6c5f2df917f6314287e33f9e",
    "u": "northeast-normal-university",
    "ne": "Law",
    "nz": "法学",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-16",
    "lr": [
      [
        "HSK",
        "Level 5; minimum score not stated"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-16",
      "cl": "2027-06-25",
      "tu": [
        16000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Intake season and calendar opening date are not explicitly stated; no autumn or opening date is inferred. HSK numeric minimum score is not specified. Malaysian Independent Chinese Secondary School language-certificate waiver is conditional and does not waive CSCA.",
        ""
      ]
    }
  },
  {
    "s": "northeast-normal-university-bachelor-6d2d1957af9f9ba2da4aded3",
    "u": "northeast-normal-university",
    "ne": "Advertising",
    "nz": "广告学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-bachelor-9223cbc8b913db36c81a6c29",
    "u": "northeast-normal-university",
    "ne": "Geographical Science",
    "nz": "地理科学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-bachelor-972fbafa282956d30d8e7b7d",
    "u": "northeast-normal-university",
    "ne": "Journalism",
    "nz": "新闻学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-bachelor-a1e0ac1be32e41e1261e2235",
    "u": "northeast-normal-university",
    "ne": "Marketing",
    "nz": "市场营销",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-bachelor-a8c09c097977ceb32f763d91",
    "u": "northeast-normal-university",
    "ne": "Public Administration",
    "nz": "行政管理",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-bachelor-ac31d14cf60c817c9d1875c4",
    "u": "northeast-normal-university",
    "ne": "金融学本科专业",
    "nz": "金融学本科专业",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-15"
  },
  {
    "s": "northeast-normal-university-bachelor-ae1c7cbdcdb2dbb5419f5b95",
    "u": "northeast-normal-university",
    "ne": "Education",
    "nz": "教育学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-bachelor-b8d2c6a07173dc416ca21966",
    "u": "northeast-normal-university",
    "ne": "Preschool Education",
    "nz": "学前教育",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-bachelor-d40f2fe92ea79bef2c5cbb75",
    "u": "northeast-normal-university",
    "ne": "Choreography",
    "nz": "舞蹈编导",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-16",
    "lr": [
      [
        "HSK",
        "Level 5; minimum score not stated"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-16",
      "cl": "2027-06-25",
      "tu": [
        19600,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Intake season and calendar opening date are not explicitly stated; no autumn or opening date is inferred. HSK numeric minimum score is not specified. Malaysian Independent Chinese Secondary School language-certificate waiver is conditional and does not waive CSCA.",
        ""
      ]
    }
  },
  {
    "s": "northeast-normal-university-bachelor-d80dce5cbd9ef5807e5aafe7",
    "u": "northeast-normal-university",
    "ne": "Fine Arts",
    "nz": "美术学",
    "d": "bachelor",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-16",
    "lr": [
      [
        "HSK",
        "Level 5; minimum score not stated"
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-16",
      "cl": "2027-06-25",
      "tu": [
        19600,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Intake season and calendar opening date are not explicitly stated; no autumn or opening date is inferred. HSK numeric minimum score is not specified. Malaysian Independent Chinese Secondary School language-certificate waiver is conditional and does not waive CSCA.",
        ""
      ]
    }
  },
  {
    "s": "northeast-normal-university-bachelor-e0d7482c143025e169d5d7f4",
    "u": "northeast-normal-university",
    "ne": "Finance",
    "nz": "金融学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-14"
  },
  {
    "s": "northeast-normal-university-doctorate-00095977975da8de6300bfb8",
    "u": "northeast-normal-university",
    "ne": "Physical Geography",
    "nz": "自然地理学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-10c01d5c067d742b44ac6e4d",
    "u": "northeast-normal-university",
    "ne": "计算机科学与技术",
    "nz": "计算机科学与技术",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-47575d6b48452ded3476da30",
    "u": "northeast-normal-university",
    "ne": "Artificial Intelligence",
    "nz": "人工智能",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-510b637ff7beb9ab45148805",
    "u": "northeast-normal-university",
    "ne": "Inorganic Chemistry",
    "nz": "无机化学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-68b4597e94e25c7ab3694393",
    "u": "northeast-normal-university",
    "ne": "Principles of Education",
    "nz": "教育学原理",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-6cb6acff57f162d92c184c08",
    "u": "northeast-normal-university",
    "ne": "Wetland Science",
    "nz": "湿地科学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-6de6e6e71fa9fc35eb118920",
    "u": "northeast-normal-university",
    "ne": "Basic Psychological Studies",
    "nz": "基础心理学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-8465f5c478fec5bcc88f5eb3",
    "u": "northeast-normal-university",
    "ne": "Analytical Chemistry",
    "nz": "分析化学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-93383a77fb042f5982d10a41",
    "u": "northeast-normal-university",
    "ne": "Human Geography",
    "nz": "人文地理学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-9a1a2227ba4c858123e0c12b",
    "u": "northeast-normal-university",
    "ne": "Studies of Pre-school Education",
    "nz": "学前教育学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-a196481806d833da4f583833",
    "u": "northeast-normal-university",
    "ne": "教育管理与政策",
    "nz": "教育管理与政策",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-a4f052c17bf22ad8a399433c",
    "u": "northeast-normal-university",
    "ne": "World History",
    "nz": "世界史",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-aaf81e80104a52931c5e1439",
    "u": "northeast-normal-university",
    "ne": "Environmental Engineering",
    "nz": "环境工程",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-b0db06a4ed7168c0fc7c4880",
    "u": "northeast-normal-university",
    "ne": "History of Education",
    "nz": "教育史",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-b2ea4a2e40f8b23145182c80",
    "u": "northeast-normal-university",
    "ne": "Physical Chemistry",
    "nz": "物理化学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-b4301fd3e2a61f02a63cd5f9",
    "u": "northeast-normal-university",
    "ne": "日语语言文学",
    "nz": "日语语言文学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-bf50c1dffdf8b3ce334adc59",
    "u": "northeast-normal-university",
    "ne": "Rural Education",
    "nz": "农村教育",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-d20578fe3644cfa7eb398d2a",
    "u": "northeast-normal-university",
    "ne": "Organic Chemistry",
    "nz": "有机化学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-e0242a4238cf8d73eaf845a9",
    "u": "northeast-normal-university",
    "ne": "English Language and Literature",
    "nz": "英语语言文学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-e962dabe4740cdc87dfdaac1",
    "u": "northeast-normal-university",
    "ne": "Mathematics Education",
    "nz": "数学教育",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-doctorate-fa441a2e231cd00f289ed5c4",
    "u": "northeast-normal-university",
    "ne": "Environmental Science",
    "nz": "环境科学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-03bbce4acec56a0e665a2129",
    "u": "northeast-normal-university",
    "ne": "Ancient Chinese Text",
    "nz": "中国古代文学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-1a6cebfef420554384d95172",
    "u": "northeast-normal-university",
    "ne": "Physical Geography",
    "nz": "自然地理学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-2840e628bb2d69a3462d1d22",
    "u": "northeast-normal-university",
    "ne": "Principles of Education",
    "nz": "教育学原理",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-29f628f1e5168d21cfdc8eef",
    "u": "northeast-normal-university",
    "ne": "Physical Chemistry",
    "nz": "物理化学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-2eaad78f1ee8d8fe1bc07c23",
    "u": "northeast-normal-university",
    "ne": "日语语言文学",
    "nz": "日语语言文学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-324f3c267530bbddd3fcbfda",
    "u": "northeast-normal-university",
    "ne": "Russian Translation",
    "nz": "俄语笔译",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-32c8af530b18fe25f1deba24",
    "u": "northeast-normal-university",
    "ne": "智能科学与技术",
    "nz": "智能科学与技术",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-360aec3d2fca1ba08b02baaf",
    "u": "northeast-normal-university",
    "ne": "Enterprise Management",
    "nz": "企业管理",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-380eb55d442900df1e89b006",
    "u": "northeast-normal-university",
    "ne": "Organic Chemistry",
    "nz": "有机化学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-45e7a45bd963a15ad3b74765",
    "u": "northeast-normal-university",
    "ne": "Theory of Literature and Art",
    "nz": "文艺学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-48e56318dadecd034cd124d9",
    "u": "northeast-normal-university",
    "ne": "Environmental Engineering",
    "nz": "环境工程",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-4a51f3fa70e9cdb2aaf06fbe",
    "u": "northeast-normal-university",
    "ne": "International Politics",
    "nz": "国际政治",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-52c65addd9324b73e593786d",
    "u": "northeast-normal-university",
    "ne": "Information Science",
    "nz": "情报学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-5e7652d0ed5cc5e80c4abd93",
    "u": "northeast-normal-university",
    "ne": "Finance",
    "nz": "金融",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-719516e07a60f0a35f7c476d",
    "u": "northeast-normal-university",
    "ne": "高分子化学与物理",
    "nz": "高分子化学与物理",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-727476e1ede65b3228d80363",
    "u": "northeast-normal-university",
    "ne": "Basic Psychological Studies",
    "nz": "基础心理学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-73989733ee5f119b1762276a",
    "u": "northeast-normal-university",
    "ne": "Law",
    "nz": "法学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-756984a852365c236def75da",
    "u": "northeast-normal-university",
    "ne": "运筹学与控制论",
    "nz": "运筹学与控制论",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-8112a5030689d6d87d26087e",
    "u": "northeast-normal-university",
    "ne": "Dance",
    "nz": "舞蹈",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-8173737fd0c15ac8327bb28e",
    "u": "northeast-normal-university",
    "ne": "Public Administration",
    "nz": "行政管理",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-9570bc2a4e8ae0e613834ba6",
    "u": "northeast-normal-university",
    "ne": "Journalism and Communication",
    "nz": "新闻与传播",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-95f8467c6a2d60400dd8bf9f",
    "u": "northeast-normal-university",
    "ne": "Art",
    "nz": "艺术学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-992380b21c2a8693fb898a43",
    "u": "northeast-normal-university",
    "ne": "俄语语言文学",
    "nz": "俄语语言文学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-9c3a964c1eb1fad93921e4d9",
    "u": "northeast-normal-university",
    "ne": "Fundamental Mathematics",
    "nz": "基础数学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-9d257346d2c53e919dcebdb1",
    "u": "northeast-normal-university",
    "ne": "Drama and Film Studies",
    "nz": "戏剧与影视",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-9e9853aa5afec0accc117ab5",
    "u": "northeast-normal-university",
    "ne": "Sports Training",
    "nz": "运动训练",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-a29d68b891651f4d51124354",
    "u": "northeast-normal-university",
    "ne": "Human Geography",
    "nz": "人文地理学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-a3e95ebbb79e5b7a1ed91ad7",
    "u": "northeast-normal-university",
    "ne": "Analytical Chemistry",
    "nz": "分析化学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-a92959c7799393d745c18eb0",
    "u": "northeast-normal-university",
    "ne": "Communication",
    "nz": "传播学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-aa4de0283f4e2c8e65bed111",
    "u": "northeast-normal-university",
    "ne": "Mathematics Education",
    "nz": "数学教育",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-b17f3fdd7638d0e44ee41b6c",
    "u": "northeast-normal-university",
    "ne": "Journalism",
    "nz": "新闻学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-b79173a983479ffd9c439aaf",
    "u": "northeast-normal-university",
    "ne": "体育教育训练学",
    "nz": "体育教育训练学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-bca7a408c8ebd06dd980dd7d",
    "u": "northeast-normal-university",
    "ne": "计算机科学与技术",
    "nz": "计算机科学与技术",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-bf5d65becaebda402fbcf685",
    "u": "northeast-normal-university",
    "ne": "中国现当代文学",
    "nz": "中国现当代文学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-c276e167ad1f8337d32797e2",
    "u": "northeast-normal-university",
    "ne": "Studies of Pre-school Education",
    "nz": "学前教育学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-c82c3a61296585cd2078edf6",
    "u": "northeast-normal-university",
    "ne": "English Language and Literature",
    "nz": "英语语言文学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-d3c60363ae8e95db6c0c34a9",
    "u": "northeast-normal-university",
    "ne": "Study of Chinese Classical Text",
    "nz": "中国古典文献学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-dca07d4697cf01237af19944",
    "u": "northeast-normal-university",
    "ne": "Chinese Philology",
    "nz": "汉语言文字学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-e196fcb13e702a3cce43f43a",
    "u": "northeast-normal-university",
    "ne": "Primary School Education",
    "nz": "小学教育",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-e341eb8a8723e6188c2cc5ca",
    "u": "northeast-normal-university",
    "ne": "Inorganic Chemistry",
    "nz": "无机化学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-e6c9a0810cbf928bf085589d",
    "u": "northeast-normal-university",
    "ne": "Ecology",
    "nz": "生态学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-ec310bd4f622d7eca3dc9ffd",
    "u": "northeast-normal-university",
    "ne": "Human Kinesiology and Science",
    "nz": "运动人体科学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-f1823dc76f0c53550429e316",
    "u": "northeast-normal-university",
    "ne": "Wetland Science",
    "nz": "湿地科学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-fbda026497abd7b78acd7ff3",
    "u": "northeast-normal-university",
    "ne": "History of Education",
    "nz": "教育史",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-fd3dad66c87212f2bfdfb054",
    "u": "northeast-normal-university",
    "ne": "Library Science",
    "nz": "图书馆学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-fe430571908e22d2762c0735",
    "u": "northeast-normal-university",
    "ne": "Computing Mathematics",
    "nz": "计算数学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeast-normal-university-master-ff868a2ae73e960a35e9317c",
    "u": "northeast-normal-university",
    "ne": "Educational Technology",
    "nz": "教育技术学",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-26"
  },
  {
    "s": "northeastern-university-china-chinese-language-bachelor",
    "u": "northeastern-university-china",
    "ne": "Chinese Language",
    "nz": "Chinese Language",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "northwest-a-and-f-university-agricultural-water-conservancy-engineering-bachelor-chinese",
    "u": "northwest-a-and-f-university",
    "ne": "Agricultural Water Conservancy Engineering",
    "nz": "农业水利工程",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "fac": [
      "College of Water Resources and Architectural Engineering",
      "水利与建筑工程学院"
    ],
    "lr": [
      [
        "HSK",
        "4级；官方未公布数值最低分。可提交初中和高中汉语授课证明以申请免试，须按学校要求审核。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-17",
      "op": "2026-11-01",
      "cl": "2027-05-31",
      "tu": [
        18000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "",
        "本周期仅为2027年中文授课本科自费申请，起止为2026年11月1日至2027年5月31日；官方未说明申请时区。新生按录取通知于2027年8月底至9月初报到，官方未明确注明入学季。HSK要求为4级，未公布数值最低分；初、高中中文授课证明用于申请免试，不代表自动豁免或免除本专业CSCA科目。报名费400元不退，中文授课学费18000元/学年。"
      ]
    }
  },
  {
    "s": "northwest-a-and-f-university-business-administration-bachelor-chinese",
    "u": "northwest-a-and-f-university",
    "ne": "Business Administration",
    "nz": "工商管理",
    "d": "bachelor",
    "c": "business",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "fac": [
      "College of Economics and Management",
      "经济管理学院"
    ],
    "lr": [
      [
        "HSK",
        "4级；官方未公布数值最低分。可提交初中和高中汉语授课证明以申请免试，须按学校要求审核。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-17",
      "op": "2026-11-01",
      "cl": "2027-05-31",
      "tu": [
        18000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "",
        "本周期仅为2027年中文授课本科自费申请，起止为2026年11月1日至2027年5月31日；官方未说明申请时区。新生按录取通知于2027年8月底至9月初报到，官方未明确注明入学季。HSK要求为4级，未公布数值最低分；初、高中中文授课证明用于申请免试，不代表自动豁免或免除本专业CSCA科目。报名费400元不退，中文授课学费18000元/学年。"
      ]
    }
  },
  {
    "s": "northwest-a-and-f-university-computer-science-and-technology-bachelor-chinese",
    "u": "northwest-a-and-f-university",
    "ne": "Computer Science and Technology",
    "nz": "计算机科学与技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "fac": [
      "College of Information Engineering",
      "信息工程学院"
    ],
    "lr": [
      [
        "HSK",
        "4级；官方未公布数值最低分。可提交初中和高中汉语授课证明以申请免试，须按学校要求审核。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-17",
      "op": "2026-11-01",
      "cl": "2027-05-31",
      "tu": [
        18000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "",
        "本周期仅为2027年中文授课本科自费申请，起止为2026年11月1日至2027年5月31日；官方未说明申请时区。新生按录取通知于2027年8月底至9月初报到，官方未明确注明入学季。HSK要求为4级，未公布数值最低分；初、高中中文授课证明用于申请免试，不代表自动豁免或免除本专业CSCA科目。报名费400元不退，中文授课学费18000元/学年。"
      ]
    }
  },
  {
    "s": "northwest-a-and-f-university-data-science-and-big-data-technology-bachelor-chinese",
    "u": "northwest-a-and-f-university",
    "ne": "Data Science and Big Data Technology",
    "nz": "数据科学与大数据技术",
    "d": "bachelor",
    "c": "engineering",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "fac": [
      "College of Information Engineering",
      "信息工程学院"
    ],
    "lr": [
      [
        "HSK",
        "4级；官方未公布数值最低分。可提交初中和高中汉语授课证明以申请免试，须按学校要求审核。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-17",
      "op": "2026-11-01",
      "cl": "2027-05-31",
      "tu": [
        18000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "",
        "本周期仅为2027年中文授课本科自费申请，起止为2026年11月1日至2027年5月31日；官方未说明申请时区。新生按录取通知于2027年8月底至9月初报到，官方未明确注明入学季。HSK要求为4级，未公布数值最低分；初、高中中文授课证明用于申请免试，不代表自动豁免或免除本专业CSCA科目。报名费400元不退，中文授课学费18000元/学年。"
      ]
    }
  },
  {
    "s": "northwest-a-and-f-university-teaching-chinese-to-speakers-of-other-languages-bachelor-chinese",
    "u": "northwest-a-and-f-university",
    "ne": "Teaching Chinese to Speakers of Other Languages",
    "nz": "汉语国际教育",
    "d": "bachelor",
    "c": "chinese-education",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-17",
    "fac": [
      "College of Language and Culture",
      "语言文化学院"
    ],
    "lr": [
      [
        "HSK",
        "4级；官方未公布数值最低分。可提交初中和高中汉语授课证明以申请免试，须按学校要求审核。"
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-17",
      "op": "2026-11-01",
      "cl": "2027-05-31",
      "tu": [
        18000,
        "academic-year",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "",
        "本周期仅为2027年中文授课本科自费申请，起止为2026年11月1日至2027年5月31日；官方未说明申请时区。新生按录取通知于2027年8月底至9月初报到，官方未明确注明入学季。HSK要求为4级，未公布数值最低分；初、高中中文授课证明用于申请免试，不代表自动豁免或免除本专业CSCA科目。报名费400元不退，中文授课学费18000元/学年。"
      ]
    }
  },
  {
    "s": "northwest-normal-university-bachelor-1b38f0660e12715192917b27",
    "u": "northwest-normal-university",
    "ne": "法学",
    "nz": "法学",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "northwest-university-doctorate-fc4bdff57732ae03fb2f638c",
    "u": "northwest-university",
    "ne": "Basic Mathematics",
    "nz": "基础数学",
    "d": "doctorate",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-27"
  },
  {
    "s": "npu-doctorate-3446f27260ce",
    "u": "northwestern-polytechnical-university",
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
    "fac": [
      "School of Physical Science and Technonlogy",
      "物理科学与技术学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        38000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 4 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for PhD ProgramTuitionApplication Fee(Non-refundable)Health Insurance FeeAccommodationChinese Medium: 38000 CNY/Year   English Medium: 42000 CNY/Year600 CNY(90 USD)800-1800 CNY/Year7200 CNY/Year (Double Room)10800 CNY/Year (Single Room)Note: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-doctorate-4e01c000718d",
    "u": "northwestern-polytechnical-university",
    "ne": "Mechanics",
    "nz": "力学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Mechanics and Transportation Engineering",
      "力学与交通运载工程学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        38000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 4 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for PhD ProgramTuitionApplication Fee(Non-refundable)Health Insurance FeeAccommodationChinese Medium: 38000 CNY/Year   English Medium: 42000 CNY/Year600 CNY(90 USD)800-1800 CNY/Year7200 CNY/Year (Double Room)10800 CNY/Year (Single Room)Note: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-doctorate-946a136cebcf",
    "u": "northwestern-polytechnical-university",
    "ne": "Physics",
    "nz": "物理学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Physical Science and Technonlogy",
      "物理科学与技术学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        38000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 4 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for PhD ProgramTuitionApplication Fee(Non-refundable)Health Insurance FeeAccommodationChinese Medium: 38000 CNY/Year   English Medium: 42000 CNY/Year600 CNY(90 USD)800-1800 CNY/Year7200 CNY/Year (Double Room)10800 CNY/Year (Single Room)Note: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-doctorate-a0fce74c025a",
    "u": "northwestern-polytechnical-university",
    "ne": "Materials Science",
    "nz": "材料学",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Flexible Electronics",
      "柔性电子学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        38000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 4 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for PhD ProgramTuitionApplication Fee(Non-refundable)Health Insurance FeeAccommodationChinese Medium: 38000 CNY/Year   English Medium: 42000 CNY/Year600 CNY(90 USD)800-1800 CNY/Year7200 CNY/Year (Double Room)10800 CNY/Year (Single Room)Note: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row carries the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-doctorate-a3bd8aca5cde",
    "u": "northwestern-polytechnical-university",
    "ne": "The basic principles of Marxism",
    "nz": "马克思主义基本原理",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Marxism",
      "马克思主义学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        38000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 4 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for PhD ProgramTuitionApplication Fee(Non-refundable)Health Insurance FeeAccommodationChinese Medium: 38000 CNY/Year   English Medium: 42000 CNY/Year600 CNY(90 USD)800-1800 CNY/Year7200 CNY/Year (Double Room)10800 CNY/Year (Single Room)Note: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-doctorate-a9621c87e26f",
    "u": "northwestern-polytechnical-university",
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
    "fac": [
      "School of Mathematics and Statistics",
      "数学与统计学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        38000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 4 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for PhD ProgramTuitionApplication Fee(Non-refundable)Health Insurance FeeAccommodationChinese Medium: 38000 CNY/Year   English Medium: 42000 CNY/Year600 CNY(90 USD)800-1800 CNY/Year7200 CNY/Year (Double Room)10800 CNY/Year (Single Room)Note: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-doctorate-c57f663a1199",
    "u": "northwestern-polytechnical-university",
    "ne": "Software Engineering",
    "nz": "软件工程",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Software",
      "软件学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        38000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 4 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for PhD ProgramTuitionApplication Fee(Non-refundable)Health Insurance FeeAccommodationChinese Medium: 38000 CNY/Year   English Medium: 42000 CNY/Year600 CNY(90 USD)800-1800 CNY/Year7200 CNY/Year (Double Room)10800 CNY/Year (Single Room)Note: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row carries the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-doctorate-df84df871406",
    "u": "northwestern-polytechnical-university",
    "ne": "Ideological and Political Education",
    "nz": "思想政治教育",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Marxism",
      "马克思主义学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        38000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 4 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for PhD ProgramTuitionApplication Fee(Non-refundable)Health Insurance FeeAccommodationChinese Medium: 38000 CNY/Year   English Medium: 42000 CNY/Year600 CNY(90 USD)800-1800 CNY/Year7200 CNY/Year (Double Room)10800 CNY/Year (Single Room)Note: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-doctorate-fa43a6a2efa2",
    "u": "northwestern-polytechnical-university",
    "ne": "Aeronautical and Astronautical Science and Technology",
    "nz": "航空宇航科学与技术",
    "d": "doctorate",
    "c": "other",
    "l": "C",
    "m": 48,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Civil Aviation",
      "民航学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        38000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 4 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for PhD ProgramTuitionApplication Fee(Non-refundable)Health Insurance FeeAccommodationChinese Medium: 38000 CNY/Year   English Medium: 42000 CNY/Year600 CNY(90 USD)800-1800 CNY/Year7200 CNY/Year (Double Room)10800 CNY/Year (Single Room)Note: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row carries the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-master-19ba8d1192aa",
    "u": "northwestern-polytechnical-university",
    "ne": "The basic principles of Marxism",
    "nz": "马克思主义基本原理",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Marxism",
      "马克思主义学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ about 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 2.5 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for Master ProgramTuitionApplication Fee  (Non-refundable)Health Insurance FeeAccommodation  (Double Room)  Chinese Medium: 30000 CNY/Year  English Medium: 33000 CNY/Year600 CNY (90 USD)800-1800 CNY/Year7200 CNY/YearNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-master-2fd5b5cdc7e9",
    "u": "northwestern-polytechnical-university",
    "ne": "Information and Communication Engineering",
    "nz": "信息与通信工程",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Electronics and Information",
      "电子信息学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ about 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 2.5 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for Master ProgramTuitionApplication Fee  (Non-refundable)Health Insurance FeeAccommodation  (Double Room)  Chinese Medium: 30000 CNY/Year  English Medium: 33000 CNY/Year600 CNY (90 USD)800-1800 CNY/Year7200 CNY/YearNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row carries the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-master-394b446dc891",
    "u": "northwestern-polytechnical-university",
    "ne": "Aeronautical and Astronautical Science and Technology",
    "nz": "航空宇航科学与技术",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Civil Aviation",
      "民航学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ about 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 2.5 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for Master ProgramTuitionApplication Fee  (Non-refundable)Health Insurance FeeAccommodation  (Double Room)  Chinese Medium: 30000 CNY/Year  English Medium: 33000 CNY/Year600 CNY (90 USD)800-1800 CNY/Year7200 CNY/YearNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row carries the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-master-52676fdc775b",
    "u": "northwestern-polytechnical-university",
    "ne": "Mechanics",
    "nz": "力学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Mechanics and Transportation Engineering",
      "力学与交通运载工程学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ about 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 2.5 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for Master ProgramTuitionApplication Fee  (Non-refundable)Health Insurance FeeAccommodation  (Double Room)  Chinese Medium: 30000 CNY/Year  English Medium: 33000 CNY/Year600 CNY (90 USD)800-1800 CNY/Year7200 CNY/YearNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-master-884a3c99baa2",
    "u": "northwestern-polytechnical-university",
    "ne": "Applied Economics",
    "nz": "应用经济学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Public Policy and Administration",
      "公共政策与管理学院"
    ],
    "lr": [
      [
        "other",
        "School of Public Policy and Administration requires HSK level 6 (180 or above) for Chinese medium major applicants.\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ about 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 2.5 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for Master ProgramTuitionApplication Fee  (Non-refundable)Health Insurance FeeAccommodation  (Double Room)  Chinese Medium: 30000 CNY/Year  English Medium: 33000 CNY/Year600 CNY (90 USD)800-1800 CNY/Year7200 CNY/YearNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-master-901102fe4e50",
    "u": "northwestern-polytechnical-university",
    "ne": "Science of Law",
    "nz": "法学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Public Policy and Administration",
      "公共政策与管理学院"
    ],
    "lr": [
      [
        "other",
        "School of Public Policy and Administration requires HSK level 6 (180 or above) for Chinese medium major applicants.\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ about 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 2.5 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for Master ProgramTuitionApplication Fee  (Non-refundable)Health Insurance FeeAccommodation  (Double Room)  Chinese Medium: 30000 CNY/Year  English Medium: 33000 CNY/Year600 CNY (90 USD)800-1800 CNY/Year7200 CNY/YearNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-master-942a0fe85903",
    "u": "northwestern-polytechnical-university",
    "ne": "Software Engineering",
    "nz": "软件工程",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Software",
      "软件学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ about 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 2.5 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for Master ProgramTuitionApplication Fee  (Non-refundable)Health Insurance FeeAccommodation  (Double Room)  Chinese Medium: 30000 CNY/Year  English Medium: 33000 CNY/Year600 CNY (90 USD)800-1800 CNY/Year7200 CNY/YearNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row carries the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-master-95665d159865",
    "u": "northwestern-polytechnical-university",
    "ne": "Mathematics",
    "nz": "数学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Mathematics and Statistics",
      "数学与统计学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ about 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 2.5 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for Master ProgramTuitionApplication Fee  (Non-refundable)Health Insurance FeeAccommodation  (Double Room)  Chinese Medium: 30000 CNY/Year  English Medium: 33000 CNY/Year600 CNY (90 USD)800-1800 CNY/Year7200 CNY/YearNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-master-c5f66b4e1d4d",
    "u": "northwestern-polytechnical-university",
    "ne": "Public Administration",
    "nz": "公共管理",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Public Policy and Administration",
      "公共政策与管理学院"
    ],
    "lr": [
      [
        "other",
        "School of Public Policy and Administration requires HSK level 6 (180 or above) for Chinese medium major applicants.\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ about 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 2.5 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for Master ProgramTuitionApplication Fee  (Non-refundable)Health Insurance FeeAccommodation  (Double Room)  Chinese Medium: 30000 CNY/Year  English Medium: 33000 CNY/Year600 CNY (90 USD)800-1800 CNY/Year7200 CNY/YearNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-master-dbe027d062d0",
    "u": "northwestern-polytechnical-university",
    "ne": "Ideological and Political Education",
    "nz": "思想政治教育",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Marxism",
      "马克思主义学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ about 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 2.5 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for Master ProgramTuitionApplication Fee  (Non-refundable)Health Insurance FeeAccommodation  (Double Room)  Chinese Medium: 30000 CNY/Year  English Medium: 33000 CNY/Year600 CNY (90 USD)800-1800 CNY/Year7200 CNY/YearNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "npu-master-ec49ec457783",
    "u": "northwestern-polytechnical-university",
    "ne": "Architecture",
    "nz": "建筑学",
    "d": "master",
    "c": "other",
    "l": "C",
    "m": 30,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-13",
    "fac": [
      "School of Mechanics and Transportation Engineering",
      "力学与交通运载工程学院"
    ],
    "lr": [
      [
        "other",
        "HSK Level 5 (200 or above)\n\nApplicants who are Chinese native speakers and applying for Chinese medium majors.\n\nApplicants who are English native speakers and applying for English medium majors.\n\nLanguage certificates and exemptions are tied to the selected teaching medium; Chinese."
      ]
    ],
    "cy": {
      "ay": "2027-2028",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-10-13",
      "op": "2026-11-01",
      "cl": "2027-04-30",
      "tu": [
        30000,
        "academic-year",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "The first batch: November 1, 2026 - December 31, 2026, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 2nd batch application.\nThe second batch: January 1, 2027-  February 28, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 3rd batch application.\nThe third batch: March 1, 2027 - March 31, 2027, 17:00 (GMT+8).\nApplication submission after 17:00 (GMT+8) is automatically regarded as 4th batch application.\nThe fourth batch: April 1, 2027 - April 30, 2027, 17:00 (GMT+8).\nApplication submission after April 30, 2027, 17:00 (GMT+8) is automatically regarded as giving up.\nCSC Type B Scholarship application deadline is February 28, 2027, 17:00 (GMT+8). Applicants are encouraged to apply early to have a higher chance of receiving a scholarship.\nThe NPU online application portal is the only acceptable application gate. After completing the application, a non-refundable fee (600 CNY/ about 90 USD) must be paid to validate the application.\nPre-admitted students must pay the initial fee / registration deposit. The amount is 3000 CNY for all the candidates. This fee will be refunded in a lump sum after the student completes registration (expected in December of the same year), on condition that the student maintains active student status at the time of refund.\nNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nFull-time programme: Duration: 2.5 years\nFall Semester Intake Only.\n1. Online Registration: Candidates should complete their online registration at early August, 2027. Specific date will be announced in the official notification email.2. On-site Registration: The time is around the end of August, 2027. Specific date will be announced in the admission notice and official notification email. Candidates who fail to register as requested without a valid reason will have their admission and scholarship canceled. Please note that early registration is not recommended.\nFee Structure for Master ProgramTuitionApplication Fee  (Non-refundable)Health Insurance FeeAccommodation  (Double Room)  Chinese Medium: 30000 CNY/Year  English Medium: 33000 CNY/Year600 CNY (90 USD)800-1800 CNY/Year7200 CNY/YearNote: For non-full scholarship students, tuition fee and accommodation fee are required to pay annually.\nOfficial catalogue funding scope:\nMajors with ✭ are supported by CSC-Chinese University Program\nSelf-supported applicants, NPU President Scholarship applicants and Xi\"an Belt and Road International Student Scholarship applicants can apply all majors listed below.\nThis official major row does not carry the ✭ CSC-Chinese University Program marker.",
        ""
      ]
    }
  },
  {
    "s": "nuist-control-science-and-engineering-master-chinese",
    "u": "nanjing-university-of-information-science-and-technology",
    "ne": "Control Science and Engineering",
    "nz": "控制科学与工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "lr": [
      [
        "HSK",
        "HSK Band 5 or above. The reviewed Chinese-taught master’s requirements do not state a minimum numerical score, test-result validity period or exemption."
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-04-30",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "Official 2027 master’s catalogue and current recurring Chinese-taught master admission requirements, bound to the published 30 April 2027 self-sponsored deadline. The selected row states September intake, three years, Chinese and CNY20,000 per year. Applications can close earlier when capacity is reached; no opening date is announced in the reviewed general self-sponsored sources, so an open status is not promised. Longshan Scholarship opening dates, GPA/average thresholds and its differing age wording are not applied to this self-funded scope. No undergraduate CSCA or English-track language certificate/exemption is imported. HSK5 is stated without an additional numerical score or validity term; no exemption is inferred. The exact age-calculation date and degree-certificate supplement date are not specified. The Chinese plan-length wording is 1000字; no English word-count conversion is inferred. A six-month validity period belongs to the medical examination only. The reviewed sources do not explicitly establish full-time mode or a specific MSc/MEng award abbreviation. The university-linked HTTPS portal was publicly reachable with ordinary TLS at capture.",
        "依据官方2027硕士目录和当前中文硕士通用入学条件，绑定官方一般自费申请截止2027年4月30日。所选专业逐行明确9月入学、3年、中文授课、学费每年20000元。名额录满将提前关闭；所核一般自费来源未公布开日，不承诺当前已经开放。龙山奖学金开日、成绩门槛及其不同的年龄措辞不套用到本自费范围；不移植本科CSCA或英语轨道的语言证明、豁免条件。HSK要求为5级或以上，未列附加总分、有效期或豁免。未指定计龄日及毕业证补交日。研究计划原文字数为1000字，未推定英文词数；6个月有效期仅指体检结果。本次来源未明确全日制属性或具体MSc/MEng学位缩写。校方链接的HTTPS报名入口已用普通TLS公开读取验证。"
      ]
    }
  },
  {
    "s": "nuist-cyberspace-security-master-chinese",
    "u": "nanjing-university-of-information-science-and-technology",
    "ne": "Cyberspace Security",
    "nz": "网络空间安全",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "lr": [
      [
        "HSK",
        "HSK Band 5 or above. The reviewed Chinese-taught master’s requirements do not state a minimum numerical score, test-result validity period or exemption."
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-04-30",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "Official 2027 master’s catalogue and current recurring Chinese-taught master admission requirements, bound to the published 30 April 2027 self-sponsored deadline. The selected row states September intake, three years, Chinese and CNY20,000 per year. Applications can close earlier when capacity is reached; no opening date is announced in the reviewed general self-sponsored sources, so an open status is not promised. Longshan Scholarship opening dates, GPA/average thresholds and its differing age wording are not applied to this self-funded scope. No undergraduate CSCA or English-track language certificate/exemption is imported. HSK5 is stated without an additional numerical score or validity term; no exemption is inferred. The exact age-calculation date and degree-certificate supplement date are not specified. The Chinese plan-length wording is 1000字; no English word-count conversion is inferred. A six-month validity period belongs to the medical examination only. The reviewed sources do not explicitly establish full-time mode or a specific MSc/MEng award abbreviation. The university-linked HTTPS portal was publicly reachable with ordinary TLS at capture.",
        "依据官方2027硕士目录和当前中文硕士通用入学条件，绑定官方一般自费申请截止2027年4月30日。所选专业逐行明确9月入学、3年、中文授课、学费每年20000元。名额录满将提前关闭；所核一般自费来源未公布开日，不承诺当前已经开放。龙山奖学金开日、成绩门槛及其不同的年龄措辞不套用到本自费范围；不移植本科CSCA或英语轨道的语言证明、豁免条件。HSK要求为5级或以上，未列附加总分、有效期或豁免。未指定计龄日及毕业证补交日。研究计划原文字数为1000字，未推定英文词数；6个月有效期仅指体检结果。本次来源未明确全日制属性或具体MSc/MEng学位缩写。校方链接的HTTPS报名入口已用普通TLS公开读取验证。"
      ]
    }
  },
  {
    "s": "nuist-electronic-science-and-technology-master-chinese",
    "u": "nanjing-university-of-information-science-and-technology",
    "ne": "Electronic Science and Technology",
    "nz": "电子科学与技术",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "lr": [
      [
        "HSK",
        "HSK Band 5 or above. The reviewed Chinese-taught master’s requirements do not state a minimum numerical score, test-result validity period or exemption."
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-04-30",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "Official 2027 master’s catalogue and current recurring Chinese-taught master admission requirements, bound to the published 30 April 2027 self-sponsored deadline. The selected row states September intake, three years, Chinese and CNY20,000 per year. Applications can close earlier when capacity is reached; no opening date is announced in the reviewed general self-sponsored sources, so an open status is not promised. Longshan Scholarship opening dates, GPA/average thresholds and its differing age wording are not applied to this self-funded scope. No undergraduate CSCA or English-track language certificate/exemption is imported. HSK5 is stated without an additional numerical score or validity term; no exemption is inferred. The exact age-calculation date and degree-certificate supplement date are not specified. The Chinese plan-length wording is 1000字; no English word-count conversion is inferred. A six-month validity period belongs to the medical examination only. The reviewed sources do not explicitly establish full-time mode or a specific MSc/MEng award abbreviation. The university-linked HTTPS portal was publicly reachable with ordinary TLS at capture.",
        "依据官方2027硕士目录和当前中文硕士通用入学条件，绑定官方一般自费申请截止2027年4月30日。所选专业逐行明确9月入学、3年、中文授课、学费每年20000元。名额录满将提前关闭；所核一般自费来源未公布开日，不承诺当前已经开放。龙山奖学金开日、成绩门槛及其不同的年龄措辞不套用到本自费范围；不移植本科CSCA或英语轨道的语言证明、豁免条件。HSK要求为5级或以上，未列附加总分、有效期或豁免。未指定计龄日及毕业证补交日。研究计划原文字数为1000字，未推定英文词数；6个月有效期仅指体检结果。本次来源未明确全日制属性或具体MSc/MEng学位缩写。校方链接的HTTPS报名入口已用普通TLS公开读取验证。"
      ]
    }
  },
  {
    "s": "nuist-integrated-circuit-science-and-engineering-master-chinese",
    "u": "nanjing-university-of-information-science-and-technology",
    "ne": "Integrated Circuit Science and Engineering",
    "nz": "集成电路科学与工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "lr": [
      [
        "HSK",
        "HSK Band 5 or above. The reviewed Chinese-taught master’s requirements do not state a minimum numerical score, test-result validity period or exemption."
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-04-30",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "Official 2027 master’s catalogue and current recurring Chinese-taught master admission requirements, bound to the published 30 April 2027 self-sponsored deadline. The selected row states September intake, three years, Chinese and CNY20,000 per year. Applications can close earlier when capacity is reached; no opening date is announced in the reviewed general self-sponsored sources, so an open status is not promised. Longshan Scholarship opening dates, GPA/average thresholds and its differing age wording are not applied to this self-funded scope. No undergraduate CSCA or English-track language certificate/exemption is imported. HSK5 is stated without an additional numerical score or validity term; no exemption is inferred. The exact age-calculation date and degree-certificate supplement date are not specified. The Chinese plan-length wording is 1000字; no English word-count conversion is inferred. A six-month validity period belongs to the medical examination only. The reviewed sources do not explicitly establish full-time mode or a specific MSc/MEng award abbreviation. The university-linked HTTPS portal was publicly reachable with ordinary TLS at capture.",
        "依据官方2027硕士目录和当前中文硕士通用入学条件，绑定官方一般自费申请截止2027年4月30日。所选专业逐行明确9月入学、3年、中文授课、学费每年20000元。名额录满将提前关闭；所核一般自费来源未公布开日，不承诺当前已经开放。龙山奖学金开日、成绩门槛及其不同的年龄措辞不套用到本自费范围；不移植本科CSCA或英语轨道的语言证明、豁免条件。HSK要求为5级或以上，未列附加总分、有效期或豁免。未指定计龄日及毕业证补交日。研究计划原文字数为1000字，未推定英文词数；6个月有效期仅指体检结果。本次来源未明确全日制属性或具体MSc/MEng学位缩写。校方链接的HTTPS报名入口已用普通TLS公开读取验证。"
      ]
    }
  },
  {
    "s": "nuist-optical-engineering-master-chinese",
    "u": "nanjing-university-of-information-science-and-technology",
    "ne": "Optical Engineering",
    "nz": "光学工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-26",
    "lr": [
      [
        "HSK",
        "HSK Band 5 or above. The reviewed Chinese-taught master’s requirements do not state a minimum numerical score, test-result validity period or exemption."
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "autumn",
      "va": "2026-11-26",
      "cl": "2027-04-30",
      "tu": [
        20000,
        "academic-year",
        "confirmed"
      ],
      "fee": 500,
      "note": [
        "Official 2027 master’s catalogue and current recurring Chinese-taught master admission requirements, bound to the published 30 April 2027 self-sponsored deadline. The selected row states September intake, three years, Chinese and CNY20,000 per year. Applications can close earlier when capacity is reached; no opening date is announced in the reviewed general self-sponsored sources, so an open status is not promised. Longshan Scholarship opening dates, GPA/average thresholds and its differing age wording are not applied to this self-funded scope. No undergraduate CSCA or English-track language certificate/exemption is imported. HSK5 is stated without an additional numerical score or validity term; no exemption is inferred. The exact age-calculation date and degree-certificate supplement date are not specified. The Chinese plan-length wording is 1000字; no English word-count conversion is inferred. A six-month validity period belongs to the medical examination only. The reviewed sources do not explicitly establish full-time mode or a specific MSc/MEng award abbreviation. The university-linked HTTPS portal was publicly reachable with ordinary TLS at capture.",
        "依据官方2027硕士目录和当前中文硕士通用入学条件，绑定官方一般自费申请截止2027年4月30日。所选专业逐行明确9月入学、3年、中文授课、学费每年20000元。名额录满将提前关闭；所核一般自费来源未公布开日，不承诺当前已经开放。龙山奖学金开日、成绩门槛及其不同的年龄措辞不套用到本自费范围；不移植本科CSCA或英语轨道的语言证明、豁免条件。HSK要求为5级或以上，未列附加总分、有效期或豁免。未指定计龄日及毕业证补交日。研究计划原文字数为1000字，未推定英文词数；6个月有效期仅指体检结果。本次来源未明确全日制属性或具体MSc/MEng学位缩写。校方链接的HTTPS报名入口已用普通TLS公开读取验证。"
      ]
    }
  },
  {
    "s": "nwpu-hsk4-pass-class-language",
    "u": "northwestern-polytechnical-university",
    "ne": "HSK Level 4 Pass Class (Spring)",
    "nz": "HSK四级备考班（春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "v": "facts",
    "ps": "verified",
    "va": "2026-10-06",
    "lr": [
      [
        "HSK",
        "Level 3 or equivalent certificate"
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "verified",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-06",
      "op": "2026-10-01",
      "cl": "2026-12-15",
      "tu": [
        10000,
        "semester",
        "confirmed"
      ],
      "fee": 600,
      "note": [
        "Spring HSK4 preparation: March–June 2027; exact dates subject to the admission notice. HSK 3 or an equivalent certificate required. Twenty class hours per week, Monday–Friday mornings; HSK4 vocabulary, grammar, exam practice, mock tests and Chinese culture. Non-Chinese citizens aged 16–35 at the program start in good physical and mental health. Documents: passport; current visa/residence permit for applicants in mainland China; latest diploma and all transcripts (original or notarized); Chinese language certificate; non-criminal record within six months; Foreigner Physical Examination Form valid for six months with the required photo, cross-seal, signatures and seals. Insurance CNY 400/semester; double-room dormitory at Youyi Campus quoted at CNY 600/month, without a published per-person/per-room distinction. Pay tuition in full to reserve a place; tuition is nonrefundable for personal non-enrollment or withdrawal after registration. Admissions: +86-29-88494381, ex.ifp@nwpu.edu.cn. All dates Beijing time. The 2027 page contains 2026 dates for other HSK4 routes and labels its attachment 2026; those routes and the unverified attachment are not used for this Spring cycle. Exact integer duration, instruction language, qualification/award, study-mode category and teaching campus are not announced in this guide. The official linked HTTP application host was independently probed over HTTPS on October 6 and returned HTTP 412; a usable HTTPS application entry remains unconfirmed.",
        ""
      ]
    }
  },
  {
    "s": "ocean-university-of-china-long-term-chinese-language-program-language",
    "u": "ocean-university-of-china",
    "ne": "Long-term Chinese Language Program",
    "nz": "长期汉语进修项目",
    "d": "language",
    "c": "chinese-education",
    "l": "C",
    "v": "identity",
    "ps": "stale",
    "va": "2026-07-27"
  },
  {
    "s": "peking-university-chinese-literature-bachelor",
    "u": "peking-university",
    "ne": "Chinese Language and Literature",
    "nz": "汉语言文学",
    "d": "bachelor",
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
    "s": "peking-university-international-relations-master",
    "u": "peking-university",
    "ne": "International Relations",
    "nz": "国际关系",
    "d": "master",
    "c": "law-ir",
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
    "s": "peking-university-master-a712f73c46146d5027763d4e",
    "u": "peking-university",
    "ne": "International Master of Public Administration (IMPA) Program",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-25"
  },
  {
    "s": "qingdao-university-bachelor-5bbb3b6aac7146ec2fc9232f",
    "u": "qingdao-university",
    "ne": "Bachelor of Software Engineering for International Students",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "qingdao-university-bachelor-781f91c51bc4603c4bdf5d01",
    "u": "qingdao-university",
    "ne": "Dual-degree for Bachelor Program of Chinese Language & Business",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18"
  },
  {
    "s": "qingdao-university-bachelor-c9f566a4b9f2d090e4b18ea6",
    "u": "qingdao-university",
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
    "s": "qingdao-university-chinese-language-program",
    "u": "qingdao-university",
    "ne": "Chinese Language Program — Spring Semester 2027",
    "nz": "汉语语言生项目（2027年春季学期）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "dt": [
      "Spring Semester",
      "2027 年春季学期"
    ],
    "a": true,
    "v": "facts",
    "ps": "draft",
    "va": "2026-10-19",
    "fac": [
      "Qingdao University, College of International Education; International Students Office",
      "青岛大学国际教育学院；留学生事务大厅"
    ],
    "lr": [
      [
        "other",
        "The spring guide lists Chinese-language classes at levels 101/102, 103/104, 201, 202, 301 and 302; it does not publish a minimum entry HSK score. Ask QDU about the appropriate class and any individual language requirements."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "draft",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-19",
      "cl": "2026-12-11",
      "tu": [
        7000,
        "semester",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "Apply before 11 December 2026, as worded by QDU; no opening date or cutoff time is published. The spring semester is advertised as March–July 2027, to be confirmed; registration is expected in March and the Admission Notice gives the exact dates. Tuition is CNY7,000 per semester; the separate CNY400 application fee is non-refundable and payable after pre-evaluation, followed by an uploaded payment receipt. Insurance is CNY300 per semester. The guide refers applicants to the Fees page for dormitory prices and does not guarantee accommodation. The English and Chinese academic-document lists differ: current-enrolment certification or a diploma plus transcript in English, highest diploma plus transcript in Chinese; financial-guarantee information is expressly listed in Chinese. Ask QDU which evidence fits your case. Compulsory classes run Monday to Friday 08:00–12:00; poor attendance can terminate enrolment. Class arrangements may vary. Accepted applicants receive the Admission Notice and JW202 or DQ documents by email; consult the relevant Chinese embassy or consulate about the appropriate X1/X2 visa. Register at the International Students Office within the designated period. Scholarship applications have separate instructions and do not imply an award. Contact oip@qdu.edu.cn, +86-532-85953863; International Students Office, Minxing Building, 308 Ningxia Road, Qingdao.",
        "须在2026年12月11日之前申请，学校未公布起报日或当天截止时点。春季学期公布为2027年3—7月，日期待定；预计3月报到，具体以录取通知书为准。学费7000元/学期，另付400元不退申请费；预审通过后按邮件缴费并上传凭证。保险300元/学期；宿舍费由简章指向学校费用网页，本简章未列价格或保证房源。中英文学历材料清单有差异：英文列在读证明或毕业证及成绩单，中文列最高学历毕业证及成绩单，且明确列经济担保证明；请向学校确认个人适用要求。周一至周五上午8—12点必修，持续缺课会终止学籍；课程安排可能调整。录取者通过邮件收到录取通知书和JW202或DQ，X1/X2签证办理请咨询中国使领馆；在指定时间到留学生事务大厅报到。奖学金另按相应须知申请，不代表保证获奖。咨询oip@qdu.edu.cn，+86-532-85953863；地址青岛市宁夏路308号敏行楼留学生事务大厅。"
      ]
    }
  },
  {
    "s": "qingdao-university-foundation-c0004603c2ffde5d729425bb",
    "u": "qingdao-university",
    "ne": "Foundation Program for English-taught Bachelor",
    "nz": "英文授课本科专业预科课程",
    "d": "foundation",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-18"
  },
  {
    "s": "qingdao-university-master-8c14be14d69c92d55c78cb98",
    "u": "qingdao-university",
    "ne": "The Master of Finance for International Students (English Taught, Two-year Program)",
    "d": "master",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-11-17"
  },
  {
    "s": "qingdao-university-of-science-and-technology-chinese-language-program",
    "u": "qingdao-university-of-science-and-technology",
    "ne": "Chinese Language Program — Spring 2027",
    "nz": "汉语进修生项目（2027年春季）",
    "d": "language",
    "c": "chinese-education",
    "l": "U",
    "dt": [
      "one semester or one year",
      "1学期或2学期"
    ],
    "a": true,
    "v": "facts",
    "ps": "draft",
    "va": "2026-10-19",
    "fac": [
      "International College, Qingdao University of Science and Technology",
      "青岛科技大学国际学院"
    ],
    "lr": [
      [
        "other",
        "Chinese-language classes are offered at beginner, intermediate and advanced levels. The spring 2027 guide does not publish an entry HSK minimum; choose the programme matching your study plan and confirm the appropriate level with QUST."
      ]
    ],
    "cy": {
      "ay": "2026-2027",
      "st": "draft",
      "ds": "published",
      "it": "spring",
      "va": "2026-10-19",
      "cl": "2026-11-30",
      "tu": [
        7000,
        "semester",
        "confirmed"
      ],
      "fee": 400,
      "note": [
        "The official spring 2027 guide states an application deadline of 30 November 2026, with study from March to June 2027 or March to December 2027. Select one semester or two semesters in the application system; no numeric month conversion or full-programme tuition total is supplied here. No opening date or cutoff time is published. Tuition is CNY7,000 per semester and payable for the semesters/academic year shown on JW202 or DQ. The separate CNY400 application fee is payable after pre-evaluation and non-refundable regardless of the review result. Tuition is non-refundable unless the reason is attributable to the university. The linked fee schedule lists term-time dormitory prices by room category and number of occupants, with separate holiday prices; a CNY500 deposit is returned if the room and contents are undamaged, electricity is extra, semester dormitory charges are non-refundable for early checkout, and stays under two months use short-term rates. Insurance is CNY800 per year or CNY400 per half year and is bought online; the fee page states insurance is required for stays over six months. Residence-permit fees are CNY400 per half year and the initial physical examination is about CNY200–600. Agreement-based group/institution fees may differ. After approval, QUST emails the Admission Letter and JW202 or DQ. Transfers from other Chinese universities require a local T visa plus the original completion certificate and original examination results. Contact aoic@qust.edu.cn, +86-532-88959006/88956873; Admission Office, Nanyuan Building1, 99 Songling Road, Qingdao. The official Chinese and English pages currently both name spring2027 and the 2026 deadline, but their displayed publication dates are 2024-11-29 and 2024-12-02. These dates are retained as a source anomaly; no year was rolled forward by the catalogue.",
        "官方2027春季简章明确截止2026年11月30日，学习时间为2027年3—6月或3—12月，申请时选择1学期或2学期；这里不换算月数，也不自行列全程学费合计。未公布起报日或当天截止时点。学费7000元/学期，按JW202或DQ标注的学期或学年支付；另付400元申请费，初审通过后缴纳，无论审核结果如何均不退还。学费非校方原因不退。链接费用页按房型及入住人数列学期内宿舍费，假期费用另计；住宿押金500元，无损坏退房时退还，电费自理。宿舍按学期收费，中途退房不退，不足两月按短期标准。保险800元/年或400元/半年，网上自行购买；费用页列在华超过六个月须购买。居留许可400元/半年，首次体检约200—600元。协议单位、团体按协议收费。录取后学校邮件发送录取通知书和JW202或DQ。从国内其他高校转校者须当地T签证及原学校结业证明、考试成绩原件。咨询aoic@qust.edu.cn，+86-532-88959006/88956873；青岛市松岭路99号南苑1号楼招生办公室。中英文官网当前正文均明确2027春季及2026截止日，但页面显示发布时间分别为2024-11-29、2024-12-02；此处保留该来源异常，未由平台滚动推演年份。"
      ]
    }
  },
  {
    "s": "renmin-university-of-china-bachelor-db2769189aaa7a7b1fb9241a",
    "u": "renmin-university-of-china",
    "ne": "Global BBA Program",
    "d": "bachelor",
    "c": "other",
    "l": "U",
    "v": "identity",
    "ps": "verified",
    "va": "2026-10-30"
  },
  {
    "s": "renmin-university-of-china-chinese-language-program-language",
    "u": "renmin-university-of-china",
    "ne": "Chinese Language Program",
    "nz": "Chinese Language Program",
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
      "ds": "published",
      "it": "spring",
      "va": "2026-07-27",
      "op": "2026-10-15",
      "cl": "2026-11-15",
      "fee": 800
    }
  },
  {
    "s": "sues-chemical-engineering-and-technology-master-chinese",
    "u": "moe-4131010856",
    "ne": "Chemical Engineering & Technology",
    "nz": "化学工程与技术",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "lr": [
      [
        "HSK",
        "HSK Level 4 with score 180 or above. International graduates of Chinese-taught undergraduate programmes at universities in China are exempt from providing an HSK certificate."
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-23",
      "op": "2027-01-01",
      "cl": "2027-06-15",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "fee": 0,
      "note": [
        "Official 2027 self-funded Chinese-taught master’s scope. Qualification source wording is 具有学士学位或同等学历 in the Chinese guide and Bachelor or higher education degree in the English guide. These support the comparable bachelor-level requirement; equivalency/higher-qualification edge cases require university confirmation. Degree-programme application/registration fee is explicitly exempted. Registration is generally in September each year, with the exact date and requirements governed by the Admission Notice; no exact 2027 enrollment day is invented. The programme list is subject to the university’s latest notice. Full-time mode, a specific degree-award abbreviation and a numerical HSK-certificate validity period are not stated in these reviewed guides.",
        "2027年自费中文硕士范围。学历措辞保留中文原文“具有学士学位或同等学历”和英文原文“Bachelor or higher education degree”；共同可确认的是学士层次要求，同等学历或更高学历边界个案须由学校确认。学历项目报名费明确免除。学历项目通常每年9月入学，具体日期及要求以录取通知为准，不推定精确2027报到日；专业名单以学校最新通知为准。本次材料未明确全日制属性、具体学位英文缩写或HSK证书的数值有效期。"
      ]
    }
  },
  {
    "s": "sues-control-science-and-engineering-master-chinese",
    "u": "moe-4131010856",
    "ne": "Control Science & Engineering",
    "nz": "控制科学与工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "lr": [
      [
        "HSK",
        "HSK Level 4 with score 180 or above. International graduates of Chinese-taught undergraduate programmes at universities in China are exempt from providing an HSK certificate."
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-23",
      "op": "2027-01-01",
      "cl": "2027-06-15",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "fee": 0,
      "note": [
        "Official 2027 self-funded Chinese-taught master’s scope. Qualification source wording is 具有学士学位或同等学历 in the Chinese guide and Bachelor or higher education degree in the English guide. These support the comparable bachelor-level requirement; equivalency/higher-qualification edge cases require university confirmation. Degree-programme application/registration fee is explicitly exempted. Registration is generally in September each year, with the exact date and requirements governed by the Admission Notice; no exact 2027 enrollment day is invented. The programme list is subject to the university’s latest notice. Full-time mode, a specific degree-award abbreviation and a numerical HSK-certificate validity period are not stated in these reviewed guides.",
        "2027年自费中文硕士范围。学历措辞保留中文原文“具有学士学位或同等学历”和英文原文“Bachelor or higher education degree”；共同可确认的是学士层次要求，同等学历或更高学历边界个案须由学校确认。学历项目报名费明确免除。学历项目通常每年9月入学，具体日期及要求以录取通知为准，不推定精确2027报到日；专业名单以学校最新通知为准。本次材料未明确全日制属性、具体学位英文缩写或HSK证书的数值有效期。"
      ]
    }
  },
  {
    "s": "sues-materials-science-and-engineering-master-chinese",
    "u": "moe-4131010856",
    "ne": "Materials Science & Engineering",
    "nz": "材料科学与工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "lr": [
      [
        "HSK",
        "HSK Level 4 with score 180 or above. International graduates of Chinese-taught undergraduate programmes at universities in China are exempt from providing an HSK certificate."
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-23",
      "op": "2027-01-01",
      "cl": "2027-06-15",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "fee": 0,
      "note": [
        "Official 2027 self-funded Chinese-taught master’s scope. Qualification source wording is 具有学士学位或同等学历 in the Chinese guide and Bachelor or higher education degree in the English guide. These support the comparable bachelor-level requirement; equivalency/higher-qualification edge cases require university confirmation. Degree-programme application/registration fee is explicitly exempted. Registration is generally in September each year, with the exact date and requirements governed by the Admission Notice; no exact 2027 enrollment day is invented. The programme list is subject to the university’s latest notice. Full-time mode, a specific degree-award abbreviation and a numerical HSK-certificate validity period are not stated in these reviewed guides.",
        "2027年自费中文硕士范围。学历措辞保留中文原文“具有学士学位或同等学历”和英文原文“Bachelor or higher education degree”；共同可确认的是学士层次要求，同等学历或更高学历边界个案须由学校确认。学历项目报名费明确免除。学历项目通常每年9月入学，具体日期及要求以录取通知为准，不推定精确2027报到日；专业名单以学校最新通知为准。本次材料未明确全日制属性、具体学位英文缩写或HSK证书的数值有效期。"
      ]
    }
  },
  {
    "s": "sues-mechanical-engineering-master-chinese",
    "u": "moe-4131010856",
    "ne": "Mechanical Engineering",
    "nz": "机械工程",
    "d": "master",
    "c": "engineering",
    "l": "C",
    "m": 36,
    "a": true,
    "v": "facts",
    "ps": "verified",
    "va": "2026-11-23",
    "lr": [
      [
        "HSK",
        "HSK Level 4 with score 180 or above. International graduates of Chinese-taught undergraduate programmes at universities in China are exempt from providing an HSK certificate."
      ]
    ],
    "cy": {
      "ay": "2027",
      "st": "verified",
      "ds": "published",
      "it": "other",
      "va": "2026-11-23",
      "op": "2027-01-01",
      "cl": "2027-06-15",
      "tu": [
        25000,
        "academic-year",
        "confirmed"
      ],
      "fee": 0,
      "note": [
        "Official 2027 self-funded Chinese-taught master’s scope. Qualification source wording is 具有学士学位或同等学历 in the Chinese guide and Bachelor or higher education degree in the English guide. These support the comparable bachelor-level requirement; equivalency/higher-qualification edge cases require university confirmation. Degree-programme application/registration fee is explicitly exempted. Registration is generally in September each year, with the exact date and requirements governed by the Admission Notice; no exact 2027 enrollment day is invented. The programme list is subject to the university’s latest notice. Full-time mode, a specific degree-award abbreviation and a numerical HSK-certificate validity period are not stated in these reviewed guides.",
        "2027年自费中文硕士范围。学历措辞保留中文原文“具有学士学位或同等学历”和英文原文“Bachelor or higher education degree”；共同可确认的是学士层次要求，同等学历或更高学历边界个案须由学校确认。学历项目报名费明确免除。学历项目通常每年9月入学，具体日期及要求以录取通知为准，不推定精确2027报到日；专业名单以学校最新通知为准。本次材料未明确全日制属性、具体学位英文缩写或HSK证书的数值有效期。"
      ]
    }
  },
  {
    "s": "vm-must-design-master",
    "u": "macau-university-of-science-and-technology",
    "ne": "Master of Design",
    "nz": "设计学硕士",
    "d": "master",
    "c": "art-design",
    "l": "B",
    "m": 24,
    "mx": 36,
    "v": "identity",
    "ps": "draft",
    "va": "2026-11-16",
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-11-16",
      "note": [
        "Only explicitly reviewed dates and CNY fees are structured. Unknown fees and application charges remain null.",
        "仅结构化经明确复核的日期及人民币学费；未知学费及申请费保持空值。"
      ]
    }
  },
  {
    "s": "vm-must-film-production-master",
    "u": "macau-university-of-science-and-technology",
    "ne": "Master of Film Production",
    "nz": "电影制作硕士",
    "d": "master",
    "c": "art-design",
    "l": "B",
    "m": 24,
    "mx": 36,
    "v": "identity",
    "ps": "draft",
    "va": "2026-11-16",
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-11-16",
      "note": [
        "Only explicitly reviewed dates and CNY fees are structured. Unknown fees and application charges remain null.",
        "仅结构化经明确复核的日期及人民币学费；未知学费及申请费保持空值。"
      ]
    }
  },
  {
    "s": "vm-must-interactive-media-master",
    "u": "macau-university-of-science-and-technology",
    "ne": "Master of Fine Arts in Interactive Media",
    "nz": "互动媒体艺术硕士",
    "d": "master",
    "c": "art-design",
    "l": "B",
    "m": 24,
    "mx": 36,
    "v": "identity",
    "ps": "draft",
    "va": "2026-11-16",
    "cy": {
      "ay": "2027-2028",
      "st": "draft",
      "ds": "not-announced",
      "it": "autumn",
      "va": "2026-11-16",
      "note": [
        "Only explicitly reviewed dates and CNY fees are structured. Unknown fees and application charges remain null.",
        "仅结构化经明确复核的日期及人民币学费；未知学费及申请费保持空值。"
      ]
    }
  }
]

export const PROGRAM_DETAIL_SHARD_24: Record<string, ProgramDetails> = Object.fromEntries(FACTS.map((f) => [f.s, build(f)]))
