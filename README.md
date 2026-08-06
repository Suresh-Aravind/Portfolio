# Suresh Aravind — Portfolio

A premium, recruiter-focused portfolio for **Suresh Aravind R Ramesh** — Data Analyst, Business Analyst and AI & Data Science student. Built around an original visual concept, **"Insight Architecture"**: a layered, dashboard-like interactive workspace rather than a conventional photo-and-bio portfolio layout.

## Tech Stack

- React 18 + Vite (JavaScript, no TypeScript)
- Tailwind CSS
- Three.js via `@react-three/fiber` and `@react-three/drei`
- Framer Motion (page/section/UI animation)
- React Spring (`@react-spring/web`, `@react-spring/three`) for tilt, parallax and 3D motion
- React Router DOM (routing + case study pages)
- Lucide React (icons)
- EmailJS (`@emailjs/browser`) for the contact form
- React Helmet Async (SEO)

## Getting Started

### 1. Install prerequisites

You need **Node.js 18+** and npm installed. This project was authored on a machine without Node installed, so dependencies have **not** been installed or build-tested here — please run the steps below locally.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure EmailJS (optional but recommended)

Copy `.env.example` to `.env` and fill in your [EmailJS](https://www.emailjs.com) credentials:

```bash
cp .env.example .env
```

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

If these are left unset, the contact form will still validate and simulate a successful submission in the UI (useful for local development/demo), but no real email will be sent.

### 4. Run the dev server

```bash
npm run dev
```

Visit the printed local URL (typically `http://localhost:5173`).

### 5. Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── assets/            # place real images/models here if you add any
├── components/
│   ├── layout/         # FloatingNavbar, MobileMenu, Footer
│   ├── common/          # SectionHeading, GlassPanel, CustomCursor, LoadingExperience, etc.
│   ├── cards/           # ProjectCard, ProjectFeature, HeroCard, Timeline, ProcessStep, CertificateCard
│   ├── forms/            # ContactForm (EmailJS)
│   └── three/            # InsightCore, ParticleBackground, ThreeFallback
├── sections/            # One file per homepage section
├── pages/               # Home, ProjectDetails, NotFound
├── data/                # All editable content lives here (no copy is hardcoded in components)
├── hooks/               # useReducedMotion, useActiveSection, useMediaQuery, etc.
├── utils/               # cn, scrollTo, emailConfig
├── App.jsx
├── main.jsx
└── index.css
```

## Editing Content

All personal, project, skills, experience, education and certification content lives in `src/data/*.js`. Update those files — no need to touch component code to change copy.

Certificate images are stored in `public/certificates/` and referenced from `src/data/certifications.js`.

## Accessibility & Performance Notes

- Respects `prefers-reduced-motion`: the loading sequence, custom cursor, hero 3D parallax and contact particles all fall back to simplified/static states.
- The custom cursor is desktop-only and disabled automatically on touch/small screens.
- The 3D scenes (`InsightCore`, `ParticleBackground`) are lazy-loaded via `React.lazy`/`Suspense` and only mounted on desktop viewports where they add value without hurting mobile performance.
- Route-level code splitting via `React.lazy` for `Home`, `ProjectDetails` and `NotFound`.
- Every homepage section is wrapped in an `ErrorBoundary` so a fault in one section never blanks the whole page.

## Deployment

### Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Add the three `VITE_EMAILJS_*` environment variables under Project Settings → Environment Variables.
5. Deploy.

Alternatively, from the CLI:

```bash
npm install -g vercel
vercel
```

### Netlify

1. Push this project to a GitHub repository.
2. Go to [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import an existing project".
3. Build command: `npm run build`. Publish directory: `dist`.
4. Add the three `VITE_EMAILJS_*` environment variables under Site Settings → Environment Variables.
5. Add a `public/_redirects` file (already handled by Netlify's SPA default, but if routes 404 on refresh, create `public/_redirects` containing:
   ```
   /*  /index.html  200
   ```
6. Deploy.

### After deploying

- Update `SITE_URL` in `src/components/common/Seo.jsx` to your real production domain.
- Update the `Sitemap:` URL in `public/robots.txt` and the `<loc>` entries in `public/sitemap.xml` to match.
- Replace `public/og-image.png` with a final branded social preview image if desired.

## License

Personal portfolio project — all rights reserved by Suresh Aravind R Ramesh.
