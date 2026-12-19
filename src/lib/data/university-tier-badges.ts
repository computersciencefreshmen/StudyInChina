import type { LaunchLocale } from '@/i18n/config'
import { UNIVERSITY_TIER_TAGS } from './university-rankings-supplement'

const LABELS: Record<LaunchLocale, { c9: string; project985: string; project211: string; doubleFirstClass: string }> = {
  en: { c9: 'C9 League', project985: 'Project 985', project211: 'Project 211', doubleFirstClass: 'Double First-Class' },
  zh: { c9: 'C9 联盟', project985: '985 工程', project211: '211 工程', doubleFirstClass: '双一流' },
  ru: { c9: 'Лига C9', project985: 'Проект 985', project211: 'Проект 211', doubleFirstClass: 'Двойной первый класс' },
  de: { c9: 'C9-Liga', project985: 'Projekt 985', project211: 'Projekt 211', doubleFirstClass: 'Double First-Class' },
  fr: { c9: 'Ligue C9', project985: 'Projet 985', project211: 'Projet 211', doubleFirstClass: 'Double First-Class' },
  es: { c9: 'Liga C9', project985: 'Proyecto 985', project211: 'Proyecto 211', doubleFirstClass: 'Doble Primera Clase' },
}

/** Localized national-tier badge labels (C9 / 985 / 211 / Double First-Class) for a university slug. */
export function universityTierBadges(slug: string, locale: LaunchLocale): string[] {
  const tags = Object.hasOwn(UNIVERSITY_TIER_TAGS, slug) ? UNIVERSITY_TIER_TAGS[slug] : undefined
  if (!tags) return []
  const labels = LABELS[locale] ?? LABELS.en
  return [
    tags.c9 ? labels.c9 : null,
    tags.project985 ? labels.project985 : null,
    tags.project211 ? labels.project211 : null,
    tags.doubleFirstClass ? labels.doubleFirstClass : null,
  ].filter((label): label is string => label !== null)
}