# Deployment Notes

## Build

```bash
# from repo root (astro-port branch)
npm ci
npm run build
```

Output is a fully static site in `dist/` — deploy to any static host (Cloudflare Pages, Netlify, Vercel, GitHub Pages, S3/CloudFront, etc.).

## Environment

| Variable             | Required | Default | Purpose |
| -------------------- | -------- | ------- | ------- |
| `PUBLIC_SITE_URL`    | Production: yes | `http://localhost:4321` | Absolute site origin used for `site`, sitemap, canonical URLs. |
| `PUBLIC_RESUME_LINK` | No       | Existing Google Drive placeholder | Resume link in the "Previously" section. |

Set these in the host's build environment (and locally in `.env` if needed).

## Domain / subdomain plan

- The portfolio is fronted by the apex/`www` domain.
- Future bookmarks app goes on its own subdomain (e.g. `bookmarks.example.com`) as a separate deploy target and project — see [`../adr/0001-bookmarks-separate-app.md`](../adr/0001-bookmarks-separate-app.md). DNS: add a CNAME/A record per host; no shared server or runtime between the two apps.
- If both end up on the same host (e.g. Cloudflare Pages or Vercel), they are still separate projects with separate builds and environment variables.

## Future blog additions (when resumed)

- Add `@astrojs/mdx`, create `src/content.config.ts` with the `blog` collection and `src/content/blog/` content.
- Routes: `src/pages/blog/index.astro` and `src/pages/blog/[slug].astro`.
- Sitemap will pick up new routes automatically.
