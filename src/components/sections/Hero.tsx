import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import { fadeInUp, staggerContainer, fadeInUpChild } from '../../lib/animations'
import { Button } from '../ui/Button'
import { Typewriter } from '../ui/Typewriter'

const typewriterWords = [
  'Full Stack Web Developer',
  'React Enthusiast',
  'UI/UX Focused',
  'Problem Solver',
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 scroll-mt-24"
    >
      <div className="section-container w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="order-2 lg:order-1"
          >
            <motion.div variants={fadeInUpChild} className="flex items-center gap-3 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-sm text-text-secondary font-medium">
                {profile.availability}
              </span>
            </motion.div>

            <motion.p variants={fadeInUpChild} className="text-text-secondary text-lg mb-2">
              Hi, I&apos;m
            </motion.p>

            <motion.h1
              variants={fadeInUpChild}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary leading-tight mb-4"
            >
              {profile.name.split(' ').slice(0, 2).join(' ')}
              <br />
              <span className="gradient-text">{profile.name.split(' ').slice(2).join(' ')}</span>
            </motion.h1>

            <motion.div variants={fadeInUpChild} className="text-xl md:text-2xl font-medium mb-6 h-8">
              <Typewriter words={typewriterWords} />
            </motion.div>

            <motion.p
              variants={fadeInUpChild}
              className="text-text-secondary text-lg max-w-xl leading-relaxed mb-8"
            >
              {profile.tagline} Currently pursuing my Diploma in Computer Science Engineering.
            </motion.p>

            <motion.div variants={fadeInUpChild} className="flex flex-wrap gap-4 mb-10">
              <Button href="#projects" variant="primary" icon={<ArrowRight size={16} />}>
                View Projects
              </Button>
              <Button href="/resume.pdf" variant="outline" icon={<Download size={16} />}>
                Download Resume
              </Button>
              <Button href="#contact" variant="ghost">
                Contact Me
              </Button>
            </motion.div>

            <motion.div variants={fadeInUpChild} className="flex items-center gap-4">
              <span className="text-sm text-text-muted">Connect</span>
              <div className="flex gap-3">
                {[
                  { href: profile.social.github, icon: Github, label: 'GitHub' },
                  { href: profile.social.linkedin, icon: Linkedin, label: 'LinkedIn' },
                  { href: `mailto:${profile.email}`, icon: Mail, label: 'Email' },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-2.5 rounded-xl glass text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            {...fadeInUp}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-brand rounded-full blur-3xl opacity-20 scale-90" />
              <div className="relative glass-card p-3 rounded-full">
                <img
                  src="/vivek.jpg"
                  alt={`${profile.name} — ${profile.role}`}
                  width={400}
                  height={400}
                  className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full object-cover"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -bottom-4 -right-4 glass-card px-4 py-2 rounded-xl"
              >
                <p className="text-xs text-text-muted">Based in</p>
                <p className="text-sm font-semibold text-text-primary">{profile.location}</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
