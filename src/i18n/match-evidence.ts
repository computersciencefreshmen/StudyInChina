import type { LaunchLocale } from './config'

export const matchEvidence: Record<LaunchLocale, {
  counts: (supported: number, pending: number) => string
  note: string
  check: string
  ask: string
}> = {
  en: {
    counts: (a, b) => `Verified for your filters: ${a} · Still to check: ${b}`,
    note: 'Items to check may be missing a requirement, a current intake or an official source. Confirm them before paying any fee.',
    check: 'I checked the document list for this intake with the university',
    ask: 'Ask about plans',
  },
  zh: {
    counts: (a, b) => `符合所选条件且已核验 ${a} 项 · 还需确认 ${b} 项`,
    note: '待确认项目可能缺少申请条件、当季信息或官方来源。请先向学校核实，再支付任何费用。',
    check: '我已向学校核对本批次的材料清单',
    ask: '咨询套餐',
  },
  ru: {
    counts: (a, b) => `Проверено по вашим условиям: ${a} · Нужно уточнить: ${b}`,
    note: 'Для части программ не хватает требований, сведений о текущем наборе или официального источника. Уточните их до оплаты.',
    check: 'Список документов для этого набора сверен с вузом',
    ask: 'Узнать о тарифах',
  },
  de: {
    counts: (a, b) => `Nach Ihren Kriterien geprüft: ${a} · Noch zu prüfen: ${b}`,
    note: 'Einige Voraussetzungen, Termine oder offizielle Quellen können fehlen. Fragen Sie vor einer Zahlung bei der Hochschule nach.',
    check: 'Ich habe die Unterlagen für diesen Bewerbungszeitraum mit der Hochschule abgeglichen',
    ask: 'Zu den Tarifen nachfragen',
  },
  fr: {
    counts: (a, b) => `Vérifiés selon vos critères : ${a} · À confirmer : ${b}`,
    note: 'Des conditions, les dates de la session ou une source officielle peuvent manquer. Vérifiez auprès de l’université avant de payer.',
    check: 'J’ai vérifié la liste des documents pour cette session auprès de l’université',
    ask: 'Se renseigner sur les formules',
  },
  es: {
    counts: (a, b) => `Verificados según tus criterios: ${a} · Por confirmar: ${b}`,
    note: 'Pueden faltar requisitos, datos de la convocatoria o una fuente oficial. Confírmalos con la universidad antes de pagar.',
    check: 'He confirmado con la universidad los documentos para esta convocatoria',
    ask: 'Consultar planes',
  },
}
