'use client'

import { motion } from 'framer-motion'
import GlassPanel from '@/components/GlassPanel'
import TextArt from '@/components/TextArt'

const groups = [
  {
    category: 'Mechanical Engineering',
    skills: ['SolidWorks', 'Onshape', 'Siemens NX', 'Inventor','AutoCAD','FEA', '3D Printing', 'CNC Milling', 'Laser Cutting', 'SimScale', 'AirShaper', 'Multimeter', 'Oscilloscope', 'Soldering Iron'],
  },
  {
    category: 'Programming',
    skills: ['Python', 'C++', 'JavaScript', 'ROS2', 'MATLAB', 'SQL', 'Java'],
  },
  {
    category: 'Data Science / ML',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'Jupyter Lab'],
  },
  {
    category: 'Tools / Platforms',
    skills: ['Microsoft Excel', 'Git / GitHub', 'Linux', 'LaTeX', 'VS Code', 'Claude Code', 'Obsidian', 'Cursor'],
  },
]

const certifications = ['SOLIDWORKS Design Associate (CSWA)', 'MATLAB Onramp', 'The Recreational UAS Safety Test']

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
            <GlassPanel className="flex h-full flex-col gap-5 p-4 sm:p-6">
              <TextArt as="h3" sub text={g.category} />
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
        <GlassPanel className="flex flex-col items-center gap-5 p-4 text-center sm:p-6">
          <TextArt as="h3" sub text="Certifications" className="w-full [&_canvas]:mx-auto" />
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
