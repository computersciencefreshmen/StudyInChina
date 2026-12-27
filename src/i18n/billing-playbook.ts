import type { LaunchLocale } from './config'
import { ENTITLEMENT_DURATION_DAYS, TIER2_EVAL_CAP, TIER2_PLAYBOOK_SLOTS_LIMIT } from '@/lib/billing/types'

export type BillingPlaybookCopy = {
  inlineOtp: {
    title: string
    subtitle: string
    emailLabel: string
    sendCode: string
    codeLabel: string
    verifyAndContinue: string
    changeEmail: string
    reminderOptInLabel: string
    reminderOptInHint: string
    invalidCode: string
    rateLimited: string
    unavailable: string
    error: string
  }
  paywall: {
    heading: string
    subheading: string
    antiAgencyBanner: string
    tier1Title: string
    tier1Price: string
    tier1Period: string
    tier1Features: string[]
    tier1Cta: string
    tier2Title: string
    tier2Price: string
    tier2PppNote: string
    tier2Period: string
    tier2Features: string[]
    tier2Cta: string
    upgradeCreditBadge: (creditText: string) => string
    upgradeDeltaCta: (deltaText: string) => string
    tier3Heading: string
    tier3SlotsRemaining: (n: number) => string
    tier3SkuPolish: string
    tier3SkuDiagnosis: string
    tier3NoGuaranteeConsent: string
    tier3WaitlistCta: string
    tier3WaitlistSuccess: string
    close: string
  }
  realityCheck: {
    badgeLabel: string
    teaserHeading: string
    livingCostLabel: string
    dormRealityLabel: string
    offCampusWarning: string
    englishFriendlyLabel: string
    watchOutLabel: string
    tier2LockedHeading: string
    tier2LockedCta: string
    dormWindowLabel: string
    supervisorNormsLabel: string
    scholarshipTrapLabel: string
    adminBottlenecksLabel: string
    communitySourcesNote: (count: number, updatedAt: string) => string
  }
  playbook: {
    heading: string
    tabPs: string
    tabStudyPlan: string
    tabSupervisorEmail: string
    generateCta: string
    regenerating: string
    exportPdfCta: string
    exportIcsCta: string
    reminderToggleLabel: string
    reminderSaved: string
    lockedHint: string
    disclaimer: string
  }
  quotaErrors: {
    otpRequired: string
    upgradeRequired: string
    playbookSlotsFull: string
    seasonEvalCapReached: string
    clawbackSuspended: string
  }
}

const copy: Record<LaunchLocale, BillingPlaybookCopy> = {
  en: {
    inlineOtp: {
      title: 'Unlock +2 free Atlas AI evaluations',
      subtitle: 'Verify your email with an 8-digit code to keep evaluating up to 3 total cycles free and sync your shortlist.',
      emailLabel: 'Email address',
      sendCode: 'Send 8-digit sign-in code',
      codeLabel: '8-digit email code',
      verifyAndContinue: 'Verify & continue',
      changeEmail: 'Use a different email',
      reminderOptInLabel: 'Email me deadline reminders before my saved programs close',
      reminderOptInHint: 'Optional — your email is stored securely only if you check this box, and you can unsubscribe with one click anytime.',
      invalidCode: 'That 8-digit code is invalid or expired. Request a new code and try again.',
      rateLimited: 'Too many verification attempts. Please wait a moment before trying again.',
      unavailable: 'Email sign-in is temporarily unavailable right now.',
      error: 'Could not complete verification right now. Please try again.',
    },
    paywall: {
      heading: 'Direct-Apply Playbook & Season Pass',
      subheading: 'Unlock deep Atlas AI cycle evaluations, official requirement readiness checklists, deadline alerts, and Student Reality Check playbooks.',
      antiAgencyBanner: 'Direct-Apply Toolkit ($29 Season Pass) vs. $100–$1,500+ Commission Agents — 0% university kickbacks, 100% official sources.',
      tier1Title: 'Single-School Pack',
      tier1Price: '$9.90 / ¥69',
      tier1Period: `${ENTITLEMENT_DURATION_DAYS} days · 1 admission cycle`,
      tier1Features: [
        'Unlimited Atlas AI evaluations & follow-up chats for 1 chosen cycle',
        'Check requirements, plan deadlines and prepare documents for that cycle',
        'Print-ready PDF packet & calendar (.ics) deadline export',
        '100% credit toward Season Pass if you upgrade later',
      ],
      tier1Cta: 'Unlock one cycle ($9.90)',
      tier2Title: '180-Day Season Pass',
      tier2Price: '$29.00 / ¥199',
      tier2PppNote: 'Local purchasing-power pricing ($14.90–$19.00) is applied automatically at checkout where eligible.',
      tier2Period: `Up to ${TIER2_PLAYBOOK_SLOTS_LIMIT} admission cycles in ${ENTITLEMENT_DURATION_DAYS} days`,
      tier2Features: [
        'Each program and intake counts separately, even at the same university. Ask unlimited follow-up questions for unlocked cycles.',
        `Up to ${TIER2_EVAL_CAP} deep Atlas AI cycle evaluations across your shortlist`,
        'Structured Eligibility & Document Readiness Checklist + Milestone Timeline Export',
        'Full Student Reality Check playbook (dorm windows, supervisor norms, CSC renewal traps)',
        'Automatic deadline email reminders (30 days, 7 days & 48 hours before closing) plus PDF & calendar (.ics) export',
      ],
      tier2Cta: 'Get 180-Day Season Pass',
      upgradeCreditBadge: creditText => `100% Tier 1 upgrade credit applied: -${creditText}`,
      upgradeDeltaCta: deltaText => `Upgrade to Season Pass (${deltaText} delta)`,
      tier3Heading: 'Optional Human Review Waitlist',
      tier3SlotsRemaining: n => `${n} review slots remaining this week`,
      tier3SkuPolish: 'Essay / Research Proposal / Supervisor Email Polish ($69–$99)',
      tier3SkuDiagnosis: '1v1 Application Sprint Diagnosis ($149–$199)',
      tier3NoGuaranteeConsent: 'I understand human review provides editorial & strategy feedback only and never guarantees university admission.',
      tier3WaitlistCta: 'Request Human Review Slot',
      tier3WaitlistSuccess: 'Your human review request is recorded. We will email you when a review slot opens.',
      close: 'Close',
    },
    realityCheck: {
      badgeLabel: 'Student Reality Check · Community Digest',
      teaserHeading: 'Campus & city cost reality',
      livingCostLabel: 'Est. monthly living cost',
      dormRealityLabel: 'On-campus dorm reality',
      offCampusWarning: 'High off-campus housing demand — budget for external rent deposit.',
      englishFriendlyLabel: 'English-taught classroom & campus readiness',
      watchOutLabel: 'Key watch-out',
      tier2LockedHeading: 'Unlock Dorm Booking Windows, Supervisor Norms & CSC Renewal Rules',
      tier2LockedCta: 'Unlock with Season Pass ($29)',
      dormWindowLabel: 'Dorm booking window & deposit rules',
      supervisorNormsLabel: 'Supervisor outreach & interview norms',
      scholarshipTrapLabel: 'Scholarship annual review & renewal traps',
      adminBottlenecksLabel: 'First-month admin bottlenecks (bank, SIM, JW202, medical)',
      communitySourcesNote: (count, updatedAt) => `Synthesized from ${count} verified student & alumni reports · Updated ${updatedAt} · Distinct from official university rules.`,
    },
    playbook: {
      heading: 'Atlas AI Application Readiness Playbook',
      tabPs: 'Eligibility Summary',
      tabStudyPlan: 'Prerequisite & Document Check',
      tabSupervisorEmail: 'Department & Timeline Prep',
      generateCta: 'Generate structured readiness checklist',
      regenerating: 'Building checklist with Atlas AI Agent…',
      exportPdfCta: 'Print / Save PDF Packet',
      exportIcsCta: 'Export Deadlines (.ics)',
      reminderToggleLabel: 'Send email deadline reminders before this application closes',
      reminderSaved: 'Deadline reminder preference updated.',
      lockedHint: 'Unlock Single-School Pack ($9.90) or 180-Day Season Pass ($29) to generate structured readiness checklists and export PDF / .ics packets.',
      disclaimer: 'Generated by Atlas AI Agent from your profile and verified official cycle facts. Always follow official university admission notices.',
    },
    quotaErrors: {
      otpRequired: 'Verify your email with an 8-digit code to unlock +2 more free cycle evaluations (3 total).',
      upgradeRequired: 'You have used all 3 free cycle evaluations or 4 free chats. Unlock Single-School Pack or Season Pass to continue.',
      playbookSlotsFull: `You have used all ${TIER2_PLAYBOOK_SLOTS_LIMIT} admission cycles on your Season Pass.`,
      seasonEvalCapReached: `You have reached the ${TIER2_EVAL_CAP} deep evaluation cap for this ${ENTITLEMENT_DURATION_DAYS}-day Season Pass.`,
      clawbackSuspended: 'Access is paused following a payment refund or dispute. Contact support or place a new order to restore access.',
    },
  },
  zh: {
    inlineOtp: {
      title: '免费解锁额外 2 个项目深度评估',
      subtitle: '通过 8 位邮箱验证码完成验证，即可累计免费深度评估 3 个不同招生批次，并同步你的选校清单。',
      emailLabel: '邮箱地址',
      sendCode: '发送 8 位登录验证码',
      codeLabel: '8 位邮箱验证码',
      verifyAndContinue: '验证并继续评估',
      changeEmail: '更换其他邮箱',
      reminderOptInLabel: '在收藏项目申请截止前，通过邮件提醒我',
      reminderOptInHint: '可选项：仅在勾选后才会加密保存你的邮箱，并可随时一键退订。',
      invalidCode: '该 8 位验证码无效或已过期，请重新获取后再试。',
      rateLimited: '验证码请求过于频繁，请稍候片刻再试。',
      unavailable: '邮箱验证码服务暂时不可用，请稍后再试。',
      error: '暂时无法完成验证，请重试。',
    },
    paywall: {
      heading: '直申行动手册与 180 天申请季通行证',
      subheading: '解锁 Atlas AI 深度评估、官方准入条件核查清单、截止提醒与校友实况指南。',
      antiAgencyBanner: '透明直申工具箱（180 天通行证 ¥199 / $29）对比 ¥1,000–¥10,000+ 佣金中介：0% 高校返佣，100% 官网信源。',
      tier1Title: '单校直申精装包',
      tier1Price: '¥69（约 $9.90）',
      tier1Period: `${ENTITLEMENT_DURATION_DAYS} 天有效 · 限 1 个招生批次`,
      tier1Features: [
        '针对所选 1 个招生批次不限次使用 Atlas AI 深度评估与追问',
        '核查该批次的申请条件和材料，规划申请时间',
        '支持打印/导出 PDF 申请资料包与 .ics 日历截止提醒',
        '后续升级 180 天申请季通行证时，实付金额 100% 全额抵扣',
      ],
      tier1Cta: '解锁一个招生批次（¥69）',
      tier2Title: '180 天申请季通行证',
      tier2Price: '¥199（约 $29.00）',
      tier2PppNote: '支持地区购买力定价（符合条件地区结账时自动折算为 $14.90–$19.00 档位）。',
      tier2Period: `${ENTITLEMENT_DURATION_DAYS} 天有效 · 最多 ${TIER2_PLAYBOOK_SLOTS_LIMIT} 个招生批次`,
      tier2Features: [
        '同校不同项目或批次分别计数。已解锁批次可不限次追问 Atlas AI。',
        `申请季内支持高达 ${TIER2_EVAL_CAP} 次跨校 Atlas AI 深度匹配与差距评估`,
        '结构化官方资格核查表、材料准备度检查与申请里程碑导出',
        '解锁全部「留学实况摘要」（抢宿窗口、导师联系习惯、CSC 年审避坑）',
        '申请截止前自动邮件提醒（提前 30 天、7 天及 48 小时）与 PDF / 日历（.ics）一键导出',
      ],
      tier2Cta: '开通 180 天申请季通行证',
      upgradeCreditBadge: creditText => `已自动抵扣单校包余额：-${creditText}`,
      upgradeDeltaCta: deltaText => `补差价升级申请季通行证（仅付 ${deltaText}）`,
      tier3Heading: '第一批人工精修与冲刺诊断候补席位（可选）',
      tier3SlotsRemaining: n => `本周剩余 ${n} 个候补名额`,
      tier3SkuPolish: '文书 / 研究计划 / 套磁信人工精修（$69–$99）',
      tier3SkuDiagnosis: '1v1 申请冲刺诊断（$149–$199）',
      tier3NoGuaranteeConsent: '我已了解人工服务仅提供材料润色与策略建议，不构成任何高校录取保证。',
      tier3WaitlistCta: '加入第一批候补名单',
      tier3WaitlistSuccess: '已加入第一批候补名单，开放名额时我们将通过邮件通知你。',
      close: '关闭',
    },
    realityCheck: {
      badgeLabel: '学生实况摘要 · 校友与在读社区整理',
      teaserHeading: '城市与校园生活成本实况',
      livingCostLabel: '月均生活开销参考',
      dormRealityLabel: '校内宿舍实况',
      offCampusWarning: '校内宿位紧张，需提前预留校外租房与押金预算。',
      englishFriendlyLabel: '全英文授课与校园沟通友好度',
      watchOutLabel: '重点避坑提示',
      tier2LockedHeading: '解锁校内抢宿时间窗、导师沟通惯例与 CSC 年审规则',
      tier2LockedCta: '开通申请季通行证解锁（¥199）',
      dormWindowLabel: '校内宿舍预订窗口与押金规则',
      supervisorNormsLabel: '导师套磁回复规律与面试习惯',
      scholarshipTrapLabel: '奖学金年度评审与续期注意事项',
      adminBottlenecksLabel: '开学首月事务卡点（银行卡、电话卡、JW202、体检）',
      communitySourcesNote: (count, updatedAt) => `综合自 ${count} 份核实校友与在读反馈 · 更新于 ${updatedAt} · 与学校官方招生条款严格区分展示。`,
    },
    playbook: {
      heading: 'Atlas AI 申请准备核查手册',
      tabPs: '资格与匹配摘要',
      tabStudyPlan: '前置条件与材料核查',
      tabSupervisorEmail: '院系与时间线规划',
      generateCta: '生成结构化准备核查清单',
      regenerating: 'Atlas AI 正在整理核查清单…',
      exportPdfCta: '打印 / 导出 PDF 资料包',
      exportIcsCta: '导出截止日历 (.ics)',
      reminderToggleLabel: '在本次申请截止前向我发送邮件提醒',
      reminderSaved: '截止提醒设置已更新。',
      lockedHint: '开通单校精装包（¥69）或 180 天申请季通行证（¥199），即可生成结构化准备核查清单并导出 PDF / 日历文件。',
      disclaimer: '由 Atlas AI 结合你的背景与已核验官网条款生成，仅作工具辅助。请务必以各校最新官方公告为准。',
    },
    quotaErrors: {
      otpRequired: '请先通过 8 位邮箱验证码登录，即可再免费解锁 2 个项目深度评估（共 3 个）。',
      upgradeRequired: '免费体验额度（3 个项目深度评估或每项目 4 轮追问）已用完，开通单校包或通行证即可继续。',
      playbookSlotsFull: `本申请季的 ${TIER2_PLAYBOOK_SLOTS_LIMIT} 个招生批次名额已用完。`,
      seasonEvalCapReached: `当前 ${ENTITLEMENT_DURATION_DAYS} 天申请季通行证的 ${TIER2_EVAL_CAP} 次深度评估额度已用完。`,
      clawbackSuspended: '因原订单发生退款或争议拒付，对应权益已暂停。如需恢复请重新下单或联系支持。',
    },
  },
  ru: {
    inlineOtp: {
      title: 'Откройте ещё +2 бесплатные оценки Atlas AI',
      subtitle: 'Подтвердите email 8-значным кодом, чтобы бесплатно оценить до 3 разных наборов и синхронизировать список.',
      emailLabel: 'Электронная почта',
      sendCode: 'Отправить 8-значный код',
      codeLabel: '8-значный код из письма',
      verifyAndContinue: 'Подтвердить и продолжить',
      changeEmail: 'Указать другой email',
      reminderOptInLabel: 'Напоминать по почте о приближении дедлайнов по выбранным программам',
      reminderOptInHint: 'Необязательно — ваша почта надёжно шифруется только при отметке, и отписаться можно в 1 клик в любой момент.',
      invalidCode: 'Неверный или просроченный 8-значный код. Запросите новый код и повторите попытку.',
      rateLimited: 'Слишком много попыток. Подождите немного и попробуйте снова.',
      unavailable: 'Вход по электронной почте временно недоступен.',
      error: 'Не удалось завершить проверку. Попробуйте ещё раз.',
    },
    paywall: {
      heading: 'Плейбук для самостоятельной подачи и сезонный абонемент',
      subheading: 'Откройте глубокие оценки Atlas AI, структурные чек-листы готовности, уведомления о сроках и обзоры от студентов.',
      antiAgencyBanner: 'Инструмент прямой подачи (29 $ за сезон) вместо агентств за 100–1 500+ $: 0% комиссий вузов, 100% официальные источники.',
      tier1Title: 'Пакет на 1 вуз',
      tier1Price: '9,90 $ / 69 ¥',
      tier1Period: `${ENTITLEMENT_DURATION_DAYS} дней · 1 набор на программу`,
      tier1Features: [
        'Безлимитные оценки Atlas AI и уточняющие чаты для 1 выбранного набора',
        'Проверка требований, список документов и сроки для выбранного набора',
        'Экспорт пакета для печати в PDF и календаря дедлайнов (.ics)',
        '100% суммы засчитывается как скидка при переходе на Сезонный абонемент',
      ],
      tier1Cta: 'Открыть один набор (9,90 $)',
      tier2Title: 'Сезонный абонемент (180 дней)',
      tier2Price: '29,00 $ / 199 ¥',
      tier2PppNote: 'Региональная цена по ППС (14,90–19,00 $) применяется автоматически при оплате там, где доступна.',
      tier2Period: `До ${TIER2_PLAYBOOK_SLOTS_LIMIT} наборов на программы за ${ENTITLEMENT_DURATION_DAYS} дней`,
      tier2Features: [
        'Разные программы и наборы даже в одном вузе учитываются отдельно. По открытым наборам можно задавать Atlas AI неограниченное число вопросов.',
        `До ${TIER2_EVAL_CAP} глубоких оценок Atlas AI по вашим программам на весь сезон`,
        'Структурированный чек-лист соответствия, готовности документов и сроков подачи',
        'Полные заметки Student Reality Check (общежития, нормы научруков, продление гранта CSC)',
        'Автоматические email-напоминания о дедлайнах (за 30 дней, 7 дней и 48 часов) и экспорт в PDF / .ics',
      ],
      tier2Cta: 'Оформить абонемент на 180 дней',
      upgradeCreditBadge: creditText => `Зачтён полный кредит с Пакета на 1 вуз: −${creditText}`,
      upgradeDeltaCta: deltaText => `Перейти на Сезонный абонемент (доплата ${deltaText})`,
      tier3Heading: 'Лист ожидания на ручную проверку (опционально)',
      tier3SlotsRemaining: n => `Осталось мест на этой неделе: ${n}`,
      tier3SkuPolish: 'Вычитка эссе, плана исследований или письма профессору (69–99 $)',
      tier3SkuDiagnosis: 'Индивидуальная диагностика заявки 1-на-1 (149–199 $)',
      tier3NoGuaranteeConsent: 'Я понимаю, что экспертная проверка даёт только редакционную и стратегическую помощь и не гарантирует зачисление.',
      tier3WaitlistCta: 'Записаться в лист ожидания',
      tier3WaitlistSuccess: 'Вы добавлены в лист ожидания на проверку. Мы напишем, как только откроется слот.',
      close: 'Закрыть',
    },
    realityCheck: {
      badgeLabel: 'Student Reality Check · Обзор сообщества',
      teaserHeading: 'Реальные расходы на жизнь и кампус',
      livingCostLabel: 'Оценка расходов в месяц',
      dormRealityLabel: 'Ситуация с общежитием',
      offCampusWarning: 'Высокий спрос на жильё вне кампуса — заложите бюджет на аренду и депозит.',
      englishFriendlyLabel: 'Комфорт англоязычной среды и обучения',
      watchOutLabel: 'На что обратить внимание',
      tier2LockedHeading: 'Откройте сроки брони общежитий, правила общения с профессорами и продления стипендии',
      tier2LockedCta: 'Открыть с абонементом (29 $)',
      dormWindowLabel: 'Окно бронирования общежития и правила депозита',
      supervisorNormsLabel: 'Нормы обращения к научному руководителю и собеседований',
      scholarshipTrapLabel: 'Ежегодная проверка и риски продления гранта',
      adminBottlenecksLabel: 'Бытовые шаги первого месяца (банк, SIM, JW202, медосмотр)',
      communitySourcesNote: (count, updatedAt) => `Обобщено по ${count} проверенным отзывам студентов и выпускников · Обновлено ${updatedAt} · Отдельно от официальных правил вуза.`,
    },
    playbook: {
      heading: 'Чек-лист готовности от Atlas AI',
      tabPs: 'Итоги соответствия',
      tabStudyPlan: 'Требования и документы',
      tabSupervisorEmail: 'Факультет и календарь',
      generateCta: 'Создать чек-лист готовности',
      regenerating: 'AI-агент Atlas формирует чек-лист…',
      exportPdfCta: 'Печать / Сохранить PDF',
      exportIcsCta: 'Экспорт дедлайнов (.ics)',
      reminderToggleLabel: 'Присылать email-напоминания до закрытия этого набора',
      reminderSaved: 'Настройка напоминаний сохранена.',
      lockedHint: 'Откройте Пакет на 1 вуз (9,90 $) или Сезонный абонемент (29 $), чтобы формировать чек-листы готовности и экспортировать PDF / .ics.',
      disclaimer: 'Сформировано AI-агентом Atlas на основе вашего профиля и проверенных правил набора. Всегда сверяйтесь с официальным сайтом вуза.',
    },
    quotaErrors: {
      otpRequired: 'Подтвердите email 8-значным кодом, чтобы получить ещё +2 бесплатные оценки (всего 3).',
      upgradeRequired: 'Исчерпан бесплатный лимит (3 оценки или 4 вопроса в чате). Откройте Пакет на 1 вуз или Сезонный абонемент.',
      playbookSlotsFull: `Вы использовали все ${TIER2_PLAYBOOK_SLOTS_LIMIT} наборов по сезонному абонементу.`,
      seasonEvalCapReached: `Достигнут лимит в ${TIER2_EVAL_CAP} глубоких оценок по текущему Сезонному абонементу.`,
      clawbackSuspended: 'Доступ приостановлен из-за возврата или оспаривания платежа. Оформите новый заказ или свяжитесь с поддержкой.',
    },
  },
  de: {
    inlineOtp: {
      title: '+2 kostenlose Atlas-AI-Bewertungen freischalten',
      subtitle: 'Bestätigen Sie Ihre E-Mail mit einem 8-stelligen Code, um insgesamt bis zu 3 Bewerbungsrunden kostenlos zu prüfen und Ihre Merkliste zu sichern.',
      emailLabel: 'E-Mail-Adresse',
      sendCode: '8-stelligen Anmeldecode senden',
      codeLabel: '8-stelliger E-Mail-Code',
      verifyAndContinue: 'Bestätigen & fortfahren',
      changeEmail: 'Andere E-Mail verwenden',
      reminderOptInLabel: 'Per E-Mail an bevorstehende Bewerbungsfristen meiner gemerkten Programme erinnern',
      reminderOptInHint: 'Optional — Ihre E-Mail wird nur nach Aktivierung sicher verschlüsselt gespeichert und lässt sich jederzeit mit einem Klick abbestellen.',
      invalidCode: 'Dieser 8-stellige Code ist ungültig oder abgelaufen. Bitte fordern Sie einen neuen Code an.',
      rateLimited: 'Zu viele Anfragen. Bitte warten Sie einen Moment, bevor Sie es erneut versuchen.',
      unavailable: 'Die E-Mail-Anmeldung ist derzeit vorübergehend nicht verfügbar.',
      error: 'Die Verifizierung konnte gerade nicht abgeschlossen werden. Bitte erneut versuchen.',
    },
    paywall: {
      heading: 'Direktbewerbungs-Playbook & Season Pass',
      subheading: 'Schalten Sie vertiefte Atlas-AI-Prüfungen, offizielle Anforderungs-Checklisten, Fristerinnerungen und Erfahrungsberichte frei.',
      antiAgencyBanner: 'Direktbewerbungs-Toolkit (29 $ Season Pass) statt 100–1.500+ $ Provisionsagenturen – 0 % Hochschulprovision, 100 % offizielle Quellen.',
      tier1Title: 'Einzelhochschul-Paket',
      tier1Price: '9,90 $ / 69 ¥',
      tier1Period: `${ENTITLEMENT_DURATION_DAYS} Tage Zugang · 1 Bewerbungsrunde`,
      tier1Features: [
        'Unbegrenzte Atlas-AI-Bewertungen & Rückfragen für 1 ausgewählte Runde',
        'Voraussetzungen, Unterlagen und Fristen für diese Bewerbungsrunde prüfen',
        'Druckfertiges PDF-Paket & Kalenderexport (.ics) für Fristen',
        '100 % Anrechnung beim späteren Upgrade auf den Season Pass',
      ],
      tier1Cta: 'Eine Bewerbungsrunde freischalten (9,90 $)',
      tier2Title: '180-Tage Season Pass',
      tier2Price: '29,00 $ / 199 ¥',
      tier2PppNote: 'Regionale Kaufkraftpreise (14,90–19,00 $) werden im Checkout automatisch angewendet, sofern berechtigt.',
      tier2Period: `Bis zu ${TIER2_PLAYBOOK_SLOTS_LIMIT} Bewerbungsrunden in ${ENTITLEMENT_DURATION_DAYS} Tagen`,
      tier2Features: [
        'Studiengänge und Bewerbungsrunden zählen auch an derselben Hochschule einzeln. Für freigeschaltete Runden sind unbegrenzte Rückfragen möglich.',
        `Bis zu ${TIER2_EVAL_CAP} vertiefte Atlas-AI-Prüfungen über Ihre gesamte Merkliste`,
        'Strukturierte Eignungs- & Unterlagen-Checkliste samt Zeitplan-Export',
        'Volles Student-Reality-Check-Playbook (Wohnheimfenster, Betreuernormen, CSC-Verlängerung)',
        'Automatische E-Mail-Fristenerinnerungen (30 Tage, 7 Tage & 48 Stunden vor Ablauf) sowie PDF- & .ics-Export',
      ],
      tier2Cta: '180-Tage Season Pass holen',
      upgradeCreditBadge: creditText => `100 % Einzelpaket-Guthaben angerechnet: −${creditText}`,
      upgradeDeltaCta: deltaText => `Auf Season Pass upgraden (${deltaText} Differenz)`,
      tier3Heading: 'Warteliste für persönliche Prüfung (optional)',
      tier3SlotsRemaining: n => `Noch ${n} Prüfplätze in dieser Woche verfügbar`,
      tier3SkuPolish: 'Feinschliff für Essay / Exposé / Betreuer-Mail (69–99 $)',
      tier3SkuDiagnosis: '1-zu-1-Bewerbungs-Sprint-Diagnose (149–199 $)',
      tier3NoGuaranteeConsent: 'Mir ist bewusst, dass menschliches Feedback nur redaktionelle und strategische Hinweise liefert und keine Zulassung garantiert.',
      tier3WaitlistCta: 'Auf die Warteliste',
      tier3WaitlistSuccess: 'Sie stehen auf der Warteliste für eine persönliche Prüfung. Wir melden uns per E-Mail, sobald ein Platz frei wird.',
      close: 'Schließen',
    },
    realityCheck: {
      badgeLabel: 'Student Reality Check · Community-Digest',
      teaserHeading: 'Reale Lebens- & Campus-Kosten',
      livingCostLabel: 'Geschätzte monatliche Lebenshaltungskosten',
      dormRealityLabel: 'Wohnheim-Realität auf dem Campus',
      offCampusWarning: 'Hohe Nachfrage außerhalb des Campus – Kaution und Miete extern einplanen.',
      englishFriendlyLabel: 'Englischsprachiger Unterricht & Campus-Alltag',
      watchOutLabel: 'Wichtiger Hinweis',
      tier2LockedHeading: 'Wohnheim-Buchungsfenster, Betreuernormen & CSC-Verlängerungsregeln freischalten',
      tier2LockedCta: 'Mit Season Pass freischalten (29 $)',
      dormWindowLabel: 'Wohnheim-Buchungsfenster & Kautionsregeln',
      supervisorNormsLabel: 'Kontaktaufnahme zu Betreuern & Interviewnormen',
      scholarshipTrapLabel: 'Stipendien-Jahresprüfung & Verlängerungsfallen',
      adminBottlenecksLabel: 'Behördenhürden im ersten Monat (Bank, SIM, JW202, Ärztliches Attest)',
      communitySourcesNote: (count, updatedAt) => `Aus ${count} geprüften Studierenden- und Alumni-Berichten · Stand ${updatedAt} · Getrennt von offiziellen Hochschulvorgaben.`,
    },
    playbook: {
      heading: 'Atlas-AI-Anforderungs-Playbook',
      tabPs: 'Eignungs-Übersicht',
      tabStudyPlan: 'Voraussetzungen & Unterlagen',
      tabSupervisorEmail: 'Fachbereich & Zeitplan',
      generateCta: 'Strukturierte Checkliste erstellen',
      regenerating: 'Atlas AI erstellt die Checkliste…',
      exportPdfCta: 'PDF-Paket drucken / speichern',
      exportIcsCta: 'Fristen exportieren (.ics)',
      reminderToggleLabel: 'E-Mail-Erinnerungen vor Bewerbungsschluss dieser Runde senden',
      reminderSaved: 'Einstellung für Frist-Erinnerungen gespeichert.',
      lockedHint: 'Schalten Sie das Einzelpaket (9,90 $) oder den Season Pass (29 $) frei, um Checklisten zu erstellen und PDF / .ics zu exportieren.',
      disclaimer: 'Erstellt von Atlas AI auf Basis Ihres Profils und geprüfter Hochschulvorgaben. Maßgeblich bleiben stets die offiziellen Hinweise der Universität.',
    },
    quotaErrors: {
      otpRequired: 'Bestätigen Sie Ihre E-Mail mit einem 8-stelligen Code für +2 weitere kostenlose Bewertungen (insgesamt 3).',
      upgradeRequired: 'Alle 3 kostenlosen Bewertungen oder 4 Gratis-Chats wurden genutzt. Schalten Sie das Einzelpaket oder den Season Pass frei.',
      playbookSlotsFull: `Alle ${TIER2_PLAYBOOK_SLOTS_LIMIT} Bewerbungsrunden Ihres Saisonpasses sind belegt.`,
      seasonEvalCapReached: `Das Limit von ${TIER2_EVAL_CAP} vertieften Bewertungen für diesen ${ENTITLEMENT_DURATION_DAYS}-Tage Season Pass ist erreicht.`,
      clawbackSuspended: 'Der Zugriff wurde nach einer Rückerstattung oder Zahlungsanfechtung pausiert. Kontaktieren Sie den Support oder bestellen Sie erneut.',
    },
  },
  fr: {
    inlineOtp: {
      title: 'Débloquez +2 évaluations Atlas AI gratuites',
      subtitle: 'Vérifiez votre e-mail avec un code à 8 chiffres pour évaluer jusqu’à 3 sessions gratuitement et synchroniser votre sélection.',
      emailLabel: 'Adresse e-mail',
      sendCode: 'Envoyer le code à 8 chiffres',
      codeLabel: 'Code e-mail à 8 chiffres',
      verifyAndContinue: 'Vérifier et continuer',
      changeEmail: 'Utiliser une autre adresse',
      reminderOptInLabel: 'M’envoyer des rappels par e-mail avant la clôture de mes programmes suivis',
      reminderOptInHint: 'Facultatif — votre adresse e-mail est enregistrée de manière chiffrée uniquement si vous cochez cette case, avec désinscription en un clic à tout moment.',
      invalidCode: 'Ce code à 8 chiffres est invalide ou expiré. Demandez un nouveau code et réessayez.',
      rateLimited: 'Trop de tentatives. Veuillez patienter un instant avant de réessayer.',
      unavailable: 'La connexion par e-mail est temporairement indisponible.',
      error: 'Impossible de finaliser la vérification pour le moment. Réessayez.',
    },
    paywall: {
      heading: 'Playbook candidature directe et Pass Saison',
      subheading: 'Débloquez les analyses approfondies Atlas AI, listes de contrôle officielles, alertes d’échéance et retours étudiants.',
      antiAgencyBanner: 'Boîte à outils candidature directe (Pass Saison 29 $) vs agences à commission (100–1 500+ $) : 0 % rétrocession, 100 % sources officielles.',
      tier1Title: 'Pack 1 Université',
      tier1Price: '9,90 $ / 69 ¥',
      tier1Period: `${ENTITLEMENT_DURATION_DAYS} jours · 1 session d’admission`,
      tier1Features: [
        'Évaluations Atlas AI et échanges illimités pour 1 session choisie',
        'Vérification des critères, liste des pièces et calendrier pour la session choisie',
        'Export PDF prêt à imprimer et calendrier des échéances (.ics)',
        '100 % du montant crédité si vous passez au Pass Saison ensuite',
      ],
      tier1Cta: 'Débloquer une session (9,90 $)',
      tier2Title: 'Pass Saison 180 jours',
      tier2Price: '29,00 $ / 199 ¥',
      tier2PppNote: 'Tarification adaptée au pouvoir d’achat (14,90–19,00 $) appliquée automatiquement au paiement si éligible.',
      tier2Period: `Jusqu’à ${TIER2_PLAYBOOK_SLOTS_LIMIT} sessions d’admission sur ${ENTITLEMENT_DURATION_DAYS} jours`,
      tier2Features: [
        'Chaque formation et chaque session comptent séparément, même au sein d’une université. Les questions de suivi sont illimitées pour les sessions débloquées.',
        `Jusqu’à ${TIER2_EVAL_CAP} évaluations approfondies Atlas AI sur votre sélection`,
        'Liste de contrôle d’éligibilité et de pièces officielles + export calendrier',
        'Guide Student Reality Check complet (dortoirs, usages des directeurs, pièges CSC)',
        'Rappels automatiques par e-mail avant la clôture (30 jours, 7 jours et 48 heures avant) et export PDF / .ics',
      ],
      tier2Cta: 'Obtenir le Pass Saison 180 jours',
      upgradeCreditBadge: creditText => `Crédit Pack 1 Université appliqué à 100 % : −${creditText}`,
      upgradeDeltaCta: deltaText => `Passer au Pass Saison (différence ${deltaText})`,
      tier3Heading: 'Liste d’attente Relecture Humaine (Optionnel)',
      tier3SlotsRemaining: n => `${n} créneaux de relecture restants cette semaine`,
      tier3SkuPolish: 'Relecture Lettre / Projet de recherche / E-mail directeur (69–99 $)',
      tier3SkuDiagnosis: 'Diagnostic sprint candidature 1-à-1 (149–199 $)',
      tier3NoGuaranteeConsent: 'Je comprends que la relecture humaine apporte uniquement des conseils rédactionnels et stratégiques sans garantie d’admission.',
      tier3WaitlistCta: 'Rejoindre la liste d’attente',
      tier3WaitlistSuccess: 'Vous êtes inscrit sur la liste d’attente pour la relecture humaine. Nous vous écrirons dès qu’un créneau se libère.',
      close: 'Fermer',
    },
    realityCheck: {
      badgeLabel: 'Student Reality Check · Synthèse communauté',
      teaserHeading: 'Coût réel de la vie et du campus',
      livingCostLabel: 'Budget mensuel estimé',
      dormRealityLabel: 'Réalité des résidences universitaires',
      offCampusWarning: 'Forte demande hors campus : prévoyez un budget pour le loyer externe et la caution.',
      englishFriendlyLabel: 'Environnement anglophone en cours et sur le campus',
      watchOutLabel: 'Point de vigilance clé',
      tier2LockedHeading: 'Débloquer les fenêtres de réservation de dortoir, usages des directeurs et règles CSC',
      tier2LockedCta: 'Débloquer avec le Pass Saison (29 $)',
      dormWindowLabel: 'Fenêtre de réservation dortoir et caution',
      supervisorNormsLabel: 'Usages de prise de contact directeur et entretiens',
      scholarshipTrapLabel: 'Contrôle annuel et pièges de renouvellement de bourse',
      adminBottlenecksLabel: 'Démarches du premier mois (banque, SIM, JW202, visite médicale)',
      communitySourcesNote: (count, updatedAt) => `Synthèse de ${count} retours vérifiés d’étudiants et diplômés · Mis à jour le ${updatedAt} · Distinct des règles officielles.`,
    },
    playbook: {
      heading: 'Playbook de préparation Atlas AI',
      tabPs: 'Synthèse d’éligibilité',
      tabStudyPlan: 'Prérequis et pièces officielles',
      tabSupervisorEmail: 'Département et calendrier',
      generateCta: 'Générer la liste de contrôle',
      regenerating: 'Atlas AI prépare votre liste de contrôle…',
      exportPdfCta: 'Imprimer / Enregistrer en PDF',
      exportIcsCta: 'Exporter les échéances (.ics)',
      reminderToggleLabel: 'Envoyer des rappels par e-mail avant la clôture de cette session',
      reminderSaved: 'Préférence de rappel d’échéance enregistrée.',
      lockedHint: 'Débloquez le Pack 1 École (9,90 $) ou le Pass Saison (29 $) pour générer votre liste de contrôle et exporter en PDF / .ics.',
      disclaimer: 'Généré par Atlas AI à partir de votre profil et des critères officiels vérifiés. Référez-vous toujours aux avis officiels des universités.',
    },
    quotaErrors: {
      otpRequired: 'Vérifiez votre e-mail avec un code à 8 chiffres pour débloquer +2 évaluations gratuites (3 au total).',
      upgradeRequired: 'Vous avez utilisé vos 3 évaluations gratuites ou 4 messages gratuits. Passez au Pack 1 École ou au Pass Saison.',
      playbookSlotsFull: `Vous avez utilisé les ${TIER2_PLAYBOOK_SLOTS_LIMIT} sessions d’admission de votre pass saison.`,
      seasonEvalCapReached: `Vous avez atteint le plafond de ${TIER2_EVAL_CAP} évaluations approfondies pour ce Pass Saison de ${ENTITLEMENT_DURATION_DAYS} jours.`,
      clawbackSuspended: 'L’accès est suspendu suite à un remboursement ou litige de paiement. Commandez à nouveau ou contactez le support.',
    },
  },
  es: {
    inlineOtp: {
      title: 'Desbloquea +2 evaluaciones Atlas AI gratis',
      subtitle: 'Verifica tu correo con un código de 8 dígitos para evaluar hasta 3 convocatorias gratis y sincronizar tu lista.',
      emailLabel: 'Correo electrónico',
      sendCode: 'Enviar código de 8 dígitos',
      codeLabel: 'Código de 8 dígitos por correo',
      verifyAndContinue: 'Verificar y continuar',
      changeEmail: 'Usar otro correo',
      reminderOptInLabel: 'Enviarme recordatorios por correo antes del cierre de mis programas guardados',
      reminderOptInHint: 'Opcional — tu correo se guarda cifrado de forma segura solo si marcas esta casilla, con baja en un clic en cualquier momento.',
      invalidCode: 'El código de 8 dígitos no es válido o ha caducado. Solicita uno nuevo e inténtalo otra vez.',
      rateLimited: 'Demasiados intentos de verificación. Espera un momento antes de volver a intentarlo.',
      unavailable: 'El acceso por correo no está disponible temporalmente.',
      error: 'No se pudo completar la verificación ahora mismo. Inténtalo de nuevo.',
    },
    paywall: {
      heading: 'Playbook de solicitud directa y Pase de Temporada',
      subheading: 'Desbloquea evaluaciones profundas con Atlas AI, listas oficiales de requisitos, alertas de plazos y guías reales de estudiantes.',
      antiAgencyBanner: 'Kit de solicitud directa (Pase 29 $) frente a agencias de 100–1.500+ $: 0 % comisiones universitarias, 100 % fuentes oficiales.',
      tier1Title: 'Pack 1 Universidad',
      tier1Price: '9,90 $ / 69 ¥',
      tier1Period: `${ENTITLEMENT_DURATION_DAYS} días · 1 convocatoria de admisión`,
      tier1Features: [
        'Evaluaciones Atlas AI y chat de seguimiento ilimitados para 1 convocatoria',
        'Requisitos, documentos y calendario de la convocatoria elegida',
        'Paquete PDF listo para imprimir y calendario de plazos (.ics)',
        '100 % de crédito si más adelante actualizas al Pase de Temporada',
      ],
      tier1Cta: 'Desbloquear una convocatoria (9,90 $)',
      tier2Title: 'Pase de Temporada 180 días',
      tier2Price: '29,00 $ / 199 ¥',
      tier2PppNote: 'El ajuste por poder adquisitivo (14,90–19,00 $) se aplica automáticamente al pagar según tu país.',
      tier2Period: `Hasta ${TIER2_PLAYBOOK_SLOTS_LIMIT} convocatorias de admisión en ${ENTITLEMENT_DURATION_DAYS} días`,
      tier2Features: [
        'Cada programa y convocatoria cuenta por separado, incluso en la misma universidad. Las consultas de seguimiento sobre convocatorias desbloqueadas son ilimitadas.',
        `Hasta ${TIER2_EVAL_CAP} evaluaciones profundas con Atlas AI en toda tu selección`,
        'Lista estructurada de elegibilidad, verificación de requisitos y exportación de hitos',
        'Guía completa Student Reality Check (residencias, trato con tutores, renovación CSC)',
        'Recordatorios automáticos por correo antes del cierre (30 días, 7 días y 48 horas antes) y exportación en PDF / .ics',
      ],
      tier2Cta: 'Obtener Pase de Temporada 180 días',
      upgradeCreditBadge: creditText => `Crédito 100 % del Pack 1 aplicado: −${creditText}`,
      upgradeDeltaCta: deltaText => `Actualizar al Pase de Temporada (diferencia ${deltaText})`,
      tier3Heading: 'Lista de espera de Revisión Humana (Opcional)',
      tier3SlotsRemaining: n => `Quedan ${n} plazas disponibles esta semana`,
      tier3SkuPolish: 'Revisión de ensayo / propuesta / correo a supervisor (69–99 $)',
      tier3SkuDiagnosis: 'Diagnóstico sprint 1 a 1 de solicitud (149–199 $)',
      tier3NoGuaranteeConsent: 'Entiendo que la revisión humana ofrece solo orientación editorial y estratégica y no garantiza la admisión.',
      tier3WaitlistCta: 'Unirme a la lista de espera',
      tier3WaitlistSuccess: 'Ya estás en la lista de espera de revisión humana. Te avisaremos por correo cuando se abra una plaza.',
      close: 'Cerrar',
    },
    realityCheck: {
      badgeLabel: 'Student Reality Check · Resumen de comunidad',
      teaserHeading: 'Costo real de vida y campus',
      livingCostLabel: 'Gasto mensual estimado',
      dormRealityLabel: 'Realidad de residencias en campus',
      offCampusWarning: 'Alta demanda fuera del campus: contempla presupuesto para alquiler externo y fianza.',
      englishFriendlyLabel: 'Preparación de clases y campus en inglés',
      watchOutLabel: 'Aspecto clave a vigilar',
      tier2LockedHeading: 'Desbloquea ventanas de reserva de residencia, normas con tutores y renovación CSC',
      tier2LockedCta: 'Desbloquear con Pase de Temporada (29 $)',
      dormWindowLabel: 'Ventana de reserva de residencia y fianza',
      supervisorNormsLabel: 'Normas de contacto con supervisores y entrevistas',
      scholarshipTrapLabel: 'Evaluación anual y riesgos de renovación de beca',
      adminBottlenecksLabel: 'Trámites del primer mes (banco, SIM, JW202, examen médico)',
      communitySourcesNote: (count, updatedAt) => `Basado en ${count} testimonios verificados de estudiantes y egresados · Actualizado ${updatedAt} · Separado de las normas oficiales.`,
    },
    playbook: {
      heading: 'Playbook de preparación Atlas AI',
      tabPs: 'Resumen de elegibilidad',
      tabStudyPlan: 'Requisitos y documentos',
      tabSupervisorEmail: 'Facultad y cronograma',
      generateCta: 'Generar lista de requisitos',
      regenerating: 'El Agente IA Atlas está generando la lista…',
      exportPdfCta: 'Imprimir / Guardar PDF',
      exportIcsCta: 'Exportar plazos (.ics)',
      reminderToggleLabel: 'Enviar recordatorios por correo antes del cierre de esta convocatoria',
      reminderSaved: 'Preferencia de recordatorio actualizada.',
      lockedHint: 'Desbloquea el Pack 1 Universidad (9,90 $) o el Pase de Temporada (29 $) para generar listas de verificación y exportar PDF / .ics.',
      disclaimer: 'Generado por Atlas AI a partir de tu perfil y reglas oficiales verificadas. Consulta siempre los avisos oficiales de cada universidad.',
    },
    quotaErrors: {
      otpRequired: 'Verifica tu correo con un código de 8 dígitos para desbloquear +2 evaluaciones gratis (3 en total).',
      upgradeRequired: 'Has agotado tus 3 evaluaciones gratis o 4 mensajes de chat. Elige el Pack 1 Universidad o el Pase de Temporada.',
      playbookSlotsFull: `Ya has utilizado las ${TIER2_PLAYBOOK_SLOTS_LIMIT} convocatorias de tu pase de temporada.`,
      seasonEvalCapReached: `Has alcanzado el límite de ${TIER2_EVAL_CAP} evaluaciones profundas de este Pase de Temporada de ${ENTITLEMENT_DURATION_DAYS} días.`,
      clawbackSuspended: 'El acceso está pausado tras un reembolso o disputa de pago. Realiza un nuevo pedido o contacta con soporte.',
    },
  },
}

export function getBillingPlaybookCopy(locale: LaunchLocale): BillingPlaybookCopy {
  return copy[locale]
}
