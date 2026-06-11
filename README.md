# ERA Digital Management — Website / Portal

A premium, futuristic, scroll-driven product pitch for **ERA Digital Management**
and its product **BGS™ — Business Growth Systems**.

Built as an Apple-style product story (cinematic, dark, minimal, animated), not a
generic agency landing page.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (design tokens in `tailwind.config.ts`)
- **GSAP + ScrollTrigger** for scroll animations
- **Static export** (`output: "export"`) → deploys to **Hostinger** or any static host
- No backend required for this first version (portal/admin use local mock data)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build + static export to ./out
```

`npm run build` writes a fully static site to `out/` (including `out/portal/` and
`out/admin/`). Upload the contents of `out/` to your Hostinger `public_html`.

## Project structure

```
app/
  layout.tsx          # fonts, metadata, global grain + hamburger menu
  page.tsx            # landing page (composes the 9 sections)
  portal/page.tsx     # Client Portal demo (local state)
  admin/page.tsx      # ERA Admin demo (local state)
  icon.svg            # favicon (BGS-style mark)
components/
  EraLogo.tsx         # official ERA flat mark (used as-is, themed via currentColor)
  BgsMark.tsx         # original BGS geometric mark (system · connection · growth)
  HeaderMenu.tsx      # hamburger + full-screen overlay menu
  GrainOverlay.tsx    # CSS film-grain
  GlowBackground.tsx  # CSS radial glow blobs
  Reveal.tsx          # reusable ScrollTrigger reveal wrapper
  HeroIntro.tsx, ProblemSection.tsx, CaseStudySection.tsx,
  OldEraNewEra.tsx, BGSProductSection.tsx, ProblemSolutionSection.tsx,
  ServicesGrid.tsx, PortalPreview.tsx, FinalCTA.tsx, PortalUI.tsx
data/
  mockClients.ts, mockRequests.ts, mockBugs.ts   # demo data
lib/
  gsap.ts             # plugin registration + reduced-motion / mobile helpers
styles/
  globals.css         # base styles, grain, reduced-motion handling
```

## Design tokens

Defined in `tailwind.config.ts`:

- Backgrounds: `bg-950 #020611`, `bg-900 #050B18`, `bg-800 #07111F`
- Blue: `blue-600 #006DFF`, `blue-500 #007BFF`, `blue-400 #1E8CFF` (logo `#016AFB`)
- Cyan: `cyan-500 #00D8FF`, `cyan-400 #38E8FF`
- Text: `ink-100 #FFFFFF`, `ink-300 #C8D0DD`, `ink-500 #7D8BA3`
- Lines `rgba(255,255,255,.08)`, glass `rgba(255,255,255,.04)`

## Accessibility & performance

- `prefers-reduced-motion` is respected everywhere — the cinematic pinned
  "Old Era → New Era" section renders a static fallback.
- Animations avoid heavy canvas/blur on mobile; glow is pure CSS.

## ⚠️ Demo / not production-secured

`/portal` and `/admin` are **visual + structural demos only**. They are publicly
visible, run on local component state seeded from mock JSON, and have:

- **No authentication**
- **No database / persistence** (refresh resets the data)
- **No access control**

Before production you MUST add real auth, a database, and access control. These
caveats are also flagged in code comments and an on-page banner.
