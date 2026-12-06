import type { Metadata, Viewport } from 'next'
import { Reddit_Sans } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { BRAND } from '@/lib/brand'
import { themeBootScript } from '@/lib/theme'

const redditSans = Reddit_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-reddit-sans',
})

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: { default: BRAND.title, template: '%s · Mood tracker' },
  description: BRAND.description,
  applicationName: 'Mood tracker',
  openGraph: {
    type: 'website',
    siteName: 'Rudiment UI',
    title: BRAND.title,
    description: BRAND.description,
    url: '/',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: BRAND.title,
    description: BRAND.description,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5ff' },
    { media: '(prefers-color-scheme: dark)', color: '#14142e' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={redditSans.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
