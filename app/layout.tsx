import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Crimson_Pro, Space_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const crimson = Crimson_Pro({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const spaceMono = Space_Mono({ 
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sawnee Mountain — Indian Seats',
  description: 'Where Georgia Meets the Sky. Explore the ancient granite summit at 1,962 ft elevation in the heart of the Blue Ridge foothills.',
  generator: 'v0.app',
  keywords: ['Sawnee Mountain', 'Indian Seats', 'Georgia hiking', 'Cumming GA', 'nature trails'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0b1410',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${crimson.variable} ${spaceMono.variable} bg-[#0b1410]`}>
      <body className="font-sans antialiased bg-[#0b1410] text-[#e8e4dc]">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
