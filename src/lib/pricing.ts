import type { LucideIcon } from 'lucide-react'
import { Briefcase, Building2, Heart, Home, Rocket, TrendingUp, Users } from 'lucide-react'

export interface PersonalPlan {
  icon: LucideIcon
  title: string
  price: string
  per: string
  description: string
  includes: string[]
  accent: 'sage' | 'gold' | 'teal'
  sessionPrice: number
}

export const personalPlans: PersonalPlan[] = [
  {
    icon: Heart,
    title: 'Personal Counselling',
    price: '₹1,499',
    per: 'per session',
    sessionPrice: 1499,
    description:
      'Individual therapy for anxiety, burnout, identity, trauma, and the 3 a.m. overthinking spiral.',
    includes: ['50-min structured session', 'Same therapist continuity', 'Between-session homework', 'Evening slots available'],
    accent: 'sage',
  },
  {
    icon: Users,
    title: 'Couple Counselling',
    price: '₹2,499',
    per: 'per session',
    sessionPrice: 2499,
    description:
      'For modern Indian relationships — long distance, family interference, trust issues, and marriage pressure.',
    includes: ['60-min joint session', 'Individual check-ins when needed', 'Conflict mapping tools', 'Family-boundary planning'],
    accent: 'gold',
  },
  {
    icon: Home,
    title: 'Family Counselling',
    price: '₹3,499',
    per: 'per session',
    sessionPrice: 3499,
    description:
      'Whole-system work for parent-teen conflict, generational patterns, and the unspoken rules at home.',
    includes: ['75-min family session', 'Multi-member intake', 'Structured family agreements', 'Follow-up action plans'],
    accent: 'teal',
  },
  {
    icon: TrendingUp,
    title: 'Career-Oriented Psychology',
    price: '₹1,999',
    per: 'per session',
    sessionPrice: 1999,
    description:
      'Organizational psychologists for career clarity, imposter syndrome, manager conflict, and founder burnout.',
    includes: ['50-min 1:1 session', 'Career & leadership focus', 'Workplace stress mapping', 'Goal tracking between sessions'],
    accent: 'gold',
  },
]

export type TherapyTypeId = 'personal' | 'couple' | 'family' | 'career'

export const therapyTypeOptions: { id: TherapyTypeId; label: string; planIndex: number }[] = [
  { id: 'personal', label: 'Personal', planIndex: 0 },
  { id: 'couple', label: 'Couple', planIndex: 1 },
  { id: 'family', label: 'Family', planIndex: 2 },
  { id: 'career', label: 'Career', planIndex: 3 },
]

export interface SessionBundle {
  id: string
  name: string
  sessions: number
  discount: number
  badge?: string
  highlight?: boolean
  description: string
  perks: string[]
}

export const sessionBundles: SessionBundle[] = [
  {
    id: 'starter',
    name: 'Starter Pack',
    sessions: 4,
    discount: 0.1,
    description: 'Build momentum with a month of consistent sessions.',
    perks: ['Same therapist throughout', 'Session notes & homework', 'Valid for 60 days'],
  },
  {
    id: 'commitment',
    name: 'Commitment Pack',
    sessions: 8,
    discount: 0.15,
    badge: 'Best value',
    highlight: true,
    description: 'The sweet spot for real, measurable progress.',
    perks: ['Priority evening slots', 'Progress review at session 4', 'Valid for 90 days', 'Pause once for up to 14 days'],
  },
  {
    id: 'intensive',
    name: 'Intensive Pack',
    sessions: 12,
    discount: 0.2,
    description: 'For deep work — trauma, family systems, or career overhauls.',
    perks: ['Dedicated clinician match', 'Mid-program check-in call', 'Valid for 120 days', '2 pause windows included'],
  },
]

export function formatInr(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export function bundlePrice(sessionPrice: number, sessions: number, discount: number) {
  const total = Math.round(sessionPrice * sessions * (1 - discount))
  const perSession = Math.round(total / sessions)
  const saved = sessionPrice * sessions - total
  return { total, perSession, saved }
}

export interface CorporatePlan {
  icon: LucideIcon
  name: string
  size: string
  price: string
  features: string[]
  highlight: boolean
}

export const corporatePlans: CorporatePlan[] = [
  {
    icon: Rocket,
    name: 'Startup Sprint',
    size: '5–20 employees',
    price: 'From ₹12,999/month',
    features: [
      '4 employee sessions/month',
      '1 leadership coaching session',
      'Burnout screening & team check-in',
      'Slack/WhatsApp crisis routing',
    ],
    highlight: false,
  },
  {
    icon: Building2,
    name: 'Scale-Up',
    size: '21–100 employees',
    price: 'From ₹49,999/month',
    features: [
      'Unlimited group workshops (2/month)',
      '8 1:1 employee sessions/month',
      'Manager mental health training',
      'Quarterly wellbeing reports',
    ],
    highlight: true,
  },
  {
    icon: Briefcase,
    name: 'Enterprise',
    size: '100+ employees',
    price: 'Custom INR pricing',
    features: [
      'Dedicated organizational psychologist',
      'Campus / multi-city rollout',
      'EAP integration & HR dashboards',
      'On-site + virtual hybrid delivery',
    ],
    highlight: false,
  },
]
