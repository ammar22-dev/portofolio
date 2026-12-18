# DESIGN.md — Portofolio Mohammad Ammar Nasywa Rizqi

## Design Read
Reading this as: Personal Full Stack Web Developer portfolio for engineering recruiters, campus partners, and project collaborators, in an Indonesian editorial-technical dark language, dial **ENERGY 2 / RHYTHM 2 / MOTION 2**.

## Dials
- **ENERGY: 2 (Balanced)** — Confident typographic hierarchy, clear copper focal CTA, and structured hairline geometry without loud neon or novelty gimmicks.
- **RHYTHM: 2 (Consistent with deliberate breaks)** — Varied section vertical pacing and asymmetric compositions (featured flagship case study, split bio + spec table, open hairline navigation strip) instead of repeating identical card grids.
- **MOTION: 2 (Purposeful transitions)** — Restrained section reveals and crisp interactive state transitions (180–220ms) with zero endless looping animations and full `prefers-reduced-motion` support.

## Visual Identity & Motif
- **Identity Motif:** Architectural hairline borders (`#262B33`) paired with indexed two-digit counters (`01`, `02`, `03`) and a single burnished-copper rule (`#D97745`) anchoring focal sections and active controls.
- **Theme Decision (R-21):** Fixed dark obsidian ground (`#0C0E10`). Chosen intentionally so light-themed real web application screenshots (SIAKAD, Sarpras, SMAGAPALA, Portal Kelas TI) sit in a neutral dark gallery frame with clear edges and minimal visual glare during technical review.

## Color Palette (R-01, R-25, R-29)
- **Neutrals (surfaces & hairlines):**
  - Ground: `#0C0E10` (`--color-bg-primary`)
  - Secondary Band: `#13161A` (`--color-bg-secondary`)
  - Card Surface: `#191D23` (`--color-bg-card`)
  - Hairlines: `#262B33` (`--color-border-subtle`), `#373E4A` (`--color-border-strong`)
- **Text Hierarchy (all verified >= 4.5:1 WCAG AA on every surface):**
  - Primary Ink: `#F3F4F2` (`--color-text-primary`, 15.33:1–17.53:1)
  - Secondary Ink: `#A9B0BA` (`--color-text-secondary`, 7.74:1–8.85:1)
  - Muted Ink: `#8A929F` (`--color-text-muted`, 5.39:1–6.16:1)
- **Accents (used with restraint):**
  - Primary Focal Accent: `#D97745` (`--color-accent-primary`, hover `#E58856`) — reserved for primary CTA actions, active filter/tab selection, and the copper index rule.
  - Secondary Technical Cue: `#67B7B2` (`--color-accent-secondary`) — reserved for keyboard focus outlines, active navigation indicator, and selected interactive hover cues (not spread over every label or icon).
- **Semantic Status Tokens:**
  - Success: `#34D399` (`--color-status-success`, 8.80:1–10.06:1)
  - Error: `#F87171` (`--color-status-error`, 6.12:1–6.99:1)
- **Icon Color Policy:** Technology icons in `TechStack` follow the monochrome ink hierarchy (`#A9B0BA` -> `#F3F4F2` on hover) so the page stays within the core palette.

## Typography (R-06)
- **Display (`Plus Jakarta Sans`):** Indonesian-designed geometric grotesque providing legible, confident headlines. Uses fluid `clamp()` scaling (`clamp(1.85rem, 4vw, 2.95rem)` for H1, `clamp(1.45rem, 2.6vw, 1.95rem)` for section H2) so typography scales smoothly across phone, tablet, and desktop.
- **Body (`DM Sans`):** Clean, neutral proportions for readable Indonesian paragraphs and project case studies.
- **Monospace (`IBM Plex Mono`):** Reserved strictly for technical data (numeric indices `01`–`07`, years, technology tags, handles, counters). Standard UI labels, buttons, form labels, and eyebrows use `DM Sans` / `Plus Jakarta Sans` in natural case without extreme letter-spacing.

## Surface, Radius, Elevation & Glass Rules (R-07, R-10, R-11, R-12, R-13)
- **Background:** Solid obsidian surfaces separated by crisp hairlines; no graph-paper grid background and no decorative ambient radial glows.
- **Glassmorphism Dose Cap (R-10):** `backdrop-blur-md` is used on **one surface only**: the scrolled fixed navigation bar. Modal overlays, modal headers, and mobile drawers use solid or translucent dark scrims without blur.
- **Border Radius Hierarchy (R-11):**
  - `rounded-xl` (12px): Major containers (project cards, modal dialog, contact form shell, portrait frame)
  - `rounded-lg` (8px): Interactive buttons, links, form inputs, tabs, alert panels
  - `rounded-md` (6px): Compact technical stack tags
- **Elevation (R-12):** Cards sit flat on the canvas; shadows are reserved strictly for elevated layers (modal dialog, scrolled sticky navbar, portrait frame).
- **Status Indicator (R-13):** Availability indicator uses a static solid dot with no glow and no looping pulse.

## Icons & Interactive Controls (R-03, R-04, R-08, R-32, R-39)
- **Iconography (R-04):** `lucide-react` (1.75px stroke) is chosen specifically to echo the 1px–1.5px hairline geometry of the layout, used only where an icon aids scannability (menu, close, copy, chevrons, external link, lock).
- **Arrows (R-08):** Arrows are omitted from routine navigation and list links; retained only on the primary hero CTA and "Studi Kasus" triggers to signal opening detailed case study content.
- **Responsive & Touch Targets (R-03):** Minimum `44x44px` hit area with clear spacing on all interactive buttons, tabs, links, and icon actions across breakpoints. Intermediate tablet layouts (`md:`) are explicitly designed between single-column mobile and full desktop splits; mobile navigation includes a visible `"Menu"` label.
- **Keyboard & Semantics (R-32, R-39):** Every route renders exactly one `<h1>`; global base CSS applies `cursor: pointer` to enabled interactive controls and `cursor: not-allowed` to disabled controls; visible `:focus-visible` outlines (`2px solid #67B7B2`), modal focus trap + focus restoration, and arrow-key navigation on all `role="tablist"` widgets.
