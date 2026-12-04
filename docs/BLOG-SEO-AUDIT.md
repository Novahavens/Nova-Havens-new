# Blog process audit (SEO, internal linking, AI visibility, automation)

Audited 2026-12-04 against the blog as built: the Markdown post pipeline, the `/blog` pages, the n8n weekly automation and the validator. Scored out of 100 on the rubric below. "Before" is the state on `main` at the start of the audit. "After" counts only what is built, tested and in this PR; anything that needs n8n or live search data is scored as unproven.

## Scores

| Area (weight) | Before | After | Why |
|---|---|---|---|
| Technical SEO, crawl, indexing (15) | 12 | 13 | Robots, sitemap, canonicals, security headers, generated OG images were already sound. Added RSS, category hubs in the sitemap, honest `lastmod` from `updated:`. Core Web Vitals not measured here; CI font fetch is flaky. |
| On-page and content structure (15) | 12 | 14 | Strong format already (quick summary, question H2s, FAQ). Added anchored headings, "In this article" list, reading time, visible byline and updated date, and a validator rule that the primary keyword appears in title, excerpt, slug and opening summary. |
| Internal linking and site architecture (15) | 3 | 13 | Posts linked to nothing: the renderer could not output links and the three original posts were the only inbound targets. Now plain-text `novahavens.com/blog/<slug>`, `/contact`, the phone number and agency domains render as links; related articles, breadcrumbs, category hubs; validator requires two valid references per post. The two pillar posts are not yet written. |
| Structured data (10) | 7 | 9 | `/blog` carried a `FAQPage` made of other pages' FAQs (not visible on the page: a Google guideline problem). Replaced with `CollectionPage` + `Blog` + `ItemList`. `BlogPosting` gets `dateModified`, `wordCount`, `timeRequired`, `about`, `speakable`. |
| AI and answer-engine visibility (15) | 9 | 12 | `llms.txt` listed 3 hand-picked posts and would never list new ones; now lists every post automatically and the RSS feed. IndexNow submission on merge for Bing-based AI search. Crawlers were already allowed. Not measurable here: actual citations in ChatGPT, Perplexity, Gemini. |
| Topic and keyword strategy (10) | 4 | 8 | No cluster map, and the briefs fell back to evergreen filler when signals were thin. Added `docs/blog-automation/TOPIC-CLUSTERS.md` (two hubs, 11 queued spokes). Keyword volumes are not measured: no keyword data source is connected. |
| Automation reliability (15) | 3 | 10 | Zero posts have ever been published. The search signals died silently on Nov 15 and runs still logged "ok"; the 48-hour approval link expired before William's approval, so nothing was written. Fixes are in the workflow JSON (fallback news feeds, `degraded` status and alert, 7-day window with reminders, low-signal gate) but nothing has run in n8n. Capped at 10 until a live run proves it. |
| Governance and QA (5) | 4 | 5 | Validator and CI gate kept; added tests for the link rule and the new pages. |
| **Total (100)** | **54** | **84** | |

## Brutal honesty

- **The headline problem was never SEO. It was that nothing published.** Zero blog PRs in two months; one branch (`blog/2026-w43`) with no commits. Everything else is secondary.
- **84, not 90.** The remaining 6+ points are not available from code in this PR: they need the workflows re-imported and a real Friday run (+4 to +5 on automation), the two pillar posts written and approved through William's flow (+2 to +3 on linking and strategy), and measured Core Web Vitals / Search Console data (+1 to +2).
- **Projected, not scored:** with those three done the same rubric gives about 92. Do not treat that as current.
- Pillar posts were not written on my own authority because blog content goes live only after William's approval; they are queued in the cluster roadmap for the weekly flow.

## What changed

Site (`apps/web`): `post-body.tsx` auto-links; post page gets breadcrumb, byline, reading time, updated date, "In this article", related articles; `/blog/category/<slug>` hubs; `/blog/feed.xml`; sitemap lists hubs and uses `updated:` for `lastmod`; `llms.txt` lists every post; schema fixes above; corrected stale "insurance professionals / ALE / 24/7 for emergency claims" copy on `/blog` and the post CTA; `post-validator.ts` rules for internal links and keyword placement; `.github/workflows/indexnow.yml` plus key file.

Automation (`automation/blog`): see `docs/BLOGGING.md` (7-day wait, reminders, low-signal week, degraded-run alert, manual re-run) and the list of unverified assumptions in the PR description. The n8n files must be re-imported by hand; merging this PR does not change the live workflows.

## Findings not fixed here

1. `llms.txt` still says "over 60,000 verified properties" and "within 24–48 hours". The blog rules forbid both claims in posts; the homepage owns them. Confirm they are still true.
2. The Google Fonts import in `layout.tsx` made the GitHub `verify` job fail twice on the previous PR while Vercel built fine. Self-hosting the fonts would remove the flake.
3. The live n8n Config tab still holds `approval_hours = 48` and overrides the new default; edit the cell to 168.
4. W43 to W47 approvals were never confirmed and no posts exist for them.
5. Author is the organisation on every post; a named reviewer would strengthen E-E-A-T, but a person must be chosen by Nova Havens, not invented.
