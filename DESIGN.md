# DESIGN.md — Portofolio Mohammad Ammar Nasywa Rizqi

## Design Read
Reading this as: Personal Full Stack Web Developer portfolio for engineering recruiters, campus partners, and project collaborators, in an Indonesian **Liquid Glass Editorial** dual-theme language (Carbon Obsidian Dark & Warm Alabaster Light), dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

## Dials
- **ENERGY: 2 (Balanced)** — Confident typographic hierarchy, clear burnished-copper focal CTA, crisp optical glass rims on focal chrome, and structured hairline geometry without loud neon or novelty gimmicks.
- **RHYTHM: 3 (Asymmetric, varied compositions)** — Distinct architectural composition per section: Hero + 4-column spec ledger, Flagship horizontal case study + 3-row interactive project roster, 5/7 technical breadth & directory split, zero-orphan dossier list on `/proyek`, sticky identity dossier + horizontal principles + spec matrix + 5/7 academic split + 4x2 engineering workflow on `/tentang`, and 5/7 availability brief + validated form on `/kontak`.
- **MOTION: 2 (Purposeful transitions)** — Restrained section reveals, spring-tracked navigation/filter pills, Lenis smooth scrolling, subtle pointer-reactive surface highlights, and smooth theme switching (180–280ms) with zero endless looping animations and full `prefers-reduced-motion` support.

## Visual Identity & Motif
- **Identity Motif:** Architectural hairline borders paired with indexed two-digit counters (`01`, `02`, `03`), a single burnished-copper rule anchoring focal sections, and targeted **Liquid Glass** optical rims (translucent frost + specular top-edge refraction) on focal floating layers.
- **Dual Theme Decision (R-21, R-34):** Full working **Dark Mode** (Carbon Obsidian) and **Light Mode** (Warm Alabaster / Porcelain) with OS preference detection, `localStorage` persistence, zero-FOUC initialization, and accessible toggle in Navbar + Command Palette (`Ctrl+K`). Both modes are verified >= 4.5:1 WCAG AA on every text pairing.

## Color Palette (R-01, R-25, R-29)
### Dark Mode (`data-theme="dark"`)
- **Surfaces & Hairlines:**
  - Ground: `#0C0E10` (`--surface-ground`)
  - Secondary Band: `#13161A` (`--surface-band`)
  - Card Surface: `#181C22` (`--surface-card`)
  - Hover Surface: `#1F242C` (`--surface-hover`)
  - Hairlines: `#262B33` (`--border-subtle`), `#3B4350` (`--border-strong`)
- **Text Hierarchy (verified >= 4.5:1 WCAG AA):**
  - Primary Ink: `#F3F4F2` (`--ink-primary`, 15.50:1–17.53:1)
  - Secondary Ink: `#AEB5BF` (`--ink-secondary`, 8.27:1+)
  - Muted Ink: `#8E97A4` (`--ink-muted`, 5.79:1–6.15:1)
- **Accents & Status:**
  - Focal Copper: `#D97745` (`--accent-primary`, hover `#E58856`, text on copper `#0C0E10` = 6.15:1)
  - Accent Link Text: `#E58856` (`--accent-text`, 6.50:1 on card)
  - Focus & Secondary Technical Cue: `#67B7B2` (`--accent-secondary`, 8.28:1 on ground)
  - Success: `#34D399` (8.90:1) · Error: `#F87171` (6.18:1)

### Light Mode (`data-theme="light"`)
- **Surfaces & Hairlines:**
  - Ground: `#F6F4EF` (`--surface-ground`, Warm Alabaster)
  - Secondary Band: `#ECE9E1` (`--surface-band`, Soft Stone)
  - Card Surface: `#FFFFFF` (`--surface-card`, Crisp Porcelain)
  - Hover Surface: `#F2EFE9` (`--surface-hover`)
  - Hairlines: `#DAD5CA` (`--border-subtle`), `#B8B1A3` (`--border-strong`)
- **Text Hierarchy (verified >= 4.5:1 WCAG AA):**
  - Primary Ink: `#16181C` (`--ink-primary`, 14.65:1–16.17:1)
  - Secondary Ink: `#474D57` (`--ink-secondary`, 7.02:1+)
  - Muted Ink: `#5F6672` (`--ink-muted`, 4.77:1–5.78:1)
- **Accents & Status:**
  - Focal Copper: `#B85322` (`--accent-primary`, hover `#9E4419`, white text `#FFFFFF` = 4.89:1–6.37:1)
  - Accent Link Text: `#A6491C` (`--accent-text`, 4.82:1–5.85:1)
  - Focus & Secondary Technical Cue: `#146C68` (`--accent-secondary`, 5.13:1+)
  - Success: `#0E6B49` (5.38:1–6.53:1) · Error: `#B92424` (5.18:1–6.29:1)

## Typography (R-06)
- **Display (`Plus Jakarta Sans`):** Fluid `clamp()` headlines scaling cleanly across phone, tablet, and desktop.
- **Body (`DM Sans`):** Clean neutral proportions for Indonesian paragraphs and case studies.
- **Monospace (`IBM Plex Mono`):** Reserved strictly for technical data (numeric indices `01`–`07`, years, technology tags, handles, counters, keyboard hints).

## Liquid Glass, Radius & Elevation Rules (R-07, R-10, R-11, R-12, R-13)
- **Liquid Glass Dose Cap (R-10, Owner Confirmed):** True `backdrop-filter: blur() saturate()` refraction with optical specular rim is applied strictly to **2 focal surfaces at any breakpoint**:
  1. The floating **Liquid Glass Navbar** (floating top bar on `md+` via `.nav-top-shell`, switching to the floating **Mobile Bottom Navbar** via `.liquid-glass-nav` on `< md`, while the slim mobile top bar stays solid)
  2. The **Hero Portrait Liquid Glass Frame** (`.liquid-glass-frame`)
- **Cohesive Specular Cards (No Stacked Blur):** Content cards, project modals, command palette, and form shells use solid theme-aware surfaces with crisp specular top-edge highlights (`inset 0 1px 0 var(--card-specular)`) and zero extra `backdrop-filter`, preserving readability and 60fps performance in both themes.
- **Border Radius Hierarchy (R-11):**
  - `rounded-2xl` (16px): Floating Liquid Glass Navbar & Hero Portrait Liquid Glass Frame
  - `rounded-xl` (12px): Major containers (project cards, modal dialog, command palette, contact form shell)
  - `rounded-lg` (8px): Interactive buttons, links, form inputs, tabs, alert panels
  - `rounded-md` (6px): Compact technical stack tags & keyboard hints
- **Status Indicator (R-13):** Availability indicator uses a static solid dot with no glow and no looping pulse.

## Icons & Interactive Controls (R-03, R-04, R-08, R-32, R-39)
- **Iconography (R-04):** `lucide-react` (1.75px stroke) paired with monochrome `currentColor` custom tech/social vectors.
- **Responsive & Touch Targets (R-03):** Minimum `44x44px` hit area with clear spacing on all interactive controls across breakpoints.
- **Keyboard & Semantics (R-32, R-39):** Exactly one `<h1>` per route; `cursor: pointer` on all enabled controls; high-contrast `:focus-visible` outline (`var(--accent-secondary)`); modal & command palette focus trap + Escape + focus restoration; arrow-key navigation on all `role="tablist"` widgets.
