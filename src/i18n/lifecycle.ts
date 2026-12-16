import type { PublicLocale } from './config'

export type LifecycleCopy = {
  universityScopedScholarship: string
  sourceDeclaredBadge: string
  degreePendingVerification: string
  partialPaginationLabel: string
  needsRefreshBadge: string
  needsRefreshNoticeTitle: string
  needsRefreshNoticeBody: string
  archivedBannerTitle: string
  archivedBannerBody: string
  archivedAlternativesHeading: string
  archivedAlternativesEmpty: string
  cycleClosedBannerTitle: string
  cycleClosedBannerBody: string
  cycleClosedPriorCycleLabel: string
  cycleClosedNotifyTitle: string
  cycleClosedNotifyDescription: string
  cycleClosedNotifyCta: string
  intakeSpring: string
  intakeAutumn: string
  intakeOther: string
  sourceOpen: string
  sourceClosed: string
  sourceNotAnnounced: string
}

const lifecycleCopyByLocale: Record<PublicLocale, LifecycleCopy> = {
  en: {
    universityScopedScholarship: 'University-scoped scholarship — verify program eligibility',
    sourceDeclaredBadge: 'Source-declared · Verify on official site',
    degreePendingVerification: 'Degree pending verification',
    partialPaginationLabel: 'Partial-evidence program pages',
    needsRefreshBadge: 'Needs refresh',
    needsRefreshNoticeTitle: 'Needs refresh · Prior-cycle reference',
    needsRefreshNoticeBody: 'Last verified on {date}. Official details may have changed for the upcoming intake — confirm tuition, requirements, and deadlines on the university website.',
    archivedBannerTitle: 'Archived / Discontinued Program',
    archivedBannerBody: 'This program has been archived or discontinued and is no longer included in active catalog search. Review the active alternatives below or confirm directly with the university.',
    archivedAlternativesHeading: '3 active alternatives',
    archivedAlternativesEmpty: 'No active alternative programs are currently matched in the catalog.',
    cycleClosedBannerTitle: 'Current cycle closed · Prior-cycle reference',
    cycleClosedBannerBody: 'Applications for this cycle are closed or currently paused. Tuition and dates below are shown as prior-cycle reference while you prepare for the next cycle.',
    cycleClosedPriorCycleLabel: 'Prior-cycle reference',
    cycleClosedNotifyTitle: 'Notify me when next cycle opens',
    cycleClosedNotifyDescription: 'Leave your email and we will notify you as soon as the university publishes the next application window.',
    cycleClosedNotifyCta: 'Notify me when next cycle opens',
    intakeSpring: 'Spring intake',
    intakeAutumn: 'Autumn intake',
    intakeOther: 'Other intake',
    sourceOpen: 'Open (source-declared)',
    sourceClosed: 'Closed (source-declared)',
    sourceNotAnnounced: 'Not announced',
  },
  zh: {
    universityScopedScholarship: '所属高校有适用奖学金，请核实具体专业资格',
    sourceDeclaredBadge: '来源声明·待官网核验',
    degreePendingVerification: '学位待核实',
    partialPaginationLabel: '待核验项目分页',
    needsRefreshBadge: 'Needs refresh · 待更新',
    needsRefreshNoticeTitle: '待更新 · 上一周期参考信息',
    needsRefreshNoticeBody: '最近核验于 {date}。新一轮招生细则可能已有变化，申请前请前往高校官网核实最新学费、条件与截止日期。',
    archivedBannerTitle: '该项目已归档 / 停招',
    archivedBannerBody: '该项目已归档或停止招生，不再出现在常规检索结果中。请参考下方推荐的在招替代项目，或向高校官网确认。',
    archivedAlternativesHeading: '3 个在招替代项目推荐',
    archivedAlternativesEmpty: '当前目录暂无匹配的在招替代项目。',
    cycleClosedBannerTitle: '当前招生周期已关闭 / 暂停 · 往期参考',
    cycleClosedBannerBody: '当前轮次已截止或暂停招生。以下学费与时间节点仅供下一轮申请参考，您可订阅下轮开放提醒。',
    cycleClosedPriorCycleLabel: '往期周期参考',
    cycleClosedNotifyTitle: '下轮开放时通知我',
    cycleClosedNotifyDescription: '留下邮箱，高校官网发布下一周期开放时间与招生简章时第一时间邮件通知您。',
    cycleClosedNotifyCta: '下轮开放时通知我',
    intakeSpring: '春季入学',
    intakeAutumn: '秋季入学',
    intakeOther: '其他入学季',
    sourceOpen: '来源声明可申',
    sourceClosed: '来源声明已截止',
    sourceNotAnnounced: '来源未公布',
  },
  ru: {
    universityScopedScholarship: 'Стипендия вуза — уточните право для программы',
    sourceDeclaredBadge: 'По данным источника · проверьте на сайте вуза',
    degreePendingVerification: 'Степень требует подтверждения',
    partialPaginationLabel: 'Страницы программ с неполными данными',
    needsRefreshBadge: 'Требует обновления',
    needsRefreshNoticeTitle: 'Требует обновления · данные прошлого цикла',
    needsRefreshNoticeBody: 'Последняя проверка: {date}. Условия следующего набора могли измениться — сверьтесь с официальным сайтом университета.',
    archivedBannerTitle: 'Программа архивирована / закрыта',
    archivedBannerBody: 'Эта программа перенесена в архив или закрыта и больше не участвует в основном поиске. Посмотрите активные альтернативы ниже.',
    archivedAlternativesHeading: '3 активные альтернативы',
    archivedAlternativesEmpty: 'Активные альтернативные программы пока не найдены.',
    cycleClosedBannerTitle: 'Текущий набор закрыт · данные прошлого цикла',
    cycleClosedBannerBody: 'Приём по этому набору закрыт или приостановлен. Даты и стоимость приведены как ориентир прошлого цикла.',
    cycleClosedPriorCycleLabel: 'Данные прошлого цикла',
    cycleClosedNotifyTitle: 'Уведомить об открытии следующего набора',
    cycleClosedNotifyDescription: 'Оставьте email, чтобы получить уведомление сразу после публикации дат следующего набора.',
    cycleClosedNotifyCta: 'Уведомить об открытии следующего набора',
    intakeSpring: 'Весенний набор',
    intakeAutumn: 'Осенний набор',
    intakeOther: 'Другой набор',
    sourceOpen: 'Открыто (по данным источника)',
    sourceClosed: 'Закрыто (по данным источника)',
    sourceNotAnnounced: 'Не объявлено',
  },
  de: {
    universityScopedScholarship: 'Hochschulstipendium verfügbar – Eignung für Studiengang prüfen',
    sourceDeclaredBadge: 'Quellenangabe · Auf Hochschulwebsite prüfen',
    degreePendingVerification: 'Abschluss wird noch geprüft',
    partialPaginationLabel: 'Seiten mit Teilnachweis',
    needsRefreshBadge: 'Aktualisierung nötig',
    needsRefreshNoticeTitle: 'Aktualisierung nötig · Referenz aus vorherigem Zyklus',
    needsRefreshNoticeBody: 'Zuletzt geprüft am {date}. Die offiziellen Angaben für den nächsten Durchgang können sich geändert haben – bitte auf der Hochschulwebsite bestätigen.',
    archivedBannerTitle: 'Archivierter / eingestellter Studiengang',
    archivedBannerBody: 'Dieses Programm wurde archiviert oder eingestellt und erscheint nicht mehr in der regulären Suche. Unten finden Sie aktive Alternativen.',
    archivedAlternativesHeading: '3 aktive Alternativen',
    archivedAlternativesEmpty: 'Derzeit sind keine aktiven Alternativen im Katalog hinterlegt.',
    cycleClosedBannerTitle: 'Aktuelle Runde geschlossen · Referenzdaten',
    cycleClosedBannerBody: 'Die Bewerbung für diesen Durchgang ist geschlossen oder pausiert. Gebühren und Termine dienen als Referenz bis zur nächsten Ausschreibung.',
    cycleClosedPriorCycleLabel: 'Vorheriger Zyklus (Referenz)',
    cycleClosedNotifyTitle: 'Benachrichtigen, wenn die nächste Runde öffnet',
    cycleClosedNotifyDescription: 'Hinterlassen Sie Ihre E-Mail-Adresse, um bei Veröffentlichung neuer Bewerbungsfristen informiert zu werden.',
    cycleClosedNotifyCta: 'Benachrichtigen, wenn die nächste Runde öffnet',
    intakeSpring: 'Frühjahrsaufnahme',
    intakeAutumn: 'Herbstaufnahme',
    intakeOther: 'Andere Aufnahme',
    sourceOpen: 'Offen (laut Quelle)',
    sourceClosed: 'Geschlossen (laut Quelle)',
    sourceNotAnnounced: 'Nicht angekündigt',
  },
  fr: {
    universityScopedScholarship: 'Bourse d’université disponible — vérifiez l’éligibilité du programme',
    sourceDeclaredBadge: 'Déclaré par la source · À vérifier sur le site officiel',
    degreePendingVerification: 'Diplôme en attente de vérification',
    partialPaginationLabel: 'Pages des programmes à informations partielles',
    needsRefreshBadge: 'Actualisation requise',
    needsRefreshNoticeTitle: 'Actualisation requise · Référence du cycle précédent',
    needsRefreshNoticeBody: 'Dernière vérification le {date}. Les modalités de la prochaine session ont pu évoluer — confirmez sur le site officiel de l’université.',
    archivedBannerTitle: 'Programme archivé / interrompu',
    archivedBannerBody: 'Ce programme est archivé ou interrompu et n’apparaît plus dans la recherche active. Consultez les alternatives actives ci-dessous.',
    archivedAlternativesHeading: '3 alternatives actives',
    archivedAlternativesEmpty: 'Aucune alternative active correspondante n’est disponible pour le moment.',
    cycleClosedBannerTitle: 'Session actuelle close · Référence du cycle précédent',
    cycleClosedBannerBody: 'Les candidatures pour cette session sont closes ou suspendues. Les montants et dates ci-dessous servent de référence en attendant la prochaine ouverture.',
    cycleClosedPriorCycleLabel: 'Référence du cycle précédent',
    cycleClosedNotifyTitle: 'Me prévenir à l’ouverture de la prochaine session',
    cycleClosedNotifyDescription: 'Laissez votre e-mail pour être averti dès la publication des prochaines dates officielles.',
    cycleClosedNotifyCta: 'Me prévenir à l’ouverture de la prochaine session',
    intakeSpring: 'Rentrée de printemps',
    intakeAutumn: 'Rentrée d’automne',
    intakeOther: 'Autre rentrée',
    sourceOpen: 'Ouvert (selon la source)',
    sourceClosed: 'Clos (selon la source)',
    sourceNotAnnounced: 'Non annoncé',
  },
  es: {
    universityScopedScholarship: 'Beca universitaria disponible: verifica la elegibilidad del programa',
    sourceDeclaredBadge: 'Declarado por la fuente · Verificar en el sitio oficial',
    degreePendingVerification: 'Título pendiente de verificación',
    partialPaginationLabel: 'Paginación de programas con evidencia parcial',
    needsRefreshBadge: 'Requiere actualización',
    needsRefreshNoticeTitle: 'Requiere actualización · Referencia del ciclo anterior',
    needsRefreshNoticeBody: 'Última verificación: {date}. Los requisitos o plazos pueden haber cambiado para la próxima convocatoria; confírmalo en el sitio oficial.',
    archivedBannerTitle: 'Programa archivado / discontinuado',
    archivedBannerBody: 'Este programa ha sido archivado o discontinuado y ya no aparece en la búsqueda activa. Revisa las alternativas activas a continuación.',
    archivedAlternativesHeading: '3 alternativas activas',
    archivedAlternativesEmpty: 'No hay alternativas activas disponibles en este momento.',
    cycleClosedBannerTitle: 'Convocatoria actual cerrada · Referencia anterior',
    cycleClosedBannerBody: 'Las solicitudes para este ciclo están cerradas o en pausa. La matrícula y fechas mostradas sirven como referencia para la próxima apertura.',
    cycleClosedPriorCycleLabel: 'Referencia del ciclo anterior',
    cycleClosedNotifyTitle: 'Avísame cuando abra el próximo ciclo',
    cycleClosedNotifyDescription: 'Deja tu correo para recibir un aviso en cuanto la universidad publique las fechas de la próxima convocatoria.',
    cycleClosedNotifyCta: 'Avísame cuando abra el próximo ciclo',
    intakeSpring: 'Convocatoria de primavera',
    intakeAutumn: 'Convocatoria de otoño',
    intakeOther: 'Otra convocatoria',
    sourceOpen: 'Abierto (según fuente)',
    sourceClosed: 'Cerrado (según fuente)',
    sourceNotAnnounced: 'No anunciado',
  },
}

export function getLifecycleCopy(locale: PublicLocale): LifecycleCopy {
  return lifecycleCopyByLocale[locale] ?? lifecycleCopyByLocale.en
}

export function formatNeedsRefreshNotice(locale: PublicLocale, formattedDate: string): string {
  return getLifecycleCopy(locale).needsRefreshNoticeBody.replace('{date}', formattedDate)
}
