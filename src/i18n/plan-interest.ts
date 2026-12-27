import type { LaunchLocale } from './config'

export type PlanId = 'single' | 'season'
export const planCopy: Record<LaunchLocale, {
  notice: string; single: string; season: string; choose: string; question: string; intro: string
  pending: string; preview: string; consent: string; sent: string; inbox: string
}> = {
  en: {
    notice: 'Paid plans are not yet on sale. Use free matching now or ask about a plan. No payment is taken.',
    single: 'Ask about one evaluation', season: 'Ask about the 180-day pass', choose: 'Check program coverage',
    intro: 'Get a reply about this plan. Asking a question does not create an order or reserve a place.',
    question: 'Which programs are covered and when will this plan be available?',
    pending: 'We are waiting for payment confirmation. Check your account before trying again.',
    preview: 'View a free application example',
    consent: 'Use my email to reply to this question. I understand no purchase will be made.',
    sent: 'We received your question. No order was created.',
    inbox: 'If email delivery fails or is unavailable, the team can read your message and reply address in a private, encrypted inbox for up to 30 days. Avoid sending identity documents, payment details or a CV.',
  },
  zh: {
    notice: '付费套餐尚未开放购买。你可以免费匹配，或先咨询适用范围，不会扣款。',
    single: '咨询单次评估', season: '咨询 180 天通行证', choose: '查看可评估的项目',
    intro: '团队会通过邮箱回复本次咨询。提交问题不会创建订单或预留名额。',
    question: '这个套餐适用于哪些项目，预计何时可以购买？',
    pending: '支付结果仍在确认，请先查看账户权益，避免重复付款。', preview: '查看免费申请示例',
    consent: '我同意通过邮箱接收本次咨询的回复，了解本次操作不会产生购买。', sent: '已收到你的咨询，没有创建订单。',
    inbox: '邮件无法投递或未配置时，团队可通过加密收件箱查看留言和回复邮箱，最多保留 30 天。请勿发送证件、支付信息或简历。',
  },
  ru: {
    notice: 'Продажи ещё не открыты. Подбор программ остаётся бесплатным. За вопрос о тарифе плата не взимается.',
    single: 'Спросить о разовой оценке', season: 'Узнать о доступе на 180 дней', choose: 'Проверить список программ',
    intro: 'Ответ придёт на почту. Вопрос не создаёт заказ и не бронирует место.',
    question: 'Какие программы входят в тариф и когда можно будет его купить?',
    pending: 'Ждём подтверждения оплаты. Проверьте доступ в аккаунте перед повторной оплатой.', preview: 'Посмотреть пример заявки бесплатно',
    consent: 'Согласен получить ответ по электронной почте. Покупка не оформляется.', sent: 'Вопрос получен. Заказ не создан.',
    inbox: 'Если почтовая доставка недоступна, команда может прочитать сообщение и адрес для ответа в закрытом зашифрованном ящике в течение 30 дней. Не отправляйте паспорт, платёжные данные или резюме.',
  },
  de: {
    notice: 'Der Verkauf hat noch nicht begonnen. Die Suche bleibt kostenlos. Eine Anfrage löst keine Zahlung aus.',
    single: 'Einzelbewertung anfragen', season: 'Zum 180-Tage-Pass fragen', choose: 'Verfügbare Studiengänge prüfen',
    intro: 'Die Antwort kommt per E-Mail. Ihre Frage ist keine Bestellung oder Reservierung.',
    question: 'Welche Studiengänge sind enthalten und wann ist das Angebot verfügbar?',
    pending: 'Die Zahlungsbestätigung steht noch aus. Bitte prüfen Sie Ihr Konto vor einer weiteren Zahlung.', preview: 'Kostenloses Bewerbungsbeispiel ansehen',
    consent: 'Ich möchte die Antwort per E-Mail erhalten. Es erfolgt kein Kauf.', sent: 'Ihre Frage ist eingegangen. Es wurde keine Bestellung erstellt.',
    inbox: 'Ist die E-Mail-Zustellung nicht möglich, kann das Team Nachricht und Antwortadresse bis zu 30 Tage in einem geschützten, verschlüsselten Postfach einsehen. Senden Sie keine Ausweise, Zahlungsdaten oder Lebensläufe.',
  },
  fr: {
    notice: 'La vente n’est pas encore ouverte. La recherche reste gratuite. Les demandes sont sans frais.',
    single: 'Question sur une évaluation', season: 'Question sur le pass de 180 jours', choose: 'Vérifier les formations couvertes',
    intro: 'Vous recevrez une réponse par courriel. Cette demande ne crée ni commande ni réservation.',
    question: 'Quelles formations sont couvertes et quand pourrai-je acheter cette offre ?',
    pending: 'Paiement en attente de confirmation. Vérifiez votre compte avant de réessayer.', preview: 'Voir un exemple de candidature gratuit',
    consent: 'J’accepte de recevoir une réponse par courriel. Aucun achat ne sera effectué.', sent: 'Question reçue. Aucune commande créée.',
    inbox: 'Si l’envoi du courriel est impossible, votre demande et votre adresse de réponse restent accessibles à l’équipe dans une boîte privée chiffrée pendant 30 jours maximum. N’envoyez ni pièce d’identité, ni données de paiement, ni CV.',
  },
  es: {
    notice: 'Las ventas aún no están abiertas. Puedes buscar programas gratis o preguntar por un plan sin pagar.',
    single: 'Consultar la evaluación individual', season: 'Consultar el pase de 180 días', choose: 'Comprobar programas disponibles',
    intro: 'Recibirás la respuesta por correo electrónico. La consulta no genera un pedido ni reserva una plaza.',
    question: '¿Qué programas cubre este plan y cuándo podré comprarlo?',
    pending: 'El pago está pendiente de confirmación. Revisa tu cuenta antes de volver a pagar.', preview: 'Ver un ejemplo de solicitud gratuito',
    consent: 'Acepto recibir una respuesta por correo electrónico. No se realizará ninguna compra.', sent: 'Consulta recibida. No se ha creado un pedido.',
    inbox: 'Si el envío por correo no está disponible, el equipo podrá consultar tu mensaje y dirección de respuesta en un buzón privado cifrado durante un máximo de 30 días. No envíes documentos de identidad, datos de pago ni tu CV.',
  },
}
