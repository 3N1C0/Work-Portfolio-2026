'use client'

import { motion } from 'framer-motion'
import GlassPanel from '@/components/GlassPanel'
import TextArt from '@/components/TextArt'

const groups = [
  {
    category: 'Mechanical Engineering',
    skills: ['SolidWorks', 'Onshape', 'Siemens NX', 'Inventor','AutoCAD','FEA', '3D Printing', 'CNC Milling', 'Laser Cutting'],
  },
  {
    category: 'Programming',
    skills: ['Python', 'C++', 'JavaScript', 'ROS2'],
  },
  {
    category: 'Data Science & ML',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'Jupyter Lab'],
  },
  {
    category: 'Tools & Platforms',
    skills: ['Microsoft Excel', 'Git / GitHub', 'Linux', 'LaTeX', 'VS Code', 'Claude Code', 'Obsidian'],
  },
]

// FILLER: the repo holds no certifications yet. Replace these with real entries.
const certifications = ['[Filler] Certification 1', '[Filler] Certification 2', '[Filler] Certification 3']

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
} as const

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-title">
        <TextArt text="Skills" />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {groups.map((g) => (
          <motion.div key={g.category} {...reveal} className="min-w-0">
            <GlassPanel className="flex h-full flex-col gap-5 p-6">
              <TextArt as="h3" size={6} text={g.category} />
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {g.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </GlassPanel>
          </motion.div>
        ))}
      </div>

      <motion.div {...reveal} className="mt-5">
        <GlassPanel className="flex flex-col items-center gap-5 p-6 text-center">
          <TextArt as="h3" size={6} text="Certifications" className="w-full [&_canvas]:mx-auto" />
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </GlassPanel>
      </motion.div>
    </section>
  )
}
