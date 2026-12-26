import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { launchLocales, type LaunchLocale } from '@/i18n/config'
import { getBillingPlaybookCopy, type BillingPlaybookCopy } from '@/i18n/billing-playbook'
import { studentWorkspaceCopy } from '@/i18n/student-workspace'

const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

function collectRenderedStrings(value: unknown, trail = ''): Array<{ path: string; text: string }> {
  if (typeof value === 'string') {
    return [{ path: trail, text: value }]
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => collectRenderedStrings(item, `${trail}[${index}]`))
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, entry]) =>
      collectRenderedStrings(entry, trail ? `${trail}.${key}` : key),
    )
  }
  return []
}

function renderBillingPlaybookStrings(copy: BillingPlaybookCopy) {
  return collectRenderedStrings({
    inlineOtp: copy.inlineOtp,
    paywall: {
      ...copy.paywall,
      upgradeCreditBadge: copy.paywall.upgradeCreditBadge('$9.90'),
      upgradeDeltaCta: copy.paywall.upgradeDeltaCta('$19.10'),
      tier3SlotsRemaining: copy.paywall.tier3SlotsRemaining(4),
    },
    realityCheck: {
      ...copy.realityCheck,
      communitySourcesNote: copy.realityCheck.communitySourcesNote(18, '2026-12-05'),
    },
    playbook: copy.playbook,
    quotaErrors: copy.quotaErrors,
  })
}

describe('sprint 2 6-locale commercialization i18n & branding purge', () => {
  it('covers all 6 LaunchLocales in billing-playbook.ts with exact contract keys and non-empty copy', () => {
    expect(launchLocales).toEqual(['en', 'zh', 'ru', 'de', 'fr', 'es'])

    const enStrings = renderBillingPlaybookStrings(getBillingPlaybookCopy('en'))
    const enByPath = new Map(enStrings.map(entry => [entry.path, entry.text]))

    for (const locale of launchLocales) {
      const copy = getBillingPlaybookCopy(locale)

      expect(copy.paywall.tier1Features.length).toBeGreaterThanOrEqual(3)
      expect(copy.paywall.tier2Features.length).toBeGreaterThanOrEqual(4)
      expect(copy.paywall.upgradeCreditBadge('$9.90')).toContain('$9.90')
      expect(copy.paywall.upgradeDeltaCta('$19.10')).toContain('$19.10')
      expect(copy.paywall.tier3SlotsRemaining(4)).toContain('4')
      expect(copy.realityCheck.communitySourcesNote(18, '2026-12-05')).toContain('18')
      expect(copy.realityCheck.communitySourcesNote(18, '2026-12-05')).toContain('2026-12-05')

      const rendered = renderBillingPlaybookStrings(copy)
      expect(rendered.length).toBe(enStrings.length)

      for (const { path: fieldPath, text } of rendered) {
        expect(text.trim().length, `${locale}:${fieldPath} should be non-empty`).toBeGreaterThan(0)
        expect(text, `${locale}:${fieldPath} must not contain MiniMax or M4`).not.toMatch(FORBIDDEN_BRANDING)

        if (locale !== 'en') {
          expect(text, `${locale}:${fieldPath} must be localized (no English fallback)`).not.toBe(
            enByPath.get(fieldPath),
          )
        }
      }
    }
  })

  it('preserves existing student-workspace keys and adds localized GDPR/tier/privacy copy across all 6 locales', () => {
    const legacyKeys = [
      'title',
      'explanation',
      'unavailable',
      'email',
      'send',
      'codePrompt',
      'code',
      'signIn',
      'changeEmail',
      'save',
      'restore',
      'clear',
      'remove',
      'signOut',
      'saved',
      'restored',
      'cleared',
      'removed',
      'invalidCode',
      'limits',
      'conflict',
      'error',
      'confirm',
      'cancel',
      'confirmClear',
      'confirmDelete',
      'capacity',
      'restoreFirst',
    ] as const

    const enCopy = studentWorkspaceCopy('en')
    const enByPath = new Map(collectRenderedStrings(enCopy).map(entry => [entry.path, entry.text]))

    for (const locale of launchLocales) {
      const copy = studentWorkspaceCopy(locale as LaunchLocale)

      for (const key of legacyKeys) {
        expect(typeof copy[key]).toBe('string')
        expect(copy[key].trim().length, `${locale}.${key} should be non-empty`).toBeGreaterThan(0)
      }

      expect(copy.reminderOptInLabel.trim().length).toBeGreaterThan(0)
      expect(copy.reminderOptInLabel).not.toMatch(/T-30d|T-7d|T-48h|J-30|J-7|H-48/)
      expect(copy.reminderUnsubscribeNotice).not.toContain('AES-256-GCM')
      expect(copy.reminderUnsubscribeNotice).toMatch(/1-click|一键退订|1 клик|1-Klick|1 clic/i)
      expect(copy.tierBadges.otpFree.trim().length).toBeGreaterThan(0)
      expect(copy.tierBadges.otpFree).not.toMatch(/\bOTP\b|邮箱验证版/)
      expect(copy.tierBadges.tier1Single.trim().length).toBeGreaterThan(0)
      expect(copy.tierBadges.tier2Season.trim().length).toBeGreaterThan(0)
      expect(copy.privacySyncNote).toMatch(/Atlas[- ]AI/)

      const rendered = collectRenderedStrings(copy)
      for (const { path: fieldPath, text } of rendered) {
        expect(text.trim().length, `${locale}:${fieldPath} should be non-empty`).toBeGreaterThan(0)
        expect(text, `${locale}:${fieldPath} must not contain MiniMax or M4`).not.toMatch(FORBIDDEN_BRANDING)

        if (locale !== 'en') {
          expect(text, `${locale}:${fieldPath} must be localized (no English fallback)`).not.toBe(
            enByPath.get(fieldPath),
          )
        }
      }
    }
  })

  it('contains zero MiniMax or M4 substrings in string literals across all src/i18n/*.ts files', () => {
    const i18nDir = path.resolve(process.cwd(), 'src/i18n')
    const files = fs.readdirSync(i18nDir).filter(file => file.endsWith('.ts'))
    expect(files.length).toBeGreaterThan(0)

    for (const file of files) {
      const content = fs.readFileSync(path.join(i18nDir, file), 'utf8')
      const literals = content.match(/(['"`])(?:\\.|(?!\1).)*\1/gs) ?? []
      for (const literal of literals) {
        expect(literal, `src/i18n/${file} contains forbidden branding literal ${literal}`).not.toMatch(FORBIDDEN_BRANDING)
      }
    }
  })
})
