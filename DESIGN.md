# DESIGN.md - Portofolio Mohammad Ammar Nasywa Rizqi

## Design Read
Reading this as: Personal Full Stack Web Developer portfolio for engineering recruiters, campus partners, and project collaborators, in an Indonesian **Kinetic Editorial Studio** dual-theme language (Ink Obsidian Dark with Studio Emerald Green accent & Studio Paper Light with Studio Cobalt Blue accent + Inverted High-Contrast Showcase Bands), dial **ENERGY 3 / RHYTHM 3 / MOTION 3**.

## Dials
- **ENERGY: 3 (Bold)** - Sculptural display typography (`Bricolage Grotesque`) paired with expressive italic serif (`Instrument Serif`), theme-paired signature accents (Emerald Green in Dark Mode, Cobalt Blue in Light Mode), full-bleed inverted high-contrast bands, transparent cutout Hero portrait, interactive App Window showcase frames, and targeted Liquid Glass rims on focal chrome.
- **RHYTHM: 3 (Asymmetric, varied compositions)** - Distinct architectural composition per section: Studio Poster Hero with interactive live app preview strip & Liquid Glass portrait, full-bleed inverted scroll-driven kinetic ribbon, scroll-linked sticky stacked project deck (`01` to `04`), interactive Tech-to-Project cross-explorer workbench, inverted full-bleed closing directory on Home; interactive category + stack filter dossiers on `/proyek`; sticky dossier + interactive stack explorer + 5/7 academic split + 7-step interactive stepper on `/tentang`; inverted availability brief + quick-topic form on `/kontak`.
- **MOTION: 3 (Choreographed, scroll-linked, tactile)** - Masked editorial line reveals, scroll-driven horizontal inverted ribbon (`useScroll` + `useTransform`), scroll-linked sticky stacked card deck with progressive depth scale, pointer-tracking cursor inspect pill, 3D portrait micro-tilt, spring `layoutId` pills, and Lenis smooth scrolling with zero endless loops and full `prefers-reduced-motion` support.

## Visual Identity & Motif
- **Identity Motif:** Architectural hairlines paired with oversized italic serif numerals (`01` to `04`), tactile App Window showcase frames for real application screenshots, full-bleed inverted contrast bands (`--surface-invert`), and targeted **Liquid Glass** optical rims strictly on 2 focal surfaces per breakpoint (R-10).
- **Dual Theme & Theme-Paired Signature Accents (R-21, R-29, R-34):** Full working **Dark Mode** (Ink Obsidian + Studio Emerald Green `#2ED39A` / `#3ADBA3`) and **Light Mode** (Studio Paper + Studio Cobalt Blue `#1D52CC` / `#1A4AB8`), persisted via `localStorage` with zero-FOUC initialization in `index.html`. Every pairing is mathematically verified >= 5.37:1 WCAG AA.

## Color Palette (R-01, R-25, R-29)
### Dark Mode (`data-theme="dark"`)
- **Surfaces & Hairlines:**
  - Ground: `#090B10` (`--surface-ground`)
  - Secondary Band: `#11151E` (`--surface-band`)
  - Card Surface: `#161B26` (`--surface-card`)
  - Hover Surface: `#1E2534` (`--surface-hover`)
  - Inverted Showcase Band: `#F4F1EA` (`--surface-invert`, Warm Studio Paper)
  - Hairlines: `#252C3B` (`--border-subtle`), `#3B4559` (`--border-strong`)
- **Text Hierarchy (verified >= 5.94:1 WCAG AA):**
  - Primary Ink: `#F5F5F0` (15.75:1 - 18.00:1)
  - Secondary Ink: `#B6BFCE` (9.30:1+)
  - Muted Ink: `#95A0B3` (6.53:1 - 7.46:1)
  - Inverted Primary / Secondary / Muted: `#0E1118` (16.74:1) / `#3D4454` (8.65:1) / `#545C6E` (5.94:1)

### Light Mode (`data-theme="light"`)
- **Surfaces & Hairlines:**
  - Ground: `#FAF9F5` (`--surface-ground`, Crisp Studio Paper)
  - Secondary Band: `#F0EDE4` (`--surface-band`, Warm Stone)
  - Card Surface: `#FFFFFF` (`--surface-card`, Pure Porcelain)
  - Hover Surface: `#F4F1E8` (`--surface-hover`)
  - Inverted Showcase Band: `#0D1017` (`--surface-invert`, Deep Studio Ink)
  - Hairlines: `#DCD7CA` (`--border-subtle`), `#B8B0A0` (`--border-strong`)
- **Text Hierarchy (verified >= 5.55:1 WCAG AA):**
  - Primary Ink: `#111318` (15.87:1 - 18.58:1)
  - Secondary Ink: `#414756` (7.94:1+)
  - Muted Ink: `#565E70` (5.55:1 - 6.17:1)
  - Inverted Primary / Secondary / Muted: `#F6F6F2` (17.56:1) / `#B9C2D1` (10.60:1) / `#96A1B5` (7.31:1)

### Theme-Paired Signature Accents (Owner Specified, R-29)
- **Dark Mode Accent (Studio Emerald Green):**
  - Primary Button: `#2ED39A` (hover `#4DE0AD`, ink `#090B10` = 10.22:1 / 11.79:1)
  - Accent Link Text: `#3ADBA3` (9.72:1 on card)
  - Accent on Inverted Paper Band: `#0A6E4A` (5.57:1)
  - Focus Outline: `#67D4CE` (9.75:1)
- **Light Mode Accent (Studio Cobalt Blue):**
  - Primary Button: `#1D52CC` (hover `#1743AA`, white `#FFFFFF` = 6.71:1 / 8.68:1)
  - Accent Link Text: `#1A4AB8` (6.61:1 on band)
  - Accent on Inverted Dark Band: `#6FA8FF` (7.90:1)
  - Focus Outline: `#1D52CC` (5.73:1+ on all light surfaces)

## Typography (R-06)
- **Display (`Bricolage Grotesque`):** Characterful neo-grotesque with sculptural inktraps, chosen specifically to escape generic tech defaults (Inter/Space Grotesk/Geist) and give headlines unmistakable designer-crafted energy.
- **Editorial Serif Accent (`Instrument Serif` Italic):** Paired selectively inside key display headlines and section index numerals for expressive high-contrast editorial voice.
- **Body (`DM Sans`):** Clean neutral proportions for comfortable Indonesian reading.
- **Monospace (`IBM Plex Mono`):** Reserved strictly for technical data (indices, years, technology tags, live WIB timestamp, keyboard hints).

## Liquid Glass, Radius & Elevation Rules (R-07, R-10, R-11, R-12, R-13)
- **Liquid Glass Dose Cap (R-10, Owner Confirmed):** True `backdrop-filter: blur() saturate()` refraction with optical specular rim is applied strictly to **2 focal surfaces at any breakpoint**:
  1. Floating **Liquid Glass Navbar** (floating top bar on `md+` via `.nav-top-shell`, switching to the floating **Mobile Bottom Navbar** via `.liquid-glass-nav` on `< md`, while the slim mobile top bar stays solid)
  2. **Hero Portrait Liquid Glass Frame** (`.liquid-glass-frame`)
- **Solid High-Craft Surfaces Elsewhere:** Project App Window Frames, sticky deck cards, Tech Explorer panels, modals, and command palette use crisp solid surfaces with optical specular top rims and zero stacked blur.
- **Border Radius Hierarchy (R-11):**
  - `rounded-2xl` (16px): Floating Liquid Glass Navbar, Hero Portrait Frame, Sticky Showcase Cards
  - `rounded-xl` (12px): App Window Frames, modal dialog, command palette, form shells
  - `rounded-lg` (8px): Buttons, inputs, tabs, interactive tech chips
  - `rounded-md` (6px): Compact technical tags & keyboard hints
- **Status Indicator (R-13):** Availability indicator uses a static solid dot with zero glow and zero looping pulse.

## Icons & Interactive Controls (R-03, R-04, R-08, R-32, R-39)
- **Iconography (R-04):** `lucide-react` (1.75px stroke) paired with monochrome `currentColor` custom brand/tech vectors (`TechIcons.jsx`, `SocialIcons.jsx`).
- **Responsive & Touch Targets (R-03):** Minimum `44x44px` hit area with clear spacing on all interactive controls across breakpoints.
- **Keyboard & Semantics (R-32, R-39):** Exactly one `<h1>` per route; `cursor: pointer` on all enabled controls; high-contrast `:focus-visible` outline (`var(--accent-secondary)`); modal & command palette focus trap + Escape + focus restoration; arrow-key navigation on all `role="tablist"` widgets.
