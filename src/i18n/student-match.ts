import type { LaunchLocale } from './config'

const copy = {
  en: ['Find programs for my profile', 'Highest completed qualification', 'High school', 'Annual tuition budget (CNY)', 'Prefill from a CV (PDF, Word .docx, JPG/PNG or TXT, on this device only)', 'Confirm choices and find programs', 'Matches', 'Needs confirmation', 'No current program matches the confirmed preferences.', 'Only current official intakes are compared. Check all admission requirements on the source page.', 'No labeled qualification or language preference was found. Enter your choices in the form.'],
  zh: ['按我的条件选专业', '已取得的最高学历', '高中', '每学年学费预算（人民币）', '用简历预填（PDF、Word .docx、JPG/PNG 或 TXT，仅在本机读取）', '确认条件并匹配项目', '符合', '待确认', '当前没有符合已确认偏好的当期项目。', '仅比较有官方依据的当期批次。申请前请核对完整招生条件。', '未找到明确标注的最高学历或意向授课语言，可在表单中填写。'],
  ru: ['Подбор программ', 'Полученная квалификация', 'Средняя школа', 'Годовой бюджет (CNY)', 'Заполнить из резюме (PDF, Word .docx, JPG/PNG или TXT, только на устройстве)', 'Подтвердить и подобрать', 'Совпадает', 'Требует проверки', 'Подходящих программ не найдено.', 'Сравниваются действующие официальные наборы. Проверьте все условия в источнике.', 'Заполните квалификацию и язык вручную.'],
  de: ['Passende Studiengänge finden', 'Höchster Abschluss', 'Schulabschluss', 'Jährliches Gebührenbudget (CNY)', 'Aus Lebenslauf ausfüllen (PDF, Word .docx, JPG/PNG oder TXT, nur lokal)', 'Angaben bestätigen und suchen', 'Erfüllt', 'Zu prüfen', 'Kein aktuelles Angebot passt.', 'Verglichen werden aktuelle offizielle Angebote. Prüfen Sie alle Zulassungsbedingungen in der Quelle.', 'Bitte Abschluss und Unterrichtssprache eingeben.'],
  fr: ['Trouver des programmes adaptés', 'Diplôme obtenu', 'Secondaire', 'Budget annuel de scolarité (CNY)', 'Préremplir avec un CV (PDF, Word .docx, JPG/PNG ou TXT, sur cet appareil)', 'Confirmer et rechercher', 'Correspond', 'À confirmer', 'Aucun programme actuel ne correspond.', 'Seules les sessions officielles actuelles sont comparées. Vérifiez les conditions à la source.', 'Renseignez votre diplôme et la langue souhaitée.'],
  es: ['Encontrar programas para mi perfil', 'Máxima titulación obtenida', 'Secundaria', 'Presupuesto anual de matrícula (CNY)', 'Rellenar desde un CV (PDF, Word .docx, JPG/PNG o TXT, solo en este dispositivo)', 'Confirmar y buscar', 'Coincide', 'Por confirmar', 'Ningún programa actual coincide.', 'Se comparan convocatorias oficiales vigentes. Consulte todos los requisitos en la fuente.', 'Introduzca su titulación y el idioma de preferencia.'],
} satisfies Record<LaunchLocale, string[]>

const documents = {
  en: ['Reading the CV on this device…', 'Review the prefilled details before finding programs.', 'Choose a PDF, Word .docx or UTF-8 TXT file.', 'Save this older Word .doc file as .docx or PDF and try again.', 'Use a file up to 8 MB with at most 20 PDF pages, or a TXT file under 256 KB.', 'This PDF is password-protected. Use an unlocked copy or enter your details in the form.', 'No readable text was found. For a scanned PDF, use a searchable copy or enter your details in the form.', 'This file could not be read. Try another copy or enter your details in the form.'],
  zh: ['正在本机读取简历…', '请核对表单中预填的信息，再匹配项目。', '请选择 PDF、Word .docx 或 UTF-8 TXT 文件。', '请将旧版 Word .doc 文件另存为 .docx 或 PDF 后重试。', '请选择不超过 8 MB 的文件，PDF 最多 20 页，TXT 须小于 256 KB。', '这个 PDF 有密码保护。请使用解锁后的副本，或在表单中手动填写。', '没有读到可提取的文字。扫描 PDF 可使用带文字层的副本，或在表单中手动填写。', '文件无法读取。请换一份副本，或在表单中手动填写。'],
  ru: ['Чтение резюме на устройстве…', 'Проверьте заполненные данные перед подбором программ.', 'Выберите PDF, Word .docx или TXT в UTF-8.', 'Сохраните старый файл .doc как .docx или PDF.', 'До 8 МБ и 20 страниц PDF. TXT должен быть меньше 256 КБ.', 'PDF защищён паролем. Откройте копию без пароля или заполните форму вручную.', 'Текст не найден. Используйте PDF с текстовым слоем или заполните форму вручную.', 'Не удалось прочитать файл. Используйте другую копию или заполните форму вручную.'],
  de: ['Lebenslauf wird auf diesem Gerät gelesen…', 'Prüfen Sie die ausgefüllten Angaben vor der Suche.', 'Wählen Sie PDF, Word .docx oder UTF-8-TXT.', 'Speichern Sie die alte .doc-Datei als .docx oder PDF.', 'Bis zu 8 MB und 20 PDF-Seiten. TXT muss kleiner als 256 KB sein.', 'Die PDF ist passwortgeschützt. Verwenden Sie eine entsperrte Kopie oder geben Sie die Daten ein.', 'Kein lesbarer Text gefunden. Verwenden Sie eine durchsuchbare PDF oder geben Sie die Daten ein.', 'Die Datei ist nicht lesbar. Verwenden Sie eine andere Kopie oder geben Sie die Daten ein.'],
  fr: ['Lecture du CV sur cet appareil…', 'Vérifiez les informations préremplies avant la recherche.', 'Choisissez un PDF, un Word .docx ou un TXT UTF-8.', 'Enregistrez le fichier .doc au format .docx ou PDF.', '8 Mo et 20 pages PDF au maximum. Le TXT doit faire moins de 256 Ko.', 'Le PDF est protégé par un mot de passe. Utilisez une copie déverrouillée ou saisissez vos informations.', 'Aucun texte lisible. Utilisez un PDF avec une couche de texte ou saisissez vos informations.', 'Impossible de lire le fichier. Essayez une autre copie ou saisissez vos informations.'],
  es: ['Leyendo el CV en este dispositivo…', 'Revisa los datos rellenados antes de buscar.', 'Elige un PDF, Word .docx o TXT UTF-8.', 'Guarda el archivo .doc antiguo como .docx o PDF.', 'Hasta 8 MB y 20 páginas PDF. El TXT debe ocupar menos de 256 KB.', 'El PDF tiene contraseña. Usa una copia desbloqueada o introduce los datos.', 'No se encontró texto legible. Usa un PDF con texto seleccionable o introduce los datos.', 'No se pudo leer el archivo. Prueba otra copia o introduce los datos.'],
} satisfies Record<LaunchLocale, readonly [string, string, string, string, string, string, string, string]>

export function studentMatchCopy(locale: LaunchLocale) {
  const [title, education, secondary, budget, cv, submit, met, unknown, empty, note, noFields] = copy[locale]
  const conflict = { en: 'Conflicts with preference', zh: '与所选条件冲突', ru: 'Не соответствует', de: 'Abweichung', fr: 'Critère incompatible', es: 'Criterio incompatible' }[locale]
  const [reading, prefilled, unsupported, legacyWord, tooLarge, protectedPdf, noText, unreadable] = documents[locale]
  const imageOnly = {
    en: 'Could not extract readable text from this image (JPG/PNG). Try a sharper, high-contrast copy, upload a PDF or Word .docx, or paste your CV text below.',
    zh: '未能从这张图片（JPG/PNG）中识别出清晰文字。请换一张更清晰的高对比度图片、上传 PDF / Word .docx，或在下方直接粘贴简历文字。',
    ru: 'Не удалось распознать разборчивый текст с изображения (JPG/PNG). Загрузите более чёткий файл, PDF / .docx или вставьте текст ниже.',
    de: 'Aus diesem Bild (JPG/PNG) konnte kein lesbarer Text erkannt werden. Laden Sie ein schärferes Bild, eine PDF/.docx-Datei hoch oder fügen Sie den Text unten ein.',
    fr: 'Impossible d’extraire un texte lisible de cette image (JPG/PNG). Essayez une image plus nette, un PDF/.docx ou collez votre texte ci-dessous.',
    es: 'No se pudo reconocer texto legible en esta imagen (JPG/PNG). Prueba con una imagen más nítida, un PDF/.docx o pega tu texto abajo.',
  }[locale]
  const applicantTierLabel = {
    en: 'Academic standing',
    zh: '学术背景强度',
    ru: 'Академический уровень',
    de: 'Akademisches Profil',
    fr: 'Niveau académique',
    es: 'Nivel académico',
  }[locale]
  const applicantTiers = {
    en: { standard: 'Standard', strong: 'Strong', distinguished: 'Distinguished · 高材生' },
    zh: { standard: '标准背景', strong: '优秀背景', distinguished: '拔尖 · 高材生' },
    ru: { standard: 'Стандартный', strong: 'Сильный', distinguished: 'Выдающийся (топ)' },
    de: { standard: 'Standard', strong: 'Stark', distinguished: 'Herausragend (Top)' },
    fr: { standard: 'Standard', strong: 'Solide', distinguished: 'Excellent (Top)' },
    es: { standard: 'Estándar', strong: 'Sólido', distinguished: 'Sobresaliente (Top)' },
  }[locale]
  const expectedBachelorBadge = {
    en: 'Current / expected Bachelor detected',
    zh: '已识别为本科在读 / 应届',
    ru: 'Обнаружен текущий / ожидаемый бакалавриат',
    de: 'Laufender / erwarteter Bachelor erkannt',
    fr: 'Licence / Bachelor en cours détecté',
    es: 'Grado / Bachelor en curso detectado',
  }[locale]
  return { title, education, secondary, budget, cv, submit, met, unknown, conflict, empty, note, noFields, reading, prefilled,
    applicantTierLabel, applicantTiers, expectedBachelorBadge,
    fileErrors: { unsupported, legacyWord, tooLarge, protectedPdf, noText, imageOnly, unreadable } }
}

const cvFeatures = {
  en: ['Free shortlist of up to five programs', 'Target degree', 'Field of study', 'Optional AI Agent CV analysis', 'Academic excerpt to share', 'I have removed identifying details and agree to send this excerpt to our independent AI Agent for profile suggestions.', 'Analyze excerpt', 'Check the suggested study field and qualification before matching.', 'Analysis is currently unavailable. You can complete the profile below.', 'Get application support', 'Request a quote for personalized school selection or application essay guidance. The shortlist is free.', 'Application writing support', 'Personalized school selection'],
  zh: ['免费获取最多 5 个匹配项目', '目标学位', '意向专业方向', '用 AI 申请助手解读简历片段', '将发送的学业摘要，可编辑', '我已移除身份和联系方式，同意将此摘要发给本站独立 AI 申请助手生成背景建议。', '解读摘要', '请核对建议的学业方向和学历，再匹配项目。', '暂时无法解读简历。可以继续手动填写下方条件。', '需要申请顾问协助？', '可咨询文书指导或定制选校并获取报价。项目推荐免费。', '咨询文书指导', '咨询定制选校'],
  ru: ['Бесплатный подбор до пяти программ', 'Желаемая степень', 'Направление обучения', 'Анализ резюме через AI-агента', 'Академический фрагмент для отправки', 'Я удалил(а) личные данные и согласен(на) отправить этот фрагмент нашему независимому AI-агенту.', 'Анализировать', 'Проверьте предложенные степень и направление.', 'Анализ недоступен. Заполните профиль вручную.', 'Помощь с поступлением', 'Запросите стоимость помощи с эссе или индивидуального подбора вузов. Список программ бесплатный.', 'Помощь с эссе', 'Индивидуальный подбор вузов'],
  de: ['Kostenlose Auswahl von bis zu fünf Studiengängen', 'Angestrebter Abschluss', 'Studienfach', 'Optionaler Lebenslaufcheck durch den AI-Berater', 'Auszug zur Freigabe', 'Ich habe personenbezogene Angaben entfernt und stimme der Übermittlung des Auszugs an unseren unabhängigen AI-Berater zu.', 'Auszug analysieren', 'Prüfen Sie den vorgeschlagenen Abschluss und das Studienfach.', 'Die Analyse ist nicht verfügbar. Sie können das Profil selbst ausfüllen.', 'Hilfe bei der Bewerbung', 'Fragen Sie nach einem Angebot für Bewerbungsessays oder individuelle Hochschulwahl. Die Programmauswahl ist kostenlos.', 'Hilfe mit Bewerbungsessays', 'Individuelle Hochschulwahl'],
  fr: ['Sélection gratuite de cinq programmes au maximum', 'Diplôme visé', 'Domaine d’études', 'Analyse facultative du CV par l’Agent IA', 'Extrait académique à partager', 'J’ai retiré les données identifiantes et j’accepte d’envoyer cet extrait à notre Agent IA indépendant.', 'Analyser l’extrait', 'Vérifiez le diplôme et le domaine proposés avant de chercher.', 'L’analyse est indisponible. Vous pouvez remplir le profil manuellement.', 'Accompagnement à la candidature', 'Demandez un devis pour vos textes de candidature ou votre choix d’universités. La sélection est gratuite.', 'Aide à la rédaction', 'Choix personnalisé des universités'],
  es: ['Selección gratuita de hasta cinco programas', 'Título deseado', 'Área de estudio', 'Análisis opcional del CV con el Agente IA', 'Extracto académico para compartir', 'He retirado los datos identificativos y acepto enviar este extracto a nuestro Agente IA independiente.', 'Analizar extracto', 'Revisa el título y el área sugeridos antes de buscar.', 'El análisis no está disponible. Puedes completar el perfil a mano.', 'Apoyo para la solicitud', 'Solicita un presupuesto para redactar tu candidatura o elegir universidades. La selección de programas es gratuita.', 'Ayuda con la redacción', 'Selección personalizada de universidades'],
} as const satisfies Record<LaunchLocale, readonly string[]>

export function cvFeatureCopy(locale: LaunchLocale) {
  const [free, degree, field, ai, excerpt, consent, analyze, checkSuggestions, manualFallback, serviceHeading, serviceDetail, writing, selection] = cvFeatures[locale]
  const [requestsUnavailable, requestConsent, requestSubmit, requestSent] = {
    en: ['Consultation requests will open soon.', 'I agree to be contacted about this request. I will keep private documents out of the message.', 'Request a quote', 'Your request was sent privately.'],
    zh: ['咨询预约暂未开放。', '我同意接收有关本次咨询的回复，并且不会在留言中提交敏感文件。', '提交咨询并询价', '咨询请求已私密发送。'],
    ru: ['Запросы на консультацию пока недоступны.', 'Я согласен(на) получить ответ и не отправляю конфиденциальные документы.', 'Запросить стоимость', 'Ваш запрос отправлен конфиденциально.'],
    de: ['Beratungsanfragen sind noch nicht verfügbar.', 'Ich stimme einer Antwort zu und füge keine vertraulichen Unterlagen bei.', 'Angebot anfragen', 'Ihre Anfrage wurde vertraulich versendet.'],
    fr: ['Les demandes de consultation ne sont pas encore ouvertes.', 'J’accepte de recevoir une réponse et je ne joins aucun document confidentiel.', 'Demander un devis', 'Votre demande a été envoyée en privé.'],
    es: ['Las solicitudes de asesoría aún no están disponibles.', 'Acepto recibir una respuesta y no adjunto documentos confidenciales.', 'Solicitar presupuesto', 'Tu solicitud se ha enviado de forma privada.'],
  }[locale]
  return { free, degree, field, ai, excerpt, consent, analyze, checkSuggestions, manualFallback, serviceHeading, serviceDetail,
    writing, selection, requestsUnavailable, requestConsent, requestSubmit, requestSent }
}

const mobileMatch = {
  en: ['Your study plans', 'Browse universities', 'Browse all programs', 'Read a CV for help', 'Your file is read on this device. You can match programs without sharing your CV with the AI Agent.', 'Clear this CV', 'CV cleared. You can continue with your own choices.', 'Finding programs…', 'Programs could not be checked. Your choices are here so you can try again.', 'Your shortlist', 'Show more recommendations', 'Show the first three', 'Review these filters', 'These are close alternatives. Review each difference before changing your choices.', 'Other options to consider', 'Privacy and CV use'],
  zh: ['你的留学计划', '按学校查找', '浏览全部项目', '用简历辅助选校', '文件在本机读取。你可以直接匹配项目，无需把简历发给 AI 助手。', '清除本次简历', '本次简历已清除，可以继续使用自己填写的条件。', '正在查找项目…', '暂时无法核对项目。你的条件还在，可以重试。', '你的推荐清单', '查看更多推荐', '只显示前三个', '检查这些筛选条件', '以下备选与部分条件有出入。你可以按提示决定是否调整条件。', '其他可考虑的项目', '隐私与简历使用说明'],
  ru: ['Ваши планы обучения', 'Найти вуз', 'Все программы', 'Заполнить из резюме', 'Файл читается на этом устройстве. Можно подобрать программы без отправки резюме AI-агенту.', 'Очистить это резюме', 'Резюме очищено. Можно продолжить со своими настройками.', 'Поиск программ…', 'Не удалось проверить программы. Повторите поиск с теми же условиями.', 'Ваш список программ', 'Показать ещё', 'Показать первые три', 'Проверить условия поиска', 'Эти варианты не полностью соответствуют условиям. Проверьте отличия перед изменением поиска.', 'Другие варианты', 'Конфиденциальность и резюме'],
  de: ['Ihr Studienplan', 'Hochschulen finden', 'Alle Studiengänge', 'Lebenslauf zur Auswahl nutzen', 'Die Datei wird auf diesem Gerät gelesen. Sie können Studiengänge ohne Übermittlung Ihres Lebenslaufs an den AI-Berater finden.', 'Diesen Lebenslauf entfernen', 'Lebenslauf entfernt. Sie können mit Ihren eigenen Angaben fortfahren.', 'Studiengänge werden gesucht…', 'Die Programme konnten nicht geprüft werden. Versuchen Sie es mit denselben Angaben erneut.', 'Ihre Programmauswahl', 'Mehr Empfehlungen anzeigen', 'Nur die ersten drei anzeigen', 'Suchkriterien prüfen', 'Diese Alternativen weichen in einzelnen Punkten ab. Prüfen Sie die Unterschiede vor einer Änderung Ihrer Angaben.', 'Weitere Möglichkeiten', 'Datenschutz und Lebenslauf'],
  fr: ['Votre projet d’études', 'Trouver une université', 'Tous les programmes', 'Utiliser un CV', 'Le fichier est lu sur cet appareil. Vous pouvez chercher sans transmettre votre CV à l’Agent IA.', 'Effacer ce CV', 'CV effacé. Vous pouvez continuer avec vos propres choix.', 'Recherche de programmes…', 'La vérification a échoué. Vous pouvez relancer la recherche avec les mêmes critères.', 'Votre sélection', 'Afficher plus de recommandations', 'Afficher les trois premières', 'Vérifier ces critères', 'Ces options diffèrent sur certains critères. Vérifiez chaque différence avant de modifier vos choix.', 'Autres options possibles', 'Confidentialité et CV'],
  es: ['Tus planes de estudio', 'Buscar universidades', 'Todos los programas', 'Usar un CV', 'El archivo se lee en este dispositivo. Puedes buscar programas sin enviar tu CV al Agente IA.', 'Borrar este CV', 'CV borrado. Puedes continuar con tus propios criterios.', 'Buscando programas…', 'No se pudieron verificar los programas. Puedes volver a intentarlo con los mismos criterios.', 'Tu lista de programas', 'Ver más recomendaciones', 'Ver los tres primeros', 'Revisar estos filtros', 'Estas opciones difieren en algunos criterios. Revisa cada diferencia antes de cambiar tu búsqueda.', 'Otras opciones', 'Privacidad y uso del CV'],
} as const satisfies Record<LaunchLocale, readonly string[]>

export function mobileMatchCopy(locale: LaunchLocale) {
  const [plans, universities, programs, useCv, privacy, clearCv, cleared, searching, unavailable, shortlist, showMore, showLess,
    reviewFilters, nearMatchHint, nearMatches, privacyLink] = mobileMatch[locale]
  const annualTuition = {
    en: 'Tuition per academic year',
    zh: '每学年学费',
    ru: 'Стоимость за учебный год',
    de: 'Gebühren pro Studienjahr',
    fr: 'Frais par année universitaire',
    es: 'Matrícula por año académico',
  }[locale]
  return { plans, universities, programs, useCv, privacy, clearCv, cleared, searching, unavailable, shortlist, annualTuition,
    showMore, showLess, reviewFilters, nearMatchHint, nearMatches, privacyLink }
}

const evidenceQuestions = {
  en: ['Ask about this intake', 'What language proof is accepted?', 'When is the deadline?', 'What should I check before applying?', 'The university needs to confirm any alternative proof that is unclear in its published requirements.', 'The available official information does not confirm this detail. Ask the admissions office before relying on it.'],
  zh: ['问这个批次', '学校接受哪些语言证明？', '什么时候截止？', '申请前应该核对什么？', '如果官网没有说明你持有的替代证明是否适用，请向学校确认。', '目前的官方资料尚不能确认这项信息。请向招生办核实后再做决定。'],
  ru: ['Спросить об этом наборе', 'Как подтвердить знание языка?', 'Когда заканчивается приём?', 'Что проверить перед подачей?', 'Если правила не описывают ваш альтернативный документ, уточните его приём в вузе.', 'В официальном источнике это не подтверждено. Уточните в приёмной комиссии.'],
  de: ['Fragen zu dieser Bewerbungsrunde', 'Welche Sprachnachweise gelten?', 'Wann endet die Frist?', 'Was soll ich vor der Bewerbung prüfen?', 'Wenn Ihr alternativer Nachweis in den Vorgaben unklar bleibt, fragen Sie bei der Hochschule nach.', 'Die offiziellen Informationen bestätigen dieses Detail noch nicht. Fragen Sie bei der Zulassungsstelle nach.'],
  fr: ['Poser une question sur cette session', 'Quels justificatifs de langue sont acceptés ?', 'Quelle est la date limite ?', 'Que vérifier avant de candidater ?', 'Si les conditions ne précisent pas si votre justificatif alternatif est accepté, demandez à l’université.', 'Les informations officielles disponibles ne confirment pas ce détail. Renseignez-vous auprès des admissions.'],
  es: ['Preguntar sobre esta convocatoria', '¿Qué certificados de idioma se aceptan?', '¿Cuándo vence el plazo?', '¿Qué debo comprobar antes de solicitar?', 'Si los requisitos no aclaran si se acepta tu justificante alternativo, consúltalo con la universidad.', 'La información oficial disponible no confirma este dato. Consúltalo con la oficina de admisiones.'],
} as const satisfies Record<LaunchLocale, readonly string[]>

export function matchEvidenceCopy(locale: LaunchLocale) {
  const [heading, language, deadline, requirements, languageNote, unknown] = evidenceQuestions[locale]
  return { heading, language, deadline, requirements, languageNote, unknown }
}
