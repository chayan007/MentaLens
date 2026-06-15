import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { GlassSurface } from '@/components/GlassSurface'
import { itemVariants, staggerContainer, viewportOnce } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface BentoCardProps {
  eyebrow?: string
  title: string
  description: string
  children?: ReactNode
  className?: string
  href?: string
  to?: string
  accent?: 'sage' | 'gold' | 'teal'
}

export function BentoCard({
  eyebrow,
  title,
  description,
  children,
  className,
  href,
  to,
  accent = 'sage',
}: BentoCardProps) {
  const content = (
    <GlassSurface
      variant="card"
      accent={accent}
      variants={itemVariants}
      whileHover={{ scale: 1.02, y: -6 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className="flex h-full min-h-[280px] flex-col p-6 md:p-8"
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-teal dark:text-brand-sage">
          {eyebrow}
        </p>
      )}
      <h3 className="font-heading text-2xl font-bold md:text-3xl">{title}</h3>
      <p className="mt-3 flex-1 text-base leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
        {description}
      </p>
      {children}
    </GlassSurface>
  )

  if (to) {
    return (
      <Link to={to} className={cn('block h-full min-w-0', className)}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cn('block h-full min-w-0', className)}>
        {content}
      </a>
    )
  }
  return <div className={cn('h-full min-w-0', className)}>{content}</div>
}

interface BentoGridProps {
  children: ReactNode
  className?: string
  columns?: 2 | 3
}

export function BentoGrid({ children, className, columns = 2 }: BentoGridProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        'grid w-full grid-cols-1 gap-6',
        columns === 2 && 'md:grid-cols-2',
        columns === 3 && 'md:grid-cols-2 lg:grid-cols-3',
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
