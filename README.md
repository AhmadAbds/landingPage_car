# Prime Auto — Car Workshop Landing Page

A single-page React + TypeScript + Tailwind CSS landing page for **Prime
Auto**, a car workshop and showroom in Barzeh, Damascus. Built with Framer
Motion for scroll-triggered animation and `react-helmet-async` for SEO. No
backend, no database, no forms — purely a marketing/showcase site.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

```bash
npm run build    # type-checks and builds to dist/
npm run preview  # serves the production build locally
```

> **Note:** dependencies were not installed or build-tested in the
> environment that generated this project (no network access there). Run
> `npm install` and fix anything that surfaces — see `CLAUDE.md` §6 and
> `JOURNAL.md` for exactly what was and wasn't verified.

## Project structure

```
src/
  components/   One component per landing-page section (Navbar, Hero, …)
  data/         Static content: cars.ts, content.ts (features/stats/socials/nav)
  hooks/        useScrollDirection (navbar island), useCountUp (stat counters)
  types/        Shared TypeScript interfaces
  App.tsx       Composes all sections + SEO <Helmet>
  main.tsx      React root + HelmetProvider
```

## Project memory (for Claude / future contributors)

- **`CLAUDE.md`** — the standing source of truth: scope, design system,
  image sourcing rules, environment constraints. Read this first.
- **`JOURNAL.md`** — dated log of what's been done each session.
- **`.claude/commands/start-session.md`** — run `/start-session` in Claude
  Code to load the above before working.
- **`.claude/commands/end-session.md`** — run `/end-session` before
  finishing to write back anything new.

## Media credits

All photos and the hero video are royalty-free stock from [Pexels](https://www.pexels.com)
(no attribution required by license, credited in code comments regardless).
See `CLAUDE.md` §4 for the exact sourcing rule and a note on hardening the
hero video for production.
