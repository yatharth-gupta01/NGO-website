# DESIGN.md — InAmigos Foundation Redesign

Design system derived from the attached NGO theme reference (`Enhance 2gether` visual language), adapted for **InAmigos Foundation** (`inamigosfoundation.org.in`).

> **Logo Rule:** Keep the official **InAmigos Foundation** logo completely unchanged (original colors, proportions, and lockup). Do not recolor, crop, or recreate it as CSS/SVG shapes.

---

## 1. Colour Palette

| Token | Hex | Usage |
|---|---|---|
| `--color-bg-base` | `#FFFFFF` | Primary page background |
| `--color-bg-mint-wash` | `#ECFDF5` | Soft ambient radial washes behind hero & sections |
| `--color-bg-mint-glow` | `#D1FAE5` | Subtle corner/section gradient glow (`40%–60%` opacity) |
| `--color-bg-sage-tint` | `#F2FBF7` | Tinted surface for secondary feature cards & ripple disc |
| `--color-bg-warm-tint` | `#FFFBF5` | Warm cream tint for health/care highlight cards |
| `--color-surface-glass` | `#FFFFFF` (`72%` alpha) | Floating glassmorphic navbar pill (`backdrop-filter: blur(12px)`) |
| `--color-ink-primary` | `#0B3B24` | Deep forest green — display headlines, section titles, primary headings |
| `--color-ink-dark` | `#0F291E` | Near-black forest — dark CTA buttons (e.g., Subscribe), high-contrast text |
| `--color-ink-body` | `#374151` | Charcoal slate — body copy, descriptions, quotes |
| `--color-ink-muted` | `#6B7280` | Muted slate — captions, locations, nav links, placeholders |
| `--color-accent-mint` | `#34D399` | Primary CTA fill start ("Donate Now", "Support Project") |
| `--color-accent-emerald` | `#10B981` | Primary CTA fill end / hover state, active indicators |
| `--color-accent-forest` | `#15803D` | Highlighted display words (e.g., emphasis word in hero headline) |
| `--color-accent-warm` | `#EA7A2E` | Impact stat numerals (`250K+`, `120+`), warm icon badges |
| `--color-border-subtle` | `#E5E7EB` | Hairline dividers, neutral card borders |
| `--color-border-mint` | `#A7F3D0` | Subtle accent border on highlighted/glass cards |

### Gradients
- **Primary CTA Gradient:** `linear-gradient(135deg, #4ADE80 0%, #2DD48F 50%, #10B981 100%)`
- **Ambient Page Glow:** `radial-gradient(circle at 85% 20%, rgba(167, 243, 208, 0.45) 0%, rgba(236, 253, 245, 0.2) 45%, transparent 75%)`
- **Dark CTA Gradient:** `linear-gradient(180deg, #163828 0%, #0B2217 100%)`

---

## 2. Typography (`next/font/google`)

| Role | Font Family | Weights | CSS Variable |
|---|---|---|---|
| **Display & Stat Numerals** | `Barlow Condensed` | `600`, `700`, `800` | `--font-display` |
| **Body, UI & Navigation** | `Plus Jakarta Sans` | `400`, `500`, `600`, `700` | `--font-sans` |

### Type Scale
- **Hero Display (`h1`):** `clamp(2.75rem, 6vw, 4.75rem)`, line-height `0.95`, uppercase, `Barlow Condensed` 700/800, tracking `-0.01em`.
- **Section Heading (`h2`):** `clamp(2rem, 4vw, 3.25rem)`, line-height `1.02`, uppercase, `Barlow Condensed` 700.
- **Stat Numeral:** `clamp(2.5rem, 4.5vw, 3.75rem)`, line-height `1.0`, `Barlow Condensed` 700, color `#EA7A2E` (or `#0B3B24` on neutral rows).
- **Lead / Mission Copy:** `1.0625rem`–`1.125rem` (`17px–18px`), line-height `1.6`, `Plus Jakarta Sans` 400/500.
- **Body / Card Copy:** `0.9375rem`–`1rem` (`15px–16px`), line-height `1.55`, `Plus Jakarta Sans` 400.
- **Micro / Caption / Nav:** `0.8125rem`–`0.875rem` (`13px–14px`), `Plus Jakarta Sans` 500.

---

## 3. Spacing, Radii & Shadows

### Spacing Scale
- **Section Vertical Padding:** `py-16 md:py-24 lg:py-28` (`64px` / `96px` / `112px`)
- **Container Max Width:** `1200px` (`max-w-7xl` with `px-4 sm:px-6 lg:px-8`)
- **Card Internal Padding:** `p-5 md:p-6` (`20px–24px`)
- **Grid Gaps:** `gap-5 md:gap-6` (`20px–24px`)

### Border Radius
- **Navbar Glass Pill:** `14px` (`rounded-xl`)
- **Primary / Secondary Buttons:** `10px` (`rounded-lg`–`rounded-xl`)
- **Project & Feature Cards:** `16px` (`rounded-2xl`)
- **Hero / Section Media Frames:** `24px` (`rounded-3xl`)
- **Floating Photo Thumbnails:** `12px` (`rounded-xl`) with `2px solid #FFFFFF` ring
- **Badge / Tag Pills:** `9999px` (`rounded-full`)

### Shadows
- **Card Rest:** `0 4px 24px -4px rgba(11, 59, 36, 0.06)`
- **Card Hover / Elevated Media:** `0 14px 36px -8px rgba(11, 59, 36, 0.12)`
- **Primary Mint CTA Glow:** `0 8px 20px -4px rgba(52, 211, 153, 0.40)`
- **Glass Navbar:** `0 4px 20px -2px rgba(11, 59, 36, 0.05)`

---

## 4. Component Styles

### Buttons
- **Primary ("Donate Now" / "Support Project"):** Mint-emerald gradient fill, text `#0B3B24` or `#FFFFFF` (use `#0B3B24` on bright mint `#4ADE80` or `#FFFFFF` on `#059669` for WCAG AA contrast), `font-semibold`, `px-6 py-2.5`, `rounded-lg`, mint glow shadow. Hover: `scale(1.02)` + slight brightness lift.
- **Secondary ("Learn More"):** White fill `#FFFFFF`, `1px solid #E5E7EB`, text `#0B3B24`, `font-medium`, `px-6 py-2.5`, `rounded-lg`, subtle shadow.
- **Dark CTA ("Subscribe"):** `#0F291E` fill, `#FFFFFF` text, `rounded-lg`, `px-6 py-3`.

### Cards
- **Project Card:** White `#FFFFFF` surface, `rounded-2xl`, `1px solid #E5E7EB`, top `16:10` `next/image` thumbnail (`rounded-xl`), concise title (`#0B3B24`), 2-line description (`#4B5563`), full-width mint CTA button at bottom.
- **Impact Pillar Card:** Soft tinted surface (`#FFFBF5` or `#F2FBF7`), `rounded-2xl`, `1px solid rgba(11, 59, 36, 0.08)`, small rounded icon badge (`36px × 36px`), bold title, concise copy.

---

## 5. Motion Tokens

| Token | Value | Usage |
|---|---|---|
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Section entrances, card reveals, sheet overlaps |
| `--ease-in-out-smooth` | `cubic-bezier(0.45, 0, 0.55, 1)` | Continuous scrub, ambient ripples, carousel slides |
| `--duration-fast` | `200ms` | Button hover/press, nav link underline, micro-interactions |
| `--duration-base` | `450ms` | Card & text reveal entrances |
| `--duration-slow` | `800ms` | Hero media expansion, count-up transitions, large container moves |
| `--stagger-tight` | `60ms` | Word-by-word / line-by-line text reveals |
| `--stagger-card` | `120ms` | Stair-staggered card grids & stat rows |
