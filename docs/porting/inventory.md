# Port Inventory

Mapping from the original Next.js project (on `main`) to this Astro project. Additions that do not exist in Next.js are marked "New".

## Routes / pages

| Next.js source                                  | Astro target                                | Status    | Notes |
| ----------------------------------------------- | ------------------------------------------- | --------- | ----- |
| `src/app/layout.tsx` + `globals.css`            | `src/layouts/Layout.astro` + `src/styles/global.css` | Ported | Font, meta, theme bootstrap, CSS tokens. |
| `src/app/page.tsx`                              | `src/pages/index.astro` + section components | Ported   | Projects section was already commented out in Next and is not ported. |
| `src/app/not-found.tsx`                         | `src/pages/404.astro`                       | Ported    | Styled with existing Container/Link components. |
| `src/app/error.tsx`                             | —                                           | Not ported | Client error boundary; not applicable to a fully static site. |
| `src/app/sitemap.ts`                            | `@astrojs/sitemap` integration              | Ported    | Configured via `site` in `astro.config.mjs`. |
| `src/app/blog/*` (list, `[slug]`, 3 TSX posts, `static-typing.mdx`) | —                           | Deferred  | Blog port postponed; plan documented in `README.md`. |
| `src/og/route.tsx`                              | —                                           | Skipped   | Was outside `src/app` (not actually routed in Next); deferred with blog. |
| `src/rss/route.tsx`                             | —                                           | Skipped   | RSS not required. |

## Components

| Next.js source                                   | Astro target                                     | Status    | Notes |
| ------------------------------------------------ | ------------------------------------------------ | --------- | ----- |
| `src/components/shared/container.tsx`            | `src/components/shared/Container.astro`          | Ported    | Same layout classes; accepts `class` prop. |
| `src/components/shared/link.tsx`                 | `src/components/shared/Link.astro`               | Ported    | Plain `<a>` with purple styling; external links get `rel="noopener noreferrer"`. |
| Home sections in `src/app/page.tsx` (`Header`, `PreviousExperience`, `About`, `Footer`) | `src/components/section/{Header,PreviousExperience,About,Footer}.astro` | Ported | Markup/classes preserved. |
| `src/components/section/skills.tsx`              | `src/components/section/Skills.astro`            | Ported    | Icon data inlined in frontmatter. |
| — (new feature)                                  | `src/components/section/Certifications.astro` + `src/data/certifications.ts` + `icons/Award.astro` | New | Data-driven list of obtained certifications with optional date and certificate URL; AWS Certified Cloud Practitioner listed. |
| `lucide-react` icons (`Code2`, `HomeIcon`, `PencilRuler`, `User2Icon`) | `src/components/icons/Icon.astro` + `src/components/icons/*.astro` | Ported | Shared SVG wrapper; inline lucide paths, no React dependency. |
| `src/components/theme-provider.tsx` + `theme-toggle-btn.tsx` (next-themes/Radix, unused) | `src/components/ThemeToggle.astro` + inline script in `Layout.astro` | Replaced | New vanilla light/dark toggle, persisted in `localStorage`, default light. |
| `src/components/ui/*` (shadcn components)        | —                                                | Not ported | Unused except by the previously unmounted theme toggle. |
| `src/components/posts.tsx`, `mdx-renderer.tsx`   | —                                                | Deferred  | Blog-related. |

## Assets & config

| Next.js source                              | Astro target | Status | Notes |
| ------------------------------------------- | ------------ | ------ | ----- |
| `public/briefcase.png`, `public/edu-uni.png` | `src/assets/` | Ported + optimized | Served through `astro:assets` `<Image>` at 32px tall with `densities={[1, 2]}` (1x/2x WebP). |
| `public/icons/*.svg`                        | `public/icons/*.svg` | Ported | 15 used brand SVGs rendered as lazy-loaded `<img>` in `.icon-tile`; unused `flask.svg` dropped. |
| `src/app/favicon.ico`                       | `public/favicon.ico` | Ported | Linked from `Layout.astro`. |
| `next/font/google` Fira Sans (100–900)      | `@fontsource/fira-sans` | Ported + optimized | Self-hosted; latin subset only, weights 400/500/600/700 imported in `Layout.astro`. |
| `tailwind.config.ts`, `postcss.config.js`   | Tailwind v4 via `@tailwindcss/vite` + CSS-first config | Replaced | Used theme tokens moved into `@theme inline` in `global.css`; shared `.surface` / typography classes in `@layer components`; typography plugin removed until blog port. |
| `NEXT_PUBLIC_SITEURL`                       | `PUBLIC_SITE_URL` | Renamed | Read in `astro.config.mjs` for `site`/sitemap/canonical. |
| `NEXT_PUBLIC_RESUME_LINK` + `src/lib/constants.ts` | `PUBLIC_RESUME_LINK` + `src/lib/constants.ts` | Renamed | Fallback placeholder preserved. |
| `src/lib/utils.ts` (`cn`)                   | — | Not ported | Not needed without `clsx`/`tailwind-merge` usage. |
