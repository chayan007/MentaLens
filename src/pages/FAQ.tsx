import { AlertTriangle } from 'lucide-react'
import { Accordion, type AccordionItem } from '@/components/Accordion'
import { BookSessionButton } from '@/components/BookSessionButton'
import { GlassSurface } from '@/components/GlassSurface'
import { PageHero, Reveal, Section } from '@/components/Section'

const therapyFaq: AccordionItem[] = [
  {
    id: 't1',
    question: 'Who is MentaLens therapy for?',
    answer:
      'Primarily Indians aged 15–35 — students, early professionals, founders, and anyone navigating family pressure, career chaos, or relationship stress. We serve metros and tier-2 cities across India.',
  },
  {
    id: 't2',
    question: 'How do I book a session?',
    answer:
      'Tap Book a Session anywhere on the site. Complete a short intake, choose your preferred Indian language, pick an evening slot if needed, and pay via UPI/card after your free first session.',
  },
  {
    id: 't3',
    question: 'Are sessions fully online?',
    answer:
      'Yes. Secure video sessions from anywhere in India — your room, office cabin, or PG. We send setup instructions after booking.',
  },
  {
    id: 't4',
    question: 'What does therapy cost?',
    answer:
      'Personal counselling from ₹1,499/session, couple from ₹2,499, family from ₹3,499, and career psychology from ₹1,999. Your first session is always free. See the Pricing page for bundles and corporate plans.',
  },
  {
    id: 't5',
    question: 'Will my family find out?',
    answer:
      'Sessions are confidential per clinical ethics and Indian privacy standards. We do not contact family members unless you explicitly request couple/family therapy involving them.',
  },
]

const corporateFaq: AccordionItem[] = [
  {
    id: 'c1',
    question: 'Do you offer corporate mental health packages?',
    answer:
      'Yes. Startup Sprint (5–20 employees from ₹12,999/mo), Scale-Up (21–100 from ₹49,999/mo), and custom Enterprise plans. All include organizational psychologist access, INR billing, and Indian workplace context. See our Pricing page for full details.',
  },
  {
    id: 'c2',
    question: 'Can I book organizational psychology as an individual?',
    answer:
      'Absolutely. Professional Growth Psychology sessions are available for individuals — not only through employer packages. Book for career clarity, imposter syndrome, manager conflict, or founder burnout. First session is free.',
  },
  {
    id: 'c3',
    question: 'How does MentaLens improve workforce productivity?',
    answer:
      'Our organizational psychologists work on focus alignment — helping employees identify energy drains, set boundaries with managers, and build sustainable work rhythms. Teams report fewer sick days, faster decision-making, and less meeting fatigue within 8–12 weeks of structured sessions.',
  },
  {
    id: 'c4',
    question: 'What is "focus alignment" in a corporate context?',
    answer:
      'Focus alignment maps how individual goals connect to team outcomes — and where misalignment causes burnout, presenteeism, or quiet quitting. We run manager workshops and 1:1 sessions to realign priorities, reduce context-switching, and create psychologically safe feedback loops.',
  },
  {
    id: 'c5',
    question: 'Do managers get separate training?',
    answer:
      'Yes. Scale-Up and Enterprise packages include manager mental health training — covering how to spot burnout signals, have difficult conversations, and support Gen Z employees without toxic positivity or "just take a day off" platitudes.',
  },
  {
    id: 'c6',
    question: 'What metrics do HR teams receive?',
    answer:
      'Anonymised aggregate reports only — session utilisation, wellbeing trend scores, workshop attendance, and focus-alignment survey deltas. Individual therapy notes are never shared with employers. Employees retain full confidentiality.',
  },
  {
    id: 'c7',
    question: 'Can corporate packages include career psychology for leadership?',
    answer:
      'Enterprise plans include dedicated leadership coaching — promotion anxiety, founder burnout, board pressure, and team conflict resolution. Leaders get the same intensive model as individual clients, adapted for organizational scale.',
  },
]

const academyFaq: AccordionItem[] = [
  {
    id: 'a1',
    question: 'Who can apply to the Academy?',
    answer:
      'RCI-registered or trainee psychologists pursuing supervised practice with a modern, intensive clinical model — especially those who want to work with Gen Z in India.',
  },
  {
    id: 'a2',
    question: 'Is the Academy part of MentaLens employment?',
    answer:
      'Academy graduates may be invited to join the MentaLens vanguard roster based on competency milestones, cultural fluency, and alignment with our zero-BS standard.',
  },
]

const techFaq: AccordionItem[] = [
  {
    id: 's1',
    question: 'What do I need for online sessions?',
    answer:
      'A private space, stable internet (4G/WiFi), and a phone or laptop with camera and mic. Headphones recommended for PG/shared spaces.',
  },
  {
    id: 's2',
    question: 'How is my data protected?',
    answer:
      'Encrypted platforms, clinical confidentiality standards, and data stored in compliance with applicable Indian regulations. Full policy on request.',
  },
]

export function FAQ() {
  return (
    <main>
      <PageHero
        eyebrow="FAQ & Support · India"
        title="Answers without the runaround."
        description="Therapy, academy, pricing, and tech — organized for Indians who don't have time to chase support tickets."
      >
        <BookSessionButton>Book a Session</BookSessionButton>
      </PageHero>

      <Section className="pt-0 dark:bg-brand-dark-bg">
        <Reveal>
          <GlassSurface
            variant="card"
            shimmer={false}
            className="mb-10 flex items-start gap-4 rounded-2xl border-red-300/30 bg-red-50/80 p-5 text-red-900 dark:border-red-500/20 dark:bg-red-950/40 dark:text-red-200"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-semibold">Crisis resources — India</p>
              <p className="mt-1 text-sm leading-relaxed">
                If you or someone you know is in immediate danger, call <strong>112</strong> (Emergency)
                or <strong>100</strong> (Police). Mental health helplines:{' '}
                <strong>Kiran (1800-599-0019)</strong>, <strong>Vandrevala Foundation (1860-2662-345)</strong>,{' '}
                <strong>iCall (+91-9152987821)</strong>. MentaLens is not an emergency service.
              </p>
            </div>
          </GlassSurface>
        </Reveal>

        <div className="space-y-12">
          <div>
            <h2 className="mb-5 font-heading text-2xl font-bold">Therapy Sessions</h2>
            <Accordion items={therapyFaq} />
          </div>
          <div>
            <h2 className="mb-5 font-heading text-2xl font-bold">Corporate & Career Psychology</h2>
            <Accordion items={corporateFaq} />
          </div>
          <div>
            <h2 className="mb-5 font-heading text-2xl font-bold">Academy Requirements</h2>
            <Accordion items={academyFaq} />
          </div>
          <div>
            <h2 className="mb-5 font-heading text-2xl font-bold">Technical Support</h2>
            <Accordion items={techFaq} />
          </div>
        </div>
      </Section>
    </main>
  )
}
