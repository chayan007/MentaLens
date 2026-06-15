import type { LucideIcon } from 'lucide-react'
import { GlassSurface } from '@/components/GlassSurface'
import { viewportOnce } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  className?: string
}

export function FeatureCard({ icon: Icon, title, description, className }: FeatureCardProps) {
  return (
    <GlassSurface
      variant="card"
      accent="sage"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      whileHover={{ scale: 1.02, y: -6 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className={cn('p-8', className)}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl glass-chip text-brand-teal dark:text-brand-sage">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="font-heading text-xl font-bold">{title}</h3>
      <p className="mt-3 leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
        {description}
      </p>
    </GlassSurface>
  )
}
