import { describe, expect, it } from 'vitest'
import { CreemPaymentProvider } from '@/lib/billing/creem-provider'
import { PaddlePaymentProvider } from '@/lib/billing/paddle-provider'
import {
  getPaymentProvider,
  getPaymentProviderById,
  resolveActivePaymentProviderId,
} from '@/lib/billing/provider'

describe('Paddle payment provider precedence', () => {
  it('defaults to paddle when no billing env vars are configured', () => {
    expect(resolveActivePaymentProviderId({})).toBe('paddle')
    expect(getPaymentProvider({ env: {} })).toBeInstanceOf(PaddlePaymentProvider)
  })

  it('prefers explicit BILLING_PROVIDER over API keys (case-insensitive and trimmed)', () => {
    expect(
      resolveActivePaymentProviderId({
        BILLING_PROVIDER: '  CREEM  ',
        PADDLE_API_KEY: 'pdl_live_abc',
      }),
    ).toBe('creem')
    expect(
      getPaymentProvider({
        env: {
          BILLING_PROVIDER: 'creem',
          PADDLE_API_KEY: 'pdl_live_abc',
        },
      }),
    ).toBeInstanceOf(CreemPaymentProvider)

    expect(
      resolveActivePaymentProviderId({
        BILLING_PROVIDER: '  Paddle ',
        CREEM_API_KEY: 'creem_live_abc',
      }),
    ).toBe('paddle')
    expect(
      getPaymentProvider({
        env: {
          BILLING_PROVIDER: 'paddle',
          CREEM_API_KEY: 'creem_live_abc',
        },
      }),
    ).toBeInstanceOf(PaddlePaymentProvider)
  })

  it('ignores unknown or blank BILLING_PROVIDER values and falls through to API key precedence', () => {
    expect(
      resolveActivePaymentProviderId({
        BILLING_PROVIDER: '   ',
        PADDLE_API_KEY: 'pdl_live_abc',
        CREEM_API_KEY: 'creem_live_abc',
      }),
    ).toBe('paddle')

    expect(
      resolveActivePaymentProviderId({
        BILLING_PROVIDER: 'stripe_hk',
        PADDLE_API_KEY: 'pdl_live_abc',
        CREEM_API_KEY: 'creem_live_abc',
      }),
    ).toBe('paddle')

    expect(
      resolveActivePaymentProviderId({
        BILLING_PROVIDER: 'unknown',
        CREEM_API_KEY: 'creem_live_abc',
      }),
    ).toBe('creem')
  })

  it('selects paddle over a lingering CREEM_API_KEY when PADDLE_API_KEY is present', () => {
    const env = {
      PADDLE_API_KEY: 'pdl_live_primary',
      CREEM_API_KEY: 'creem_live_legacy',
    }
    expect(resolveActivePaymentProviderId(env)).toBe('paddle')
    expect(getPaymentProvider({ env })).toBeInstanceOf(PaddlePaymentProvider)
  })

  it('falls back to creem when only CREEM_API_KEY is set and ignores whitespace-only PADDLE_API_KEY', () => {
    expect(
      resolveActivePaymentProviderId({
        PADDLE_API_KEY: '   ',
        CREEM_API_KEY: 'creem_test_only',
      }),
    ).toBe('creem')
    expect(
      getPaymentProvider({
        env: {
          PADDLE_API_KEY: '   ',
          CREEM_API_KEY: 'creem_test_only',
        },
      }),
    ).toBeInstanceOf(CreemPaymentProvider)
  })

  it('falls back to paddle when both API keys are blank or whitespace-only', () => {
    expect(
      resolveActivePaymentProviderId({
        PADDLE_API_KEY: '  ',
        CREEM_API_KEY: '\t',
      }),
    ).toBe('paddle')
  })

  it('always instantiates the requested adapter via getPaymentProviderById', () => {
    expect(getPaymentProviderById('paddle')).toBeInstanceOf(PaddlePaymentProvider)
    expect(getPaymentProviderById('creem')).toBeInstanceOf(CreemPaymentProvider)
  })
})
