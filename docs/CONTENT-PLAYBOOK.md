# Content playbook

How to grow the site with programmatic pages and how to write content that search engines and AI assistants cite. The blog rules are in [BLOGGING.md](BLOGGING.md) and [blog-automation/EDITORIAL-GUIDELINES.md](blog-automation/EDITORIAL-GUIDELINES.md).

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
[SEO.md](SEO.md).
