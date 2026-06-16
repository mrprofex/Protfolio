import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ExternalLink, Github, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: 'Mahim Mani',
    description: 'A modern web application built with React and modern technologies featuring responsive design and smooth animations.',
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    link: 'https://mahim-mani.vercel.app/',
    github: 'https://github.com/mrprofex',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Time Table',
    description: 'A comprehensive time table management system for organizing schedules with intuitive UI and real-time updates.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://mrprofex.github.io/18.Time-Table/',
    github: 'https://github.com/mrprofex/18.Time-Table',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Study Material',
    description: 'A platform for accessing and organizing study materials with search functionality and categorization.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://mrprofex.github.io/16.Study-Material/',
    github: 'https://github.com/mrprofex/16.Study-Material',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Learning Table',
    description: 'An interactive learning table website for educational purposes with progress tracking and quiz features.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://mrprofex.github.io/15.Learning-Table-website/',
    github: 'https://github.com/mrprofex/15.Learning-Table-website',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'Dev Kumar Mandal',
    description: 'A developer portfolio website showcasing skills and projects with modern design and smooth animations.',
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    link: 'https://dev-kumar-mandal.vercel.app/',
    github: 'https://github.com/mrprofex',
    gradient: 'from-indigo-500 to-purple-500',
  },
]

function Particle({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 bg-accent-indigo/30 rounded-full"
      initial={{ x, y, opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
        y: [y, y - 100],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8])

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current || !cardsRef.current || isMobile) return

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.project-card') as HTMLElement[]
      const cardWidth = cards[0]!.offsetWidth + 24 // card width + gap
      const totalWidth = cardWidth * projects.length
      const viewportWidth = window.innerWidth

      // Calculate initial offset to center first card
      const initialOffset = (viewportWidth - (cards[0]!.offsetWidth)) / 2
      const scrollDistance = totalWidth - viewportWidth + initialOffset

      gsap.set(cardsRef.current, {
        width: totalWidth,
        x: initialOffset
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${scrollDistance}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      tl.to(cardsRef.current, {
        x: -scrollDistance + initialOffset,
        ease: 'power3.inOut',
        force3D: true,
      })

      cards.forEach((card, i) => {
        gsap.fromTo(
          card as gsap.TweenTarget,
          { opacity: 0.3, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            scrollTrigger: {
              trigger: card,
              start: 'left center',
              end: 'right center',
              scrub: true,
              onEnter: () => setActiveIndex(i),
              onEnterBack: () => setActiveIndex(i),
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [isMobile])

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'left' && activeIndex < projects.length - 1) {
      setActiveIndex(activeIndex + 1)
    } else if (direction === 'right' && activeIndex > 0) {
      setActiveIndex(activeIndex - 1)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-transparent via-accent-indigo/5 to-transparent pb-32"
    >
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Particle
            key={i}
            x={Math.random() * 100}
            y={Math.random() * 100}
            delay={Math.random() * 3}
          />
        ))}
      </div>

      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-indigo/10 via-transparent to-accent-purple/10 pointer-events-none" />

      {/* Header */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 pt-12 pb-8 px-4"
      >
        <div className="max-w-6xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 rounded-full bg-accent-indigo/10 border border-accent-indigo/30 text-accent-indigo text-sm font-medium mb-6"
          >
            Projects
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-text-primary mb-6"
          >
            Featured{' '}
            <span className="bg-gradient-brand bg-clip-text text-transparent">
              Work
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-secondary max-w-2xl mx-auto"
          >
            A showcase of my best projects with live demos and source code
          </motion.p>
        </div>
      </motion.div>

      {/* Horizontal Scroll Container */}
      <div ref={containerRef} className="relative z-10 flex items-center justify-center min-h-[500px] sm:min-h-[550px] md:min-h-[600px]">
        <div
          ref={cardsRef}
          className="flex gap-4 sm:gap-6 px-2 sm:px-4 will-change-transform"
          style={{ width: isMobile ? '100%' : 'fit-content' }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className={`project-card flex-shrink-0 w-[280px] sm:w-[340px] md:w-[380px] lg:w-[420px] xl:w-[450px] h-[480px] sm:h-[520px] md:h-[550px] lg:h-[550px] rounded-2xl sm:rounded-3xl p-3 sm:p-4 md:p-6 backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden group`}
              initial={{ opacity: 0, y: 60, scale: 0.85 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{
                delay: index * 0.1,
                duration: 0.6,
                ease: 'easeOut'
              }}
              whileHover={{
                scale: isMobile ? 1.02 : 1.05,
                y: isMobile ? -4 : -8,
                transition: { duration: 0.4, ease: 'easeInOut' }
              }}
              style={{
                background: `linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)`,
              }}
            >
              {/* Glow Effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-15 transition-all duration-500 ease-in-out`}
              />

              {/* Card Content */}
              <div className="relative z-10 h-full flex flex-col">
                {/* Project Image Placeholder */}
                <div className="flex-shrink-0 h-36 sm:h-40 md:h-48 rounded-xl sm:rounded-2xl bg-gradient-to-br from-white/5 to-white/0 mb-4 sm:mb-6 flex items-center justify-center overflow-hidden">
                  <motion.div
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-white text-2xl sm:text-3xl font-bold shadow-lg`}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                  >
                    {project.title[0]}
                  </motion.div>
                </div>

                {/* Project Info */}
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-text-primary mb-2 sm:mb-3 group-hover:text-accent-indigo transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-text-secondary mb-3 sm:mb-4 flex-grow line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 sm:px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-2 sm:gap-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 md:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-accent-indigo to-accent-purple text-white text-xs sm:text-sm md:text-base font-medium hover:shadow-lg hover:shadow-accent-indigo/25 transition-all duration-300 group-hover:scale-105"
                  >
                    <ExternalLink size={16} className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5" />
                    <span className="hidden sm:inline">Live Demo</span>
                    <span className="sm:hidden">Demo</span>
                    <ArrowRight size={16} className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 md:py-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 text-text-primary text-xs sm:text-sm md:text-base font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300 group-hover:scale-105"
                  >
                    <Github size={16} className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5" />
                    <span className="hidden sm:inline">GitHub</span>
                    <span className="sm:hidden">Code</span>
                  </a>
                </div>
              </div>

              {/* Hover Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-accent-indigo to-accent-purple rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition-all duration-500 ease-in-out" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile Swipe Indicators */}
      {isMobile && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4">
          <button
            onClick={() => handleSwipe('right')}
            disabled={activeIndex === 0}
            className="p-3 rounded-full glass text-text-primary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-all"
          >
            <ArrowRight size={24} className="rotate-180" />
          </button>
          <button
            onClick={() => handleSwipe('left')}
            disabled={activeIndex === projects.length - 1}
            className="p-3 rounded-full glass text-text-primary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-all"
          >
            <ArrowRight size={24} />
          </button>
        </div>
      )}
    </section>
  )
}
