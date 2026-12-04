import type { LaunchLocale } from './config'
import type { RequirementGroup } from '@/lib/match-requirements'
import type { StudentProfile } from '@/lib/student-matching'

type State = 'met' | 'unknown' | 'conflict'
type Copy = {
  viewDetails: string; close: string; assessment: string; requirements: string; requirementsNote: string
  noRequirements: string; languageProof: string; nextSteps: string; fullPage: string; round: string
  educationHint: string; perYear: string; degreePrompt: string; degreePromptDetail: string
  groups: Record<RequirementGroup, string>
  short: Record<keyof StudentProfile, string>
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
    educationHint: 'Compare with the education requirements below.', perYear: '/ year',
    degreePrompt: 'Choose a target degree for sharper recommendations',
    degreePromptDetail: 'Your results currently mix degree levels.',
    groups: { education: 'Education', exam: 'Entrance exams', language: 'Language', identity: 'Nationality and documents',
      finance: 'Financial proof', process: 'Selection', personal: 'Age, health and conduct', other: 'Other requirements' },
    short: { education: 'Education', field: 'Field', degree: 'Degree', language: 'Language', intake: 'Intake', budget: 'Budget' },
    states: { met: 'matches', unknown: 'to check', conflict: 'differs' },
    taught: language => `Taught in ${language}`,
    chip: (label, state) => `${label}: ${state}`,
    summary: c => join([c.met > 0 && `${c.met} match`, c.unknown > 0 && `${c.unknown} to check`, c.conflict > 0 && `${c.conflict} differ`]),
  },
  zh: {
    viewDetails: '查看详情', close: '关闭', assessment: '与你的条件对照', requirements: '申请条件',
    requirementsNote: '以下内容摘自学校官网，申请前请以原文为准。', noRequirements: '官网暂未列出可核对的申请条件。',
    languageProof: '语言成绩要求', nextSteps: '官方来源与下一步', fullPage: '查看完整项目页', round: '招生批次',
    educationHint: '请对照下方「学历」条件核对。', perYear: '/ 年',
    degreePrompt: '选择目标学位，推荐会更精准', degreePromptDetail: '当前结果包含不同学位层次的项目。',
    groups: { education: '学历', exam: '入学考试', language: '语言', identity: '国籍与证件', finance: '经济证明',
      process: '选拔流程', personal: '年龄、健康与品行', other: '其他要求' },
    short: { education: '学历', field: '专业', degree: '学位', language: '授课语言', intake: '入学季', budget: '预算' },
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
    educationHint: 'Сверьте с требованиями к образованию ниже.', perYear: '/ год',
    degreePrompt: 'Выберите степень, чтобы уточнить подбор', degreePromptDetail: 'Сейчас в списке программы разных уровней.',
    groups: { education: 'Образование', exam: 'Вступительные экзамены', language: 'Язык', identity: 'Гражданство и документы',
      finance: 'Финансовые гарантии', process: 'Отбор', personal: 'Возраст и здоровье', other: 'Прочие условия' },
    short: { education: 'Образование', field: 'Направление', degree: 'Степень', language: 'Язык', intake: 'Набор', budget: 'Бюджет' },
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
    educationHint: 'Mit den Bildungsvoraussetzungen unten abgleichen.', perYear: '/ Jahr',
    degreePrompt: 'Wählen Sie einen Abschluss für genauere Empfehlungen', degreePromptDetail: 'Die Ergebnisse enthalten derzeit verschiedene Abschlussarten.',
    groups: { education: 'Bildung', exam: 'Aufnahmeprüfungen', language: 'Sprache', identity: 'Staatsangehörigkeit und Dokumente',
      finance: 'Finanzierungsnachweis', process: 'Auswahlverfahren', personal: 'Alter und Gesundheit', other: 'Weitere Voraussetzungen' },
    short: { education: 'Bildung', field: 'Fach', degree: 'Abschluss', language: 'Sprache', intake: 'Beginn', budget: 'Budget' },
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
    educationHint: 'Comparez avec les conditions de diplôme ci-dessous.', perYear: '/ an',
    degreePrompt: 'Choisissez un diplôme visé pour affiner les suggestions', degreePromptDetail: 'Les résultats mélangent actuellement plusieurs niveaux.',
    groups: { education: 'Diplôme', exam: 'Examens d’entrée', language: 'Langue', identity: 'Nationalité et documents',
      finance: 'Justificatifs financiers', process: 'Sélection', personal: 'Âge, santé et conduite', other: 'Autres conditions' },
    short: { education: 'Diplôme', field: 'Domaine', degree: 'Niveau', language: 'Langue', intake: 'Rentrée', budget: 'Budget' },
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
    educationHint: 'Compáralo con los requisitos de formación de abajo.', perYear: '/ año',
    degreePrompt: 'Elige un título objetivo para afinar las recomendaciones', degreePromptDetail: 'Ahora los resultados mezclan distintos niveles.',
    groups: { education: 'Formación', exam: 'Exámenes de acceso', language: 'Idioma', identity: 'Nacionalidad y documentos',
      finance: 'Solvencia económica', process: 'Selección', personal: 'Edad, salud y conducta', other: 'Otros requisitos' },
    short: { education: 'Formación', field: 'Área', degree: 'Título', language: 'Idioma', intake: 'Inicio', budget: 'Presupuesto' },
    states: { met: 'sí', unknown: 'por revisar', conflict: 'no coincide' },
    taught: language => `Impartido en ${language}`,
    chip: (label, state) => `${label}: ${state}`,
    summary: c => join([c.met > 0 && `${c.met} coinciden`, c.unknown > 0 && `${c.unknown} por revisar`, c.conflict > 0 && `${c.conflict} no coinciden`]),
  },
}

export function matchResultsCopy(locale: LaunchLocale) {
  return copy[locale]
}
