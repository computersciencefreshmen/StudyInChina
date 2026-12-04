import type { LaunchLocale } from './config'

const copy = {
  en: {
    title: 'Saved programs and preferences',
    paragraphs: [
      'If you enable sync, we store your selected program IDs and confirmed study preferences with your account. Our email provider sends a sign-in code. The service keeps the synced information for up to one year after your last sign-in or save.',
      'You can clear the synced information or delete your account from the match page. Deleting an account signs it out on all devices. Use device controls to clear copies you saved on that device.',
    ],
  },
  zh: {
    title: '收藏和选校偏好',
    paragraphs: [
      '你启用同步后，我们将所选项目的编号和你确认的选校偏好保存在账户中。邮件服务用于发送登录验证码。同步资料最多保留到你最后一次登录或保存后一年。',
      '你可以在匹配页清除云端资料或删除账户。删除账户会退出所有设备。你可在各设备上清除该设备保存的副本。',
    ],
  },
  ru: {
    title: 'Сохранённые программы и предпочтения',
    paragraphs: [
      'Если вы включите синхронизацию, мы свяжем выбранные программы и подтверждённые предпочтения с вашим аккаунтом. Почтовый сервис отправит код входа. Данные синхронизации хранятся до года после последнего входа или сохранения.',
      'Очистить синхронизированные данные или удалить аккаунт можно на странице подбора. Удаление аккаунта завершает сеансы на всех устройствах. Копии на устройстве удаляются отдельно.',
    ],
  },
  de: {
    title: 'Gespeicherte Programme und Studienwünsche',
    paragraphs: [
      'Wenn du die Synchronisierung aktivierst, speichern wir die ausgewählten Programm-IDs und bestätigten Studienwünsche in deinem Konto. Unser E-Mail-Dienst versendet den Anmeldecode. Die synchronisierten Daten bleiben bis zu einem Jahr nach der letzten Anmeldung oder Speicherung verfügbar.',
      'Auf der Seite zur Programmsuche kannst du die synchronisierten Daten löschen oder dein Konto entfernen. Durch die Kontolöschung werden alle Geräte abgemeldet. Auf Geräten gespeicherte Kopien kannst du dort einzeln löschen.',
    ],
  },
  fr: {
    title: 'Programmes enregistrés et préférences',
    paragraphs: [
      'Si vous activez la synchronisation, nous conservons les identifiants des programmes choisis et vos préférences confirmées dans votre compte. Notre prestataire de messagerie envoie un code de connexion. Les données synchronisées sont conservées jusqu’à un an après votre dernière connexion ou sauvegarde.',
      'Vous pouvez effacer ces données ou supprimer votre compte depuis la page de recherche personnalisée. La suppression du compte déconnecte tous les appareils. Les copies conservées sur un appareil peuvent être effacées sur celui-ci.',
    ],
  },
  es: {
    title: 'Programas guardados y preferencias',
    paragraphs: [
      'Si activas la sincronización, guardamos en tu cuenta los identificadores de los programas elegidos y las preferencias confirmadas. Nuestro proveedor de correo envía un código de acceso. Los datos sincronizados se conservan hasta un año después de tu último acceso o guardado.',
      'Puedes borrar los datos sincronizados o eliminar tu cuenta desde la página de búsqueda personalizada. Al eliminar la cuenta se cierran las sesiones en todos los dispositivos. Puedes eliminar las copias guardadas en cada dispositivo.',
    ],
  },
}

export function studentWorkspacePrivacy(locale: LaunchLocale) {
  return copy[locale]
}
