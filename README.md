# Nova Havens — novahavens.com

The public website for **Nova Havens Temporary Housing**, a furnished temporary
housing company headquartered in Nashville, Tennessee, serving the 48
contiguous US states. The site is a statically generated Next.js application:
every page is rendered to HTML at build time, served from a CDN, and hydrated
only where a component needs interactivity. A weekly n8n automation drafts blog
posts that go live when a pull request is merged.

- Production: https://novahavens.com (canonical host has **no** `www`)
- Framework: Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4
- Hosting: Vercel; every PR gets a preview deployment — see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- Repo: `Novahavens/Nova-Havens-new` (pnpm monorepo, one deployable app in `apps/web`)

## Contents

1. [Start here (for agents and new contributors)](#start-here-for-agents-and-new-contributors)
2. [Rules that are easy to get wrong](#rules-that-are-easy-to-get-wrong)
3. [Documentation index](#documentation-index)
4. [Quick start](#quick-start)
5. [Environment variables](#environment-variables)
6. [Repository structure](#repository-structure)
7. [Site map](#site-map)
8. [How the site works](#how-the-site-works)
9. [Common edits](#common-edits)
10. [Growing the content](#growing-the-content)
11. [Blog system](#blog-system)
12. [Automation (n8n)](#automation-n8n)
13. [CI/CD and workflows](#cicd-and-workflows)
14. [Scripts](#scripts)
15. [Git and pull request workflow](#git-and-pull-request-workflow)
16. [Agent tooling: skills, memory, handoff](#agent-tooling-skills-memory-handoff)
17. [Current status and open items](#current-status-and-open-items)
18. [Deploying](#deploying)
19. [Migration notes](#migration-notes-from-the-previous-codebase)

## Start here (for agents and new contributors)

Read in this order, then you can pick up any task:

1. **This README** — layout, commands, rules.
2. **`AGENTS.md` / `CLAUDE.md`** (root) — auto-maintained "Session Learnings" from the last handoff: implicit rules and key decisions. `apps/web/AGENTS.md` adds the Next.js warning (below).
3. **`.handoff/handoff.md`** — the most recent session snapshot: what was done, what is open, what already failed. Resume from here.
4. **The doc for your task** — see the [documentation index](#documentation-index).

**Next.js 16 is not the Next.js you know.** APIs and conventions have changed.
Before writing Next.js code, read the relevant guide in
`apps/web/node_modules/next/dist/docs/` (it is a monorepo, so the package may not
be visible from the repo root). `typedRoutes` is enabled, so links must be
valid routes.

**Common tasks, and where to start**

| Task                              | Start with                                                                                                                    |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Change a company fact (phone, HQ) | `apps/web/src/config/site.ts`; list of every published fact in [docs/COMPANY.md](docs/COMPANY.md)                             |
| Edit the team page                | `apps/web/src/content/team.ts` (fallback roster; the live roster is synced from a Google Form)                                |
| Write or edit a blog post         | `.claude/skills/nova-havens-blog/SKILL.md`, then `apps/web/content/posts/README.md`                                           |
| Change blog rendering or SEO      | `apps/web/src/app/blog/`, `src/lib/seo.ts`, `src/lib/post-meta.ts`; audit in [docs/BLOG-SEO-AUDIT.md](docs/BLOG-SEO-AUDIT.md) |
| Change the blog validator rules   | `apps/web/src/lib/post-validator.ts` (copied verbatim into an n8n node — see [Automation](#automation-n8n))                   |
| Add a page                        | `apps/web/src/app/<route>/page.tsx` and register it in `apps/web/src/config/routes.ts`                                        |
| Change colours or spacing         | `apps/web/design/tokens.json` → `src/styles/tokens.css` (a lint rule blocks hardcoded colours)                                |
| Operate the blog automation       | [docs/BLOGGING.md](docs/BLOGGING.md) and `automation/blog/n8n/`                                                               |
| SEO, Search Console, indexing     | [docs/SEO.md](docs/SEO.md)                                                                                                    |

## Rules that are easy to get wrong

- **`SITE_URL` is `https://novahavens.com`** (no `www`). Never hardcode the `www` host in code, workflows or posts.
- **Blog posts are published by merging.** There is no draft state; the PR is the review step. Never merge a post PR yourself unless asked, and never write posts that skip William's approval flow.
- **Blog content rules** (enforced by the validator, CI blocks merges): Markdown subset only; every H2 is a question; closing `## Frequently Asked Questions`; no insurance-coverage statements; no property or network counts; no placement-speed claims; only these URL domains: novahavens.com, weather.gov, fema.gov, census.gov, hud.gov, ready.gov, redcross.org.
- **Reader focus:** the site is written for displaced families and property owners, not insurance carriers or adjusters.
- **No individual phone numbers or emails on the team page.** Profile answers are the members' own words — use them exactly as written.
- **Do not hardcode colours.** Use design tokens; lint enforces it.
- **n8n JSON in the repo is not the live workflow.** Editing `automation/blog/n8n/*.json` changes nothing until someone re-imports it in n8n. See [Automation](#automation-n8n).
- **Do not weaken the validator or skip tests to get CI green.**

## Documentation index

| Document                                                                                     | What it covers                                                                                                                        |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)                                                     | Deploying to Vercel (and Replit/Docker), environment variables, domains, the daily data sync                                          |
| [docs/SEO.md](docs/SEO.md)                                                                   | Google Search Console setup, the sitemap, submitting URLs for indexing, launching without losing traffic                              |
| [docs/CMS.md](docs/CMS.md)                                                                   | How content is modelled today and how to plug in a CMS later                                                                          |
| [docs/BLOGGING.md](docs/BLOGGING.md)                                                         | The weekly blog automation: William's Friday checklist, editing a post in the PR, operating n8n and the Google Sheet, troubleshooting |
| [docs/blog-automation/PLAN.md](docs/blog-automation/PLAN.md)                                 | Design of the blog automation                                                                                                         |
| [docs/blog-automation/EDITORIAL-GUIDELINES.md](docs/blog-automation/EDITORIAL-GUIDELINES.md) | The full editorial, SEO and GEO guide for posts                                                                                       |
| [docs/blog-automation/TOPIC-CLUSTERS.md](docs/blog-automation/TOPIC-CLUSTERS.md)             | Topic hubs, planned pillar posts, queued posts, internal-linking rules                                                                |
| [docs/BLOG-SEO-AUDIT.md](docs/BLOG-SEO-AUDIT.md)                                             | Blog SEO audit: rubric, score (54 → 84 of 100), and what remains                                                                      |
| [docs/BRAND.md](docs/BRAND.md)                                                               | Brand asset inventory, specs, voice, and the placeholders to replace                                                                  |
| [docs/COMPANY.md](docs/COMPANY.md)                                                           | Every company fact published on the site, and where it is defined in code                                                             |
| [docs/PRD-UX-AUDIT.md](docs/PRD-UX-AUDIT.md)                                                 | December 2026 UI/UX audit: findings, work packages, what is still open for the owner                                                  |
| [apps/web/content/posts/README.md](apps/web/content/posts/README.md)                         | Post front-matter field reference                                                                                                     |
| [automation/blog/examples/example-post.md](automation/blog/examples/example-post.md)         | A complete, validator-clean reference post                                                                                            |

## Quick start

Prerequisites: Node.js 22.12+ (`.nvmrc` pins it) and pnpm 10 (`corepack enable`
installs the pinned version automatically).

```bash
pnpm install          # install dependencies
pnpm dev              # http://localhost:3000 with hot reload
pnpm build            # production build (static HTML + assets)
pnpm start            # serve the production build locally
pnpm lint             # ESLint (Next.js rules + the design-token guard)
pnpm typecheck        # TypeScript
pnpm validate:posts   # check every Markdown blog post against the house rules
pnpm test:smoke       # Playwright tests against the production build
```

Before opening a PR run `pnpm lint`, `pnpm typecheck`, `pnpm validate:posts`
and, for anything touching pages, `pnpm build` and `pnpm test:smoke`. Blog-only
changes need only `pnpm validate:posts`.

## Environment variables

Copy `apps/web/.env.example` to `apps/web/.env.local`. Nothing is required to run locally.

| Variable                                                                     | Purpose                                                           |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                                       | Canonical site URL (leave as `https://novahavens.com`)            |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_SCRIPT_URL`               | Optional Umami analytics                                          |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`                                              | Optional GA4                                                      |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Search-engine ownership verification                              |
| `MONDAY_API_TOKEN`, `MONDAY_PROPERTY_BOARD_ID`                               | Server-side only: `sync:property-stats`                           |
| `NEXT_OUTPUT`, `TEAM_PHOTO_HOST`                                             | Deployment options (Docker/Replit standalone; remote team photos) |

## Repository structure

```
.
├── apps/web/                          The Next.js site (the only deployable)
│   ├── src/app/                       Routes (App Router). One folder per URL.
│   │   ├── layout.tsx                 Root layout: fonts, metadata defaults, header/footer, analytics
│   │   ├── page.tsx                   /                 Home
│   │   ├── about-us/, contact/, meet-the-team/, privacy-policy/, terms-of-service/
│   │   ├── blog/page.tsx              /blog             index with topic links and RSS link
│   │   ├── blog/[slug]/page.tsx       /blog/<slug>      post (TOC, related posts, byline, JSON-LD)
│   │   ├── blog/[slug]/opengraph-image.tsx              generated social card per post
│   │   ├── blog/category/[category]/  /blog/category/<c> topic hub pages (CollectionPage schema)
│   │   ├── blog/feed.xml/route.ts     /blog/feed.xml    RSS 2.0
│   │   ├── sitemap/page.tsx           /sitemap          human-readable site map
│   │   ├── llms.txt/route.ts, llms-txt/                 plain-text and readable AI index
│   │   ├── maps/                      US coverage SVG maps built from Census geometry
│   │   ├── sitemap.ts, robots.ts      /sitemap.xml, /robots.txt
│   │   └── not-found.tsx              branded 404
│   ├── src/components/                layout/ home/ blog/ team/ contact/ shared/ ui/
│   │   └── blog/post-body.tsx         Markdown-subset renderer; auto-links plain-text internal refs
│   ├── src/config/site.ts             ★ Single source of truth for company facts, URLs, brand
│   ├── src/config/routes.ts           Page registry → sitemap.xml, /sitemap, tests
│   ├── src/content/                   ★ Site content
│   │   ├── blog.ts, posts-md.ts       The 3 original posts + loader for content/posts/*.md
│   │   ├── categories.ts              Blog categories and the automation category map
│   │   ├── team.ts                    Fallback team roster (merged with synced data)
│   │   ├── faqs.ts, how-it-works.ts, ask-ai.ts, llms.ts
│   │   └── source.ts                  Content access layer — swap for a CMS here (docs/CMS.md)
│   ├── src/lib/                       seo.ts (metadata + JSON-LD), post-meta.ts (reading time, TOC, related posts),
│   │                                  post-validator.ts (blog rules), property-stats, team loader, us-map, analytics
│   ├── src/styles/                    globals.css (Tailwind) + tokens.css (design tokens)
│   ├── content/posts/                 Markdown blog posts (one file each) + README.md field reference
│   ├── data/                          Synced data: property-stats.json (team.json when synced)
│   ├── scripts/                       validate-posts.ts, post-validator.test.ts, sync-property-stats.ts, sync-team.mjs
│   ├── tests/                         smoke.spec.ts, a11y-basics.spec.ts, blog-seo.spec.ts (Playwright)
│   ├── public/                        Images, logos, favicon, og-image, brand/, IndexNow key file
│   ├── design/tokens.json             Design tokens (DTCG) — the source for tokens.css
│   └── next.config.ts                 Headers, redirects, images, React Compiler
├── automation/blog/                   Blog automation (n8n)
│   ├── n8n/                           daily-signal-collector, friday-synthesizer, error-alert, setup-run-once (JSON)
│   ├── prompts/                       brief-writer.md, post-writer.md (LLM prompts used by n8n)
│   ├── examples/example-post.md       Reference post
│   └── post.schema.json               Post front-matter schema
├── docs/                              Operations documentation (see the documentation index)
├── .github/workflows/                 ci.yml, sync-data.yml, indexnow.yml
├── .claude/skills/nova-havens-blog/   Project skill: how to write a post
├── .agents/                           skills/ (generic SEO/design skills) and memory/ (see Agent tooling)
├── .handoff/                          Latest session handoff (handoff.md / handoff.json, archive in handoffs/)
├── AGENTS.md, CLAUDE.md               Agent instructions + auto-maintained Session Learnings
└── .replit, replit.md                 Optional Replit preview/deploy configuration
```

★ = the two places most edits happen.

## Site map

Every public URL, as a visitor sees it. The same list drives
`/sitemap.xml` (for search engines), the human-readable `/sitemap` page, and
the smoke tests — all read `apps/web/src/config/routes.ts`, so adding a page
there updates all three.

```mermaid
flowchart TD
  H["/ Home"] --> A["/about-us"]
  H --> T["/meet-the-team"]
  H --> C["/contact"]
  H --> B["/blog"]
  B --> P["/blog/&lt;slug&gt; (every post)"]
  B --> K["/blog/category/&lt;topic&gt;"]
  B -. RSS .-> R["/blog/feed.xml"]
  H --> S["/sitemap (HTML site map)"]
  H --> L["/llms-txt (readable)"]
  H --> PP["/privacy-policy"]
  H --> TS["/terms-of-service"]
  H -. machine-readable .-> X["/sitemap.xml · /robots.txt · /llms.txt"]
  P -. og:image .-> O["/blog/&lt;slug&gt;/opengraph-image"]
  C -. external .-> J["Jotform: housing request · property submission · contact form"]
```

| URL                                        | Purpose                                                                                                        | Rendered from                                              |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `/`                                        | Home: hero, trust figures, coverage, amenities, showcase, partners, how it works, reviews, FAQ, emergency line | `app/page.tsx`                                             |
| `/about-us`                                | Company definition and facts, principles, FAQ                                                                  | `app/about-us/page.tsx`                                    |
| `/meet-the-team`                           | Team roster with profile dialogs, values                                                                       | `app/meet-the-team/page.tsx` + `data/team.json`            |
| `/contact`                                 | Phone lines, email, HQ, embedded contact form, intake CTAs                                                     | `app/contact/page.tsx`                                     |
| `/blog`                                    | Filterable article list with topic links                                                                       | `app/blog/page.tsx` + `content/blog.ts` + `content/posts/` |
| `/blog/<slug>`                             | Article: TOC, related posts, FAQ schema, social card                                                           | `app/blog/[slug]/page.tsx`                                 |
| `/blog/category/<topic>`                   | Topic hub listing posts in a category                                                                          | `app/blog/category/[category]/page.tsx`                    |
| `/blog/feed.xml`                           | RSS feed                                                                                                       | `app/blog/feed.xml/route.ts`                               |
| `/sitemap`                                 | Human-readable site map (this list)                                                                            | `app/sitemap/page.tsx` + `config/routes.ts`                |
| `/llms-txt`                                | Readable version of `/llms.txt`                                                                                | `app/llms-txt/page.tsx` + `content/llms.ts`                |
| `/privacy-policy`, `/terms-of-service`     | Legal drafts (banner until reviewed)                                                                           | `app/*/page.tsx`                                           |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Crawler and AI-assistant resources                                                                             | `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts` |

Old URLs from the previous build (`/<page>/index.html`, trailing slashes,
`www.`) 301/308-redirect to the canonical form. Anything else returns the
branded 404.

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

## Common edits

| I want to…                                                   | Edit                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Change a phone number, email, address, social link, form URL | `apps/web/src/config/site.ts`                                                                                                                                                                                                                                                 |
| Add or edit a blog post                                      | `apps/web/src/content/blog.ts` (follow the body conventions in the file header); the sitemap, OG image and `/blog` list update automatically. Add the slug to `content/llms.ts` if it should appear in `llms.txt`.                                                            |
| Edit the FAQ                                                 | `apps/web/src/content/faqs.ts` (feeds the page, the About page and FAQ schema)                                                                                                                                                                                                |
| Add a team member                                            | They submit the Google Form → next daily sync. For an immediate fallback, add to `apps/web/src/content/team.ts` (`role` and `profile` are optional; members without a profile render as a non-clickable card with an initials avatar). Roles live in `scripts/sync-team.mjs`. |
| Update "families assisted" / "days to place"                 | `PUBLIC_STATS` in `site.ts`                                                                                                                                                                                                                                                   |
| Replace the logo / favicon / social image                    | Drop files into `apps/web/public/brand` and `public/` (see `docs/BRAND.md`)                                                                                                                                                                                                   |
| Add a page                                                   | Create `apps/web/src/app/<route>/page.tsx`, export `metadata` via `pageMetadata()`, add it to `app/sitemap.ts` and (if navigational) `NAV_LINKS` in `site.ts`                                                                                                                 |

## Growing the content

### Programmatic blog and landing pages

"Programmatic" means generating many pages from structured data plus a
template instead of writing each one by hand — for example a page per state
or metro ("Temporary furnished housing in Phoenix, AZ for insurance claims")
or a page per claim type ("Housing after a house fire"). The building blocks
are already here; this is the recipe.

1. **Model the data.** Add a typed array in `apps/web/src/content/`, e.g.
   `markets.ts`:
   ```ts
   export interface Market {
     slug: string;
     city: string;
     state: string;
     stateCode: string;
     intro: string;
     faqs: Faq[];
   }
   export const MARKETS: Market[] = [/* one entry per city you can genuinely serve */];
   ```
   You can also derive candidates from `data/property-stats.json` (`byState`
   and `cities` give the states and metros with real inventory) — only
   publish pages for places with verified properties.
2. **Expose it through the content layer.** Add `getAllMarkets()` /
   `getMarketBySlug()` to `src/content/source.ts`. When a CMS arrives these
   become CMS queries; pages do not change.
3. **Add a dynamic route** at `apps/web/src/app/housing/[market]/page.tsx`:
   ```tsx
   export const dynamicParams = false; // unknown slugs 404
   export async function generateStaticParams() {
     // one static HTML file per market at build
     return (await getAllMarkets()).map((m) => ({ market: m.slug }));
   }
   export async function generateMetadata({ params }) {
     const m = await getMarketBySlug((await params).market);
     return pageMetadata({
       title: `Temporary Furnished Housing in ${m.city}, ${m.state}`,
       description: m.intro,
       path: `/housing/${m.slug}`,
     });
   }
   export default async function MarketPage({ params }) {
     /* template: H1, intro, local facts, FAQ, intake CTAs, JSON-LD via graph() */
   }
   ```
   Reuse `IntakeCta`, `FaqAccordion`, `JsonLd` and `faqPageSchema` so every
   generated page carries the same CTAs and structured data as the rest of
   the site. Add a `Service` + `areaServed` node per market in the JSON-LD.
4. **Register it everywhere once.** In `app/sitemap.ts` append the market
   URLs (same pattern as posts). Add an index page (`/housing`) that links to
   every market — programmatic pages must be reachable by internal links,
   not only from the sitemap. Add the index to `config/routes.ts`.
5. **Scale safely.** The site builds all pages at `next build`; a few hundred
   is fine. Past ~5k pages, keep `generateStaticParams` for the top pages and
   set `dynamicParams = true` so the long tail renders on first request and
   is cached (ISR). Past 50k URLs, split the sitemap with
   `generateSitemaps()`.
6. **Quality bar (this is what keeps programmatic pages from being treated
   as spam).** Every page must have content that is _specific to that
   entity_: real property counts from the data file, local FAQ answers,
   partner carriers active there, a human-written intro of 150+ words. Pages
   that would be identical except for the city name should not exist. Keep
   one canonical per page, never `noindex` published pages, and never state a
   property count other than the verified floored figure.

For **programmatic blog posts** (e.g. a weekly data post from Monday.com
figures, or AI-drafted articles): generate the `BlogPost` objects in a
script that writes into `content/blog.ts` (or the CMS), run it from a
GitHub Action like `sync-data.yml`, and keep a human in the loop on the pull
request. Posts must follow the body conventions in `content/blog.ts` —
opening summary callout, question-phrased H2s, and a closing
_Frequently Asked Questions_ section — because the FAQ schema, the social
card and the answer-engine optimisation below all depend on them.

### GEO and AEO: being the answer in Google AI Overviews, ChatGPT, Claude and Perplexity

- **AEO (Answer Engine Optimisation)** targets featured snippets, "People
  also ask", voice assistants and Google AI Overviews — surfaces that quote a
  single short answer.
- **GEO (Generative Engine Optimisation)** targets LLM-based assistants
  (ChatGPT, Claude, Perplexity, Gemini) that synthesise an answer and cite
  sources. They favour pages that state facts plainly, consistently and with
  a clear entity behind them.

What the site already does, and the rule to keep doing it:

| Technique                                                                                 | Where                                                                 | Keep in mind                                                                                             |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Every H2 on a blog post is a question; the first sentence under it answers it completely  | `content/blog.ts` conventions                                         | Write the direct answer first, then elaborate. 40–60 words is the snippet sweet spot.                    |
| `FAQPage` schema on home, about, blog index and every post                                | `lib/seo.ts` generates it from the FAQ data and the post FAQ sections | Never hand-write schema; add Q&As to the content files instead.                                          |
| `HowTo` schema for the placement process                                                  | `content/how-it-works.ts`                                             |                                                                                                          |
| One canonical, verbatim company definition used in JSON-LD, the About page and `llms.txt` | `COMPANY.definition` in `config/site.ts`                              | Entity consistency is what lets models attribute facts to Nova Havens. Change it in one place only.      |
| Single `LocalBusiness` entity with `sameAs` social links, phone, address, hours           | `lib/seo.ts`                                                          | Add `founded`, street address and any awards/certifications to `site.ts` as they are confirmed.          |
| `/llms.txt` + readable `/llms-txt`                                                        | `content/llms.ts`                                                     | Add each new article with a one-line _"Answers …"_ description.                                          |
| AI crawlers explicitly allowed (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, …)     | `app/robots.ts`                                                       | Removing them removes the site from those assistants' retrieval.                                         |
| "Ask an AI assistant about us" buttons with one canonical question                        | `content/ask-ai.ts`                                                   | Use the same buttons monthly to audit what assistants say and fix the source page if an answer is wrong. |
| Fast, fully server-rendered HTML                                                          | Static generation                                                     | LLM crawlers rarely execute JavaScript; everything important is in the HTML.                             |

How to extend it when writing new content:

1. **Lead with the answer.** Title or H2 as the question users ask
   ("How quickly can a displaced family move into a furnished home?"), then
   a one-paragraph direct answer, then detail. Add the Q&A to the page FAQ
   so it is also emitted as schema.
2. **Use the entity's name, not pronouns**, in key sentences ("Nova Havens
   coordinates…" rather than "We coordinate…"). Models extract subject-verb-
   object facts.
3. **Publish verifiable numbers with dates and sources** (the property count
   with its snapshot date, "531+ families in 2025"). Dated facts are cited;
   vague superlatives are not.
4. **Add `speakable` for voice** on pages with a short canonical answer:
   add `speakable: { '@type': 'SpeakableSpecification', cssSelector: ['[data-speakable]'] }`
   to the page's `WebPage` node in `lib/seo.ts` and put `data-speakable` on
   the answer paragraph.
5. **Keep definitions stable across surfaces.** If a fact changes (phone,
   coverage, figures), change `site.ts` — the pages, JSON-LD and `llms.txt`
   update together. Conflicting facts across pages is the fastest way to be
   dropped as a source.
6. **Earn mentions off-site.** Partner carrier pages, LinkedIn posts,
   industry directories and press that use the same company definition
   reinforce the entity. Link them in `SOCIAL`/`sameAs` where appropriate.
7. **Measure.** GSC → Performance → filter _Search appearance_ for rich
   results; Bing Webmaster for Copilot; and the monthly "Ask AI" audit above.
   Track `ask_ai_click` and `faq_expanded` events to see which questions
   people actually open.

The fuller playbook, including Search Console and launch steps, is in
[docs/SEO.md](docs/SEO.md).

## Blog system

Posts come from two places and are merged at build time:

- **Markdown files** in `apps/web/content/posts/<slug>.md` — the current system, with front matter (`slug`, `title`, `category`, `date`, `updated`, `excerpt`, `keywords`, `motif`, `cta`, `sources`). Field reference: `apps/web/content/posts/README.md`.
- **Three original posts** hard-coded in `apps/web/src/content/blog.ts` (legacy; do not add more there).

How a post reaches the site:

1. A draft is written by the n8n automation (weekly) or by hand (use the `nova-havens-blog` skill).
2. A draft PR on branch `blog/<year>-wNN` (or `blog/<slug>`) adds the `.md` files.
3. CI runs `pnpm validate:posts` (rules in `apps/web/src/lib/post-validator.ts`): structure, forbidden claims, allow-listed URLs, at least two valid internal references (`novahavens.com/blog/<slug>`, auto-linked by the renderer), and primary-keyword placement.
4. **Merging publishes** (Vercel deploys `main`). Then `.github/workflows/indexnow.yml` notifies Bing-based search; submit the URLs to Google Search Console by hand (Google does not use IndexNow).

Site features driven by posts: category hubs, RSS, related posts, table of contents (4+ H2s), `BlogPosting` JSON-LD with `dateModified`/`speakable`, `llms.txt` listing, and a `lastmod` in the sitemap from the `updated` field. Topic planning lives in `docs/blog-automation/TOPIC-CLUSTERS.md`.

## Automation (n8n)

| Workflow (file in `automation/blog/n8n/`) | Live n8n id        | What it does                                                                                                                               |
| ----------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `daily-signal-collector.json`             | `NGZCzdK4xZ8ISYhu` | Daily 07:00 UTC: collects signals (Google Trends, NWS, FEMA, Brave search, Google News RSS, optional Search Console) into the Google Sheet |
| `friday-synthesizer.json`                 | `HPSDXEavJe2zOFNp` | Friday: proposes 4 posts, emails William for approval; on approval writes posts and opens the draft PR                                     |
| `error-alert.json`                        | `IXnMBhGgS4nkS4gy` | Error workflow: emails on failures and degraded runs                                                                                       |
| `setup-run-once.json`                     | —                  | One-time seed of the Config tab                                                                                                            |

The Google Sheet id is `1vpVWf9-Nv_ZElTa_v1T5HGx4NH5POhg8lClYB6SDCw4`. Prompts are in `automation/blog/prompts/`.

Important caveats:

- **`friday-synthesizer.json` mirrors the live workflow** (exported 7 Dec 2026, including the 168-hour approval wait, which is set directly on the "Email William for approval (wait)" node). The richer, **untested** version with reminders at 24h and 72h, the low-signal gate and internal-link checks is `friday-synthesizer.proposed.json`. **Do not import the proposed file as is:** its "Validate posts" node uses `new URL()`, which the n8n code sandbox does not support, and it lacks the 30 Oct parse and allow-list fixes that are live. Port its changes onto the live workflow instead.
- **The other three JSON files are not verified against live.** `daily-signal-collector.json` (Google News fallback, degraded-run alert), `error-alert.json` and `setup-run-once.json` carry December 2026 edits that are **not deployed or tested**. Compare with the live workflow before importing.
- **Live n8n changes are made through the n8n MCP tools or the n8n editor**, not by merging a PR. After any live change, re-export the JSON into this folder.
- The validator `post-validator.ts` is embedded verbatim in an n8n Code node. When you change it, update the node too.
- Operating details, approval flow and troubleshooting: [docs/BLOGGING.md](docs/BLOGGING.md).

## CI/CD and workflows

| Workflow                          | Trigger                                    | What it does                                                                                       |
| --------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `.github/workflows/ci.yml`        | Every PR and push                          | `verify` job: install, lint, typecheck, validator tests, `validate:posts`, build, Playwright smoke |
| `.github/workflows/sync-data.yml` | Daily 06:00 UTC and manual                 | Refreshes property stats (Monday.com) and the team roster, commits changes, Vercel redeploys       |
| `.github/workflows/indexnow.yml`  | Push to `main` touching `content/posts/**` | Waits for the deploy, then submits new URLs to IndexNow (key file in `apps/web/public/`)           |

The merge gate is the **Vercel preview** being Ready plus a passing `verify`. `verify` has been flaky when `next/font` fetches Google Fonts in CI (self-hosting the fonts would fix it); if it fails only on that, confirm the local build passes and `main` is green before deciding.

## Scripts

| Command                                         | Purpose                                                                                                     |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `pnpm dev` / `build` / `start`                  | Develop, build, serve                                                                                       |
| `pnpm lint` / `typecheck`                       | Static checks (also run in CI)                                                                              |
| `pnpm validate:posts`                           | Validate every Markdown post (CI blocks merges on failure)                                                  |
| `pnpm --filter @nova-havens/web test:validator` | Unit tests for the post validator                                                                           |
| `pnpm test:smoke`                               | Playwright: routes render, metadata and JSON-LD present, a11y basics, blog SEO (links, TOC, RSS, hubs), 404 |
| `pnpm sync:property-stats`                      | Pull the verified property count from Monday.com into `data/property-stats.json` (needs `MONDAY_API_TOKEN`) |
| `pnpm sync:team`                                | Pull the team roster and photos from the Google Form sheet into `data/team.json` and `public/team/`         |
| `pnpm format` / `format:check`                  | Prettier                                                                                                    |

## Git and pull request workflow

- Work on a feature branch; never push straight to `main`. Branch names for automation: `claude/<topic>-<timestamp>`; for posts: `blog/<year>-wNN` or `blog/<slug>`.
- GitHub access is through `gh api` (REST) only. Open a **draft PR**, mark it ready via `POST repos/Novahavens/Nova-Havens-new/pulls/<n>/ccr/ready_for_review`, then **squash-merge** (`PUT .../pulls/<n>/merge -f merge_method=squash`). Merge only when asked.
- No force-push and no history rewrites. If a push is rejected, fetch and merge, or start a fresh branch.
- Commit messages and PR descriptions end with the attribution lines from the session's instructions.
- Do not commit `.handoff/.injected` (plugin marker) or any secret.

## Agent tooling: skills, memory, handoff

- **`.claude/skills/nova-havens-blog/`** — the project skill for writing posts (workflow, front matter, voice, hard rules, `scripts/new-post.sh`).
- **`.agents/skills/`** — generic skills (seo-audit, copywriting, frontend-design, web-design-guidelines, …).
- **`.handoff/`** — session handoffs written by the context-handoff plugin. `AGENTS.md` and `CLAUDE.md` carry an auto-managed "Session Learnings" block between `handoff:learnings` markers; do not hand-edit inside the markers.

## Current status and open items

As of the last handoff (December 2026):

- **Shipped:** UX/UI audit fixes, team page full names and updated titles (President / Founder, Senior National Account Manager, Account Manager, Property Coordinator, Operations Manager, Director of Housing Operations), privacy policy and terms, the four W48 blog posts, blog SEO overhaul (category hubs, RSS, related posts, TOC, schema, validator rules, IndexNow). Blog SEO score is 84/100 ([audit](docs/BLOG-SEO-AUDIT.md)).
- **Open — needs a person:**
  - Port the reminder loop and low-signal gate from `friday-synthesizer.proposed.json` onto the live workflow and test them (the 168-hour approval wait is already live). Re-check the other three workflows against live before importing.
  - Find why Brave signals stopped on Nov 15 (key or quota). Plan: HTTP Request node with status checks, Brave weekly not daily, Search Console as the primary signal (needs a Google OAuth credential with `webmasters.readonly`).
  - William's approval of the W50 briefs: a fresh Friday run was started on 7 Dec (execution 321272), so he should have a "Blog approval · 2026-W50" email, valid for 7 days. The W48 and W49 requests expired unanswered after 48 hours.
  - Confirm W43–W47 approval status; no posts from those weeks exist.
  - Confirm `llms.txt` claims ("over 60,000 verified properties", "within 24–48 hours") are still true; blog posts must not state them.
  - Team: Mel Smith, Dani Burdick and Naya Concepcion have no profile yet; questionnaires have not been sent (name spellings to confirm: Alishia/Alicia, Keti Barkalaia/Barcalia, Sam Sawi/Sawy, Dian Kühn/Dion).
- **Open — engineering:** self-host fonts to remove the CI font-fetch flake; pillar posts for the two topic hubs (need approval); Core Web Vitals and Search Console data.

## Deploying

Short version: push to `main`; Vercel builds and deploys. Preview deployments
are created for every pull request. Full instructions, environment variables,
domain setup and the data-sync schedule are in
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Before the first production cut-over
read [docs/SEO.md](docs/SEO.md) — it has the checklist for switching without
losing rankings.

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
