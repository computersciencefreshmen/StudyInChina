import type { LaunchLocale } from './config'

export interface ContactChannelCopy {
  heading: string
  helper: string
  formFallbackHint: string
  emailLabel: string
  emailAction: string
  whatsappLabel: string
  whatsappAction: string
  whatsappShareHint: string
  storedNotice: string
  simulationNotice: string
}

const copy: Record<LaunchLocale, ContactChannelCopy> = {
  en: {
    heading: 'Direct support channels',
    helper: 'Prefer email or WhatsApp? Reach our team directly without uploading private documents.',
    formFallbackHint: 'You can also reach us directly by email or WhatsApp below:',
    emailLabel: 'Direct email',
    emailAction: 'Email support',
    whatsappLabel: 'WhatsApp',
    whatsappAction: 'Message on WhatsApp',
    whatsappShareHint: 'Opens WhatsApp with your inquiry summary pre-filled.',
    storedNotice: 'Your inquiry has been received and logged for follow-up.',
    simulationNotice: 'Preview only. Your message has not been sent to the team. Your draft is still here.',
  },
  zh: {
    heading: '直接联系渠道',
    helper: '也可以直接通过邮箱或 WhatsApp 联系我们，请勿发送护照或成绩单等私密文件。',
    formFallbackHint: '你也可以通过以下邮箱或 WhatsApp 直接联系我们：',
    emailLabel: '支持邮箱',
    emailAction: '发送邮件',
    whatsappLabel: 'WhatsApp',
    whatsappAction: '通过 WhatsApp 联系',
    whatsappShareHint: '将打开 WhatsApp 并预填咨询摘要。',
    storedNotice: '你的咨询请求已接收并记录，团队将尽快跟进。',
    simulationNotice: '当前为预览模式。消息未发送给团队，草稿已保留在表单中。',
  },
  ru: {
    heading: 'Прямые каналы связи',
    helper: 'Предпочитаете почту или WhatsApp? Свяжитесь с нами напрямую, не отправляя личные документы.',
    formFallbackHint: 'Вы также можете написать нам напрямую на почту или в WhatsApp:',
    emailLabel: 'Электронная почта',
    emailAction: 'Написать на почту',
    whatsappLabel: 'WhatsApp',
    whatsappAction: 'Написать в WhatsApp',
    whatsappShareHint: 'Откроет WhatsApp с предзаполненным текстом запроса.',
    storedNotice: 'Ваш запрос получен и сохранён для ответа.',
    simulationNotice: 'Предпросмотр. Сообщение не отправлено команде. Черновик остался в форме.',
  },
  de: {
    heading: 'Direkte Kontaktkanäle',
    helper: 'Lieber per E-Mail oder WhatsApp? Kontaktieren Sie uns direkt, ohne vertrauliche Dokumente anzuhängen.',
    formFallbackHint: 'Sie können uns auch direkt per E-Mail oder WhatsApp erreichen:',
    emailLabel: 'Direkte E-Mail',
    emailAction: 'E-Mail senden',
    whatsappLabel: 'WhatsApp',
    whatsappAction: 'Per WhatsApp schreiben',
    whatsappShareHint: 'Öffnet WhatsApp mit einer vorausgefüllten Anfrage.',
    storedNotice: 'Ihre Anfrage wurde empfangen und zur Bearbeitung erfasst.',
    simulationNotice: 'Vorschau. Ihre Nachricht wurde nicht an das Team gesendet. Der Entwurf bleibt im Formular.',
  },
  fr: {
    heading: 'Canaux de contact directs',
    helper: 'Vous préférez l’e-mail ou WhatsApp ? Contactez notre équipe directement sans joindre de documents privés.',
    formFallbackHint: 'Vous pouvez aussi nous contacter directement par e-mail ou WhatsApp ci-dessous :',
    emailLabel: 'E-mail direct',
    emailAction: 'Envoyer un e-mail',
    whatsappLabel: 'WhatsApp',
    whatsappAction: 'Écrire sur WhatsApp',
    whatsappShareHint: 'Ouvre WhatsApp avec le résumé de votre demande prérempli.',
    storedNotice: 'Votre demande a bien été reçue et enregistrée pour suivi.',
    simulationNotice: 'Aperçu. Le message n’a pas été envoyé à l’équipe. Le brouillon reste dans le formulaire.',
  },
  es: {
    heading: 'Canales de contacto directo',
    helper: '¿Prefieres correo o WhatsApp? Escríbenos directamente sin enviar documentos confidenciales.',
    formFallbackHint: 'También puedes contactarnos directamente por correo o WhatsApp abajo:',
    emailLabel: 'Correo directo',
    emailAction: 'Enviar correo',
    whatsappLabel: 'WhatsApp',
    whatsappAction: 'Escribir por WhatsApp',
    whatsappShareHint: 'Abre WhatsApp con el resumen de tu consulta ya rellenado.',
    storedNotice: 'Tu consulta se ha recibido y registrado para seguimiento.',
    simulationNotice: 'Vista previa. No se ha enviado el mensaje al equipo. El borrador sigue en el formulario.',
  },
}

export function getContactChannelCopy(locale: LaunchLocale): ContactChannelCopy {
  return copy[locale]
}
