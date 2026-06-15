import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useBookSession } from '@/context/BookSessionContext'
import { cn } from '@/lib/utils'

const links = [
  { to: '/therapy', label: 'Therapy' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/methodology', label: 'Methodology' },
  { to: '/academy', label: 'Academy' },
  { to: '/join', label: 'Join' },
  { to: '/faq', label: 'FAQ' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { openBookModal } = useBookSession()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'glass-panel glass-rim border-b py-3 shadow-[0_8px_30px_rgba(42,60,53,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)]'
          : 'bg-transparent py-4',
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 md:px-8">
        <Link to="/" className="group flex shrink-0 items-center gap-3">
          <motion.img
            whileHover={{ scale: 1.04 }}
            src="/logo.png"
            alt="MentaLens"
            className="h-10 w-10 rounded-full object-cover shadow-sm ring-2 ring-brand-gold/30"
          />
          <span className="font-heading text-lg font-bold tracking-tight text-brand-text-main dark:text-brand-dark-text">
            Menta<span className="text-brand-gold">Lens</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'relative whitespace-nowrap text-sm font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-brand-gold after:transition-all hover:text-brand-teal hover:after:w-full dark:hover:text-brand-sage',
                  isActive
                    ? 'text-brand-teal after:w-full dark:text-brand-sage'
                    : 'text-brand-text-muted dark:text-brand-dark-muted',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle showLabel />
          <button
            type="button"
            onClick={() => openBookModal()}
            className="hidden rounded-full bg-brand-gold px-4 py-2.5 text-sm font-semibold text-brand-text-main transition hover:bg-brand-gold-hover glow-gold sm:inline-flex"
          >
            Book a Session
          </button>
          <button
            className="glass-chip rounded-full p-2 xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-panel border-t xl:hidden"
          >
            <div className="flex flex-col gap-4 px-4 py-6">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-brand-text-main dark:text-brand-dark-text"
                >
                  {link.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  openBookModal()
                }}
                className="rounded-full bg-brand-gold px-5 py-3 text-center text-sm font-semibold text-brand-text-main"
              >
                Book a Session
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
