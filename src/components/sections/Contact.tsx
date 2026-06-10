import { motion } from 'framer-motion'
import { easeOut } from '../../lib/animations'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { profile } from '../../data/profile'
import { Mail, Phone, Github, Linkedin, Instagram, MessageCircle } from 'lucide-react'

const contactItems = [
  {
    icon: Phone,
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, '')}`,
  },
  {
    icon: Mail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/mrprofex',
    href: profile.social.github,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/vivek-kumar-patar-064953369',
    href: profile.social.linkedin,
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@vivek.kr.patar',
    href: profile.social.instagram,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+91 7970586436',
    href: profile.social.whatsapp,
  },
]

export function Contact() {
  return (
    <Section id="contact">
      <SectionHeading
        label="Contact"
        title="Let's work together"
        description="Get in touch with me through any of these channels"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {contactItems.map((item, index) => (
          <motion.a
            key={item.label}
            href={item.href}
            target={item.label !== 'Phone' && item.label !== 'Email' && item.label !== 'WhatsApp' ? '_blank' : undefined}
            rel={item.label !== 'Phone' && item.label !== 'Email' && item.label !== 'WhatsApp' ? 'noopener noreferrer' : undefined}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: easeOut, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="glass-card p-6 flex items-center gap-4 cursor-pointer group"
          >
            <div className="p-3 rounded-xl bg-accent-indigo/10 group-hover:bg-accent-indigo/20 transition-all duration-300">
              <item.icon size={24} className="text-accent-indigo" />
            </div>
            <div>
              <p className="text-sm text-text-muted mb-1">{item.label}</p>
              <p className="text-text-primary font-medium">{item.value}</p>
            </div>
          </motion.a>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.6 }}
        className="mt-12 text-center"
      >
        <p className="text-text-secondary text-lg">
          I'm currently {profile.availability.toLowerCase()}. Feel free to reach out!
        </p>
      </motion.div>
    </Section>
  )
}
