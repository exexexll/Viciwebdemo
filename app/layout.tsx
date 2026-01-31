import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vici - AI Scholarship Assistant',
  description: 'Share your story once, apply to scholarships everywhere',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
