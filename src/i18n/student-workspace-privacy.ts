import type { LaunchLocale } from './config'

type PrivacySection = {
  title: string
  paragraphs: string[]
  items?: string[]
}

const workspaceCopy: Record<LaunchLocale, PrivacySection> = {
  en: {
    title: 'Saved programs, workspace sync, and Atlas AI evaluation state',
    paragraphs: [
      'When you sign in with an 8-digit email code and enable sync, we store your shortlisted program IDs (favorites), confirmed study preferences, application checklist, added profile notes (sharedFacts), and Atlas AI evaluation/chat cache under an opaque account identifier. Your CV file stays in your browser and is never persisted by the sync store. Synced workspace records are retained for up to one year after your last sign-in or save.',
      'Signing in via email verification does not store your email address in our login cache. Your email address is stored only in AES-256-GCM encrypted form if you explicitly opt in (unchecked by default) to deadline reminders or complete a paid order that requires receipt and billing support.',
    ],
    items: [
      'Synced workspace fields: favorites, preferences, checklist, sharedFacts, and Atlas AI advisorCache.',
      'Deadline reminders (opt-in only): AES-256-GCM encrypted email with RFC 8058 one-click unsubscribe in every reminder email and via /api/student/reminders.',
      'Account deletion (DELETE /api/student/workspace): permanently deletes your Redis session, synced workspace data, encrypted email, and reminder subscriptions, signs out all devices, and pseudonymizes non-PII financial/tax order records retained for statutory accounting and chargeback defense.',
    ],
  },
  zh: {
    title: '收藏项目、工作台同步与 Atlas AI 评估状态',
    paragraphs: [
      '当你通过 8 位邮箱验证码登录并启用云端同步时，我们会在不透明账户标识下保存你收藏的项目编号（favorites）、已确认的选校偏好（preferences）、申请材料清单（checklist）、补充背景备注（sharedFacts）以及 Atlas AI 评估与追问缓存（advisorCache）。简历原文件仅在浏览器本地处理，不会存入同步库。云端工作台资料最多保留至你最后一次登录或保存后一年。',
      '仅使用邮箱验证码登录时，登录缓存不会保存你的邮箱地址。只有当你主动勾选（默认未勾选）接收截止日期提醒邮件，或完成需要收据与售后支持的付费订单时，邮箱才会以 AES-256-GCM 加密形式保存。',
    ],
    items: [
      '同步字段范围：收藏项目（favorites）、选校偏好（preferences）、申请清单（checklist）、补充背景备注（sharedFacts）与 Atlas AI 评估缓存（advisorCache）。',
      '截止提醒（默认关闭，仅主动授权后开启）：采用 AES-256-GCM 加密存储邮箱，每封提醒邮件及 /api/student/reminders 均支持符合 RFC 8058 标准的一键退订。',
      '账户删除（DELETE /api/student/workspace）：彻底清除你的会话、云端工作台数据、加密邮箱与提醒订阅，退出所有设备；同时仅对用于法定财税与拒付核查的无个人身份订单记录进行假名化保留。',
    ],
  },
  ru: {
    title: 'Избранные программы, синхронизация и кэш Atlas AI',
    paragraphs: [
      'При входе по 8-значному коду из письма и включении синхронизации мы храним под обезличенным идентификатором аккаунта выбранные программы (favorites), подтверждённые предпочтения (preferences), чек-лист документов (checklist), добавленные заметки профиля (sharedFacts) и кэш оценок Atlas AI (advisorCache). Файл резюме остаётся на вашем устройстве. Данные синхронизации хранятся до одного года после последнего входа или сохранения.',
      'Обычный вход по одноразовому коду не сохраняет ваш адрес электронной почты в кэше входа. Почта сохраняется в зашифрованном виде (AES-256-GCM) только при вашем явном согласии (флажок по умолчанию снят) на напоминания о дедлайнах либо при оплате заказа для квитанций и биллинговой поддержки.',
    ],
    items: [
      'Синхронизируемые поля: favorites, preferences, checklist, sharedFacts и кэш советника Atlas AI (advisorCache).',
      'Напоминания о дедлайнах (только по явному согласию): почта шифруется по AES-256-GCM, в каждом письме и через /api/student/reminders доступна отписка в 1 клик (RFC 8058).',
      'Удаление аккаунта (DELETE /api/student/workspace): полностью удаляет сеансы, данные рабочего пространства, зашифрованную почту и подписки на напоминания на всех устройствах, а неперсональные финансовые/налоговые записи о заказах псевдонимизируются.',
    ],
  },
  de: {
    title: 'Gemerkte Programme, Synchronisierung und Atlas AI-Status',
    paragraphs: [
      'Wenn du dich mit einem 8-stelligen E-Mail-Code anmeldest und die Synchronisierung nutzt, speichern wir unter einer pseudonymen Konto-ID deine gemerkten Programme (favorites), bestätigten Studienwünsche (preferences), deine Checkliste (checklist), ergänzte Profilhinweise (sharedFacts) sowie den Atlas AI-Bewertungs-Cache (advisorCache). Deine Lebenslauf-Datei bleibt lokal im Browser. Synchronisierte Daten werden bis zu einem Jahr nach der letzten Anmeldung oder Speicherung aufbewahrt.',
      'Bei der reinen Code-Anmeldung wird deine E-Mail-Adresse nicht im Login-Cache gespeichert. Eine Speicherung erfolgt ausschließlich AES-256-GCM-verschlüsselt, wenn du Frist-Erinnerungen aktiv per nicht vorausgewählter Einwilligung bestellst oder eine kostenpflichtige Bestellung für Belege und Support abschließt.',
    ],
    items: [
      'Synchronisierte Felder: favorites, preferences, checklist, sharedFacts und Atlas AI-Cache (advisorCache).',
      'Frist-Erinnerungen (nur Opt-in): AES-256-GCM-verschlüsselte E-Mail-Speicherung mit 1-Klick-Abmeldung nach RFC 8058 in jeder Nachricht und über /api/student/reminders.',
      'Kontolöschung (DELETE /api/student/workspace): löscht Sitzungen, synchronisierte Arbeitsbereichsdaten, verschlüsselte E-Mail und Erinnerungsabos dauerhaft, meldet alle Geräte ab und pseudonymisiert ausschließlich nicht personenbezogene Steuer- und Bestelldatensätze.',
    ],
  },
  fr: {
    title: 'Programmes enregistrés, synchronisation et cache Atlas AI',
    paragraphs: [
      'Lorsque vous vous connectez avec un code à 8 chiffres et activez la synchronisation, nous conservons sous un identifiant opaque vos programmes favoris (favorites), préférences confirmées (preferences), checklist de candidature (checklist), notes de profil ajoutées (sharedFacts) et le cache d’évaluations Atlas AI (advisorCache). Votre CV reste sur votre appareil. Les données synchronisées sont conservées jusqu’à un an après votre dernière connexion ou sauvegarde.',
      'La connexion par code ne stocke pas votre adresse e-mail dans le cache de connexion. Votre adresse e-mail n’est conservée sous forme chiffrée (AES-256-GCM) que si vous cochez explicitement l’option de rappels d’échéance (décochée par défaut) ou lors d’une commande payée pour les reçus et le suivi de facturation.',
    ],
    items: [
      'Champs synchronisés : favorites, preferences, checklist, sharedFacts et cache Atlas AI (advisorCache).',
      'Rappels d’échéance (consentement explicite uniquement) : adresse chiffrée en AES-256-GCM avec désinscription en 1 clic (RFC 8058) dans chaque e-mail et via /api/student/reminders.',
      'Suppression du compte (DELETE /api/student/workspace) : efface définitivement les sessions, les données de l’espace personnel, l’e-mail chiffré et les rappels sur tous les appareils, tout en pseudonymisant uniquement les enregistrements comptables et fiscaux non nominatifs.',
    ],
  },
  es: {
    title: 'Programas guardados, sincronización y caché de Atlas AI',
    paragraphs: [
      'Cuando inicias sesión con un código de 8 dígitos y activas la sincronización, guardamos bajo un identificador opaco tus programas favoritos (favorites), preferencias confirmadas (preferences), lista de verificación (checklist), notas de perfil añadidas (sharedFacts) y la caché de evaluaciones de Atlas AI (advisorCache). Tu archivo de CV permanece en tu dispositivo. Los datos sincronizados se conservan hasta un año desde tu último acceso o guardado.',
      'El inicio de sesión mediante código no guarda tu correo en la caché de acceso. Tu correo solo se almacena cifrado con AES-256-GCM si marcas explícitamente (desmarcado por defecto) los recordatorios de plazos o completas un pedido de pago que requiera recibo y soporte de facturación.',
    ],
    items: [
      'Campos sincronizados: favorites, preferences, checklist, sharedFacts y caché de Atlas AI (advisorCache).',
      'Recordatorios de plazos (solo con consentimiento explícito): correo cifrado con AES-256-GCM y baja en 1 clic conforme a RFC 8058 en cada mensaje y en /api/student/reminders.',
      'Eliminación de cuenta (DELETE /api/student/workspace): elimina de forma permanente sesiones, datos sincronizados, correo cifrado y suscripciones a recordatorios, cierra sesión en todos los dispositivos y seudonimiza únicamente los registros fiscales y contables sin PII.',
    ],
  },
}

const billingReminderCopy: Record<LaunchLocale, PrivacySection> = {
  en: {
    title: 'Paid toolkit orders, encrypted receipts, and GDPR erasure',
    paragraphs: [
      'Optional paid toolkit passes are processed via our Merchant of Record payment provider. We bind entitlements to your opaque account subject and only store encrypted email (AES-256-GCM) when required for receipts, billing support, or opt-in deadline reminders.',
      'You can unsubscribe from deadline emails anytime with one click (RFC 8058) or delete your entire account from your workspace, which purges personal identifiers and reminder records while pseudonymizing non-PII tax and order ledger entries.',
    ],
  },
  zh: {
    title: '付费工具包订单、加密收据与 GDPR 删除权利',
    paragraphs: [
      '可选的付费申请工具包由合作 Merchant of Record 支付服务商处理。权益绑定至不透明账户主体；仅在开具收据、售后核查或你主动订阅截止提醒时，才以 AES-256-GCM 加密保存邮箱。',
      '你可随时通过邮件内或接口的一键退订（RFC 8058）取消截止提醒，或在工作台执行账户删除：系统会立即清除个人识别信息与提醒订阅，仅对不含个人身份的税务及订单流水记录作假名化处理。',
    ],
  },
  ru: {
    title: 'Платные пакеты, зашифрованные квитанции и удаление по GDPR',
    paragraphs: [
      'Опциональные платные пакеты обрабатываются через уполномоченного платёжного провайдера (Merchant of Record). Доступ привязывается к обезличенному идентификатору аккаунта, а почта шифруется по AES-256-GCM только для квитанций, поддержки оплаты или добровольных напоминаний.',
      'Вы можете в любой момент отписаться от напоминаний в 1 клик (RFC 8058) или полностью удалить аккаунт: персональные данные и подписки будут стёрты, а неперсональные налоговые и платёжные записи — псевдонимизированы.',
    ],
  },
  de: {
    title: 'Kostenpflichtige Pakete, verschlüsselte Belege und DSGVO-Löschung',
    paragraphs: [
      'Optionale kostenpflichtige Toolkit-Pässe werden über unseren Merchant-of-Record-Zahlungsanbieter abgewickelt. Berechtigungen werden an deine pseudonyme Konto-ID gebunden; E-Mail-Adressen werden nur für Belege, Zahlungssupport oder aktiv bestellte Frist-Erinnerungen AES-256-GCM-verschlüsselt gespeichert.',
      'Frist-Erinnerungen lassen sich jederzeit mit einem Klick (RFC 8058) abbestellen. Beim Löschen deines Kontos werden personenbezogene Daten und Erinnerungsabos entfernt, während steuer- und zahlungsrelevante Buchungseinträge ohne Personenbezug pseudonymisiert werden.',
    ],
  },
  fr: {
    title: 'Commandes payantes, reçus chiffrés et effacement RGPD',
    paragraphs: [
      'Les packs payants optionnels sont traités par notre prestataire Merchant of Record. Les droits d’accès sont liés à votre identifiant opaque ; votre e-mail n’est conservé chiffré (AES-256-GCM) que pour les reçus, le support de facturation ou les rappels activés volontairement.',
      'Vous pouvez vous désinscrire des rappels en 1 clic (RFC 8058) à tout moment ou supprimer votre compte depuis l’espace personnel : les données personnelles et rappels sont supprimés tandis que les écritures fiscales et comptables non nominatives sont pseudonymisées.',
    ],
  },
  es: {
    title: 'Pedidos de pago, recibos cifrados y supresión RGPD',
    paragraphs: [
      'Los pases de pago opcionales se procesan mediante nuestro proveedor Merchant of Record. Los derechos de acceso se vinculan a tu identificador opaco de cuenta y el correo solo se guarda cifrado (AES-256-GCM) para recibos, soporte de cobro o recordatorios autorizados.',
      'Puedes darte de baja de los recordatorios en 1 clic (RFC 8058) en cualquier momento o eliminar tu cuenta: se borrarán los datos personales y suscripciones a avisos, y se seudonimizarán únicamente los registros fiscales y contables sin PII.',
    ],
  },
}

export function studentWorkspacePrivacy(locale: LaunchLocale): PrivacySection {
  return workspaceCopy[locale] ?? workspaceCopy.en
}

export function studentBillingAndReminderPrivacy(locale: LaunchLocale): PrivacySection {
  return billingReminderCopy[locale] ?? billingReminderCopy.en
}
