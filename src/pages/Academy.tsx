import { BookOpen, GraduationCap, Layers, MapPin, Target, Users } from 'lucide-react'
import { Button } from '@/components/Button'
import { Accordion, type AccordionItem } from '@/components/Accordion'
import { BentoCard, BentoGrid } from '@/components/BentoCard'
import { FeatureCard } from '@/components/FeatureCard'
import { GlassSurface } from '@/components/GlassSurface'
import { PageHero, Reveal, Section } from '@/components/Section'
import { viewportOnce } from '@/lib/animations'

const curriculum: AccordionItem[] = [
  {
    id: 'supervision',
    question: 'Supervised Guided Sessions',
    answer:
      'Trainees lead sessions with live supervision, structured debriefs, and immediate feedback — including cases with Indian family dynamics, exam stress, and workplace burnout. Minimum 40 supervised hours per cohort.',
  },
  {
    id: 'shadowing',
    question: 'Shadowing & Co-Therapy',
    answer:
      'Observe senior MentaLens clinicians in real cases, then step into co-facilitated sessions. Learn Gen Z communication — DMs, memes, and honesty — without losing clinical rigour.',
  },
  {
    id: 'modalities',
    question: 'Modality Deep Dives',
    answer:
      'Structured modules in CBT, DBT, and somatic-informed care — each adapted for Indian cultural context. Includes case formulation workshops, outcome measurement, and homework design for busy professionals.',
  },
  {
    id: 'cultural',
    question: 'Cultural Fluency Training',
    answer:
      'Family systems in Indian households, exam pressure pipelines (JEE/NEET/UPSC), caste and class dynamics in therapy rooms, and multilingual session delivery across Hindi, Tamil, Telugu, Bengali, Marathi, and more.',
  },
  {
    id: 'org',
    question: 'Organizational Psychology Track',
    answer:
      'Optional track for trainees interested in career psychology and corporate wellness — covering focus alignment, manager training, burnout screening, and workplace intervention design for Indian startups and IT firms.',
  },
  {
    id: 'transition',
    question: 'Trainee to Vanguard Transition',
    answer:
      'Clear pathway from supervised practice to licensed roster placement, with RCI-aligned competency milestones instead of vague "readiness" calls. Graduates who meet standards receive roster invitation.',
  },
  {
    id: 'intakes',
    question: 'Upcoming Cohorts',
    answer:
      'New academy cohorts open quarterly across India (virtual + select hybrid hubs). Applications reviewed on clinical alignment, native language fluency, and appetite for intensive work. Next intake: Monsoon 2026.',
  },
]

const phases = [
  { step: '01', title: 'Foundation', weeks: 'Weeks 1–4', detail: 'Ethics, intake design, Indian client context, platform orientation, and observation-only shadowing.' },
  { step: '02', title: 'Co-Facilitation', weeks: 'Weeks 5–10', detail: 'Co-lead sessions with senior clinicians. Weekly supervision debriefs and competency rubric scoring.' },
  { step: '03', title: 'Solo Practice', weeks: 'Weeks 11–16', detail: 'Lead sessions independently with live supervision. Outcome tracking and case portfolio development.' },
  { step: '04', title: 'Vanguard Review', weeks: 'Week 17+', detail: 'Final competency assessment, roster interview, and optional corporate track certification.' },
]

const stats = [
  { value: '16+', label: 'Weeks of supervised training' },
  { value: '40+', label: 'Supervised session hours' },
  { value: '8', label: 'Max trainees per cohort' },
  { value: 'RCI', label: 'Aligned competency framework' },
]

export function Academy() {
  return (
    <main>
      <PageHero
        eyebrow="MentaLens Academy · India"
        title="Train the therapists tomorrow needs."
        description="Supervised training for psychologists who want to work with Indian Gen Z — not with templates designed for American suburbs."
      >
        <Button to="/join">Apply to Academy</Button>
        <Button to="/faq" variant="outline">
          Program FAQ
        </Button>
      </PageHero>

      <Section className="pt-0 dark:bg-brand-dark-bg">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <GlassSurface
              key={stat.label}
              variant="card"
              accent="sage"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ delay: index * 0.08 }}
              className="p-6 text-center"
            >
              <p className="font-heading text-3xl font-bold text-brand-gold">{stat.value}</p>
              <p className="mt-2 text-sm text-brand-text-muted dark:text-brand-dark-muted">{stat.label}</p>
            </GlassSurface>
          ))}
        </div>
      </Section>

      <Section mesh className="dark:bg-brand-dark-bg">
        <Reveal className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-teal dark:text-brand-sage">
            Why this Academy exists
          </p>
          <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl">
            India's therapy gap is a training gap.
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
            Most psychology programmes teach theory. Few teach how to work with a 22-year-old in
            Bangalore who cannot tell their parents they are in therapy, or a couple navigating
            joint-family pressure in Pune. MentaLens Academy fills that gap with supervised,
            real-world intensity.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            icon={GraduationCap}
            title="RCI-Aligned Framework"
            description="Competency milestones mapped to Rehabilitation Council of India standards — not arbitrary 'feel ready' assessments."
          />
          <FeatureCard
            icon={Users}
            title="Small Cohorts"
            description="Maximum 8 trainees per cohort so every session gets meaningful supervision time — not factory-style batch processing."
          />
          <FeatureCard
            icon={MapPin}
            title="India-First Cases"
            description="Exam trauma, family WhatsApp drama, startup burnout, tier-2 city loneliness — the cases your textbooks skipped."
          />
        </div>
      </Section>

      <Section mesh className="dark:bg-brand-dark-surface/40">
        <Reveal className="mb-10">
          <h2 className="font-heading text-4xl font-bold">Training Phases</h2>
          <p className="mt-3 max-w-2xl text-lg text-brand-text-muted dark:text-brand-dark-muted">
            A structured 16+ week journey from observation to independent practice.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {phases.map((phase, index) => (
            <GlassSurface
              key={phase.step}
              variant="card"
              accent={index % 2 === 0 ? 'teal' : 'gold'}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ delay: index * 0.1 }}
              className="p-6"
            >
              <p className="text-sm font-semibold text-brand-gold">{phase.step}</p>
              <h3 className="mt-2 font-heading text-xl font-bold">{phase.title}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-teal dark:text-brand-sage">
                {phase.weeks}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
                {phase.detail}
              </p>
            </GlassSurface>
          ))}
        </div>
      </Section>

      <Section mesh className="dark:bg-brand-dark-bg">
        <Reveal className="mb-10">
          <h2 className="font-heading text-4xl font-bold">The Curriculum</h2>
          <p className="mt-3 max-w-2xl text-lg text-brand-text-muted dark:text-brand-dark-muted">
            Structured, calm, and deep — covering clinical skills and the cultural fluency Indian
            clients actually need.
          </p>
        </Reveal>
        <Accordion items={curriculum} />
      </Section>

      <Section mesh className="dark:bg-brand-dark-surface/40">
        <Reveal className="mb-10">
          <h2 className="font-heading text-4xl font-bold">Program Tracks</h2>
        </Reveal>
        <BentoGrid columns={2}>
          <BentoCard
            eyebrow="Clinical Track"
            title="Intensive Therapy Practice"
            description="For trainees focused on individual, couple, and family therapy with Gen Z clients. CBT/DBT depth, somatic work, and Indian family systems."
            accent="sage"
            to="/join"
          />
          <BentoCard
            eyebrow="Corporate Track"
            title="Organizational Psychology"
            description="Optional add-on for career psychology, workplace burnout, manager training, and focus alignment — the skills Indian startups actually need."
            accent="gold"
            to="/join"
          />
        </BentoGrid>
      </Section>

      <Section mesh className="dark:bg-brand-dark-bg">
        <Reveal className="mb-10">
          <h2 className="font-heading text-4xl font-bold">Who Should Apply</h2>
        </Reveal>
        <GlassSurface variant="section" accent="teal" className="p-8 md:p-10">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <Target className="h-6 w-6 text-brand-gold" />
                <h3 className="font-heading text-xl font-bold">Ideal candidates</h3>
              </div>
              <ul className="space-y-3 text-brand-text-muted dark:text-brand-dark-muted">
                <li>• RCI-registered or final-year trainee psychologists</li>
                <li>• Fluent in at least two Indian languages</li>
                <li>• Appetite for direct, intensive feedback — not gentle hand-holding</li>
                <li>• Interest in Gen Z mental health and Indian cultural context</li>
                <li>• Available for 8–12 hours/week including supervision</li>
              </ul>
            </div>
            <div>
              <div className="mb-4 flex items-center gap-3">
                <Layers className="h-6 w-6 text-brand-gold" />
                <h3 className="font-heading text-xl font-bold">What you receive</h3>
              </div>
              <ul className="space-y-3 text-brand-text-muted dark:text-brand-dark-muted">
                <li>• 40+ supervised session hours with senior clinicians</li>
                <li>• Structured competency portfolio for RCI documentation</li>
                <li>• Pathway to MentaLens vanguard roster placement</li>
                <li>• Corporate track certification (optional)</li>
                <li>• Peer cohort network across Indian metros</li>
              </ul>
            </div>
          </div>
        </GlassSurface>
      </Section>

      <Section mesh className="dark:bg-brand-dark-surface/40">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <BookOpen className="h-6 w-6 text-brand-teal dark:text-brand-sage" />
                <h2 className="font-heading text-3xl font-bold md:text-4xl">Cohort Registration</h2>
              </div>
              <p className="text-lg leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
                Academy seats are limited to preserve supervision quality. If you are an RCI trainee
                or early-career psychologist ready for intensity, apply now — we will follow up with
                cohort dates for Monsoon 2026 intake.
              </p>
              <p className="mt-4 text-sm text-brand-text-muted dark:text-brand-dark-muted">
                Tuition details shared upon acceptance. Scholarships available for trainees from
                tier-2 and tier-3 cities.
              </p>
            </div>
            <GlassSurface variant="hero" accent="gold" className="p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-teal dark:text-brand-sage">
                Next intake
              </p>
              <p className="mt-3 font-heading text-3xl font-bold">Monsoon 2026 Cohort</p>
              <p className="mt-3 text-brand-text-muted dark:text-brand-dark-muted">
                Rolling applications. Early submissions get priority interviews. Virtual-first with
                optional hybrid sessions in Bangalore, Mumbai, Hyderabad & Delhi NCR.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Button to="/join">Register Interest</Button>
                <Button to="/faq" variant="outline">
                  Academy FAQ
                </Button>
              </div>
            </GlassSurface>
          </div>
        </Reveal>
      </Section>
    </main>
  )
}
