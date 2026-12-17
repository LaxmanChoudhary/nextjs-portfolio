# Next.js → Astro Port

This branch (`astro-port`) is the Astro replacement for the Next.js app kept untouched on `main`. The original remains on `main` for reference until the port is verified and deployed.

## Status

| Area                        | Status                                              |
| --------------------------- | --------------------------------------------------- |
| Home page (all sections)    | Ported                                              |
| Certifications section      | Added (data-driven; AWS Cloud Practitioner)         |
| Theme toggle (light/dark)   | Added (vanilla JS + inline no-flash script)         |
| Fonts (Fira Sans)           | Ported (self-hosted via Fontsource)                 |
| Images / SVG icons          | Ported (`astro:assets` + `public/icons`)            |
| 404 page                    | Ported                                              |
| Sitemap                     | Ported (`@astrojs/sitemap`)                         |
| Blog (list, posts, MDX)     | **Deferred** — see "Future work"                    |
| RSS feed                    | Not required (skipped)                              |
| Dynamic OG image route      | Not required for now (skipped with blog)            |
| Unused shadcn UI components | Not ported (not rendered in Next app)               |

## Directory map

```
repo root (astro-port branch)
  README.md                 # agent-friendly overview, commands, conventions
  docs/                     # documentation (this folder)
  astro.config.mjs          # site URL, sitemap, Tailwind Vite plugin
  .env.example              # PUBLIC_SITE_URL, PUBLIC_RESUME_LINK
  public/
    favicon.ico
    icons/*.svg             # skill icons
  src/
    assets/                 # briefcase.png, edu-uni.png (optimized by astro:assets)
    components/
      icons/                # shared Icon.astro + inline lucide icons (Award, Code2, Home, PencilRuler, User2)
      section/              # Header, PreviousExperience, Certifications, Skills, About, Footer
      shared/               # Container, Link
      ThemeToggle.astro
    data/certifications.ts  # certifications list (title, issuer, optional date/link)
    layouts/Layout.astro    # html shell, meta, fonts, theme bootstrapping
    lib/constants.ts        # PLACEHOLDER_RESUME_LINK
    pages/
      index.astro
      404.astro
    styles/global.css       # Tailwind v4 + theme tokens + dark variant
```

## Running

```bash
# from repo root
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
npx astro check   # type/diagnostics check
```

Copy `.env.example` to `.env` and set `PUBLIC_SITE_URL` / `PUBLIC_RESUME_LINK` as needed. Both have safe fallbacks (`http://localhost:4321` for the site, the existing resume link for the resume).

## How the port was done

1. Scaffolded a fresh Astro project with its own `package.json` and `node_modules` (developed in a sibling folder, then moved to this branch's repo root).
2. Ported the global layout: Fira Sans via `@fontsource/fira-sans`, CSS variables/prose styles and Tailwind v4 theme tokens in `src/styles/global.css`, plus a class-based `dark` variant and a small theme toggle.
3. Converted each home-page section to `.astro` components, replacing `next/link` with `<a>`-based `Link.astro`, `next/image` with `astro:assets` `<Image>`, and `lucide-react` icons with inline SVGs.
4. Moved env vars from `NEXT_PUBLIC_*` to Astro public env (`PUBLIC_*`).
5. Added `@astrojs/sitemap` and a `404.astro`, and documented intentionally omitted items.

See [`inventory.md`](./inventory.md) for the file-by-file mapping, [`decisions.md`](./decisions.md) for choices and deferrals, [`parity-checklist.md`](./parity-checklist.md) for verification, and [`deployment.md`](./deployment.md) for deployment and subdomain notes.

## Future work

- **Blog**: port `src/app/blog` from `main` using an Astro content collection (`src/content.config.ts` + `glob` loader over `src/content/blog/*.mdx`), converting the three TSX posts (`latex-to-pdf`, `snipeteer`, `work-at-tcs`) to MDX so all posts share one collection. Add `@astrojs/mdx`, `@tailwindcss/typography`, `rehype-slug`, `rehype-autolink-headings`, and optional build-time OG images. The original `getBlogPosts`/`formatDate` helpers live in `src/app/blog/utils.ts` on `main`.
- **RSS**: intentionally skipped per current requirements; can be added later with `@astrojs/rss`.
- **Bookmarks subdomain app**: to be built as a separate project, not inside this one. See [`../adr/0001-bookmarks-separate-app.md`](../adr/0001-bookmarks-separate-app.md).
