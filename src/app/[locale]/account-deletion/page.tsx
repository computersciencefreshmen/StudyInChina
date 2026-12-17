import { notFound } from 'next/navigation'
import { PolicyPage, type PolicySection } from '@/components/features/PolicyPage'
import type { LaunchLocale } from '@/i18n/config'
import { pageMetadata, requireLocale } from '@/lib/site'

interface AccountDeletionCopy {
  eyebrow: string
  title: string
  intro: string
  sections: PolicySection[]
}

const COPY: Record<LaunchLocale, AccountDeletionCopy> = {
  en: {
    eyebrow: 'Account & Data Control',
    title: 'Account & Data Deletion',
    intro:
      'Study in China Atlas lets signed-in users delete their workspace account, OTP email linkage, saved shortlists, AI evaluations, and reminder subscriptions at any time—either inside the app or via written request.',
    sections: [
      {
        title: '1. Delete directly inside the app or website',
        paragraphs: [
          'Sign in with your verified email address from the header or the /en/match workspace account panel, then select "Delete workspace & account data". Confirmation permanently removes your active session and server-side workspace profile.',
        ],
        items: [
          'Active sign-in sessions and email verification records are invalidated immediately.',
          'Saved CV inputs, target program playbooks, AI evaluation outputs, and deadline reminder subscriptions linked to your account are deleted.',
          'Browser-only favorites stored locally on your device can also be cleared from browser or app storage settings at any time.',
        ],
      },
      {
        title: '2. Request deletion by email (no sign-in required)',
        paragraphs: [
          'If you no longer have access to your inbox session, send a deletion request from your registered email address to support@studyinchinaatlas.com with the subject "Account Deletion Request — Study in China Atlas".',
        ],
        items: [
          'Identity verification replies are sent only to the original account email address.',
          'Verified deletion requests are completed within 7 business days.',
        ],
      },
      {
        title: '3. Statutory billing records exception',
        paragraphs: [
          'Where a paid pass transaction occurred on the website, our Merchant of Record may retain minimal tax and anti-fraud invoice ledgers solely as required by applicable accounting and tax law. No personal CV, shortlist, or reminder data is retained after account deletion.',
        ],
      },
    ],
  },
  zh: {
    eyebrow: '账号与数据控制',
    title: '账号与数据删除说明',
    intro:
      'Study in China Atlas 支持用户随时永久删除账号、邮箱验证绑定、收藏清单、AI 匹配评估记录与截止日提醒订阅——可在应用/网页内一键删除，或通过客服邮箱提交删除申请。',
    sections: [
      {
        title: '1. 在应用或网页内直接删除',
        paragraphs: [
          '使用您的验证邮箱登录后，打开顶部账号菜单或 /zh/match 工作区账号面板，点击删除工作区与账号数据即可立即生效。',
        ],
        items: [
          '立即注销所有活跃登录会话并移除服务器端工作区资料。',
          '删除已保存的个人履历输入、选校清单、AI 评估结果及截止日邮件提醒订阅。',
          '仅保存在设备本地的收藏列表可通过“清除应用数据”随时移除。',
        ],
      },
      {
        title: '2. 通过邮件申请删除',
        paragraphs: [
          '若无法自助登录，请使用注册邮箱发送主题为「Account Deletion Request — Study in China Atlas」的邮件至 support@studyinchinaatlas.com。',
        ],
        items: [
          '我们仅向原注册邮箱发送身份确认。',
          '确认后将在 7 个工作日内完成全部数据删除。',
        ],
      },
      {
        title: '3. 法定账务凭证保留说明',
        paragraphs: [
          '若曾通过网页发生数字通行证交易，记录在册的合资格商户（MoR）可能依法保留必要的税务与防欺诈账单记录；个人简历、收藏清单与提醒订阅数据均会被彻底清除。',
        ],
      },
    ],
  },
  ru: {
    eyebrow: 'Управление аккаунтом',
    title: 'Удаление аккаунта и данных',
    intro:
      'Пользователи Study in China Atlas могут в любой момент полностью удалить аккаунт, привязку электронной почты, сохранённые подборки, результаты AI-оценки и подписки на напоминания.',
    sections: [
      {
        title: '1. Удаление внутри приложения или на сайте',
        paragraphs: [
          'Войдите с помощью подтверждённого адреса электронной почты и выберите удаление данных рабочего пространства в меню аккаунта на странице /ru/match.',
        ],
        items: [
          'Активные сеансы входа прекращаются немедленно.',
          'Сохранённые анкеты, списки программ, AI-отчёты и уведомления о дедлайнах удаляются с сервера.',
        ],
      },
      {
        title: '2. Запрос по электронной почте',
        paragraphs: [
          'Отправьте запрос с адреса вашего аккаунта на support@studyinchinaatlas.com с темой «Account Deletion Request». Обработка занимает до 7 рабочих дней.',
        ],
      },
    ],
  },
  de: {
    eyebrow: 'Konto- und Datenkontrolle',
    title: 'Konto- und Datenlöschung',
    intro:
      'Nutzer von Study in China Atlas können ihr Konto, verknüpfte E-Mail-Daten, Merklisten, KI-Auswertungen und Frist-Erinnerungen jederzeit direkt in der App oder per E-Mail vollständig löschen.',
    sections: [
      {
        title: '1. Direkt in App oder Web löschen',
        paragraphs: [
          'Melden Sie sich mit Ihrer bestätigten E-Mail-Adresse an und wählen Sie im Kontobereich unter /de/match die Löschung Ihrer Workspace- und Kontodaten.',
        ],
        items: [
          'Aktive Sitzungen werden sofort beendet.',
          'Gespeicherte Lebenslauf-Angaben, Merklisten und Erinnerungen werden serverseitig entfernt.',
        ],
      },
      {
        title: '2. Löschung per E-Mail anfordern',
        paragraphs: [
          'Senden Sie eine E-Mail von Ihrer registrierten Adresse an support@studyinchinaatlas.com mit dem Betreff „Account Deletion Request“. Die Löschung erfolgt innerhalb von 7 Werktagen.',
        ],
      },
    ],
  },
  fr: {
    eyebrow: 'Contrôle du compte',
    title: 'Suppression du compte et des données',
    intro:
      'Les utilisateurs de Study in China Atlas peuvent supprimer à tout moment leur compte, leur lien e-mail, leurs favoris, leurs évaluations IA et leurs alertes d’échéance.',
    sections: [
      {
        title: '1. Suppression depuis l’application ou le site',
        paragraphs: [
          'Connectez-vous avec votre adresse e-mail vérifiée et ouvrez le panneau de compte sur /fr/match pour supprimer votre espace de travail.',
        ],
        items: [
          'Les sessions actives sont révoquées immédiatement.',
          'Les données de profil, sélections et rappels sont effacées des serveurs.',
        ],
      },
      {
        title: '2. Demande par e-mail',
        paragraphs: [
          'Écrivez depuis votre adresse enregistrée à support@studyinchinaatlas.com avec l’objet « Account Deletion Request ». Traitement sous 7 jours ouvrés.',
        ],
      },
    ],
  },
  es: {
    eyebrow: 'Control de cuenta',
    title: 'Eliminación de cuenta y datos',
    intro:
      'Los usuarios de Study in China Atlas pueden eliminar en cualquier momento su cuenta, correo vinculado, listas guardadas, evaluaciones de IA y recordatorios.',
    sections: [
      {
        title: '1. Eliminación directa en la app o web',
        paragraphs: [
          'Inicia sesión con tu correo verificado y abre el panel de cuenta en /es/match para eliminar permanentemente los datos de tu espacio de trabajo.',
        ],
        items: [
          'Las sesiones activas se cierran de inmediato.',
          'Se eliminan los borradores, listas de universidades y suscripciones de alerta.',
        ],
      },
      {
        title: '2. Solicitud por correo electrónico',
        paragraphs: [
          'Envía un correo desde tu dirección registrada a support@studyinchinaatlas.com con el asunto «Account Deletion Request». Completamos la eliminación en 7 días hábiles.',
        ],
      },
    ],
  },
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = COPY[locale]
  return pageMetadata(locale, copy.title, copy.intro, 'account-deletion')
}

export default async function AccountDeletionPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const copy = COPY[locale]
  return (
    <PolicyPage
      locale={locale}
      eyebrow={copy.eyebrow}
      title={copy.title}
      intro={copy.intro}
      sections={copy.sections}
    />
  )
}
