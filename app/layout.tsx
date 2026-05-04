import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Puzzle Validation Engine',
  description: 'Validate if your puzzle idea is actually solvable'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a0cb3a5f-2fda-44c8-8ac0-94f8b47b9464"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
