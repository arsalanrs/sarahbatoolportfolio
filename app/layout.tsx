import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sarah Batool - Family Medicine Portfolio',
  description: 'Portfolio showcasing clinical experiences, skills, and reflections from Family Medicine rotation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

