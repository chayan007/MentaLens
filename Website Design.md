1. Project Overview & Target Audience
This document outlines the requirements for a high-end, premium static landing page for MentaLens, a modern mental health startup. The platform delivers intensive online therapy and runs a training academy for modern psychologists.

Target Group: Gen Z and Gen Alpha (Ages 15–35).

Core Vibe: Serenity combined with cutting-edge modernity. The aesthetic must feel exceptionally clean, premium, and calm, but the messaging must be fierce, bold, and unapologetic.

Tech Stack Context: Built as a static frontend utilizing Framer Motion for premium interactive animations and structural components inspired by 21st.dev.

2. Design Tokens & Theme Configuration
Color Palette (Tailwind CSS Configuration)
JavaScript
theme: {
  extend: {
    colors: {
      brand: {
        bg: '#FAFCFB',         // Serene white primary background
        surface: '#EEF5F1',    // Soft mint surface for cards/sections
        sage: '#89B8A2',       // Primary branding sage green
        teal: '#5A8B7A',       // Deep slate teal for grounding elements
        gold: '#D5B064',       // Accent metallic gold for primary CTAs
        goldHover: '#F3DE97',  // Interactive hover states
        textMain: '#2A3C35',   // Deep charcoal-green for high readability
        textMuted: '#6B857A',  // Secondary text color
      }
    }
  }
}
Typography
Headings: Modern, clean Sans-Serif (e.g., Plus Jakarta Sans or Clash Display) set to text-brand-textMain with tracking-tight.

Body Text: Soft, legible geometric Sans-Serif (e.g., Inter or Satoshi) set to text-brand-textMuted.

3. Page Structure & Component Breakdown
Hero Section
Visual Elements: Minimalist design with a smooth, floating or morphing abstract glassmorphism backdrop. The MentaLens logo sits prominently alongside premium navigation.

Primary Headline: "MentaLens: Break the cycle. Build the standard."

Interactive CTAs: A prominent, glowing Gold CTA button reading "Book a Session" and a secondary Slate Teal outline button reading "Explore Academy".

Framer Motion Effect: Staggered fade-in from bottom (y: [20, 0], opacity: [0, 1]) for the text elements, followed by a smooth scale-up for the main CTA buttons.

The Dual-Domain Split (Core Offerings)
Layout: A side-by-side two-column responsive grid showcasing the main business split.

Left Column (Main Domain - Therapy): Heading: "Intensive Digital Therapy". Subtext covering individual, couple, and family specialized care.

Right Column (Subdomain - Academy): Heading: "MentaLens Academy". Subtext: "Train the therapists tomorrow needs. Supervised guided sessions for trainee psychologists."

Framer Motion Effect: Reveal on scroll using a wipe or mask animation as the user enters the viewport.

Interactive Features Grid
Layout: A 3-card clean grid showcasing unique value propositions: Zero Filtering, Scientific Depth, and Generational Focus.

Aesthetic: Uses bg-brand-surface with very subtle gold borders on hover.

Framer Motion Effect: Hover-to-scale effect (whileHover={{ scale: 1.02 }}) with subtle layout transitions.

Footer
Layout: High-contrast minimalist footer using bg-brand-teal and text-brand-bg.

Content: Copyright notice, clean legal links, and static social handles styled with smooth opacity hovers.

4. Animation Guidelines (For Framer Motion & 21st.dev)
Scroll Mechanics: Implement smooth scrolling behavior across the layout.

Transitions: Keep all spring stiffness properties high and damping moderate to maintain a responsive, snappy tech-forward feel rather than sluggish transitions.

Micro-interactions: Any button element must include a subtle scale-down on click (whileTap={{ scale: 0.98 }}) and a soft glow shift on hover.

5. Site Architecture & Page Breakdown
The architecture is streamlined for maximum impact, completely removing traditional friction points like standalone booking pages in favor of embedded, action-oriented flows.

1. Home Page (/index.html)
Purpose: The central routing hub establishing the MentaLens authority.

Key Sections:

Hero: Floating glassmorphism backdrop. Primary headline: "Break the cycle. Build the standard."

The Gateway Split: A dynamic, side-by-side bento grid directing users to either "Therapy" or "Academy".

Methodology Teaser: A high-level overview of the intensive research and zero-BS approach.

Components: 21st.dev dynamic bento grid for the gateway; Framer Motion staggered fade-ins for typography.

2. Therapy Services (/therapy.html)
Purpose: The core conversion page detailing specific psychological support for the 15–35 demographic.

Key Sections:

Individual Therapy: Focused on radical authenticity, personal growth, and confronting internal chaos.

Couple Therapy: Navigating modern relationship dynamics without outdated platitudes.

Family Therapy: Identifying and actively dismantling generational trauma.

Components: Framer Motion scroll-linked reveal for each therapy type. Integrated gold Call-to-Action buttons embedded directly in the service cards.

3. Therapy Methodology (/methodology.html)
Purpose: To detail the intensive, research-backed framework that separates MentaLens from traditional, passive therapy.

Key Sections:

The Blueprint: Breaking down the "Face it. Fix it. Own it" philosophy into clinical, actionable steps.

Intensive Research: Showcasing the data-driven models used in sessions (CBT, DBT, somatic experiencing tailored for digital natives).

The Standard: Why passive listening isn't enough, and how MentaLens therapists act as active architects for mental clarity.

Components: A clean, editorial typographic layout. Use 21st.dev text-reveal animations on scroll to emphasize key pillars of the methodology.

4. Join the Vanguard (Psychologists Recruitment) (/join.html)
Purpose: A high-conversion landing page to attract established and bold psychologists to join the main MentaLens roster.

Key Sections:

Hero Headline: "Don't just enter the industry. Upgrade it."

The MentaLens Difference: Why working here is different from traditional clinics (zero administrative bloat, focus on intensive care, modern tools).

Application Gateway: A sleek, embedded application form focusing on clinical experience and alignment with the "Zero BS" ethos.

Components: High-contrast layout utilizing the bg-brand-teal token to differentiate it from patient-facing pages.

5. MentaLens Academy (/academy.html - Subdomain Interface)
Purpose: The gateway to academy.mentalens.com, focused on training the next generation of therapists.

Key Sections:

Hero Headline: "Train the therapists tomorrow needs."

The Curriculum: Details on supervised guided sessions, shadowing, and transitioning from trainee to licensed vanguard.

Cohort Registration: Information on upcoming intakes and how to apply for the supervised program.

Components: Clean, text-heavy accordion sections for curriculum details to maintain a serene, uncluttered UI.

6. FAQ & Support (/faq.html)
Purpose: To address technical, clinical, and academy-related questions efficiently.

Key Sections:

Categorized accordions (Therapy Sessions, Academy Requirements, Technical Support).

Emergency resources (Crisis hotline numbers permanently docked at the top or bottom of the page).

Components: 21st.dev animated accordion components with smooth height transitions (layout prop in Framer Motion).

7. Interaction & Animation Guidelines
To ensure the static site feels native, fluid, and premium, Cursor AI should be prompted to implement the following behaviors:

Micro-interactions: All buttons (.btn-gold, .btn-outline) must include a tactile click effect (whileTap={{ scale: 0.98 }}) and a soft glow shift on hover.

Scroll Dynamics: Implement smooth scrolling. Sections should use initial={{ opacity: 0, y: 20 }} and whileInView={{ opacity: 1, y: 0 }} with a viewport margin to trigger animations slightly before the element enters the screen.

Clean Exits: Utilize Framer Motion's AnimatePresence for any modal or tab switches (especially in the Methodology and FAQ pages) to prevent abrupt DOM changes.