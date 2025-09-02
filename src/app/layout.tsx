import type { Metadata } from 'next'
import './globals.css'
import { Navigation } from '@/components/Navigation'
import { Toaster } from '@/components/ui/sonner'

export const metadata: Metadata = {
  title: '5 Min Case - Legal Doomscroll App',
  description: 'Fly through legal judgments and news like a feed, but leave smarter. 60-word TL;DRs and 5-minute briefs for every case.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {children}
        <Toaster 
          position="top-center"
          toastOptions={{
            classNames: {
              toast: 'toast-success',
            },
          }}
        />
      </body>
    </html>
  )
}