# MentaLens

**Break the cycle. Build the standard.**

MentaLens is India's intensive digital therapy platform and psychologist training academy — built for Gen Z and young millennials who want real clinical depth, not passive listening or toxic positivity.

Live site repo: [github.com/chayan007/MentaLens](https://github.com/chayan007/MentaLens)

## Features

- **Therapy services** — Personal, couple, family, and career-oriented psychology
- **Pricing page** — INR-transparent plans, session bundles, corporate packages
- **First session free** — Interest modal on every booking CTA
- **MentaLens Academy** — RCI-aligned training pipeline for psychologists
- **Methodology** — Face it · Fix it · Own it framework with comparison table
- **Dark mode** — System-aware theme with persistent preference
- **Glassmorphism UI** — Multi-layer glass surfaces, ambient blobs, Framer Motion animations
- **India-first content** — Native languages, INR pricing, Indian cultural context

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, bento gateway, Gen Z pain points |
| `/therapy` | Therapy services overview |
| `/pricing` | Personal, couple, family, career & corporate pricing |
| `/methodology` | Blueprint, research, MentaLens vs others |
| `/academy` | Training curriculum and cohort registration |
| `/join` | Psychologist application gateway |
| `/faq` | Therapy, corporate, academy & crisis resources |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 7](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router v7](https://reactrouter.com/)
- [Lucide React](https://lucide.dev/) icons

## Getting started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

Dev server runs at **http://localhost:5173**

## Project structure

```
src/
├── components/     # Shared UI (Navbar, GlassSurface, BookSessionModal, etc.)
├── context/        # Theme & booking modal providers
├── lib/            # Animations, pricing data, utilities
├── pages/          # Route-level page components
├── App.tsx         # Router & layout shell
└── index.css       # Brand tokens & glass utilities
```

## Brand colors

| Token | Hex | Usage |
|-------|-----|-------|
| Sage | `#89B8A2` | Primary brand green |
| Teal | `#5A8B7A` | Grounding, nav accents |
| Gold | `#D5B064` | CTAs, highlights |
| BG | `#FAFCFB` | Light mode background |
| Dark BG | `#080F0D` | Dark mode background |

## Crisis resources (India)

MentaLens is **not** an emergency service. If you or someone you know is in crisis:

- **112** — Emergency
- **Kiran** — 1800-599-0019
- **Vandrevala Foundation** — 1860-2662-345
- **iCall** — +91-9152987821

## License

Private — © MentaLens India
