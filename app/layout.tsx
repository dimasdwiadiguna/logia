import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Logia — Tahu Persis Apa yang Pelanggan Bicarakan',
  description:
    'Logia mengumpulkan ribuan review GoFood dan Google Maps restoranmu — lalu mengubahnya jadi laporan mingguan yang langsung bisa ditindaklanjuti.',
  keywords: 'review analisis, restoran, GoFood, Google Maps, laporan mingguan, reputasi online',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
