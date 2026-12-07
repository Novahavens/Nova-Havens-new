# Architecture

How the Nova Havens site is built: rendering, data flow, SEO, analytics, design tokens and accessibility conventions. For setup and commands, see the [README](../README.md).

## How the site works

### Rendering model

Everything is **static** (`next build` emits HTML for every route). There are
no server-side requests at page-view time, no database, and no API the browser
depends on. That gives the fastest possible first paint, trivially cacheable
pages, and nothing to go down at 2 a.m. when a family needs the phone number.

Components are **React Server Components** by default and ship zero
JavaScript. Only these pieces are client components ("islands"):

| Island                                                    | Why it needs JS                                       |
| --------------------------------------------------------- | ----------------------------------------------------- |
| `layout/navbar.tsx`                                       | Mobile menu sheet, active-link highlight              |
| `home/showcase-carousel.tsx`, `home/reviews-carousel.tsx` | Autoplay, swipe, embla                                |
| `home/how-it-works-tabs.tsx`                              | Radix tabs                                            |
| `shared/faq-accordion.tsx`                                | Native `<details>`; JS only fires the analytics event |
| `blog/blog-list.tsx`                                      | Category filter                                       |
| `team/team-grid.tsx` + `team-member-modal.tsx`            | Scroll reveal, focus-trapped dialog                   |
| `contact/contact-form-embed.tsx`                          | Iframe load/timeout handling                          |
| `shared/tracked-link.tsx`                                 | Click analytics on external links                     |

The React Compiler (`reactCompiler: true`) auto-memoises those islands.

### Data flow

```
src/config/site.ts ───────────────► every page, JSON-LD, llms.txt, sitemap
src/content/*.ts ──► source.ts ───► blog pages, FAQ, team fallback, llms.txt
data/property-stats.json ─────────► lib/property-stats.ts ──► home + contact figures
                                 └► lib/us-map.ts ──► /maps/coverage-*.svg (state shading + metro pins)
data/team.json (optional) ────────► lib/team.ts (merged over content/team.ts) ──► team page
```

`data/*.json` is refreshed by `scripts/` on a daily schedule
(`.github/workflows/sync-data.yml`). A change is committed to `main`, which
triggers a new deployment. The site therefore never fetches live data in the
browser, yet the figures stay current.

### SEO layer

- `src/lib/seo.ts` builds per-page `Metadata` (title, description, canonical,
  Open Graph, Twitter) and the JSON-LD graph. One `LocalBusiness` entity
  (`https://novahavens.com/#organization`) and one `WebSite` node are
  referenced from every page.
- `app/sitemap.ts`, the `/sitemap` page, `app/robots.ts` and `app/llms.txt/route.ts`
  are generated from the same registry and content, so they can never
  disagree with the pages.
- `app/blog/[slug]/opengraph-image.tsx` renders a branded 1200×630 social
  card for each post at build time using `next/og`.
- Fonts are self-hosted via `next/font` (no third-party request, no layout
  shift); images go through `next/image` (AVIF/WebP, correctly sized).
- `next.config.ts` adds security headers and 301 redirects for the old
  `/index.html` style URLs from the previous Vite build.

### Analytics

`src/lib/analytics.ts` exposes `trackEvent(name, data)` and forwards to
whichever trackers are configured (Umami, Google Analytics 4, Vercel Web
Analytics). The event taxonomy is documented in that file; keep names stable.

### Design tokens

`src/styles/tokens.css` defines the palette as CSS variables (dark mode is the
brand; light mode is kept as an accessible counterpart). There is exactly one
gold, `--primary` (`#D4A24C`). ESLint fails the build if a raw hex colour
appears in a component — use `bg-primary`, `text-foreground`, etc.

### Accessibility and interaction conventions

Set by the December 2026 UX audit (see `docs/PRD-UX-AUDIT.md`):

- **Focus:** a global `:focus-visible` ring (2px `--ring`, 2px offset) lives in `src/styles/globals.css`. Do not add `outline-none` without a replacement ring.
- **Touch targets:** interactive elements are at least 44px on touch. `Button` sizes (`default`, `lg`, `icon`) use `min-h-11 md:min-h-9`/`md:min-h-10` style classes; `IntakeCta` takes `sm | md | lg`.
- **Mobile header:** a tap-to-call icon (`data-testid="link-mobile-call"`) sits beside the menu trigger below `lg`.
- **Cards with one primary link** (blog list) use a stretched link (`after:absolute after:inset-0`); secondary actions need `relative z-10`.
- **Noindex pages:** list the path in `NOINDEX_PATHS` (`src/lib/seo.ts`); `app/sitemap.ts` excludes it automatically. The list is currently empty; the Privacy Policy and Terms are published and dated (December 4, 2026) — update the date constant in each page when the text changes.
- **Tests:** `tests/a11y-basics.spec.ts` checks h1 count, landmarks, skip link, alt text and horizontal overflow at 390px and 1440px on every main route. Run with `pnpm build` then `pnpm exec playwright test --trace off`.

## Migration notes (from the previous codebase)

The site was previously a Vite/React single-page app with a post-build
prerender step, an Express API, a separate design-system preview app and a
Replit-specific object-storage integration. This refactor replaces all of
that with one Next.js app:

- **Prerender + crawler HTML duplicates are gone.** Server rendering makes the
  hand-maintained `routeContent.ts` crawler copy unnecessary; there is now one
  source for what users and crawlers see.
- **Express API removed.** The only routes it served were the team roster
  (now a build-time file) and a `/api/contact` endpoint nothing on the site
  called (the Contact page embeds Jotform). The Postgres schema package went
  with it. If a native form is needed later, add a Route Handler in
  `apps/web/src/app/api/` — see docs/CMS.md for the recommended data store.
- **Design-system package folded in.** The four primitives the site actually
  uses live in `src/components/ui`; tokens live in `design/tokens.json` and
  `src/styles/tokens.css`.
- **Static OG images replaced** by generated ones (`opengraph-image.tsx`).
- **Replit object storage replaced** by files in the repo refreshed by a
  scheduled GitHub Action, so the site deploys anywhere.
- Umami analytics (injected by Replit) is now opt-in through env vars, with
  Vercel Analytics and GA4 as alternatives.
