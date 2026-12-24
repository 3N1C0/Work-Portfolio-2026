'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'conferences', label: 'Conferences' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const home = usePathname() === '/'
  const [open, setOpen] = useState(false)
  const [past, setPast] = useState(false)

  // on the home page the bar stays out of the way until the header is scrolled
  useEffect(() => {
    const fn = () => setPast(window.scrollY > window.innerHeight * 0.6)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [open])

  const prefix = home ? '' : '/'
  const shown = !home || past || open

  return (
    <nav className={`nav ${shown ? '' : 'nav--hidden'}`} aria-label="Main">
      <div className="nav-bar">
        {!home && <a href="/">Elias Nicolas</a>}
        <div className="nav-links">
          {links.map((l) => (
            <a key={l.id} href={`${prefix}#${l.id}`}>
              {l.label}
            </a>
          ))}
        </div>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-menu" onClick={() => setOpen((v) => !v)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <div id="nav-menu" className="nav-menu">
          {links.map((l) => (
            <a key={l.id} href={`${prefix}#${l.id}`} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
