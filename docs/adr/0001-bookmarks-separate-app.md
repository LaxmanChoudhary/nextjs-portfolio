# ADR 0001: Bookmarks Feature as a Separate App on a Subdomain

- **Status:** Accepted
- **Date:** 2026-12-17

## Context

The portfolio is being ported to Astro as a fully static site. A future capability is a bookmarks app on a subdomain of the portfolio domain: save links for reading/reference with a URL, description, optional title, and tags.

## Decision

Build the bookmarks app as a **separate project** (own directory/repo, own `package.json`, own deploy target) served on a subdomain, rather than adding it to the Astro portfolio.

If bookmarks turn out to be entirely static and hand-edited in files (no write UI/API, no auth), that can be revisited and folded into the portfolio as a content collection.

## Reasons

- **Different runtime model.** The portfolio is static HTML/CSS/JS with no server. A bookmarks app with create/edit/delete, tag filtering, optional auth, and persistent storage requires on-demand rendering (an Astro adapter or separate API) and a database. Mixing them forces SSR/dynamic coupling onto a static marketing site.
- **Independent deployments.** Bookmark changes should not rebuild/redeploy the portfolio, and portfolio content edits should not touch bookmark infrastructure.
- **Security blast radius.** Admin auth, sessions, and database credentials stay isolated from the public portfolio project.
- **Clear ownership and evolution.** The bookmarks app can choose its own adapter, DB (SQLite/Turso, Postgres/Supabase, etc.), and UI/API structure without constraining the portfolio.
- **Shared look, not shared runtime.** Both can use Astro + Tailwind and the same theme tokens/CSS variables. A small shared theme package can be extracted later only if visual drift becomes a problem.

## Consequences

- Two deployments and DNS records to manage (apex portfolio + subdomain bookmarks).
- Cross-linking between portfolio and bookmarks must use absolute URLs.
- Shared styling is duplicated initially or extracted later.
- The portfolio keeps its static build and stays deployable to any static host.
