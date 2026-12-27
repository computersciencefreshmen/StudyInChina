import type { LaunchLocale } from './config'

const entries = {
  en: ['Find programs that fit your plans', 'Use your CV or enter a degree and subject. Compare up to five suggestions and check fees, deadlines and requirements at the source.', 'Upload CV', 'Enter details manually', 'PDF, Word (.docx), JPG/PNG or TXT · up to 8 MB', 'Your original CV stays on this device.', 'CV read. Review the suggested details below.', 'CV read. We couldn’t confidently identify your study background. Add your details below.', 'More filters', 'Review your details'],
  zh: ['按申请条件匹配项目', '可上传简历，也可直接填写学位和专业方向。比较最多五个推荐项目，按原始来源核对学费、截止日期和申请条件。', '上传简历', '手动填写资料', 'PDF、Word（.docx）、JPG/PNG 图片或 TXT · 最大 8 MB', '原始简历留在你的设备上。', '简历已读取，请核对下方的预填资料。', '简历已读取，暂时无法可靠识别你的学业背景。请在下方补充资料。', '更多筛选条件', '核对你的资料'],
  ru: ['Подберите программу в Китае', 'Загрузите резюме или укажите уровень обучения и специальность. Сравните до пяти вариантов и проверьте стоимость, сроки и требования по источникам.', 'Загрузить резюме', 'Заполнить вручную', 'PDF, Word (.docx), JPG/PNG или TXT · до 8 МБ', 'Исходное резюме остаётся на устройстве.', 'Резюме прочитано. Проверьте предложенные данные ниже.', 'Резюме прочитано. Не удалось надёжно определить ваше образование. Добавьте данные ниже.', 'Дополнительные фильтры', 'Проверьте свои данные'],
  de: ['Passende Studiengänge finden', 'Laden Sie Ihren Lebenslauf hoch oder geben Sie Abschluss und Fach an. Vergleichen Sie bis zu fünf Vorschläge und prüfen Sie Kosten, Fristen und Voraussetzungen an der Quelle.', 'Lebenslauf hochladen', 'Daten manuell eingeben', 'PDF, Word (.docx), JPG/PNG oder TXT · bis 8 MB', 'Ihr ursprünglicher Lebenslauf bleibt auf diesem Gerät.', 'Lebenslauf gelesen. Prüfen Sie unten die Vorschläge.', 'Lebenslauf gelesen. Ihre Studienangaben konnten wir nicht zuverlässig erkennen. Ergänzen Sie sie unten.', 'Weitere Filter', 'Angaben prüfen'],
  fr: ['Trouvez une formation adaptée à votre projet', 'Importez votre CV ou indiquez le diplôme et la discipline visés. Comparez jusqu’à cinq formations et vérifiez les frais, les dates et les conditions auprès des sources indiquées.', 'Importer mon CV', 'Saisir mes informations', 'PDF, Word (.docx), JPG/PNG ou TXT · 8 Mo maximum', 'Votre CV original reste sur cet appareil.', 'CV lu. Vérifiez les informations proposées ci-dessous.', 'CV lu. Nous n’avons pas pu identifier votre parcours avec certitude. Ajoutez vos informations ci-dessous.', 'Plus de filtres', 'Vérifiez vos informations'],
  es: ['Busca programas que se ajusten a tus planes', 'Sube tu CV o indica el nivel y el área de estudio. Compara hasta cinco opciones y consulta las fuentes para comprobar precios, plazos y requisitos.', 'Subir CV', 'Introducir datos a mano', 'PDF, Word (.docx), JPG/PNG o TXT · hasta 8 MB', 'Tu CV original permanece en este dispositivo.', 'CV leído. Revisa los datos sugeridos.', 'CV leído. No pudimos identificar tu formación con certeza. Añade tus datos abajo.', 'Más filtros', 'Revisa tus datos'],
} as const satisfies Record<LaunchLocale, readonly [string, string, string, string, string, string, string, string, string, string]>

export function cvMatchEntry(locale: LaunchLocale) {
  const [title, description, upload, manual, formats, local, identified, unclear, moreFilters, review] = entries[locale]
  return { title, description, upload, manual, formats, local, identified, unclear, moreFilters, review }
}

const navCopy = {
  en: {
    navPill: 'AI Match',
    navLabel: 'AI Agent program matching',
    checkFit: 'Check fit with AI Agent',
    tryAiMatch: 'Try AI CV & profile matching',
  },
  zh: {
    navPill: 'AI 匹配',
    navLabel: 'AI 顾问智能匹配项目',
    checkFit: '用 AI 顾问评估匹配度',
    tryAiMatch: '试试简历 / 条件智能匹配',
  },
  ru: {
    navPill: 'AI-подбор',
    navLabel: 'Подбор программ через AI-агента',
    checkFit: 'Проверить шансы с AI',
    tryAiMatch: 'Попробовать AI-подбор',
  },
  de: {
    navPill: 'AI-Match',
    navLabel: 'AI-Studienberater & Abgleich',
    checkFit: 'Passung mit AI prüfen',
    tryAiMatch: 'AI-Profilabgleich starten',
  },
  fr: {
    navPill: 'Match IA',
    navLabel: 'Recherche de programmes par Agent IA',
    checkFit: 'Évaluer avec l’Agent IA',
    tryAiMatch: 'Essayer l’Agent IA',
  },
  es: {
    navPill: 'Agente IA',
    navLabel: 'Búsqueda y evaluación con Agente IA',
    checkFit: 'Evaluar con Agente IA',
    tryAiMatch: 'Probar selección con IA',
  },
} as const satisfies Record<LaunchLocale, { navPill: string; navLabel: string; checkFit: string; tryAiMatch: string }>

export function matchNavCopy(locale: LaunchLocale) {
  return navCopy[locale]
}

const analysis = {
  en: ['Analyze and find programs', 'Review the CV excerpt for the AI Agent', 'AI Agent analyzing your CV', 'Atlas AI Admissions Agent is reviewing your academic qualifications and field of study.', 'Matching university programs', 'We’re comparing your profile with current, officially sourced intakes.', 'The analysis didn’t identify enough academic details. Add a study preference below to find programs.'],
  zh: ['解读简历并匹配项目', '查看将发给 AI 顾问的简历片段', 'AI 顾问正在分析你的简历', 'Atlas AI 留学顾问正在识别你的学历与学科方向。', '正在匹配大学项目', '正在用你的资料比对有官网依据的当期招生项目。', '这次解读没有识别出足够的学业信息。请在下方补充一个选校条件。'],
  ru: ['Проанализировать и подобрать программы', 'Проверить фрагмент для AI-агента', 'Анализ резюме AI-агентом', 'AI-агент Atlas определяет вашу квалификацию и направление обучения.', 'Подбор университетских программ', 'Сравниваем ваш профиль с актуальными наборами из официальных источников.', 'Не удалось определить достаточно сведений. Добавьте предпочтение ниже.'],
  de: ['Analysieren und Studiengänge finden', 'Auszug für den AI-Berater prüfen', 'AI-Berater analysiert Ihren Lebenslauf', 'Der Atlas AI-Studienberater prüft Abschluss und Studienfach.', 'Studiengänge werden abgeglichen', 'Wir vergleichen Ihr Profil mit aktuellen, offiziell belegten Bewerbungsrunden.', 'Es fehlen Angaben zum Bildungsweg. Ergänzen Sie unten einen Studienwunsch.'],
  fr: ['Analyser et trouver des programmes', 'Vérifier l’extrait pour l’Agent IA', 'Analyse par l’Agent IA', 'L’Agent IA Atlas vérifie votre diplôme et votre domaine d’études.', 'Recherche de programmes compatibles', 'Nous comparons votre profil aux sessions en cours confirmées par les universités.', 'Les informations ne suffisent pas. Ajoutez une préférence ci-dessous pour lancer la recherche.'],
  es: ['Analizar y buscar programas', 'Revisar el extracto para el Agente IA', 'Analizando tu CV con Agente IA', 'El Agente IA Atlas está comprobando tu titulación y área de estudio.', 'Buscando programas compatibles', 'Comparamos tu perfil con las convocatorias vigentes de fuentes oficiales.', 'Faltan datos académicos. Añade una preferencia abajo para buscar programas.'],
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
  const rateLimited = {
    en: 'Too many CV analysis requests right now. Wait a moment to retry, or continue matching with the form below.',
    zh: '当前解读请求较多，请稍后重试，或直接使用下方条件匹配项目。',
    ru: 'Слишком много запросов на анализ. Повторите чуть позже или подберите программы через форму ниже.',
    de: 'Derzeit zu viele Analyseanfragen. Versuchen Sie es gleich erneut oder nutzen Sie das Formular unten.',
    fr: 'Trop de demandes d’analyse en ce moment. Réessayez plus tard ou utilisez le formulaire ci-dessous.',
    es: 'Demasiadas solicitudes de análisis ahora mismo. Reinténtalo en un momento o usa el formulario de abajo.',
  }[locale]
  const cancel = { en: 'Cancel', zh: '取消', ru: 'Отменить', de: 'Abbrechen', fr: 'Annuler', es: 'Cancelar' }[locale]
  const cancelled = {
    en: 'Cancelled. Your existing choices were kept.',
    zh: '已取消。保留你当前的条件。',
    ru: 'Отменено. Ваши текущие параметры сохранены.',
    de: 'Abgebrochen. Ihre bisherigen Angaben bleiben erhalten.',
    fr: 'Annulé. Vos choix actuels ont été conservés.',
    es: 'Cancelado. Se conservan tus opciones actuales.',
  }[locale]
  const stages = {
    en: { reading: 'Read file', ocr: 'Scan text (OCR)', verifying: 'Verify browser', analyzing: 'AI Agent', matching: 'Match catalog', ready: 'Shortlist' },
    zh: { reading: '读取文件', ocr: '识别图片/扫描页', verifying: '验证浏览器', analyzing: 'AI 解读', matching: '查询项目库', ready: '显示推荐' },
    ru: { reading: 'Чтение файла', ocr: 'OCR-распознавание', verifying: 'Проверка', analyzing: 'AI-агент', matching: 'Подбор', ready: 'Список' },
    de: { reading: 'Datei lesen', ocr: 'Texterkennung', verifying: 'Prüfung', analyzing: 'AI-Berater', matching: 'Abgleich', ready: 'Auswahl' },
    fr: { reading: 'Lecture', ocr: 'OCR local', verifying: 'Vérification', analyzing: 'Agent IA', matching: 'Recherche', ready: 'Sélection' },
    es: { reading: 'Leer archivo', ocr: 'OCR local', verifying: 'Verificación', analyzing: 'Agente IA', matching: 'Buscar', ready: 'Lista' },
  }[locale]
  const ocrTitle = {
    en: 'Recognizing text from image/scanned pages on this device…',
    zh: '正在本机识别图片/扫描页文字…',
    ru: 'Распознаём текст с изображения или скана на устройстве…',
    de: 'Text wird auf diesem Gerät per OCR aus Bild/Scan erkannt…',
    fr: 'Reconnaissance du texte sur cet appareil (OCR)…',
    es: 'Reconociendo texto de imagen o escaneo en este dispositivo…',
  }[locale]
  const ocrDetail = (page: number, total: number) => ({
    en: `Scanning page ${page} of ${total} locally. Images never leave your device.`,
    zh: `正在本机识别第 ${page} / ${total} 页，原图不会上传到任何外部服务器。`,
    ru: `Локальное распознавание страницы ${page} из ${total}. Изображение остаётся на устройстве.`,
    de: `Seite ${page} von ${total} wird lokal gescannt. Bilder verlassen Ihr Gerät nicht.`,
    fr: `Analyse locale de la page ${page} sur ${total}. Vos images restent sur cet appareil.`,
    es: `Escaneando página ${page} de ${total} localmente. Las imágenes no salen de tu dispositivo.`,
  }[locale])
  const weakExcerptWarning = {
    en: 'No clear education section was detected. These opening lines may include an unlabeled name or address—edit or select only academic text before sending.',
    zh: '本机未识别出明确教育段落，以下为简历开头摘录，可能包含未标注的姓名或地址；发送前请先删改，只保留学业相关文字。',
    ru: 'Чёткий раздел об образовании не найден. Начальные строки могут содержать имя или адрес — отредактируйте фрагмент перед отправкой.',
    de: 'Kein klarer Bildungsabschnitt erkannt. Die ersten Zeilen können Name oder Adresse enthalten – bitte vor dem Senden prüfen und kürzen.',
    fr: 'Aucune rubrique formation claire détectée. Les premières lignes peuvent contenir un nom ou une adresse : modifiez l’extrait avant envoi.',
    es: 'No se detectó una sección clara de formación. Estas líneas pueden incluir tu nombre o dirección; edita el texto antes de enviarlo.',
  }[locale]
  const retrySearch = { en: 'Retry program search', zh: '重试查项目', ru: 'Повторить поиск', de: 'Suche wiederholen', fr: 'Relancer la recherche', es: 'Reintentar búsqueda' }[locale]
  const editFilters = { en: 'Edit filters', zh: '修改条件', ru: 'Изменить фильтры', de: 'Filter bearbeiten', fr: 'Modifier les critères', es: 'Editar filtros' }[locale]
  const searchFailedTitle = {
    en: 'Program catalog could not be reached',
    zh: '暂时无法查询项目库',
    ru: 'Не удалось обратиться к каталогу программ',
    de: 'Programmkatalog derzeit nicht erreichbar',
    fr: 'Impossible d’interroger le catalogue',
    es: 'No se pudo consultar el catálogo',
  }[locale]
  const searchFailedDetail = {
    en: 'Your confirmed details are still here. Retrying only queries the catalog and does not invoke the AI Agent again.',
    zh: '你已确认的条件已保留。点击「重试查项目」只会重新查询项目库，不会再次调用 AI 顾问。',
    ru: 'Ваши данные сохранены. Повторный запрос обратится только к каталогу, без повторного вызова AI-агента.',
    de: 'Ihre Angaben bleiben erhalten. Ein neuer Versuch fragt nur den Katalog ab, ohne den AI-Berater erneut aufzurufen.',
    fr: 'Vos critères sont conservés. Réessayer interroge uniquement le catalogue sans rappeler l’Agent IA.',
    es: 'Tus criterios se conservan. Reintentar solo consulta el catálogo y no vuelve a llamar al Agente IA.',
  }[locale]
  const conflictInProgress = {
    en: 'Our AI Agent suggested a degree that your CV lists as in progress or expected. We kept it out of “Highest completed qualification”—confirm your details below before matching.',
    zh: 'AI 顾问识别到的学位在本机检测中为「在读 / 预计毕业」，已暂不计入「已取得的最高学历」。请核对下方资料后再匹配。',
    ru: 'AI-агент предложил степень, которая в резюме указана как незавершённая. Подтвердите данные ниже перед подбором.',
    de: 'Der AI-Berater schlug einen laufenden Abschluss vor. Er wurde nicht als abgeschlossen übernommen – bitte unten prüfen.',
    fr: 'L’Agent IA a proposé un diplôme en cours. Il n’a pas été retenu comme obtenu : confirmez vos choix ci-dessous.',
    es: 'El Agente IA sugirió un título en curso. No se ha contado como completado; confirma tus datos abajo antes de buscar.',
  }[locale]
  const conflictMismatch = {
    en: 'Our AI Agent and local parsing suggested different study details. Confirm your preferred choices below before matching.',
    zh: 'AI 顾问与本机解析对学历或专业方向的识别存在差异，请先在下方确认后再匹配项目。',
    ru: 'AI-агент и локальный разбор дали разные варианты. Подтвердите нужные значения ниже перед поиском.',
    de: 'Der AI-Berater und die lokale Auswertung weichen voneinander ab. Bitte bestätigen Sie Ihre Angaben unten.',
    fr: 'L’Agent IA et l’analyse locale diffèrent. Confirmez vos choix ci-dessous avant de lancer la recherche.',
    es: 'El Agente IA y el análisis local difieren. Confirma tus opciones abajo antes de buscar.',
  }[locale]
  return { submit, reviewExcerpt, readingTitle, readingDetail, matchingTitle, matchingDetail, noProfile, sourceReady, checking,
    verificationSlow, retryVerification, rateLimited, cancel, cancelled, stages, ocrTitle, ocrDetail, weakExcerptWarning, retrySearch, editFilters,
    searchFailedTitle, searchFailedDetail, conflictInProgress, conflictMismatch }
}

const summaryCopy = {
  en: {
    heading: 'Recognized from your CV (local)',
    completed: 'Completed',
    inProgress: 'In progress',
    expected: (year: number) => `expected ${year}`,
    field: 'Field',
    scores: 'Language scores',
    inProgressNote: 'In-progress degrees are not counted as completed qualifications.',
    ambiguousNote: 'Multiple highest-degree labels were found; confirm your completed qualification below.',
    mixedPages: (n: number) => `${n} page(s) appeared to be scanned images without selectable text. You can paste any missing text below.`,
    ocrRecognized: (n: number) => `Text was recognized locally via on-device OCR from ${n} image/scanned page(s). Double-check key degrees and scores below.`,
    pasteToggle: 'Paste CV text instead',
    pasteLabel: 'Paste academic background or CV text (stays on this device)',
    pastePlaceholder: 'Paste your education, major, graduation dates, or language scores…',
    pasteApply: 'Read pasted text',
    pasteSource: 'Pasted CV text',
    academicStrength: 'Academic standing',
    suggestedTarget: 'Suggested target',
  },
  zh: {
    heading: '本机识别到的学业背景',
    completed: '已取得学历',
    inProgress: '在读 / 预计毕业',
    expected: (year: number) => `预计 ${year}`,
    field: '专业方向',
    scores: '语言成绩',
    inProgressNote: '在读或预计毕业学历不会计入「已取得学历」。',
    ambiguousNote: '检测到多个最高学历标注，请在下方确认已取得的学历。',
    mixedPages: (n: number) => `有 ${n} 页为无文字层的扫描页，已保留其余文字页内容；如有遗漏可在下方粘贴补充。`,
    ocrRecognized: (n: number) => `已在本机通过 OCR 识别 ${n} 页图片/扫描内容，请核对下方提取出的学历与成绩。`,
    pasteToggle: '改为粘贴简历文字',
    pasteLabel: '粘贴学业背景或简历文字（仅在本机读取）',
    pastePlaceholder: '粘贴你的教育经历、专业、毕业时间或语言成绩…',
    pasteApply: '读取粘贴的文字',
    pasteSource: '粘贴的简历文字',
    academicStrength: '学术背景',
    suggestedTarget: '建议目标学位',
  },
  ru: {
    heading: 'Распознано локально из резюме',
    completed: 'Получено',
    inProgress: 'В процессе',
    expected: (year: number) => `ожидается ${year}`,
    field: 'Направление',
    scores: 'Языковые баллы',
    inProgressNote: 'Незавершённые степени не засчитываются как полученные.',
    ambiguousNote: 'Найдены противоречивые указания степени — подтвердите ниже.',
    mixedPages: (n: number) => `${n} стр. без текстового слоя пропущены; недостающий текст можно вставить ниже.`,
    ocrRecognized: (n: number) => `Текст распознан локально (OCR, стр.: ${n}). Проверьте степени и баллы ниже.`,
    pasteToggle: 'Вставить текст резюме',
    pasteLabel: 'Вставьте текст об образовании (остаётся на устройстве)',
    pastePlaceholder: 'Вставьте образование, специальность, годы окончания и языковые сертификаты…',
    pasteApply: 'Прочитать текст',
    pasteSource: 'Вставленный текст',
    academicStrength: 'Академический профиль',
    suggestedTarget: 'Целевая степень',
  },
  de: {
    heading: 'Lokal aus dem Lebenslauf erkannt',
    completed: 'Abgeschlossen',
    inProgress: 'Laufend',
    expected: (year: number) => `voraussichtlich ${year}`,
    field: 'Studienfach',
    scores: 'Sprachnachweise',
    inProgressNote: 'Laufende Abschlüsse werden nicht als abgeschlossen gewertet.',
    ambiguousNote: 'Mehrere Abschlussangaben gefunden – bitte unten bestätigen.',
    mixedPages: (n: number) => `${n} Seite(n) ohne Textebene übersprungen. Fehlenden Text können Sie unten einfügen.`,
    ocrRecognized: (n: number) => `Text von ${n} Bild-/Scan-Seite(n) lokal per OCR erkannt. Bitte prüfen Sie Abschluss und Nachweise unten.`,
    pasteToggle: 'Lebenslauf-Text einfügen',
    pasteLabel: 'Akademischen Text einfügen (bleibt auf diesem Gerät)',
    pastePlaceholder: 'Studium, Fachrichtung, Abschlussdaten oder Sprachzertifikate einfügen…',
    pasteApply: 'Text auslesen',
    pasteSource: 'Eingefügter Text',
    academicStrength: 'Profilstärke',
    suggestedTarget: 'Zielabschluss',
  },
  fr: {
    heading: 'Identifié localement depuis votre CV',
    completed: 'Obtenu',
    inProgress: 'En cours',
    expected: (year: number) => `prévu ${year}`,
    field: 'Domaine',
    scores: 'Scores de langue',
    inProgressNote: 'Les diplômes en cours ne sont pas comptés comme obtenus.',
    ambiguousNote: 'Plusieurs diplômes indiqués : confirmez votre diplôme obtenu ci-dessous.',
    mixedPages: (n: number) => `${n} page(s) sans couche de texte ignorée(s). Vous pouvez coller le texte manquant ci-dessous.`,
    ocrRecognized: (n: number) => `Texte reconnu localement par OCR depuis ${n} page(s) scannée(s) ou image(s). Vérifiez vos diplômes et scores ci-dessous.`,
    pasteToggle: 'Coller le texte du CV',
    pasteLabel: 'Collez votre parcours académique (reste sur cet appareil)',
    pastePlaceholder: 'Collez vos diplômes, domaine, dates ou scores de langue…',
    pasteApply: 'Lire le texte collé',
    pasteSource: 'Texte collé',
    academicStrength: 'Niveau académique',
    suggestedTarget: 'Diplôme visé',
  },
  es: {
    heading: 'Reconocido localmente en tu CV',
    completed: 'Completado',
    inProgress: 'En curso',
    expected: (year: number) => `previsto ${year}`,
    field: 'Área',
    scores: 'Idiomas',
    inProgressNote: 'Los títulos en curso no cuentan como titulación completada.',
    ambiguousNote: 'Se detectaron varios títulos máximos; confirma tu titulación completada abajo.',
    mixedPages: (n: number) => `${n} página(s) sin capa de texto omitida(s). Puedes pegar el texto faltante abajo.`,
    ocrRecognized: (n: number) => `Texto reconocido localmente por OCR en ${n} imagen/página(s). Revisa tus títulos y puntuaciones abajo.`,
    pasteToggle: 'Pegar texto del CV',
    pasteLabel: 'Pega tu formación académica o texto del CV (permanece en este dispositivo)',
    pastePlaceholder: 'Pega tus estudios, especialidad, fechas de graduación o certificados…',
    pasteApply: 'Leer texto pegado',
    pasteSource: 'Texto pegado',
    academicStrength: 'Perfil académico',
    suggestedTarget: 'Título objetivo',
  },
} as const satisfies Record<LaunchLocale, object>

export function cvSummaryCopy(locale: LaunchLocale) {
  return summaryCopy[locale]
}
