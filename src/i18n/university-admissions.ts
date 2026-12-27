import type { LaunchLocale } from './config'

type AdmissionsCopy = {
  title: (name: string) => string
  description: (name: string, city: string) => string
  back: string
  limit: string
  note: string
  counts: string
  missing: string
  broaden: string
  question: string
  nextDeadline: string
  open: (count: number) => string
  unknown: string
  routes: string
  source: string
  caseExample: string
}

export const admissionsCopy: Record<LaunchLocale, AdmissionsCopy> = {
  en: {
    title: name => name + ' admissions',
    description: (name, city) => [name, city].filter(Boolean).join(' · ') + '. Compare programs, check entry requirements and visit the official admissions site.',
    back: 'Back to the university', limit: 'Only show programs at',
    note: 'Choose a degree, language or budget. You can include other universities at any time.',
    counts: 'Verified matches / still to check', missing: 'No matching programs here in this catalog. Check the university’s admissions notice or include other schools.',
    broaden: 'Include other universities', question: 'Can I apply now?',
    nextDeadline: 'Earliest published deadline', open: n => n === 1 ? '1 verified application round is open.' : n + ' verified application rounds are open.',
    unknown: 'We could not verify an open application round here. Check the dates for your degree and intake with the university.',
    routes: 'Browse programs at this university', source: 'Check the university website', caseExample: 'See an application example',
  },
  zh: {
    title: name => name + '国际学生招生、申请条件与专业',
    description: (name, city) => [name, city].filter(Boolean).join(' · ') + '。查找国际学生招生官网，按学位和授课语言筛选项目，核对申请条件、材料及当期截止日期。',
    back: '返回院校', limit: '仅匹配这所学校',
    note: '可先选学位、授课语言或预算。取消勾选即可比较其他学校。',
    counts: '已核验匹配 / 仍待核实', missing: '当前目录没有符合条件的本校项目。请核对校方简章，或扩大到其他学校。',
    broaden: '同时查看其他学校', question: '现在能申请吗？',
    nextDeadline: '最近的已公布截止日期', open: n => '已核验的招生批次中，有 ' + n + ' 个正在接受申请。',
    unknown: '暂未核实本校正在开放的招生批次。请到校方官网按学位和入学学期确认日期。',
    routes: '查看本校项目', source: '核对校方官网', caseExample: '查看申请示例',
  },
  ru: {
    title: name => name + ' — поступление',
    description: (name, city) => [name, city].filter(Boolean).join(' · ') + '. Сравните программы, узнайте условия поступления и проверьте сроки на сайте вуза.',
    back: 'К странице вуза', limit: 'Только программы вуза',
    note: 'Укажите уровень, язык или бюджет. Снимите отметку, чтобы сравнить другие вузы.',
    counts: 'Подтверждено / нужно уточнить', missing: 'В нашем каталоге нет подходящих программ этого вуза. Уточните условия в вузе или расширьте поиск.',
    broaden: 'Включить другие вузы', question: 'Идёт ли приём заявок?',
    nextDeadline: 'Ближайший опубликованный срок', open: n => 'Идёт приём заявок. Проверенных этапов приёма — ' + n + '.',
    unknown: 'Мы пока не подтвердили открытый набор. Уточните сроки для вашего уровня и семестра на сайте вуза.',
    routes: 'Программы этого вуза', source: 'Проверить на сайте вуза', caseExample: 'Пример подачи заявки',
  },
  de: {
    title: name => name + ' — internationale Zulassung',
    description: (name, city) => [name, city].filter(Boolean).join(' · ') + '. Offizielle Zulassungsseite, Studiengänge und Voraussetzungen für internationale Bewerber.',
    back: 'Zur Hochschule', limit: 'Nur Studiengänge an dieser Hochschule',
    note: 'Wählen Sie Abschluss, Sprache oder Budget. Sie können weitere Hochschulen einbeziehen.',
    counts: 'Geprüft / noch zu prüfen', missing: 'Kein passender Studiengang an dieser Hochschule im Katalog. Prüfen Sie die Hochschulseite oder erweitern Sie die Suche.',
    broaden: 'Weitere Hochschulen einbeziehen', question: 'Kann ich mich jetzt bewerben?',
    nextDeadline: 'Nächste veröffentlichte Frist', open: n => 'Offene, geprüfte Bewerbungsrunden – ' + n,
    unknown: 'Eine offene Bewerbungsrunde ist noch nicht bestätigt. Prüfen Sie die Termine für Ihren Abschluss und Ihr Semester bei der Hochschule.',
    routes: 'Studiengänge der Hochschule', source: 'Auf der Hochschulseite prüfen', caseExample: 'Bewerbungsbeispiel ansehen',
  },
  fr: {
    title: name => name + ' — admissions internationales',
    description: (name, city) => [name, city].filter(Boolean).join(' · ') + '. Site officiel des admissions, formations et conditions pour les étudiants internationaux.',
    back: 'Retour à l’université', limit: 'Uniquement les formations de',
    note: 'Choisissez un diplôme, une langue ou un budget. Décochez pour inclure d’autres universités.',
    counts: 'Vérifiées / à confirmer', missing: 'Aucune formation correspondante ici dans notre catalogue. Consultez le site de l’université ou élargissez la recherche.',
    broaden: 'Inclure d’autres universités', question: 'Puis-je postuler maintenant ?',
    nextDeadline: 'Prochaine date limite publiée', open: n => n === 1 ? 'Une session vérifiée est ouverte.' : n + ' sessions vérifiées sont ouvertes.',
    unknown: 'Nous n’avons pas pu confirmer de session ouverte. Vérifiez les dates de votre diplôme et de votre semestre sur le site de l’université.',
    routes: 'Formations de cette université', source: 'Vérifier sur le site de l’université', caseExample: 'Voir un exemple de candidature',
  },
  es: {
    title: name => name + ' — admisiones internacionales',
    description: (name, city) => [name, city].filter(Boolean).join(' · ') + '. Consulta el sitio oficial de admisiones, los programas y los requisitos para estudiantes internacionales.',
    back: 'Volver a la universidad', limit: 'Solo programas de',
    note: 'Elige el nivel, el idioma o el presupuesto. Desmarca la casilla para incluir otras universidades.',
    counts: 'Verificados / por confirmar', missing: 'El catálogo no muestra coincidencias en esta universidad. Consulta su web o amplía la búsqueda.',
    broaden: 'Incluir otras universidades', question: '¿Puedo solicitar admisión ahora?',
    nextDeadline: 'Próxima fecha límite publicada', open: n => n === 1 ? 'Hay una convocatoria verificada abierta.' : 'Hay ' + n + ' convocatorias verificadas abiertas.',
    unknown: 'No hemos podido confirmar una convocatoria abierta. Consulta en la universidad las fechas de tu nivel y semestre.',
    routes: 'Programas de esta universidad', source: 'Consultar la web de la universidad', caseExample: 'Ver un ejemplo de solicitud',
  },
}
