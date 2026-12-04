import { useState } from 'react'
import { useLenisScroll } from './hooks/useLenisScroll'
import TitleBar from './components/TitleBar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import ProjectRunthrough from './components/ProjectRunthrough'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import SiteChrome from './components/SiteChrome'

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  useLenisScroll()

  return (
    <>
      <SiteChrome />
      <TitleBar onOpenPalette={() => setPaletteOpen(true)} />
      <main className="max-w-[1040px] mx-auto px-7 relative z-[1]">
        <Hero />
      </main>
      <ProjectRunthrough />
      <main className="max-w-[1040px] mx-auto px-7 relative z-[1]">
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  )
}
