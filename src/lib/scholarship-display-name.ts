import type { LaunchLocale } from '@/i18n/config'
import type { Scholarship } from '@/lib/data/types'

const HAN_CHAR_RE = /[\u4e00-\u9fff]/

const EXPLICIT_ENGLISH_SCHOLARSHIP_NAMES: Record<string, string> = {
  'scholarship-f06adf4b8d75c57af778074b':
    'Beijing Institute of Petrochemical Technology Autumn & Spring International Student Scholarship',
  'scholarship-1b608264f2af9414d1450467':
    'Chinese Government Scholarship (Shantou University)',
  'scholarship-f0a40bd51c2c0b6fa89c3f7d':
    'Chinese Government Scholarship — University Autonomous Enrollment Track (Ningxia University)',
  'scholarship-a5394af67aa1bbee5e0f2169':
    'Chinese Government Scholarship — High-Level Postgraduate Program (Guangzhou University of Chinese Medicine)',
  'scholarship-29611584ba500501bd55d87d':
    'International Chinese Language Teachers Scholarship (Harbin Engineering University)',
  'scholarship-1be3a89630ea5a02fe4d0207':
    'Chinese Government Scholarship — High-Level Postgraduate Program (Henan University)',
  'scholarship-xmu-new-international-students-bachelor-chinese-2027-first':
    'Xiamen University 2027 Freshman Scholarship (Chinese-Taught Bachelor, First Class)',
  'scholarship-d25479c4d111ccf99a0b7d84':
    'Guilin Medical University Outstanding International Student Scholarship',
  'scholarship-5d61075522af1c895106267d':
    'Fujian Provincial Government Scholarship for International Students (Fujian Normal University)',
  'scholarship-75c22daa61184f42e5d1cb15':
    'Guangdong Provincial Government Outstanding International Student Scholarship (Guangzhou Academy of Fine Arts)',
  'scholarship-44c6aace5c984cf65fa30be7':
    'Shanghai Business School International Student Scholarship',
  'scholarship-01e2baef31aad64e77bf6d8f':
    'Chinese Government Scholarship — High-Level Postgraduate Program (Sichuan Agricultural University)',
  'scholarship-d40918cc8df45aeaa6889f4d':
    'Hainan Provincial Government International Student Scholarship (Hainan Normal University)',
  'scholarship-cedf94d298e06c6fd8f2da31':
    'Tianjin Municipal Government Scholarship (Nankai University)',
  'scholarship-bd5049676d49ebbdef32f739':
    "Qingdao University President's Scholarship for International Students",
  'scholarship-500126675d57683797b33ae4':
    'International Chinese Language Teachers Scholarship (Shenzhen University)',
  'scholarship-bc742015ded181da4a87ba7b':
    'Shenzhen University International Student Scholarship',
  'scholarship-2744f384e2eb8ddab81740b6':
    'Shenzhen Universiade International Student Scholarship (Shenzhen University)',
  'scholarship-ecc2d9ba882e03aefeb29559':
    'International Chinese Language Teachers Scholarship (Hainan Normal University)',
  'scholarship-32bc0302f99da815941a2e1b':
    'International Chinese Language Teachers Scholarship (Beihang University)',
}

const SLUG_PHRASE_REPLACEMENTS: Array<[RegExp, string]> = [
  [/中国政府奖学金[—\-\s“]*高水平研究生[”]?项目?/gu, 'Chinese Government Scholarship — High-Level Postgraduate Program'],
  [/中国政府奖学金高校自主招生项目/gu, 'Chinese Government Scholarship — University Autonomous Track'],
  [/中国政府奖学金/gu, 'Chinese Government Scholarship'],
  [/国际中文教师奖学金/gu, 'International Chinese Language Teachers Scholarship'],
  [/外国留学生奖学金/gu, 'International Student Scholarship'],
  [/国际学生新生奖学金/gu, 'Freshman International Student Scholarship'],
  [/国际学生奖学金/gu, 'International Student Scholarship'],
  [/优秀来华留学生奖学金/gu, 'Outstanding International Student Scholarship'],
  [/来粤留学生奖学金/gu, 'Provincial Government International Student Scholarship'],
  [/省政府/gu, 'Provincial Government '],
  [/市政府奖学金/gu, 'Municipal Government Scholarship'],
  [/校长奖学金/gu, "President's Scholarship"],
]

function fallbackEnglishTitle(scholarship: Pick<Scholarship, 'id' | 'slug' | 'name'>): string {
  const mapped = EXPLICIT_ENGLISH_SCHOLARSHIP_NAMES[scholarship.id]
  if (mapped) return mapped

  const rawZh = scholarship.name.zh ?? scholarship.name.en ?? ''
  let translated = rawZh
  for (const [pattern, replacement] of SLUG_PHRASE_REPLACEMENTS) {
    translated = translated.replace(pattern, replacement)
  }
  if (translated && !HAN_CHAR_RE.test(translated)) {
    return translated.replace(/\s+/g, ' ').trim()
  }

  return scholarship.slug
    .replace(/-[a-f0-9]{16,}$/i, '')
    .split('-')
    .filter(Boolean)
    .map((part) => (part.length <= 3 ? part.toUpperCase() : part[0]!.toUpperCase() + part.slice(1)))
    .join(' ')
}

/**
 * Pure presentation helper for scholarship names.
 * Never mutates raw JSON identities (which are SHA-256 verified by identity-acceptance).
 * Guarantees zero untranslated Han titles leak into non-Chinese UI locales or /llms-full.txt.
 */
export function localizeScholarshipName(
  scholarship: Pick<Scholarship, 'id' | 'slug' | 'name'>,
  locale: LaunchLocale,
): string {
  if (locale === 'zh') {
    return scholarship.name.zh?.trim() || scholarship.name.en?.trim() || scholarship.slug
  }

  const localeCandidate = scholarship.name[locale]?.trim()
  if (localeCandidate && !HAN_CHAR_RE.test(localeCandidate)) {
    return localeCandidate
  }

  const enCandidate = scholarship.name.en?.trim()
  if (enCandidate && !HAN_CHAR_RE.test(enCandidate)) {
    return EXPLICIT_ENGLISH_SCHOLARSHIP_NAMES[scholarship.id] ?? enCandidate
  }

  return fallbackEnglishTitle(scholarship)
}
