import { GlassSurface } from '@/components/GlassSurface'
import { PageHero, Reveal, Section } from '@/components/Section'

const sections = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing MentaLens services — including therapy booking, the Academy application portal, and corporate wellness programmes — you agree to these Terms of Service. If you do not agree, do not use our platform.

MentaLens is operated by MentaLens India. Services are intended for users located in India unless otherwise agreed in writing for corporate contracts.`,
  },
  {
    title: '2. Therapy Services',
    body: `MentaLens provides online mental health services delivered by RCI-registered or RCI-trainee psychologists under supervision. Therapy is not a substitute for emergency medical care, psychiatric hospitalisation, or crisis intervention.

Your first session is complimentary. Subsequent sessions are billed per the pricing published on our Pricing page. Cancellations with less than 24 hours notice may incur a fee equal to 50% of the session cost.`,
  },
  {
    title: '3. Not an Emergency Service',
    body: `MentaLens is not equipped for psychiatric emergencies. If you or someone you know is in immediate danger, call 112 (Emergency) or 100 (Police). Mental health helplines: Kiran (1800-599-0019), Vandrevala Foundation (1860-2662-345), iCall (+91-9152987821).

Clinicians may break confidentiality if there is imminent risk of harm, as required by professional ethics and applicable law.`,
  },
  {
    title: '4. Academy Programme',
    body: `Academy enrolment is subject to application review, RCI eligibility verification, and signed supervision agreements. Tuition, cohort schedules, and competency milestones are communicated upon acceptance.

Completion of the Academy does not guarantee employment with MentaLens. Roster placement is offered based on clinical competency, cultural fluency, and alignment with our care standard.`,
  },
  {
    title: '5. Corporate Packages',
    body: `Corporate wellness contracts are governed by separate service agreements specifying employee session allocations, reporting cadence, data handling (anonymised aggregate only — no individual session content shared with employers without employee consent), and INR billing terms.

HR dashboards show utilisation metrics and wellbeing trends — never individual therapy notes.`,
  },
  {
    title: '6. Payments & Refunds',
    body: `All prices are listed in Indian Rupees (INR). Payments accepted via UPI, credit/debit card, and net banking. Session packs are non-transferable but may be paused for up to 60 days with written notice.

Refunds for unused sessions in a prepaid pack are processed within 14 business days minus any sessions already consumed at single-session rates.`,
  },
  {
    title: '7. Intellectual Property',
    body: `MentaLens methodology materials, Academy curriculum, branding, and platform code are proprietary. You may not reproduce, distribute, or create derivative works without written permission.

Session recordings are not permitted without explicit mutual consent of client and clinician.`,
  },
  {
    title: '8. Limitation of Liability',
    body: `MentaLens provides a platform connecting clients with licensed clinicians. We are not liable for outcomes of individual therapy, though we maintain supervision and quality standards for all roster clinicians.

Our liability for platform-related issues is limited to the amount paid for services in the 90 days preceding the claim.`,
  },
  {
    title: '9. Changes to Terms',
    body: `We may update these terms periodically. Material changes will be communicated via email to registered users and posted on this page with an updated date. Continued use after changes constitutes acceptance.

Contact legal@mentalens.in for questions. Last updated: June 2026.`,
  },
]

export function Terms() {
  return (
    <main>
      <PageHero
        eyebrow="Legal · Terms"
        title="Terms of Service"
        description="The rules of engagement for therapy, Academy training, and corporate wellness on MentaLens — written in plain language, not legalese fog."
      />

      <Section className="pt-0 dark:bg-brand-dark-bg">
        <div className="space-y-6">
          {sections.map((section, index) => (
            <Reveal key={section.title} delay={index * 0.05}>
              <GlassSurface variant="card" accent="teal" shimmer={false} className="p-8">
                <h2 className="font-heading text-xl font-bold">{section.title}</h2>
                <p className="mt-4 whitespace-pre-line leading-relaxed text-brand-text-muted dark:text-brand-dark-muted">
                  {section.body}
                </p>
              </GlassSurface>
            </Reveal>
          ))}
        </div>
      </Section>
    </main>
  )
}
