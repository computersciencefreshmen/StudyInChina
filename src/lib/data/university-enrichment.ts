import type { LocalizedText } from './types'
import { UNI_SHARD_SUMMARIES as UNI_SHARD_1_SUMMARIES } from './university-shards/uni-shard-1'
import { UNI_SHARD_SUMMARIES as UNI_SHARD_2_SUMMARIES } from './university-shards/uni-shard-2'
import { UNI_SHARD_SUMMARIES as UNI_SHARD_3_SUMMARIES } from './university-shards/uni-shard-3'

const MIN_BASE_SUMMARY_CHARS = 60

/**
 * Integrator gap-fill: universities.json carries no summary for these three
 * institutions and no Wave B shard covered them. Statements are limited to
 * widely documented, stable facts (location, type, language of instruction).
 */
const GAP_FILL_SUMMARIES: Record<string, LocalizedText> = {
  'university-of-nottingham-ningbo-china': {
    en: 'University of Nottingham Ningbo China is a Sino-foreign university in Ningbo, Zhejiang, set up with the UK’s University of Nottingham. Programmes are taught in English and lead to University of Nottingham degrees.',
    zh: '宁波诺丁汉大学是位于浙江宁波的中外合作大学，由英国诺丁汉大学与中方合作创办，课程以英语授课，毕业生可获得诺丁汉大学学位。',
    ru: 'Нинбоский университет Ноттингема в Китае — китайско-иностранный вуз в Нинбо (Чжэцзян), созданный совместно с британским Ноттингемским университетом. Обучение ведётся на английском языке и ведёт к дипломам Ноттингемского университета.',
    de: 'Die University of Nottingham Ningbo China ist eine chinesisch-ausländische Hochschule in Ningbo (Zhejiang), gegründet gemeinsam mit der britischen University of Nottingham. Die Lehre erfolgt auf Englisch und führt zu Abschlüssen der University of Nottingham.',
    fr: 'L’University of Nottingham Ningbo China est une université sino-étrangère située à Ningbo (Zhejiang), créée avec l’University of Nottingham britannique. Les cours sont dispensés en anglais et mènent à des diplômes de l’University of Nottingham.',
    es: 'La University of Nottingham Ningbo China es una universidad sino-extranjera en Ningbo (Zhejiang), creada junto con la University of Nottingham británica. Las clases se imparten en inglés y conducen a títulos de la University of Nottingham.',
  },
  'luxun-academy-of-fine-arts': {
    en: 'Luxun Academy of Fine Arts is a specialist art institution in Shenyang, Liaoning, offering undergraduate and postgraduate study in fine arts and design. International applicants should confirm the language of instruction with the academy.',
    zh: '鲁迅美术学院位于辽宁沈阳，是专业美术院校，设有美术与设计类本科及研究生课程。国际申请者请向学院核实授课语言要求。',
    ru: 'Академия изящных искусств имени Лу Синя — профильный художественный вуз в Шэньяне (Ляонин), предлагающий программы бакалавриата и магистратуры по изобразительному искусству и дизайну. Язык обучения иностранным абитуриентам лучше уточнить в академии.',
    de: 'Die Luxun Academy of Fine Arts ist eine Kunsthochschule in Shenyang (Liaoning) mit Bachelor- und Masterstudiengängen in Bildender Kunst und Design. Internationale Bewerber sollten die Unterrichtssprache direkt bei der Akademie bestätigen.',
    fr: 'La Luxun Academy of Fine Arts est un établissement spécialisé en arts à Shenyang (Liaoning), proposant des cursus de licence et de master en beaux-arts et en design. Les candidats internationaux doivent confirmer la langue d’enseignement auprès de l’académie.',
    es: 'La Luxun Academy of Fine Arts es una institución especializada en artes en Shenyang (Liaoning), con estudios de grado y posgrado en bellas artes y diseño. Los solicitantes internacionales deben confirmar el idioma de enseñanza con la academia.',
  },
  'macau-university-of-science-and-technology': {
    en: 'Macau University of Science and Technology is a private university in the Macao SAR offering programmes from bachelor to doctoral level across science, technology, business, law, health and the humanities. Check each programme for its language of instruction.',
    zh: '澳门科技大学是澳门特别行政区的私立大学，开设涵盖科技、商科、法学、健康与人文等领域的学士至博士课程。请逐一核实各项目的授课语言。',
    ru: 'Университет науки и технологий Макао — частный вуз в САР Макао, предлагающий программы от бакалавриата до докторантуры по науке, технологиям, бизнесу, праву, здравоохранению и гуманитарным наукам. Язык обучения следует проверять по каждой программе.',
    de: 'Die Macau University of Science and Technology ist eine private Universität in der Sonderverwaltungszone Macau mit Studiengängen vom Bachelor bis zur Promotion in Naturwissenschaft, Technik, Wirtschaft, Recht, Gesundheit und Geisteswissenschaften. Die Unterrichtssprache ist je Programm zu prüfen.',
    fr: 'La Macau University of Science and Technology est une université privée de la RAS de Macao proposant des programmes de la licence au doctorat en sciences, technologie, gestion, droit, santé et lettres. La langue d’enseignement doit être vérifiée pour chaque programme.',
    es: 'La Macau University of Science and Technology es una universidad privada de la RAE de Macao con programas desde el grado hasta el doctorado en ciencias, tecnología, empresa, derecho, salud y humanidades. Conviene comprobar el idioma de enseñanza de cada programa.',
  },
}

/** Six-locale editorial summaries for universities lacking a base summary (Wave B shards 1-3 plus 3 gap-fills). */
export const UNIVERSITY_SUMMARIES: Record<string, LocalizedText> = {
  ...UNI_SHARD_1_SUMMARIES,
  ...UNI_SHARD_2_SUMMARIES,
  ...UNI_SHARD_3_SUMMARIES,
  ...GAP_FILL_SUMMARIES,
}

/**
 * Returns the university summary to display. A base summary (>= 60 chars in English)
 * wins for the locales it carries; enrichment fills the remaining locales or
 * replaces a missing/short base entirely.
 */
export function getUniversitySummary(slug: string, fallback?: LocalizedText | null): LocalizedText | null {
  const enriched = Object.hasOwn(UNIVERSITY_SUMMARIES, slug) ? UNIVERSITY_SUMMARIES[slug] : undefined
  const usable = (fallback?.en?.trim().length ?? 0) >= MIN_BASE_SUMMARY_CHARS
  if (!usable) return enriched ?? fallback ?? null
  if (!enriched) return fallback ?? null
  const merged: LocalizedText = { ...enriched }
  for (const [locale, value] of Object.entries(fallback ?? {}) as Array<[keyof LocalizedText, string | undefined]>) {
    if (value?.trim()) merged[locale] = value
  }
  return merged
}
