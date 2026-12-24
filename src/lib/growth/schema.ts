import { z } from 'zod'
import { isPublicLocale } from '@/i18n/config'

// Never persist raw inbound parameters. New campaign codes must be added here
// before distribution; unrecognised labels are grouped under "other".
export const growthSources = [
  'direct', 'google', 'bing', 'baidu', 'yandex', 'duckduckgo', 'chatgpt', 'perplexity',
  'claude', 'gemini', 'copilot', 'reddit', 'facebook', 'instagram', 'linkedin', 'x',
  'tiktok', 'youtube', 'wechat', 'xiaohongshu', 'newsletter', 'partner', 'other',
] as const
export const growthMedia = [
  '', 'organic', 'referral', 'social', 'organic_social', 'paid_social', 'cpc', 'email', 'ai', 'direct', 'other',
] as const
export const growthCampaigns = [
  '', 'cases', 'cases_2027', 'csc_2027', 'masters_2027', 'first_cohort_14d', 'other',
] as const

// Payment events are reserved for verified server-side webhooks.
export const growthEventNames = [
  'visit', 'cases_view', 'case_view', 'source_open', 'case_match_click', 'match_start',
  'match_complete', 'match_with_results', 'match_verified', 'program_view', 'save', 'compare', 'sign_in',
  'pricing_view', 'checkout_start',
] as const

export const growthContextSchema = z.object({
  sessionId: z.string().uuid(),
  source: z.enum(growthSources),
  medium: z.enum(growthMedia),
  campaign: z.enum(growthCampaigns),
  locale: z.string().refine(isPublicLocale),
  caseSlug: z.union([z.literal(''), z.string().max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)]),
}).strict()

export const growthEventSchema = growthContextSchema.extend({ event: z.enum(growthEventNames) })
export type GrowthContext = z.infer<typeof growthContextSchema>
export type GrowthEvent = z.infer<typeof growthEventSchema>
export type GrowthEventName = GrowthEvent['event']
