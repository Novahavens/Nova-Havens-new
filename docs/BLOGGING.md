# Blogging: the weekly automation and how to run it

Four blog posts a week are drafted by an n8n automation, approved by William
before anything is written, reviewed as a GitHub pull request, and published
by merging. This document is the runbook. Sections 1–4 are for William
(no technical background assumed); sections 5–8 are for Fazal, who owns the
n8n side. The design behind it is in
[docs/blog-automation/PLAN.md](blog-automation/PLAN.md).

## 1. What happens every week

| When                 | What happens                                                                                                                                                                                                                                    | Who does it |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Every day, 07:00 UTC | n8n collects the day's signals: Google Trends, National Weather Service alerts, FEMA disaster declarations, news and web search results on furnished housing, and what Furnished Finder published. Each item becomes a row in the Google Sheet. | automatic   |
| Friday, 09:00 UTC    | n8n reads the last seven days of signals and proposes four posts, one per category. It emails William the four proposals with the evidence behind each.                                                                                         | automatic   |
| Friday               | William reads the email and clicks **Approve all** or **Decline**.                                                                                                                                                                              | William     |
| Within minutes       | On approval, n8n writes the four posts, checks them against the house rules, and opens a draft pull request on GitHub with four `.md` files. William receives a second email with the PR link.                                                  | automatic   |
| Friday or Monday     | William reads the four posts in the PR, edits anything that needs it, and merges. Vercel deploys within about three minutes and the posts are live on `/blog`.                                                                                  | William     |
| After merging        | William requests indexing for the four new URLs in Google Search Console so Google picks them up in hours rather than days.                                                                                                                     | William     |

The four categories, every week:

| #   | Post                                                                              | Filed under on `/blog` |
| --- | --------------------------------------------------------------------------------- | ---------------------- |
| 1   | Active US disaster alerts and declarations, and what displaced households do next | For Displaced Families |
| 2   | The most-searched furnished-housing topics and questions this week                | Market Guides          |
| 3   | A practical how-to on finding, choosing or living in furnished housing            | For Displaced Families |
| 4   | What Furnished Finder and the wider furnished-rental industry published this week | Market Guides          |

**What the Friday email looks like.** Subject
`Blog approval · week <number> · 4 posts`. The body lists the four proposed
titles. Under each one: the angle, the three to six keywords it targets, the
planned headings, and the signals it is based on (headlines, sources, dates).
At the bottom are two buttons, **Approve all** and **Decline**.

**What the buttons do.**

- **Approve all** — n8n writes all four posts and opens the pull request.
  There is no partial approval; if one of the four is wrong, approve, then
  delete that file from the PR (section 3) or decline and let next week's run
  propose again.
- **Decline.** Nothing is written. The proposals are marked `declined` in
  the Sheet, Fazal gets a note, and the next proposals arrive the following
  Friday.
- **No click within 7 days** — same as Decline. The proposals expire. If the
  email is still unanswered after 24 hours and again after 72 hours, n8n sends
  a reminder with the same two buttons; any of the emails' buttons works until
  the 7 days are up. If the week's signal collection was weak, the subject and
  top of the email start with **LOW SIGNAL WEEK** and list the empty sources;
  read each "Why now" line more carefully before approving. The reminders
  and the LOW SIGNAL WEEK flag exist only in
  `automation/blog/n8n/friday-synthesizer.proposed.json` and are not live yet.

**The pull request.** n8n opens it as a _draft_ on
`Novahavens/Nova-Havens-new`, on a branch named `blog/<year>-w<week>`. It
contains exactly four new files under `apps/web/content/posts/`. The PR
description repeats the four briefs and the result of the automatic checks.
Nothing on the live site changes until the PR is merged.

**Merging.** Merging the PR into `main` publishes the posts. Vercel builds
the site, and the posts appear on `/blog` and in the sitemap with their social
images and FAQ schema. Every other site change is published the same way.

**Indexing.** Google finds new posts on its own within a few days. Requesting
indexing in Search Console (step 5 of the checklist) shortens that to hours.

## 2. Your Friday checklist (William)

Under ten minutes.

1. **Read the email** (`Blog approval · week …`). Check that the four titles
   are things Nova Havens should be saying this week and that the evidence
   under each looks real and current.
2. **Click Approve all** (or Decline). Wait for the second email, _PR ready_,
   which arrives within a few minutes and contains the PR link.
3. **Review the PR on GitHub.** Open the link, click **Files changed**, and
   read each of the four posts. Look for:
   - **Facts.** Every number, date and place name must come from a named
     source (NWS, FEMA, Census, HUD). If a figure has no source, delete it.
   - **Tone.** The post is written for families and property owners, and it
     is calm and practical. It mentions Nova Havens as the next step and does
     not advertise it.
   - **The FAQ section.** Each post ends with `## Frequently Asked Questions`
     and three to five bold questions with one-paragraph answers. This is what
     Google uses for the FAQ rich result; do not remove it.
   - **No coverage advice.** The post must never say what a policy covers,
     pays or how long it lasts. Coverage questions go to the reader's insurer.
     If a sentence does this, delete it; the validator will also block it.
   - The automatic check at the bottom of the PR (**CI / verify**) is green.
4. **Merge.** Click **Ready for review** (it is a draft), then **Merge pull
   request**, then **Confirm merge**. Vercel deploys in about three minutes;
   check `https://www.novahavens.com/blog`.
5. **Request indexing.** In Google Search Console paste each new post URL into
   the top search bar, click **Request indexing**. Four URLs fits in one day's
   quota. Share the posts on LinkedIn if you like; social links bring the
   first crawl. (Details: [docs/SEO.md §4.2](SEO.md#42-speed-up-one-url-url-inspection--request-indexing).)

## 3. If you want to change a post before publishing

Edit it in the pull request. Nothing is live until you merge.

1. In the PR, open **Files changed**, find the post, then click the pencil icon
   (**Edit file**) at the top right of the file.
2. Make the change, then **Commit changes…**, then keep _Commit directly to the
   `blog/…` branch_, then **Commit changes**.
3. The checks run again automatically. When they are green, merge.

To drop one post from the week, open the file, click the **…** menu →
**Delete file**, and commit to the same branch.

### The fields at the top of each file (front matter)

Each post starts with a block between two `---` lines. Change text freely;
keep the field names.

| Field      | What it is                                                                              | Rules                                                                                   |
| ---------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `title`    | The headline, shown on `/blog`, in the browser tab and in Google results                | 70 characters or fewer; contains the main keyword                                       |
| `category` | Where it is filed on `/blog`                                                            | Exactly one of `For Displaced Families`, `Market Guides`, `For Insurance Professionals` |
| `date`     | Publication date                                                                        | `YYYY-MM-DD`; used for sorting and the sitemap                                          |
| `excerpt`  | The one-paragraph summary under the title on `/blog`; also the description Google shows | 80–160 characters; an answer, not a teaser                                              |
| `keywords` | Search phrases the post targets                                                         | 3–8 items, one per line, each starting with `- `                                        |
| `motif`    | The drawing on the generated social-share image                                         | One of `checklist`, `house`, `key`, `paw`, `ai`, `magnifier`, `map`, `gears`            |
| `cta`      | The button card at the end of the post                                                  | `housing` (Submit a housing request), `property` (Submit your property), or `none`      |
| `author`   | Optional byline                                                                         | `name` and `role` on two indented lines; omit the field for no byline                   |

The file name is the post's web address (`what-to-do-after-a-house-fire.md`
becomes `/blog/what-to-do-after-a-house-fire`). Do not rename a file after
the post is live; the URL is what Google has indexed.

### The text formatting the site understands

The body below the front matter is plain text with a small set of markers.
Leave one empty line between blocks.

| You write                                   | The site shows                                                                    |
| ------------------------------------------- | --------------------------------------------------------------------------------- |
| A paragraph of text                         | A paragraph                                                                       |
| `> ` at the start of the very first block   | The _Quick summary_ box at the top. Required; two to four sentences.              |
| `## Why does this matter?`                  | A section heading. Phrase every one as a question; the first sentence answers it. |
| `### Smaller heading`                       | A sub-heading                                                                     |
| `**Question or label?**` on its own line    | A bold heading. In the FAQ section, each question is written this way.            |
| `- item` lines                              | A bulleted list                                                                   |
| `1. item` lines                             | A numbered list                                                                   |
| `> ` lines anywhere after the first block   | A highlighted quote                                                               |
| `**bold**` and `*italic*` inside a sentence | Bold and italic text                                                              |

Not supported: web links, images, tables, code blocks and `#` top-level
headings. Links are not rendered, so write addresses as plain text
(`novahavens.com/contact`, `(629) 401-0054`); the writer already does this.
Every post must end with a `## Frequently Asked Questions` heading followed
by at least three `**Question?**` blocks.

## 4. Writing a post by hand (no automation)

The automation is optional. A post written by hand uses the same file
format and passes the same checks in a PR.

1. Copy `automation/blog/examples/example-post.md` to
   `apps/web/content/posts/<slug>.md`, where `<slug>` is lowercase words
   joined by hyphens, unique among existing posts.
2. Fill in the front matter and the body following section 3 and
   [docs/blog-automation/EDITORIAL-GUIDELINES.md](blog-automation/EDITORIAL-GUIDELINES.md).
3. Run the checks locally:
   ```bash
   pnpm --filter @nova-havens/web validate:posts
   ```
   It prints one line per post, `ok` or the list of problems. Fix the problems
   until every post prints `ok`.
4. Open a pull request and merge it as in section 2. The same validator runs
   in CI, so a post that fails cannot be merged by accident.

The three original posts stay in `apps/web/src/content/blog.ts`; nothing
about them changes. New posts go in `apps/web/content/posts/`.

## 5. Operating the system (Fazal)

### 5.1 The master Google Sheet

**Nova Havens · Blog Automation** —
<https://docs.google.com/spreadsheets/d/1vpVWf9-Nv_ZElTa_v1T5HGx4NH5POhg8lClYB6SDCw4/edit>. Owner
fazal@novahavens.com, shared with william@novahavens.com. Its ID is stored in
the Config node of both workflows. Every signal, brief, approval and post is a
row here; it is the audit trail.

| Tab       | What is in it                                                                                                                                          | Written by         |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| `Config`  | `key` and `value` columns that hold the search queries per category, keyword rules, recipients, site URL and repo                                      | humans             |
| `Signals` | `signal_id`, `collected_at`, `category`, `source`, `title`, `url`, `summary`, `region`, `score`, `raw_json`                                            | daily collector    |
| `Briefs`  | `brief_id`, `week`, `category`, `blog_category`, `proposed_title`, `angle`, `target_keywords`, `outline`, `evidence_ids`, `status`, `decided_at`       | Friday synthesizer |
| `Posts`   | `post_id`, `week`, `brief_id`, `slug`, `title`, `blog_category`, `excerpt`, `keywords`, `motif`, `cta`, `word_count`, `validation`, `pr_url`, `status` | Friday synthesizer |
| `Runs`    | `run_at`, `workflow`, `status`, `items`, `notes`                                                                                                       | both               |

Status values. Briefs start as `pending` and become `approved`, `declined` or
`expired`. Posts start as `generated`, become `pr_opened`, then `published`
(set by hand or a later sync).

### 5.2 The n8n workflows

| Workflow                          | Schedule             | Link                                                           | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------------------------------- | -------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Blog · Daily Signal Collector** | 07:00 UTC, every day | <https://novahavensai.app.n8n.cloud/workflow/NGZCzdK4xZ8ISYhu> | Reads `Config`, fetches nine sources in parallel (Google Trends, NWS, FEMA, three Brave query sets, and a keyless Google News RSS fallback for each of the three query sets; each branch isolated with `onError: continue`), classifies and scores, upserts into `Signals` keyed by `signal_id` (a story seen on several days keeps one row), logs to `Runs`. If any source errors or returns 0 items the `Runs` row says `degraded` with the failed source names in `notes`, and the run then fails on purpose (node _Alert: degraded run_) so _Blog · Error alert_ emails Fazal. |
| **Blog · Friday Synthesizer**     | 09:00 UTC, Fridays   | <https://novahavensai.app.n8n.cloud/workflow/HPSDXEavJe2zOFNp> | Reads 7 days of `Signals`, writes four briefs to `Briefs`, sends the Gmail _send-and-wait_ approval (7-day timeout, re-sent as a reminder after 24 h and 72 h; flagged LOW SIGNAL WEEK, with a note to Fazal, if fewer than 25 signals came in), writes and validates four posts (one rewrite on failure), appends to `Posts`, opens the GitHub PR, emails the link.                                                                                                                                                                                                               |
| **Blog · Setup (run once)**       | manual               | <https://novahavensai.app.n8n.cloud/workflow/C1vJ8PFpjud8Ke43> | With an empty `existingSpreadsheetId`: creates the Sheet with the five tabs, headers and `Config`. With an ID: refreshes `Config` by key and leaves the data tabs alone. Keep it so the Sheet can be rebuilt.                                                                                                                                                                                                                                                                                                                                                                      |
| **Blog · Error alert**            | on failure           | <https://novahavensai.app.n8n.cloud/workflow/IXnMBhGgS4nkS4gy> | Error workflow for the two scheduled ones: emails fazal@novahavens.com the execution link, last node and error message.                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

Exports are in `automation/blog/n8n/*.json` for review and
disaster recovery. `friday-synthesizer.json` mirrors the live workflow;
`friday-synthesizer.proposed.json` is an untested variant (reminders, low-signal
gate, internal-link checks) that must be ported onto the live version, not
imported, because it lacks the 30 Oct sandbox fixes. The other three files may
differ from live (re-export after any change in n8n: _Workflow menu →
Download_). The prompts the LLM nodes use are
`automation/blog/prompts/brief-writer.md` and `post-writer.md`, embedded
verbatim in the _Build brief prompts_ and _Build post prompts_ Code nodes;
the structured-output schema is `automation/blog/post.schema.json`. When a
prompt file changes, paste the new text into the matching Code node (it is
the `PROMPT` string at the top).

**Internal links.** Every generated post must contain 2–4 plain-text
references of the form `novahavens.com/blog/<slug>` to other posts. The
brief writer proposes `related_slugs`; the post writer picks the final ones
from the slug list that _Select evidence per category_ parses out of
`<siteUrl>/sitemap.xml` (`/blog/<slug>` entries). _Validate posts_ rejects a
post that references a slug not in that list, links to itself, uses a
markdown link, or has fewer than two references (when at least two posts
exist). The website turns the plain text into real links; never use markdown
links. If the sitemap fetch fails the slug list is empty and no references
are required that week.

**Signal health.** The _Signal health_ node (Friday) counts the last 7 days
of `Signals` rows per source. Below `limits.min_signals` (25) the approval
email is prefixed with LOW SIGNAL WEEK and the empty sources, and Fazal gets
_Notify ops: low signal week_. Briefs are still proposed.

### 5.2.1 Re-running a week by hand (approval link expired)

The approval wait now lasts 7 days with reminders, so this should be rare. If
William approves after it expired (the click shows an error, or he replies to
the email instead), the briefs are `expired` in the sheet and nothing was
written. Two ways forward:

1. **Re-run with a pinned approval (preferred).** In n8n open _Blog · Friday
   Synthesizer_. Click the node _Email William for approval (wait)_, open its
   output, **Pin data**, and set it to
   `[{ "data": { "approved": true, "respondedAt": "2026-12-04T12:00:00.000Z" } }]`
   (any timestamp). Click **Test workflow** (manual execution). The run
   reads the current `Signals`, writes fresh briefs, skips the wait because
   the node is pinned, then writes the posts and opens the PR as usual.
   The run generates _new_ briefs, not the ones William saw. The week label
   comes from the day you run it, so a run in the following week creates the
   branch `blog/<that week>`. If William wants the originally
   emailed topics, hand them to the writer by hand (option 2). **Unpin the
   node afterwards**, or next Friday's scheduled run will auto-approve.
   If a branch of the same name already exists on GitHub, delete it first.
2. **Reply-to-email fallback.** Fazal runs the post-writer step himself:
   take the four briefs from the `Briefs` tab (status `expired`), and either
   paste each into the _Write posts (LLM)_ prompt through a manual run as
   above, or write the posts by hand per section 4. Either way set the
   briefs' status to `approved` in the sheet so the record is accurate.

Workflow errors email fazal@novahavens.com with a link to the execution.

### 5.2.2 Approval given outside n8n

If William approves by message or in person and never clicks the email, n8n
records nothing and writes nothing. Write the posts by hand with the
`nova-havens-blog` skill from the rows in the `Briefs` tab, open one pull
request on a `blog/<year>-w<week>` branch, and tell William not to click the
old email afterwards, because a late click makes n8n write the same posts
again. Week 50 of 2026 was handled this way: two brief sets were waiting, and
six posts were written from them with the two duplicate topics merged.

### 5.3 Changing what gets collected

Everything tunable is a row in the `Config` tab (`key`, `value`, `notes`);
no workflow edit is needed. Lists are pipe-separated inside one cell.

- **Search queries.** `queries.furnished_housing_trends`,
  `queries.furnished_housing_guides`, `queries.furnished_finder_weekly`.
  An example value is `furnished housing | furnished apartments for rent | …`.
  Each query is
  one Brave Search call per day (past-week results); keep the total around a
  dozen. The next 07:00 run picks changes up.
- **Keyword rules.** `keywords.disaster_alerts`,
  `keywords.furnished_housing_trends`, `keywords.furnished_housing_guides`
  route Google Trends and Search Console items to a category. An item that
  matches none of them is stored with category `other` and never proposed.
- **Recipients, site, repo.** `recipients.approver`, `recipients.ops`,
  `site.url`, `github.repo`, `github.base`, `posts.path`, `gsc.site`.
- **Limits.** `limits.signals_per_category` (top-N signals handed to the
  brief writer, default 15), `limits.approval_hours` (total wait for a
  decision, default 168 = 7 days), `limits.reminder_hours` (pipe-separated
  hours after sending at which the approval email is re-sent, default
  `24|72`) and `limits.min_signals` (default 25; fewer signals than this in
  the last 7 days makes the Friday email a LOW SIGNAL WEEK). **The live Friday workflow does not read
  `limits.approval_hours`; its wait is set on the "Email William for approval
  (wait)" node (168 hours since 7 Dec 2026).** The Config key takes effect only
  once the proposed variant is ported.

The seed values are in the _Config rows_ node of _Blog · Setup_; running
Setup with the existing spreadsheet ID restores them without touching the
other tabs.

After changing rows, run _Daily Signal Collector_ manually once and check the
new `Signals` rows before leaving it to the schedule.

### 5.4 Credentials

| Need                         | Status                                                          | Action                                                                                                                        |
| ---------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Google Sheets                | exists in n8n (`Google Sheets OAuth2 API`)                      | none                                                                                                                          |
| Gmail (send + send-and-wait) | exists in n8n (`Gmail account`, fazal@)                         | none                                                                                                                          |
| LLM                          | `n8n free OpenAI API credits` (managed) + Anthropic via gateway | none; switch the model node if credits run out                                                                                |
| Brave Search                 | gateway credits                                                 | none                                                                                                                          |
| GitHub                       | exists in n8n (`GitHub account`, classic PAT, user Novahavens)  | **Expires 2026-11-20.** Renew before then (below). If it lapses the PR step is skipped and the posts arrive by email instead. |
| Google Search Console        | optional                                                        | Google OAuth2 credential with scope `webmasters.readonly`; the GSC branch of the collector activates on its own.              |

**The GitHub token** is a classic personal access token created on
2026-10-21 by the `Novahavens` GitHub account and stored in n8n as the
credential `GitHub account`. The four _GitHub:_ nodes in _Friday Synthesizer_
reference that credential by ID, so the name does not matter. It was issued
with a 30-day expiry and **expires 2026-11-20**; after that the PR step fails
and William receives the posts by email instead.

**Renewing (or replacing) the token** — about two minutes, signed in to
GitHub as `Novahavens`:

1. Open <https://github.com/settings/tokens/new?description=n8n%20blog%20bot&scopes=repo>
   (classic token, `repo` scope pre-selected). Set **Expiration** to a custom
   date one year out and put that date in the calendar. **Generate token**,
   copy it once.
   Stricter alternative: a fine-grained token at
   <https://github.com/settings/personal-access-tokens/new>, then Resource owner
   `Novahavens`, then _Only select repositories_, then `Nova-Havens-new`, then
   **Contents: Read and write** and **Pull requests: Read and write**.
2. In n8n, open <https://novahavensai.app.n8n.cloud/home/credentials>, then open
   **GitHub account**, replace **Access Token** with the new value, then Save.
   Nothing in the workflow changes.
3. Optional check: in GitHub, open Settings, then Developer settings, then
   Personal access tokens, and delete the old token.

The token currently has every classic scope, and only `repo` is needed. When
renewing, tick `repo` alone.

**Optional: Google Search Console** (adds the site's own top queries to the
daily signals):

1. In the Google Cloud console, open the project behind the existing Google
   OAuth client, then **APIs & Services**, then **Library**, and enable
   **Google Search Console API**.
2. n8n → **Credentials** → **Add credential** → **Google OAuth2 API** (generic),
   scope `https://www.googleapis.com/auth/webmasters.readonly`, sign in with
   an account that has at least _Restricted_ access to the
   `sc-domain:novahavens.com` property.
3. Select the credential on the _Search Console_ node in _Daily Signal
   Collector_. No other change; the node already has `continueOnFail` and ran
   as a no-op until now.

### 5.5 Rollout order (first time)

Done on 2026-10-20: the Sheet exists and is seeded, the Sheet ID is in both
workflows' Config node, the collector has been run by hand (108 signals) and
both scheduled workflows are published.

1. Merge the `blog-automation` branch. No visible site change.
2. Eyeball `Signals` after two or three daily runs.
3. GitHub credential added and tested on 2026-10-21 (5.4); renew it before
   2026-11-20.
4. Treat the first Friday as a dry run: William approves, the draft PR
   opens, review all four posts closely before merging.
5. From week two the loop runs on its own.

## 6. Troubleshooting

| Symptom                                          | Likely cause                                                                             | What to do                                                                                                                                                                                                                                                                      |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No Friday email                                  | Workflow inactive, the run failed before the email, or no signals                        | n8n → _Friday Synthesizer_ → **Executions**: is there a run at 09:00 UTC? If there is none, activate the workflow. If it failed, the error email has the link; open the failed node. Check the `Runs` tab and that `Signals` has rows from this week. Check spam for the email. |
| Email arrived but Approve did nothing            | More than 7 days passed (or the live `Config` tab still says `limits.approval_hours` 48) | The briefs are `expired` in the Sheet. Follow section 5.2.1 (re-run with a pinned approval), or wait for next Friday.                                                                                                                                                           |
| Error email with last node _Alert: degraded run_ | A data source errored or returned 0 items (e.g. Brave key expired or over quota)         | `Runs` tab → that day's row → `notes` after `FAILED SOURCES`. The Google News fallback still supplies signals, but fix the named source (for Brave: key and quota in the Brave node credential).                                                                                |
| Friday email starts with LOW SIGNAL WEEK         | Fewer than 25 signals in the last 7 days                                                 | Read the listed empty sources, check the `Runs` notes for the daily collector, fix the source, and approve only briefs whose evidence looks real.                                                                                                                               |
| Approved, but no PR                              | GitHub credential missing or expired                                                     | William and Fazal receive _posts written, GitHub step failed_ with each post as a complete `.md` file; the `Posts` tab logs them as `generated`. Create the files by hand (section 4), and renew the token in the `GitHub account` credential (5.4) for next week.              |
| PR opened, but CI check **verify** is red        | A post fails `validate:posts`                                                            | Open the failed check, then **Details**, then the _Validate posts_ step. The report lists each file and the rule it broke (`excerpt too long (171 > 160)`, `forbidden pattern: coverage claim`, `missing FAQ section`…). Edit the file in the PR (section 3) until green.       |
| A source returned 0 items                        | Feed moved, rate-limited, or blocked (Furnished Finder returns 403 direct)               | `Runs` tab → the day's row → `notes` names the source. One empty source does not stop the run. If it stays empty for three days, open the branch in the collector and test the node; update the URL or query in `Config`.                                                       |
| LLM node fails with a credit or quota error      | n8n free OpenAI credits exhausted                                                        | On the _Brief writer_ and _Post writer_ nodes switch the model/credential to Anthropic via the n8n gateway, or add an OpenAI/Anthropic API key credential. Cost is roughly $1–2 a month. Re-run the failed execution.                                                           |
| Post looks wrong on the live site                | Formatting outside the supported subset (section 3)                                      | Fix the file on `main` through a normal PR. The URL must not change.                                                                                                                                                                                                            |
| Post published that should not have been         | —                                                                                        | Revert the merge commit on GitHub (**Revert** button on the merged PR) and merge the revert; Vercel redeploys. The URL will 404; if it had been indexed, add a redirect in `next.config.ts` to `/blog`.                                                                         |

## 7. Costs and limits

- **n8n Cloud:** 2 scheduled workflows, about 35 executions a month, well
  inside any plan.
- **LLM:** four briefs plus four posts a week, about 40k tokens a week,
  covered by n8n's free OpenAI credits. If those expire, the Anthropic
  gateway or an API key at roughly $1–2 a month.
- **Google Sheets API:** under 100 calls a day.
- **Brave Search via gateway:** about 12 queries a day. The Google News RSS fallback is keyless and free (one request per query per day).
- **Search Console:** around 10–12 indexing requests per property per day;
  four posts a week uses a fraction of it.

## 8. Rules the writer follows

The full editorial and SEO/GEO guidance compiled into the writer's prompts is
[docs/blog-automation/EDITORIAL-GUIDELINES.md](blog-automation/EDITORIAL-GUIDELINES.md).
The hard rules, enforced by the validator in n8n and in CI, apply equally to
hand-written posts:

- Never state or imply what any policy covers, its limits or its duration.
  Direct coverage questions to the reader's insurer.
- Never state a property count.
- Never copy competitor text. Synthesise, attribute generically ("industry
  sources this week"), and link only allow-listed domains: novahavens.com,
  weather.gov, fema.gov, census.gov, hud.gov, ready.gov, redcross.org.
- Do not invent numbers or quotes. Give the source and date for every figure.
- Write for families and property owners, not for carriers or adjusters.
- Structure: `> ` quick summary first, at least three `## ` question
  headings, a closing `## Frequently Asked Questions` with at least three
  `**Question?**` blocks, 800–1,700 words, Nova Havens named at least twice,
  and `(629) 401-0054` or `/contact` present.
