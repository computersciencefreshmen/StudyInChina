import type { LaunchLocale } from '@/i18n/config'

export type DeadlineUrgencyState = 'urgent' | 'soon' | 'future' | 'closed' | 'unknown'

export type DeadlineUrgency = {
  state: DeadlineUrgencyState
  daysRemaining: number | null
  label: string
  tone: 'vermilion' | 'gold' | 'jade' | 'neutral'
}

type UrgencyCopy = {
  closed: string
  today: string
  closesInDays: (days: number) => string
  daysLeft: (days: number) => string
  unknown: string
}

const copyByLocale: Record<LaunchLocale, UrgencyCopy> = {
  en: {
    closed: 'Closed',
    today: 'Closes today',
    closesInDays: (d) => `Closes in ${d} ${d === 1 ? 'day' : 'days'}`,
    daysLeft: (d) => `${d} days left`,
    unknown: 'Check official portal',
  },
  zh: {
    closed: '已截止',
    today: '今日截止',
    closesInDays: (d) => `仅剩 ${d} 天截止`,
    daysLeft: (d) => `剩余 ${d} 天`,
    unknown: '以官网公布为准',
  },
  ru: {
    closed: 'Закрыто',
    today: 'Сегодня дедлайн',
    closesInDays: (d) => `Осталось ${d} дн.`,
    daysLeft: (d) => `До срока ${d} дн.`,
    unknown: 'Уточнить на сайте вуза',
  },
  de: {
    closed: 'Geschlossen',
    today: 'Endet heute',
    closesInDays: (d) => `Noch ${d} ${d === 1 ? 'Tag' : 'Tage'}`,
    daysLeft: (d) => `${d} Tage übrig`,
    unknown: 'Offizielles Portal prüfen',
  },
  fr: {
    closed: 'Clôturé',
    today: "Clôture aujourd'hui",
    closesInDays: (d) => `Plus que ${d} ${d === 1 ? 'jour' : 'jours'}`,
    daysLeft: (d) => `${d} jours restants`,
    unknown: 'Vérifier sur le portail',
  },
  es: {
    closed: 'Cerrado',
    today: 'Cierra hoy',
    closesInDays: (d) => `Quedan ${d} ${d === 1 ? 'día' : 'días'}`,
    daysLeft: (d) => `${d} días restantes`,
    unknown: 'Consultar portal oficial',
  },
}

function parseUtcDay(dateStr: string | null | undefined): number | null {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null
  const ms = Date.parse(`${dateStr}T00:00:00.000Z`)
  return Number.isNaN(ms) ? null : ms
}

export function getDeadlineUrgency(
  closesOn: string | null | undefined,
  today: string,
  locale: LaunchLocale,
): DeadlineUrgency {
  const copy = copyByLocale[locale] ?? copyByLocale.en
  const closeMs = parseUtcDay(closesOn)
  const todayMs = parseUtcDay(today)

  if (closeMs === null || todayMs === null) {
    return { state: 'unknown', daysRemaining: null, label: copy.unknown, tone: 'neutral' }
  }

  const daysRemaining = Math.ceil((closeMs - todayMs) / 86_400_000)

  if (daysRemaining < 0) {
    return { state: 'closed', daysRemaining, label: copy.closed, tone: 'neutral' }
  }
  if (daysRemaining === 0) {
    return { state: 'urgent', daysRemaining: 0, label: copy.today, tone: 'vermilion' }
  }
  if (daysRemaining <= 14) {
    return { state: 'urgent', daysRemaining, label: copy.closesInDays(daysRemaining), tone: 'vermilion' }
  }
  if (daysRemaining <= 45) {
    return { state: 'soon', daysRemaining, label: copy.closesInDays(daysRemaining), tone: 'gold' }
  }
  return { state: 'future', daysRemaining, label: copy.daysLeft(daysRemaining), tone: 'jade' }
}
