'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { projects } from '@/data/projects'
import GlassPanel from '@/components/GlassPanel'
import StatusPill from '@/components/StatusPill'
import TextArt from '@/components/TextArt'

const firstSentence = (s: string) => s.split(/(?<=[.!?])\s+(?=[A-Z])/)[0]

export default function Projects() {
  const [open, setOpen] = useState<string | null>(null)

  // tap outside or Escape closes the open card
  useEffect(() => {
    const away = (e: Event) => {
      if (!(e.target as HTMLElement).closest('[data-project]')) setOpen(null)
    }
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(null)
      ;(document.activeElement as HTMLElement | null)?.blur()
    }
    document.addEventListener('click', away)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('click', away)
      document.removeEventListener('keydown', key)
    }
  }, [])

  return (
    <section id="projects" className="section">
      <div className="section-title">
        <TextArt text="Projects" />
      </div>
      <div className="project-grid">
        {projects.slice(0, 6).map((p) => (
          <GlassPanel
            as="article"
            key={p.slug}
            data-project
            className={`hovercard project-card ${open === p.slug ? 'open' : ''}`}
            onClick={() => setOpen(p.slug)}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setOpen(null)
            }}
          >
            <div className="shot">
              <img src={p.images[0]} alt={p.title} loading="lazy" decoding="async" />
            </div>
            <div className="pop pop--hover">
              <h3>
                <Link href={`/projects/${p.slug}`} className="stretched">
                  {p.title}
                </Link>
              </h3>
              <StatusPill status={p.status} />
              <p>{firstSentence(p.why)}</p>
              <ul className="tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="pop-links">
                <span aria-hidden="true">Case Study →</span>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          </GlassPanel>
        ))}
      </div>
    </section>
  )
}
