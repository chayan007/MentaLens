import { motion } from 'framer-motion'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/utils'

type ButtonVariant = 'gold' | 'outline' | 'ghost'

export interface ButtonProps {
  children: React.ReactNode
  variant?: ButtonVariant
  className?: string
  href?: string
  to?: LinkProps['to']
  type?: 'button' | 'submit'
  onClick?: () => void
}

const variants: Record<ButtonVariant, string> = {
  gold: 'bg-brand-gold text-brand-text-main hover:bg-brand-gold-hover glow-gold hover:shadow-[0_0_50px_rgba(213,176,100,0.45)]',
  outline:
    'border-2 border-brand-teal bg-transparent text-brand-teal hover:bg-brand-teal hover:text-brand-bg dark:border-brand-sage dark:text-brand-sage dark:hover:bg-brand-sage dark:hover:text-brand-dark-bg',
  ghost: 'bg-brand-surface/80 text-brand-text-main hover:bg-brand-surface dark:bg-white/10 dark:text-brand-dark-text dark:hover:bg-white/15',
}

export function Button({
  children,
  variant = 'gold',
  className,
  href,
  to,
  type = 'button',
  onClick,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300',
    variants[variant],
    className,
  )

  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.98 },
    transition: { type: 'spring' as const, stiffness: 400, damping: 28 },
  }

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <Link to={to} className={classes}>
          {children}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button type={type} onClick={onClick} className={classes} {...motionProps}>
      {children}
    </motion.button>
  )
}
