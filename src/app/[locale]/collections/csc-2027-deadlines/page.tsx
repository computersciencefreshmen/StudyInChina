import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import {
  CollectionPageView,
  CollectionTableSection,
} from '@/components/features/CollectionPageView'
import { DeadlineAlertCapture } from '@/components/features/DeadlineAlertCapture'
import { Badge, Card } from '@/components/ui'
import { getCollectionPageCopy, getCollectionUiLabels } from '@/i18n/collections'
import { formatDate } from '@/lib/data/format'
import { getTodayDate } from '@/lib/data/freshness'
import { getCsc2027DeadlinesCollection } from '@/lib/collections/muse-collections'
import { buildCollectionJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = getCollectionPageCopy('csc-2027-deadlines', locale)
  return pageMetadata(
    locale,
    copy.metaTitle,
    copy.metaDescription,
    'collections/csc-2027-deadlines',
  )
}

export default async function Csc2027DeadlinesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const today = getTodayDate()
  const copy = getCollectionPageCopy('csc-2027-deadlines', locale)
  const ui = getCollectionUiLabels(locale)
  const data = await getCsc2027DeadlinesCollection(locale, today)

  const stats: [string, string, string, string] = [
    data.cscTotalCount.toLocaleString(locale),
    data.withDeadlineCount.toLocaleString(locale),
    '¥3,500',
    '$0',
  ]

  const decisionRows: Array<[string, string, string, string]> = locale === 'zh' ? [
    ['官方申报上限', '一般可报 2–3 所院校（由驻外使馆/派送部门统一审核）', '同一周期通常限报 1 所高校自主招生志愿', '登录 campuschina.org 前确认申报类别'],
    ['5 位机构代码（Agency Number）', '填写驻外使馆或派出国家指定代码', '填写目标接收高校的官方 5 位代码', '只以大学 .edu.cn 最新简章或 CSC 官网为准'],
    ['本科新增 CSCA 考核', '适用时按各派出通道及接收校要求提供', '2026/27 起 CSC 本科项目需具备 CSCA 成绩单/报考安排', '报名前先在目标校国际处官网核对必考科目'],
    ['预录取信 / 导师接收函', '部分双边项目建议提供学校预录取', '较多 985/211 高校硕博强烈建议甚至要求导师接收函', '围绕导师近两年论文进行精准学术套磁'],
    ['标准资助与净开销', '免学费 + 校内宿舍 + ¥2,500–¥3,500/月津贴', '全额同享免学费、住宿与分档月津贴', '核对目标城市生活费（西安/南京宽裕，北上深适度自备）'],
  ] : [
    ['Active application cap', 'Typically 2–3 school preferences via embassy / dispatch authority', 'Strictly 1 active university application in Type B submission', 'Confirm track quota before submitting on campuschina.org'],
    ['5-digit Agency Number', 'Country embassy / dispatch agency code', 'Target university’s own 5-digit ISO agency code', 'Use only .edu.cn admissions notices or campuschina.org'],
    ['CSCA exam (Undergrad 2026/27+)', 'Required where specified by sending dispatch & admitting school', 'Mandatory China Scholastic Competency Assessment alignment for CSC undergrad', 'Verify required subjects and dates directly with the university ISO'],
    ['Pre-admission / professor letter', 'Optional or helpful depending on country embassy dispatch', 'Frequently decisive or required for Type B Master’s & PhD tracks', 'Send 150-word research-matched outreach, never mass spam'],
    ['Tuition & monthly stipend', 'Full tuition + dorm/subsidy + ¥2,500–¥3,500/mo stipend', 'Same CSC funding package administered by the admitting school', 'Compare against tier-2 vs. Beijing/Shanghai living costs'],
  ]

  const toolbarCopy = ({
    en: {
      badge: 'Export & interactive tools',
      title: 'Download CSC 2027 deadline dataset (CSV) & check Type A/B rules',
      description: 'Open-data CSV snapshot with verified dates, monthly stipends, and official source URLs, plus our interactive Type A vs. Type B & Agency Number checker.',
      csvLabel: 'Download CSC 2027 Deadlines CSV',
      toolsLabel: 'Open Type A/B & Agency Number Tool',
    },
    zh: {
      badge: '开放数据导出与交互工具',
      title: '下载 CSC 2027 截止日 CSV 数据表 & 核验 Type A/B 机构代码',
      description: '一键导出含官方来源 URL、月津贴标准与核验日期的开放 CSV 表，并可进入交互工具核对 Type A/B 限报与机构代码。',
      csvLabel: '下载 CSC 2027 截止日 CSV',
      toolsLabel: '打开 Type A/B 与机构代码工具',
    },
    ru: {
      badge: 'Экспорт данных и инструменты',
      title: 'Скачать таблицу сроков CSC 2027 (CSV) и проверить Type A/B',
      description: 'Открытый CSV-снимок с подтверждёнными датами, стипендиями и официальными URL, а также калькулятор Type A/B и Agency Number.',
      csvLabel: 'Скачать CSV сроков CSC 2027',
      toolsLabel: 'Инструмент Type A/B и Agency Number',
    },
    de: {
      badge: 'Datenexport & Werkzeuge',
      title: 'CSC-2027-Fristen als CSV laden & Typ A/B prüfen',
      description: 'Offener CSV-Datensatz mit geprüften Fristen, Stipendien und offiziellen Quellen-URLs sowie interaktiver Typ-A/B- & Agency-Number-Check.',
      csvLabel: 'CSC-2027-Fristen als CSV herunterladen',
      toolsLabel: 'Typ-A/B- & Agency-Number-Tool öffnen',
    },
    fr: {
      badge: 'Export & outils interactifs',
      title: 'Télécharger les échéances CSC 2027 (CSV) & vérifier Type A/B',
      description: 'Export CSV ouvert avec dates vérifiées, allocations mensuelles et sources officielles, plus l’assistant Type A/B et Agency Number.',
      csvLabel: 'Télécharger le CSV CSC 2027',
      toolsLabel: 'Ouvrir l’outil Type A/B & Agency Number',
    },
    es: {
      badge: 'Exportación y herramientas',
      title: 'Descargar plazos CSC 2027 (CSV) y revisar Tipo A/B',
      description: 'Archivo CSV abierto con fechas verificadas, estipendios y fuentes oficiales, junto al asistente de Tipo A/B y Agency Number.',
      csvLabel: 'Descargar CSV de plazos CSC 2027',
      toolsLabel: 'Abrir herramienta Tipo A/B y Agency Number',
    },
  })[locale]

  const jsonLd = buildCollectionJsonLd({
    locale,
    path: `/${locale}/collections/csc-2027-deadlines`,
    name: copy.title,
    description: copy.description,
    dateModified: data.releaseDate,
    breadcrumbs: [
      { name: ui.home, path: `/${locale}` },
      { name: ui.collections, path: `/${locale}/collections` },
      { name: copy.title, path: `/${locale}/collections/csc-2027-deadlines` },
    ],
    listName: copy.secondaryTableTitle,
    items: data.universityDeadlines.slice(0, 16).map((row) => ({
      name: `${row.universityName} — ${row.trackLabel}`,
      path: row.universityHref,
    })),
    faqs: copy.faqs,
  })

  const uniTrackCount = data.universityDeadlines.length
  const uniCount = new Set(data.universityDeadlines.map((row) => row.universitySlug)).size
  const uniDatedCount = data.universityDeadlines.filter((row) => row.deadline !== null).length
  const latestUniVerifiedAt = data.universityDeadlines.reduce(
    (latest, row) => (row.verifiedAt > latest ? row.verifiedAt : latest),
    '2026-12-12',
  )

  const universityTableCopy = locale === 'zh' ? {
    title: '2027 届高校 CSC 逐校截止日期、机构代码与导师函要求（.edu.cn 官方核验）',
    description: `已核查 ${uniCount} 所重点 CSC Type B 高校、共 ${uniTrackCount} 条申请赛道（含 ${uniDatedCount} 条精确 2027 截止批次与导师接收函指引）；暂未公布具体日历日的高校均已如实标注核查门户页面（不编造日期）。`,
    headings: ['接收高校与 5 位代码', '奖学金通道与导师接收函', '月度津贴（CSC 标准）', '2027 截止日期与倒计时', '官方 .edu.cn 简章与核查记录'],
    badge: `${uniCount} 所高校 · ${uniTrackCount} 条赛道`,
    verifyOnPortal: '未公布具体日（见右侧官网核查）',
  } : {
    title: 'Verified 2027 CSC Deadlines, Agency Numbers & Professor Letter Rules (.edu.cn)',
    description: `${uniTrackCount} CSC Type B tracks across ${uniCount} universities checked against official .edu.cn / .ac.cn portals through ${latestUniVerifiedAt} (${uniDatedCount} explicit 2027 cutoffs + honest portal-check audit logs for unannounced calendars — never an invented deadline).`,
    headings: ['University & Agency Code', 'CSC Track, Degree & Supervisor Letter', 'Monthly Stipend', '2027 Deadline & Countdown', 'Official .edu.cn Source & Audit Note'],
    badge: `${uniCount} Universities · ${uniTrackCount} Tracks`,
    verifyOnPortal: 'Not announced (verify on .edu.cn)',
  }

  return (
    <CollectionPageView
      locale={locale}
      copy={copy}
      ui={ui}
      releaseDate={data.releaseDate}
      stats={stats}
      primaryCtaHref={`/${locale}/match`}
      secondaryCtaHref={`/${locale}/scholarships`}
      jsonLd={jsonLd}
    >
      <section className="atlas-container atlas-section section-block--tight">
        <Card accent="jade">
          <Badge tone="jade">{toolbarCopy.badge}</Badge>
          <h2 className="atlas-card__title" style={{ marginTop: '0.45rem' }}>{toolbarCopy.title}</h2>
          <p className="atlas-card__description">{toolbarCopy.description}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.85rem' }}>
            <a
              href="/api/collections/csc-2027-deadlines/csv"
              download="csc-2027-deadlines.csv"
              data-testid="csc-csv-download"
              className="atlas-button atlas-button--primary atlas-button--small"
            >
              {toolbarCopy.csvLabel} ↓
            </a>
            <Link
              href={`/${locale}/tools#agency-type-ab`}
              className="atlas-button atlas-button--secondary atlas-button--small"
            >
              {toolbarCopy.toolsLabel} →
            </Link>
          </div>
        </Card>
      </section>

      <CollectionTableSection
        id="csc-university-deadlines"
        title={universityTableCopy.title}
        description={universityTableCopy.description}
        headings={universityTableCopy.headings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: universityTableCopy.badge, tone: 'jade' }}
      >
        {data.universityDeadlines.map((row) => (
          <tr key={row.id} data-testid="csc-university-row">
            <th scope="row">
              <Link href={row.universityHref}>{row.universityName}</Link>
              <br />
              <small>Agency: <code>{row.agencyNumber}</code></small>
            </th>
            <td>
              {row.trackLabel}
              <br />
              <small>{row.degreeScope} · {row.professorLetter}</small>
            </td>
            <td>{row.stipendDisplay}</td>
            <td>
              {row.deadlineFormatted ? (
                <>
                  <time dateTime={row.deadline!}>{row.deadlineFormatted}</time>{' '}
                  <Badge tone={row.urgency.tone}>{row.urgency.label}</Badge>
                </>
              ) : (
                <Badge tone="neutral">{universityTableCopy.verifyOnPortal}</Badge>
              )}
            </td>
            <td>
              <a href={row.officialSourceUrl} target="_blank" rel="noreferrer">
                {ui.officialSource} ↗
              </a>
              <br />
              <small>{row.checkedSourceNote} ({formatDate(row.verifiedAt, locale, row.verifiedAt)})</small>
            </td>
          </tr>
        ))}
      </CollectionTableSection>

      <CollectionTableSection
        id="csc-type-ab-rules"
        title={copy.primaryTableTitle}
        description={copy.primaryTableDescription}
        headings={copy.primaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: 'CSC 2027 & CSCA', tone: 'jade' }}
      >
        {decisionRows.map(([rule, typeA, typeB, check]) => (
          <tr key={rule}>
            <th scope="row">{rule}</th>
            <td>{typeA}</td>
            <td>{typeB}</td>
            <td>{check}</td>
          </tr>
        ))}
      </CollectionTableSection>

      <CollectionTableSection
        id="csc-tracked-deadlines"
        title={copy.secondaryTableTitle}
        description={copy.secondaryTableDescription}
        headings={copy.secondaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.reviewedOfficial, tone: 'gold' }}
      >
        {data.trackedRows.map((row) => (
          <tr key={row.id}>
            <th scope="row">
              <Link href={row.href}>{row.title}</Link>
            </th>
            <td>
              {row.providerLabel}
              {row.universitiesCount > 0 ? ` · ${ui.universitiesCountLabel(row.universitiesCount)}` : ''}
            </td>
            <td>
              {row.tuitionCoverage} · {row.stipendDisplay}
            </td>
            <td>
              {row.deadlineFormatted ? (
                <>
                  <time dateTime={row.deadline!}>{row.deadlineFormatted}</time>{' '}
                  <Badge tone={row.urgency.tone}>{row.urgency.label}</Badge>
                </>
              ) : (
                <Badge tone="neutral">{ui.notAnnounced}</Badge>
              )}
            </td>
            <td>
              <Link href={row.href}>{ui.viewDetails} →</Link>
              {row.officialSourceUrl ? (
                <>
                  {' · '}
                  <a href={row.officialSourceUrl} target="_blank" rel="noreferrer">
                    {ui.officialSource} ↗
                  </a>
                </>
              ) : null}
              <br />
              <small>{formatDate(row.verifiedAt, locale, row.verifiedAt)}</small>
            </td>
          </tr>
        ))}
      </CollectionTableSection>

      <section className="atlas-container atlas-section section-block--tight">
        <DeadlineAlertCapture
          locale={locale}
          targetType="csc-2027"
          targetId="csc-2027-deadlines"
          targetLabel="CSC 2027 Deadlines & CSCA Updates"
        />
      </section>
    </CollectionPageView>
  )
}
