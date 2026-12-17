import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Study in China Atlas',
    short_name: 'China Atlas',
    description:
      'Source-backed directory of Chinese universities, English-taught degree programs, and CSC scholarships with verified deadlines.',
    start_url: '/en',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#fcf9f7',
    theme_color: '#20201e',
    categories: ['education', 'reference'],
    icons: [
      { src: '/atlas-icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/atlas-icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/atlas-icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      {
        name: 'Program Match',
        short_name: 'Match',
        url: '/en/match',
      },
      {
        name: 'CSC 2027 Deadlines',
        short_name: 'CSC 2027',
        url: '/en/collections/csc-2027-deadlines',
      },
      {
        name: 'Programs Directory',
        short_name: 'Programs',
        url: '/en/programs',
      },
    ],
  }
}
