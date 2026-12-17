# Porting Decisions

## Architecture

- **Keep the original untouched.** The Next.js app remains as-is on `main` for reference and comparison. The Astro port lives on the `astro-port` branch at the repo root with its own `package.json`, build output, README, and docs.
- **Static output.** No adapter or SSR runtime. The site builds to static HTML/CSS/JS in `dist/`.

## Framework & tooling

- **Astro 7**, TypeScript (`astro/tsconfigs/strict`), path alias `@/*` → `src/*`.
- **Tailwind CSS v4** via the official `@tailwindcss/vite` plugin (also what `astro add tailwind` sets up in current Astro). The legacy `tailwind.config.ts` was folded into `src/styles/global.css`:
  - Existing HSL CSS variables were reduced to only the ones used (`--background`, `--foreground`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--border`, `--ring`) under `:root` / `.dark`; unused shadcn tokens (card, popover, primary, secondary, destructive, muted, input, radius) were dropped. Colors match the Next app.
  - Tokens are exposed to Tailwind via `@theme inline` (`--color-*`, `--font-sans`).
  - Dark mode uses a class strategy via `@custom-variant dark (&:where(.dark, .dark *));` because Tailwind v4 defaults to `prefers-color-scheme`.
  - `@tailwindcss/typography` was removed (no `prose` usage until the blog is ported); re-add it with the blog content collections.
  - `tailwindcss-animate` was not carried over — it was only used by unported shadcn components. If shadcn is added later, use `tw-animate-css` for v4.
- **Removed React/Next-only dependencies**: React, Next, next-themes, Radix, lucide-react, MDX/remark/rehype packages, sugar-high, gray-matter, zod, etc. Blog-related ones will return when the blog is ported.

## Code cleanup

- Icon components share `src/components/icons/Icon.astro` for the common `<svg>` wrapper and default size; individual icon files contain only their paths.
- `Skills.astro` renders its three groups from a single `groups` array with a shared item template.
- `Link.astro` only accepts the props actually used (`href`, `class`, `target`) and derives `rel` automatically for external/new-tab links.
- Removed unused dependency `@tailwindcss/typography`, unused `flask.svg`, and unused CSS theme variables.

## Theme toggle

- The Next app had a `ThemeProvider` (default light) and an unmounted `ModeToggle`. The port adds a visible toggle fixed at the top-right on every page.
- Implementation is framework-free:
  - Inline script in `<head>` adds `dark` to `<html>` before paint if `localStorage.theme === "dark"` (avoids flash).
  - `ThemeToggle.astro` toggles the `dark` class, stores `"dark"`/`"light"`, and updates `aria-pressed`.
  - `color-scheme` is set to `light`/`dark` in CSS so native form controls/scrollbars follow.
- Default is light (matching the original `defaultTheme="light"`). There is no "system" option in the toggle; adding a three-state menu would be a future enhancement.

## Design system & polish

- Unified all content sections (Previous Experience, Certifications, Skills, About) as cards using shared component classes in `src/styles/global.css` `@layer components`: `.surface`, `.section-label`, `.section-sublabel`, `.icon-tile`, `.body-text`, `.muted-text`.
- Typography scale: hero `text-3xl sm:text-4xl font-semibold tracking-tight`; subtitle `text-base sm:text-lg` muted; card labels `text-xs font-semibold uppercase tracking-wider`; body `text-sm sm:text-[0.95rem] leading-relaxed`; secondary text `text-xs sm:text-sm`. Inline section icons are consistently `h-4 w-4` next to labels.
- Colors: secondary text now uses `text-muted-foreground` instead of opacity utilities; links use `text-purple-600 dark:text-purple-300` for dark-mode contrast; cards use a translucent purple surface (`bg-purple-50/70`, `dark:bg-purple-900/30`) with purple borders. Theme toggle uses backdrop blur + border token.
- Spacing: `Container` now handles width + horizontal gutters only; each section applies the same vertical margin (`my-5 sm:my-6`) and cards share the same internal padding.

## Fonts

- `next/font/google` → `@fontsource/fira-sans` (self-hosted, no runtime Google Fonts request).
- Only the **latin** subset and weights actually used (400, 500, 600, 700) are imported in `Layout.astro` (`@fontsource/fira-sans/latin-*.css`). This cut the font asset set from ~120 files / 2.5 MB to 8 files (~256 KB total `_astro/` output).
- Original used non-italic only; italic styles are synthesized by the browser as before.

## Images & icons

- `next/image` → `astro:assets` `<Image>` for `briefcase.png` and `edu-uni.png` (moved to `src/assets/`). They are rendered at 32px tall inside `.icon-tile` with `densities={[1, 2]}`, producing small 1x/2x WebP variants (~1–2 KB each) instead of 576px originals.
- Skill icons stay in `public/icons/` and are rendered as external lazy-loaded `<img class="h-8 w-auto">` inside `.icon-tile`. Inlining all SVGs was rejected because it bloated the HTML to ~84 KB raw (djangorest alone is 28 KB). The unused `flask.svg` was removed, leaving the 15 used icons.
- `lucide-react` icons are inlined as small Astro components in `src/components/icons/` using lucide SVG paths.

## Certifications (new feature)

- New `Certifications.astro` section on the home page (between Previous Experience and Skills), rendered from `src/data/certifications.ts`.
- Lists only obtained certifications (no status field). Entry shape: `title`, `issuer`, optional `issued` date, optional `credentialUrl` — when `credentialUrl` is set, a "View certificate" link is shown on the right.
- Currently seeded with AWS Certified Cloud Practitioner. Update the data file to add more certifications, dates, or certificate links.

## Env vars

- `NEXT_PUBLIC_SITEURL` → `PUBLIC_SITE_URL`
- `NEXT_PUBLIC_RESUME_LINK` → `PUBLIC_RESUME_LINK`
- `.env.example` documents both; code has fallbacks so the site builds without an `.env`.

## Deliberately omitted / changed

- **Blog** — postponed by request. The docs keep the mapping and plan for when it resumes (MDX content collection, TSX posts converted to MDX).
- **RSS** — not required.
- **Dynamic OG image route** — the Next route (`src/og/route.tsx`) was not reachable (outside `src/app`) and is unnecessary without the blog; metadata now includes title/description/OpenGraph basics.
- **Projects section** — was commented out in the Next home page; omitted rather than ported dead code.
- **`error.tsx`** — a React client error boundary has no role in a static Astro build. `404.astro` covers not-found.
- **Unused shadcn primitives** (`src/components/ui/*`) and `cn` util — not ported to keep the port lean.
- **Sitemap** — kept; `@astrojs/sitemap` generates it from the configured `site` and routes.
