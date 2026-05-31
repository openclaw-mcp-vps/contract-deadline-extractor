import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Contract Deadline Extractor — Never Miss a Contract Date Again',
  description: 'Automatically extract key dates and deadlines from legal contracts. Get email and calendar reminders before expiration. Perfect for law firms, freelancers, and consultants.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="88d5e95b-07f1-4396-9629-3e5a2d2f73eb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
