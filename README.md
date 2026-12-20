# Gopal Prusty — AI/ML Engineer Portfolio

A responsive, production-ready portfolio website for **Gopal Prusty** (AI/ML Engineer | AI Developer), built with Vite, React, TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, and lazy-loaded Three.js.

## Features

- **Design System**: Deep obsidian dark mode by default (`#050811`) with optional light mode (`#F8FAFC`) persisted in `localStorage`, hairline borders, Space Grotesk headings, Inter body copy, and JetBrains Mono telemetry.
- **Centralized Data Layer**: All verified content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Interactive Visuals**:
  - Lazy-loaded Three.js cursor-reactive neural network backdrop in the hero (respects `prefers-reduced-motion` and disables automatically on mobile/low-power devices).
  - Scroll-linked experience timeline spine and bespoke animated **Conceptual Illustrations** for PECS and all four featured projects.
  - Project filter tabs and slide-over detail drawer with shared-layout transitions.
  - Live public GitHub profile lookup with graceful cached fallback.
  - Unmodified PDF resume preview modal and direct download.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Swapping Your Photo or Resume

1. **Resume PDF**: Replace `public/resume/Gopal_Prusty_Resume.pdf` with the updated unmodified PDF using the same filename (all download links and the preview modal point to `./resume/Gopal_Prusty_Resume.pdf`).
2. **Profile Photograph**: Replace `public/images/gopal.jpg` with your updated photo using the same filename. Recommended aspect ratio: square (`1:1`), minimum `800×800px`.

## Updating Portfolio Content

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update your bio, projects, experience, education, credentials, or verified GitHub repository links (`verifiedRepoMappings`).

## Deploying to GitHub Pages

This project uses `base: './'` in `vite.config.ts` and includes `public/.nojekyll` plus a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml`:

1. Push this repository to GitHub (`main` branch).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Every push to `main` automatically builds `dist/` and deploys to GitHub Pages.
