import type { Metadata } from 'next'
import { Inbox } from './Inbox'

export const metadata: Metadata = { title: '咨询收件箱 · Study in China Atlas', robots: { index: false, follow: false } }

export default function InboxPage() {
  return <Inbox />
}
