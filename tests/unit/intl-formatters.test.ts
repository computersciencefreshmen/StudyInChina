import { afterEach, describe, expect, it, vi } from 'vitest'
import { localeRegistry, type Locale } from '@/i18n/config'
import { formatCny, formatDate } from '@/lib/data/format'

afterEach(() => { vi.restoreAllMocks() })

describe('catalogue Intl formatters', () => {
  it('constructs each formatter lazily once per registered tag across different inputs', async () => {
    vi.resetModules()
    const fresh = await import('@/lib/data/format')
    // Intl constructors require their own internal slots on the returned object.
    const { DateTimeFormat, NumberFormat } = Intl
    const date = vi.spyOn(Intl, 'DateTimeFormat').mockImplementation(function (...args) {
      return new DateTimeFormat(...args)
    })
    const cny = vi.spyOn(Intl, 'NumberFormat').mockImplementation(function (...args) {
      return new NumberFormat(...args)
    })
    expect(fresh.formatDate(null, 'fr', 'unknown')).toBe('unknown')
    expect(fresh.formatCny(null, 'fr', 'unpublished')).toBe('unpublished')
    expect(date).not.toHaveBeenCalled()
    expect(cny).not.toHaveBeenCalled()
    for (const { code } of localeRegistry) {
      fresh.formatDate('2026-12-31', code, '')
      fresh.formatDate('2027-02-01', code, '')
      fresh.formatCny(12000, code, '')
      fresh.formatCny(14000, code, '')
    }
    const tags = [...new Set(localeRegistry.map(entry => entry.intlLocale))]
    expect(date.mock.calls.map(([tag]) => tag)).toEqual(tags)
    expect(cny.mock.calls.map(([tag]) => tag)).toEqual(tags)
  })

  it.each(localeRegistry)('keeps UTC dates, CNY rounding and separators for $code', ({ code, intlLocale }) => {
    const date = new Intl.DateTimeFormat(intlLocale, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
    const cny = new Intl.NumberFormat(intlLocale, { style: 'currency', currency: 'CNY', maximumFractionDigits: 0 })
    for (const day of ['2024-02-29', '2026-12-31', '2027-01-01']) {
      expect(formatDate(day, code, 'unknown')).toBe(date.format(new Date(`${day}T00:00:00Z`)))
    }
    for (const value of [0, -0, 1.49, 1.5, -1.5, 1234567.89, Number.MAX_SAFE_INTEGER, NaN, Infinity]) {
      expect(formatCny(value, code, 'unknown')).toBe(cny.format(value))
    }
    expect(formatDate('', code, 'empty')).toBe('empty')
    expect(formatDate(null, code, 'missing')).toBe('missing')
    expect(formatCny(null, code, 'not announced')).toBe('not announced')
    expect(() => formatDate('invalid', code, 'unknown')).toThrow(RangeError)
  })

  it('keeps missing-value fallbacks before locale lookup and rejects unknown locale codes', () => {
    const unknown = 'unknown' as Locale
    expect(formatDate(null, unknown, 'empty')).toBe('empty')
    expect(formatCny(null, unknown, 'missing')).toBe('missing')
    expect(() => formatDate('2026-12-31', unknown, '')).toThrow(TypeError)
    expect(() => formatCny(100, unknown, '')).toThrow(TypeError)
  })
})
