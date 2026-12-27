import { ADMIN_RESPONSE_HEADERS, requestAdminSession } from '@/lib/admin/auth'
import { growthReport } from '@/lib/growth/server'
import { visibleSalesMode } from '@/lib/billing/visible-sales'
import { deliverySettings } from '@/lib/feedback/delivery'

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
    const report = await growthReport(Number(days))
    const readiness = { sales: await visibleSalesMode(), delivery: deliverySettings() }
    return Response.json({ ...report, readiness }, { headers })
  } catch {
    return Response.json({ error: 'growth_unavailable' }, { status: 503, headers })
  }
}
