'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/** Square cursor. The native cursor is only hidden while this one is running. */
export default function CustomCursor() {
  const [active, setActive] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const ringX = useSpring(mouseX, { stiffness: 180, damping: 22 })
  const ringY = useSpring(mouseY, { stiffness: 180, damping: 22 })

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    setActive(true)

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setVisible(true)
      // hide the native cursor only once ours is on screen
      document.documentElement.classList.add('custom-cursor')
    }
    const onOver = (e: MouseEvent) => setHovered(!!(e.target as HTMLElement).closest('a, button, [data-hover], [data-project]'))
    const onDown = () => setClicked(true)
    const onUp = () => setClicked(false)
    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.classList.remove('custom-cursor')
    }
  }, [mouseX, mouseY])

  if (!active) return null

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%', border: '1px solid rgba(243,236,216,0.7)' }}
        animate={{ width: hovered ? 48 : clicked ? 22 : 32, height: hovered ? 48 : clicked ? 22 : 32, opacity: visible ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 350, damping: 26 }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%', backgroundColor: '#f3ecd8' }}
        animate={{ width: clicked ? 10 : 6, height: clicked ? 10 : 6, opacity: visible ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
    </>
  )
}
