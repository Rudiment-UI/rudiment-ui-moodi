import type { MetadataRoute } from 'next'
import { BRAND } from '@/lib/brand'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Mood tracker · Rudiment UI',
    short_name: 'Mood',
    description: BRAND.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#f5f5ff',
    theme_color: BRAND.ink,
    icons: [
      { src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
      { src: '/apple-icon', type: 'image/png', sizes: '180x180' },
    ],
  }
}
