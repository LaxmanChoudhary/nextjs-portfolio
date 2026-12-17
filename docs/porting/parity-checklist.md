# Parity Checklist

## Build & tooling

- [x] `npm install` works from the repo root (dependencies and `node_modules` stay local/ignored).
- [x] `npx astro check` passes with 0 errors/warnings.
- [x] `npm run build` succeeds with static output in `dist/`.
- [x] `dist/index.html`, `dist/404.html`, `dist/sitemap-index.xml` generated.

## Home page

- [x] Header: greeting and PwC link (opens in new tab).
- [x] Previously section: TCS + education text, images, resume link (env override + placeholder fallback), purple background light/dark.
- [x] Skills section: 3 languages, 5 frameworks, 7 tools, icons at 36px height with labels/titles.
- [x] About section: three Q&A blocks with original copy, purple background light/dark.
- [x] Certifications section: AWS Certified Cloud Practitioner shown; optional date/certificate link render only when provided.
- [x] Footer: "Thanks for stopping by!".
- [x] No scroll/horizontal overflow regressions from the layout container width (`lg:w-[60%]`).

## Theme

- [ ] Toggle switches light ↔ dark and updates background, text, purple panels.
- [ ] Choice persists across reloads and is applied before paint (no light flash).
- [ ] Default is light when no stored preference.

## Styling & assets

- [x] Tailwind utilities compile (including `dark:` variant with class strategy) and shared `.surface`/label/text component classes exist in built CSS.
- [x] Fira Sans loaded and applied globally (latin subset, 4 weights only; 8 font files emitted).
- [x] Images optimized and served from `/_astro/` as 1x/2x WebP with `srcset`.
- [x] Favicon served from `/favicon.ico`.
- [x] Skill SVGs served from `/icons/*.svg` as lazy-loaded `<img>` inside uniform `.icon-tile` tiles.
- [x] All content sections use consistent surface card, padding, section labels, and text scale.

## Metadata & routes

- [x] `<title>` and meta description match the original.
- [x] 404 page renders at `/404.html`.
- [x] Sitemap generated for `/`.
- [x] Canonical URL uses `PUBLIC_SITE_URL` when configured.

## Manual verification before cutover

- [ ] Run `npm run dev` and compare side-by-side with the Next app on desktop and mobile widths.
- [ ] Verify external links: PwC, resume, GitHub (if/when projects section returns).
- [ ] Run Lighthouse on the built site.
- [ ] Confirm deploy environment sets `PUBLIC_SITE_URL` (and `PUBLIC_RESUME_LINK` if different from placeholder).
