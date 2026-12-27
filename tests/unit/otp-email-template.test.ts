import { describe, expect, it } from 'vitest'
import { launchLocales, type LaunchLocale } from '@/i18n/config'
import { renderOtpEmail, renderReminderEmail } from '@/lib/student-emails'

const FORBIDDEN_CACHE_COPY = /login[\s-]*cache|缓存|кэш|cache\s+de\s+connexion|cach[eé]\s+de\s+inicio/i
const FORBIDDEN_VENDOR_BRANDING = /minimax|\bm4\b|M4/i

describe('Flagship OTP verification email template', () => {
  it('renders editorial HTML and plain-text across all 6 locales without cache jargon or vendor leaks', () => {
    const subjects = new Set<string>()

    for (const locale of launchLocales) {
      const rendered = renderOtpEmail(locale, ' 12345678 ')
      subjects.add(rendered.subject)

      expect(rendered.subject.trim().length).toBeGreaterThan(0)
      expect(rendered.text.trim().length).toBeGreaterThan(0)
      expect(rendered.html.trim().length).toBeGreaterThan(0)

      // Contiguous 8-digit code in both plain-text and HTML
      const textCodeMatch = /\b(\d{8})\b/.exec(rendered.text)
      expect(textCodeMatch?.[1]).toBe('12345678')
      expect(rendered.html).toContain('>12345678<')
      expect(rendered.html).not.toContain('1 2 3 4 5 6 7 8')

      // Responsive head & viewport metadata + mobile media query
      expect(rendered.html).toContain('<head>')
      expect(rendered.html).toContain('<meta charset="utf-8" />')
      expect(rendered.html).toContain('<meta name="viewport" content="width=device-width, initial-scale=1" />')
      expect(rendered.html).toContain('@media only screen and (max-width: 480px)')
      expect(rendered.html).toContain('font-size: 22px !important;')

      // Editorial Paper & Possibility structure without <svg>
      expect(rendered.html).toContain(`lang="${locale}"`)
      expect(rendered.html).toContain('#fcf9f7')
      expect(rendered.html).toContain('max-width:580px')
      expect(rendered.html).toContain('#28533e')
      expect(rendered.html).toContain('linear-gradient(135deg,#214635 0%,#3a6652 100%)')
      expect(rendered.html).toContain('Study in China Atlas')
      expect(rendered.html).toContain('✦')
      expect(rendered.html).toContain('#f1f7f3')
      expect(rendered.html).toContain('letter-spacing:0.18em')
      expect(rendered.html).toContain('white-space:nowrap')
      expect(rendered.html).toContain('#fdf9ed')
      expect(rendered.html).toContain('border-left:4px solid #78613d')
      expect(rendered.html).toContain('support@studyinchinaatlas.com')
      expect(rendered.html.toLowerCase()).not.toContain('<svg')

      // Security guidance card has 3 bullets in both HTML and plain text
      const liMatches = rendered.html.match(/<li\b/g) ?? []
      expect(liMatches).toHaveLength(3)
      const textBullets = rendered.text.split('\n').filter((line) => line.startsWith('- '))
      expect(textBullets).toHaveLength(3)

      // No stiff login-cache copy or forbidden vendor branding
      for (const surface of [rendered.subject, rendered.text, rendered.html]) {
        expect(surface, `Cache jargon leaked in ${locale}`).not.toMatch(FORBIDDEN_CACHE_COPY)
        expect(surface, `Vendor branding leaked in ${locale}`).not.toMatch(FORBIDDEN_VENDOR_BRANDING)
      }
    }

    expect(subjects.size).toBe(launchLocales.length)
  })

  it('escapes HTML injection payloads in both code and locale while keeping code contiguous', () => {
    const rendered = renderOtpEmail('en', '<b>87654321</b>')
    expect(rendered.html).toContain('&lt;b&gt;87654321&lt;/b&gt;')
    expect(rendered.html).not.toContain('<b>87654321</b>')
    expect(/\b(\d{8})\b/.exec(rendered.text)?.[1]).toBe('87654321')

    const maliciousLocale = 'en" onload="alert(1)' as LaunchLocale
    const fallbackRendered = renderOtpEmail(maliciousLocale, '12345678')
    expect(fallbackRendered.html).toContain('lang="en&quot; onload=&quot;alert(1)"')
    expect(fallbackRendered.html).not.toContain('lang="en" onload="alert(1)"')
  })

  it('keeps renderReminderEmail intact across all 6 locales', () => {
    for (const locale of launchLocales) {
      const reminder = renderReminderEmail({
        locale,
        programTitle: 'MSc Artificial Intelligence',
        universityName: 'Tsinghua University',
        closesOn: '2027-03-31',
        applyUrl: 'https://yzbm.tsinghua.edu.cn/intlLogin',
        unsubscribeUrl: 'https://studyinchinaatlas.com/api/student/reminders?unsubscribe=tok',
      })
      expect(reminder.subject).toContain('MSc Artificial Intelligence')
      expect(reminder.text).toContain('Tsinghua University')
      expect(reminder.html).toContain('https://yzbm.tsinghua.edu.cn/intlLogin')
    }
  })
})
