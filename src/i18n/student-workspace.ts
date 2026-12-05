import type { LaunchLocale } from './config'

const copy = {
  en: ['Sync my shortlist', 'Your saved programs and confirmed study preferences can follow you to another device. Your CV stays on this device.', 'Sync is currently unavailable. You can still save programs on this device.', 'Email address', 'Send sign-in code', 'Enter the eight-digit code we emailed you.', 'Email code', 'Sign in', 'Use a different address', 'Save this device’s shortlist and preferences', 'Restore from the cloud', 'Clear cloud data', 'Delete sync account', 'Sign out', 'Your shortlist and preferences are saved.', 'Cloud preferences loaded and saved programs merged with this device.', 'Cloud data cleared. This device still has its local saves.', 'Sync account deleted and signed out on every device.', 'The code is invalid or expired.', 'Too many attempts. Try again later.', 'Another device updated this shortlist. We loaded the latest cloud revision. Restore it here before saving your changes.', 'Unable to sync right now. Try again.', 'Confirm', 'Cancel', 'Clear cloud preferences and saved programs?', 'Delete your sync data and sign out all devices?'],
  zh: ['同步我的选校清单', '在另一台设备继续查看收藏和已确认的选校偏好。简历文件由本机保管。', '同步暂时不可用。仍可在本机收藏项目。', '邮箱地址', '发送登录验证码', '请输入邮件中的八位验证码。', '邮箱验证码', '登录', '换一个邮箱', '保存本机的清单和偏好', '恢复云端清单和偏好', '清空云端资料', '删除同步账户', '退出登录', '清单和偏好已保存。', '已恢复云端偏好，并将云端收藏合并到本机。', '已清空云端资料。本机收藏仍可查看。', '同步账户已删除，所有设备已退出。', '验证码无效或已过期。', '操作次数过多，请稍后再试。', '另一台设备更新了清单。已读取最新云端版本，请先恢复再保存你的修改。', '暂时无法同步，请重试。', '确认', '取消', '清空云端收藏和偏好？', '删除同步资料，并退出所有设备？'],
  ru: ['Синхронизация списка', 'Сохранённые программы и подтверждённые предпочтения доступны на другом устройстве. Файл резюме остаётся на этом устройстве.', 'Синхронизация недоступна. Программы можно сохранять на этом устройстве.', 'Электронная почта', 'Отправить код', 'Введите восьмизначный код из письма.', 'Код из письма', 'Войти', 'Другой адрес', 'Сохранить список и предпочтения этого устройства', 'Восстановить из облака', 'Очистить данные в облаке', 'Удалить аккаунт', 'Выйти', 'Список и предпочтения сохранены.', 'Предпочтения загружены, списки объединены.', 'Данные в облаке удалены. Локальный список доступен.', 'Аккаунт удалён, выполнен выход на всех устройствах.', 'Код неверен или истёк.', 'Слишком много попыток. Попробуйте позже.', 'Список изменён на другом устройстве. Восстановите последнюю версию перед сохранением.', 'Синхронизация не удалась. Повторите попытку.', 'Подтвердить', 'Отмена', 'Очистить облачные предпочтения и список?', 'Удалить данные синхронизации и выйти на всех устройствах?'],
  de: ['Merkliste synchronisieren', 'Gespeicherte Programme und bestätigte Studienwünsche sind auf anderen Geräten verfügbar. Ihr Lebenslauf bleibt auf diesem Gerät.', 'Die Synchronisierung ist gerade nicht verfügbar. Sie können Programme lokal speichern.', 'E-Mail-Adresse', 'Anmeldecode senden', 'Geben Sie den achtstelligen Code aus der E-Mail ein.', 'E-Mail-Code', 'Anmelden', 'Andere Adresse nutzen', 'Lokale Merkliste und Wünsche speichern', 'Aus der Cloud wiederherstellen', 'Cloud-Daten leeren', 'Konto löschen', 'Abmelden', 'Merkliste und Wünsche gespeichert.', 'Wünsche geladen und Merklisten zusammengeführt.', 'Cloud-Daten gelöscht. Lokale Einträge sind verfügbar.', 'Konto gelöscht und alle Geräte abgemeldet.', 'Der Code ist ungültig oder abgelaufen.', 'Zu viele Versuche. Bitte später erneut versuchen.', 'Ein anderes Gerät hat die Liste geändert. Stellen Sie vor dem Speichern die neue Version wieder her.', 'Synchronisierung fehlgeschlagen. Bitte erneut versuchen.', 'Bestätigen', 'Abbrechen', 'Cloud-Merkliste und Wünsche löschen?', 'Synchronisierungsdaten löschen und alle Geräte abmelden?'],
  fr: ['Synchroniser ma sélection', 'Retrouvez les programmes et préférences confirmées sur un autre appareil. Votre CV reste sur cet appareil.', 'La synchronisation est indisponible. Vous pouvez enregistrer vos favoris sur cet appareil.', 'Adresse e-mail', 'Envoyer le code de connexion', 'Saisissez le code à huit chiffres reçu par e-mail.', 'Code reçu par e-mail', 'Se connecter', 'Utiliser une autre adresse', 'Enregistrer la sélection et les préférences de cet appareil', 'Restaurer depuis le cloud', 'Effacer les données du cloud', 'Supprimer le compte', 'Se déconnecter', 'Sélection et préférences enregistrées.', 'Préférences restaurées et sélections fusionnées.', 'Données du cloud effacées. Les favoris locaux restent disponibles.', 'Compte supprimé et tous les appareils déconnectés.', 'Le code est invalide ou expiré.', 'Trop de tentatives. Réessayez plus tard.', 'Un autre appareil a modifié la sélection. Restaurez la dernière version avant d’enregistrer.', 'Synchronisation impossible. Réessayez.', 'Confirmer', 'Annuler', 'Effacer la sélection et les préférences du cloud ?', 'Effacer les données de synchronisation et déconnecter tous les appareils ?'],
  es: ['Sincronizar mi selección', 'Accede a los programas guardados y a tus preferencias confirmadas desde otro dispositivo. Tu CV se queda en este dispositivo.', 'La sincronización no está disponible. Puedes guardar programas en este dispositivo.', 'Correo electrónico', 'Enviar código', 'Introduzca el código de ocho dígitos recibido por correo.', 'Código de correo', 'Iniciar sesión', 'Usar otro correo', 'Guardar selección y preferencias de este dispositivo', 'Restaurar desde la nube', 'Borrar datos de la nube', 'Eliminar cuenta', 'Cerrar sesión', 'Selección y preferencias guardadas.', 'Preferencias restauradas y selecciones combinadas.', 'Datos de la nube borrados. Se mantienen los favoritos locales.', 'Cuenta eliminada y sesión cerrada en todos los dispositivos.', 'El código no es válido o ha caducado.', 'Demasiados intentos. Inténtalo más tarde.', 'Otro dispositivo ha actualizado la selección. Restaura la última versión antes de guardar.', 'No se pudo sincronizar. Inténtalo de nuevo.', 'Confirmar', 'Cancelar', '¿Borrar la selección y preferencias de la nube?', '¿Borrar datos de sincronización y cerrar todas las sesiones?'],
} as const satisfies Record<LaunchLocale, readonly string[]>

export function studentWorkspaceCopy(locale: LaunchLocale) {
  const capacity = {
    en: 'The first {limit} saved programs can sync. All saved programs are available on this device.',
    zh: '前 {limit} 个收藏可同步，全部收藏仍可在本机查看。',
    ru: 'Синхронизируются первые {limit} программ. Весь список доступен на этом устройстве.',
    de: 'Die ersten {limit} Programme können synchronisiert werden. Alle Einträge bleiben lokal verfügbar.',
    fr: 'Les {limit} premiers programmes peuvent être synchronisés. Toute la sélection reste accessible sur cet appareil.',
    es: 'Se sincronizan los primeros {limit} programas. Puedes ver todos los favoritos en este dispositivo.',
  }[locale]
  const restoreFirst = {
    en: 'Restore your saved cloud list before saving changes from this device.',
    zh: '先恢复云端清单，再保存本机的修改。',
    ru: 'Перед сохранением изменений восстановите список из облака.',
    de: 'Stellen Sie vor dem Speichern die Liste aus der Cloud wieder her.',
    fr: 'Restaurez votre sélection du cloud avant d’enregistrer les modifications.',
    es: 'Restaura tu selección de la nube antes de guardar los cambios.',
  }[locale]
  const reminderOptInLabel = {
    en: 'Optional: Email me deadline reminders (T-30d / T-7d / T-48h) for my shortlisted cycles',
    zh: '可选：向我发送已选招生批次的截止提醒邮件（T-30天 / T-7天 / T-48小时）',
    ru: 'Необязательно: присылать напоминания о дедлайнах (T-30д / T-7д / T-48ч) по выбранным программам',
    de: 'Optional: Frist-Erinnerungen (T-30d / T-7d / T-48h) für gemerkte Runden per E-Mail erhalten',
    fr: 'Facultatif : m’envoyer des rappels d’échéance (J-30 / J-7 / H-48) pour mes sessions sélectionnées',
    es: 'Opcional: enviarme recordatorios de plazo (T-30d / T-7d / T-48h) para mis convocatorias guardadas',
  }[locale]
  const reminderUnsubscribeNotice = {
    en: 'Reminders are off by default. Your email is stored encrypted (AES-256-GCM) only if you opt in or complete a paid order, with 1-click unsubscribe in every email.',
    zh: '截止提醒默认关闭。仅在你主动勾选或完成付费订单时以 AES-256-GCM 加密保存邮箱，每封邮件均支持一键退订。',
    ru: 'Напоминания отключены по умолчанию. Почта хранится в зашифрованном виде (AES-256-GCM) только при согласии или оплате заказа, с отпиской в 1 клик в каждом письме.',
    de: 'Erinnerungen sind standardmäßig deaktiviert. Ihre E-Mail wird nur bei aktiver Einwilligung oder bezahlter Bestellung verschlüsselt (AES-256-GCM) gespeichert – mit 1-Klick-Abmeldung in jeder Mail.',
    fr: 'Les rappels sont désactivés par défaut. Votre e-mail est stocké chiffré (AES-256-GCM) uniquement sur inscription volontaire ou commande payée, avec désinscription en 1 clic.',
    es: 'Los recordatorios están desactivados por defecto. Tu correo se guarda cifrado (AES-256-GCM) solo si aceptas o completas un pago, con baja en 1 clic en cada mensaje.',
  }[locale]
  const tierBadges = {
    en: { otpFree: 'Free OTP', tier1Single: 'Single-School Pack', tier2Season: '180-Day Season Pass' },
    zh: { otpFree: '免费邮箱验证版', tier1Single: '单校精装包', tier2Season: '180 天申请季通行证' },
    ru: { otpFree: 'Бесплатный OTP', tier1Single: 'Пакет на 1 вуз', tier2Season: 'Сезонный абонемент (180 дн.)' },
    de: { otpFree: 'Kostenlos (OTP)', tier1Single: 'Einzelhochschul-Paket', tier2Season: '180-Tage Season Pass' },
    fr: { otpFree: 'Gratuit (OTP)', tier1Single: 'Pack 1 Université', tier2Season: 'Pass Saison 180 jours' },
    es: { otpFree: 'Gratis (OTP)', tier1Single: 'Pack 1 Universidad', tier2Season: 'Pase de Temporada 180 días' },
  }[locale]
  const privacySyncNote = {
    en: 'Sync covers your favorites, confirmed study preferences, application checklist, added profile notes (sharedFacts), and Atlas AI advisor cache. Deleting your account purges all PII and reminder subscriptions while pseudonymizing non-PII billing/tax ledger IDs.',
    zh: '云端同步涵盖收藏项目、已确认选校偏好、申请材料清单、补充背景备注及 Atlas AI 评估缓存。删除账户会彻底清除个人识别信息与提醒订阅，仅对不含个人身份的财务/税务订单流水做假名化保留。',
    ru: 'Синхронизация охватывает избранные программы, подтверждённые предпочтения, чек-лист документов, заметки профиля и кэш оценок Atlas AI. Удаление аккаунта полностью стирает персональные данные и подписки, псевдонимизируя только обезличенные платёжные записи.',
    de: 'Die Synchronisierung umfasst gemerkte Programme, bestätigte Studienwünsche, Ihre Checkliste, Profilhinweise und den Atlas-AI-Berater-Cache. Beim Löschen des Kontos werden alle personenbezogenen Daten und Erinnerungen entfernt; steuerlich relevante Bestell-IDs werden pseudonymisiert.',
    fr: 'La synchronisation couvre vos favoris, préférences confirmées, checklist de candidature, notes de profil ajoutées et cache Atlas AI. La suppression du compte efface toutes vos données personnelles et rappels tout en pseudonymisant les références comptables non nominatives.',
    es: 'La sincronización incluye tus favoritos, preferencias confirmadas, checklist de solicitud, notas de perfil añadidas y caché del asesor Atlas AI. Al eliminar tu cuenta se borran todos los datos personales y recordatorios, y se seudonimizan únicamente los registros contables sin PII.',
  }[locale]
  const [
    title, explanation, unavailable, email, send, codePrompt, code, signIn, changeEmail, save, restore, clear, remove,
    signOut, saved, restored, cleared, removed, invalidCode, limits, conflict, error, confirm, cancel, confirmClear, confirmDelete,
  ] = copy[locale]
  return {
    title, explanation, unavailable, email, send, codePrompt, code, signIn, changeEmail, save, restore, clear, remove,
    signOut, saved, restored, cleared, removed, invalidCode, limits, conflict, error, confirm, cancel, confirmClear, confirmDelete, capacity, restoreFirst,
    reminderOptInLabel, reminderUnsubscribeNotice, tierBadges, privacySyncNote,
  }
}
