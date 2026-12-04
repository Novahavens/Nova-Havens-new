# PRD: Website UI/UX Audit and Remediation

Status: Draft for implementation. Date: 2026-12-04. Scope: `apps/web` (Next.js, dark-only theme).
Out of scope: team content/page (`src/content/team.ts`, `src/lib/team.ts`, `/meet-the-team` page), which another stream owns.

## 1. Goals

1. Make the two primary conversions, "Request Housing" (displaced family, often on a phone, often stressed) and calling the 24/7 line, reachable and tappable on every route and at 390px.
2. Bring the site to WCAG 2.1 AA with no regressions to the brand system (`docs/BRAND.md`, `apps/web/design/tokens.json`).
3. Remove content and SEO hygiene problems that undermine trust (draft placeholder shown to the public, duplicate headings).
4. Keep the change small and safe: a few hundred lines, token classes only (ESLint forbids hex), no new dependencies, no redesign.

## 2. Methodology

- Installed deps (`pnpm install`), ran `next dev` on :3111, drove Chromium via Playwright 1.63.
- Captured full-page screenshots at 390 and 1440 (DPR 1) for `/`, `/about-us`, `/meet-the-team`, `/blog`, `/blog/hotel-or-furnished-home-adjusters-guide`, `/contact`, `/maps`, `/privacy-policy`, `/terms-of-service`, and a missing URL (the 404 page). Saved in the session scratchpad (`<route>-390.png`, `<route>-1440.png`, plus `menu-390.png`, `focus-*.png`).
- DOM probes per route/viewport: horizontal overflow, h1 count and heading order, landmarks, skip link, image alt, form labels, interactive element bounding boxes (<44px), meta/canonical/OG/JSON-LD, console errors, failed requests, computed contrast of text nodes (home, 1440), Tab-order and focus indicator styles, mobile sheet menu.
- Code review of navbar, footer, button, sheet, showcase carousel, blog list, coverage map, contact embed, globals/tokens against BRAND.md.
- Lenses applied: design-critique (hierarchy, consistency, usability), accessibility-review (WCAG 2.1 AA), no-ui-slop (product-specific, real copy, states, 390/1440 check).
- Not covered: screen-reader run (VoiceOver/NVDA), real-device touch, Lighthouse/CrUX field data, dev-mode-only perf numbers (dev server is not representative; sizes and CLS risks are from code and DOM), the Jotform iframe internals.
- Note: `/maps` returns 404 by design. `src/app/maps/` only holds SVG route handlers (`/maps/coverage-*.svg`, both 200). It is not a page.

## 3. Scorecard (0-5, 5 = no issues)

| Area | Score | Notes |
| --- | --- | --- |
| Visual hierarchy | 4 | Clear h1, one gold accent, strong CTAs. Contact hero is left-aligned while other heroes are centered; mobile home hero has dead space above the tag. |
| Typography/spacing vs BRAND | 4 | Plus Jakarta, 800 headings, token colors. 31 uses of `text-xs` and two `text-[11px]` for meaningful labels. |
| Mobile layout | 4.5 | No horizontal scroll on any route at 390. Long pages (home 15k px). |
| Contrast (AA) | 4 | Sampled home text passes at 1440. Risk: `opacity-50` on muted slide labels; footer social icons at `opacity-70`. |
| Focus states | 3.5 | Buttons and carousel show a 2-4px gold ring. Nav and footer links fall back to the browser default outline (`auto`, dark color on first Tab stops). Sheet close uses `focus:` not `focus-visible:`. |
| Tap targets | 2.5 | Desktop/mobile nav, footer, breadcrumbs, text links 20-28px; button `default`/`sm` are 36/32px; sheet close 16px; carousel selector buttons are 3px tall hit areas. |
| Keyboard nav | 4 | Skip link present and first in order; sheet traps focus (Radix). |
| Alt text / semantics | 4.5 | All images have `alt`; one h1 per page; main/nav/header/footer present. Footer uses h3 right after h1/h2 (acceptable, low impact). |
| Forms | 3.5 | Contact form is a cross-origin Jotform iframe with a title and email fallback; fixed 640px height. No in-site labelled inputs to fail. |
| SEO/meta | 3.5 | Titles, descriptions, canonicals, OG, JSON-LD on content pages. Legal pages have no JSON-LD, and the privacy page publishes "[Draft — Not for publication]" as indexable. |
| Performance (static review) | 3.5 | Both logo variants are `priority` (two preloads, one hidden). Home has 10 images without explicit width/height; next/image with `fill` is likely, so verify CLS in a prod build. |
| Console / links | 4.5 | No page errors, no broken internal routes. Only dev warning: LCP image `/pet-friendly-family.webp` lacks `loading="eager"` (full-page scroll artifact, low confidence). |

## 4. Findings

Severity: P0 = blocks a core task or is a compliance/trust failure; P1 = real usability/a11y defect; P2 = polish.

| ID | Sev | Route | Evidence | Recommendation |
| --- | --- | --- | --- | --- |
| UX-01 | P0 | `/privacy-policy` | Page renders "Last updated: [Draft — Not for publication]" and is `index, follow`. Terms page shows the same legal-page pattern. | Replace with a real date constant or remove the line; if the policy is genuinely draft, add `noindex` until approved. Needs owner confirmation of the real date. |
| UX-02 | P1 | `/` (carousel, 390 and 1440) | Slide selector `<button>`s measure 95x3px; the visible label is hidden below `md`; labels are `text-[11px]` at 50% opacity (muted-foreground on near-black, below 4.5:1 when dimmed). | Give the button `min-h-11` with padding around the 3px bar; show title at `text-xs` always or keep aria-label only; raise inactive opacity to >=70% or use `text-tertiary` solid. Keep `aria-current`. |
| UX-03 | P1 | all (mobile sheet) | Sheet close button is 16x16px (`X h-4 w-4`, no padding). | `p-3` (44px) hit area, `focus-visible:ring-2`. File `ui/sheet.tsx`. |
| UX-04 | P1 | all | Mobile menu trigger is 36x36; buttons default `min-h-9` (36px), `sm` `min-h-8` (32px); nav links 28px in sheet, 20px on desktop nav; footer links 20px. | Button: `default` and `icon` to `min-h-11`/`h-11 w-11` on touch (`min-h-11 md:min-h-9` acceptable); `sm` `min-h-10`. Nav and footer links: `py-2`/`inline-flex min-h-11 items-center` on mobile. Sheet links `py-2.5`. |
| UX-05 | P1 | all (mobile, 390) | Header has only logo and hamburger. The 24/7 phone number and "Request Housing" are two taps away (menu) on a site whose users are in an emergency. | Add a compact tap-to-call icon button (`tel:` from `CONTACT.phone.href`, `aria-label="Call Nova Havens 24/7"`, 44px) beside the menu trigger below `lg`. Track with existing `TrackedAnchor`. |
| UX-06 | P1 | all | Nav links and footer links show the browser default `outline: auto` (first Tab stops show a near-black ring, invisible on the dark background); only buttons use the gold ring. Skip link outline is rgb(16,16,16). | Add one global rule in `globals.css`: `:focus-visible { outline: 2px solid hsl(var(--ring)); outline-offset: 2px; }` inside `@layer base`, and keep component ring utilities. |
| UX-07 | P1 | `/blog` | Category filter buttons are 38px tall; "Read More" link 20px tall; card title link only covers the title. | Filter: `min-h-11`; "Read More": `min-h-11 inline-flex`; optional stretched link on the card title (`after:absolute after:inset-0`, card `relative`). Keep `aria-pressed`. |
| UX-08 | P1 | `/contact` | Phone and email links are 28px tall; hero is left-aligned while Blog/About/Team heroes are centered (inconsistent entry point); Jotform iframe has fixed 640px height, so the form scrolls inside a frame on mobile and can reflow late (CLS). | Contact links `min-h-11 inline-flex items-center`. Reserve iframe height with `min-h` per breakpoint (taller on mobile, e.g. 900px) and keep the email fallback visible. Hero alignment: choose one (recommend left-aligned on all inner heroes, or center contact) and record in BRAND.md. |
| UX-09 | P2 | `/` | Hero is `min-h-[100dvh]` with `pt-16`, leaving ~250px empty above the tag on a 390x844 phone; first content (stats card) starts below the fold. | `min-h-[calc(100dvh-4rem)]` on mobile or `md:min-h-[100dvh]` only; keeps CTAs in first screen and pulls proof (60,000+) up. |
| UX-10 | P2 | `/` | Both `Logo` images use `priority`; only one is visible per breakpoint, so a second image is preloaded for nothing. | Keep `priority` on the horizontal logo only on `sm+` is not expressible; instead drop `priority` on the mark or use a single `<picture>`-style `sizes`. Low risk, measure in a prod build first. |
| UX-11 | P2 | `/`, `/about-us`, blog, footer | 31 `text-xs` and two `text-[11px]` used for readable content (stat captions, dates, legends, slide labels). BRAND.md says body 16-18px. | Use `text-sm` for any text a user needs to read (stat captions, map legend, dates). Keep `text-xs` for tags only. Remove arbitrary `text-[11px]`. |
| UX-12 | P2 | footer | Social icons use `opacity-70` plus `text-muted-foreground`, icons 24px with no padding (24px target). Footer headings are h3 with no preceding h2. | Wrap icons in `p-2.5` (44px), remove opacity (use `text-muted-foreground hover:text-primary`). Optionally render footer headings as `<p class="font-semibold">` or h2 so heading outline is clean. |
| UX-13 | P2 | `/terms-of-service` | Section 4 "Limitations of Liability" and section 7 "Limitation of Liability" are duplicate headings (confusing, duplicate anchor risk). | Merge or rename section 7; needs legal owner sign-off, so do not change legal meaning. |
| UX-14 | P2 | 404 | Two `robots` meta tags emitted (`noindex` and `noindex, follow`); page itself is fine (h1, nav, recovery links present, status 404). | Emit one robots directive. Add a primary "Request Housing"/"Call" CTA to the 404 for emergency visitors. |
| UX-15 | P2 | legal pages | No JSON-LD or breadcrumbs on privacy/terms (all other content pages have JSON-LD). | Add `BreadcrumbList` via existing `lib/seo.ts` helpers; low priority. |
| UX-16 | P2 | `/` | Dev warning: LCP candidate `/pet-friendly-family.webp` without `loading="eager"` (likely scroll artifact in full-page capture). 10 images lack explicit `width`/`height` attributes (verify they use `fill` + sized wrapper). | Verify in `pnpm build && pnpm start` with Lighthouse mobile; add `sizes` and aspect-ratio wrappers where missing. No change if CLS < 0.1. |
| UX-17 | P2 | `/` hero (390) | Dev-only: the Next dev indicator overlaps content in screenshots. Not a production issue. | None (noted to avoid false reports). |

What works well: single clear accent color applied consistently, strong h1s and copy voice, skip link, landmarks, one h1 per route, no horizontal scroll at 390, `aria-pressed`/`aria-current` used correctly, map has real alt text and text metro list, reduced-motion respected for marquee/reveal, contact has a phone and email fallback.

## 5. Sub-agent TODOs

Four packages with disjoint file sets; they can run in parallel. Each agent must run `pnpm --filter @nova-havens/web lint && pnpm --filter @nova-havens/web typecheck` and re-check at 390 and 1440. Do not touch `src/content/team.ts`, `src/lib/team.ts`, or the team page. Use token classes only (no hex).

### WP1: Global chrome, tap targets, focus (UX-03, 04, 05, 06, 12)

Files (exclusive): `apps/web/src/components/ui/button.tsx`, `apps/web/src/components/ui/sheet.tsx`, `apps/web/src/components/layout/navbar.tsx`, `apps/web/src/components/layout/footer.tsx`, `apps/web/src/components/layout/logo.tsx`, `apps/web/src/styles/globals.css`, `apps/web/src/app/layout.tsx`.

- [ ] Add global `:focus-visible` outline (2px, `--ring`, offset 2px) in `globals.css` base layer; confirm skip link, nav, footer links show a gold ring on dark.
- [ ] Button sizes: `default` min height 44px on touch (`min-h-11 md:min-h-9` is acceptable), `sm` >= 40px, `icon` 44px; verify navbar (h-16) still fits.
- [ ] Sheet close: 44px hit area, `focus-visible` ring.
- [ ] Navbar: add mobile tap-to-call icon button (44px, `aria-label`, `CONTACT.phone.href`, tracked) left of the menu trigger; menu trigger 44px; sheet nav links `min-h-11`.
- [ ] Desktop nav links: `py-2` (padding without changing visual layout) so target >= 32px; footer links and social icons >= 44px on mobile; remove `opacity-70` on icons.
- [ ] Logo: avoid preloading the hidden variant if it can be done without layout shift (optional; measure first).
- Acceptance: no interactive element < 44px tall at 390 in header, sheet, footer (Playwright bounding-box probe); gold focus ring visible on every Tab stop in header/footer; header at 390 shows logo, call button, menu with no overflow; Lighthouse a11y does not drop; existing smoke tests (`pnpm test:smoke`) pass.

### WP2: Home page and carousel (UX-02, 09, 11, 16)

Files (exclusive): `apps/web/src/app/page.tsx`, `apps/web/src/components/home/showcase-carousel.tsx`, `apps/web/src/components/home/pet-counters.tsx`, `apps/web/src/components/home/partners-marquee.tsx`, `apps/web/src/components/home/us-coverage-map.tsx`, `apps/web/src/components/home/reviews-carousel.tsx`, `apps/web/src/components/home/how-it-works-tabs.tsx`.

- [ ] Carousel selector buttons: >= 44px tap area (padding around the 3px progress bar), label `text-xs`+ and solid readable color; inactive state opacity >= 70% or non-opacity styling; keep `aria-label`/`aria-current`.
- [ ] Hero: `min-h-[calc(100dvh-4rem)]` (or md-only 100dvh); confirm CTAs and tag are in the first mobile viewport and no CTA is pushed below the fold.
- [ ] Replace `text-[11px]` and informational `text-xs` (stat captions, map legend, metro list) with `text-sm`; keep tags small.
- [ ] Reviews carousel arrows and tabs triggers >= 44px; verify `how-it-works-tabs` triggers.
- [ ] Verify image sizing: every `<Image>` has width/height or a sized `fill` wrapper with `sizes`; add `priority`/`loading="eager"` only to the single LCP image.
- Acceptance: at 390 the carousel selector buttons and arrows measure >= 44px; computed contrast of slide labels >= 4.5:1; no horizontal scroll; CLS < 0.1 in a production build (Lighthouse mobile); no new console warnings; `data-testid`s unchanged.

### WP3: Blog, contact, 404, About (UX-07, 08, 14)

Files (exclusive): `apps/web/src/components/blog/blog-list.tsx`, `apps/web/src/components/blog/post-body.tsx`, `apps/web/src/app/blog/page.tsx`, `apps/web/src/app/blog/[slug]/page.tsx`, `apps/web/src/app/contact/page.tsx`, `apps/web/src/components/contact/contact-form-embed.tsx`, `apps/web/src/app/not-found.tsx`, `apps/web/src/app/about-us/page.tsx`, `apps/web/src/components/shared/faq-accordion.tsx`.

- [ ] Blog filters `min-h-11`; "Read More" and "Back to Blog"/"More articles" links >= 44px; stretched card link; keep `aria-pressed`.
- [ ] Contact: phone/email links `min-h-11`; iframe wrapper with per-breakpoint `min-h` to avoid inner-scroll and layout shift; keep email fallback.
- [ ] Align inner-page hero alignment across Contact/About/Blog (decide one, apply, note in BRAND.md only if the owner agrees).
- [ ] 404: single primary CTA (Request Housing or call) in addition to existing links; ensure only one robots meta is emitted (coordinate: `not-found.tsx` only; do not edit `lib/seo.ts`).
- [ ] About: "Meet the people behind the work" link >= 44px (do not edit team page).
- [ ] FAQ accordion summary rows >= 44px with visible `focus-visible` ring.
- Acceptance: at 390 no tap target < 44px on `/blog`, a post, `/contact`, `/about-us`, 404; contact form visible without internal scroll jump on first load; Tab order logical; heading order unchanged; one robots meta on 404; smoke tests pass.

### WP4: SEO, legal content, tests (UX-01, 13, 15)

Files (exclusive): `apps/web/src/app/privacy-policy/page.tsx`, `apps/web/src/app/terms-of-service/page.tsx`, `apps/web/src/components/shared/legal-page.tsx`, `apps/web/src/lib/seo.ts`, `apps/web/src/app/sitemap.ts`, `apps/web/tests/` (new spec only).

- [ ] Replace "[Draft — Not for publication]" with an approved date constant (ask owner for the real date; if unknown, add `robots: noindex` via `pageMetadata` until confirmed and flag in PR description).
- [ ] Terms: resolve duplicate "Limitations of Liability" heading (rename/merge without changing legal meaning; flag for legal review).
- [ ] Add `BreadcrumbList` JSON-LD to legal pages via existing helpers in `lib/seo.ts`.
- [ ] Confirm sitemap includes all indexable routes and excludes `/maps/*.svg` handlers and 404.
- [ ] Add a Playwright smoke spec (`apps/web/tests/a11y-basics.spec.ts`) that, for each route at 390 and 1440, asserts: one h1, no horizontal overflow, every `img` has `alt`, header/main/footer present, skip link exists.
- Acceptance: no public text containing "Draft" or "Not for publication"; `pnpm --filter @nova-havens/web test:smoke` passes including the new spec; legal pages emit valid JSON-LD; `/privacy-policy` robots matches the owner decision.

### Cross-package rules

- WP1 owns `layout.tsx` and `globals.css`; nobody else edits them.
- No package edits `docs/BRAND.md` except as noted in WP3, and only with owner agreement.
- Suggested merge order: WP1, then WP2/WP3/WP4 in any order (no shared files).

## 6. Out of scope and open questions

- Real "last updated" date and legal approval of the policies (UX-01, UX-13) need the owner.
- Screen reader testing and field Core Web Vitals should follow after merge.
- Light theme exists in tokens but the site forces dark; no audit of light mode.
