import type { LaunchLocale } from '@/i18n/config'
import {
  growthCampaigns, growthContextSchema, growthMedia, growthSources,
  type GrowthContext, type GrowthEventName,
} from './schema'

const STORAGE_KEY = 'studycn:growth:v1'
const IDLE_MS = 30 * 60 * 1000
type Source = GrowthContext['source']
type Session = { context: GrowthContext; updated: number; sent: string[] }

// Reduce input to known labels before it reaches storage or a network request.
// The dot boundary prevents a host like notchatgpt.com from matching chatgpt.com.
const domains: Partial<Record<Source, string[]>> = {
  chatgpt: ['chatgpt.com', 'chat.openai.com'],
  claude: ['claude.ai'],
  perplexity: ['perplexity.ai'],
  gemini: ['gemini.google.com'],
  copilot: ['copilot.microsoft.com'],
  google: ['google.com', 'google.com.hk', 'google.co.in', 'google.co.uk', 'google.de', 'google.fr', 'google.com.pk', 'google.com.bd', 'google.co.id'],
  bing: ['bing.com'],
  baidu: ['baidu.com'],
  yandex: ['yandex.com', 'yandex.ru'],
  duckduckgo: ['duckduckgo.com'],
  reddit: ['reddit.com', 'redd.it'],
  facebook: ['facebook.com', 'fb.com'],
  instagram: ['instagram.com'],
  linkedin: ['linkedin.com', 'lnkd.in'],
  x: ['x.com', 'twitter.com', 't.co'],
  tiktok: ['tiktok.com'],
  youtube: ['youtube.com', 'youtu.be'],
  wechat: ['weixin.qq.com'],
  xiaohongshu: ['xiaohongshu.com', 'xhslink.com'],
}

const hostLabels = new Map(growthSources.flatMap(source =>
  (domains[source] ?? []).map(domain => [domain, source] as const),
))

function knownHost(host: string): Source {
  // Match the most specific domain first, e.g. Gemini before Google.
  const parts = host.split('.')
  for (let index = 0; index < parts.length - 1; index++) {
    const label = hostLabels.get(parts.slice(index).join('.'))
    if (label) return label
  }
  return 'other'
}

function referrerSource(referrer: string): Source {
  if (!referrer) return 'direct'
  try {
    const link = new URL(referrer)
    if (link.origin === window.location.origin) return 'direct'
    return knownHost(link.hostname)
  } catch {
    return 'other'
  }
}

function defaultMedium(source: Source): GrowthContext['medium'] {
  if (source === 'direct') return 'direct'
  if (source === 'newsletter') return 'email'
  if (['google', 'bing', 'baidu', 'yandex', 'duckduckgo'].includes(source)) return 'organic'
  if (['chatgpt', 'perplexity', 'claude', 'gemini', 'copilot'].includes(source)) return 'ai'
  if (['other', 'partner'].includes(source)) return 'referral'
  return 'social'
}

export function acquisitionLabels(query: string, referrer: string) {
  const params = new URLSearchParams(query)
  const read = (key: string) => params.get(key)?.trim().toLowerCase() ?? ''
  const tag = read('utm_source').slice(0, 254)
  const source = tag
    ? growthSources.find(value => value === tag) ?? (tag === 'twitter' ? 'x' : knownHost(tag))
    : referrerSource(referrer)
  const mediumTag = read('utm_medium')
  const medium = mediumTag ? growthMedia.find(value => value === mediumTag) ?? 'other' : defaultMedium(source)
  const campaignTag = read('utm_campaign')
  const campaign = growthCampaigns.find(value => value === campaignTag) ?? 'other'
  return { source, medium, campaign }
}

function readSession(): Session | undefined {
  const raw = sessionStorage.getItem(STORAGE_KEY)
  if (!raw) return
  try {
    const session = JSON.parse(raw)
    const parsed = growthContextSchema.safeParse(session?.context)
    if (parsed.success && Number.isFinite(session.updated) && Array.isArray(session.sent)) {
      return { context: parsed.data, updated: session.updated, sent: session.sent }
    }
  } catch {
    // A damaged session can be replaced on the next public page view.
  }
}

function recordOnce(session: Session, event: GrowthEventName) {
  const { context, sent } = session
  const key = event === 'visit' ? event : context.caseSlug + ':' + event
  const alreadySent = sent.includes(key)
  if (!alreadySent) sent.push(key)
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  if (alreadySent) return
  // Keep navigation independent of delivery. No account cookies or referring
  // page paths, even when the address contains filters or user-supplied data.
  void fetch('/api/growth/events', {
    method: 'POST', credentials: 'omit', referrerPolicy: 'origin', keepalive: true,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...context, event }),
  }).catch(() => undefined)
}

// Start only from the public locale layout. An action after an idle timeout
// starts a new visit without reusing an old tab's original referrer or UTM.
export function trackGrowth(
  event: GrowthEventName,
  page?: { locale: LaunchLocale; caseSlug?: string },
): GrowthContext | undefined {
  if (typeof window === 'undefined') return
  try {
    const privacy = navigator as Navigator & { globalPrivacyControl?: boolean }
    if (privacy.globalPrivacyControl || privacy.doNotTrack === '1' || privacy.doNotTrack === 'yes'
      || (window as Window & { doNotTrack?: string }).doNotTrack === '1') {
      sessionStorage.removeItem(STORAGE_KEY)
      return
    }
    const previous = readSession()
    const locale = page?.locale ?? previous?.context.locale
    if (!locale) return
    const now = Date.now()
    const active = previous && previous.updated <= now && now - previous.updated < IDLE_MS
    const context = active ? previous.context : {
      sessionId: crypto.randomUUID(),
      ...acquisitionLabels(page ? window.location.search : '', page ? document.referrer : ''),
      locale,
      caseSlug: '',
    }
    if (page) {
      context.locale = page.locale
      if (page.caseSlug) context.caseSlug = page.caseSlug
    }

    const session = { context, updated: now, sent: active ? previous.sent : [] }
    if (!active && event !== 'visit') recordOnce(session, 'visit')
    recordOnce(session, event)
    return context
  } catch {
    // Storage can be denied, full or unavailable. Tracking is optional.
    return
  }
}
