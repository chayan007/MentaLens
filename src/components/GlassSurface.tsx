import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type GlassVariant = 'card' | 'panel' | 'chip' | 'section' | 'hero'

const variantClass: Record<GlassVariant, string> = {
  card: 'glass-card rounded-3xl',
  panel: 'glass-panel rounded-2xl',
  chip: 'glass-chip rounded-full',
  section: 'glass-section rounded-[2rem]',
  hero: 'glass-hero rounded-[2rem]',
}

interface GlassSurfaceProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  variant?: GlassVariant
  shimmer?: boolean
  accent?: 'none' | 'sage' | 'gold' | 'teal'
}

const accentGradients = {
  none: '',
  sage: 'from-brand-sage/20 via-transparent to-transparent dark:from-brand-sage/12',
  gold: 'from-brand-gold/20 via-transparent to-transparent dark:from-brand-gold/12',
  teal: 'from-brand-teal/15 via-transparent to-transparent dark:from-brand-teal/10',
}

export function GlassSurface({
  children,
  className,
  variant = 'card',
  shimmer = true,
  accent = 'none',
  ...motionProps
}: GlassSurfaceProps) {
  return (
    <motion.div
      className={cn(
        'glass-lift group relative overflow-hidden',
        variantClass[variant],
        className,
      )}
      {...motionProps}
    >
      <div className="glass-noise pointer-events-none absolute inset-0 z-0" aria-hidden />
      {accent !== 'none' && (
        <div
          className={cn(
            'pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br opacity-70',
            accentGradients[accent],
          )}
          aria-hidden
        />
      )}
      <div className="glass-rim pointer-events-none absolute inset-0 z-[2] rounded-[inherit]" aria-hidden />
      {shimmer && (
        <div className="glass-shimmer pointer-events-none absolute inset-0 z-[3] rounded-[inherit]" aria-hidden />
      )}
      <div className="relative z-[4]">{children}</div>
    </motion.div>
  )
}
