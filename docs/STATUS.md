# Project status

Last updated 11 December 2026. This file lists what has shipped and what is open. The newest session notes are in `.handoff/handoff.md`.

## Shipped

- UX and UI audit fixes ([PRD-UX-AUDIT.md](PRD-UX-AUDIT.md)).
- Team page with full names and current titles.
- Privacy policy and terms of service.
- The four week 48 blog posts.
- Blog SEO work: category hubs, RSS, related posts, table of contents, schema, validator rules and IndexNow. The audit scores the blog 84 out of 100 ([BLOG-SEO-AUDIT.md](BLOG-SEO-AUDIT.md)).
- A 168-hour approval window on the live Friday workflow, set on 7 December 2026.
- The canonical host is `https://www.novahavens.com`, matching the live redirect. The code default and `.env.example` were changed to match.
- A copy pass on the main pages and the published blog posts using the `unslop` writing rules.
- Team profiles for Gabriela Sidoli and Mel Smith, from their questionnaire replies.
- A rebuilt values block on the team page (`GiveValues`), which sets the four values beside the letters of GIVE.
- The profile questionnaire, sent by Slack to the twelve team members without a profile on 11 December 2026.

## Open, needs a person

- Review and merge the six week 50 posts in pull request 22. Merging publishes them. The approver agreed to the briefs outside n8n, so the posts were written by hand from both week 50 brief sets with the two duplicate topics merged.
- Do not click Approve on the two waiting n8n approval emails (executions 321272 and 332272). A click would make n8n write the same posts again. They expire on 14 and 18 December.
- Add the remaining ten questionnaire replies to `apps/web/src/content/team.ts` as they arrive, and the photos from Gabriela Sidoli and Mel Smith.
- Confirm the four one-line value meanings in `apps/web/src/components/team/give-values.tsx` with the company.
- Confirm Mel Smith's title. The reply said "Sr. Account Mgr."; the page says Senior National Account Manager.
- Open the team profile Google Form to responders in the company and add a job title question. Then `scripts/sync-team.mjs` can read titles from the form.
- Reauthorize the Gmail connector. It has refused every call since 7 December.
- Decide which copy audit findings to apply. The audit of 11 December proposes rewrites for pages, components, shared content, blog posts and docs.
- Claim third-party profiles (Google Business Profile, Better Business Bureau, Crunchbase) and ask for reviews. The company appears in search only for its own name.
- Port the reminder loop and the low-signal gate from `automation/blog/n8n/friday-synthesizer.proposed.json` onto the live workflow, then test them.
- Compare the other three workflow files with the live workflows before importing any of them.
- Find why Brave search signals stopped on 15 November. The likely cause is the API key or the quota.
- Confirm whether the week 43 to week 47 briefs were approved. No posts from those weeks exist.
- Confirm the two claims in `llms.txt`: "over 60,000 verified properties" and "within 24 to 48 hours". Blog posts must not state either.

## Open, engineering

- Self-host the fonts. The CI build sometimes fails when `next/font` fetches Google Fonts.
- Write the pillar posts for the two topic hubs. They need approval first.
- Collect Core Web Vitals and Search Console data.
- Decide whether headings move to sentence case. The site uses title case today.
- Publish an owner-trust page that answers "is Nova Havens legitimate?" for property owners, and add Organization and founder schema.
