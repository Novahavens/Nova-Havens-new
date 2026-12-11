/**
 * blog.ts — the blog content source.
 *
 * Posts are authored here today. The `getAllPosts()` / `getPostBySlug()`
 * accessors in src/content/source.ts are the ONLY way pages read posts, so a
 * CMS can replace this file later without touching the UI (see docs/CMS.md).
 */

import { BLOG_CATEGORIES, BLOG_CTAS, BLOG_MOTIFS } from './categories';

export { BLOG_CATEGORIES };

export type BlogPostMotif = (typeof BLOG_MOTIFS)[number];

/**
 * Per-post closing CTA. Buttons must use these exact labels and point at the
 * shared Jotform URLs in src/config/site.ts:
 * - "housing"  → "Submit a housing request"
 * - "property" → "Submit your property"
 * - "none"     → no CTA card (e.g. posts where a phone call is the action)
 */
export type BlogPostCta = (typeof BLOG_CTAS)[number];

export interface BlogPost {
  id: number;
  slug: string;
  category: string;
  title: string;
  date: string;
  dateISO: string;
  /** YYYY-MM-DD of the last material edit. Drives dateModified and sitemap lastmod; defaults to dateISO. */
  updatedISO?: string;
  excerpt: string;
  keywords: string[];
  /** Optional override for the social image. Defaults to the generated /blog/<slug>/opengraph-image. */
  image?: string;
  /**
   * Motif drawn on the generated Open Graph image (src/app/blog/[slug]/opengraph-image.tsx).
   * Falls back to a category default when omitted.
   */
  motif?: BlogPostMotif;
  author?: {
    name: string;
    role: string;
  };
  cta: BlogPostCta;
  /**
   * Body conventions (enforced by the post renderer and the FAQ parser in
   * src/lib/faq-parser.ts):
   * - The first block is a "> " blockquote rendered as the "Quick summary"
   *   callout — the summary text must appear there verbatim.
   * - H2 headings ("## ...") are phrased as questions; the first sentence
   *   beneath each one answers the question completely before elaborating.
   * - A "## Frequently Asked Questions" section of "**Question?**" blocks at
   *   the end generates the FAQPage JSON-LD automatically.
   *
   * Absolute content rules for every post:
   * - Never state, estimate or imply what any specific policy covers, what
   *   limits apply, how long coverage lasts, or whether an adjuster's
   *   decision was correct — direct the reader to their carrier or adjuster.
   * - Never state a total property count. "47 states" is verified and may be
   *   used; a property count must not appear.
   */
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: 'details-that-speed-up-housing-placement',
    motif: 'checklist',
    category: 'For Insurance Professionals',
    title: 'Seven Details That Speed Up a Housing Placement',
    date: 'August 13, 2026',
    dateISO: '2026-08-13',
    keywords: [
      'housing placement speed',
      'temporary housing request',
      'insurance housing intake',
      'ALE housing requirements',
      'adjuster housing request',
      'housing placement delay',
    ],
    excerpt:
      'The single biggest cause of delay in a housing placement is incomplete requirements, not availability. Seven fields do most of the work, and a request with all seven can be matched immediately.',
    cta: 'housing',
    content: `> The single biggest cause of delay in a housing placement is incomplete requirements, not availability. Seven fields do most of the work: preferred city and state, bedrooms and bathrooms needed, occupancy counts, pet details, accessibility requirements, desired move-in date, and estimated duration. A request with all seven can be matched immediately. A request missing two or three usually means a phone call before anything moves.

## What information matters most?

Seven fields determine whether a housing request can be matched on the first pass: preferred city and state, bedrooms and bathrooms needed, occupancy counts, pet details, accessibility requirements, desired move-in date, and estimated duration. Everything else is refinement. Here is why each one changes the match.

**Preferred city and state.** The preferred location often differs from the damaged address. Families choose by school catchment, workplace or relatives nearby, and not always by the street they were displaced from. A request that supplies only the loss address can send the search to the wrong area.

**Bedrooms and bathrooms needed.** Occupancy counts alone are insufficient. Five people could be a couple with three children or five adults; those are different properties. Occupancy counts combined with bedroom and bathroom needs give a coordinator enough to search.

**Occupancy counts.** The number of people, with adults and children counted separately where possible, decides the bed setup, and a coordinator checks it against the property's capacity before proposing anything.

**Pet details.** Give the number, type, breed and weight. Breed and weight are what determine which properties will accept an animal, so "two pets" is not actionable where "two cats, both under 10 lb" is.

**Accessibility requirements.** Examples are step-free entry, a ground-floor bedroom and a walk-in shower. A property either has them or it does not. They eliminate most options at once, which is why they need to be known before the search starts.

**Desired move-in date.** This sets how fast the search must go and tells property owners when the home must be ready.

**Estimated duration.** Owners make availability decisions on term length. A one-month request and a nine-month request match different properties, even on the same street. An owner holding a property open for a longer placement will often decline a short one, and vice versa, so an honest estimate at intake produces a real match instead of a provisional one.

## What slows things down most?

Missing pet details and missing accessibility requirements slow placements the most, in that order. Both tend to surface late, after a property has been identified, and both can invalidate a match that otherwise worked. A home selected on Monday goes back to zero on Wednesday when the 70-pound dog or the step-free entry requirement appears for the first time.

Both are details people assume will be flexible, and they rarely are. Pet acceptance is a property owner's decision, and accessibility is a physical fact about the building. Neither can be negotiated after the fact, so both belong in the first submission rather than the follow-up call.

## What if you don't have everything?

Submit anyway. A partial request that has been submitted moves sooner than a complete request left in a draft email. The team follows up on gaps directly, and the request is logged and moving in the meantime.

For urgent situations, such as a family with nowhere to sleep tonight, call (629) 401-0054 rather than submitting a form.

## Frequently Asked Questions

**Who can submit a housing request?**
Anyone involved in the placement: the adjuster, a carrier representative, or the family itself. All requests land in the same intake queue and receive the same handling.

**Should a request wait until coverage is confirmed?**
No. The coverage determination is a separate conversation between the carrier and the policyholder, and questions about what a policy authorizes belong with the adjuster. Submitting the request early lets requirements-gathering happen in parallel rather than after.

**What happens after a request is submitted?**
A coordinator logs the request, reviews the requirements and follows up on any gaps. The coordinator then presents matched options for review before booking anything.

**How are changes handled after submission?**
Contact the coordination team with the update, such as a changed move-in date, a new pet, or a longer expected duration. Small changes early are cheap; the same changes after a property is selected often restart the match.`,
  },
  {
    id: 2,
    slug: 'hotel-or-furnished-home-adjusters-guide',
    motif: 'house',
    category: 'For Insurance Professionals',
    title: "Hotel or Furnished Home? An Adjuster's Guide to ALE Housing Options",
    date: 'August 13, 2026',
    dateISO: '2026-08-13',
    keywords: [
      'ALE housing options',
      'hotel vs furnished home',
      'adjuster housing guide',
      'temporary housing comparison',
      'insurance displacement housing',
      'extended stay vs furnished rental',
    ],
    excerpt:
      'Hotels are faster to arrange and suit short displacements. Furnished homes generally cost less per day over longer periods, accommodate families and pets better, and reduce escalation calls. The practical dividing line is expected duration.',
    cta: 'housing',
    content: `> Hotels are faster to arrange and suit short displacements. Furnished homes generally cost less per day over longer periods, accommodate families and pets better, and reduce escalation calls. The practical dividing line is expected duration: for anything beyond about two weeks, a furnished home is usually the better answer for both the file and the household.

Nova Havens coordinates housing; it does not make coverage determinations. What follows covers the practical trade-offs between housing types, not what any policy pays for.

## When is a hotel the right call?

A hotel is the right call for short or uncertain displacements. If the household may be home within days, or the loss is still being assessed and the timeline is unknown, a hotel is flexible. The household can check in tonight, then extend or check out once the timeline is known.

Hotels also suit single occupants and couples without pets, where space is not the constraint. One person in one room for four nights is a clean arrangement that needs no further engineering.

## When does a furnished home make more sense?

Once the expected duration passes roughly two weeks, a furnished home makes more sense, and several things shift at once.

**Families.** Multiple hotel rooms for a family of five is expensive and miserable: adjoining rooms, hallway negotiations, no table to sit at together. A three-bedroom home is one arrangement with one front door.

**Pets.** Pet-friendly hotels are limited, and many restrict by size or breed. A household with a large dog may find no hotel that accepts it in some areas, while furnished homes with yards or pet acceptance are a normal part of the inventory.

**Cooking.** Restaurant meals for a household over weeks become a separate expense. A kitchen changes the daily food cost and the daily routine, with breakfast at a table instead of a lobby queue.

**Normalcy.** Children in their own rooms, with a kitchen and a door that closes, generate fewer distressed calls. That shows up in the file as fewer escalations and fewer weekend phone calls. A household that can cook, do homework at a table and keep a routine does not need to ring its adjuster to ask when it can go home.

## What about the administrative difference?

A hotel is a nightly transaction that needs repeated extension; a furnished placement is arranged once for an agreed term. With a hotel, each extension is another contact and another chance for a sold-out weekend or a rate change. With a furnished placement, there is one point of contact through to the end of the claim, and extensions are handled in one conversation rather than night by night.

## How do you decide quickly?

Two questions decide it. Is this longer than two weeks? Are there children or pets? If either answer is yes, start with a furnished home. If both are no, a hotel is usually the efficient answer.

One closing note: coverage, limits and authorisation remain matters for the carrier and the policy. This guide covers which housing type works better in practice. The coverage conversation stays with the adjuster and the policyholder.

## Frequently Asked Questions

**Can a family start in a hotel and move to a furnished home?**
Yes, and it is a common pattern. A hotel covers the first nights while a furnished placement is arranged, then the household moves once. The request should note the hotel stay so the timeline is clear.

**Is a furnished home more expensive than a hotel?**
Over longer stays, furnished homes generally cost less per day than comparable hotel arrangements. The carrier, not the housing coordinator, determines what any specific policy authorizes or reimburses.

**Who handles extensions on a furnished placement?**
The coordination team handles them. When a repair timeline moves, the placement is extended in a single conversation with the same point of contact rather than renegotiated night by night at a front desk.

**What information does a placement request need?**
The essentials are the household's preferred location, size, pet details, accessibility requirements, move-in date and expected duration. The more complete the request at intake, the faster a suitable home can be matched.`,
  },
  {
    id: 3,
    slug: 'hotel-or-furnished-home-what-to-expect',
    motif: 'key',
    category: 'For Displaced Families',
    title: 'Hotel or Furnished Home? What to Expect From Each',
    date: 'August 13, 2026',
    dateISO: '2026-08-13',
    keywords: [
      'temporary housing after fire',
      'hotel vs furnished home',
      'displaced family housing',
      'what to expect temporary housing',
      'insurance housing for families',
      'furnished home after house fire',
    ],
    excerpt:
      "If you'll be out of your home for more than a couple of weeks, a furnished home usually works better than a hotel, especially with children or pets. This explains what each option is like to live in.",
    cta: 'none',
    content: `> If you'll be out of your home for more than a couple of weeks, a furnished home usually works better than a hotel, especially with children or pets. It has bedrooms, a kitchen, and space. Your adjuster decides what your policy covers; this explains what each option is like to live in.

Being told you can't go home is disorienting. The housing question usually arrives before you've had time to think. This page is not advice about your policy. Your adjuster is the right person for that. It is a plain description of what each option is like, so the choice in front of you is clearer.

## What is a hotel stay like?

A hotel is immediate, and that matters if you need somewhere tonight. You can often be checked in within hours.

The trade-off is the space. A hotel is one or two rooms. There is no kitchen, so meals come from restaurants or takeaway. For a few nights this is manageable. Over weeks it gets hard, particularly for a family. Children need room to play and somewhere quiet to sleep. Meals out three times a day wear thin, for patience and for budget. Laundry becomes a chore with no machine. And many hotels limit pets by size or breed, which can rule them out if you have animals.

None of this makes a hotel the wrong choice. For a short stay, it is often the simplest one. Know what weeks in a hotel are like before they start.

## What is a furnished home like?

A furnished home is a whole house or apartment that is already set up. The furniture is there. The beds are made. The kitchen has what you need to cook. The utilities are on before you arrive. You unpack once, and then you stay.

It feels closer to normal life. Children get their own rooms. You can cook dinner and sit at a table. You can close your own front door.

Many properties accept pets. Give the details when the request is submitted: how many pets, what type, and the breed and weight. Those details determine which homes will take them. Share those details early and the search goes straight to the homes that fit.

## Can you ask for specific things?

Yes, and it is worth doing. You can ask for a number of bedrooms. You can ask for a single-level home if someone in your household has mobility needs. You can ask for a particular area if keeping your children in the same school matters.

Tell whoever is submitting the request, whether that is your adjuster or the Nova Havens team. These things are easier to account for upfront than to change after a home has been found, so mention small requests too.

## Who decides which one you get?

Your coverage and your carrier's authorisation determine what is available to you. That conversation is with your adjuster. They can tell you what your policy provides.

Once housing is authorised, Nova Havens finds and arranges the home. You do not have to search listings or call landlords. Nova Havens brings the options to you.

If you need to speak to someone, call (629) 401-0054. Someone is available.

## Frequently Asked Questions

**How long does it take to move into a furnished home?**
Most families move in within days of the request being submitted. Your coordinator will tell you the timeline for your situation.

**What do we need to bring with us?**
Bring clothes, medications, documents, and the personal things your household needs day to day. The furniture, kitchen equipment and linens are already in the home.

**What if the home offered doesn't work for us?**
Say so. Tell the team what doesn't fit, such as the area, the layout or the stairs, and the search continues.

**Can our pets come with us?**
In many homes, yes. A large share of the properties Nova Havens works with accept pets. What matters is sharing the details at the start, including how many, what type, breed and weight, so the search only includes homes that accept them.`,
  },
];

export const BLOG_FILTERS = ['All', ...BLOG_CATEGORIES] as const;
