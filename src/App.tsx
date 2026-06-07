import { Background } from './components/layout/Background'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { ComingSoon } from './components/sections/ComingSoon'
import { Hero } from './components/sections/Hero'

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

        <ComingSoon
          id="skills"
          label="Skills"
          title="Technologies I work with"
          description="Categorized skills with interactive progress indicators — arriving in Phase 2."
        />
        <ComingSoon
          id="projects"
          label="Projects"
          title="Featured work & case studies"
          description="Project cards with filtering, live demos, and GitHub links — arriving in Phase 2."
        />
        <ComingSoon
          id="experience"
          label="Experience"
          title="Professional journey"
          description="Internships, freelance work, and client projects — arriving in Phase 2."
        />
        <ComingSoon
          id="contact"
          label="Contact"
          title="Let's work together"
          description="Contact form with validation and social links — arriving in Phase 2."
        />
      </main>

      <Footer />
    </>
  )
}

export default App
