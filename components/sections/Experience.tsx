'use client'

import { motion } from 'framer-motion'
import GlassPanel from '@/components/GlassPanel'
import TextArt from '@/components/TextArt'

// Real logos only. Organisations without a file show their name as text.
// `plate` puts a dark-inked logo on an ivory square so it reads on charcoal.
const logos: Record<string, { src: string; plate?: boolean; showName?: boolean }> = {
  'University of Redlands': { src: '/logos/university-of-redlands.png', plate: true },
  'Howmet Aerospace': { src: '/logos/howmet-aerospace.png', plate: true },
  Extern: { src: '/logos/extern-white.png' },
  // National SEDS-USA mark, so the chapter name stays visible next to it.
  'SEDS (Students for the Exploration and Development of Space) Redlands Chapter': {
    src: '/logos/seds-white.png',
    showName: true,
  },
}

const experiences: { company: string; role: string; period: string; location: string; type: string; bullets: string[] }[] = [
  {
    company: 'University of Redlands',
    role: 'Machine Learning Research Assistant',
    period: 'Oct 2026 – Present',
    location: 'Redlands, CA',
    type: 'Research',
    bullets: [
      'Conducted research on how to utilize topic chunking for RAG pipelines that streamline access to technical procedures',
      'Implemented a vector database for a collection of 4151 PDF documents after performing semantic chunking for improved context retention.',
    ],
  },
  {
    company: 'Redlands Data Science Club',
    role: 'Club Historian',
    period: 'Aug 2026 – Present',
    location: 'Redlands, CA',
    type: 'Club Leadership',
    bullets: [],
  },
  {
    company: 'Maroon and Grey Student Ambassadors',
    role: 'Student Ambassador',
    period: 'Aug 2026 – Present',
    location: 'Redlands, CA',
    type: 'Leadership',
    bullets: [],
  },
  {
    company: 'Howmet Aerospace',
    role: 'Mechanical Engineering Intern',
    period: 'June 2026 – Present',
    location: 'Fontana, CA',
    type: 'Internship',
    bullets: [
      'Designed a hydraulic tool for the plant\'s press end cap repairs to reduce the floor workers needed from 3 to 2',
      'Procured a replacement part of my design for the plant\'s 60 in. Ring Roller through a third-party machine shop',
      'Reverse-engineered 15 undocumented business assets in Inventor to be used by facilities for future repairs',
      'Laid out a building relocation for the maintenance team in AutoCAD to maximize a 7000 sq. ft storage space',
    ],
  },
  {
    company: 'University of Redlands Makerspace',
    role: 'Makerspace Assistant',
    period: 'Jan 2026 – Present',
    location: 'Redlands, CA',
    type: 'Part-time',
    bullets: [
      'Optimizes 3D mesh geometry for successful CNC milling and 3D printing fabrication for various requests',
      'Maintains lab equipment and troubleshoots hardware for 3D Printers, Laser Cutters, and CNC Mills',
      'Instructs classes to 10+ students, teaching them how to use Virtual Reality equipment for classroom simulations',
    ],
  },
  {
    company: 'NASA LSPACE',
    role: 'Mechanical Engineer',
    period: 'Jan 2026 – April 2026',
    location: 'Remote',
    type: 'Career Accelerator',
    bullets: [
      'Worked in an interdisciplinary team to  deliver a chassis designed in Siemens NX for our lunar mission concept',
      'Ensured the deliverable was less than \$150M allocated by tracking the total materials cost in Microsoft Excel',
    ],
  },
  {
    company: 'Redlands Robotics and Drone Club',
    role: 'Club President',
    period: 'Sep 2025 – Present',
    location: 'Redlands, CA',
    type: 'Club Leadership',
    bullets: [
      'Spearheads design reviews of 3 drone frame iterations to ensure that the press fit and fastener tolerances are correct',
      'Lead the design of a sponsored smart GCP (Ground Control Point) to be utilized by faculty when drone mapping areas',
      'Raised \$10k+ in funding to be utilized for projects including: FPV drones, AI smart cars, and high-powered rockets',
    ],
  },
  {
    company: 'Extern',
    role: 'AI and Automation Extern',
    period: 'May 2025 – Jul 2025',
    location: 'Remote',
    type: 'Externship',
    bullets: [
      'Configured AI workflows to automate data extraction and document classification using Python and NLP tools',
      'Assessed top open source AI models for document processing and recommended key optimization strategies',
    ],
  },
  {
    company: 'SEDS (Students for the Exploration and Development of Space) Redlands Chapter',
    role: 'Club President',
    period: 'Aug 2024 – Present',
    location: 'Redlands, CA',
    type: 'Club Leadership',
    bullets: [],
  },
  {
    company: 'University of Redlands',
    role: 'Volunteer Center Intern',
    period: 'Aug 2024 – Dec 2025',
    location: 'Redlands, CA',
    type: 'Internship',
    bullets: [
      'Utilized Microsoft Excel to complete data entry for various volunteer events to track student engagement',
      'Spearheaded community outreach campaigns with 100+ volunteers recruited for various organizations',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-title">
        <TextArt text="Professional Experience" />
      </div>

      <div className="mx-auto flex max-w-4xl flex-col gap-5">
        {experiences.map((exp) => {
          const logo = logos[exp.company]
          const showName = !logo || logo.showName
          return (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlassPanel as="article" className="p-6 md:p-8">
                <h3 className="flex flex-wrap items-center gap-x-4 gap-y-2 text-lg leading-snug">
                  {logo && (
                    <span
                      className="flex h-12 flex-shrink-0 items-center px-2"
                      style={{ background: logo.plate ? 'var(--ivory)' : 'transparent' }}
                    >
                      <img src={logo.src} alt={exp.company} className={`${logo.showName ? 'h-11' : 'h-8'} w-auto max-w-[11rem] object-contain`} />
                    </span>
                  )}
                  {showName && <span className="min-w-0">{exp.company} /</span>}
                  <span className="min-w-0">{exp.role}</span>
                </h3>
                <p className="mt-2 text-sm">
                  {exp.period} · {exp.location} · {exp.type}
                </p>

                {exp.bullets.length > 0 && (
                  <ul className="mt-5 flex flex-col gap-2.5 text-sm leading-relaxed">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span aria-hidden="true">-</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </GlassPanel>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
