# CLAUDE.md — Project Memory for Prime Auto Landing Page

This file is the single source of truth for any Claude session working on
this repo. Read it fully before making changes. Update it whenever a
decision, constraint, or piece of scope changes — do not rely on chat
history, which future sessions will not have.

## 1. Project Identity

- **Client / brand:** Prime Auto — a car workshop & showroom.
- **Location (fictional business, real place name):** Barzeh, Damascus, Syria.
  Address used throughout the site: "Al-Wehda Street, Barzeh, Damascus, Syria".
- **Stack:** React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion +
  react-helmet-async + lucide-react.
- **No backend, no database, no cart, no forms.** Every "action" is either a
  scroll link, a `tel:`/`mailto:`/`wa.me` link, or an external map link.
- **Do not** introduce a backend, state management library, router, or form
  library unless the human explicitly asks — it is out of scope for a static
  landing page.

## 2. Required Sections (8 + Footer) — DO NOT REORDER OR DROP

Each is its own component in `src/components/`, composed in `src/App.tsx`:

1. `Navbar.tsx` — floating "island" navbar. Must translate up and off-screen
   on scroll-down, and return on scroll-up. Logic lives in
   `src/hooks/useScrollDirection.ts`. Do not replace with a normal sticky bar.
2. `Hero.tsx` — full-bleed **video** background (not a static image), catchy
   headline, CTA buttons. Video currently hotlinks a Pexels download URL
   (see §4). Poster image is a static fallback frame.
3. `AboutUs.tsx` — dummy workshop history/passion copy + animated stat
   counters (`useCountUp.ts`).
4. `Features.tsx` — 6 benefit cards (warranty, inspection, financing,
   technicians, parts, support). Icons from `lucide-react` only — no emoji.
5. `CarsFleet.tsx` — car cards with image, price, model/title, specs. **No
   cart, no "buy" button** — this is a showcase, not e-commerce.
6. `Location.tsx` — Google Maps **embed iframe** (no API key required,
   `output=embed` query form), plus address/hours card.
7. `ContactUs.tsx` — quick-action social cards (WhatsApp, call, Instagram,
   email). **No contact form.**
8. `Welcome.tsx` — closing warm/inviting CTA section.
- `Footer.tsx` — copyright, social icons, phone, address (all dummy data).

## 3. Design System (do not drift from this without updating here)

- **Palette (v1.1 — updated per human request to match a reference
  logistics-site screenshot):** asphalt `#0A2A43` (deep navy bg), steel
  `#0F3555` (navy alt surface), steellight `#164876`, concrete `#F4F7F9`
  (light accent, reserved), amber `#14B8A6` (primary teal accent/CTA —
  the Tailwind token is still named `amber` for backward compatibility,
  it is **not** an amber/orange color anymore), signal `#2DD4BF` (lighter
  mint-teal, secondary accent), ash `#8FA3B8` (muted blue-gray text), smoke
  `#F2F6F8` (near-white text on dark navy). Defined in `tailwind.config.ts`.
  If asked to retheme again, edit the hex values in that one file — every
  component references the semantic token names (`bg-asphalt`, `text-amber`,
  etc.), not raw hex, so a palette swap should never require touching
  component files except hand-drawn SVGs (see below).
- **Hand-drawn SVGs use literal hex, not Tailwind tokens** — `Logo.tsx` and
  `public/favicon.svg` have the palette's hex values inlined directly (SVG
  `fill`/`stroke` attributes can't read Tailwind classes without extra
  wiring). Any future palette change must update these two files by hand
  alongside `tailwind.config.ts`, or the logo will visually drift from the
  rest of the site.
- **Type:** display = Oswald (headings, uppercase, condensed/industrial),
  body = Work Sans, mono = IBM Plex Mono (used for eyebrows, stats, specs —
  gives a "diagnostic readout" feel appropriate to a garage). Loaded via
  Google Fonts `<link>` in `index.html`. Unaffected by the v1.1 color pass.
- **Signature motif:** a diagonal teal/navy "hazard stripe" gradient
  (`.hazard-divider` utility in `src/index.css`, backed by the
  `bg-hazard-stripe` Tailwind extension, hex updated in v1.1 to
  `#14B8A6`/`#0A2A43`) used sparingly as a section divider. Do not overuse
  it; it should stay a rare accent, not fill large fields.
- **Motion:** Framer Motion `whileInView` fade/slide-up reveals per section,
  staggered children for grids (features, fleet, contact cards). Respect
  `prefers-reduced-motion` (already handled globally in `index.css`).

## 4. Image & Video Sourcing (IMPORTANT — read before swapping media)

All photography is hotlinked from Pexels' public CDN
(`images.pexels.com/photos/{id}/...`), which is free to use and does not
require an API key or attribution. IDs currently in use are listed in
`src/data/cars.ts` and inline in `AboutUs.tsx` / `Welcome.tsx` / `Hero.tsx`.

The **hero background video** hotlinks a Pexels *download* endpoint
(`https://www.pexels.com/download/video/5309351/`). This endpoint can be
rate-limited or change behavior over time since it's not a dedicated CDN
media URL. For a production deploy:
1. Download the clip once from
   `https://www.pexels.com/video/video-of-a-luxury-sports-car-5309351/`.
2. Place it at `public/video/hero.mp4`.
3. Update the `<source>` `src` in `src/components/Hero.tsx` to `/video/hero.mp4`.

If asked to add more cars or images, search Pexels, confirm the photo ID
from the page URL (`pexels.com/photo/<slug>-<id>/`), and build the direct
URL as `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=1200`.
Never invent an ID — an unverified ID will 404.

## 5. Logo

`src/components/Logo.tsx` is a hand-built inline SVG (a stylised "P" inside
a rounded badge, amber-on-asphalt with a red rivet accent) — not an external
image file. Keep it as SVG so it scales cleanly and needs no network request.

## 6. Environment Constraints

- This container has **no network access for `npm install`**. The full
  `package.json` is written and correct, but dependencies have not been
  installed or build-verified in this environment. The human must run
  `npm install` locally (or in CI) before `npm run dev` / `npm run build`
  will work. Do not claim the build was tested unless you actually ran it
  in an environment with network access.
- Tailwind, PostCSS, and Vite configs are hand-written and believed correct
  for Tailwind v3 + Vite 5 + React 18, but have not been executed.

## 7. Working Agreement / Personas

This project is developed under three lenses — keep applying all three on
every change, not just the first one:
1. **Senior Frontend Developer** — clean typed components, one concern per
   file, no dead code, accessible markup (`aria-label`s on icon-only
   buttons/links, semantic landmarks, alt text on every image).
2. **Cross-device/Cross-browser (C2C) Tester** — after any layout change,
   mentally (or actually, if a browser tool is available) check: narrow
   mobile (~360px), tablet (~768px), laptop (~1280–1440px), and ultrawide
   (~1920px+, cap content width with `max-w-*` so it doesn't stretch
   illegibly). Check the navbar island, fleet grid, and footer columns
   specifically — they are the most reflow-prone.
3. **Judge** — before accepting a change, confirm it stays inside the scope
   defined in this file (8 sections + footer, no backend, no cart, no
   contact form, React/TS/Tailwind/Framer Motion/react-helmet only). Reject
   or flag scope creep (e.g. someone adding a CMS, a checkout flow, or a
   new top-level section) back to the human instead of silently building it.

## 8. Session Discipline

- Use `/start-session` at the beginning of a session to load this file and
  `JOURNAL.md` before doing anything else.
- Use `/end-session` before finishing to write anything completed, decided,
  or discovered into `JOURNAL.md` (and back into this file, if it changes a
  standing rule above) so the next session doesn't re-derive or contradict
  it.
- Never leave a session having done meaningful work without a journal entry.
