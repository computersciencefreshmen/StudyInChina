import Link from 'next/link'
import { mbbsMatchHref } from '@/lib/cases/collections'
import { hecCall, hecStats, hecStatus, hecSummary } from '@/lib/collections/hec-2027'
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

  const checked = releaseDate > hecCall.reviewedOn ? releaseDate : hecCall.reviewedOn
  const hecLabel = hecStatus(locale, new Date())
  const trackRows: Array<[string, string, string, string]> = locale === 'zh' ? [
    ['1. HEC 提名（CSC A 类）', '通过巴基斯坦 HEC 申请的本硕博学生', '按当期简章核对覆盖项目与个人支出', '2027 年 1 月 5 日 16 时，巴基斯坦时间'],
    ['2. 高校申请（CSC B 类）', '已选定高校和专业的申请人', '核查学校是否另收申请费', '分别查看高校与 CSC 材料要求'],
    ['3. 省、市和校级奖学金', '希望比较不同资助方案的学生', '核对学费减免、住宿和续领条件', '先确认资助能否与其他奖项同时领取'],
    ['4. 自费计算机或临床医学本科', '能承担学费和日常开支的学生', '按具体专业分别列出学费、住宿、保险和生活费', '学医前请向 PMDC 核实学校及专业的当期要求'],
  ] : locale === 'ru' ? [
    ['1. HEC (CSC A)', 'Бакалавриат, магистратура и аспирантура через HEC', 'Проверьте покрытие и личные расходы', '5 января 2027 года, 16:00 по Пакистану'],
    ['2. Через вуз (CSC B)', 'Если вы уже выбрали вуз и программу', 'Уточните взнос за заявку в вуз', 'Проверьте требования CSC и вуза отдельно'],
    ['3. Стипендии города, провинции и вуза', 'Для сравнения разных вариантов', 'Уточните скидку, жильё и продление', 'Проверьте совместимость с другими стипендиями'],
    ['4. Платное обучение', 'Информатика или медицина', 'Учтите обучение, жильё, страховку и питание', 'Уточните требования PMDC для медицинской программы'],
  ] : [
    ['1. HEC nomination (CSC Type A)', 'Bachelor’s, master’s and PhD applicants using HEC', 'Check what the current award covers and which costs remain', '5 January 2027, 16:00 Pakistan time'],
    ['2. University route (CSC Type B)', 'Students who have selected a program', 'Check for a separate university application fee', 'Check the university and CSC submission steps separately'],
    ['3. Provincial and university awards', 'Applicants comparing other sources of funding', 'Check tuition waivers, housing and renewal terms', 'Ask whether awards can be combined'],
    ['4. Self-funded computing or MBBS', 'Students planning to pay tuition and living costs', 'Budget for tuition, housing, insurance and living costs separately', 'Confirm the current medical program requirements with PMDC'],
  ]

  const jsonLd = buildCollectionJsonLd({
    locale,
    path: `/${locale}/collections/pakistan-csc-mbbs-2027`,
    name: copy.title,
    description: copy.description,
    dateModified: checked,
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
      releaseDate={checked}
      stats={hecStats}
      primaryCtaHref={`/${locale}/match`}
      secondaryCtaHref={`/${locale}/collections/csc-2027-deadlines`}
      jsonLd={jsonLd}
    >
      <section className="atlas-container atlas-section section-block--tight">
        <div className="notice">
          <strong>{hecLabel}</strong>{' · '}
          <time dateTime={hecCall.closesAt}>05 Jan 2027 · 16:00 PKT</time>
          <p>{hecSummary[locale]}</p>
          <a className="text-link" href={hecCall.url} target="_blank" rel="noreferrer" data-growth-event="official_open">
            HEC 2027/28 · {ui.officialSource} ↗
          </a>{' · '}
          <Link className="text-link" href={mbbsMatchHref(locale)} data-growth-event="collection_match_click">
            {getCollectionPageCopy('mbbs-in-china', locale).primaryCtaLabel} →
          </Link>
        </div>
      </section>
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
            <a data-growth-event="official_open" href="https://www.campuschina.org/" target="_blank" rel="noreferrer">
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
              <a href={uni.officialUrl} data-growth-event="official_open" target="_blank" rel="noreferrer">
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
