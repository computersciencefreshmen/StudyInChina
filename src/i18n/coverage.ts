import type { LaunchLocale } from './config'

export const coverageCopy: Record<LaunchLocale, {
  heading: string
  counts: (publicSchools: number, eligibleSchools: number, cycles: number) => string
  note: string
  planned: string
  unlocked: string
}> = {
  en: {
    unlocked: 'Already included in your plan',
    heading: 'What can I evaluate?',
    counts: (a, b, c) => `The directory lists ${a} universities. Detailed evaluation covers ${c} admission rounds at ${b} universities.`,
    note: 'Each evaluation is tied to a specific program and intake. Browse free listings even when an evaluation is unavailable.',
    planned: 'Planned price',
  },
  zh: {
    unlocked: '你的套餐已包含此项',
    heading: '哪些项目支持详细评估？',
    counts: (a, b, c) => `目录公开展示 ${a} 所高校。目前有 ${b} 所高校的 ${c} 个招生批次支持详细评估。`,
    note: '评估范围按项目和招生批次确定。暂不支持评估的项目仍可免费查询。',
    planned: '预计价格',
  },
  ru: {
    unlocked: 'Уже входит в ваш тариф',
    heading: 'Для каких программ доступна оценка?',
    counts: (a, b, c) => `В каталоге ${a} вузов. Подробная оценка доступна для ${c} наборов в ${b} вузах.`,
    note: 'Оценка относится к конкретной программе и набору. Смотреть каталог можно бесплатно, даже если оценка недоступна.',
    planned: 'Планируемая цена',
  },
  de: {
    unlocked: 'In deinem Tarif enthalten',
    heading: 'Welche Programme lassen sich prüfen?',
    counts: (a, b, c) => `Im Verzeichnis stehen ${a} Hochschulen. Für ${c} Bewerbungsrunden an ${b} Hochschulen gibt es eine Detailprüfung.`,
    note: 'Die Prüfung gilt für ein bestimmtes Programm und einen Aufnahmetermin. Das Verzeichnis bleibt auch ohne Prüfung kostenlos zugänglich.',
    planned: 'Geplanter Preis',
  },
  fr: {
    unlocked: 'Déjà inclus dans votre offre',
    heading: 'Quels cursus peuvent être évalués ?',
    counts: (a, b, c) => `L’annuaire recense ${a} universités. L’évaluation détaillée couvre ${c} sessions dans ${b} universités.`,
    note: 'Chaque évaluation porte sur un cursus et une session précise. La consultation de l’annuaire reste gratuite, même sans évaluation.',
    planned: 'Tarif envisagé',
  },
  es: {
    unlocked: 'Ya incluido en tu plan',
    heading: '¿Qué programas se pueden evaluar?',
    counts: (a, b, c) => `El directorio incluye ${a} universidades. La evaluación detallada abarca ${c} convocatorias de ${b} universidades.`,
    note: 'La evaluación corresponde a un programa y una convocatoria concretos. Puedes consultar gratis el directorio aunque no haya evaluación.',
    planned: 'Precio previsto',
  },
}
