import { z } from 'zod'
import { ADMIN_RESPONSE_HEADERS as headers, isAdminMutationOrigin, readAdminJson, requestAdminSession } from '@/lib/admin/auth'
import { inquiryDetail, inquiryId, listInquiries, removeInquiry } from '@/lib/feedback/inbox'

export const runtime = 'nodejs'

function fail(status: number) {
  return Response.json({ ok: false }, { status, headers })
}

export async function GET(request: Request) {
  if (!requestAdminSession(request).authenticated) return fail(401)
  const params = new URL(request.url).searchParams
  try {
    if (params.has('id')) {
      const id = inquiryId.safeParse(params.get('id'))
      if (!id.success) return fail(400)
      const item = await inquiryDetail(id.data)
      return item ? Response.json(item, { headers }) : fail(404)
    }
    const offset = params.get('offset') ?? '0'
    if (!/^\d{1,6}$/.test(offset)) return fail(400)
    return Response.json(await listInquiries(Number(offset)), { headers })
  } catch {
    return fail(503)
  }
}

export async function DELETE(request: Request) {
  if (!requestAdminSession(request).authenticated) return fail(401)
  if (!isAdminMutationOrigin(request)) return fail(403)
  const parsed = z.object({ id: inquiryId }).strict().safeParse(await readAdminJson(request).catch(() => null))
  if (!parsed.success) return fail(400)
  try {
    await removeInquiry(parsed.data.id)
    return new Response(null, { status: 204, headers })
  } catch {
    return fail(503)
  }
}
