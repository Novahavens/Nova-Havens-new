# Nova Havens

[![CI](https://github.com/Novahavens/Nova-Havens-new/actions/workflows/ci.yml/badge.svg)](https://github.com/Novahavens/Nova-Havens-new/actions/workflows/ci.yml)

The website for Nova Havens Temporary Housing, at [novahavens.com](https://novahavens.com). Nova Havens coordinates furnished temporary housing for families displaced by fire, water, mold or a natural disaster, across the 48 contiguous US states.

The site is a statically generated Next.js app. Every page is rendered to HTML at build time and served from a CDN. Blog posts are Markdown files, and a post goes live when its pull request merges.

|                 |                                                                |
| --------------- | -------------------------------------------------------------- |
| Framework       | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 |
| Package manager | pnpm 10, Node.js 22.12 or later                                |
| Hosting         | Vercel. Every pull request gets a preview deployment.          |
| Tests           | Playwright, plus a Markdown post validator                     |
| Automation      | n8n drafts four blog posts a week for approval                 |

## Contents

- [Quick start](#quick-start)
- [Project layout](#project-layout)
- [Common changes](#common-changes)
- [Rules that are easy to get wrong](#rules-that-are-easy-to-get-wrong)
- [Blog](#blog)
- [Automation](#automation)
- [Continuous integration](#continuous-integration)
- [Commands](#commands)
- [Environment variables](#environment-variables)
- [Contributing](#contributing)
- [For AI agents](#for-ai-agents)
- [Documentation](#documentation)
- [Status](#status)
- [License](#license)

## Quick start

You need Node.js 22.12 or later and pnpm 10. Run `corepack enable` to get the pinned pnpm version.

```bash
git clone https://github.com/Novahavens/Nova-Havens-new.git
cd Nova-Havens-new
pnpm install
pnpm dev
```

Open http://localhost:3000. The site runs with no environment variables set.

Before you open a pull request, run the checks that CI runs:

```bash
pnpm lint
pnpm typecheck
pnpm validate:posts
pnpm build
pnpm test:smoke
```

A change that only touches blog posts needs `pnpm validate:posts` alone.

## Project layout

```
.
├── apps/web/                      The Next.js site, the only deployable
│   ├── src/app/                   Routes. One folder per URL.
│   ├── src/components/            layout, home, blog, team, contact, shared, ui
│   ├── src/config/site.ts         Company facts, URLs and brand values
│   ├── src/config/routes.ts       Page registry for the sitemap and tests
│   ├── src/content/               Page content: team, FAQs, legacy posts, llms.txt
│   ├── src/lib/                   SEO, post validator, post metadata, maps, analytics
│   ├── src/styles/                Tailwind entry and design tokens
│   ├── content/posts/             Blog posts, one Markdown file each
│   ├── data/                      Data written by the sync scripts
│   ├── scripts/                   Post validator and data sync scripts
│   ├── tests/                     Playwright specs
│   ├── public/                    Images, logos, favicon, IndexNow key file
│   └── design/tokens.json         Design tokens, the source for tokens.css
├── automation/blog/               n8n workflow exports, prompts, post schema
├── docs/                          Guides for deployment, SEO, blogging and brand
├── .github/workflows/             CI, daily data sync, IndexNow
├── .claude/skills/                Project skills for AI agents
├── .agents/skills/                Shared skills, including unslop
└── .handoff/                      Notes from the latest working session
```

A list of every public URL is at [novahavens.com/sitemap](https://novahavens.com/sitemap). The same list is in `apps/web/src/config/routes.ts`.

## Common changes

| To change                                  | Edit                                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------------ |
| A phone number, email, address or form URL | `apps/web/src/config/site.ts`                                                        |
| The FAQ                                    | `apps/web/src/content/faqs.ts`. It feeds the pages and the FAQ schema.               |
| A team member                              | `apps/web/src/content/team.ts`. The daily sync also reads the team Google Form.      |
| The values block on the team page          | `apps/web/src/components/team/give-values.tsx`                                       |
| A blog post                                | A Markdown file in `apps/web/content/posts/`. See [Blog](#blog).                     |
| Colors or spacing                          | `apps/web/design/tokens.json`, then `src/styles/tokens.css`                          |
| The logo, favicon or social image          | Files in `apps/web/public/`. See [docs/BRAND.md](docs/BRAND.md).                     |
| Add a page                                 | Create `apps/web/src/app/<route>/page.tsx` and register it in `src/config/routes.ts` |

Every company fact published on the site is listed in [docs/COMPANY.md](docs/COMPANY.md) with the file that defines it.

## Rules that are easy to get wrong

- The site URL is `https://novahavens.com`, with no `www`. Do not hardcode the `www` host.
- Merging a post publishes it. There is no draft state, so the pull request is the review step.
- Blog posts must not state what an insurance policy covers, how many properties are in the network, or how fast a placement happens. The validator blocks these.
- Posts may link only to novahavens.com, weather.gov, fema.gov, census.gov, hud.gov, ready.gov and redcross.org.
- The site is written for displaced families and property owners. It is not written for insurance carriers or adjusters.
- Team profile answers are the members' own words. Do not edit them, and do not publish personal phone numbers or emails.
- Use design tokens for color. A lint rule rejects hardcoded colors.
- Next.js 16 changed APIs and conventions. Read the guide in `apps/web/node_modules/next/dist/docs/` before you write Next.js code.
- Do not weaken the post validator or skip a test to make CI pass.

## Blog

A post is one Markdown file at `apps/web/content/posts/<slug>.md`. Three older posts are defined in `apps/web/src/content/blog.ts`. Do not add posts there.

A post reaches the site in four steps:

1. The n8n automation drafts it, or a person writes it by hand.
2. A draft pull request adds the file on a branch named `blog/<year>-wNN` or `blog/<slug>`.
3. CI runs `pnpm validate:posts`. The rules are in `apps/web/src/lib/post-validator.ts`.
4. The pull request merges, Vercel deploys, and the IndexNow workflow notifies Bing. Submit the URL to Google Search Console by hand.

The front matter fields are documented in [apps/web/content/posts/README.md](apps/web/content/posts/README.md). The writing rules are in [docs/blog-automation/EDITORIAL-GUIDELINES.md](docs/blog-automation/EDITORIAL-GUIDELINES.md). A reference post is at [automation/blog/examples/example-post.md](automation/blog/examples/example-post.md).

## Automation

Four n8n workflows run the weekly blog process. Their exports are in `automation/blog/n8n/`.

| File                          | Runs                 | Does                                                                                                            |
| ----------------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------- |
| `daily-signal-collector.json` | Daily at 07:00 UTC   | Collects signals from Google Trends, the National Weather Service, FEMA and news search into a Google Sheet     |
| `friday-synthesizer.json`     | Fridays at 09:00 UTC | Proposes four posts and emails the approver. After approval it writes the posts and opens a draft pull request. |
| `error-alert.json`            | On failure           | Emails the operator                                                                                             |
| `setup-run-once.json`         | By hand              | Creates the Google Sheet and its config rows                                                                    |

Three facts about these files:

- `friday-synthesizer.json` matches the live workflow as of 7 December 2026. The approval email waits 168 hours.
- `friday-synthesizer.proposed.json` is an untested variant with reminders and a low-signal check. Do not import it. Its "Validate posts" node calls `new URL()`, which the n8n code sandbox does not support.
- The other three files have edits that are not deployed. Compare each with the live workflow before you import it.

Merging a pull request does not change a live workflow. Change the workflow in n8n, then export it into this folder. The runbook is [docs/BLOGGING.md](docs/BLOGGING.md).

## Continuous integration

| Workflow        | Runs on                              | Does                                                                       |
| --------------- | ------------------------------------ | -------------------------------------------------------------------------- |
| `ci.yml`        | Every pull request and push          | Lint, typecheck, validator tests, post validation, build, Playwright tests |
| `sync-data.yml` | Daily at 06:00 UTC                   | Refreshes the property count and the team roster, then commits the result  |
| `indexnow.yml`  | A push to `main` that changes a post | Submits the new URLs to IndexNow                                           |

A pull request can merge when the `verify` job passes and the Vercel preview is ready. The `verify` job sometimes fails while `next/font` fetches Google Fonts. If that is the only failure, re-run the job once.

## Commands

Run these from the repository root.

| Command                    | Does                                                                |
| -------------------------- | ------------------------------------------------------------------- |
| `pnpm dev`                 | Starts the dev server on port 3000                                  |
| `pnpm build`               | Builds the production site                                          |
| `pnpm start`               | Serves the production build                                         |
| `pnpm lint`                | Runs ESLint                                                         |
| `pnpm typecheck`           | Runs the TypeScript compiler                                        |
| `pnpm validate:posts`      | Checks every Markdown post against the post rules                   |
| `pnpm test:smoke`          | Runs the Playwright tests against the production build              |
| `pnpm sync:property-stats` | Pulls the property count from Monday.com. Needs `MONDAY_API_TOKEN`. |
| `pnpm sync:team`           | Pulls the team roster from the Google Form sheet                    |
| `pnpm format`              | Formats the repository with Prettier                                |

## Environment variables

Copy `apps/web/.env.example` to `apps/web/.env.local`. All of them are optional for local work.

| Variable                                                                     | Purpose                                                       |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                                       | The canonical site URL. Leave it as `https://novahavens.com`. |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_SCRIPT_URL`               | Umami analytics                                               |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`                                              | Google Analytics 4                                            |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Search engine ownership checks                                |
| `MONDAY_API_TOKEN`, `MONDAY_PROPERTY_BOARD_ID`                               | The property count sync. Server side only.                    |
| `NEXT_OUTPUT`, `TEAM_PHOTO_HOST`                                             | Deployment options for Docker, Replit and remote team photos  |

Never commit a secret. Deployment settings are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Contributing

1. Create a branch from `main`. Do not push to `main`.
2. Make the change and run the checks in [Quick start](#quick-start).
3. Open a draft pull request. Say what changed and how you tested it.
4. Mark it ready when the `verify` job and the Vercel preview pass.
5. Squash and merge. Do not force-push, and do not rewrite shared history.

Report a security problem privately to the repository owner. Do not open a public issue for it.

## For AI agents

Read these in order before you change anything:

1. This README.
2. `AGENTS.md` and `CLAUDE.md` in the repository root. They hold rules and decisions from earlier sessions. Do not edit the block between the `handoff:learnings` markers by hand.
3. `.handoff/handoff.md`, the notes from the latest session.
4. The guide for your task, listed under [Documentation](#documentation).

Skills in this repository:

- `.claude/skills/nova-havens-blog/` explains how to write and validate a post.
- `.agents/skills/unslop/` is a list of writing rules that remove AI patterns from text. It was installed from `cursor/plugins` and is pinned in `skills-lock.json`. Use it on any copy you write.
- `.agents/skills/` also holds general skills for SEO audits, copywriting and frontend design.

GitHub access in agent sessions uses the REST API through `gh api`. Open pull requests as drafts and merge only when a person asks.

## Documentation

| Guide                                                                                        | Covers                                                                              |
| -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)                                                 | Rendering, data flow, SEO, analytics, design tokens, accessibility, migration notes |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)                                                     | Vercel, environment variables, domains, the daily data sync                         |
| [docs/SEO.md](docs/SEO.md)                                                                   | Search Console, the sitemap, indexing, launch checklist                             |
| [docs/BLOGGING.md](docs/BLOGGING.md)                                                         | The weekly blog process, the approval email, n8n and the Google Sheet               |
| [docs/blog-automation/PLAN.md](docs/blog-automation/PLAN.md)                                 | The design of the blog automation                                                   |
| [docs/blog-automation/EDITORIAL-GUIDELINES.md](docs/blog-automation/EDITORIAL-GUIDELINES.md) | Editorial, SEO and answer-engine rules for posts                                    |
| [docs/blog-automation/TOPIC-CLUSTERS.md](docs/blog-automation/TOPIC-CLUSTERS.md)             | Topic hubs, planned posts, internal linking rules                                   |
| [docs/CONTENT-PLAYBOOK.md](docs/CONTENT-PLAYBOOK.md)                                         | Programmatic pages and writing for AI search                                        |
| [docs/BLOG-SEO-AUDIT.md](docs/BLOG-SEO-AUDIT.md)                                             | The blog SEO audit and its scores                                                   |
| [docs/PRD-UX-AUDIT.md](docs/PRD-UX-AUDIT.md)                                                 | The December 2026 UX audit                                                          |
| [docs/CMS.md](docs/CMS.md)                                                                   | The content model and how to add a CMS                                              |
| [docs/BRAND.md](docs/BRAND.md)                                                               | Brand assets, specifications and voice                                              |
| [docs/COMPANY.md](docs/COMPANY.md)                                                           | Every published company fact and where it is defined                                |

## Status

Shipped work and open items are in [docs/STATUS.md](docs/STATUS.md).

## License

This repository has no open source license. The code and content are the property of Nova Havens Temporary Housing, and `package.json` marks the project `UNLICENSED`. You may read the source. You may not copy, modify or redistribute it without written permission.
