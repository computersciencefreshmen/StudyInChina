import { afterEach, describe, expect, it, vi } from 'vitest'
import { programFeedRequest } from '@/lib/program-feed-origin'

afterEach(() => vi.unstubAllEnvs())

describe('authenticated program snapshot', () => {
  it('continues to resolve existing feed URLs without a credential', () => {
    vi.stubEnv('PROGRAM_FEED_PRIVATE_BASE', '')
    vi.stubEnv('PROGRAM_FEED_READ_TOKEN', '')
    expect(programFeedRequest('manifest.json')).toMatchObject({
      url: 'https://raw.githubusercontent.com/computersciencefreshmen/StudyInChina/catalog-program-feed/manifest.json',
      headers: undefined,
    })
  })

  it('binds the separate token to an HTTPS base and prevents escaping its path', () => {
    vi.stubEnv('PROGRAM_FEED_PRIVATE_BASE', 'https://catalog.example.edu/private')
    vi.stubEnv('PROGRAM_FEED_READ_TOKEN', 'synthetic-read-key')
    expect(programFeedRequest('translations/status.json')).toEqual({
      url: 'https://catalog.example.edu/private/translations/status.json',
      headers: { Authorization: 'Bearer synthetic-read-key' },
    })
    expect(() => programFeedRequest('../other.json')).toThrow('program_feed_private_path_invalid')
    expect(() => programFeedRequest('https://elsewhere.example/file.json')).toThrow('program_feed_private_path_invalid')
    vi.stubEnv('PROGRAM_FEED_PRIVATE_BASE', 'https://raw.githubusercontent.com/example/project/private/')
    expect(() => programFeedRequest('manifest.json')).toThrow('program_feed_private_origin_invalid')
    vi.stubEnv('PROGRAM_FEED_PRIVATE_BASE', '')
    expect(() => programFeedRequest('manifest.json')).toThrow('program_feed_private_configuration_incomplete')
  })
})
