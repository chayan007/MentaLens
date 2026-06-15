import { Gift, Sparkles } from 'lucide-react'
import { BentoGrid } from '@/components/BentoCard'
import { BundlePricingSection } from '@/components/BundlePricingSection'
import { BookSessionButton } from '@/components/BookSessionButton'
import { Button } from '@/components/Button'
import { GlassSurface } from '@/components/GlassSurface'
import { PageHero, Reveal, Section } from '@/components/Section'
import { viewportOnce } from '@/lib/animations'
import { corporatePlans, personalPlans } from '@/lib/pricing'
import { cn } from '@/lib/utils'

export function Pricing() {
  return (
    <main>
      <PageHero
        eyebrow="Pricing · no cap (well, there is — it's in INR)"
        title={
          <>
            Know what you're paying.
            <span className="block text-gradient-gold">Zero plot twists.</span>
          </>
        }
        description="First session's on us — meet your therapist, vibe-check the fit, then decide if you're in. UPI-friendly. No 'DM for rates' energy. No auntie-level fine print."
      >
        <BookSessionButton>Book Free First Session</BookSessionButton>
        <Button to="/therapy" variant="outline">
          Explore Services
        </Button>
      </PageHero>

      <Section className="pt-0 dark:bg-brand-dark-bg">
        <Reveal>
          <GlassSurface
            variant="section"
            accent="gold"
            shimmer={false}
            className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-8 py-10 text-center md:flex-row md:text-left"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-gold/20 text-brand-gold">
              <Gift className="h-8 w-8" />
            </div>
            <div>
              <p className="font-heading text-xl font-bold">First session is always free</p>
              <p className="mt-2 text-brand-text-muted dark:text-brand-dark-muted">
                Whether personal, couple, family, or career psychology — your intake session costs
                ₹0. No card required to book. UPI or card only when you continue.
              </p>
            </div>
          </GlassSurface>
        </Reveal>
      </Section>

      <Section mesh className="dark:bg-brand-dark-bg">
        <Reveal className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-teal dark:text-brand-sage">
            Individual & Family
          </p>
          <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl">
            Therapy pricing that makes sense in India.
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {personalPlans.map((plan, index) => (
            <GlassSurface
              key={plan.title}
              variant="card"
              accent={plan.accent}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ delay: index * 0.08, type: 'spring', stiffness: 300, damping: 28 }}
              className="flex flex-col p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-surface text-brand-teal dark:bg-brand-dark-elevated dark:text-brand-sage">
                  <plan.icon className="h-6 w-6" />
                </div>
                <span className="glass-chip rounded-full px-3 py-1 text-xs font-semibold text-brand-gold">
                  1st session free
                </span>
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold">{plan.title}</h3>
              <p className="mt-2 leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
                {plan.description}
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-heading text-4xl font-bold text-brand-gold">{plan.price}</span>
                <span className="text-sm text-brand-text-muted dark:text-brand-dark-muted">{plan.per}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-2">
                {plan.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-brand-text-main dark:text-brand-dark-text"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal dark:text-brand-sage" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <BookSessionButton serviceHint={plan.title} className="w-full">
                  Book Free Session
                </BookSessionButton>
              </div>
            </GlassSurface>
          ))}
        </div>
      </Section>

      <Section mesh className="dark:bg-brand-dark-surface/40" id="corporate">
        <Reveal className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-teal dark:text-brand-sage">
            Corporate Packages
          </p>
          <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl">
            Mental health for Indian teams that actually ship.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-text-muted dark:text-brand-dark-muted">
            Organizational psychologists embedded in your workplace — not a generic EAP helpline
            nobody uses. All packages include a free pilot session for HR leads.
          </p>
        </Reveal>

        <BentoGrid columns={3}>
          {corporatePlans.map((pkg) => (
            <GlassSurface
              key={pkg.name}
              variant="card"
              accent={pkg.highlight ? 'gold' : 'sage'}
              whileHover={{ y: -6, scale: 1.02 }}
              className={cn(
                'relative flex flex-col p-8',
                pkg.highlight && 'border-brand-gold/50 ring-2 ring-brand-gold/30',
              )}
            >
              {pkg.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gold px-4 py-1 text-xs font-bold text-brand-text-main">
                  Most Popular
                </span>
              )}
              <pkg.icon className="h-8 w-8 text-brand-teal dark:text-brand-sage" />
              <h3 className="mt-4 font-heading text-2xl font-bold">{pkg.name}</h3>
              <p className="text-sm text-brand-text-muted dark:text-brand-dark-muted">{pkg.size}</p>
              <p className="mt-2 font-heading text-xl font-bold text-brand-gold">{pkg.price}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {pkg.features.map((f) => (
                  <li
                    key={f}
                    className="text-sm leading-relaxed text-brand-text-main dark:text-brand-dark-text"
                  >
                    ✓ {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button to="/faq" variant={pkg.highlight ? 'gold' : 'outline'} className="w-full">
                  Get a Quote
                </Button>
              </div>
            </GlassSurface>
          ))}
        </BentoGrid>
      </Section>

      <BundlePricingSection />
    </main>
  )
}
