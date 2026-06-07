import { Github, Linkedin, Instagram, Mail } from 'lucide-react'
import { profile } from '../../data/profile'

const socialIcons = [
  { href: profile.social.github, icon: Github, label: 'GitHub' },
  { href: profile.social.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: profile.social.instagram, icon: Instagram, label: 'Instagram' },
  { href: `mailto:${profile.email}`, icon: Mail, label: 'Email' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-glass-border py-12">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-lg font-semibold text-text-primary">
              {profile.shortName}
              <span className="text-accent-indigo">.</span>
            </p>
            <p className="text-sm text-text-muted mt-1">
              {profile.role} · {profile.location}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialIcons.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2.5 rounded-xl glass text-text-secondary hover:text-text-primary hover:border-accent-indigo/30 transition-all duration-300"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-glass-border text-center">
          <p className="text-sm text-text-muted">
            © {year} {profile.name}. Crafted with React & Tailwind.
          </p>
        </div>
      </div>
    </footer>
  )
}
