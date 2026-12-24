'use client'

import { MotionConfig } from 'framer-motion'

/** Framer animations respect the reduced-motion setting. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
