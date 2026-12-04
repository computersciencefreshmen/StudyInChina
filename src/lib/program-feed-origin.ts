import 'server-only'

const publicFeed = 'https://raw.githubusercontent.com/computersciencefreshmen/StudyInChina/catalog-program-feed/'

/** Do not retransmit a private feed credential to the historical public origin. */
export function programFeedRequest(path: string) {
  const configured = process.env.PROGRAM_FEED_PRIVATE_BASE?.trim()
  const token = process.env.PROGRAM_FEED_READ_TOKEN?.trim()
  if (!configured && !token) return { url: publicFeed + path, headers: undefined }
  if (!configured || !token) throw new Error('program_feed_private_configuration_incomplete')
  const base = new URL(configured.endsWith('/') ? configured : configured + '/')
  if (base.protocol !== 'https:' || base.username || base.password || base.search || base.hash
    || base.origin === new URL(publicFeed).origin) throw new Error('program_feed_private_origin_invalid')
  const url = new URL(path, base)
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) throw new Error('program_feed_private_path_invalid')
  return { url: url.href, headers: { Authorization: `Bearer ${token}` } }
}
