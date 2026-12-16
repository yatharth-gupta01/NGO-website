# PROJECT_RULES.md — Engineering & Content Guardrails

Non-negotiable rules for the **InAmigos Foundation** (`inamigosfoundation.org.in`) Next.js + Tailwind redesign.

---

## 1. Content & Media Integrity
- **Single Source of Truth:** All copy, headings, labels, navigation links, stats, testimonials, project details, and metadata **must** come from `lib/content.ts`. Never hardcode copy inside components.
- **Zero Fabrication:** Never invent facts, impact numbers, beneficiary counts, dates, locations, testimonials, or partnerships. Only use verified data from `inamigosfoundation.org.in` or explicitly provided by the user.
- **No Stock Photos:** Never use generic stock photography or external placeholder image URLs (e.g., Unsplash, Pexels). Use only authentic InAmigos Foundation photos/assets.
- **Brand Logo:** Keep the official InAmigos Foundation logo completely unchanged.
- **Images via `next/image`:** Every `<img>` must use Next.js `<Image>` (`next/image`) with explicit `width`/`height` or `fill` + `sizes` and descriptive `alt` text.

## 2. Animation & Performance (GSAP + Tailwind)
- **`useGSAP` with Cleanup:** All GSAP / `ScrollTrigger` animations must be registered inside `useGSAP()` (from `@gsap/react`) scoped to a container `ref` so every timeline, tween, and `ScrollTrigger` cleans up automatically on unmount.
- **GPU-Only Properties:** Animate **only `transform`** (`x`, `y`, `scale`, `rotate`) and **`opacity`**. Never animate layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`) or `border-radius` directly on the main thread. (For progress bars, animate `scaleX` with `transform-origin: left`.)
- **Respect `prefers-reduced-motion`:** Wrap motion setups in `gsap.matchMedia()` checking `(prefers-reduced-motion: reduce)`. When reduced motion is preferred, skip scroll-scrubbed/pinned/staggered motion and render final states immediately.
- **Simplify Under `768px`:** Use `gsap.matchMedia()` for `(min-width: 768px)` vs `(max-width: 767px)`. Disable pinned sections, full-screen hero scaling curtains, and multi-column parallax below `768px`, falling back to clean, lightweight vertical flow.

## 3. Git & Workflow Discipline
- **Commit After Every Task:** Make a clean, descriptive git commit after completing each discrete task or section.
- **No Unrequested Components:** Follow the phased plan—do not build UI components until design, motion, rules, and content foundations are approved.
