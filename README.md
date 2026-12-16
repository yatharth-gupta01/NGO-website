# InAmigos Foundation — Website Redesign

Next.js (App Router) + Tailwind CSS + GSAP + Lenis redesign for **InAmigos Foundation** (`https://inamigosfoundation.org.in`).

## Tech Stack
- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS (`tailwind.config.ts`, `DESIGN.md`)
- **Animation:** GSAP + `@gsap/react` (`useGSAP`, `ScrollTrigger`) + Lenis smooth scroll (`MOTION.md`)
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`
- **Icons:** `lucide-react`

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build & Lint

```bash
npm run lint
npm run build
npm run start
```

## Deploying on Vercel
The project is ready to deploy on Vercel:
1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the repository in Vercel (framework preset: **Next.js**).
3. Build command: `npm run build` | Output directory: `.next`.
4. Add environment variables once payment gateway and email services are wired.

## Pending TODOs

### Content (`CONTENT_TODO.md` & `lib/content.ts`)
- Populate exact verbatim copy from `https://inamigosfoundation.org.in` for:
  - Navigation structure and footer link columns / social URLs
  - Hero slides (`BachpanShala`, `Udaan`, `Jeev`, `Sewa`, `Prakriti`)
  - Six cause pages (`/causes/sewa`, `/causes/bachpanshala`, `/causes/jeev`, `/causes/udaan`, `/causes/prakriti`, `/causes/vikas`)
  - Reconcile `"7 programmes"` vs six causes on `/about` and `/causes`
  - Post-animation impact counter values (`PurposeStats` hides `TODO` rows until real numbers are added)
  - `/about`, `/our-story`, `/milestones`, `/events`, `/blog` (plus individual posts), `/gallery`, `/volunteer`, `/internships`, `/contact`, and `/donate` (80G certificate text & provider note)

### Assets (`ASSETS_TODO.md`)
- Place the official unchanged InAmigos Foundation logo at `public/images/inamigos-logo.png` and wire `<Image>` in `components/layout/Header.tsx`.
- Download authentic InAmigos Foundation photos into `public/images/` (excluding Unsplash gallery images and the broken `"New: Serving Humanity"` card).

### Integrations
- **`lib/payments.ts`:** Replace `initiateDonationPayment` stub with the live payment provider checkout and 80G receipt generation.
- **`app/api/submissions/route.ts`:** Connect an email delivery service to forward `/volunteer`, `/internships`, and `/contact` submissions to `support@inamigosfoundation.org.in`.
