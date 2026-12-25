import { invalidateEntitlementCache } from '@/lib/billing/entitlements'
import { getDurableLedger } from '@/lib/billing/ledger'
import { interactiveChallengeSiteKey, readFeedbackJson } from '@/lib/feedback'
import {
  deleteStudentWorkspace, loadStudentSession, readStudentWorkspace, studentReply, studentWorkspaceConfigured,
  studentWorkspaceOrigin, writeStudentCookie, writeStudentWorkspace,
} from '@/lib/student-account'
import { studentWorkspaceSchema } from '@/lib/student-account-schema'
import { getTodayDate } from '@/lib/data/freshness'
import { getCatalogData } from '@/lib/data/load'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { combineProgramRecords, unifiedCatalogRevision } from '@/lib/unified-programs'

export const runtime = 'nodejs'

export async function GET(request: Request) {
  if (!studentWorkspaceConfigured()) return studentReply({ available: false })
  try {
    const session = await loadStudentSession(request)
    const workspace = session ? await readStudentWorkspace(session) : null
    const siteKey = interactiveChallengeSiteKey()
    return studentReply({ available: true, workspace, ...(siteKey ? { siteKey } : {}) })
  } catch {
    return studentReply({ error: 'unavailable' }, 503)
  }
}

export async function PUT(request: Request) {
  if (!studentWorkspaceOrigin(request)) return studentReply({ error: 'forbidden' }, 403)
  if (!studentWorkspaceConfigured()) return studentReply({ error: 'unavailable' }, 503)
  const parsed = studentWorkspaceSchema.safeParse(await readFeedbackJson(request).catch(() => null))
  if (!parsed.success) return studentReply({ error: 'invalid_request' }, 400)
  try {
    const session = await loadStudentSession(request)
    if (!session) return studentReply({ error: 'unauthorized' }, 401)
    if (parsed.data.favorites.length) {
      const previous = await readStudentWorkspace(session)
      if (!previous) return studentReply({ error: 'unauthorized' }, 401)
      const [data, feed] = await Promise.all([getCatalogData(), getProgramFeedIndex()])
      const today = getTodayDate()
      const { items, aliases } = combineProgramRecords(data, feed.programs, today, unifiedCatalogRevision(data, feed.revision, today))
      const publicIds = new Set(items.map(item => 'collected' in item ? item.collected.id : item.program.id))
      const knownIds = new Set(previous.favorites)
      parsed.data.favorites = parsed.data.favorites.filter(id => publicIds.has(id) || aliases.has(id) || knownIds.has(id))
    }
    const workspace = await writeStudentWorkspace(session, parsed.data)
    if (!workspace) return studentReply({ error: 'unauthorized' }, 401)
    if (workspace === 'conflict') return studentReply({ error: 'conflict' }, 409)
    return studentReply({ workspace })
  } catch {
    return studentReply({ error: 'unavailable' }, 503)
  }
}

export async function DELETE(request: Request) {
  if (!studentWorkspaceOrigin(request)) return studentReply({ error: 'forbidden' }, 403)
  if (!studentWorkspaceConfigured()) return studentReply({ error: 'unavailable' }, 503)
  try {
    const session = await loadStudentSession(request)
    if (!session || !await deleteStudentWorkspace(session)) return studentReply({ error: 'unauthorized' }, 401)
    const subject = session.subject ?? session.account
    try {
      await getDurableLedger().pseudonymizeSubject(subject)
      await invalidateEntitlementCache(subject)
    } catch {
      // Preserve Redis workspace deletion when optional billing stores are unconfigured or mocked.
    }
    return writeStudentCookie(writeStudentCookie(studentReply({ state: 'deleted' }), 'session', ''), 'challenge', '')
  } catch {
    return studentReply({ error: 'unavailable' }, 503)
  }
}
