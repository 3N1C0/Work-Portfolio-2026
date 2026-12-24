'use client'

import { motion } from 'framer-motion'
import Carousel from '@/components/Carousel'
import GlassPanel from '@/components/GlassPanel'
import TextArt from '@/components/TextArt'

const stats = [
  { value: '3.81', label: 'GPA' },
  { value: '5+', label: 'Projects' },
  { value: '2', label: 'Yrs. Exp.' },
  { value: '$10k+ Raised', label: 'Club Funds' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-title">
        <TextArt text="About Me" />
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex min-w-0 flex-col gap-8 text-left"
        >
          <dl className="flex flex-wrap gap-x-10 gap-y-5">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-1">
                <dt className="text-xs uppercase tracking-[0.18em]">{s.label}</dt>
                <dd className="text-3xl leading-none">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-5 text-[0.95rem] leading-[1.85]">
            <p>
              I&apos;m currently a student enrolled in the dual degree engineering program at the University of Redlands with a passion for building. I will be receiving a B.A. in Physics and Data Science (double major) from Redlands along with a M.S. in Mechanical Engineering from Washington University in St. Louis after everything is all said and done. I am consistently improving my CAD and FEA workflow as I continue my education, and am well versed in Python for data analytics. Recently, I have been experimenting with AI coding tools like Claude Code and Cursor to expand upon my projects software so I can focus on the physical side of things.
            </p>
            <p>
              I am actively seeking internship and research opportunities for the 2027 year where I can apply my technical skills and leadership experience to real-world challenges at a place looking for someone young to make an impact.
            </p>
            <p>
              Outside of academics and engineering, I love to stay active by running and exercising as I want to live a balanced life. Recently I have taken up gardening as a hobby in my free time to source better ingredients for my meals.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md justify-self-center lg:justify-self-end"
        >
          <GlassPanel className="p-3">
            <Carousel
              images={['/about_me/portfolio.JPG', '/about_me/portfolio_b.png', '/about_me/portfolio_c.png']}
              gradient="transparent"
              aspectRatio="3/4"
            />
          </GlassPanel>
        </motion.div>
      </div>
    </section>
  )
}
