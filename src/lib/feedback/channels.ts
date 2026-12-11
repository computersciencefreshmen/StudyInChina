export interface ContactFallbackChannels {
  email: string
  mailtoHref: string
  whatsappUrl: string
  whatsappConfiguredDirect: boolean
}

const DEFAULT_CONTACT_EMAIL = 'support@studyinchinaatlas.com'

function readDefaultPublicEnv(): Record<string, string | undefined> {
  return {
    NEXT_PUBLIC_CONTACT_EMAIL: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
    NEXT_PUBLIC_WHATSAPP_URL: process.env.NEXT_PUBLIC_WHATSAPP_URL,
  }
}

export function getContactFallbackChannels(
  env: Record<string, string | undefined> = readDefaultPublicEnv(),
  contextText?: string,
): ContactFallbackChannels {
  const email = env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL
  const cleanContext = contextText?.trim()
  const subject = cleanContext
    ? `Study in China Atlas — ${cleanContext.slice(0, 120)}`
    : 'Study in China Atlas Inquiry'
  const message = cleanContext
    ? `Hello Study in China Atlas team, I have a question regarding: ${cleanContext.slice(0, 240)}`
    : 'Hello Study in China Atlas team, I would like to ask about studying in China.'
  const encodedMessage = encodeURIComponent(message)

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodedMessage}`

  const rawWhatsappUrl = env.NEXT_PUBLIC_WHATSAPP_URL?.trim()
  if (rawWhatsappUrl) {
    try {
      const parsed = new URL(rawWhatsappUrl)
      if (parsed.protocol === 'https:') {
        if (!parsed.search) {
          parsed.searchParams.set('text', message)
        }
        return {
          email,
          mailtoHref,
          whatsappUrl: parsed.toString(),
          whatsappConfiguredDirect: true,
        }
      }
    } catch {
      // Fall through to number or generic WhatsApp handoff.
    }
  }

  const digits = env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim().replace(/\D+/g, '') ?? ''
  if (digits.length >= 6) {
    return {
      email,
      mailtoHref,
      whatsappUrl: `https://wa.me/${digits}?text=${encodedMessage}`,
      whatsappConfiguredDirect: true,
    }
  }

  return {
    email,
    mailtoHref,
    whatsappUrl: `https://api.whatsapp.com/send?text=${encodedMessage}`,
    whatsappConfiguredDirect: false,
  }
}
