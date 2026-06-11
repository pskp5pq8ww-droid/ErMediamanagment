# ERA Digital Management — Website / Portal

A premium, futuristic, scroll-driven product pitch for **ERA Digital Management**
and its product **BGS™ — Business Growth Systems**. Apple-style storytelling:
cinematic, dark, minimal, animated — not a generic agency page.

## Repo layout

```
/                  Hostinger Node.js app (lightweight, dependency-free)
  server.js        serves the prebuilt static site in /public
  package.json     start: node server.js
  public/          PREBUILT static site (committed) — what gets served
/source/           the Next.js project (develop & build here)
```

The site is built from `/source` (Next.js static export) into `/public`. Hostinger
just runs `node server.js` and serves `/public`, so it never installs the Next
toolchain. See **[DEPLOY.md](DEPLOY.md)** for the full Hostinger guide.

## Develop

```bash
cd source
npm install
npm run dev        # Next.js dev server → http://localhost:3000
```

## Build / preview the deployable site

```bash
npm run rebuild    # (from repo root) builds /source and refreshes /public
node server.js     # serve /public like Hostinger → http://localhost:8080
```

## Tech stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · GSAP + ScrollTrigger ·
static export. No backend in this version (portal/admin use local mock data).

## Source structure (`/source`)

```
app/        layout, page (landing), portal/, admin/, icon.svg
components/  EraLogo, BgsMark, HeaderMenu, HeroIntro, ProblemSection,
             CaseStudySection, OldEraNewEra, BGSProductSection,
             ProblemSolutionSection, ServicesGrid, PortalPreview, FinalCTA,
             GrainOverlay, GlowBackground, Reveal, PortalUI
data/        mockClients, mockRequests, mockBugs
lib/gsap.ts  plugin registration + reduced-motion / mobile helpers
styles/      globals.css (tokens, grain, reduced-motion)
```

## Design tokens (`source/tailwind.config.ts`)

- Backgrounds `#020611 / #050B18 / #07111F`
- Blue `#006DFF / #007BFF / #1E8CFF` (logo `#016AFB`), Cyan `#00D8FF / #38E8FF`
- Text `#FFFFFF / #C8D0DD / #7D8BA3`, lines `rgba(255,255,255,.08)`

## Accessibility & performance

`prefers-reduced-motion` is respected everywhere (the pinned "Old Era → New Era"
section has a static fallback); glow/grain are pure CSS; no heavy canvas.

## ⚠️ Demo / not production-secured

`/portal` and `/admin` are visual + structural demos: public, local state from
mock JSON, **no auth / database / access control**. Add these before production.
Flagged in code comments and an on-page banner.
