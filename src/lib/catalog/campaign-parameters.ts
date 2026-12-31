// Campaign labels do not change catalogue content. Keep the list explicit so
// unknown parameters and real filters still use the conservative noindex gate.
export const campaignParameters = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'utm_id',
  'utm_source_platform',
])
