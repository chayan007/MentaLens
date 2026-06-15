import { Button } from '@/components/Button'
import { GlassSurface } from '@/components/GlassSurface'
import { PageHero, Reveal, Section } from '@/components/Section'

const benefits = [
  'Zero admin bloat — your time goes to clients, not hospital paperwork loops',
  'Intensive care model built for Indian Gen Z, not imported Western templates',
  'Hindi + English sessions, evening slots, INR pay — how Indian clinicians actually work',
  'Academy pipeline for continuous growth and supervised case development',
]

export function Join() {
  return (
    <main>
      <PageHero
        dark
        eyebrow="Join the Vanguard · India"
        title="Don't just enter the industry. Upgrade it."
        description="We are recruiting RCI-aligned psychologists who are clinically sharp, culturally fluent, and tired of clinics that treat depth like a liability."
      >
        <Button to="/faq" variant="ghost" className="bg-brand-gold text-brand-text-main">
          Apply Now
        </Button>
      </PageHero>

      <Section mesh className="dark:bg-brand-dark-bg">
        <Reveal className="mb-10">
          <h2 className="font-heading text-4xl font-bold">The MentaLens Difference</h2>
          <p className="mt-3 max-w-2xl text-lg text-brand-text-muted dark:text-brand-dark-muted">
            Not another hospital OPD with a website. A vanguard for therapists who want their work
            to actually move people — across metros and tier-2 India.
          </p>
        </Reveal>

        <ul className="grid gap-4 md:grid-cols-2">
          {benefits.map((benefit, index) => (
            <GlassSurface
              key={benefit}
              variant="card"
              accent={index % 2 === 0 ? 'sage' : 'teal'}
              className="rounded-2xl px-6 py-5 text-brand-text-main dark:text-brand-dark-text"
            >
              {benefit}
            </GlassSurface>
          ))}
        </ul>
      </Section>

      <Section mesh className="dark:bg-brand-dark-surface/40">
        <Reveal>
          <GlassSurface variant="hero" accent="gold" className="mx-auto max-w-2xl p-8 md:p-10">
            <h2 className="font-heading text-3xl font-bold">Application Gateway</h2>
            <p className="mt-3 text-brand-text-muted dark:text-brand-dark-muted">
              Tell us your RCI status, where you trained, and why the zero-BS standard resonates
              with your practice.
            </p>

            <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block space-y-2 text-sm">
                  <span className="font-medium">Full name</span>
                  <input
                    required
                    className="glass-chip w-full rounded-xl px-4 py-3 outline-none ring-brand-teal focus:ring-2 dark:text-brand-dark-text"
                    placeholder="Dr. Priya Sharma"
                  />
                </label>
                <label className="block space-y-2 text-sm">
                  <span className="font-medium">Email</span>
                  <input
                    required
                    type="email"
                    className="glass-chip w-full rounded-xl px-4 py-3 outline-none ring-brand-teal focus:ring-2 dark:text-brand-dark-text"
                    placeholder="you@email.com"
                  />
                </label>
              </div>
              <label className="block space-y-2 text-sm">
                <span className="font-medium">Clinical experience & RCI status</span>
                <textarea
                  required
                  rows={4}
                  className="glass-chip w-full rounded-xl px-4 py-3 outline-none ring-brand-teal focus:ring-2 dark:text-brand-dark-text"
                  placeholder="RCI registration, years licensed, modalities, cities served..."
                />
              </label>
              <label className="block space-y-2 text-sm">
                <span className="font-medium">Why MentaLens?</span>
                <textarea
                  required
                  rows={4}
                  className="glass-chip w-full rounded-xl px-4 py-3 outline-none ring-brand-teal focus:ring-2 dark:text-brand-dark-text"
                  placeholder="What makes you a fit for intensive, India-first care?"
                />
              </label>
              <Button type="submit">Submit Application</Button>
            </form>
          </GlassSurface>
        </Reveal>
      </Section>
    </main>
  )
}
