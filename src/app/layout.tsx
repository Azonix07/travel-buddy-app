import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'TravelBuddy — Find Travel Partners in Kerala',
  description: 'Connect with fellow travelers, explore Kerala together, and create unforgettable memories.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-surface text-slate-800 antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}