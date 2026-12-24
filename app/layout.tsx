import type { Metadata } from 'next'
import './globals.css'
import CustomCursor from '@/components/CustomCursor'
import MotionProvider from '@/components/MotionProvider'

export const metadata: Metadata = {
  title: 'Elias Nicolas · Mechanical Engineer',
  description:
    'Portfolio of a mechanical engineering and data science student specializing in robotics and aerospace systems.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  )
}
