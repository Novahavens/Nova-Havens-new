# Project status

Last updated 7 December 2026. This file lists what has shipped and what is open. The newest session notes are in `.handoff/handoff.md`.

## Shipped

- UX and UI audit fixes ([PRD-UX-AUDIT.md](PRD-UX-AUDIT.md)).
- Team page with full names and current titles.
- Privacy policy and terms of service.
- The four week 48 blog posts.
- Blog SEO work: category hubs, RSS, related posts, table of contents, schema, validator rules and IndexNow. The audit scores the blog 84 out of 100 ([BLOG-SEO-AUDIT.md](BLOG-SEO-AUDIT.md)).
- A 168-hour approval window on the live Friday workflow, set on 7 December 2026.
- A copy pass on the main pages using the `unslop` writing rules.

## Open, needs a person

- Approve the week 50 briefs. A Friday run was started by hand on 7 December (n8n execution 321272). The approver has 7 days. The week 48 and week 49 requests expired unanswered after 48 hours.
- Port the reminder loop and the low-signal gate from `automation/blog/n8n/friday-synthesizer.proposed.json` onto the live workflow, then test them.
- Compare the other three workflow files with the live workflows before importing any of them.
- Find why Brave search signals stopped on 15 November. The likely cause is the API key or the quota.
- Confirm whether the week 43 to week 47 briefs were approved. No posts from those weeks exist.
- Confirm the two claims in `llms.txt`: "over 60,000 verified properties" and "within 24 to 48 hours". Blog posts must not state either.
- Send the profile questionnaire to team members who have no profile yet.

## Open, engineering

- Self-host the fonts. The CI build sometimes fails when `next/font` fetches Google Fonts.
- Write the pillar posts for the two topic hubs. They need approval first.
- Collect Core Web Vitals and Search Console data.
- Decide whether headings move to sentence case. The site uses title case today.
- Apply the `unslop` rules to the published blog posts. That pass was left out because posts are approved content.
