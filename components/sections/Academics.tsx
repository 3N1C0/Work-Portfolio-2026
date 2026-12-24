'use client'

import { motion } from 'framer-motion'
import GlassPanel from '@/components/GlassPanel'
import TextArt from '@/components/TextArt'

const academic = {
  gpa: '3.81 / 4.0',
  courses: [
    'Calculus I, II, III',
    'Linear Algebra',
    'Differential Equations',
    'Physics I, II, III',
    'Electronic Circuits',
    'Data Structures & Algorithms',
    'Machine Learning',
    'Java Programming'
  ],
  extracurriculars: [
    'Maroon and Grey Student Ambassador',
    'Redlands Data Science Club',
    'Redlands Robotics and Drone Club',
    'SEDS (Students for the Exploration and Development of Space) Redlands Chapter',
    'Hispanic Student Leader',
    'Spring 2026 Bulldog Trek Participant'
  ],
  awards: [
    'Town & Gown Scholar',
    'Jack L. Osborn Memorial Scholarship',
    'Wiens Family Scholarship',
    'Pizza Hut Foundation Scholarship',
    'SBCPOA Scholarship',
    'HSF Scholar',
    "Dean's List",
  ],
}

function List({ items, className = 'flex flex-col' }: { items: string[]; className?: string }) {
  return (
    <ul className={`${className} gap-x-6 gap-y-2.5 text-sm leading-snug`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span aria-hidden="true">-</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Academics() {
  return (
    <section id="academics" className="section">
      <div className="section-title">
        <TextArt text="Academics" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="grid gap-5 md:grid-cols-3"
      >
        <GlassPanel className="flex flex-col gap-4 p-6">
          <h3 className="uppercase tracking-[0.18em]">GPA</h3>
          <p className="text-4xl leading-none lg:text-5xl">{academic.gpa}</p>
          <p className="text-xs uppercase tracking-[0.18em]">Cumulative · 4.0 Scale</p>
          <p className="text-sm leading-relaxed">
            B.A. Physics, B.A. Data Science, Minor in Mathematics
            <br />
            University of Redlands · August 2024 – May 2027
          </p>
        </GlassPanel>

        <GlassPanel className="flex flex-col gap-4 p-6">
          <h3 className="uppercase tracking-[0.18em]">Coursework</h3>
          <List items={academic.courses} />
        </GlassPanel>

        <GlassPanel className="flex flex-col gap-4 p-6">
          <h3 className="uppercase tracking-[0.18em]">Extracurriculars</h3>
          <List items={academic.extracurriculars} />
        </GlassPanel>

        <GlassPanel className="flex flex-col gap-4 p-6 md:col-span-3">
          <h3 className="uppercase tracking-[0.18em]">Awards</h3>
          <List items={academic.awards} className="grid sm:grid-cols-2 md:grid-cols-3" />
        </GlassPanel>
      </motion.div>
    </section>
  )
}
