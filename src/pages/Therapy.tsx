import { Heart, Home as HomeIcon, TrendingUp, Users } from 'lucide-react'
import { BookSessionButton } from '@/components/BookSessionButton'
import { Button } from '@/components/Button'
import { GlassSurface } from '@/components/GlassSurface'
import { PageHero, Reveal, Section } from '@/components/Section'
import { viewportOnce } from '@/lib/animations'

const services = [
  {
    icon: Heart,
    title: 'Individual Therapy',
    description:
      'For the 3 a.m. overthinking, the exam panic, the breakup you cannot tell your parents about. Radical honesty + structure — not sympathy without direction.',
    points: ['Anxiety & burnout', 'Self-worth & identity', 'Trauma & family pressure'],
    accent: 'sage' as const,
  },
  {
    icon: Users,
    title: 'Couple Therapy',
    description:
      'Modern Indian relationships are messy — long distance, family interference, "when are you getting married?" Navigate it without outdated gyaan.',
    points: ['Communication breakdown', 'Family vs. partner conflict', 'Trust & boundaries'],
    accent: 'gold' as const,
  },
  {
    icon: HomeIcon,
    title: 'Family Therapy',
    description:
      'Generational trauma does not fix itself with one "family meeting." We work with the whole system — parents, siblings, and the unspoken rules.',
    points: ['Parent-teen conflict', 'Marriage pressure', 'Intergenerational patterns'],
    accent: 'teal' as const,
  },
  {
    icon: TrendingUp,
    title: 'Professional Growth Psychology',
    description:
      'Organizational psychologists work with you on career clarity, leadership anxiety, imposter syndrome, and workplace burnout — whether you are in IT, consulting, or building your own startup.',
    points: ['Career transitions', 'Manager & leadership stress', 'Work-life boundary setting'],
    accent: 'gold' as const,
  },
]

const serviceBookHints: Record<string, string> = {
  'Individual Therapy': 'Personal Counselling',
  'Couple Therapy': 'Couple Counselling',
  'Family Therapy': 'Family Counselling',
  'Professional Growth Psychology': 'Career-Oriented Psychology',
}

export function Therapy() {
  return (
    <main>
      <PageHero
        eyebrow="Therapy Services · India"
        title="Therapy that gets your context — not just your symptoms."
        description="For Indians aged 15–35 across metros and tier-2 cities. Sessions in your native language. Evening slots. Your first session is always free."
      >
        <BookSessionButton>Book Free Session</BookSessionButton>
        <Button to="/pricing" variant="outline">
          View Pricing
        </Button>
      </PageHero>

      <Section mesh className="dark:bg-brand-dark-bg">
        <div className="space-y-8">
          {services.map((service, index) => (
            <GlassSurface
              key={service.title}
              variant="card"
              accent={service.accent}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="grid gap-8 p-8 md:grid-cols-[auto_1fr_auto] md:items-center md:p-10"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-surface text-brand-teal dark:bg-brand-dark-elevated dark:text-brand-sage">
                <service.icon className="h-8 w-8" />
              </div>
              <div>
                <h2 className="font-heading text-3xl font-bold">{service.title}</h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
                  {service.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="glass-chip rounded-full px-3 py-1 text-sm text-brand-teal dark:text-brand-sage"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <BookSessionButton
                serviceHint={serviceBookHints[service.title]}
                className="md:self-end"
              >
                Book Now
              </BookSessionButton>
            </GlassSurface>
          ))}
        </div>
      </Section>

      <Section mesh className="dark:bg-brand-dark-surface/40" id="org-psych">
        <Reveal>
          <GlassSurface variant="section" accent="teal" className="grid gap-8 p-8 md:grid-cols-[auto_1fr] md:items-center md:p-10">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-brand-teal/15 text-brand-teal dark:bg-brand-sage/15 dark:text-brand-sage">
              <TrendingUp className="h-10 w-10" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-teal dark:text-brand-sage">
                Professional Growth Psychology
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold md:text-4xl">
                Organizational psychologists. For you — not just your company.
              </h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
                MentaLens organizational psychologists work 1:1 with individuals on career clarity,
                imposter syndrome, toxic manager dynamics, and leadership anxiety — whether you are in
                IT, consulting, banking, or building a startup in India. This is not generic HR
                counselling. It is structured professional growth psychology.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {['Promotion anxiety', 'Founder burnout', 'Team conflict', 'Career pivots', 'Return-to-office stress'].map(
                  (tag) => (
                    <li
                      key={tag}
                      className="glass-chip rounded-full px-3 py-1 text-sm text-brand-teal dark:text-brand-sage"
                    >
                      {tag}
                    </li>
                  ),
                )}
              </ul>
              <div className="mt-6 flex flex-wrap gap-4">
                <BookSessionButton serviceHint="Career-Oriented Psychology">
                  Book Org Psych Session
                </BookSessionButton>
                <Button to="/pricing" variant="outline">
                  See Pricing
                </Button>
              </div>
            </div>
          </GlassSurface>
        </Reveal>
      </Section>

      <Section className="dark:bg-brand-dark-bg">
        <Reveal>
          <GlassSurface variant="section" accent="gold" className="mx-auto max-w-3xl px-8 py-12 text-center">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Stop doom-scrolling. Start doing the work.
            </h2>
            <p className="mt-4 text-lg text-brand-text-muted dark:text-brand-dark-muted">
              First session free. Online across India. Structured progress — not endless
              venting that your friends are tired of hearing.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <BookSessionButton>Book Free Session</BookSessionButton>
              <Button to="/pricing" variant="outline">
                View Pricing
              </Button>
            </div>
          </GlassSurface>
        </Reveal>
      </Section>
    </main>
  )
}
