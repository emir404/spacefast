# Spacefast

Landing page for spacefast.com.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Runtime | React 19 |
| Styling | Tailwind CSS v4 (CSS-first config, no `tailwind.config`) |
| Components | shadcn/ui (new-york, `radix-ui`) |
| Animation | `motion` v13 |
| Forms | react-hook-form + zod v4 |
| Theming | next-themes (class strategy) |
| Toasts | sonner |
| Tooling | Biome (lint + format), bun |

## Commands

```bash
bun dev        # dev server
bun run build  # production build (type-checks)
bun run lint   # biome check
bun run format # biome format --write
```

## Typography

**Recoleta** for headings, **SF Pro** for everything else.

Recoleta is a licensed Fontspring webfont build, converted to woff2 and
self-hosted from `src/fonts/recoleta/` via `next/font/local`. Five weights ship
(300–700); each is a separate `@font-face`, so the browser only downloads the
ones actually rendered. Loaded in `src/lib/fonts.ts`, exposed as
`--font-recoleta`, and mapped onto the `font-heading` utility — plus every
`h1`–`h6` by default, so sections don't have to opt in.

`preload` is off deliberately, since preloading all five weights would block on
fonts most pages never render. Once the design settles, split the
above-the-fold heading weight into its own `localFont({ preload: true })` call
to remove the swap flash.

SF Pro is **not** self-hosted — Apple's license doesn't cover it, and it isn't
necessary. `-apple-system` / `BlinkMacSystemFont` resolve to the real SF Pro on
Apple devices at zero bytes, with a graceful stack elsewhere. Defined as
`--font-sans` in `globals.css` and applied to `body`.

> **Coverage gap:** the Recoleta build has no Turkish `ğ Ğ ı ş İ Ş` and no
> arrow glyphs. Those characters fall back to Georgia in headings. If the site
> ever needs Turkish copy in a heading, an extended Recoleta cut is required.

## Structure

```
src/
  app/
    layout.tsx            root layout — fonts, providers, metadata
    page.tsx              landing page: composes sections, nothing else
    globals.css           Tailwind v4 theme tokens + base layer
    opengraph-image.tsx   generated share card (placeholder visual)
    robots.ts sitemap.ts  SEO routes
    actions/              server actions
  components/
    ui/                   shadcn primitives — `bunx shadcn@latest add <name>`
    layout/               container, section, header, footer
    sections/             one file per landing-page section
    motion/               Reveal / Stagger animation primitives
    providers.tsx         theme + motion context
  lib/
    fonts.ts  motion.ts  seo.ts  site.ts  navigation.ts  schemas.ts  utils.ts
  fonts/recoleta/         self-hosted woff2 + TTF source for OG rendering
```

## Conventions

- **Design tokens live in `globals.css`.** The colour palette is a neutral
  placeholder; replacing those `oklch` values re-themes every component.
- **Copy and links are data.** `lib/site.ts` and `lib/navigation.ts` — the
  header and footer both read from the latter.
- **Sections own layout, `page.tsx` owns order.** Add a section by creating it
  in `components/sections/` and composing it in `page.tsx`.
- **Animate with `Reveal` / `Stagger`**, not raw `motion.div`. Both bypass
  animation entirely under `prefers-reduced-motion`; timing tokens live in
  `lib/motion.ts` so motion reads as one system.
- **Validation schemas are shared** between client form and server action
  (`lib/schemas.ts`), so the two can't drift.

## Not yet wired

The scaffolding is structural — copy, palette, and layout are placeholders
pending design. Also outstanding:

- `subscribe` server action validates but doesn't persist; drop the ESP/DB call
  into `src/app/actions/subscribe.ts`.
- `NEXT_PUBLIC_SITE_URL` defaults to `https://spacefast.com`; set it per
  environment so canonical URLs and OG tags are right in previews.
- `/privacy` and `/terms` are linked in the footer but don't exist yet.
