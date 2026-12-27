import type { LaunchLocale } from '@/i18n/config'

// This is Pakistan's HEC nomination call. It is not a university Type B
// cutoff, a forecast for later years, or a measure of admission probability.
export const hecCall = {
  url: 'https://www.hec.gov.pk/english/HECAnnouncements/Pages/CGS.aspx',
  closesAt: '2027-01-05T16:00:00+05:00',
  reviewedOn: '2026-12-27',
  seats: { bachelor: 25, master: 21, doctorate: 15 },
} as const
const { bachelor, master, doctorate } = hecCall.seats
export const hecStats: [string, string, string, string] = [
  String(bachelor + master + doctorate), String(bachelor), String(master), String(doctorate),
]

export const hecSummary: Record<LaunchLocale, string> = {
  en: `HEC lists ${hecStats[0]} places for 2027/28. The Pakistan portal deadline is 5 January 2027 at 16:00 PKT. Check that the status is “Submitted”. “Saved” applications do not enter nomination.`,
  zh: `巴基斯坦 HEC 公布 2027/28 学年共 ${hecStats[0]} 个名额。HEC 系统于巴基斯坦时间 2027 年 1 月 5 日 16 时截止。请确认状态为 Submitted，仅保存为 Saved 不参与提名。`,
  ru: `HEC объявила ${hecStats[0]} место на 2027/28 год. Срок подачи в Пакистане — 5 января 2027 года, 16:00 по времени Пакистана. Убедитесь, что статус заявки — Submitted. Заявки со статусом Saved не участвуют в отборе.`,
  de: `Für 2027/28 nennt die HEC ${hecStats[0]} Plätze. Die Frist im HEC-Portal endet am 5. Januar 2027 um 16 Uhr pakistanischer Zeit. Nur der Status „Submitted“ zählt für die Nominierung.`,
  fr: `La HEC annonce ${hecStats[0]} places pour 2027/28. La date limite sur le portail HEC est le 5 janvier 2027 à 16 h au Pakistan. Seuls les dossiers au statut « Submitted » sont pris en compte.`,
  es: `HEC ofrece ${hecStats[0]} plazas para 2027/28. El plazo en el portal HEC termina el 5 de enero de 2027 a las 16:00 en Pakistán. Solo cuentan las solicitudes con estado « Submitted ».`,
}

export function hecStatus(locale: LaunchLocale, now: Date) {
  const closed = now.getTime() >= Date.parse(hecCall.closesAt)
  return closed ? {
    en: 'HEC deadline passed', zh: 'HEC 本轮已截止', ru: 'Срок HEC истёк',
    de: 'HEC-Frist abgelaufen', fr: 'Date limite HEC dépassée', es: 'Plazo HEC finalizado',
  }[locale] : {
    en: 'HEC portal deadline', zh: 'HEC 系统截止时间', ru: 'Срок подачи HEC',
    de: 'HEC-Frist', fr: 'Date limite HEC', es: 'Plazo HEC',
  }[locale]
}
