import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Gift, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/Button'
import { GlassSurface } from '@/components/GlassSurface'
import { useBookSession } from '@/context/BookSessionContext'

const services = [
  'Personal Counselling',
  'Couple Counselling',
  'Family Counselling',
  'Career-Oriented Psychology',
  'Corporate / Team Package',
  'Not sure yet',
]

const languages = [
  'English',
  'Hindi',
  'Tamil',
  'Telugu',
  'Bengali',
  'Marathi',
  'Other',
]

export function BookSessionModal() {
  const { isOpen, serviceHint, closeBookModal } = useBookSession()
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) setSubmitted(false)
  }, [isOpen])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center sm:p-6"
          onClick={closeBookModal}
        >
          <div className="absolute inset-0 bg-brand-text-main/40 backdrop-blur-sm dark:bg-black/60" />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="relative w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-session-title"
          >
            <GlassSurface variant="hero" accent="gold" shimmer={false} className="max-h-[90vh] overflow-y-auto p-6 md:p-8">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-teal dark:text-brand-sage">
                    Register interest
                  </p>
                  <h2 id="book-session-title" className="mt-2 font-heading text-2xl font-bold md:text-3xl">
                    Book a session
                  </h2>
                  <p className="mt-2 text-sm text-brand-text-muted dark:text-brand-dark-muted">
                    First session is free. We'll reach out within 24 hours to match you with a clinician.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeBookModal}
                  className="glass-chip rounded-full p-2 text-brand-text-muted hover:text-brand-text-main dark:text-brand-dark-muted dark:hover:text-brand-dark-text"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-brand-teal dark:text-brand-sage" />
                  <h3 className="mt-4 font-heading text-xl font-bold">You're on the list.</h3>
                  <p className="mt-2 text-brand-text-muted dark:text-brand-dark-muted">
                    We got your details. A MentaLens coordinator will contact you soon to schedule your
                    free first session.
                  </p>
                  <div className="mt-8">
                    <Button onClick={closeBookModal}>Close</Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-6 flex items-start gap-3 rounded-2xl border border-brand-gold/30 bg-brand-gold/10 px-4 py-3">
                    <Gift className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
                    <p className="text-sm text-brand-text-main dark:text-brand-dark-text">
                      No payment now. No card required. Just tell us what you need.
                    </p>
                  </div>

                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block space-y-1.5 text-sm">
                        <span className="font-medium">Full name</span>
                        <input
                          required
                          name="name"
                          className="glass-chip w-full rounded-xl px-4 py-2.5 outline-none ring-brand-teal focus:ring-2 dark:text-brand-dark-text"
                          placeholder="Your name"
                        />
                      </label>
                      <label className="block space-y-1.5 text-sm">
                        <span className="font-medium">Phone</span>
                        <input
                          required
                          name="phone"
                          type="tel"
                          className="glass-chip w-full rounded-xl px-4 py-2.5 outline-none ring-brand-teal focus:ring-2 dark:text-brand-dark-text"
                          placeholder="+91 ..."
                        />
                      </label>
                    </div>

                    <label className="block space-y-1.5 text-sm">
                      <span className="font-medium">Email</span>
                      <input
                        required
                        name="email"
                        type="email"
                        className="glass-chip w-full rounded-xl px-4 py-2.5 outline-none ring-brand-teal focus:ring-2 dark:text-brand-dark-text"
                        placeholder="you@email.com"
                      />
                    </label>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block space-y-1.5 text-sm">
                        <span className="font-medium">Service</span>
                        <select
                          key={serviceHint ?? 'default'}
                          name="service"
                          defaultValue={services.includes(serviceHint ?? '') ? serviceHint : ''}
                          required
                          className="glass-chip w-full rounded-xl px-4 py-2.5 outline-none ring-brand-teal focus:ring-2 dark:text-brand-dark-text"
                        >
                          <option value="" disabled>
                            Select a service
                          </option>
                          {services.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block space-y-1.5 text-sm">
                        <span className="font-medium">Preferred language</span>
                        <select
                          name="language"
                          required
                          className="glass-chip w-full rounded-xl px-4 py-2.5 outline-none ring-brand-teal focus:ring-2 dark:text-brand-dark-text"
                        >
                          {languages.map((lang) => (
                            <option key={lang} value={lang}>
                              {lang}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="block space-y-1.5 text-sm">
                      <span className="font-medium">City</span>
                      <input
                        required
                        name="city"
                        className="glass-chip w-full rounded-xl px-4 py-2.5 outline-none ring-brand-teal focus:ring-2 dark:text-brand-dark-text"
                        placeholder="Bangalore, Mumbai, Delhi..."
                      />
                    </label>

                    <label className="block space-y-1.5 text-sm">
                      <span className="font-medium">Anything we should know? (optional)</span>
                      <textarea
                        name="message"
                        rows={3}
                        className="glass-chip w-full rounded-xl px-4 py-2.5 outline-none ring-brand-teal focus:ring-2 dark:text-brand-dark-text"
                        placeholder="Brief context helps us match you faster..."
                      />
                    </label>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <Button type="submit" className="flex-1 sm:flex-none">
                        Submit interest
                      </Button>
                      <Button type="button" variant="outline" onClick={closeBookModal}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </>
              )}
            </GlassSurface>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
