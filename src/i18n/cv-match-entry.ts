import type { LaunchLocale } from './config'

const entries = {
  en: ['Find programs with your CV', 'Start with your CV and get up to five recommendations you can check against university sources.', 'Upload CV', 'Enter details manually', 'PDF, Word (.docx) or TXT · up to 8 MB', 'Your original CV stays on this device.', 'CV read. Review the suggested details below.', 'CV read. We couldn’t confidently identify your study background. Add your details below.', 'More filters', 'Review your details'],
  zh: ['用简历匹配留学项目', '从简历开始，找到最多五个可对照学校官网核实的项目。', '上传简历', '手动填写资料', 'PDF、Word（.docx）或 TXT · 最大 8 MB', '原始简历留在你的设备上。', '简历已读取，请核对下方的预填资料。', '简历已读取，暂时无法可靠识别你的学业背景。请在下方补充资料。', '更多筛选条件', '核对你的资料'],
  ru: ['Подбор программ по резюме', 'Начните с резюме и получите до пяти рекомендаций со ссылками на сайты вузов.', 'Загрузить резюме', 'Заполнить вручную', 'PDF, Word (.docx) или TXT · до 8 МБ', 'Исходное резюме остаётся на устройстве.', 'Резюме прочитано. Проверьте предложенные данные ниже.', 'Резюме прочитано. Не удалось надёжно определить ваше образование. Добавьте данные ниже.', 'Дополнительные фильтры', 'Проверьте свои данные'],
  de: ['Studiengänge mit Ihrem Lebenslauf finden', 'Beginnen Sie mit Ihrem Lebenslauf und erhalten Sie bis zu fünf Empfehlungen mit Hochschulquellen.', 'Lebenslauf hochladen', 'Daten manuell eingeben', 'PDF, Word (.docx) oder TXT · bis 8 MB', 'Ihr ursprünglicher Lebenslauf bleibt auf diesem Gerät.', 'Lebenslauf gelesen. Prüfen Sie unten die Vorschläge.', 'Lebenslauf gelesen. Ihre Studienangaben konnten wir nicht zuverlässig erkennen. Ergänzen Sie sie unten.', 'Weitere Filter', 'Angaben prüfen'],
  fr: ['Trouvez des programmes avec votre CV', 'Partez de votre CV pour obtenir jusqu’à cinq suggestions vérifiables auprès des universités.', 'Importer mon CV', 'Saisir mes informations', 'PDF, Word (.docx) ou TXT · 8 Mo maximum', 'Votre CV original reste sur cet appareil.', 'CV lu. Vérifiez les informations proposées ci-dessous.', 'CV lu. Nous n’avons pas pu identifier votre parcours avec certitude. Ajoutez vos informations ci-dessous.', 'Plus de filtres', 'Vérifiez vos informations'],
  es: ['Encuentra programas con tu CV', 'Empieza con tu CV y recibe hasta cinco sugerencias que puedes comprobar en las fuentes de cada universidad.', 'Subir CV', 'Introducir datos a mano', 'PDF, Word (.docx) o TXT · hasta 8 MB', 'Tu CV original permanece en este dispositivo.', 'CV leído. Revisa los datos sugeridos.', 'CV leído. No pudimos identificar tu formación con certeza. Añade tus datos abajo.', 'Más filtros', 'Revisa tus datos'],
} as const satisfies Record<LaunchLocale, readonly [string, string, string, string, string, string, string, string, string, string]>

export function cvMatchEntry(locale: LaunchLocale) {
  const [title, description, upload, manual, formats, local, identified, unclear, moreFilters, review] = entries[locale]
  return { title, description, upload, manual, formats, local, identified, unclear, moreFilters, review }
}

const analysis = {
  en: ['Analyze and find programs', 'Review the CV excerpt for MiniMax', 'Analyzing your CV', 'MiniMax is checking your academic qualifications and field of study.', 'Matching university programs', 'We’re comparing your profile with current, officially sourced intakes.', 'The analysis didn’t identify enough academic details. Add a study preference below to find programs.'],
  zh: ['解读简历并匹配项目', '查看将发给 MiniMax 的简历片段', '正在分析你的简历', 'MiniMax 正在识别你的学历和学科背景。', '正在匹配大学项目', '正在用你的资料比对有官网依据的当期招生项目。', '这次解读没有识别出足够的学业信息。请在下方补充一个选校条件。'],
  ru: ['Проанализировать и подобрать программы', 'Проверить фрагмент для MiniMax', 'Анализ резюме', 'MiniMax определяет вашу квалификацию и направление обучения.', 'Подбор университетских программ', 'Сравниваем ваш профиль с актуальными наборами из официальных источников.', 'Не удалось определить достаточно сведений. Добавьте предпочтение ниже.'],
  de: ['Analysieren und Studiengänge finden', 'Auszug für MiniMax prüfen', 'Lebenslauf wird analysiert', 'MiniMax prüft Abschluss und Studienfach.', 'Studiengänge werden abgeglichen', 'Wir vergleichen Ihr Profil mit aktuellen, offiziell belegten Bewerbungsrunden.', 'Es fehlen Angaben zum Bildungsweg. Ergänzen Sie unten einen Studienwunsch.'],
  fr: ['Analyser et trouver des programmes', 'Vérifier l’extrait destiné à MiniMax', 'Analyse de votre CV', 'MiniMax vérifie votre diplôme et votre domaine d’études.', 'Recherche de programmes compatibles', 'Nous comparons votre profil aux sessions en cours confirmées par les universités.', 'Les informations ne suffisent pas. Ajoutez une préférence ci-dessous pour lancer la recherche.'],
  es: ['Analizar y buscar programas', 'Revisar el extracto para MiniMax', 'Analizando tu CV', 'MiniMax está comprobando tu titulación y área de estudio.', 'Buscando programas compatibles', 'Comparamos tu perfil con las convocatorias vigentes de fuentes oficiales.', 'Faltan datos académicos. Añade una preferencia abajo para buscar programas.'],
} as const satisfies Record<LaunchLocale, readonly [string, string, string, string, string, string, string]>

const verification = {
  en: ['CV read. Continue to analyze your background and find programs.', 'Verifying your browser. Complete the check if it appears.', 'Verification is taking longer than expected. You can retry the check or enter your details manually.', 'Retry verification'],
  zh: ['简历已读取。继续解读你的学业背景并匹配项目。', '正在验证浏览器。若出现验证框，请完成验证。', '验证耗时较长。你可以重试验证或手动填写资料。', '重试验证'],
  ru: ['Резюме прочитано. Продолжите анализ, чтобы подобрать программы.', 'Проверяем браузер. Выполните проверку, если она появится.', 'Проверка занимает больше времени. Повторите её или введите данные вручную.', 'Повторить проверку'],
  de: ['Lebenslauf gelesen. Starten Sie die Analyse, um passende Studiengänge zu finden.', 'Der Browser wird geprüft. Führen Sie die Prüfung aus, wenn sie angezeigt wird.', 'Die Prüfung dauert länger. Versuchen Sie es erneut oder geben Sie Ihre Daten manuell ein.', 'Prüfung wiederholen'],
  fr: ['CV lu. Lancez l’analyse pour trouver des programmes adaptés à votre parcours.', 'Vérification du navigateur. Effectuez le contrôle s’il apparaît.', 'La vérification prend plus de temps. Réessayez ou saisissez vos informations manuellement.', 'Relancer la vérification'],
  es: ['CV leído. Continúa con el análisis para encontrar programas adecuados.', 'Verificando tu navegador. Completa la comprobación si aparece.', 'La comprobación tarda más de lo previsto. Vuelve a intentarlo o introduce tus datos a mano.', 'Reintentar la verificación'],
} as const satisfies Record<LaunchLocale, readonly [string, string, string, string]>

export function cvMatchAnalysis(locale: LaunchLocale) {
  const [submit, reviewExcerpt, readingTitle, readingDetail, matchingTitle, matchingDetail, noProfile] = analysis[locale]
  const [sourceReady, checking, verificationSlow, retryVerification] = verification[locale]
  return { submit, reviewExcerpt, readingTitle, readingDetail, matchingTitle, matchingDetail, noProfile, sourceReady, checking, verificationSlow, retryVerification }
}
