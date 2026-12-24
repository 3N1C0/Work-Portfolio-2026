'use client'

import { motion } from 'framer-motion'
import GlassPanel from '@/components/GlassPanel'
import TextArt from '@/components/TextArt'

import { compose } from '@/lib/textArt'

const ART_CELL = 5

// No brand mark exists for email or resume: these are plain square-cornered line icons.
const icon = (path: string) => (
  <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d={path} />
  </svg>
)

const links = [
  {
    label: 'Email',
    href: 'mailto:elias.f.nicolas@gmail.com',
    logo: icon('M3 5h18v14H3zM3 6l9 7 9-7'),
  },
  {
    label: 'LinkedIn',
    href: 'http://www.linkedin.com/in/elias-nicolas-2a98652a2',
    logo: <img src="/logos/linkedin-white.png" alt="" className="h-8 w-8 object-contain" />,
    external: true,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/3N1C0',
    logo: <img src="/logos/github-white.png" alt="" className="h-8 w-8 object-contain" />,
    external: true,
  },
  {
    label: 'Resume',
    href: '/about_me/Updated%20Portfolio%20Resume%20-%20EN.pdf',
    logo: icon('M5 3h10l4 4v14H5zM15 3v4h4M8 12h8M8 16h8'),
    download: 'Resume_Elias_Nicolas.pdf',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section-title">
        <TextArt text="Contact" className="[&_canvas]:mx-auto" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center"
      >
        <p>
          Let&apos;s Work Together.
          <br />
          Open to internship opportunities, research collaborations, and projects.
        </p>

        <div className="grid w-full gap-5 sm:grid-cols-2">
          {links.map((l) => (
            <GlassPanel
              key={l.label}
              as="a"
              interactive
              href={l.href}
              download={l.download}
              {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex min-h-[6rem] min-w-0 items-center justify-center gap-4 p-5"
            >
              <span className="flex-shrink-0">{l.logo}</span>
              {/* explicit width: TextArt sizes itself from its container */}
              <span className="min-w-0" style={{ flex: `0 1 ${compose(l.label)[0].length * ART_CELL}px` }}>
                <TextArt as="div" size={ART_CELL} text={l.label} />
              </span>
            </GlassPanel>
          ))}
        </div>

        <p className="break-all text-sm">elias.f.nicolas@gmail.com</p>
      </motion.div>

      <footer className="mt-24 text-center text-xs">© 2026 Elias Nicolas · All rights reserved.</footer>
    </section>
  )
}
