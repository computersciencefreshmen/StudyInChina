import { classifyProgramField } from './data/fields'

export const CV_EXCERPT_MAX = 2_200
export const cvEducationLevels = ['secondary', 'bachelor', 'master', 'doctorate'] as const

const academic = /education|academic|degree|bachelor|master|ph\.?d|undergraduate|\bb\.?\s?(?:eng|sc|tech|com|ed|ba|[ase]\.?)(?=\s|$|[|,;(:–.-])|diploma|gpa|research|major|thesis|qualification|university|coursework|skills|projects?|ielts|toefl|hsk|graduat|awarded|completed|scholarship|honors?|awards?|publication|percentile|\bc9\b|985|211|学历|本科|学士|硕士|博士|大[一二三四]|专业|教育|研究|论文|项目|技能|课程|绩点|均分|排名|毕业|奖学金|荣誉|奖项|发表|专利|双一流/iu
const namedDegree = /(?:bachelor(?:'s)?|master(?:'s)?|doctoral degree|undergraduate)\s+(?:of|in)\s+|\b(?:[bm]\.?\s?(?:sc|eng|tech|com|ed|ba)|[bm]\.\s?[ase]\.?|ph\.?d|undergraduate)\b|(?:专业|主修|学科)\s*[:：]|(?:本科|学士|硕士|博士|大[一二三四])/iu
const academicHeading = /^(?:education(?:al)?(?:\s+(?:background|history|qualifications))?(?:\s*[&/]\s*[^\n:：|]{1,24})?|academic\s+(?:background|history|qualifications)(?:\s*[&/]\s*[^\n:：|]{1,24})?|qualifications|formation(?: académique)?|études|ausbildung|studium|formación(?: académica)?|educación|образование|教育(?:经历|背景|情况)?(?:[与和及][^:：\n]{1,18})?|学历(?:背景|信息|情况)?|学习经历)\s*[:|]?\s*$/iu
const nextHeading = /^(?:work(?: experience)?|employment|experience|skills|projects?|languages?|references?|expérience(?: professionnelle)?|compétences|berufserfahrung|kenntnisse|experiencia(?: laboral| profesional)?|habilidades|опыт работы|навыки|工作经历|实习经历|技能|语言能力)\s*[:|]?\s*$/iu
const academicDetail = /\b(?:faculty|department|school of|field of study|speciali[sz]ation|domaine d'études|spécialité|fachrichtung|especialidad|licenciatura|maestría|baccalauréat|diplôme|doktorgrad|abschluss|ingénieur|ingenier[oa]|b\.\s?[ase]\.|m\.\s?[ase]\.|undergraduate|scholarship|honors?|gpa|percentile|c9)\b|(?:факультет|специальность|диплом|бакалавр|магистр|院系|研究方向|学位|就读|结业|本科|学士|硕士|博士|奖学金|绩点|均分|排名|985|211|双一流)/iu
const personalLine = /^(?:[•●▪◦·-]\s*)?(?:full name|name|e-?mail|telephone|phone|mobile|(?:home )?address|passport(?:\s*(?:no\.?|number|id|#))?|national(?:\s+identification)?\s+id(?:\s+number)?|nationality|date of birth|references?|linkedin|wechat(?:\s+id)?|nom(?: complet)?|adresse|passeport(?:\s*(?:n°|numéro))?|nombre(?: completo)?|dirección|pasaporte(?:\s*(?:número|no\.?))?|anschrift|reisepass(?:nummer)?|паспорт(?:ные данные)?|姓名|出生(?:日期)?|地址|护照(?:号码?|编号)?|国籍|身份证(?:号码?)?|电话|邮箱|微信号)\s*[:：]/iu

export function stripCvContacts(text: string): string {
  return text.normalize('NFKC')
    .replace(/\b[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+/gu, '[removed]')
    .replace(/(?:https?:\/\/|www\.)[^\s]+/giu, '[removed]')
    .replace(/(?<!\d)(?:\+?\d[ .()-]*){8,}(?!\d)/gu, value =>
      /^\d{4}(?:\s*[-.]\s*\d{1,2})?\s*-\s*\d{4}(?:\s*[-.]\s*\d{1,2})?$/.test(value.trim()) ? value : '[removed]')
    .split(/[\r\n\f]+/u).filter(line => !personalLine.test(line.trim())).join('\n')
}

function excerptLines(text: string) {
  return stripCvContacts(text).split('\n').map(line => line.trim())
    .filter(line => /\p{L}/u.test(line.replaceAll('[removed]', '')))
}

function excerptText(lines: string[]) {
  return lines.map(line => line.slice(0, 300)).join('\n').slice(0, CV_EXCERPT_MAX)
}

/** Select academic snippets for the on-device field proposal. */
export function cvAcademicExcerpt(text: string): string {
  return excerptText(excerptLines(text).filter(line => academic.test(line) || namedDegree.test(line)))
}

/** Prepare editable text for the explicit opt-in to model-assisted interpretation, with fallback metadata. */
export function cvAnalysisExcerptWithMeta(text: string): { text: string; weakFallback: boolean } {
  const lines = excerptLines(text)
  let remainingContext = 0
  const selected = lines.filter(line => {
    if (academicHeading.test(line)) remainingContext = 8
    if (nextHeading.test(line)) remainingContext = 0
    const include = remainingContext > 0 || academic.test(line) || namedDegree.test(line) || academicDetail.test(line)
    remainingContext = Math.max(0, remainingContext - 1)
    return include
  })
  // The fallback still passes through the visible preview editor and requires consent.
  if (selected.length) return { text: excerptText(selected), weakFallback: false }
  return { text: excerptText(lines.slice(0, 8)), weakFallback: lines.length > 0 }
}

/** Prepare editable text for the explicit opt-in to model-assisted interpretation. */
export function cvAnalysisExcerpt(text: string): string {
  return cvAnalysisExcerptWithMeta(text).text
}

/** Conservative on-device proposal when one named degree suggests one field. */
export function cvStudyField(excerpt: string) {
  const detected = new Set(excerpt.split('\n').filter(line => namedDegree.test(line)).map(line =>
    classifyProgramField({ name: { en: line, zh: line }, degreeLevel: 'other', discipline: 'other' })))
  detected.delete('interdisciplinary')
  return detected.size === 1 ? detected.values().next().value : undefined
}
