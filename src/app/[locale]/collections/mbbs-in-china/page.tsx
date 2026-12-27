import Link from 'next/link'
import { mbbsMatchHref } from '@/lib/cases/collections'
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
import { getTodayDate } from '@/lib/data/freshness'
import { getMbbsInChinaCollection } from '@/lib/collections/muse-collections'
import { buildCollectionJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = getCollectionPageCopy('mbbs-in-china', locale)
  return pageMetadata(locale, copy.metaTitle, copy.metaDescription, 'collections/mbbs-in-china')
}

export default async function MbbsInChinaPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const today = getTodayDate()
  const copy = getCollectionPageCopy('mbbs-in-china', locale)
  const ui = getCollectionUiLabels(locale)
  const data = await getMbbsInChinaCollection(locale, today)

  const stats: [string, string, string, string] = [
    data.reviewedCount.toLocaleString(locale),
    data.collectedMedicalCount.toLocaleString(locale),
    '6 yrs',
    'MOE + NMC/PMDC',
  ]

  const licensingRows: Array<[string, string, string, string]> = locale === 'zh' ? [
    ['印度（NMC FMGL 2021）', '须满足毕业后在中国获得同等执业注册资格，极易构成障碍', '至少 54 个月在校课程 + 12 个月完整实习且全程英文授课', '务必先核实印度国家医学委员会最新官方问答与驻华使馆提示'],
    ['巴基斯坦（PMDC）', '须同时位列中国教育部批准英文 MBBS 名单与 PMDC 认可目录', '6 年全英文临床医学 + 合规医院实习', '在 PMDC 官网查询并直接核对高校 .edu.cn 简章'],
    ['孟加拉（BMDC）', '须在 BMDC 认可境外高校名单内且通过本国前置资格核准', '全学制英文授课与完整临床轮转', '入读前向 BMDC 核验当年资格文件'],
    ['尼泊尔（NMC）', '须取得尼泊尔医学理事会前置 Eligibility Certificate', '6 年制包含临床实习与完整成绩单', '报名前先办理 Eligibility 并确认学校备案'],
  ] : [
    ['India (NMC FMGL 2021)', 'Requires eligibility for medical registration/licensure in China (structural barrier for foreign grads)', '54 months coursework + 12 months internship at the same institution in English', 'Verify current Indian Embassy Beijing advisories & NMC FMGL text before paying any fee'],
    ['Pakistan (PMDC)', 'University must appear on both China MOE English MBBS list and current PMDC recognized roster', '6-year English clinical curriculum + teaching hospital internship', 'Cross-check PMDC recognized foreign medical schools portal directly'],
    ['Bangladesh (BMDC)', 'BMDC eligibility certificate & recognized university clearance required prior to enrollment', 'Full English-medium instruction with hospital clinical rotations', 'Confirm active university inclusion with BMDC before remitting fees'],
    ['Nepal (Nepal NMC)', 'Nepal Medical Council eligibility approval required before starting degree abroad', 'Full 6-year clinical program including verified internship', 'Obtain NMC eligibility letter and check MOE English MBBS list'],
  ]

  const jsonLd = buildCollectionJsonLd({
    locale,
    path: `/${locale}/collections/mbbs-in-china`,
    name: copy.title,
    description: copy.description,
    dateModified: data.releaseDate,
    breadcrumbs: [
      { name: ui.home, path: `/${locale}` },
      { name: ui.collections, path: `/${locale}/collections` },
      { name: copy.title, path: `/${locale}/collections/mbbs-in-china` },
    ],
    listName: copy.primaryTableTitle,
    items: data.reviewedItems.slice(0, 15).map((row) => ({
      name: `${row.universityName} — ${row.name}`,
      path: row.atlasHref,
    })),
    faqs: copy.faqs,
  })

  return (
    <CollectionPageView
      locale={locale}
      copy={copy}
      ui={ui}
      releaseDate={data.releaseDate}
      stats={stats}
      primaryCtaHref={mbbsMatchHref(locale)}
      secondaryCtaHref={`/${locale}/programs?degree=bachelor&language=English&discipline=medicine-health`}
      jsonLd={jsonLd}
    >
      <CollectionTableSection
        id="reviewed-medical-programs"
        title={copy.primaryTableTitle}
        description={copy.primaryTableDescription}
        headings={locale === 'zh'
          ? ['MOE 名单高校与 MBBS 项目', '城市与学制', '学费（官网核验）', 'HSK 与英语要求', '官方 .edu.cn 简章']
          : ['University & MOE English MBBS', 'City & Duration', 'Annual Tuition', 'HSK & Language Rules', 'Official .edu.cn Source']}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.reviewedOfficial, tone: 'jade' }}
      >
        {data.reviewedItems.length > 0 ? data.reviewedItems.map((row) => (
          <tr key={row.id} data-testid="moe-mbbs-row">
            <th scope="row">
              <Link href={row.atlasHref}>{row.universityName}</Link>
              <br />
              <small>{row.name}</small>
              <br />
              <Badge tone="jade">{row.moeRosterBadge}</Badge>
            </th>
            <td>
              {row.cityName ?? '—'}
              <br />
              <small>{row.durationDisplay}</small>
            </td>
            <td>{row.tuition}</td>
            <td>
              <span>{row.hskRule}</span>
              <br />
              <small>{row.englishRequirement}</small>
            </td>
            <td>
              <a href={row.portalUrl} data-growth-event="official_open" target="_blank" rel="noreferrer">
                {ui.officialSource} ↗
              </a>
              <br />
              <small>{formatDate(row.verifiedAt, locale, row.verifiedAt)}</small>
            </td>
          </tr>
        )) : (
          <tr>
            <th scope="row">
              <Link href={`/${locale}/programs?discipline=medicine-health`}>{ui.viewDetails} →</Link>
            </th>
            <td colSpan={4}>{ui.notAnnounced}</td>
          </tr>
        )}
      </CollectionTableSection>

      <CollectionTableSection
        id="mbbs-licensing-check"
        title={copy.secondaryTableTitle}
        description={copy.secondaryTableDescription}
        headings={copy.secondaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: 'Compliance & Anti-Scam', tone: 'gold' }}
      >
        {licensingRows.map(([country, constraint, rule, action]) => (
          <tr key={country}>
            <th scope="row">{country}</th>
            <td>{constraint}</td>
            <td>{rule}</td>
            <td>{action}</td>
          </tr>
        ))}
      </CollectionTableSection>

      {data.collectedLeads.length > 0 ? (
        <CollectionTableSection
          id="collected-medical-leads"
          title={locale === 'zh' ? '第三方平台采集医学与 MBBS 线索（需在大学官网核实）' : 'Collected Third-Party MBBS & Medical Leads (Verify on University Portal)'}
          description={locale === 'zh' ? '严格与上述官方核验项目分区展示，申请及汇款前请直接对照大学 .edu.cn 官网与 MOE/NMC/PMDC 名单核查。' : 'Kept strictly separate from university-reviewed records; always verify MOE English MBBS approval, NMC/PMDC status, and tuition directly on the university .edu.cn portal.'}
          headings={locale === 'zh' ? ['项目线索', '院校', '来源平台', '来源所列学费', '来源页'] : ['Program Lead', 'Institution', 'Source', 'Tuition (Source)', 'Origin Link']}
          scrollHint={ui.tableScrollHint}
          badge={{ label: ui.collectedLead, tone: 'blue' }}
        >
          {data.collectedLeads.map((lead) => (
            <tr key={lead.id}>
              <th scope="row">
                <Link href={lead.href}>{lead.name}</Link>
              </th>
              <td>{lead.schoolName}</td>
              <td>{lead.provider}</td>
              <td><span data-nosnippet="">{lead.tuition || ui.notAnnounced}</span></td>
              <td>
                <Link href={lead.href}>{ui.viewDetails} →</Link>
                {lead.sourceUrl ? (
                  <>
                    {' · '}
                    <a href={lead.sourceUrl} target="_blank" rel="noreferrer">{ui.sourceAttribution} ↗</a>
                  </>
                ) : null}
              </td>
            </tr>
          ))}
        </CollectionTableSection>
      ) : null}

      <section className="atlas-container atlas-section section-block--tight">
        <DeadlineAlertCapture
          locale={locale}
          targetType="mbbs"
          targetId="mbbs-in-china-2027"
          targetLabel="MBBS in China 2027 & Licensing Updates"
        />
      </section>
    </CollectionPageView>
  )
}
