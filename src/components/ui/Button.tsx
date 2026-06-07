import { type ButtonHTMLAttributes, type ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  href?: string
  children: ReactNode
  icon?: ReactNode
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-brand text-white shadow-glow-sm hover:shadow-glow hover:brightness-110',
  secondary:
    'bg-bg-elevated text-text-primary border border-glass-border hover:border-accent-indigo/40 hover:bg-bg-secondary',
  ghost: 'text-text-secondary hover:text-text-primary hover:bg-white/5',
  outline:
    'border border-glass-border text-text-primary hover:border-accent-indigo/50 hover:bg-accent-indigo/5',
}

export function Button({
  variant = 'primary',
  href,
  children,
  icon,
  className = '',
  ...props
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes}>
        {icon}
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {icon}
      {children}
    </button>
  )
}
