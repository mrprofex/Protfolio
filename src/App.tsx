import { Background } from './components/layout/Background'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ProgressIndicator } from './components/layout/ProgressIndicator'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'

function App() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent-indigo focus:text-white"
      >
        Skip to content
      </a>

      <Background />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <ProgressIndicator />
      <Footer />
    </>
  )
}

export default App
