import { NextResponse } from 'next/server'
import { buildCscDeadlinesCsv } from '@/lib/collections/csc-deadlines-csv'
import { getTodayDate } from '@/lib/data/freshness'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request?: Request) {
  const withEvidence = Boolean(request && new URL(request.url).searchParams.get('evidence') === '1')
  const csv = await buildCscDeadlinesCsv(getTodayDate(), withEvidence)

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': withEvidence
        ? 'attachment; filename="csc-2027-deadlines-sources.csv"'
        : 'attachment; filename="csc-2027-deadlines.csv"',
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
