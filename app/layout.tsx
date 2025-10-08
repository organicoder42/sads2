import './globals.css'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Science at Digital Speed',
    template: '%s | Science at Digital Speed',
  },
  description: 'Exploring how AI is accelerating scientific discovery in drug discovery, computational biology, and beyond',
  keywords: ['AI', 'science', 'drug discovery', 'computational biology', 'machine learning', 'AlphaFold', 'research'],
  authors: [{ name: 'Science at Digital Speed' }],
  creator: 'Science at Digital Speed',
  metadataBase: new URL('https://scienceatdigitalspeed.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://scienceatdigitalspeed.com',
    title: 'Science at Digital Speed',
    description: 'Exploring how AI is accelerating scientific discovery in drug discovery, computational biology, and beyond',
    siteName: 'Science at Digital Speed',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Science at Digital Speed',
    description: 'Exploring how AI is accelerating scientific discovery',
    creator: '@sciencedigital',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
