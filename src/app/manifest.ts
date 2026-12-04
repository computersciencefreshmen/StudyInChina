import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Study in China Atlas',
    short_name: 'Study in China',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#fcf9f7',
    theme_color: '#20201e',
    icons: [
      { src: '/atlas-icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/atlas-icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
