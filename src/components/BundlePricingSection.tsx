import { AnimatePresence, motion } from 'framer-motion'
import { Check, CreditCard, Smartphone, Wallet } from 'lucide-react'
import { useState } from 'react'
import { BookSessionButton } from '@/components/BookSessionButton'
import { GlassSurface } from '@/components/GlassSurface'
import { Reveal, Section } from '@/components/Section'
import {
  bundlePrice,
  formatInr,
  personalPlans,
  sessionBundles,
  therapyTypeOptions,
  type TherapyTypeId,
} from '@/lib/pricing'
import { cn } from '@/lib/utils'

const paymentMethods = [
  { icon: Smartphone, label: 'UPI' },
  { icon: CreditCard, label: 'Cards' },
  { icon: Wallet, label: 'Net banking' },
]

export function BundlePricingSection() {
  const [therapyType, setTherapyType] = useState<TherapyTypeId>('personal')
  const plan = personalPlans[therapyTypeOptions.find((o) => o.id === therapyType)!.planIndex]

  return (
    <Section id="bundles" className="dark:bg-brand-dark-bg">
      <Reveal className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-teal dark:text-brand-sage">
          Save with bundles
        </p>
        <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl">
          Commit longer. Pay less per session.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-text-muted dark:text-brand-dark-muted">
          Pick your therapy type — prices update instantly. Every bundle still starts with a free
          first session.
        </p>
      </Reveal>

      {/* Therapy type selector — UI/UX Pro pricing toggle pattern */}
      <div className="mb-10 flex justify-center">
        <div className="glass-chip inline-flex flex-wrap justify-center gap-1 rounded-full p-1.5">
          {therapyTypeOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setTherapyType(option.id)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                therapyType === option.id
                  ? 'bg-brand-gold text-brand-text-main shadow-md'
                  : 'text-brand-text-muted hover:text-brand-teal dark:text-brand-dark-muted dark:hover:text-brand-sage',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {sessionBundles.map((bundle, index) => {
          const { total, perSession, saved } = bundlePrice(
            plan.sessionPrice,
            bundle.sessions,
            bundle.discount,
          )
          const original = plan.sessionPrice * bundle.sessions

          return (
            <GlassSurface
              key={bundle.id}
              variant="card"
              accent={bundle.highlight ? 'gold' : 'sage'}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, type: 'spring', stiffness: 300, damping: 28 }}
              className={cn(
                'relative flex flex-col p-6 md:p-8',
                bundle.highlight && 'scale-[1.02] border-brand-gold/50 ring-2 ring-brand-gold/30 md:scale-105',
              )}
            >
              {bundle.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gold px-4 py-1 text-xs font-bold text-brand-text-main shadow-lg">
                  {bundle.badge}
                </span>
              )}

              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="font-heading text-xl font-bold">{bundle.name}</h3>
                <span className="glass-chip rounded-full px-2.5 py-0.5 text-xs font-semibold text-brand-teal dark:text-brand-sage">
                  {bundle.sessions} sessions
                </span>
              </div>

              <p className="text-sm leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
                {bundle.description}
              </p>

              <div className="mt-6 border-t border-brand-sage/20 pt-6 dark:border-white/10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${therapyType}-${bundle.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <span className="text-sm text-brand-text-muted line-through dark:text-brand-dark-muted">
                          {formatInr(original)}
                        </span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-heading text-3xl font-bold text-brand-gold">
                            {formatInr(total)}
                          </span>
                          <span className="text-xs text-brand-text-muted dark:text-brand-dark-muted">
                            total
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-brand-text-muted dark:text-brand-dark-muted">
                          {formatInr(perSession)} / session
                        </p>
                      </div>
                      <span className="rounded-full bg-brand-teal/15 px-3 py-1 text-xs font-bold text-brand-teal dark:bg-brand-sage/15 dark:text-brand-sage">
                        Save {formatInr(saved)}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <ul className="mt-5 flex-1 space-y-2">
                {bundle.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-2 text-sm text-brand-text-main dark:text-brand-dark-text"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal dark:text-brand-sage" />
                    {perk}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <BookSessionButton
                  serviceHint={plan.title}
                  variant={bundle.highlight ? 'gold' : 'outline'}
                  className="w-full"
                >
                  Book Free Session
                </BookSessionButton>
              </div>
            </GlassSurface>
          )
        })}
      </div>

      {/* Payment trust strip */}
      <GlassSurface
        variant="section"
        accent="teal"
        shimmer={false}
        className="mt-10 flex flex-col items-center gap-6 px-6 py-8 md:flex-row md:justify-between md:px-10"
      >
        <div className="text-center md:text-left">
          <p className="font-heading font-semibold">Pay your way — all in INR</p>
          <p className="mt-1 text-sm text-brand-text-muted dark:text-brand-dark-muted">
            Couple & family custom bundles available on request. No USD conversion. No hidden fees.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {paymentMethods.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="glass-chip flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium"
            >
              <Icon className="h-4 w-4 text-brand-teal dark:text-brand-sage" />
              {label}
            </div>
          ))}
        </div>
      </GlassSurface>
    </Section>
  )
}
