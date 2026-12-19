import 'server-only'

const endpoints = {
  cn: 'https://api.minimax.cn/anthropic/v1/messages',
  global: 'https://api.minimax.io/anthropic/v1/messages',
} as const
const model = 'MiniMax-M4'

function resolveEndpoint() {
  const region = process.env.CV_MINIMAX_REGION?.trim() || 'cn'
  if (region !== 'cn' && region !== 'global') throw new Error('cv_provider_configuration_invalid')
  return endpoints[region]
}

function extractJsonObject(raw: string): unknown {
  const cleaned = raw.replace(/^\x60{3}(?:json)?\s*|\s*\x60{3}$/giu, '').trim()
  try {
    return JSON.parse(cleaned)
  } catch {
    const start = cleaned.indexOf('{')
    const end = cleaned.lastIndexOf('}')
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1))
      } catch {
        throw new Error('cv_provider_json_invalid')
      }
    }
    throw new Error('cv_provider_result_invalid')
  }
}

export async function callMiniMaxJson(
  key: string,
  options: {
    system: string
    userPayload: object
    effort: 'low' | 'medium'
    maxTokens: number
    timeoutMs: number
    maxBodyChars: number
    adaptiveThinking?: boolean
  },
  fetcher: typeof fetch = fetch,
) {
  const endpoint = resolveEndpoint()
  let response: Response
  try {
    response = await fetcher(endpoint, {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json', 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model,
        max_tokens: options.maxTokens,
        ...(options.adaptiveThinking ? { thinking: { type: 'adaptive' }, stream: false } : {}),
        output_config: { effort: options.effort },
        system: options.system,
        messages: [{ role: 'user', content: JSON.stringify(options.userPayload) }],
      }),
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(options.timeoutMs),
    })
  } catch (error) {
    if (error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError')) {
      throw new Error('cv_provider_timeout')
    }
    throw new Error('cv_provider_network_error')
  }
  if (!response.ok) throw new Error(`cv_provider_http_${response.status}`)
  const result = await response.json() as {
    model?: string
    stop_reason?: string
    content?: Array<{ type?: string; text?: string }>
  }
  if (result.model !== model) throw new Error('cv_provider_result_invalid')
  if (result.stop_reason !== 'end_turn') {
    throw new Error(options.adaptiveThinking ? `cv_provider_stop_${String(result.stop_reason ?? 'unknown').toLowerCase()}` : 'cv_provider_result_invalid')
  }
  const body = result.content?.filter(block => block.type === 'text').map(block => block.text ?? '').join('').trim()
  if (!body || body.length > options.maxBodyChars) throw new Error('cv_provider_result_invalid')
  return extractJsonObject(body)
}
