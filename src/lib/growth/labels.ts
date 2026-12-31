// Never persist raw inbound parameters. New campaign codes must be added here
// before distribution; unrecognised labels are grouped under "other".
export const growthSources = [
  'direct', 'google', 'bing', 'baidu', 'yandex', 'duckduckgo', 'chatgpt', 'perplexity',
  'claude', 'gemini', 'copilot', 'reddit', 'facebook', 'instagram', 'linkedin', 'x',
  'tiktok', 'youtube', 'wechat', 'xiaohongshu', 'whatsapp', 'telegram', 'newsletter', 'partner', 'personal_site', 'other',
] as const
export const growthMedia = [
  '', 'organic', 'referral', 'social', 'organic_social', 'paid_social', 'cpc', 'email', 'ai', 'direct', 'other',
] as const
export const growthCampaigns = [
  '', 'cases', 'cases_2027', 'csc_2027', 'masters_2027', 'mbbs_2027', 'cs_phd_2027',
  'university_2027', 'cs_bachelor_2027', 'first_cohort_14d', 'other',
] as const
