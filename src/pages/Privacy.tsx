import { GlassSurface } from '@/components/GlassSurface'
import { PageHero, Reveal, Section } from '@/components/Section'

const sections = [
  {
    title: '1. Information We Collect',
    body: `We collect information you provide directly when booking therapy, applying to the Academy, or contacting support — including your name, email, phone number, city, preferred language, and clinical intake details relevant to matching you with a clinician.

We also collect technical data necessary to run secure video sessions: device type, browser, IP address, and session logs. We do not sell your personal data to third parties.`,
  },
  {
    title: '2. How We Use Your Information',
    body: `Your information is used to deliver therapy services, match you with RCI-aligned clinicians, process payments in INR, send session reminders, and improve our platform. Clinical notes are maintained by your assigned psychologist under professional ethics standards — separate from marketing data.

We may use anonymised, aggregated data for internal research on therapy outcomes and platform improvement. Individual sessions are never used for advertising.`,
  },
  {
    title: '3. Clinical Confidentiality',
    body: `Therapy sessions are confidential between you and your clinician, subject to standard exceptions: imminent risk of harm to yourself or others, abuse of a minor or vulnerable person, or court orders under applicable Indian law.

We do not share session content with employers, family members, or educational institutions unless you explicitly authorise couple/family therapy involving them.`,
  },
  {
    title: '4. Data Storage & Security',
    body: `Session data is encrypted in transit and at rest. Video sessions run on HIPAA-aligned infrastructure adapted for Indian operations. Access to clinical records is restricted to your assigned clinician, their supervisor, and authorised MentaLens clinical leadership.

We retain session records as required by RCI professional standards and applicable Indian regulations. You may request access to your records or correction of factual errors by emailing privacy@mentalens.in.`,
  },
  {
    title: '5. Third-Party Services',
    body: `We use payment processors (UPI/card gateways), video conferencing platforms, and email delivery services. These providers process data only as needed to deliver their function and under contractual confidentiality obligations.

We do not integrate with social media platforms for session delivery or share your therapy data with insurers unless you initiate a corporate EAP claim through your employer's approved programme.`,
  },
  {
    title: '6. Your Rights',
    body: `Under applicable Indian data protection norms, you may request access to personal data we hold, correction of inaccurate information, deletion of non-clinical account data, and withdrawal of marketing consent.

Clinical records required for continuity of care and regulatory compliance may not be immediately deletable. Contact privacy@mentalens.in with your request — we respond within 30 days.`,
  },
  {
    title: '7. Cookies & Analytics',
    body: `We use essential cookies for authentication, theme preference (light/dark mode), and session security. Optional analytics help us understand page usage without tracking therapy session content.

You can disable non-essential cookies in your browser settings. Theme preference is stored in localStorage on your device.`,
  },
  {
    title: '8. Contact',
    body: `For privacy questions or data requests, email privacy@mentalens.in or write to MentaLens India, Bangalore. Last updated: June 2026.`,
  },
]

export function Privacy() {
  return (
    <main>
      <PageHero
        eyebrow="Legal · Privacy"
        title="Your data. Your sessions. Protected."
        description="How MentaLens collects, uses, and protects your information — built for Indian clinical standards and digital privacy expectations."
      />

      <Section className="pt-0 dark:bg-brand-dark-bg">
        <div className="space-y-6">
          {sections.map((section, index) => (
            <Reveal key={section.title} delay={index * 0.05}>
              <GlassSurface variant="card" accent="sage" shimmer={false} className="p-8">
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
