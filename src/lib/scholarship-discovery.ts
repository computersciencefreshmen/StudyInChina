import type { LaunchLocale } from '@/i18n/config'
import type { Scholarship } from './data/types'
import { formatDate, localize } from './data/format'
import { isCurrentVerifiedRecord } from './data/freshness'
import { getPublicScholarshipEnrichment } from './data/scholarship-notices'
import { coverageLabel } from './data/scholarship'
import { localizeScholarshipName } from './scholarship-display-name'
import { isIndexableScholarship } from './seo/indexability'

export const scholarshipNavigation: Record<LaunchLocale, {
  related: string; official: string; check: string; match: string
}> = {
  en: {
    related: 'Compare other funding options', official: 'Check the official source',
    check: 'Use these figures for planning. Check the award amount, eligibility and deadline for your intake with the provider before applying.',
    match: 'Find programs at this university',
  },
  zh: {
    related: '比较同类奖学金', official: '查看官方来源',
    check: '以下信息可用于规划。请到官方来源核对当期的资助额度、申请资格和截止日期。',
    match: '匹配本校项目',
  },
  ru: {
    related: 'Сравните другие стипендии', official: 'Сверить с официальным источником',
    check: 'Эти сведения помогут составить план. Перед подачей уточните у организатора сумму, условия и сроки для вашего набора.',
    match: 'Подобрать программы этого вуза',
  },
  de: {
    related: 'Weitere Stipendien vergleichen', official: 'Offizielle Quelle prüfen',
    check: 'Prüfen Sie vor der Bewerbung Höhe, Voraussetzungen und Frist für Ihren Studienbeginn beim Anbieter.',
    match: 'Studiengänge dieser Hochschule finden',
  },
  fr: {
    related: 'Comparer d’autres bourses', official: 'Vérifier la source officielle',
    check: 'Avant de postuler, confirmez le montant, les critères et la date limite de votre rentrée auprès de l’organisme.',
    match: 'Trouver les formations de cette université',
  },
  es: {
    related: 'Comparar otras becas', official: 'Consultar la fuente oficial',
    check: 'Antes de solicitar la beca, comprueba con el organismo el importe, los requisitos y el plazo para tu convocatoria.',
    match: 'Buscar programas de esta universidad',
  },
}

// Reuse structured coverage fields in the visible summary, metadata and JSON-LD.
// Keep the published award name intact when there is no reviewed translation.
export function scholarshipSummary(item: Scholarship, locale: LaunchLocale, today: string) {
  const title = localizeScholarshipName(item, locale)
  if (!isCurrentVerifiedRecord(item, today) || item.verifiedAt > today) {
    return title + ' · ' + scholarshipNavigation[locale].check
  }
  if (locale !== 'ru' || item.summary?.ru?.trim()) {
    return item.summary ? localize(item.summary, locale) : title
  }
  const enrichment = getPublicScholarshipEnrichment(item.slug, today)
  const tuition = item.coverage.tuition === 'unknown' ? enrichment?.tuition : item.coverage.tuition
  const room = item.coverage.accommodation === 'unknown' ? enrichment?.accommodation : item.coverage.accommodation
  const deadline = item.deadline ?? enrichment?.deadline2027
  const details = [
    tuition && tuition !== 'unknown' && 'обучение — ' + coverageLabel(tuition, locale).toLowerCase(),
    room && room !== 'unknown' && 'проживание — ' + coverageLabel(room, locale).toLowerCase(),
    deadline ? 'срок подачи — ' + formatDate(deadline, locale, '') : 'срок подачи уточните у организатора',
  ].filter(Boolean)
  return title + '. Условия финансирования в Китае — ' + details.join(', ') + '.'
}

// Search snippets stay concise, while each page retains its full award summary.
// For a dated route the scope is more useful than a generic funding amount.
export function scholarshipSnippet(item: Scholarship, locale: LaunchLocale, today: string) {
  const summary = scholarshipSummary(item, locale, today)
  if (!isCurrentVerifiedRecord(item, today) || item.verifiedAt > today) return summary
  if (locale !== 'zh' && locale !== 'en' && locale !== 'ru') return summary

  const title = localizeScholarshipName(item, locale)
  const entry = getPublicScholarshipEnrichment(item.slug, today)
  if (entry?.dateReview) {
    const date = entry.deadline2027 ? formatDate(entry.deadline2027, locale, '') + ' · ' : ''
    return title + ' · ' + date + entry.dateReview.scope[locale]
  }
  const tuition = item.coverage.tuition === 'unknown' ? entry?.tuition : item.coverage.tuition
  const room = item.coverage.accommodation === 'unknown' ? entry?.accommodation : item.coverage.accommodation
  const details = [
    tuition && tuition !== 'unknown' && {
      en: 'Tuition', zh: '学费', ru: 'Обучение',
    }[locale] + ' · ' + coverageLabel(tuition, locale).toLowerCase(),
    room && room !== 'unknown' && {
      en: 'Housing', zh: '住宿', ru: 'Жильё',
    }[locale] + ' · ' + coverageLabel(room, locale).toLowerCase(),
  ].filter(Boolean)
  const prompt = {
    en: 'Check eligibility and dates with the provider.',
    zh: '查看资助范围，并向主办方核实当期资格和日期。',
    ru: 'Уточните условия и сроки у организатора.',
  }[locale]
  const separator = locale === 'zh' ? '。' : '. '
  const first = [title, details.join(locale === 'zh' ? '，' : ', ')].filter(Boolean).join(separator)
  return first.length + prompt.length < 164 || !details.length ? first + separator + prompt : first
}

// Adjacent alternatives stay in the same funding category. They are not
// claims that every award applies to the current applicant or university.
export function scholarshipComparisons(catalog: readonly Scholarship[], today: string) {
  const groups = new Map<Scholarship['providerType'], Scholarship[]>()
  return (item: Scholarship) => {
    let group = groups.get(item.providerType)
    if (!group) {
      group = catalog.filter(other => other.providerType === item.providerType
        && isCurrentVerifiedRecord(other, today) && other.verifiedAt <= today && isIndexableScholarship(other)
        && (!other.deadline || other.deadline >= today))
        .sort((a, b) => (a.universityIds[0] || '').localeCompare(b.universityIds[0] || '') || a.slug.localeCompare(b.slug))
      groups.set(item.providerType, group)
    }
    const index = group.findIndex(other => other.id === item.id)
    if (index < 0 || group.length < 2) return []
    return Array.from(new Set([group[(index + group.length - 1) % group.length], group[(index + 1) % group.length]]))
  }
}

export function comparableScholarships(item: Scholarship, catalog: Scholarship[], today: string) {
  return scholarshipComparisons(catalog, today)(item)
}
