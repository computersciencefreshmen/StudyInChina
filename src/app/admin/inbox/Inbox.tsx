'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { InboxMessage, listInquiries } from '@/lib/feedback/inbox'
import styles from '../growth/growth.module.css'

type Page = Awaited<ReturnType<typeof listInquiries>>
const labels: Record<string, string> = {
  'incorrect-data': '纠错', 'broken-link': '链接失效', 'suggest-program': '推荐项目', 'program-inquiry': '项目咨询',
  'application-selection': '选校咨询', 'application-writing': '文书咨询', 'plan-inquiry': '套餐咨询', other: '其他',
}

export function Inbox() {
  const [offset, setOffset] = useState(0)
  const [version, setVersion] = useState(0)
  const [page, setPage] = useState<Page | null>(null)
  const [message, setMessage] = useState<InboxMessage | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  function refresh(next: number) {
    setPage(null)
    setOffset(next)
    setMessage(null)
    setError('')
    setVersion(v => v + 1)
  }

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      const result = await fetch('/api/admin/inbox?offset=' + offset, { signal: controller.signal, cache: 'no-store' })
      if (result.status === 401) return setError('请先登录管理员工作台。')
      if (!result.ok) throw new Error()
      const items = await result.json()
      if (!controller.signal.aborted) setPage(items)
    }
    void load().catch(() => { if (!controller.signal.aborted) setError('暂时无法读取收件箱，请检查连接与存储配置。') })
    return () => controller.abort()
  }, [offset, version])

  async function open(id: string) {
    setBusy(true)
    setMessage(null)
    setError('')
    try {
      const response = await fetch('/api/admin/inbox?id=' + id, { cache: 'no-store' })
      if (!response.ok) throw new Error()
      setMessage(await response.json())
    } catch {
      setError('无法读取此咨询，记录可能已过期。')
    } finally {
      setBusy(false)
    }
  }

  async function remove(id: string) {
    if (!window.confirm('将永久删除这条咨询及其联系方式。确认删除？')) return
    setBusy(true)
    try {
      const response = await fetch('/api/admin/inbox', {
        method: 'DELETE', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }), cache: 'no-store',
      })
      if (!response.ok) throw new Error()
      refresh(offset && page?.items.length === 1 ? offset - 20 : offset)
    } catch {
      setError('删除未完成，请刷新确认。')
    } finally {
      setBusy(false)
    }
  }

  return <main className={styles.dashboard}>
    <Link href="/admin">← 管理员工作台</Link>{' · '}<Link href="/admin/growth">来源与转化</Link>
    <header>
      <h1>咨询收件箱</h1>
      <div className={styles.controls}><button type="button" disabled={busy} onClick={() => refresh(0)}>刷新</button></div>
    </header>
    <p>这里保留邮件未送达时加密保存的咨询，30 天后自动清除。邮箱由访客填写，仅供回复本次咨询，未经验证。请勿打开来历不明的链接。</p>
    {error && <p role="alert">{error}</p>}
    {!page && !error && <p role="status">正在读取…</p>}
    {message && <article className={styles.message}>
      <h2>{labels[message.category] ?? message.category} · {new Date(message.received).toLocaleString('zh-CN')}</h2>
      <p>{message.page} {message.recordId}</p>
      <p style={{ whiteSpace: 'pre-wrap' }}>{message.message}</p>
      {message.source && <p>来源参考 · {message.source}</p>}
      {message.replyEmail && <p>回复邮箱 · {message.replyEmail}</p>}
      <div className={styles.controls}>
        <button type="button" disabled={busy} onClick={() => setMessage(null)}>隐藏详情</button>
        <button type="button" disabled={busy} onClick={() => void remove(message.id)}>删除这条咨询</button>
      </div>
    </article>}
    {page && <>
      {page.items.length ? <div className={styles.table}>
        <table>
          <thead><tr><th>类型</th><th>提交时间</th><th>联系方式</th><th>操作</th></tr></thead>
          <tbody>{page.items.map(item => <tr key={item.id}>
            <th scope="row">{labels[item.category] ?? item.category}
              {item.plan && (item.plan === 'single' ? ' · 单次评估' : ' · 申请季通行证')}</th>
            <td>{new Date(item.received).toLocaleString('zh-CN')}</td><td>{item.canReply ? '已填写' : '未填写'}</td>
            <td className={styles.controls}><button type="button" disabled={busy} onClick={() => void open(item.id)}>查看</button></td>
          </tr>)}</tbody>
        </table></div> : <p>此页没有待查看的咨询。</p>}
      <div className={styles.controls}>
        <button type="button" disabled={busy || !offset} onClick={() => refresh(offset - 20)}>上一页</button>
        <button type="button" disabled={busy || !page.hasMore} onClick={() => refresh(offset + 20)}>下一页</button>
      </div>
    </>}
  </main>
}
