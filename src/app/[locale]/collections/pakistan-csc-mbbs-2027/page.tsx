import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import {
  CollectionPageView,
  CollectionTableSection,
} from '@/components/features/CollectionPageView'
import { DeadlineAlertCapture } from '@/components/features/DeadlineAlertCapture'
import { Badge } from '@/components/ui'
import { getCollectionPageCopy, getCollectionUiLabels } from '@/i18n/collections'
import { formatDate } from '@/lib/data/format'
import { getPakistanPriorityPortals } from '@/lib/collections/muse-collections'
import { buildCollectionJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = getCollectionPageCopy('pakistan-csc-mbbs-2027', locale)
  return pageMetadata(
    locale,
    copy.metaTitle,
    copy.metaDescription,
    'collections/pakistan-csc-mbbs-2027',
  )
}

export default async function PakistanCscMbbsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const copy = getCollectionPageCopy('pakistan-csc-mbbs-2027', locale)
  const ui = getCollectionUiLabels(locale)
  const { releaseDate, featuredUnis } = await getPakistanPriorityPortals(locale)

  const stats: [string, string, string, string] = [
    '~61–75 seats',
    '1 university',
    '$0',
    '$14.90–$19 PPP',
  ]

  const trackRows: Array<[string, string, string, string]> = locale === 'zh' ? [
    ['1. HEC 公派（CSC Type A）', 'FSc/本科高GPA且提早备齐材料者', '全额 CSC：免学费、住宿 + ¥2,500–¥3,500/月津贴（报名 $0）', '巴基斯坦配额极少且往往在 1 月初即截止，不能单押此通道'],
    ['2. 高校自主招生（CSC Type B）', '目标明确且具备套磁信的硕博申请者', '与 Type A 同等全额资助（官方网申 $0；无需向中介交 $2,500）', '同一周期 CSC 仅允许 1 所高校 Type B 在审；1–3 月集中截止'],
    ['3. 省/市/校级奖学金组合', '错失公派或同时多校保底申请者', '免学费或半奖 + 宿舍补贴；生活费约 ¥1,800–¥3,200/月', '支持同时申请多所大学提高成功率'],
    ['4. 英文工科/计算机与 MBBS 自费', '工程、AI 或合规 PMDC 医学直申者', '自费学费约 ¥18,000–¥45,000/年；严格核对 PMDC 与学校银行对公账户', '切勿向个人中介缴纳“占座定金”'],
  ] : [
    ['1. HEC Dispatch (CSC Type A)', 'Top GPA Pakistani nationals applying early in winter', 'Full CSC: tuition + dorm + ¥2,500–¥3,500/mo stipend ($0 portal fee)', 'National HEC quota is tightly limited (~61–75 seats) & often closes Dec–Jan'],
    ['2. Direct University Track (CSC Type B)', 'Master’s / PhD candidates targeting 1 strategic Chinese university', 'Full CSC award administered by host university ($0 portal fee; avoid $2,500+ agents)', 'Strictly 1 active Type B application at submission; most close Jan–Mar'],
    ['3. Provincial & University Freshman Awards', 'Applicants hedging beyond narrow CSC quotas', 'Full or partial tuition waiver + dorm allowance; monthly living ¥1,800–¥3,200', 'Can apply across multiple participating universities concurrently'],
    ['4. Self-Funded CS, Engineering & PMDC MBBS', 'Students prioritizing predictable admission in tech or approved medical tracks', 'Typically ¥18,000–¥45,000/yr tuition paid directly to university `.edu.cn` account', 'Verify PMDC list before MBBS enrollment; never wire to agent accounts'],
  ]

  const jsonLd = buildCollectionJsonLd({
    locale,
    path: `/${locale}/collections/pakistan-csc-mbbs-2027`,
    name: copy.title,
    description: copy.description,
    dateModified: releaseDate,
    breadcrumbs: [
      { name: ui.home, path: `/${locale}` },
      { name: ui.collections, path: `/${locale}/collections` },
      { name: copy.title, path: `/${locale}/collections/pakistan-csc-mbbs-2027` },
    ],
    listName: copy.secondaryTableTitle,
    items: featuredUnis.map((uni) => ({
      name: uni.name,
      path: uni.atlasHref,
    })),
    faqs: copy.faqs,
  })

  return (
    <CollectionPageView
      locale={locale}
      copy={copy}
      ui={ui}
      releaseDate={releaseDate}
      stats={stats}
      primaryCtaHref={`/${locale}/match`}
      secondaryCtaHref={`/${locale}/collections/csc-2027-deadlines`}
      jsonLd={jsonLd}
    >
      <CollectionTableSection
        id="pakistan-2027-tracks"
        title={copy.primaryTableTitle}
        description={copy.primaryTableDescription}
        headings={copy.primaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: 'Pakistan 2027 Strategy', tone: 'jade' }}
      >
        {trackRows.map(([track, fit, cost, rule]) => (
          <tr key={track}>
            <th scope="row">{track}</th>
            <td>{fit}</td>
            <td>{cost}</td>
            <td>{rule}</td>
          </tr>
        ))}
      </CollectionTableSection>

      <CollectionTableSection
        id="pakistan-priority-portals"
        title={copy.secondaryTableTitle}
        description={copy.secondaryTableDescription}
        headings={copy.secondaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.reviewedOfficial, tone: 'gold' }}
      >
        <tr>
          <th scope="row">China Scholarship Council (Official)</th>
          <td>CSC Portal</td>
          <td>
            <a href="https://www.campuschina.org/" target="_blank" rel="noreferrer">
              campuschina.org ↗
            </a>
          </td>
          <td>
            <Badge tone="jade">{ui.verified}</Badge>
          </td>
        </tr>
        {featuredUnis.map((uni) => (
          <tr key={uni.slug}>
            <th scope="row">
              <Link href={uni.atlasHref}>{uni.name}</Link>
            </th>
            <td>{ui.reviewedOfficial}</td>
            <td>
              <a href={uni.officialUrl} target="_blank" rel="noreferrer">
                {ui.admissionsPortal} ↗
              </a>
            </td>
            <td>
              <Badge tone="jade">{ui.verified}</Badge>
              <br />
              <small>{formatDate(uni.verifiedAt, locale, uni.verifiedAt)}</small>
            </td>
          </tr>
        ))}
      </CollectionTableSection>

      <section className="atlas-container atlas-section section-block--tight">
        <DeadlineAlertCapture
          locale={locale}
          targetType="country"
          targetId="pakistan-2027"
          targetLabel="Pakistan 2027 HEC / CSC Type B / MBBS Updates"
        />
      </section>
    </CollectionPageView>
  )
}
