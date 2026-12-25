'use client'

import Link from 'next/link'
import { useState } from 'react'
import { caseCopy } from '@/i18n/application-cases'
import type { IndexedLocale } from '@/i18n/config'
import type { ApplicationCase } from '@/lib/cases/catalog'
import styles from './cases.module.css'

type Summary = Pick<ApplicationCase, 'slug' | 'topic'> & {
  title: string
  profile: string
  degree: ApplicationCase['filters']['degree']
  sources: number
}

export function CaseList({ locale, items }: { locale: IndexedLocale, items: Summary[] }) {
  const [active, setActive] = useState<Summary['topic'] | 'all'>('all')
  const copy = caseCopy[locale]
  const topics = ['all' as const, ...new Set(items.map(item => item.topic))]
  const visible = items.filter(item => active === 'all' || item.topic === active)
  return <>
    <div className={styles.filters} role="group" aria-label={copy.category}>
      {topics.map(topic => <button type="button" key={topic} aria-pressed={active === topic}
        onClick={() => setActive(topic)}>{topic === 'all' ? copy.all : copy.topics[topic]}</button>)}
      <span aria-live="polite">{visible.length} / {items.length}</span>
    </div>
    <ul className={styles.list}>
      {visible.map(item => <li key={item.slug}>
        <Link href={`/${locale}/cases/${item.slug}`} className={styles.entry} data-topic={item.topic}>
          <div className={styles.tagline}>
            <span className={styles.topic}>{copy.topics[item.topic]}</span>
            <span>{copy.degrees[item.degree]}</span>
          </div>
          <h2>{item.title}</h2>
          <p>{item.profile}</p>
          <div className={styles.foot}>
            <span>{copy.references} · {item.sources}</span>
            <strong>{copy.read} <span aria-hidden="true">→</span></strong>
          </div>
        </Link>
      </li>)}
    </ul>
  </>
}
