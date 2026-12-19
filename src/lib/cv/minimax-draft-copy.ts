import type { LaunchLocale } from '@/i18n/config'
import type { DraftLocaleCopy } from './minimax-types'

export const draftLocaleCopy: Record<LaunchLocale, DraftLocaleCopy> = {
  en: {
    titles: {
      personal_statement: 'Personal Statement Outline & Draft',
      study_plan: 'Study & Research Plan Outline',
      supervisor_email: 'Prospective Supervisor Outreach Draft',
    },
    disclaimer: 'This structured draft is generated as a starting outline from your profile and official cycle data. Edit it in your own voice, ensure every academic claim matches your verified transcripts, and confirm final requirements on the official university portal.',
    defaultReminders: [
      'Replace bracketed placeholders with your exact course names, GPA/ranking, and project outcomes.',
      'Cross-check word/character limits and file format rules on the university admissions portal before uploading.',
    ],
    deadlineReminder: deadline => `Target cycle official deadline: ${deadline}. Aim to finalize references and translations at least 14 days earlier.`,
    languageReminder: reqText => `Verify official language requirement coverage: ${reqText}.`,
    materialsReminder: itemsText => `Confirm required application documents: ${itemsText}.`,
    headings: {
      personal_statement: [
        '1. Motivation & Program Fit',
        '2. Academic & Research Preparation',
        '3. Readiness & Future Goals in China',
      ],
      study_plan: [
        '1. Proposed Study Focus & Objectives',
        '2. Academic Foundation & Methodology',
        '3. Timeline & Post-Study Direction',
      ],
      supervisor_email: [
        '1. Subject Line & Opening',
        '2. Academic Background & Research Alignment',
        '3. Polite Inquiry & Attachments',
      ],
    },
    guidance: {
      personal_statement: [
        'Connect your prior academic trajectory directly to this program track and explain why studying in China advances your goals.',
        'Ground your readiness in specific coursework, projects, or quantitative/technical training from your CV.',
        'Address teaching-language readiness, cross-cultural adaptability, and realistic post-graduation objectives.',
      ],
      study_plan: [
        'State clear academic or research questions relevant to the department without overpromising fixed outcomes.',
        'Summarize the academic background and tools from your CV that prepare you for graduate-level or degree coursework.',
        'Outline realistic semester milestones and how you will navigate coursework/thesis expectations.',
      ],
      supervisor_email: [
        'Keep the subject line specific (Target Intake + Degree + Research Area) and open respectfully.',
        'Summarize your degree background, key keywords/projects, and why the professor’s group fits in 3-4 concise sentences.',
        'Ask politely whether the supervisor is accepting prospective applicants for the upcoming cycle and list attached PDFs.',
      ],
    },
    paragraphs: {
      personal_statement: [
        ctx => `I am applying to ${ctx.program} at ${ctx.university} (${ctx.intake}) because its curriculum aligns closely with my focus on ${ctx.fieldFocus}. Building on ${ctx.educationSummary}, I want to deepen my analytical and practical training within an international academic environment in China.`,
        ctx => `During my prior studies (${ctx.excerptSnippet}), I developed a disciplined foundation in ${ctx.fieldFocus}${ctx.notesSummary ? `, alongside ${ctx.notesSummary}` : ''}. These experiences taught me how to structure complex problems, validate findings carefully, and collaborate across technical and academic settings.`,
        ctx => `For the ${ctx.track} track (${ctx.languageSummary}), I am actively preparing my language and documentation requirements ahead of enrollment. Completing ${ctx.program} at ${ctx.university} will equip me to bridge research methods and applied practice in my next career stage.`,
      ],
      study_plan: [
        ctx => `My study plan for ${ctx.program} at ${ctx.university} (${ctx.intake}${ctx.duration ? `, ${ctx.duration}` : ''}) centers on advancing my understanding of ${ctx.fieldFocus}. Specifically, I aim to strengthen core theoretical foundations before focusing my coursework and capstone/thesis work on applied challenges in this domain.`,
        ctx => `My academic background (${ctx.educationSummary}; ${ctx.excerptSnippet}) provides a direct bridge to these objectives${ctx.notesSummary ? `, complemented by ${ctx.notesSummary}` : ''}. I plan to combine rigorous literature review with empirical or design-based methodology under faculty guidance.`,
        ctx => `In Year 1, I will complete core seminars, satisfy all ${ctx.track} track language milestones (${ctx.languageSummary}), and refine my thesis/project proposal. In subsequent terms, I will execute the core research or capstone deliverables and prepare for career or further doctoral progression.`,
      ],
      supervisor_email: [
        ctx => `Subject: Prospective ${ctx.intake} Applicant (${ctx.program}) – ${ctx.fieldFocus}\n\nDear Professor [Last Name],\nI hope this message finds you well. I am preparing an application to ${ctx.program} at ${ctx.university} for the ${ctx.year} cycle and am writing to respectfully inquire whether you may have capacity to supervise a new student.`,
        ctx => `I hold/am completing ${ctx.educationSummary} with a primary focus in ${ctx.fieldFocus} (${ctx.excerptSnippet}). ${ctx.notesSummary ? `Additionally, ${ctx.notesSummary}. ` : ''}Reading your group's work closely aligns with the methodological training I hope to pursue during my studies.`,
        ctx => `For your reference, I have attached my academic CV, unofficial transcripts, and a brief 1-page study outline (${ctx.languageSummary}). Thank you very much for your time and consideration.\n\nSincerely,\n[Your Full Name]`,
      ],
    },
  },
  zh: {
    titles: {
      personal_statement: '个人陈述大纲与参考草稿',
      study_plan: '学习/研究计划大纲与草稿',
      supervisor_email: '导师套磁邮件参考草稿',
    },
    disclaimer: '本草稿基于你的背景信息与官方招生周期数据生成，仅供个人修改参考。请务必用自己的语言重写并核对成绩单细节，最终以高校官方招生简章要求为准。',
    defaultReminders: [
      '请将方括号占位内容替换为你的真实课程名称、绩点/排名与科研或项目成果。',
      '上传前请在目标院校官方报名系统中核对字数限制、语言版本与文件格式要求。',
    ],
    deadlineReminder: deadline => `目标批次官方截止日期：${deadline}，建议至少提前 14 天完成推荐信与翻译公证材料。`,
    languageReminder: reqText => `请核实官方语言条件覆盖情况：${reqText}。`,
    materialsReminder: itemsText => `请对照确认核心申请材料：${itemsText}。`,
    headings: {
      personal_statement: ['1. 申请动机与项目匹配度', '2. 学术与科研/实践基础', '3. 语言准备与未来规划'],
      study_plan: ['1. 学习与研究目标', '2. 既往学术基础与研究方法', '3. 分阶段学习计划与去向'],
      supervisor_email: ['1. 邮件主题与礼貌开篇', '2. 个人学术背景与方向契合度', '3. 招生意向询问与附件说明'],
    },
    guidance: {
      personal_statement: [
        '将你的既往学历与目标项目培养方向直接挂钩，说明选择赴华及该项目的具体原因。',
        '结合简历中的核心课程、研究或项目经历，用具体证据支撑学术胜任力。',
        '说明授课语言适应能力及毕业后的阶段性职业或深造目标。',
      ],
      study_plan: [
        '明确提出拟聚焦的细分方向或问题意识，避免空泛口号或夸大承诺。',
        '结合既有学术训练说明你将采用的研究方法或课程深化路径。',
        '按学期或学年拆解课程修读、语言提升与论文/毕业设计节点。',
      ],
      supervisor_email: [
        '主题栏清晰写明入学批次、申请项目及研究关键词，正文保持简洁礼貌。',
        '用 3–4 句话概括学历背景、核心关键词以及与导师课题组的契合点。',
        '礼貌询问导师新批次是否有招生名额，并附上精简规范的 PDF 材料。',
      ],
    },
    paragraphs: {
      personal_statement: [
        ctx => `我申请${ctx.university}的“${ctx.program}”项目（${ctx.intake}），是因为该项目在${ctx.fieldFocus}领域的培养方案与我的学术兴趣高度契合。基于${ctx.educationSummary}的基础，我希望在国际化且严谨的学术环境中进一步提升研究与实践能力。`,
        ctx => `在既往学习阶段（${ctx.excerptSnippet}），我系统夯实了${ctx.fieldFocus}方面的专业能力${ctx.notesSummary ? `，并具备${ctx.notesSummary}` : ''}。这些训练帮助我形成了清晰的问题拆解能力与扎实的实证分析习惯。`,
        ctx => `针对该项目${ctx.track}授课要求（${ctx.languageSummary}），我已围绕语言成绩与全套申请材料制定了明确准备计划。期待在${ctx.university}完成${ctx.program}的学习后，将所学应用于相关前沿实践与跨文化合作中。`,
      ],
      study_plan: [
        ctx => `我在${ctx.university}“${ctx.program}”项目（${ctx.intake}${ctx.duration ? `，学制 ${ctx.duration}` : ''}）期间的学习计划围绕${ctx.fieldFocus}展开，重点在于夯实核心理论并完成具有应用价值的专题研究或毕业论文。`,
        ctx => `依托${ctx.educationSummary}（${ctx.excerptSnippet}）${ctx.notesSummary ? `及${ctx.notesSummary}` : ''}，我已具备开展高阶课程学习与文献梳理的基础，并计划在导师指导下结合定量与案例方法推进研究。`,
        ctx => `第一学年我将集中完成核心必修课、达标${ctx.track}教学语言要求（${ctx.languageSummary}）并确定开题方向；后续阶段推进实验/调研与论文撰写，为未来职业发展或进一步科研做好准备。`,
      ],
      supervisor_email: [
        ctx => `主题：${ctx.intake} ${ctx.program} 申请咨询 – ${ctx.fieldFocus}\n\n尊敬的 [导师姓氏] 教授：\n您好！我计划申请${ctx.university}${ctx.year}年度“${ctx.program}”项目，特来信礼貌咨询您在本招生批次是否仍有指导新生的名额。`,
        ctx => `本人目前学历情况为${ctx.educationSummary}，重点关注${ctx.fieldFocus}方向（${ctx.excerptSnippet}）。${ctx.notesSummary ? `此外，${ctx.notesSummary}。` : ''}贵课题组在该领域的近期研究与我期望深造的方法路径高度一致。`,
        ctx => `随信附上我的个人学术简历、成绩单及一页学习计划提纲供您审阅（${ctx.languageSummary}）。非常感谢您在百忙之中拨冗阅读！\n\n此致\n敬礼\n[你的姓名]`,
      ],
    },
  },
  ru: {
    titles: {
      personal_statement: 'Структура и черновик мотивационного письма',
      study_plan: 'План обучения и исследования (черновик)',
      supervisor_email: 'Черновик письма научному руководителю',
    },
    disclaimer: 'Этот структурированный черновик создан как основа на базе вашего профиля и официальных данных цикла. Отредактируйте текст своими словами и проверьте итоговые требования на официальном портале вуза.',
    defaultReminders: [
      'Замените поля в квадратных скобках точными названиями курсов, средним баллом и результатами проектов.',
      'Перед загрузкой проверьте лимит слов/символов и формат файла на портале приёмной комиссии.',
    ],
    deadlineReminder: deadline => `Официальный дедлайн цикла: ${deadline}. Подготовьте рекомендации и переводы минимум за 14 дней.`,
    languageReminder: reqText => `Проверьте выполнение языковых требований: ${reqText}.`,
    materialsReminder: itemsText => `Сверьте обязательные документы: ${itemsText}.`,
    headings: {
      personal_statement: ['1. Мотивация и выбор программы', '2. Академическая и проектная база', '3. Языковая готовность и цели'],
      study_plan: ['1. Цели обучения и исследования', '2. Академическая база и методология', '3. Этапы и дальнейшая траектория'],
      supervisor_email: ['1. Тема письма и обращение', '2. Академический профиль и совпадение тем', '3. Запрос о руководстве и вложения'],
    },
    guidance: {
      personal_statement: [
        'Свяжите ваш текущий уровень подготовки с направлением программы и обучением в Китае.',
        'Опирайтесь на конкретные дисциплины, проекты или исследования из вашего резюме.',
        'Покажите готовность к языку обучения и реалистичные карьерные планы.',
      ],
      study_plan: [
        'Сформулируйте чёткие учебные или исследовательские задачи без завышенных обещаний.',
        'Опишите методы и академическую базу из CV, необходимые для успешного освоения программы.',
        'Разбейте план по семестрам, включая языковую адаптацию и выпускную работу.',
      ],
      supervisor_email: [
        'Сделайте тему письма точной (набор, программа, направление) и начните с уважительного приветствия.',
        'Кратко (3–4 предложения) опишите образование, ключевые навыки и интерес к группе профессора.',
        'Вежливо уточните наличие мест на ближайший набор и перечислите приложенные PDF-файлы.',
      ],
    },
    paragraphs: {
      personal_statement: [
        ctx => `Я подаю заявку на программу «${ctx.program}» в ${ctx.university} (${ctx.intake}), так как её учебный план напрямую соответствует моему интересу к направлению «${ctx.fieldFocus}». Опираясь на ${ctx.educationSummary}, я стремлюсь углубить академическую и практическую подготовку в Китае.`,
        ctx => `В ходе обучения (${ctx.excerptSnippet}) я сформировал прочную базу в области «${ctx.fieldFocus}»${ctx.notesSummary ? `, а также ${ctx.notesSummary}` : ''}. Этот опыт научил меня системно анализировать сложные задачи и работать с исследовательскими данными.`,
        ctx => `Для трека с языком обучения ${ctx.track} (${ctx.languageSummary}) я заблаговременно готовлю языковые сертификаты и пакет документов. Обучение в ${ctx.university} поможет мне соединить теорию и практику на следующем этапе карьеры.`,
      ],
      study_plan: [
        ctx => `Мой план обучения по программе «${ctx.program}» в ${ctx.university} (${ctx.intake}${ctx.duration ? `, ${ctx.duration}` : ''}) сосредоточен на углублённом изучении области «${ctx.fieldFocus}» и подготовке прикладного или исследовательского проекта.`,
        ctx => `Академическая база (${ctx.educationSummary}; ${ctx.excerptSnippet}) обеспечивает необходимую подготовку${ctx.notesSummary ? ` (${ctx.notesSummary})` : ''}. В обучении я планирую сочетать анализ научной литературы с эмпирическими и прикладными методами.`,
        ctx => `На первом этапе я сосредоточусь на базовых курсах, языковой адаптации (${ctx.languageSummary}) и уточнении темы работы, а на следующих семестрах — на выполнении основного исследования и подготовке выпускной квалификации.`,
      ],
      supervisor_email: [
        ctx => `Subject: Prospective ${ctx.intake} Applicant (${ctx.program}) – ${ctx.fieldFocus}\n\nУважаемый профессор [Фамилия],\nЯ готовлю документы на программу «${ctx.program}» в ${ctx.university} (${ctx.year}) и вежливо уточняю, планируете ли вы принимать новых студентов в этом наборе.`,
        ctx => `Моя академическая подготовка — ${ctx.educationSummary} с фокусом на «${ctx.fieldFocus}» (${ctx.excerptSnippet}). ${ctx.notesSummary ? `Дополнительно: ${ctx.notesSummary}. ` : ''}Тематика вашей исследовательской группы близка направлениям, которые я хочу развивать в рамках программы.`,
        ctx => `Во вложении направляю академическое резюме, выписку оценок и краткий план обучения (${ctx.languageSummary}). Благодарю за ваше время и внимание.\n\nС уважением,\n[Ваше имя]`,
      ],
    },
  },
  de: {
    titles: {
      personal_statement: 'Motivationsschreiben – Gliederung & Entwurf',
      study_plan: 'Studien- und Forschungsplan – Entwurf',
      supervisor_email: 'Anschreiben an potenzielle Betreuer – Entwurf',
    },
    disclaimer: 'Dieser strukturierte Entwurf dient als Ausgangspunkt auf Basis Ihres Profils und offizieller Zyklusdaten. Formulieren Sie ihn eigenständig aus und prüfen Sie die verbindlichen Vorgaben direkt im Hochschulportal.',
    defaultReminders: [
      'Ersetzen Sie Platzhalter in eckigen Klammern durch konkrete Kursnamen, Noten und Projektergebnisse.',
      'Prüfen Sie vor dem Upload die genaue Wort-/Zeichenbegrenzung und das Dateiformat im Bewerbungsportal.',
    ],
    deadlineReminder: deadline => `Offizielle Bewerbungsfrist: ${deadline}. Planen Sie Empfehlungsschreiben und Beglaubigungen mindestens 14 Tage früher ein.`,
    languageReminder: reqText => `Offizielle Sprachanforderungen abgleichen: ${reqText}.`,
    materialsReminder: itemsText => `Erforderliche Bewerbungsunterlagen prüfen: ${itemsText}.`,
    headings: {
      personal_statement: ['1. Motivation & Passung zum Programm', '2. Akademische & fachliche Vorbereitung', '3. Sprachliche Bereitschaft & Perspektive'],
      study_plan: ['1. Studienziele & Schwerpunkt', '2. Vorbildung & Methodik', '3. Zeitplan & Abschlussziel'],
      supervisor_email: ['1. Betreff & höfliche Anrede', '2. Akademisches Profil & Themenbezug', '3. Anfrage & Anlagen'],
    },
    guidance: {
      personal_statement: [
        'Verknüpfen Sie Ihren bisherigen Werdegang klar mit dem Studienprogramm und dem Standort China.',
        'Belegen Sie Ihre Eignung anhand konkreter Lehrveranstaltungen, Projekte oder Methoden aus Ihrem Lebenslauf.',
        'Gehen Sie realistisch auf Sprachkenntnisse und berufliche/akademische Ziele nach dem Abschluss ein.',
      ],
      study_plan: [
        'Formulieren Sie präzise Studien- oder Forschungsfragen ohne überzogene Ergebnisversprechen.',
        'Zeigen Sie, wie Ihre Vorbildung und Werkzeuge Sie auf das Niveau des Studiengangs vorbereiten.',
        'Gliedern Sie den Ablauf realistisch nach Semestern inklusive Sprach- und Abschlussarbeit-Meilensteinen.',
      ],
      supervisor_email: [
        'Wählen Sie einen klaren Betreff (Intake, Programm, Fachgebiet) und eröffnen Sie respektvoll.',
        'Fassen Sie Abschluss, Schwerpunkte und die Passung zur Arbeitsgruppe in 3–4 knappen Sätzen zusammen.',
        'Fragen Sie höflich nach Betreuungskapazitäten und listen Sie die beigefügten PDF-Dokumente auf.',
      ],
    },
    paragraphs: {
      personal_statement: [
        ctx => `Ich bewerbe mich für den Studiengang „${ctx.program}“ an der ${ctx.university} (${ctx.intake}), da die Ausrichtung auf ${ctx.fieldFocus} genau meinem akademischen Profil entspricht. Aufbauend auf ${ctx.educationSummary} möchte ich meine Kenntnisse in einem internationalen Umfeld in China vertiefen.`,
        ctx => `Während meiner bisherigen Ausbildung (${ctx.excerptSnippet}) habe ich fundierte Grundlagen in ${ctx.fieldFocus} erworben${ctx.notesSummary ? ` (${ctx.notesSummary})` : ''}. Dabei habe ich gelernt, komplexe Fragestellungen strukturiert zu bearbeiten und Ergebnisse sauber zu validieren.`,
        ctx => `Für den ${ctx.track}-Track (${ctx.languageSummary}) bereite ich alle sprachlichen und formalen Nachweise fristgerecht vor. Das Studium an der ${ctx.university} bildet für mich die ideale Brücke zwischen Forschungsmethodik und internationaler Praxis.`,
      ],
      study_plan: [
        ctx => `Mein Studienplan für „${ctx.program}“ an der ${ctx.university} (${ctx.intake}${ctx.duration ? `, ${ctx.duration}` : ''}) konzentriert sich auf eine vertiefte Auseinandersetzung mit ${ctx.fieldFocus} sowie auf eine anwendungsnahe Abschlussarbeit.`,
        ctx => `Meine Vorbildung (${ctx.educationSummary}; ${ctx.excerptSnippet}) bietet hierfür eine solide Basis${ctx.notesSummary ? `, ergänzt durch ${ctx.notesSummary}` : ''}. Methodisch möchte ich fundierte Literaturarbeit mit empirischer oder analytischer Umsetzung verbinden.`,
        ctx => `Im ersten Studienjahr stehen Kernmodule, die Erfüllung der Sprachanforderungen (${ctx.languageSummary}) und die Eingrenzung des Themas im Mittelpunkt; anschließend folgen Projektphase und Ausarbeitung der Abschlussarbeit.`,
      ],
      supervisor_email: [
        ctx => `Subject: Prospective ${ctx.intake} Applicant (${ctx.program}) – ${ctx.fieldFocus}\n\nSehr geehrte(r) Prof. [Nachname],\nich bereite derzeit meine Bewerbung für „${ctx.program}“ an der ${ctx.university} (${ctx.year}) vor und möchte höflich anfragen, ob Sie im kommenden Zyklus neue Studierende betreuen.`,
        ctx => `Mein aktueller Hintergrund umfasst ${ctx.educationSummary} mit Schwerpunkt auf ${ctx.fieldFocus} (${ctx.excerptSnippet}). ${ctx.notesSummary ? `Zudem: ${ctx.notesSummary}. ` : ''}Die Forschungsthemen Ihrer Gruppe passen hervorragend zu meinen methodischen Zielen.`,
        ctx => `Anbei sende ich Ihnen meinen Lebenslauf, meine bisherigen Leistungsnachweise sowie eine einseitige Studienskizze (${ctx.languageSummary}). Vielen Dank für Ihre Zeit und Prüfung.\n\nMit freundlichen Grüßen\n[Ihr vollständiger Name]`,
      ],
    },
  },
  fr: {
    titles: {
      personal_statement: 'Lettre de motivation – Plan & brouillon',
      study_plan: 'Projet d’études et de recherche – Brouillon',
      supervisor_email: 'Courriel de prise de contact avec un directeur de recherche',
    },
    disclaimer: 'Ce brouillon structuré sert de base à partir de votre profil et des données officielles du cycle. Personnalisez-le avec vos propres mots et vérifiez les consignes exactes sur le portail de l’université.',
    defaultReminders: [
      'Remplacez les mentions entre crochets par vos intitulés de cours, résultats et projets exacts.',
      'Vérifiez la limite de mots/caractères et le format exigé sur la plateforme officielle avant dépôt.',
    ],
    deadlineReminder: deadline => `Date limite officielle du cycle : ${deadline}. Finalisez lettres de recommandation et traductions au moins 14 jours avant.`,
    languageReminder: reqText => `Vérifiez les exigences linguistiques officielles : ${reqText}.`,
    materialsReminder: itemsText => `Confirmez la liste des pièces requises : ${itemsText}.`,
    headings: {
      personal_statement: ['1. Motivation et adéquation au programme', '2. Préparation académique et projets', '3. Préparation linguistique et objectifs'],
      study_plan: ['1. Objectifs d’études et axes clés', '2. Socle académique et méthodologie', '3. Calendrier et perspectives'],
      supervisor_email: ['1. Objet et formule d’ouverture', '2. Parcours et adéquation thématique', '3. Demande polie et pièces jointes'],
    },
    guidance: {
      personal_statement: [
        'Reliez directement votre parcours antérieur à la spécialité visée et à votre projet en Chine.',
        'Appuyez votre candidature sur des cours, mémoires ou projets concrets issus de votre CV.',
        'Précisez votre maîtrise de la langue d’enseignement et vos objectifs après le diplôme.',
      ],
      study_plan: [
        'Formulez des objectifs d’étude ou de recherche clairs sans promettre de résultats irréalistes.',
        'Expliquez comment votre formation initiale et vos outils soutiennent ce projet.',
        'Organisez les étapes par semestre entre cours, langue et mémoire/projet final.',
      ],
      supervisor_email: [
        'Indiquez un objet précis (session, programme, domaine) et adoptez un ton sobre et respectueux.',
        'Résumez en 3–4 phrases votre niveau d’études, vos mots-clés et le lien avec l’équipe visée.',
        'Demandez poliment si le professeur accueille de nouveaux étudiants et mentionnez vos PDF joints.',
      ],
    },
    paragraphs: {
      personal_statement: [
        ctx => `Je présente ma candidature au programme « ${ctx.program} » à ${ctx.university} (${ctx.intake}), dont l’orientation en ${ctx.fieldFocus} correspond pleinement à mon projet. Fort de ${ctx.educationSummary}, je souhaite approfondir ma formation académique et appliquée en Chine.`,
        ctx => `Au cours de mon parcours (${ctx.excerptSnippet}), j’ai acquis des bases solides en ${ctx.fieldFocus}${ctx.notesSummary ? `, complétées par ${ctx.notesSummary}` : ''}. Ces travaux m’ont permis de structurer des problématiques complexes avec rigueur.`,
        ctx => `Pour le parcours ${ctx.track} (${ctx.languageSummary}), je prépare activement l’ensemble des justificatifs linguistiques et académiques requis. Intégrer ${ctx.university} me permettra d’allier méthodologie de recherche et pratique internationale.`,
      ],
      study_plan: [
        ctx => `Mon projet d’études pour « ${ctx.program} » à ${ctx.university} (${ctx.intake}${ctx.duration ? `, ${ctx.duration}` : ''}) s’articule autour de ${ctx.fieldFocus}, avec pour objectif de consolider mes acquis théoriques et de mener un travail de fin d’études appliqué.`,
        ctx => `Mon socle académique (${ctx.educationSummary} ; ${ctx.excerptSnippet}) constitue une préparation directe${ctx.notesSummary ? ` (${ctx.notesSummary})` : ''}. Je compte combiner revue bibliographique et approche analytique ou empirique sous encadrement.`,
        ctx => `Durant la première année, je validerai les enseignements fondamentaux, les jalons linguistiques (${ctx.languageSummary}) et la problématique du mémoire, avant de réaliser la phase d’étude et de rédaction finale.`,
      ],
      supervisor_email: [
        ctx => `Subject: Prospective ${ctx.intake} Applicant (${ctx.program}) – ${ctx.fieldFocus}\n\nMadame, Monsieur le Professeur [Nom],\nJe prépare actuellement ma candidature au programme « ${ctx.program} » à ${ctx.university} (${ctx.year}) et souhaite savoir respectueusement si vous envisagez d’encadrer un nouvel étudiant pour cette session.`,
        ctx => `Titulaire ou en cours de validation de ${ctx.educationSummary} avec une spécialisation en ${ctx.fieldFocus} (${ctx.excerptSnippet}). ${ctx.notesSummary ? `Par ailleurs, ${ctx.notesSummary}. ` : ''}Les travaux de votre équipe rejoignent étroitement les méthodes que je souhaite approfondir.`,
        ctx => `Vous trouverez ci-joint mon CV académique, mes relevés de notes ainsi qu’une brève note d’intention (${ctx.languageSummary}). Je vous remercie vivement pour votre attention.\n\nCordialement,\n[Votre nom complet]`,
      ],
    },
  },
  es: {
    titles: {
      personal_statement: 'Carta de motivación – Esquema y borrador',
      study_plan: 'Plan de estudios e investigación – Borrador',
      supervisor_email: 'Borrador de correo para posible tutor académico',
    },
    disclaimer: 'Este borrador estructurado parte de tu perfil y de los datos oficiales de la convocatoria. Edítalo con tu propia voz y confirma los requisitos finales en el portal oficial de la universidad.',
    defaultReminders: [
      'Sustituye los textos entre corchetes por tus asignaturas, promedio y resultados concretos.',
      'Comprueba el límite de palabras y el formato de archivo en el portal oficial antes de enviarlo.',
    ],
    deadlineReminder: deadline => `Fecha límite oficial del ciclo: ${deadline}. Prepara cartas de recomendación y traducciones al menos 14 días antes.`,
    languageReminder: reqText => `Verifica el cumplimiento del requisito de idioma: ${reqText}.`,
    materialsReminder: itemsText => `Revisa los documentos obligatorios: ${itemsText}.`,
    headings: {
      personal_statement: ['1. Motivación y encaje con el programa', '2. Base académica y experiencia', '3. Idioma y objetivos futuros'],
      study_plan: ['1. Objetivos de estudio e investigación', '2. Formación previa y metodología', '3. Cronograma y proyección'],
      supervisor_email: ['1. Asunto y saludo formal', '2. Perfil académico y afinidad', '3. Consulta cortés y adjuntos'],
    },
    guidance: {
      personal_statement: [
        'Conecta tu trayectoria previa con el enfoque del programa y tu interés por estudiar en China.',
        'Respalda tu preparación con asignaturas, proyectos o prácticas concretas de tu CV.',
        'Explica tu nivel del idioma de docencia y tus metas realistas tras graduarte.',
      ],
      study_plan: [
        'Define metas académicas o preguntas de estudio concretas sin prometer resultados cerrados.',
        'Detalla las herramientas y la base formativa de tu CV relevantes para el programa.',
        'Divide el plan por semestres incluyendo requisitos de idioma y trabajo de fin de estudios.',
      ],
      supervisor_email: [
        'Usa un asunto claro (convocatoria, programa y área) y un saludo respetuoso.',
        'Resume en 3–4 frases tu titulación, palabras clave y encaje con el grupo del profesor.',
        'Pregunta con cortesía si acepta nuevos estudiantes y enumera los PDF adjuntos.',
      ],
    },
    paragraphs: {
      personal_statement: [
        ctx => `Presento mi solicitud para «${ctx.program}» en ${ctx.university} (${ctx.intake}) porque su enfoque en ${ctx.fieldFocus} encaja directamente con mis objetivos. A partir de ${ctx.educationSummary}, busco profundizar mi formación académica y práctica en China.`,
        ctx => `Durante mi etapa previa (${ctx.excerptSnippet}), adquirí una base sólida en ${ctx.fieldFocus}${ctx.notesSummary ? `, junto con ${ctx.notesSummary}` : ''}. Esta experiencia fortaleció mi capacidad de análisis riguroso y trabajo en proyectos complejos.`,
        ctx => `Para la modalidad ${ctx.track} (${ctx.languageSummary}), estoy preparando con antelación las acreditaciones lingüísticas y documentales exigidas. Cursar este programa en ${ctx.university} impulsará mi desarrollo profesional e investigador.`,
      ],
      study_plan: [
        ctx => `Mi plan de estudios para «${ctx.program}» en ${ctx.university} (${ctx.intake}${ctx.duration ? `, ${ctx.duration}` : ''}) se centra en consolidar mis conocimientos en ${ctx.fieldFocus} y desarrollar un trabajo final aplicado.`,
        ctx => `Mi formación (${ctx.educationSummary}; ${ctx.excerptSnippet}) ofrece una base directa para estos objetivos${ctx.notesSummary ? ` (${ctx.notesSummary})` : ''}. Planeo combinar revisión bibliográfica con metodología analítica o empírica bajo tutela académica.`,
        ctx => `En el primer año cursaré las materias troncales, cumpliré los hitos de idioma (${ctx.languageSummary}) y definiré el proyecto final; en los siguientes semestres ejecutaré el estudio y la redacción definitiva.`,
      ],
      supervisor_email: [
        ctx => `Subject: Prospective ${ctx.intake} Applicant (${ctx.program}) – ${ctx.fieldFocus}\n\nEstimado/a Prof. [Apellido],\nEstoy preparando mi solicitud para «${ctx.program}» en ${ctx.university} (${ctx.year}) y le escribo con respeto para consultar si dispone de plaza para dirigir a un nuevo estudiante en esta convocatoria.`,
        ctx => `Cuento con ${ctx.educationSummary} y enfoque en ${ctx.fieldFocus} (${ctx.excerptSnippet}). ${ctx.notesSummary ? `Asimismo, ${ctx.notesSummary}. ` : ''}Las líneas de investigación de su grupo coinciden estrechamente con la formación que deseo desarrollar.`,
        ctx => `Adjunto mi CV académico, expediente y un breve esquema de plan de estudios (${ctx.languageSummary}). Muchas gracias por su tiempo y consideración.\n\nAtentamente,\n[Tu nombre completo]`,
      ],
    },
  },
}
