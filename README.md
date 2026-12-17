# Portfolio (Astro)

Static personal portfolio for Laxman Choudhary, ported from the Next.js app that remains untouched on the `main` branch. This `astro-port` branch holds the Astro implementation at the repo root.

## Commands

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
npx astro check   # types + diagnostics
```

## Stack

- Astro 7 (static output, no adapter/SSR), TypeScript strict, alias `@/*` → `src/*`
- Tailwind CSS v4 via `@tailwindcss/vite`; theme tokens and shared component classes in `src/styles/global.css` (`@theme inline`, `@layer components`)
- `@fontsource/fira-sans` (self-hosted; latin subset, weights 400/500/600/700 only, imported in `src/layouts/Layout.astro`)
- `astro:assets` for optimized images (1x/2x WebP via `densities`); `@astrojs/sitemap`

## Structure

```
src/
  assets/                    # optimized images (briefcase.png, edu-uni.png)
  components/
    icons/                   # inline lucide SVGs: shared Icon.astro wrapper + Award, Code2, Home, PencilRuler, User2
    section/                 # Header, PreviousExperience, Certifications, Skills, About, Footer
    shared/                  # Container, Link
    ThemeToggle.astro        # light/dark toggle button + script
  data/certifications.ts     # certifications list (add/edit entries here)
  layouts/Layout.astro       # html shell, meta, fonts, no-flash theme script, toggle
  lib/constants.ts           # PLACEHOLDER_RESUME_LINK
  pages/index.astro          # home page composition
  pages/404.astro
  styles/global.css          # Tailwind v4 import, tokens, light/dark CSS vars
public/
  favicon.ico
  icons/*.svg                # skill icons referenced by URL
docs/                        # porting notes, decisions, ADR (start at docs/README.md)
```

## Conventions

- **Theme**: class-based dark mode (`.dark` on `<html>`). Tailwind uses `@custom-variant dark (&:where(.dark, .dark *))`. Default is light; toggle stored in `localStorage.theme`. Use `dark:` utilities for dark styles.
- **Design system** (`src/styles/global.css` `@layer components`): every content section is a `.surface` card (rounded, border, purple tint, `px-5 py-6 sm:px-8 sm:py-8`). Use `.section-label` (card headings with a `h-4 w-4` icon), `.section-sublabel` (group labels inside a card), `.icon-tile` (44px+ bordered tile for logos/images), `.body-text` (14→15px body with relaxed leading), `.muted-text` (secondary 12→14px muted text). Keep vertical rhythm with `Container class="my-5 sm:my-6"` on sections.
- **Colors**: only the CSS variables actually used are defined in `global.css` (`--background`, `--foreground`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--border`, `--ring`) exposed via `@theme inline`; the purple palette uses Tailwind's built-in `purple-*` scale. Links use `text-purple-600 dark:text-purple-300` via `Link.astro`. Secondary text uses `text-muted-foreground` instead of opacity hacks.
- **Links**: use `@/components/shared/Link.astro` for styled links; it sets `rel="noopener noreferrer"` on external/new-tab links.
- **Icons**: inline SVG Astro components in `src/components/icons/` share `Icon.astro` (lucide paths, `h-4 w-4 shrink-0`); skill brand icons are external SVGs in `public/icons/` rendered as lazy-loaded `<img>` inside `.icon-tile`. Skills groups are data-driven from one array in `Skills.astro`.
- **Data-driven sections**: certifications live in `src/data/certifications.ts` (`title`, `issuer`, optional `issued` date and `credentialUrl` link). Add obtained certifications there; `Certifications.astro` renders the list and shows a "View certificate" link only when `credentialUrl` is set.
- **Env**: `PUBLIC_SITE_URL` (site/sitemap/canonical) and `PUBLIC_RESUME_LINK`; both have fallbacks. See `.env.example`.

## Status / scope

- Ported: home page, theme toggle, certifications, 404, sitemap.
- Deferred: blog (Next.js `src/app/blog` on `main` → Astro content collections + MDX). RSS skipped. Dynamic OG route skipped.
- Not ported: unused shadcn UI components, commented-out Projects section, `error.tsx`.

Details: [`docs/porting/README.md`](docs/porting/README.md) · mapping [`docs/porting/inventory.md`](docs/porting/inventory.md) · decisions [`docs/porting/decisions.md`](docs/porting/decisions.md) · bookmarks ADR [`docs/adr/0001-bookmarks-separate-app.md`](docs/adr/0001-bookmarks-separate-app.md).
