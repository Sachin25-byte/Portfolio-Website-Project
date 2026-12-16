# Gautam Parmar — Data Analyst & Excel Specialist Portfolio

A production-ready personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **Recharts**.

## Project Structure

- `app/` — Root layout, home page (`app/page.tsx`), dynamic project detail pages (`app/projects/[slug]/page.tsx`), and contact API route (`app/api/contact/route.ts`).
- `components/` — Reusable UI components (`Navbar`, `Footer`, `LaptopDashboardMockup`, `GpAvatar`, `ThemeProvider`, `BackToTop`).
- `components/sections/` — Home page sections (`HeroSection`, `AboutSection`, `ServicesSection`, `ProjectsSection`, `SkillsSection`, `ExperienceSection`, `TeachingsSection`, `ContactSection`).
- `components/projects/` — Interactive project detail views (`DataCleaningInteractive`, `DataFormattingInteractive`, `SalesDashboardInteractive`, `BusinessAnalysisInteractive`).
- `data/` — Central configuration (`siteConfig.ts`), portfolio content (`portfolioData.ts`), and sample datasets (`projectsData.ts`).
- `public/images/` — Brand monogram SVG (`gp-monogram.svg`) and optional profile photo destination.
- `public/projects/` — Custom SVG project cover images and downloadable sample `.xlsx` workbooks.
- `scripts/generate-samples.ts` — Script using `exceljs` to regenerate the 4 sample `.xlsx` files.
- `styles/theme.css` — Theme color variables and utility classes.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Customization Before Deployment

1. **Profile Image (Optional):** Place your portrait image in `public/images/` (e.g., `profile.jpg`) and set `profileImage: "/images/profile.jpg"` in `data/siteConfig.ts`.
2. **Social & Contact Links:** Add your real Fiverr URL, LinkedIn URL, and email settings in `data/siteConfig.ts`.
3. **Contact Form Email Delivery:** Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` to enable live email delivery via `/api/contact`.
4. **Regenerate Sample Excel Files:** Run `npx tsx scripts/generate-samples.ts` if you update any dataset figures.

## Build & Deploy

```bash
npm run lint
npm run build
npm run start
```

Deploy directly to Vercel, Netlify, or any Node.js hosting platform supporting Next.js App Router.
