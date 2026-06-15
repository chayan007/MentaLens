import { motion } from 'framer-motion'

export function GlassBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ x: [0, 40, -30, 0], y: [0, -30, 20, 0], scale: [1, 1.1, 0.94, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-orb absolute -left-32 top-0 h-[22rem] w-[22rem] bg-brand-sage/40 dark:bg-brand-sage/22"
      />
      <motion.div
        animate={{ x: [0, -40, 30, 0], y: [0, 25, -35, 0], scale: [1, 0.9, 1.12, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-orb absolute -right-20 top-24 h-[26rem] w-[26rem] bg-brand-gold/30 dark:bg-brand-gold/18"
      />
      <motion.div
        animate={{ x: [0, 25, -20, 0], y: [0, 35, -15, 0], rotate: [0, 8, -6, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-orb absolute bottom-[-4rem] left-1/4 h-80 w-80 bg-brand-teal/25 dark:bg-brand-teal/16"
      />
      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.05, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(137,184,162,0.25),transparent_50%),radial-gradient(ellipse_at_70%_60%,rgba(213,176,100,0.18),transparent_45%)] dark:bg-[radial-gradient(ellipse_at_30%_20%,rgba(137,184,162,0.12),transparent_50%),radial-gradient(ellipse_at_70%_60%,rgba(213,176,100,0.08),transparent_45%)]"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.8),transparent_58%)] dark:bg-[radial-gradient(circle_at_top,rgba(137,184,162,0.1),transparent_58%)]" />
      <div className="absolute inset-0 opacity-25 dark:opacity-15 [background-image:linear-gradient(rgba(137,184,162,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(137,184,162,0.07)_1px,transparent_1px)] [background-size:56px_56px]" />
    </div>
  )
}
