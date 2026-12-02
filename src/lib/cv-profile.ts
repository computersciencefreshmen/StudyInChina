import { classifyProgramField } from './data/fields'

export const CV_EXCERPT_MAX = 2_200
export const cvEducationLevels = ['secondary', 'bachelor', 'master', 'doctorate'] as const

const academic = /education|academic|degree|bachelor|master|ph\.?d|diploma|gpa|research|major|thesis|qualification|university|coursework|skills|projects?|ielts|toefl|hsk|graduat|awarded|completed|学历|本科|学士|硕士|博士|专业|教育|研究|论文|项目|技能|课程|绩点|毕业/iu
const namedDegree = /(?:bachelor(?:'s)?|master(?:'s)?|doctoral degree)\s+(?:of|in)\s+|\b(?:[bm]\.?sc|[bm]\.?eng|ph\.?d)\b|(?:专业|主修)\s*[:：]/iu
const personalLine = /^(?:name|e-?mail|telephone|phone|mobile|address|passport|nationality|date of birth|references?|姓名|出生|地址|护照|国籍|身份证|电话|邮箱)\s*[:：]/iu

export function stripCvContacts(text: string): string {
  return text.normalize('NFKC')
    .replace(/\b[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+/gu, '[removed]')
    .replace(/(?:https?:\/\/|www\.)[^\s]+/giu, '[removed]')
    .replace(/(?<!\d)(?:\+?\d[ .()-]*){8,}(?!\d)/gu, value =>
      /^\d{4}(?:\s*[-.]\s*\d{1,2})?\s*-\s*\d{4}(?:\s*[-.]\s*\d{1,2})?$/.test(value.trim()) ? value : '[removed]')
    .split(/[\r\n\f]+/u).filter(line => !personalLine.test(line.trim())).join('\n')
}

/** Select academic snippets locally. The student can edit the exact outbound text. */
export function cvAcademicExcerpt(text: string): string {
  return stripCvContacts(text).split('\n').map(line => line.trim())
    .filter(line => academic.test(line) || namedDegree.test(line)).map(line => line.slice(0, 300))
    .join('\n').slice(0, CV_EXCERPT_MAX)
}

/** Conservative on-device proposal when one named degree suggests one field. */
export function cvStudyField(excerpt: string) {
  const detected = new Set(excerpt.split('\n').filter(line => namedDegree.test(line)).map(line =>
    classifyProgramField({ name: { en: line, zh: line }, degreeLevel: 'other', discipline: 'other' })))
  detected.delete('interdisciplinary')
  return detected.size === 1 ? detected.values().next().value : undefined
}
