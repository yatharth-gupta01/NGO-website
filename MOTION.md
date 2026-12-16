# MOTION.md — Animation & Choreography Specification

Analysis of the attached **Wollo** motion reference video (`media_1797429084239_fe5e3492.mp4`), plus placeholders for the **Spark** reference (to be verified when the second video is provided).

> **Performance Rule:** All animations must animate **only `transform` and `opacity`** (GPU-composited properties). Scroll-linked effects use GSAP `ScrollTrigger` inside `useGSAP` with automatic cleanup, and are simplified or disabled under `prefers-reduced-motion` and below `768px`.

---

## 1. Animations Observed in the Wollo Video

### 1.1 Hero Media Scaling to Full Screen & Section Curtain Slide (`00:00–00:06`)
- **Initial State:** Centered hero headline and two CTA buttons sit above a rounded-corner media frame peeking from the lower viewport.
- **Scroll Behavior:**
  - As the user scrolls down (`00:01–00:04`), the hero media frame scales smoothly upward and outward (`transform: scale(...)`) until it fills the full viewport width and height behind the persistent floating navbar.
  - Inside the expanding frame, layered visual elements shift with subtle depth parallax (`transform: translateY(...)`).
  - Immediately after the frame reaches full-screen (`00:05–00:06`), the next section slides up and over the pinned hero visual like a sheet/curtain (`transform: translateY(...)` over a sticky/pinned hero layer), covering it cleanly.

### 1.2 Live Data & Cross-Fading Bento Cards (`00:06–00:11`)
- **Visual Behavior:** Two side-by-side bento cards settle into view.
  - The right card displays highlighted metric pills whose percentages count up smoothly while a trend line progresses horizontally.
  - The left card cross-fades (`opacity` + subtle `translateY`) between compact data views (floating tag pills, horizontal bars, curve view).

### 1.3 Masked Headline Reveal with Sliding Pill Badge (`00:12–00:14`)
- **Visual Behavior:** A large section heading rises cleanly into view from an overflow-hidden mask (`transform: translateY(100%) -> translateY(0)` + `opacity: 0 -> 1`).
- **Accent:** A rounded pill badge slides/scales in horizontally beside the headline (`transform: translateX(...) scale(...)`), while a small accent icon floats nearby with a gentle vertical bob.

### 1.4 Stair-Staggered Numbered Cards (`00:15–00:16`)
- **Visual Behavior:** Three numbered cards (`01`, `02`, `03`) are arranged in a 3-column row with deliberate **stair-stepped vertical offsets** (not aligned on a flat baseline).
- **Scroll Behavior:**
  - Cards enter with staggered vertical translation (`stagger: 0.12s`, `translateY(40px) -> 0`, `opacity: 0 -> 1`).
  - Subtle scroll-scrubbed parallax gives each column a slightly different vertical travel speed, emphasizing depth.

### 1.5 Word-by-Word Text Reveal with Inline Pill Tokens (`00:17–00:18`)
- **Visual Behavior:** A large centered editorial statement contains inline rounded-pill visual tokens embedded directly within the sentence.
- **Scroll Behavior:** As the section scrolls through the viewport, words transition sequentially from muted/dimmed (`opacity: 0.2`) to full contrast (`opacity: 1`) in a smooth wave, while the inline pill badges pop gently (`scale(0.9) -> scale(1)`).

### 1.6 Count-Up Stat Rows (`00:19–00:22`)
- **Visual Behavior:** Full-width horizontal rows separated by hairline borders. Each row pairs a square rounded visual on the left, a giant stat numeral in the center with a tilted floating pill label above it, and a concise description on the right.
- **Scroll Behavior:** When each row enters the viewport, the row slides subtly upward (`translateY(24px) -> 0`, `opacity: 0 -> 1`), the tilted pill pops in, and the stat numeral counts up from `0` (or base) to its target value.

### 1.7 Multi-Column Testimonials, FAQ Accordion & Rounded CTA Banner (`00:23–00:27`)
- **Testimonials (`00:23`):** Clean staggered grid reveal of quote cards.
- **FAQ (`00:24`):** Rows fade/slide in sequentially; accordion items expand/collapse cleanly.
- **CTA Banner (`00:25–00:26`):** A large rounded banner (`rounded-3xl`) slides into place above a minimal single-row footer.

---

## 2. Animations Observed in the Spark Video (`media_1797429211136_05c94cd0.jpg`)

1. **Ripple Circles Behind the Hero Headline (`1.5s`, `3.0s`, `4.5s`):** Concentric soft-tinted circular rings centered behind the hero focal area and section titles (`"Welcome To Spark"`, `"How it works"`), pulsing/expanding gently via `transform: scale(...)` and `opacity`. Floating rounded-square avatar/badge cards sit along the outer orbit.
2. **Word-by-Word Text Reveal with Highlighted Pill (`4.5s`, `12.0s–13.5s`):** Display phrases (`"How it [works]"`, `"Your [Personal] Shopping Guide"`) reveal sequentially with a bright, slightly tilted rounded-pill highlight (`transform: scale(...) rotate(...)`) behind the emphasized keyword and floating badge tokens.
3. **Count-Up Metric Cards (`6.0s–7.5s`):** Stat numbers (e.g., `76+` → `120+`) count up smoothly inside rounded bento cards as they enter the viewport.
4. **Testimonial Carousel with Progress Bar (`18.0s`):** Multi-card horizontal testimonial track (`transform: translateX(...)`) with prev/next arrow buttons, a numeric step indicator (`01/04`), and a bottom horizontal progress bar animated strictly via `transform: scaleX(...)` (`transform-origin: left`).
5. **Giant Footer Wordmark (`19.5s–21.0s`):** Oversized brand wordmark (`Spark.co` / `InAmigos`) anchored at the bottom-left of the footer, revealing upward (`transform: translateY(...)` + `opacity`) as the footer enters the viewport.
