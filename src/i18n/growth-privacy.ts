import type { LaunchLocale } from './config'

export const growthPrivacy = {
  en: {
    title: 'How we measure use of the site',
    paragraphs: [
      'To learn which resources help applicants, we store a random visit ID in this tab’s session storage. It expires after 30 minutes of inactivity. We count actions such as opening a case, checking a source, matching, saving, signing in, requesting information and checking out by channel, campaign, first page category, interface language and case. The event data excludes CVs, contact details, profile inputs, search terms and raw referring URLs.',
      'Our server uses a digest of the visit ID. A separate digest of the checkout reference can connect a verified payment to a visit for 24 hours. We remove expired links and events older than 90 days during routine writes. Do Not Track or Global Privacy Control disables this first-party measurement.',
    ],
  },
  zh: {
    title: '站内使用情况统计',
    paragraphs: [
      '为了解哪些资料能帮助申请者，我们在当前标签页的会话存储中保存随机访问标识，连续 30 分钟无活动后失效。我们按渠道、推广活动、首个页面的类别、界面语言和案例统计阅读案例、核对来源、匹配、收藏、登录、咨询及结账等操作。统计事件不包含简历、联系方式、申请资料、搜索词或原始来源网址。',
      '服务器使用访问标识的摘要，并可在 24 小时内通过结账编号的摘要关联已核实的付款。系统在日常写入时清理过期关联和超过 90 天的事件。启用浏览器的“请勿跟踪”或“全球隐私控制”可关闭这项站内统计。',
    ],
  },
  ru: {
    title: 'Статистика использования сайта',
    paragraphs: [
      'Чтобы понимать, какие материалы помогают абитуриентам, мы сохраняем случайный код посещения в текущей вкладке. Он истекает через 30 минут бездействия. Мы учитываем просмотры примеров и источников, подбор, сохранение, вход, обращения и оплату по каналам, кампаниям, типам первой страницы, языкам и примерам. В события не входят резюме, контакты, данные анкеты, поисковые запросы или полные адреса переходов.',
      'Сервер использует хеш кода посещения. В течение 24 часов хеш кода платежной сессии позволяет связать подтверждённую оплату с посещением. При записи удаляются устаревшие связи и события старше 90 дней. Сигналы Do Not Track или Global Privacy Control отключают эту статистику сайта.',
    ],
  },
  de: {
    title: 'Nutzungsstatistik der Website',
    paragraphs: [
      'Eine zufällige Besuchskennung im Sitzungsspeicher dieses Tabs verfällt nach 30 Minuten Inaktivität. Wir zählen Aufrufe von Beispielen und Quellen, Programmsuche, Speichern, Anmeldung, Anfragen und Bezahlung nach Kanal, Kampagne, Art der Einstiegsseite, Sprache und Beispiel. Diese Ereignisse enthalten keine Lebensläufe, Kontaktdaten, Profilangaben, Suchbegriffe oder vollständigen Verweis-URLs.',
      'Der Server verwendet einen Hash der Besuchskennung. Der Hash der Zahlungsreferenz kann eine bestätigte Zahlung 24 Stunden lang einem Besuch zuordnen. Abgelaufene Zuordnungen und Ereignisse über 90 Tage werden beim Schreiben bereinigt. Do Not Track oder Global Privacy Control deaktiviert diese interne Messung.',
    ],
  },
  fr: {
    title: 'Mesure de l’utilisation du site',
    paragraphs: [
      'Un identifiant aléatoire de visite est conservé dans cet onglet et expire après 30 minutes d’inactivité. Nous comptons les consultations de cas et de sources, les recherches de programmes, les favoris, les connexions, les demandes et les paiements par canal, campagne, catégorie de page d’entrée, langue et cas. Ces événements excluent les CV, coordonnées, données du profil, termes de recherche et URL de provenance complètes.',
      'Le serveur utilise une empreinte de l’identifiant. Une empreinte de la référence de paiement permet de rattacher un paiement vérifié à une visite pendant 24 heures. Les liens expirés et les événements de plus de 90 jours sont supprimés lors des écritures courantes. Do Not Track ou Global Privacy Control désactive cette mesure interne.',
    ],
  },
  es: {
    title: 'Medición del uso del sitio',
    paragraphs: [
      'Guardamos un identificador de visita aleatorio en esta pestaña que caduca tras 30 minutos de inactividad. Contamos las consultas de casos y fuentes, búsquedas de programas, favoritos, inicios de sesión, consultas enviadas y pagos por canal, campaña, tipo de página de entrada, idioma y caso. Estos eventos excluyen currículos, contactos, datos del perfil, términos de búsqueda y direcciones completas de procedencia.',
      'El servidor utiliza un resumen del identificador. Durante 24 horas, un resumen de la referencia de pago permite vincular un pago verificado a una visita. Las escrituras periódicas eliminan los vínculos caducados y los eventos de más de 90 días. Do Not Track o Global Privacy Control desactiva esta medición interna.',
    ],
  },
} satisfies Record<LaunchLocale, { title: string, paragraphs: string[] }>
