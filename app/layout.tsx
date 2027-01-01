import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

const SITE_URL = 'https://vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Aleesha Mughal — theOrbitAI | AI & ML Engineer · Vibe Coder',
  description:
    '3rd year BS AI student at University of Sindh (3.93 CGPA) & Best Cadet Awardee building LLM apps, NLP legal risk analyzers, and deep learning products. Open to remote jobs, AI internships, and freelance.',
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'theOrbitAI — Aleesha Mughal',
    title: 'Aleesha Mughal — AI & ML Engineer | theOrbitAI',
    description:
      'Dream in code, build in reality. Explore LLM & RAG apps, 27+ verified credentials, and interactive AI builds by Aleesha Mughal.',
    images: [
      {
        url: '/aleesha.png',
        width: 800,
        height: 900,
        alt: 'Aleesha Mughal — AI & ML Engineer (theOrbitAI)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aleesha Mughal — AI & ML Engineer | theOrbitAI',
    description:
      '3rd year BS AI student & AI/ML builder shipping LLM apps, legal RAG pipelines, and deep learning models.',
    images: ['/aleesha.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fbf8ff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
