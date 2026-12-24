'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import GlassPanel from '@/components/GlassPanel'
import TextArt from '@/components/TextArt'

const conferences = [
  {
    name: 'San Francisco Spring 2026 Bulldog Trek',
    logos: [
      { src: '/logos/stripe.png', alt: 'Stripe' },
      { src: '/logos/nixon-peabody-white.png', alt: 'Nixon Peabody' },
      { src: '/logos/guide-dogs-for-the-blind-white.png', alt: 'Guide Dogs for the Blind' },
    ],
    // Visited, but no logo file exists: shown as text.
    named: ['Marin Community Action'],
    short: 'Spring 2026 Bulldog Trek',
    role: 'Attendee',
    date: 'Feb. 2026',
    location: 'San Francisco, CA',
    description:
      'Visited Stripe, Nixon Peabody, Guide Dogs for the Blind, and Marin Community Action. Connected with some cool people and got some great career insight for my future in robotics.',
  },
  {
    name: 'Spacevision 2025',
    logos: [],
    named: ['Spacevision'],
    short: '',
    role: 'Attendee',
    date: 'Nov. 2025',
    location: 'Seattle, WA',
    description:
      'Got to meet some of the most influential people in the aerospace sector, connected with peers doing amazing work at other chapters, and got to see a panel regarding the use of robotics in space (my favorite panel of the conference).',
  },
  {
    name: 'Esri Developer and Technology Summit 2026',
    logos: [{ src: '/logos/esri.png', alt: 'Esri' }],
    named: [],
    short: 'Esri DevSummit 2026',
    role: 'Attendee',
    date: 'Mar. 2026',
    location: 'Palm Springs, CA',
    description:
      'Met some talented software engineers and data analysts doing some amazing things in the GIS sector. It was really intriguing to see how Esri products are being utilized from Virtual Reality to Drone Applications as it really broadened my view of GIS as a whole',
  },
]

export default function Conferences() {
  // Touch screens have no hover: a tap toggles the pop-up.
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section id="conferences" className="section">
      <div className="section-title">
        <TextArt text="Conferences" />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {conferences.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`hovercard min-w-0 ${open === c.name ? 'open' : ''}`}
            tabIndex={0}
            onClick={(e) => {
              if (open !== c.name) return setOpen(c.name)
              setOpen(null)
              e.currentTarget.blur()
            }}
            onBlur={() => setOpen((v) => (v === c.name ? null : v))}
            onKeyDown={(e) => {
              if (e.key !== 'Escape') return
              setOpen(null)
              e.currentTarget.blur()
            }}
            onPointerLeave={(e) => {
              if (e.pointerType !== 'mouse') return
              setOpen(null)
              e.currentTarget.blur()
            }}
          >
            <GlassPanel as="article" interactive className="flex h-full min-h-[24rem] flex-col gap-4 p-5">
              <div className="flex flex-1 flex-col items-center justify-center gap-6 p-4 text-center">
                {c.logos.map((l) => (
                  <img
                    key={l.src}
                    src={l.src}
                    alt={l.alt}
                    className={`h-auto w-auto max-w-[80%] object-contain ${c.logos.length > 1 ? 'max-h-12' : 'max-h-24'}`}
                  />
                ))}
                {c.named.map((n) => (
                  <span key={n} className={c.logos.length ? 'text-sm' : 'text-2xl'}>
                    {n}
                  </span>
                ))}
              </div>
              <div>
                <h3 className="leading-snug">{c.name}</h3>
                <p className="mt-2 text-xs">{c.date}</p>
              </div>
            </GlassPanel>

            <div className="pop pop--hover">
              <p className="text-xs uppercase tracking-[0.18em]">{c.short || c.name}</p>
              <p className="mt-3 text-sm leading-relaxed">{c.description}</p>
              <p className="mt-4 text-xs">
                {c.role} · {c.date} · {c.location}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
