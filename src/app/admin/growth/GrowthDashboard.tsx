'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { growthReport } from '@/lib/growth/server'
import { entryPages } from '@/lib/growth/entries'
import { growthSnapshot } from '@/lib/growth/snapshot'
import { inquiryReview, matchingReview, reviewMinimum } from '@/lib/growth/landing-diagnostics'
import type { salesMode } from '@/lib/billing/availability'
import type { deliverySettings } from '@/lib/feedback/delivery'
import styles from './growth.module.css'

type Readiness = { sales: ReturnType<typeof salesMode>; delivery: ReturnType<typeof deliverySettings> }
type Report = Awaited<ReturnType<typeof growthReport>> & { readiness?: Readiness }
type Counts = Report['totals']

const metrics = [
  ['visit', '访问'], ['cases_view', '案例库'], ['case_view', '查看案例'],
  ['source_open', '核对来源'], ['case_match_click', '进入匹配'], ['case_activated', '案例激活'],
  ['activation_rate', '激活率'], ['match_start', '提交匹配'], ['match_complete', '匹配完成'],
  ['match_with_results', '获得结果'], ['match_verified', '有已核验匹配'],
  ['program_view', '项目详情'], ['save', '收藏'], ['compare', '比较'],
  ['university_view', '院校详情'], ['school_match_click', '从院校去匹配'], ['scholarship_view', '奖学金详情'],
  ['collection_case_click', '专题到案例'], ['collection_match_click', '专题到匹配'], ['csc_export_click', '点击下载 CSC 表'],
  ['official_open', '访问官方来源'], ['match_view', '匹配页'], ['match_empty', '曾无匹配'], ['match_failed', '匹配报错'],
  ['coverage_check', '查评估范围'], ['single_interest', '单校意向'], ['season_interest', '申请季意向'],
  ['contact_view', '联系页'], ['contact_start', '发送留言'], ['contact_submitted', '已收到留言'],
  ['plan_inquiry', '套餐咨询'], ['program_inquiry', '项目咨询'], ['service_inquiry', '服务咨询'], ['contact_failed', '留言失败'],
  ['sign_in', '登录'], ['pricing_view', '看价格'], ['checkout_start', '发起结账'],
  ['checkout_auth', '结账需要登录'], ['checkout_ready', '支付页就绪'], ['checkout_pending', '权益待确认'], ['checkout_failed', '结账失败'],
  ['purchase', '正式付款'], ['purchase_test', '测试付款'],
] as const

function display(counts: Counts, key: string) {
  if (key === 'activation_rate') {
    return counts.case_view ? `${(counts.case_activated / counts.case_view * 100).toFixed(1)}%` : '—'
  }
  return (counts[key] ?? 0).toLocaleString('zh-CN')
}

const dimensions = {
  landing: '首次落地页', page: '重点页面', channelPage: '来源与重点页面', source: '首次来源',
  medium: '媒介', campaign: '活动', locale: '首次语言',
  firstCase: '按来源、语言和媒介比较首访案例',
}
const entryLabels: Record<string, string> = {
  home: '首页', case: '案例', university: '院校详情', program: '项目详情', scholarship: '奖学金详情',
  country: '国家指南', guide: '申请指南', collection: '专题', city: '城市', directory: '目录',
  tools: '工具', match: '匹配', pricing: '价格', contact: '联系', other: '其他', unknown: '未记录',
}
type Funnel = Report['conversion']['all']
type Step = [label: string, numerator: keyof Funnel, denominator: keyof Funnel]
const phases: Record<string, Step[]> = {
  获客效果: [
    ['提交匹配 / 访问', 'attempts', 'visits'], ['有已核验项目 / 访问', 'verified', 'visits'],
    ['有已核验项目并收藏或比较 / 访问', 'verifiedShortlists', 'visits'],
    ['套餐咨询 / 访问', 'inquiries', 'visits'], ['正式付款 / 访问', 'paid', 'visits'],
  ],
  匹配与选校: [
    ['提交匹配 / 访问', 'attempts', 'visits'], ['有结果 / 提交', 'successful', 'attempts'],
    ['有已核验项目 / 有结果', 'verified', 'results'], ['仍无结果 / 提交', 'noResults', 'attempts'],
    ['出错且未获结果 / 提交', 'matchErrors', 'attempts'],
    ['收藏或比较 / 有已核验项目', 'verifiedShortlists', 'verified'],
    ['同时点击来源 / 已核验且收藏或比较', 'verifiedChecks', 'verifiedShortlists'],
    ['套餐咨询 / 有已核验项目', 'verifiedInquiries', 'verified'],
  ],
  价格与咨询: [
    ['查看价格 / 访问', 'prices', 'visits'],
    ['查看价格 / 有结果', 'resultPrices', 'results'], ['选择咨询 / 看价格', 'priceInterest', 'prices'],
    ['收到咨询 / 选择咨询', 'interestInquiries', 'interest'], ['收到留言 / 尝试发送', 'received', 'messages'],
    ['失败且未收到 / 尝试发送', 'lost', 'messages'],
    ['套餐咨询 / 访问', 'inquiries', 'visits'], ['套餐咨询 / 看价格', 'priceInquiries', 'prices'],
  ],
  结账与付款: [
    ['发起结账 / 看价格', 'priceStarts', 'prices'], ['支付页就绪 / 发起', 'ready', 'starts'],
    ['正式付款 / 发起', 'converted', 'starts'], ['正式付款 / 访问', 'paid', 'visits'],
  ],
}

function Configuration({ sales, delivery }: Readiness) {
  const blocked = !delivery.limiter || delivery.challenge === 'incomplete' || (!delivery.email && !delivery.inbox)
  return <section className={styles.readiness} aria-label="商业化配置">
    <div>
      <strong>{sales === 'live' ? '正式结账配置已就绪' : sales === 'preview' ? '预览环境' : '当前仅接受咨询'}</strong>
      <p>{sales === 'inquiry' ? '先看套餐咨询和留言送达率。未开放收款时，付款数不能用来判断价格是否合适。'
        : '付款以支付方回传并经服务器验证的入账事件为准。'}</p>
    </div>
    <div>
      <strong>{blocked ? '请检查留言配置' : delivery.email ? '已配置邮件投递' : '请在后台收取留言'}</strong>
      <p>{delivery.inbox ? <><Link href="/admin/inbox">加密收件箱</Link>保留留言 30 天。{!delivery.email && '目前没有邮件提醒。'}</>
        : '未配置加密收件箱。'}{!delivery.email && !delivery.inbox && '尚无接收渠道。'}
        {!delivery.limiter && '限流配置不完整。'}{delivery.challenge === 'incomplete' && '验证码配置不完整。'}
        {delivery.challenge === 'off' && '未启用验证码。'}</p>
    </div>
  </section>
}

function rowName(group: keyof typeof dimensions, label: string) {
  if (label === '全站') return label
  if (group === 'landing') return entryLabels[label] ?? label
  if (group === 'firstCase') {
    const [source, language, medium, key] = label.split('/')
    const page = Object.hasOwn(entryPages, key) ? entryPages[key as keyof typeof entryPages] : ''
    return [source, language, medium || '未标注媒介', page.replace(/^cases\//, '')].join(' · ')
  }
  if (group !== 'channelPage' && group !== 'page') return label
  const [source, key] = group === 'channelPage' ? label.split('/') : ['', label]
  const path = Object.hasOwn(entryPages, key) ? entryPages[key as keyof typeof entryPages] : '其他页面'
  return source ? source + ' · ' + path : path
}

function EntryReview({ rows }: { rows: Report['conversion']['landing'] }) {
  if (!rows?.length) return null
  const count = (value: number) => Number.isSafeInteger(value) && value >= 0 ? value : '—'
  return <details className={styles.review} open>
    <summary>按首次落地类型定位流失</summary>
    <p>按首访次数排列，覆盖各类型下的所有页面。每行提示该类入口缺失会话数最多的匹配环节。
      少于 {reviewMinimum} 次访问时暂缓排序。这个门槛只用于安排复查，不代表结果有统计显著性。</p>
    <div className={styles.table} role="region" aria-label="首次落地类型诊断" tabIndex={0}>
      <table>
        <thead><tr>
          <th scope="col">首访入口</th>
          <th scope="col">优先检查的匹配环节</th>
          <th scope="col">收到套餐咨询的会话</th>
        </tr></thead>
        <tbody>{rows.map(({ label, counts }) => <tr key={label}>
          <th scope="row">{rowName('landing', label)} · {count(counts.visits)} 次</th>
          <td>
            {matchingReview(label, counts)}
            <small>提交 {count(counts.attempts)} · 有结果 {count(counts.results)} · 已核验 {count(counts.verified)}
              {' · '}已核验且收藏或比较 {count(counts.verifiedShortlists)}</small>
          </td>
          <td>{count(counts.inquiries)} 次<small>{inquiryReview(counts)}</small></td>
        </tr>)}</tbody>
      </table>
    </div>
    <p>缺口按同次访问中未记录的动作计算，可能涉及查阅后直接离开或漏记。咨询独立统计，学生无需先匹配或收藏。请用下方转化表复核各步分母。</p>
  </details>
}

function ConversionTable({ conversion }: { conversion: Report['conversion'] }) {
  const [group, setGroup] = useState<keyof typeof dimensions>('landing')
  const [phase, setPhase] = useState('匹配与选校')
  const steps = phases[phase] ?? Object.values(phases).flat().filter(([title], i, all) =>
    all.findIndex(([name]) => name === title) === i)
  const rows = conversion[group] ?? []
  const total = conversion.all
  if (!total.visits) return <p>当前区间没有可归因的访问，暂不计算转化率。</p>
  return <>
    <header>
      <h2>同一会话转化率</h2>
      <div className={styles.controls}>
        <select aria-label="查看转化阶段" value={phase} onChange={event => setPhase(event.target.value)}>
          {Object.keys(phases).map(label => <option key={label}>{label}</option>)}
          <option>全部阶段</option>
        </select>
        <select aria-label="转化率分组" value={group} onChange={event => setGroup(event.target.value as keyof typeof dimensions)}>
          {Object.entries(dimensions).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </div>
    </header>
    {Number.isFinite(total.verifiedShortlists) && <p>
      全站有 {total.verified} 次访问获得已核验匹配，其中 {total.verifiedShortlists} 次还发生收藏或比较，
      这部分访问中有 {total.verifiedChecks} 次点击了来源链接。无法据此确认是同一个项目或已完成申请。
    </p>}
    <p>分子和分母要求在同次访问、同一统计期内出现，不要求先后顺序。仅统计记录到首访的会话。没有分母时显示“—”，小样本请先看次数。</p>
    {group === 'firstCase' && <p>{rows.length
      ? '全站包含其他入口。其余各行只统计第一站就是案例详情的访问，每次访问只归入第一篇。先固定来源、语言和媒介，切换到“获客效果”比较。'
      : '本期暂无从已知案例详情开始的访问。全站一行包含其他入口。'}</p>}
    <div className={styles.table} role="region" aria-label="按渠道分析匹配、咨询和付款" tabIndex={0}>
      <table>
        <thead><tr><th scope="col">{dimensions[group]}</th><th scope="col">访问</th>
          {steps.map(([label]) => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{[{ label: '全站', counts: total }, ...rows].map(({ label, counts }) => <tr key={label}>
          <th scope="row">{rowName(group, label)}</th><td>{counts.visits}</td>
          {steps.map(([title, numerator, denominator]) => <td key={title}>
            {counts[denominator] && Number.isFinite(counts[numerator]) ? <>
              {(counts[numerator] * 100 / counts[denominator]).toFixed(1)}%
              <small>{counts[numerator]} / {counts[denominator]}</small>
            </> : '—'}
          </td>)}
        </tr>)}</tbody>
      </table>
    </div>
    <p>“仍无结果”仅统计至少一次返回空列表且没有任何成功结果的会话。套餐咨询以表单被接收为准。支付页就绪、等待确认及测试付款均不计入正式付款。</p>
  </>
}

export function GrowthDashboard({ titles }: { titles: Record<string, string> }) {
  const [exportError, setExportError] = useState(false)
  const [days, setDays] = useState(30)
  const [revision, setRevision] = useState(0)
  const [state, setState] = useState<Report | 'loading' | 'login' | 'error'>('loading')
  const [detail, setDetail] = useState(false)
  const [caseSlug, setCaseSlug] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch(`/api/admin/growth?days=${days}`, { cache: 'no-store', signal: controller.signal })
        if (controller.signal.aborted) return
        if (response.status === 401) return setState('login')
        if (!response.ok) throw new Error()
        const data: Report = await response.json()
        if (!controller.signal.aborted) setState(data)
      } catch {
        if (!controller.signal.aborted) setState('error')
      }
    }
    void load()
    return () => controller.abort()
  }, [days, revision])

  function refresh(period: number) {
    setExportError(false)
    setState('loading')
    setDays(period)
    setRevision(v => v + 1)
  }

  const report = typeof state === 'object' ? state : null
  const rows: Array<Report['rows'][number] | Report['bySource'][number]> | null = report && (detail
    ? report.rows.filter(row => !caseSlug || caseSlug === row.caseSlug)
    : report.bySource).slice().sort((a, b) => detail
    ? b.counts.case_view - a.counts.case_view : b.counts.visit - a.counts.visit)

  function download() {
    if (!report?.conversion) return
    setExportError(false)
    try {
      const snapshot = growthSnapshot(report)
      const url = URL.createObjectURL(new Blob([JSON.stringify(snapshot)], { type: 'application/json' }))
      try {
        const a = document.createElement('a')
        a.download = 'atlas-growth-' + days + 'd-' + snapshot.until.slice(0, 10) + '.json'
        a.href = url
        a.click()
      } finally {
        window.setTimeout(() => URL.revokeObjectURL(url), 1000)
      }
    } catch {
      setExportError(true)
    }
  }

  return <main className={styles.dashboard}>
    <Link href="/admin">← 管理员工作台</Link>{' · '}<Link href="/admin/inbox">咨询收件箱</Link>
    <header>
      <h1>来源与转化</h1>
      <div className={styles.controls}>
        <select aria-label="统计区间" value={days} onChange={e => refresh(Number(e.target.value))}>
          {[1, 7, 14, 30, 90].map(n => <option value={n} key={n}>近 {n} 天</option>)}
        </select>
        <button type="button" disabled={state === 'loading'} onClick={() => refresh(days)}>刷新数据</button>
        {report?.conversion && <button type="button" onClick={download}>导出转化汇总 JSON</button>}
      </div>
    </header>
    {exportError && <p role="alert">未能导出完整的转化数据，请刷新后再试。</p>}
    {state === 'loading' && <p role="status">正在统计会话…</p>}
    {state === 'login' && <p role="alert">请先<Link href="/admin">登录管理员工作台</Link>，再返回本页查看。</p>}
    {state === 'error' && <p role="alert">统计暂时不可用。请检查数据库配置或稍后重试。</p>}
    {report && <>
      {report.readiness && <Configuration {...report.readiness} />}
      <p>全站 · {new Date(report.since).toLocaleString('zh-CN')} 至 {new Date(report.until).toLocaleString('zh-CN')}（本地时间）</p>
      {report.conversion && <p>导出包含全站、来源及首访案例的汇总次数，可用来复盘渠道。文件不含咨询内容、会话标识或订单。仅供内部使用。</p>}
      <dl className={styles.summary}>
        {metrics.filter(([key]) => ['visit', 'activation_rate', 'match_verified', 'pricing_view', 'plan_inquiry', 'purchase', 'purchase_test'].includes(key))
          .map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{display(report.totals, key)}</dd></div>)}
      </dl>
      {report.conversion && <>
        <EntryReview rows={report.conversion.landing} />
        <ConversionTable conversion={report.conversion} />
      </>}
      <h2>各阶段会话数</h2>
      <p>案例激活指同一会话在统计期内查看某篇案例、从中点击 AI 匹配并获得匹配结果。激活率以查看案例的会话数为分母，按事件交集统计，不要求严格先后顺序。</p>
      <div className={styles.controls}>
        <button type="button" aria-pressed={!detail} onClick={() => setDetail(false)}>按来源</button>
        <button type="button" aria-pressed={detail} onClick={() => setDetail(true)}>按案例与活动</button>
        {detail && <select aria-label="选择案例" value={caseSlug} onChange={e => setCaseSlug(e.target.value)}>
          <option value="">全部案例及其他访问</option>
          {Object.entries(titles).map(([slug, title]) => <option key={slug} value={slug}>{title}</option>)}
        </select>}
      </div>
      {rows?.length ? <div className={styles.table} role="region" tabIndex={0} aria-label="可横向滚动查看各阶段会话数">
        <table>
          <thead><tr><th scope="col">{detail ? '来源 / 媒介 / 活动 / 案例' : '首次来源'}</th>
            {metrics.map(([key, label]) => <th key={key} scope="col">{label}</th>)}</tr></thead>
          <tbody>{rows.map(row => {
            const group = 'caseSlug' in row ? row : null
            return <tr key={JSON.stringify([row.source, group?.medium, group?.campaign, group?.caseSlug])}>
              <th scope="row">{row.source}
                {group && <> / {group.medium || '—'} / {group.campaign || '—'}
                  <small>{group.caseSlug ? <Link href={`/zh/cases/${group.caseSlug}`}>{titles[group.caseSlug] ?? group.caseSlug}</Link> : '未关联案例'}</small>
                </>}
              </th>
              {metrics.map(([key]) => <td key={key}>{display(row.counts, key)}</td>)}
            </tr>
          })}</tbody>
        </table>
      </div> : <p role="status">当前区间或所选案例暂无记录。</p>}
      <section>
        <h2>如何读这张表</h2>
        <p>“获得结果”包含条件无冲突但仍需核实的项目。“有已核验匹配”要求至少一个项目来源已核验，且所选条件没有未知项。两者都不代表获得录取。</p>
        <p>数字是各阶段去重后的会话数。来源按首次访问保留，后续操作归到最近浏览的案例。一个会话可能涉及多篇案例，请勿将各行相加。全站指标不随案例筛选变化。</p>
        <p>正式付款和测试付款分开统计。只计入 24 小时内能关联到结账、通过支付方验签并已入账的正金额付款会话，不能用来计算订单量或退款后的净收入。停用追踪或网络中断可能导致漏记。</p>
      </section>
    </>}
  </main>
}
