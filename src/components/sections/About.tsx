import { motion } from 'framer-motion'
import { Cake, GraduationCap, Mail, MapPin, Phone, Sparkles, Target } from 'lucide-react'
import { profile } from '../../data/profile'
import { easeOut } from '../../lib/animations'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const contactItems = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Location', value: profile.location },
  { icon: Cake, label: 'Birthday', value: profile.birthday },
]

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        label="About Me"
        title="Crafting digital experiences with purpose"
        description="A passionate developer on a journey from learning to building production-ready applications."
      />

      <div className="grid lg:grid-cols-12 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: easeOut }}
          className="lg:col-span-4"
        >
          <div className="glass-card p-6 sticky top-28">
            <div className="flex flex-col items-center text-center mb-6">
              <img
                src="/vivek.jpg"
                alt={profile.name}
                width={120}
                height={120}
                className="w-28 h-28 rounded-2xl object-cover mb-4 ring-2 ring-accent-indigo/20"
              />
              <h3 className="text-xl font-bold text-text-primary">{profile.name}</h3>
              <p className="text-sm text-accent-purple font-medium mt-1">{profile.role}</p>
            </div>

            <ul className="space-y-4">
              {contactItems.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-accent-indigo/10 text-accent-indigo shrink-0">
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-text-muted uppercase tracking-wide">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm text-text-primary hover:text-accent-cyan transition-colors break-all"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-text-primary">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div className="lg:col-span-8 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="glass-card p-6 md:p-8"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4">Introduction</h3>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              {profile.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 30)}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: easeOut, delay: 0.1 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <GraduationCap className="text-accent-cyan" size={20} />
                <h3 className="font-semibold text-text-primary">Education</h3>
              </div>
              <p className="text-text-primary font-medium">{profile.education.degree}</p>
              <p className="text-sm text-text-muted mt-1">{profile.education.status}</p>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <Target className="text-accent-purple" size={20} />
                <h3 className="font-semibold text-text-primary">Career Goal</h3>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">{profile.careerGoal}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: easeOut, delay: 0.15 }}
            className="glass-card p-6 md:p-8"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-6">My Journey</h3>
            <div className="relative">
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-indigo via-accent-purple to-transparent" />
              <ul className="space-y-6">
                {profile.journey.map((item, index) => (
                  <motion.li
                    key={item.year}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08, ease: easeOut }}
                    className="relative pl-8"
                  >
                    <span className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-bg-primary border-2 border-accent-indigo" />
                    <span className="text-xs font-semibold text-accent-purple uppercase tracking-wide">
                      {item.year}
                    </span>
                    <h4 className="text-text-primary font-medium mt-0.5">{item.title}</h4>
                    <p className="text-sm text-text-secondary mt-1">{item.description}</p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: easeOut, delay: 0.2 }}
            className="glass-card p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-accent-cyan" size={20} />
              <h3 className="text-lg font-semibold text-text-primary">Fun Facts</h3>
            </div>
            <ul className="grid sm:grid-cols-2 gap-3">
              {profile.funFacts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-start gap-2 text-sm text-text-secondary p-3 rounded-xl bg-white/[0.02] border border-glass-border"
                >
                  <span className="text-accent-indigo mt-0.5">→</span>
                  {fact}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
