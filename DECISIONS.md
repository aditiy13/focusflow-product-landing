# FocusFlow — Decisions

## 1. Why this approach

- **React + Vite + Vanilla CSS**: Chosen to deliver a rapid feedback loop and an optimized production bundle. Writing raw CSS allows for absolute design flexibility, avoiding the generic grid layouts and oversized card patterns common in component library templates.
- **HTML/CSS Product Mockup**: Rather than using static screenshots, implementing the dashboard with native HTML elements demonstrates clean styling techniques, flexible flexbox/grid alignments, and React component structuring. It also makes the main product micro-interaction (task selection) immediate, responsive, and easy to experience.
- **No UI Framework**: Avoiding styled libraries (such as Tailwind or Bootstrap) ensures the code is simple, self-contained, and highly explainable in an interview, demonstrating core CSS competency.

## 2. Design decisions

- **Restrained Visual Language**: Utilizes a dark obsidian background (`#09090b`) with off-white typography (`#f4f4f5`) and subtle grid alignments to establish a high-contrast, clutter-free reading experience that mirrors the product positioning ("Make room for meaningful work").
- **Strong Typography**: A combination of a clean, geometric sans-serif (`Plus Jakarta Sans`) for interface controls and an editorial italic serif (`Playfair Display`) for hero headers yields a premium, design-forward aesthetic.
- **Whitespace & Breathing Room**: High vertical paddings and spacious letter-spacing values prevent the layout from feeling crowded, establishing a calm visual rhythm.
- **Product-First Hero**: Focuses the viewer's attention on the product mockup immediately below the hero area, mimicking the layouts of high-quality tools like Linear and Reflect.
- **Restrained Motion**: Animation is applied selectively (spinning timer glow, pulsing active dot, sliding drawer transitions, and breathing ring scale) to support interactions without introducing visual distraction.
- **Responsive Layouts**: Rather than scaling the viewport down, components stack vertically and sidebar components collapse on mobile widths (390px) to ensure layout columns fit the viewport.

## 3. Trade-offs

With the limited assignment time, the focus was placed on polishing the landing page layout, responsive CSS, and interactive dashboard mockups rather than full-stack features. Given an additional week, I would implement:
1. **Authentication**: User accounts, login, and secure session management.
2. **Persistent Data**: Integrating a database (e.g. Supabase, PostgreSQL) to allow creating, updating, and saving tasks.
3. **Productive Onboarding**: A step-by-step introduction modal guiding new users through configuring daily focus priorities.
4. **Comprehensive Accessibility Testing**: Performing keyboard-only navigation walks and screen reader audits (e.g. NVDA/VoiceOver).
5. **Cross-browser & Device QA**: Validating CSS properties against legacy engines and mobile Safari quirks.
6. **Analytics and Product Validation**: Setting up events tracking to measure CTA click-through rates.

## 4. AI usage

AI tools were used for initial layout brainstorming, structuring the interactive timer state, and running code-quality check reviews. All generated CSS rules and components were reviewed, manually refactored, and tested on multiple widths to guarantee production stability and style harmony.
