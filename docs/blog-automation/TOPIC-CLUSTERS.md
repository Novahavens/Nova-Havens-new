# Topic clusters and content roadmap

Two hubs. One page per cluster: never publish a second post for the same primary keyword (cannibalization). The weekly automation fills the spokes; the briefs should be steered from this list when the signals are thin, instead of repeating evergreen filler.

Hub pages: `/blog/category/for-displaced-families` and `/blog/category/market-guides` (live), plus the two pillar posts marked **PLANNED** below.

## Cluster A: families who need furnished temporary housing

Pillar (PLANNED): *Furnished temporary housing: the complete guide for displaced families* · primary keyword `furnished temporary housing` · informational · TOFU.

| Spoke | Primary keyword | Intent | Status |
|---|---|---|---|
| Displaced by Florida Flooding? Your First 72 Hours | displaced by florida flooding | informational, event | live (W48) |
| What to Bring to a Furnished Temporary Home | what to bring to furnished temporary housing | informational | live (W48) |
| Details that speed up placement | details that speed up housing placement | informational | live |
| Hotel or furnished home: what to expect | hotel or furnished home | commercial | live |
| Bringing pets to temporary housing | pet friendly temporary housing | informational | PLANNED |
| Keeping children in the same school during a displacement | temporary housing school district | informational | PLANNED |
| Staying longer than planned: extending a temporary stay | extend temporary housing stay | informational | PLANNED |
| Handing a temporary home back | move out of temporary housing checklist | informational | PLANNED |
| Accessible temporary housing: what to ask for | accessible temporary housing | informational | PLANNED |
| Event posts (hurricane, wildfire, flood) | `<disaster> displaced first 72 hours` | informational, event | weekly automation |

## Cluster B: owners and mid-term rentals

Pillar (PLANNED): *Mid-term rentals for displaced households: a guide for property owners* · primary keyword `mid-term rental for displaced families` · informational/commercial · MOFU.

| Spoke | Primary keyword | Intent | Status |
|---|---|---|---|
| What Is a Mid-Term Rental? | mid-term rental | informational | live (W48) |
| How to Prepare a Furnished Home for Displaced Families | prepare furnished home for displaced families | informational | live (W48) |
| Setting a monthly rate for a furnished home | furnished rental monthly rate | commercial | PLANNED |
| 30-day minimum stays: what owners should check locally | 30 day minimum rental rules | informational | PLANNED |
| Corporate housing vs furnished rental | corporate housing vs furnished rental | comparison | PLANNED |
| Furnished home listing checklist | furnished rental listing checklist | informational | PLANNED |

## Internal linking rules

1. Every post links to at least two other posts (enforced by `pnpm validate:posts`: plain-text `novahavens.com/blog/<slug>`, rendered as a real link), and every reference must resolve to an existing slug.
2. Every spoke links to its pillar once the pillar is live; the pillar links to every spoke. Until then spokes link to the nearest live spoke in the same cluster.
3. Cross-cluster links go family → owner only where the owner action is natural ("Own a furnished home?"), and owner → family where the post explains who the guests are.
4. Anchor text is the post's topic in plain words, never "click here" or "read more".
5. The renderer adds related-article links, the category hub link and breadcrumbs automatically; do not hand-write those.

## Posts per week and what to steer toward

The automation proposes four posts a week (disaster, trends, guides, industry). When the signal-health gate reports a low-signal week, prefer a PLANNED spoke from the tables above over an invented evergreen topic: the roadmap above has 11 unwritten spokes, about three weeks of guides and trends slots.
