# CLAUDE.md

<!-- handoff:learnings:begin -->
## Session Learnings (auto-updated by handoff)

### Implicit Rules
- Monorepo pnpm, Next.js 16 in apps/web; read node_modules/next/dist/docs before Next code
- GitHub only via gh api REST; draft PR then ccr/ready_for_review then squash merge; no force-push
- Posts: Markdown subset, question H2s, FAQ last, no coverage claims, allow-listed domains only, no property counts
- SITE_URL is https://www.novahavens.com (the apex novahavens.com 308-redirects to www)
- Live n8n Config tab holds approval_hours=48 and overrides new default

### Key Decisions
- Decision: plain-text novahavens.com/blog/<slug> refs auto-linked by renderer — Reason: keep Markdown subset, no link syntax, n8n writer stays simple
- Decision: validator requires 2 valid internal refs + primary keyword in title/excerpt/slug/summary — Reason: enforce linking and on-page SEO at PR gate
- Decision: IndexNow GitHub workflow with key file in apps/web/public — Reason: Bing-based AI search; Google not covered
- Decision: n8n changes edited in repo JSON only — Reason: n8n MCP tools disconnected; live workflows unchanged until re-import
- Decision: pillar posts not written — Reason: blog content goes live only after William approval
- Decision: merged PR 10 on Vercel gate — Reason: GitHub verify failed twice on Google Fonts fetch, local build passed, main CI green
- Decision: score reported 84 not 90 — Reason: remaining points need live n8n run, pillars, CWV data; no inflation

<!-- handoff:learnings:end -->
