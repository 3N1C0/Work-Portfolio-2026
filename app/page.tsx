import Navbar from '@/components/Navbar'
import ScrollProgress from '@/components/ScrollProgress'
import Hero from '@/components/sections/Hero'
import Projects from '@/components/sections/Projects'
import Experience from '@/components/sections/Experience'
import About from '@/components/sections/About'
import Academics from '@/components/sections/Academics'
import Conferences from '@/components/sections/Conferences'
import Skills from '@/components/sections/Skills'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <main className="backdrop">
        <Projects />
        <Experience />
        <About />
        <Academics />
        <Conferences />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
