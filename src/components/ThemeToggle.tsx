import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/utils'

interface ThemeToggleProps {
  className?: string
  showLabel?: boolean
}

export function ThemeToggle({ className, showLabel = true }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn(
        'flex shrink-0 items-center gap-2 rounded-full border border-brand-sage/40 bg-white/80 px-3 py-2 text-sm font-medium shadow-sm backdrop-blur-md transition hover:border-brand-gold/50 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-brand-dark-text dark:hover:bg-white/15',
        className,
      )}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -30, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        className="flex items-center gap-2"
      >
        {isDark ? (
          <Sun className="h-4 w-4 text-brand-gold" />
        ) : (
          <Moon className="h-4 w-4 text-brand-teal" />
        )}
        {showLabel && (
          <span className="hidden text-brand-text-main sm:inline dark:text-brand-dark-text">
            {isDark ? 'Light' : 'Dark'}
          </span>
        )}
      </motion.span>
    </motion.button>
  )
}
