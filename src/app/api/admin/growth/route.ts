import { ADMIN_RESPONSE_HEADERS, requestAdminSession } from '@/lib/admin/auth'
import { growthReport } from '@/lib/growth/server'

export const runtime = 'nodejs'

export async function GET(request: Request) {
  const headers = ADMIN_RESPONSE_HEADERS
  if (!requestAdminSession(request).authenticated) {
    return Response.json({ error: 'unauthorized' }, { status: 401, headers })
  }
  const days = new URL(request.url).searchParams.get('days') ?? '30'
  if (!/^(?:[1-9]|[1-8][0-9]|90)$/.test(days)) {
    return Response.json({ error: 'invalid_days' }, { status: 400, headers })
  }
  try {
    return Response.json(await growthReport(Number(days)), { headers })
  } catch {
    return Response.json({ error: 'growth_unavailable' }, { status: 503, headers })
  }
}
