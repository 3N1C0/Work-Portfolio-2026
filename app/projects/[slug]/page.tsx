'use client'

import { notFound, useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import ScrollProgress from '@/components/ScrollProgress'
import StatusPill from '@/components/StatusPill'
import GlassPanel from '@/components/GlassPanel'
import TextArt from '@/components/TextArt'
import { projects } from '@/data/projects'

export default function ProjectDetail() {
  const params = useParams()
  const slug = params?.slug as string
  const project = projects.find((p) => p.slug === slug)

  if (!project) notFound()

  const sections = [
    ['Why', project.why],
    ['How', project.how],
    ['Results', project.results],
  ]

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="backdrop min-h-screen">
        <div className="max-w-3xl mx-auto px-4 pt-24 pb-24">
          <Link href="/#projects" className="inline-block py-2 mb-8 hover:underline">
            ← Back
          </Link>

          <div className="mb-12 flex flex-col gap-4 items-start">
            <h1 className="leading-tight" style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)' }}>
              {project.title}
            </h1>
            <StatusPill status={project.status} />
            <ul className="tags">
              {project.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="underline">
                GitHub ↗
              </a>
            )}
          </div>

          <div className={`grid gap-4 mb-16 ${project.images.length > 1 ? 'sm:grid-cols-2' : ''}`}>
            {project.images.map((src, i) => (
              <GlassPanel
                key={src}
                as="a"
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                interactive
                className={`block p-4 ${i === 0 ? 'sm:col-span-full' : ''}`}
              >
                <img src={src} alt={`${project.title}, image ${i + 1}`} className="w-full h-auto max-h-[520px] object-contain" />
              </GlassPanel>
            ))}
          </div>

          <div className="flex flex-col gap-10">
            {sections.map(([heading, body]) => (
              <section key={heading}>
                <div className="mb-5">
                  <TextArt text={heading} size={6} />
                </div>
                <GlassPanel className="p-5 sm:p-7">
                  <p className="leading-relaxed">{body}</p>
                </GlassPanel>
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
