'use client'

import { useRouter } from 'next/navigation'
import { LinkButton } from '@/components/ui/Button'

// A page number is a durable public URL. Only an in-progress navigation
// needs the snapshot check. Do not put a changing digest in crawled hrefs.
export function ProgramPageLink({ href, revision, rel, label }: {
  href: string; revision: string; rel: 'prev' | 'next'; label: string
}) {
  const router = useRouter()
  return <LinkButton href={href} variant="ghost" rel={rel} data-page-revision={revision}
    onNavigate={event => {
      event.preventDefault()
      const target = new URL(href, window.location.origin)
      target.searchParams.set('revision', revision)
      router.push(target.pathname + target.search)
    }}
  >{label}</LinkButton>
}
