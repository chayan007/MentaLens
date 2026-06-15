import { motion } from 'framer-motion'
import { Brain, Shield, Sparkles, Users, Zap } from 'lucide-react'
import { BentoCard, BentoGrid } from '@/components/BentoCard'
import { BookSessionButton } from '@/components/BookSessionButton'
import { Button } from '@/components/Button'
import { FeatureCard } from '@/components/FeatureCard'
import { GlassBackdrop } from '@/components/GlassBackdrop'
import { GlassSurface } from '@/components/GlassSurface'
import { Reveal, Section } from '@/components/Section'
import { staggerContainer, viewportOnce, wipeReveal } from '@/lib/animations'

const genZPainPoints = [
  'JEE / NEET / UPSC pressure without a safe outlet',
  '"Log kya kahenge" — family expectations vs. what you want',
  'Startup hustle burnout in Bangalore, Mumbai, Hyderabad, Pune',
  'Dating app chaos, situationships, and commitment anxiety',
  'PG life, toxic flatmates, and feeling alone in a metro city',
  'LinkedIn envy, layoff fear, and "grind culture" guilt',
]

export function Home() {
  return (
    <main>
      <section className="relative overflow-hidden px-4 pb-24 pt-32 md:px-8 md:pb-32 md:pt-40 dark:bg-brand-dark-bg">
        <GlassBackdrop />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={wipeReveal}>
              <GlassSurface
                variant="chip"
                shimmer={false}
                accent="sage"
                className="inline-flex px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal dark:text-brand-sage"
              >
                Built for Indian Gen Z & young millennials
              </GlassSurface>
            </motion.div>
            <motion.h1
              variants={wipeReveal}
              className="font-heading text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl"
            >
              Break the cycle.
              <span className="block text-gradient-gold">Build the standard.</span>
            </motion.h1>
            <motion.p
              variants={wipeReveal}
              className="max-w-xl text-lg leading-relaxed text-brand-text-muted dark:text-brand-dark-muted md:text-xl"
            >
              MentaLens is India's intensive online therapy platform — plus an academy training
              the psychologists your generation actually needs. No auntie advice. No toxic
              positivity. Just real work, in Hindi or English, from anywhere in India.
            </motion.p>
            <motion.div variants={wipeReveal} className="flex flex-wrap gap-4">
              <BookSessionButton>Book a Session</BookSessionButton>
              <Button to="/academy" variant="outline">
                Explore Academy
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 24 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <GlassSurface variant="hero" accent="gold" className="p-8 md:p-10">
              <img
                src="/logo.png"
                alt="MentaLens logo"
                className="mx-auto h-64 w-64 object-contain drop-shadow-xl md:h-80 md:w-80"
              />
              <div className="mt-6 space-y-3 text-center">
                <p className="font-heading text-2xl font-bold">MentaLens</p>
                <p className="text-sm text-brand-text-muted dark:text-brand-dark-muted">
                  Therapy that gets Indian family drama, exam trauma, and career chaos.
                </p>
              </div>
            </GlassSurface>
          </motion.div>
        </div>
      </section>

      <Section mesh className="dark:bg-brand-dark-bg">
        <Reveal>
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-teal dark:text-brand-sage">
              The Gateway
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight md:text-5xl">
              Therapy or Academy — pick your lane.
            </h2>
          </div>
        </Reveal>

        <BentoGrid>
          <BentoCard
            eyebrow="Therapy"
            title="Intensive Digital Therapy"
            description="Individual, couple, family, and career psychology — for Indians aged 15–35 who are done with 'just breathe' advice from WhatsApp forwards."
            accent="teal"
            to="/therapy"
          />
          <BentoCard
            eyebrow="Academy"
            title="MentaLens Academy"
            description="RCI-aligned training for psychologists who want to work with Gen Z — supervised sessions, shadowing, and a pipeline into India's most direct therapy model."
            accent="gold"
            to="/academy"
          />
        </BentoGrid>
      </Section>

      <Section className="dark:bg-brand-dark-surface/50" mesh>
        <Reveal className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-teal dark:text-brand-sage">
            If this sounds like you
          </p>
          <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl">
            You're not "too sensitive." You're overloaded.
          </h2>
        </Reveal>
        <GlassSurface variant="section" accent="sage" className="rounded-[2rem] p-8 md:p-10">
          <ul className="grid gap-4 md:grid-cols-2">
            {genZPainPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-brand-text-main dark:text-brand-dark-text"
              >
                <Zap className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </GlassSurface>
      </Section>

      <Section mesh className="dark:bg-brand-dark-bg">
        <Reveal className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-teal dark:text-brand-sage">
            Why MentaLens
          </p>
          <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl">
            Not another listing portal. A standard.
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            icon={Shield}
            title="Zero Filtering"
            description="We won't tell your parents what you said. We also won't pretend your family's pressure isn't real — we'll help you navigate it."
          />
          <FeatureCard
            icon={Brain}
            title="Scientific Depth"
            description="CBT, DBT, and somatic-informed care — adapted for Indian context, not copy-pasted from Western self-help."
          />
          <FeatureCard
            icon={Users}
            title="Made for Your Generation"
            description="Sessions in Hindi, English, Tamil, Telugu, Bengali, Marathi, Kannada, Malayalam, Gujarati, Punjabi, and more. Evening slots for working professionals."
          />
        </div>
      </Section>

      <Section className="dark:bg-brand-dark-surface/30">
        <GlassSurface
          variant="section"
          accent="gold"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={wipeReveal}
          className="px-8 py-14 text-center md:px-16"
        >
          <Sparkles className="mx-auto mb-4 h-8 w-8 text-brand-gold" />
          <h2 className="font-heading text-3xl font-bold md:text-5xl">
            Face it. Fix it. Own it.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-text-muted dark:text-brand-dark-muted">
            Whether it's exam anxiety, breakup spirals, or career burnout — our methodology is
            built for Indians who want results, not reels-worthy affirmations.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/methodology">See the Methodology</Button>
            <Button to="/join" variant="outline">
              Join as a Psychologist
            </Button>
          </div>
        </GlassSurface>
      </Section>
    </main>
  )
}
