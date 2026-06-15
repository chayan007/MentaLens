import { Check, Shield, Sparkles, Target, Users } from 'lucide-react'
import { BookSessionButton } from '@/components/BookSessionButton'
import { Button } from '@/components/Button'
import { ComparisonTable } from '@/components/ComparisonTable'
import { GlassSurface } from '@/components/GlassSurface'
import { PageHero, Reveal, Section } from '@/components/Section'
import { viewportOnce } from '@/lib/animations'

const pillars = [
  {
    step: '01',
    title: 'Face it',
    body: 'We name the pattern — exam anxiety, family guilt, toxic manager, situationship — without cushioning it. Indian context is built in, not bolted on.',
    accent: 'sage' as const,
  },
  {
    step: '02',
    title: 'Fix it',
    body: 'CBT, DBT, and somatic-informed techniques applied with precision. Shorter feedback loops, Hindi/English delivery, and homework that fits your schedule.',
    accent: 'teal' as const,
  },
  {
    step: '03',
    title: 'Own it',
    body: 'You leave with agency, not dependency. The goal is clarity you can sustain — not another weekly vent loop your friends are tired of hearing.',
    accent: 'gold' as const,
  },
]

const research = [
  'CBT adapted for high-pressure Indian education & career paths',
  'DBT for emotional regulation when family WhatsApp groups trigger you',
  'Somatic techniques for body-held stress from hustle culture',
  'Organizational psychology models for workplace burnout',
  'Outcome tracking between sessions — progress you can actually see',
]

const standardPillars = [
  {
    icon: Target,
    title: 'Active architecture',
    body: 'Structured sessions with goals, homework, and milestones — not open-ended venting.',
  },
  {
    icon: Users,
    title: 'India-first context',
    body: 'Family pressure, exam trauma, hustle culture — built in, not explained from scratch.',
  },
  {
    icon: Shield,
    title: 'RCI-aligned care',
    body: 'Licensed clinicians supervised to the MentaLens intensive model, not listing-portal roulette.',
  },
]

const standardPromises = [
  'First session always free',
  'Same therapist continuity',
  'Hindi, English & regional languages',
  'Evening slots for working professionals',
  'Progress tracked between sessions',
]

export function Methodology() {
  return (
    <main>
      <PageHero
        eyebrow="Methodology · India"
        title="Passive listening isn't therapy. Architecture is."
        description="MentaLens treats mental health like engineering — diagnose, design, deploy, iterate. Built for India, not copy-pasted from Silicon Valley."
      >
        <BookSessionButton>Start Therapy</BookSessionButton>
      </PageHero>

      <Section mesh className="dark:bg-brand-dark-bg">
        <Reveal className="mb-12">
          <h2 className="font-heading text-4xl font-bold">The Blueprint</h2>
          <p className="mt-3 max-w-2xl text-lg text-brand-text-muted dark:text-brand-dark-muted">
            Face it. Fix it. Own it. — three phases that turn insight into durable change.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <GlassSurface
              key={pillar.step}
              variant="card"
              accent={pillar.accent}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ delay: index * 0.1, type: 'spring', stiffness: 300, damping: 28 }}
              className="p-8"
            >
              <p className="text-sm font-semibold text-brand-gold">{pillar.step}</p>
              <h3 className="mt-3 font-heading text-2xl font-bold">{pillar.title}</h3>
              <p className="mt-4 leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
                {pillar.body}
              </p>
            </GlassSurface>
          ))}
        </div>
      </Section>

      <Section mesh className="dark:bg-brand-dark-surface/40">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-teal dark:text-brand-sage">
              Intensive Research
            </p>
            <h2 className="mt-3 font-heading text-4xl font-bold">
              Data-driven models. Human delivery.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
              We combine evidence-based modalities with session structures designed for Indians
              who grew up online — clearer milestones, INR-transparent pricing, and zero
              performative progress posts.
            </p>
          </Reveal>
          <ul className="space-y-4">
            {research.map((item, index) => (
              <GlassSurface
                key={item}
                variant="chip"
                shimmer={false}
                accent="sage"
                initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                viewport={viewportOnce}
                transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl px-5 py-4 text-brand-text-main dark:text-brand-dark-text"
              >
                {item}
              </GlassSurface>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="dark:bg-brand-dark-bg">
        <Reveal className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-teal dark:text-brand-sage">
            How we compare
          </p>
          <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl">
            MentaLens compared to others
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-brand-text-muted dark:text-brand-dark-muted">
            Listing portals, EAP helplines, and global apps weren't built for Indian family dynamics,
            exam pressure, or how Gen Z actually wants therapy. Here's MentaLens vs. everyone else.
          </p>
        </Reveal>
        <ComparisonTable />
      </Section>

      <Section className="dark:bg-brand-dark-surface/30">
        <Reveal>
          <GlassSurface
            variant="section"
            accent="gold"
            shimmer={false}
            className="overflow-hidden"
          >
            <div className="grid gap-10 p-8 md:p-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <span className="mb-6 inline-flex rounded-full border border-brand-teal/25 bg-brand-sage/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-teal dark:border-brand-sage/30 dark:bg-brand-sage/10 dark:text-brand-sage">
                  The MentaLens Standard
                </span>
                <h2 className="font-heading text-3xl font-bold text-brand-text-main md:text-4xl lg:text-5xl dark:text-brand-dark-text">
                  Therapists who build clarity — not dependency.
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
                  MentaLens clinicians are active architects for mental clarity — not passive
                  listeners billing by the hour. We match you with someone who gets Indian context
                  and Gen Z communication.
                </p>

                <ul className="mt-8 space-y-3">
                  {standardPromises.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-brand-text-main md:text-base dark:text-brand-dark-text"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-teal/15 text-brand-teal dark:bg-brand-sage/15 dark:text-brand-sage">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap gap-4">
                  <BookSessionButton>Book Free Session</BookSessionButton>
                  <Button to="/pricing" variant="outline">
                    View Pricing
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {standardPillars.map((pillar) => (
                  <GlassSurface
                    key={pillar.title}
                    variant="card"
                    accent="sage"
                    shimmer={false}
                    className="p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gold/20 text-brand-teal dark:text-brand-gold">
                        <pillar.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-brand-text-main dark:text-brand-dark-text">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
                          {pillar.body}
                        </p>
                      </div>
                    </div>
                  </GlassSurface>
                ))}

                <div className="flex items-center gap-3 rounded-2xl border border-brand-gold/35 bg-brand-gold/15 px-5 py-4 sm:col-span-2 lg:col-span-1">
                  <Sparkles className="h-5 w-5 shrink-0 text-brand-gold" />
                  <p className="text-sm font-medium text-brand-text-main dark:text-brand-dark-text">
                    Ready for that level of care? Your first session costs ₹0 — no card required.
                  </p>
                </div>
              </div>
            </div>
          </GlassSurface>
        </Reveal>
      </Section>
    </main>
  )
}
