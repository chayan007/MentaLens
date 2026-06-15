import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { GlassBackdrop } from '@/components/GlassBackdrop'
import { GlassSurface } from '@/components/GlassSurface'
import { fadeUp, viewportOnce } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface SectionProps {
  children: ReactNode
  className?: string
  id?: string
  mesh?: boolean
}

export function Section({ children, className, id, mesh }: SectionProps) {
  return (
    <section
      id={id}
      className={cn('relative overflow-visible px-4 py-16 md:px-8 md:py-24', mesh && 'section-mesh', className)}
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">{children}</div>
    </section>
  )
}

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  description: string
  children?: ReactNode
  dark?: boolean
}

export function PageHero({ eyebrow, title, description, children, dark }: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden px-4 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40',
        dark
          ? 'bg-brand-teal text-brand-bg dark:bg-brand-dark-elevated dark:text-brand-dark-text'
          : 'bg-brand-bg text-brand-text-main dark:bg-brand-dark-bg',
      )}
    >
      {!dark && <GlassBackdrop />}
      {dark && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(213,176,100,0.15),transparent_50%)]" />
      )}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.12 }}
          className="space-y-6"
        >
          {eyebrow && (
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <GlassSurface
                variant="chip"
                shimmer={false}
                accent={dark ? 'gold' : 'sage'}
                className={cn(
                  'inline-flex px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.2em]',
                  dark ? 'text-brand-gold-hover' : 'text-brand-teal dark:text-brand-sage',
                )}
              >
                {eyebrow}
              </GlassSurface>
            </motion.div>
          )}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-4xl font-extrabold tracking-tight md:text-6xl"
          >
            {title}
          </motion.h1>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className={cn(
              'mx-auto max-w-2xl text-lg leading-relaxed md:text-xl',
              dark ? 'text-brand-bg/85' : 'text-brand-text-muted dark:text-brand-dark-muted',
            )}
          >
            {description}
          </motion.p>
          {children && (
            <motion.div
              variants={{ hidden: { opacity: 0, scale: 0.92 }, visible: { opacity: 1, scale: 1 } }}
              className="flex flex-wrap items-center justify-center gap-4 pt-2"
            >
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
