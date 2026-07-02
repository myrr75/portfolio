import type { Metadata } from 'next'
import { Unbounded, Manrope } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/Navigation'
import { Preloader } from '@/components/Preloader'
import { CustomCursor } from '@/components/CustomCursor'
import { ScrollProgress } from '@/components/ScrollProgress'

const display = Unbounded({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const sans = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: 'Алиса — Графический дизайнер',
  description:
    'Портфолио графического дизайнера. Более двух лет опыта, работа с реальными заказчиками, авторские проекты и постоянное развитие.',
  keywords: ['графический дизайн', 'портфолио', 'брендинг', 'UI/UX', 'визуальные коммуникации'],
  openGraph: {
    title: 'Алиса — Графический дизайнер',
    description:
      'Портфолио графического дизайнера с опытом более двух лет.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable}`}
    >
      <body>
        <ScrollProgress />
        <CustomCursor />
        <Preloader />
        <Navigation />
        {children}
      </body>
    </html>
  )
}
