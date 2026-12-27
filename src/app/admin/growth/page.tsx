import type { Metadata } from 'next'
import { GrowthDashboard } from './GrowthDashboard'
import { applicationCases } from '@/lib/cases/catalog'

export const metadata: Metadata = { title: '来源与转化 · Study in China Atlas' }

export default function GrowthPage() {
  const titles = Object.fromEntries(applicationCases.map(item => [item.slug, item.title.zh]))
  return <GrowthDashboard titles={titles} />
}
