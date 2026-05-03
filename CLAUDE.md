# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm i` — install dependencies (also works with `pnpm install`; the repo declares a single-package pnpm workspace).
- `npm run dev` — start the Vite dev server.
- `npm run build` — production build via `vite build`.

There is no test runner, no linter, and no typecheck script wired up. `tsc` is not installed as a devDependency, so don't add `tsc --noEmit` calls without first installing TypeScript.

## Architecture

This is a single-page marketing site for **KIKI'S Summer 2026** — a brand-driven landing page, not a full app. Stack: Vite 6 + React 18 + Tailwind CSS v4 (via `@tailwindcss/vite`) + Motion (Framer Motion successor) + a vendored shadcn/ui component library. Originally exported from Figma Make.

### Entry flow

`index.html` → [src/main.tsx](src/main.tsx) → [src/app/App.tsx](src/app/App.tsx). `App.tsx` is the entire site: ~10 long `<section>` blocks (Hero, Marquee, 10-Year Anniversary, Featured Events, Members Club, Experiences, Nights, Gallery, Testimonials, Final CTA) composed from the brand components in [src/app/components/](src/app/components/). There is no router despite `react-router` being a dependency.

### Brand system (this is the load-bearing part)

The visual identity comes from the PDF in [guidlelines/](guidlelines/) (note the typo — keep it). It is implemented in three places that must stay in sync:

1. **CSS tokens** — [src/styles/theme.css](src/styles/theme.css) defines `--kiki-cream`, `--kiki-yellow`, `--kiki-terracotta`, `--kiki-blush`, `--kiki-sky`, `--kiki-ink`, etc. Components reference these via `var(--kiki-*)`, never hex literals. Some legacy aliases (`--coral`, `--turquoise`, `--sand`, ...) point at the new tokens to keep older shadcn refs working — prefer the `--kiki-*` names in new code.
2. **Type stack** — `--font-display` (Roc Grotesk Wide → Bowlby One fallback), `--font-body` (Roc Grotesk → Archivo), `--font-serif` (Awesome Serif → DM Serif Display), `--font-script` (Scribo Brush Pro → Caveat Brush). Licensed brand fonts aren't bundled; [src/styles/fonts.css](src/styles/fonts.css) loads Google Font analogues and aliases them via `@font-face local()` so component code can reference the brand family names directly. To upgrade to licensed fonts, drop files into `/public/fonts` and override the `src` — no component changes needed.
3. **Brand utilities** — `.kiki-eyebrow`, `.kiki-serif-italic`, `.kiki-script`, `.kiki-container`, `.kiki-grain`, `.kiki-marquee`, `.kiki-float`, `.kiki-spin-slow` are defined in [theme.css](src/styles/theme.css) and used pervasively in `App.tsx`. Reuse these instead of re-implementing the look inline.

### Component layers

- [src/app/components/](src/app/components/) — the **brand layer** (`Navbar`, `Button`, `EventCard`, `CategoryCard`, `TestimonialCard`, `Footer`, `AnimatedLogo`, `Logo`). These take a `tone` prop (`"terracotta" | "cream" | "blush" | "ink" | "yellow" | "sky"`) that maps to the brand palette.
- [src/app/components/Motifs.tsx](src/app/components/Motifs.tsx) — inline-SVG decorative shapes (`Sunburst`, `PalmFan`, `Mandala`, `Crane`, `WavyStripesPattern`, `CheckerPattern`). Accept `color` (defaults to a `--kiki-*` token) and `size`.
- [src/app/components/Motion.tsx](src/app/components/Motion.tsx) — animation primitives (`Reveal`, `Stagger`, `StaggerItem`, `Parallax`, `HoverLift`, `TextMask`) wrapping `motion/react`. They honor `useReducedMotion`. Use these instead of authoring `motion.div` from scratch — the easing curve `[0.22, 1, 0.36, 1]` and stagger timings are baked in for visual consistency.
- [src/app/components/ui/](src/app/components/ui/) — vendored shadcn/ui (Radix-based) primitives. Treat as library code; most aren't actually used by `App.tsx` and exist because the Figma export bundled the full set. Don't delete unless you're certain nothing imports them.
- [src/app/components/figma/ImageWithFallback.tsx](src/app/components/figma/ImageWithFallback.tsx) — Figma-export helper, not currently imported by `App.tsx` (it uses raw `<img>` with Unsplash URLs).

### Vite configuration quirks

[vite.config.ts](vite.config.ts) registers a custom `figma-asset-resolver` plugin that rewrites `figma:asset/<filename>` imports to `src/assets/<filename>`. The Figma-exported components rely on this — don't remove it. The comment in the file also explicitly forbids removing the React or Tailwind plugins.

The `@` alias points at `src/`. `assetsInclude` covers `.svg` and `.csv` for raw imports — the comment warns **never** add `.css`, `.tsx`, or `.ts` to this list.

### Styling conventions

- Tailwind v4 is loaded via the Vite plugin and `@import './tailwind.css'` (no `tailwind.config.js`). Theme variables are exposed to Tailwind via the `@theme inline` block in [theme.css](src/styles/theme.css), so utilities like `bg-background`, `text-foreground`, `border-border` resolve to brand tokens.
- Section background colors are applied via inline `bg-[var(--kiki-blush)]` / `bg-[var(--kiki-terracotta)]` Tailwind arbitrary values — match this pattern in new sections.
- Headings (`h1`–`h4`) get display font + uppercase + tight tracking globally; don't re-apply those styles per-element.
