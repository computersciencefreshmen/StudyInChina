import type { LaunchLocale } from './config'
import type { RequirementGroup } from '@/lib/match-requirements'
import type { MatchReasonKey } from '@/lib/student-matching'

type State = 'met' | 'unknown' | 'conflict'
type Copy = {
  viewDetails: string; close: string; assessment: string; requirements: string; requirementsNote: string
  noRequirements: string; languageProof: string; nextSteps: string; fullPage: string; round: string
  educationHint: string; expectedGradHint: string; perYear: string; degreePrompt: string; degreePromptDetail: string
  confirmedHeading: (count: number) => string
  verifyHeading: (count: number) => string
  verifyHint: string
  noConfirmedHint: string
  showAll: (count: number) => string
  showFirstFive: string
  groups: Record<RequirementGroup, string>
  short: Record<MatchReasonKey, string>
  states: Record<State, string>
  taught: (language: string) => string
  chip: (label: string, state: string) => string
  summary: (counts: Record<State, number>) => string
}

const join = (parts: Array<string | false>) => parts.filter(Boolean).join(' · ')

const copy: Record<LaunchLocale, Copy> = {
  en: {
    viewDetails: 'View details', close: 'Close', assessment: 'How it fits your profile', requirements: 'Admission requirements',
    requirementsNote: 'Quoted from the university’s official page. Check the original before applying.',
    noRequirements: 'The official page does not list requirements we can check yet.', languageProof: 'Language scores',
    nextSteps: 'Sources and next steps', fullPage: 'Open full program page', round: 'Admission round',
    educationHint: 'Compare with the education requirements below.',
    expectedGradHint: 'Final-year students may apply with an expected graduation certificate; confirm the formal diploma deadline below.',
    perYear: '/ year',
    degreePrompt: 'Choose a target degree for sharper recommendations',
    degreePromptDetail: 'Your results currently mix degree levels.',
    confirmedHeading: n => `Confirmed matches (${n})`,
    verifyHeading: n => `Worth verifying (${n})`,
    verifyHint: 'No conflicts with your choices, but one or more requested details are not yet confirmed on the official page.',
    noConfirmedHint: 'No current program confirms every selected filter yet. Review the programs worth verifying below.',
    showAll: n => `Show all ${n} programs`,
    showFirstFive: 'Show first 5',
    groups: { education: 'Education', exam: 'Entrance exams', language: 'Language', identity: 'Nationality and documents',
      finance: 'Financial proof', process: 'Selection', personal: 'Age, health and conduct', other: 'Other requirements' },
    short: { education: 'Education', field: 'Field', degree: 'Degree', language: 'Language', intake: 'Intake', budget: 'Budget', languageProof: 'Language score' },
    states: { met: 'matches', unknown: 'to check', conflict: 'differs' },
    taught: language => `Taught in ${language}`,
    chip: (label, state) => `${label}: ${state}`,
    summary: c => join([c.met > 0 && `${c.met} match`, c.unknown > 0 && `${c.unknown} to check`, c.conflict > 0 && `${c.conflict} differ`]),
  },
  zh: {
    viewDetails: '查看详情', close: '关闭', assessment: '与你的条件对照', requirements: '申请条件',
    requirementsNote: '以下内容摘自学校官网，申请前请以原文为准。', noRequirements: '官网暂未列出可核对的申请条件。',
    languageProof: '语言成绩要求', nextSteps: '官方来源与下一步', fullPage: '查看完整项目页', round: '招生批次',
    educationHint: '请对照下方「学历」条件核对。',
    expectedGradHint: '官网注明应届生可先交预毕业证明，请核对正式毕业证补交时间。',
    perYear: '/ 年',
    degreePrompt: '选择目标学位，推荐会更精准', degreePromptDetail: '当前结果包含不同学位层次的项目。',
    confirmedHeading: n => `已确认满足（共 ${n} 个）`,
    verifyHeading: n => `值得核实（共 ${n} 个）`,
    verifyHint: '以下项目未与你的条件冲突，但部分你明确要求的条件官网暂未确认，建议点开详情核实。',
    noConfirmedHint: '目前没有项目在官网上确认满足你的全部条件，可先查看下方「值得核实」的项目。',
    showAll: n => `查看全部 ${n} 个`,
    showFirstFive: '只显示前 5 个',
    groups: { education: '学历', exam: '入学考试', language: '语言', identity: '国籍与证件', finance: '经济证明',
      process: '选拔流程', personal: '年龄、健康与品行', other: '其他要求' },
    short: { education: '学历', field: '专业', degree: '学位', language: '授课语言', intake: '入学季', budget: '预算', languageProof: '语言成绩' },
    states: { met: '符合', unknown: '待核', conflict: '不符' },
    taught: language => `${language}授课`,
    chip: (label, state) => `${label}${state}`,
    summary: c => join([c.met > 0 && `${c.met} 项符合`, c.unknown > 0 && `${c.unknown} 项待核`, c.conflict > 0 && `${c.conflict} 项不符`]),
  },
  ru: {
    viewDetails: 'Подробнее', close: 'Закрыть', assessment: 'Соответствие вашему профилю', requirements: 'Условия поступления',
    requirementsNote: 'Текст с официальной страницы вуза. Перед подачей сверьтесь с оригиналом.',
    noRequirements: 'На официальной странице пока нет условий для проверки.', languageProof: 'Языковые требования',
    nextSteps: 'Источники и следующие шаги', fullPage: 'Открыть страницу программы', round: 'Набор',
    educationHint: 'Сверьте с требованиями к образованию ниже.',
    expectedGradHint: 'Выпускники последнего курса могут подать справку об ожидаемом выпуске; проверьте срок подачи диплома.',
    perYear: '/ год',
    degreePrompt: 'Выберите степень, чтобы уточнить подбор', degreePromptDetail: 'Сейчас в списке программы разных уровней.',
    confirmedHeading: n => `Подтверждённые совпадения (${n})`,
    verifyHeading: n => `Стоит уточнить (${n})`,
    verifyHint: 'Конфликтов нет, но часть выбранных условий пока не подтверждена в официальном источнике.',
    noConfirmedHint: 'Нет программ с подтверждением всех фильтров. Посмотрите варианты для проверки ниже.',
    showAll: n => `Показать все (${n})`,
    showFirstFive: 'Показать первые 5',
    groups: { education: 'Образование', exam: 'Вступительные экзамены', language: 'Язык', identity: 'Гражданство и документы',
      finance: 'Финансовые гарантии', process: 'Отбор', personal: 'Возраст и здоровье', other: 'Прочие условия' },
    short: { education: 'Образование', field: 'Направление', degree: 'Степень', language: 'Язык', intake: 'Набор', budget: 'Бюджет', languageProof: 'Баллы языка' },
    states: { met: 'да', unknown: 'проверить', conflict: 'нет' },
    taught: language => `Обучение: ${language}`,
    chip: (label, state) => `${label}: ${state}`,
    summary: c => join([c.met > 0 && `совпадает: ${c.met}`, c.unknown > 0 && `проверить: ${c.unknown}`, c.conflict > 0 && `расхождений: ${c.conflict}`]),
  },
  de: {
    viewDetails: 'Details ansehen', close: 'Schließen', assessment: 'Abgleich mit Ihrem Profil', requirements: 'Zulassungsvoraussetzungen',
    requirementsNote: 'Zitiert von der offiziellen Seite der Hochschule. Prüfen Sie vor der Bewerbung das Original.',
    noRequirements: 'Die offizielle Seite nennt noch keine prüfbaren Voraussetzungen.', languageProof: 'Sprachnachweise',
    nextSteps: 'Quellen und nächste Schritte', fullPage: 'Vollständige Programmseite', round: 'Bewerbungsrunde',
    educationHint: 'Mit den Bildungsvoraussetzungen unten abgleichen.',
    expectedGradHint: 'Abschlussjahrgänge können eine vorläufige Bescheinigung einreichen; Frist für das Zeugnis prüfen.',
    perYear: '/ Jahr',
    degreePrompt: 'Wählen Sie einen Abschluss für genauere Empfehlungen', degreePromptDetail: 'Die Ergebnisse enthalten derzeit verschiedene Abschlussarten.',
    confirmedHeading: n => `Bestätigte Treffer (${n})`,
    verifyHeading: n => `Prüfenswerte Optionen (${n})`,
    verifyHint: 'Keine Widersprüche, aber einzelne gewählte Kriterien sind offiziell noch nicht bestätigt.',
    noConfirmedHint: 'Kein Programm bestätigt alle gewählten Kriterien. Prüfen Sie die Optionen unten.',
    showAll: n => `Alle ${n} anzeigen`,
    showFirstFive: 'Nur erste 5 anzeigen',
    groups: { education: 'Bildung', exam: 'Aufnahmeprüfungen', language: 'Sprache', identity: 'Staatsangehörigkeit und Dokumente',
      finance: 'Finanzierungsnachweis', process: 'Auswahlverfahren', personal: 'Alter und Gesundheit', other: 'Weitere Voraussetzungen' },
    short: { education: 'Bildung', field: 'Fach', degree: 'Abschluss', language: 'Sprache', intake: 'Beginn', budget: 'Budget', languageProof: 'Sprachtest' },
    states: { met: 'passt', unknown: 'prüfen', conflict: 'abweichend' },
    taught: language => `Unterricht: ${language}`,
    chip: (label, state) => `${label}: ${state}`,
    summary: c => join([c.met > 0 && `${c.met} passend`, c.unknown > 0 && `${c.unknown} zu prüfen`, c.conflict > 0 && `${c.conflict} abweichend`]),
  },
  fr: {
    viewDetails: 'Voir le détail', close: 'Fermer', assessment: 'Adéquation avec votre profil', requirements: 'Conditions d’admission',
    requirementsNote: 'Extrait de la page officielle de l’université. Vérifiez l’original avant de candidater.',
    noRequirements: 'La page officielle ne précise pas encore de conditions vérifiables.', languageProof: 'Niveau de langue',
    nextSteps: 'Sources et prochaines étapes', fullPage: 'Ouvrir la fiche complète', round: 'Session',
    educationHint: 'Comparez avec les conditions de diplôme ci-dessous.',
    expectedGradHint: 'Une attestation de fin d’études peut être acceptée ; vérifiez la date limite de remise du diplôme.',
    perYear: '/ an',
    degreePrompt: 'Choisissez un diplôme visé pour affiner les suggestions', degreePromptDetail: 'Les résultats mélangent actuellement plusieurs niveaux.',
    confirmedHeading: n => `Correspondances confirmées (${n})`,
    verifyHeading: n => `À vérifier (${n})`,
    verifyHint: 'Aucun conflit avec vos choix, mais certains critères demandés ne sont pas encore confirmés sur la page officielle.',
    noConfirmedHint: 'Aucun programme ne confirme encore tous vos critères. Consultez les options à vérifier ci-dessous.',
    showAll: n => `Afficher les ${n} programmes`,
    showFirstFive: 'Afficher les 5 premiers',
    groups: { education: 'Diplôme', exam: 'Examens d’entrée', language: 'Langue', identity: 'Nationalité et documents',
      finance: 'Justificatifs financiers', process: 'Sélection', personal: 'Âge, santé et conduite', other: 'Autres conditions' },
    short: { education: 'Diplôme', field: 'Domaine', degree: 'Niveau', language: 'Langue', intake: 'Rentrée', budget: 'Budget', languageProof: 'Test de langue' },
    states: { met: 'oui', unknown: 'à vérifier', conflict: 'différent' },
    taught: language => `Enseigné en ${language}`,
    chip: (label, state) => `${label} : ${state}`,
    summary: c => join([c.met > 0 && `${c.met} correspondance(s)`, c.unknown > 0 && `${c.unknown} à vérifier`, c.conflict > 0 && `${c.conflict} écart(s)`]),
  },
  es: {
    viewDetails: 'Ver detalles', close: 'Cerrar', assessment: 'Cómo encaja con tu perfil', requirements: 'Requisitos de admisión',
    requirementsNote: 'Texto de la página oficial de la universidad. Compruébalo en el original antes de solicitar.',
    noRequirements: 'La página oficial aún no indica requisitos que podamos comprobar.', languageProof: 'Requisitos de idioma',
    nextSteps: 'Fuentes y próximos pasos', fullPage: 'Abrir la ficha completa', round: 'Convocatoria',
    educationHint: 'Compáralo con los requisitos de formación de abajo.',
    expectedGradHint: 'Se acepta certificado de graduación prevista; confirma la fecha límite para entregar el título.',
    perYear: '/ año',
    degreePrompt: 'Elige un título objetivo para afinar las recomendaciones', degreePromptDetail: 'Ahora los resultados mezclan distintos niveles.',
    confirmedHeading: n => `Coincidencias confirmadas (${n})`,
    verifyHeading: n => `Vale la pena verificar (${n})`,
    verifyHint: 'Sin conflictos con tus filtros, pero algún requisito solicitado aún no está confirmado en la fuente oficial.',
    noConfirmedHint: 'Ningún programa confirma aún todos tus filtros. Revisa abajo las opciones por verificar.',
    showAll: n => `Ver los ${n} programas`,
    showFirstFive: 'Mostrar los primeros 5',
    groups: { education: 'Formación', exam: 'Exámenes de acceso', language: 'Idioma', identity: 'Nacionalidad y documentos',
      finance: 'Solvencia económica', process: 'Selección', personal: 'Edad, salud y conducta', other: 'Otros requisitos' },
    short: { education: 'Formación', field: 'Área', degree: 'Título', language: 'Idioma', intake: 'Inicio', budget: 'Presupuesto', languageProof: 'Idioma (nota)' },
    states: { met: 'sí', unknown: 'por revisar', conflict: 'no coincide' },
    taught: language => `Impartido en ${language}`,
    chip: (label, state) => `${label}: ${state}`,
    summary: c => join([c.met > 0 && `${c.met} coinciden`, c.unknown > 0 && `${c.unknown} por revisar`, c.conflict > 0 && `${c.conflict} no coinciden`]),
  },
}

export function matchResultsCopy(locale: LaunchLocale) {
  return copy[locale]
}
