import { motion } from 'framer-motion'
import { Instagram, Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ThemeToggle } from '@/components/ThemeToggle'

const footerLinks = [
  {
    title: 'Care',
    links: [
      { to: '/therapy', label: 'Therapy Services' },
      { to: '/pricing', label: 'Pricing' },
      { to: '/methodology', label: 'Methodology' },
      { to: '/faq', label: 'FAQ & Support' },
    ],
  },
  {
    title: 'Academy',
    links: [
      { to: '/academy', label: 'MentaLens Academy' },
      { to: '/join', label: 'Join the Vanguard' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { to: '/privacy', label: 'Privacy' },
      { to: '/terms', label: 'Terms' },
      { to: '/faq', label: 'Crisis Resources' },
    ],
  },
]

const social = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: Mail, label: 'Email', href: 'mailto:hello@mentalens.in' },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-teal text-brand-bg dark:bg-brand-dark-elevated">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(213,176,100,0.12),transparent_50%)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_repeat(3,1fr)]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="MentaLens" className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-gold/40" />
              <div>
                <p className="font-heading text-xl font-bold">MentaLens</p>
                <p className="text-sm text-brand-bg/75 dark:text-brand-dark-muted">
                  Break the cycle. Build the standard.
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-brand-bg/80 dark:text-brand-dark-muted">
              India's intensive digital therapy platform and training academy for psychologists
              who refuse passive care.
            </p>
            <ThemeToggle showLabel className="border-white/20 bg-white/10" />
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-brand-gold-hover">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-brand-bg/80 transition hover:text-white dark:text-brand-dark-muted"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/15 pt-8 md:flex-row">
          <p className="text-sm text-brand-bg/70 dark:text-brand-dark-muted">
            © {new Date().getFullYear()} MentaLens India. All rights reserved.
          </p>
          <div className="flex gap-3">
            {social.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                whileHover={{ scale: 1.1, opacity: 1 }}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-brand-bg opacity-80 transition hover:bg-brand-gold hover:text-brand-text-main"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
