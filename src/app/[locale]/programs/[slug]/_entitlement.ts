import { cookies } from 'next/headers'
import { getEntitlements } from '@/lib/billing/entitlements'
import { loadStudentSession, studentWorkspaceConfigured } from '@/lib/student-account'

export async function checkServerTier2Unlocked(): Promise<boolean> {
  if (!studentWorkspaceConfigured()) return false
  try {
    const cookieStore = await cookies()
    const cookieHeader = cookieStore.getAll().map(item => `${item.name}=${item.value}`).join('; ')
    if (!cookieHeader) return false
    const session = await loadStudentSession(new Request('https://localhost/', { headers: { cookie: cookieHeader } }))
    if (!session) return false
    const entitlement = await getEntitlements(session.subject ?? session.account)
    return entitlement.tier === 'tier2_season' && entitlement.status === 'active'
  } catch {
    return false
  }
}
