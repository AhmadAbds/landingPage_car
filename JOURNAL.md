# Project Journal — Prime Auto Landing Page

Newest entries at the top. Each entry: what was done, why, and anything the
next session needs to know. See `CLAUDE.md` for the standing rules this
journal assumes.

---

## 2026-08-18 — Color reskin (v1.1)

**Completed:**
- Human asked for the palette to match the colors in their reference
  screenshot (a teal-and-navy logistics-site design): deep navy backgrounds,
  a teal primary accent, white/light-gray content areas.
- Updated every hex value in `tailwind.config.ts`: `asphalt` → deep navy
  `#0A2A43`, `steel` → `#0F3555`, `steellight` → `#164876`, `concrete` →
  `#F4F7F9`, `amber.DEFAULT` → teal `#14B8A6` (kept the token name `amber`
  to avoid touching every component's className strings — see CLAUDE.md §3
  for why this matters going forward), `amber.dim` → `#0D9488`, `signal` →
  mint-teal `#2DD4BF`, `ash` → blue-gray `#8FA3B8`, `smoke` → `#F2F6F8`.
- Updated the `hazard-stripe` gradient's literal hex to the new teal/navy.
- Updated the two hand-drawn SVGs that use literal hex instead of Tailwind
  tokens: `src/components/Logo.tsx` and `public/favicon.svg`.
- Confirmed via `grep` that no other component has hardcoded hex outside
  the Tailwind token system (the one exception, `#25D366` for the WhatsApp
  icon accent in `src/data/content.ts`, is WhatsApp's own brand color and
  was intentionally left alone).
- Updated `CLAUDE.md` §3 to document the new palette as current and to flag
  the SVG-hex exception so a future retheme doesn't miss those two files.

**Known limitations / follow-ups for next session:**
- Still unverified in an actual browser — no network access in this
  environment to `npm install`. First thing to visually confirm once run
  locally: contrast of the new `ash` (#8FA3B8) muted text against the new
  `asphalt`/`steel` navy backgrounds, since it was re-picked for hue rather
  than re-measured for contrast.

---

## 2026-08-18 — Initial build (v1.0)

**Completed:**
- Scaffolded Vite + React + TypeScript + Tailwind project from scratch
  (`package.json`, `vite.config.ts`, `tsconfig*.json`, `tailwind.config.ts`,
  `postcss.config.js`, `index.html`).
- Built the design system: asphalt/steel/amber/signal palette, Oswald +
  Work Sans + IBM Plex Mono type stack, "hazard stripe" signature divider.
  Rationale logged in `CLAUDE.md` §3.
- Implemented all 8 required sections + footer as independent components:
  `Navbar`, `Hero`, `AboutUs`, `Features`, `CarsFleet`, `Location`,
  `ContactUs`, `Welcome`, `Footer`.
- Navbar built as a floating island (`fixed`, rounded, blurred) that
  translates fully off the top of the viewport on scroll-down and returns
  on scroll-up, via `useScrollDirection.ts`.
- Hero uses a real `<video>` background (Pexels-hosted clip, see
  `CLAUDE.md` §4 for the caveat about the download-endpoint URL) instead of
  a static image, with a poster fallback frame.
- Sourced 6 fleet cars, an about-us photo, a mechanic/engine photo, and a
  closing "welcome" photo — all real, verified Pexels photo IDs (found via
  web search of `pexels.com/photo/...` pages, not guessed).
- Added a hand-drawn inline SVG logo (`Logo.tsx`) instead of an image file.
- Added Framer Motion `whileInView` reveals + staggered grids across every
  section; respects `prefers-reduced-motion` globally.
- Added `react-helmet-async` SEO: title, meta description/keywords, OG/Twitter
  tags, canonical link, and an `AutoRepair` JSON-LD block in `App.tsx`.
- Google Maps section uses a keyless `output=embed` iframe query for
  "Barzeh, Damascus, Syria" — no API key required.
- Contact section is quick-action cards only (WhatsApp, call, Instagram,
  email) — confirmed no form was added, per scope.
- Wrote `CLAUDE.md` as persistent project memory and this `JOURNAL.md`.
- Added `.claude/commands/start-session.md` and `.claude/commands/end-session.md`
  custom slash commands.

**Known limitations / follow-ups for next session:**
- **Dependencies were never installed and the app was never build-tested**
  — this container has no network access for `npm install`. The human needs
  to run `npm install && npm run dev` locally as the first real test. If
  errors surface (icon name typos, Tailwind class typos, etc.), fix them
  then and log the fix here.
- Hero background video hotlinks a Pexels *download* URL rather than a
  dedicated CDN media URL — flagged in `CLAUDE.md` §4 as something to
  harden (download once, self-host in `public/video/`) before a real
  production deploy.
- Phone numbers, email, and Instagram handle are placeholder/dummy data
  (`+963 900 000 000`, `hello@primeauto-dmg.com`, `@primeauto.dmg`) as
  requested — swap for real values before launch.
- No automated tests exist yet (no test runner was requested). If the human
  asks for tests later, that's a scope addition — confirm with them per the
  "Judge" persona in `CLAUDE.md` §7 before adding a new dependency.
- Responsive behavior was designed carefully (mobile-first Tailwind
  breakpoints, `max-w-6xl`/`max-w-3xl` content caps for ultrawide) but, like
  the build itself, has not been visually verified in an actual browser in
  this environment. First priority for a "C2C tester" pass once the app
  runs locally.
