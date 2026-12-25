'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { growthReport } from '@/lib/growth/server'
import styles from './growth.module.css'

type Report = Awaited<ReturnType<typeof growthReport>>
type Counts = Report['totals']

const metrics = [
  ['visit', '访问'], ['cases_view', '案例库'], ['case_view', '查看案例'],
  ['source_open', '核对来源'], ['case_match_click', '进入匹配'], ['case_activated', '案例激活'],
  ['activation_rate', '激活率'], ['match_start', '提交匹配'], ['match_complete', '匹配完成'],
  ['match_with_results', '获得结果'], ['match_verified', '有已核验匹配'],
  ['program_view', '项目详情'], ['save', '收藏'], ['compare', '比较'],
  ['sign_in', '登录'], ['pricing_view', '看价格'], ['checkout_start', '发起结账'],
  ['purchase', '正式付款'], ['purchase_test', '测试付款'],
] as const

function display(counts: Counts, key: string) {
  if (key === 'activation_rate') {
    return counts.case_view ? `${(counts.case_activated / counts.case_view * 100).toFixed(1)}%` : '—'
  }
  return (counts[key] ?? 0).toLocaleString('zh-CN')
}

export function GrowthDashboard({ titles }: { titles: Record<string, string> }) {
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
    setState('loading')
    setDays(period)
    setRevision(v => v + 1)
  }

  const report = typeof state === 'object' ? state : null
  const rows: Array<Report['rows'][number] | Report['bySource'][number]> | null = report && (detail
    ? report.rows.filter(row => !caseSlug || caseSlug === row.caseSlug)
    : report.bySource).slice().sort((a, b) => detail
    ? b.counts.case_view - a.counts.case_view : b.counts.visit - a.counts.visit)

  return <main className={styles.dashboard}>
    <Link href="/admin">← 管理员工作台</Link>
    <header>
      <h1>来源与转化</h1>
      <div className={styles.controls}>
        <select aria-label="统计区间" value={days} onChange={e => refresh(Number(e.target.value))}>
          {[1, 7, 30, 90].map(n => <option value={n} key={n}>近 {n} 天</option>)}
        </select>
        <button type="button" disabled={state === 'loading'} onClick={() => refresh(days)}>刷新数据</button>
      </div>
    </header>
    {state === 'loading' && <p role="status">正在统计会话…</p>}
    {state === 'login' && <p role="alert">请先<Link href="/admin">登录管理员工作台</Link>，再返回本页查看。</p>}
    {state === 'error' && <p role="alert">统计暂时不可用。请检查数据库配置或稍后重试。</p>}
    {report && <>
      <p>全站 · {new Date(report.since).toLocaleString('zh-CN')} 至 {new Date(report.until).toLocaleString('zh-CN')}（本地时间）</p>
      <dl className={styles.summary}>
        {metrics.filter(([key]) => ['visit', 'case_view', 'case_activated', 'activation_rate', 'purchase', 'purchase_test'].includes(key))
          .map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{display(report.totals, key)}</dd></div>)}
      </dl>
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
