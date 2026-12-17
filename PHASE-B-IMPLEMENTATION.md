# Norbilt.com — Phase B Proposal: Implementation Plan

**Status: PLAN ONLY — nothing below has been applied.** This describes exactly how the approved version of `LOCAL-PAGES.md` and `BLOG-CANONICALS.md` would be turned into code, so it can be done in one reviewed step once Andrey signs off on the specific page-by-page calls (especially the `noindex_other` list — that's the one with the most judgment calls baked in).

## 1. Single source of truth: `lib/indexability.ts`

A new file exporting one function:

```ts
export function getIndexability(city: string, service: string): {
  indexable: boolean;
  reason: "testimonial" | "project" | "local-writeup" | "ranking" | "allow-list" | "default-noindex";
};
```

It computes the same A/B/C rule used in `LOCAL-PAGES.md`, reading from the same data `generateMetadata` and the page itself already import:

- **A** — `testimonialsForServices()` (already exported from `content/testimonials.ts`) filtered to the testimonial's `location` city, using the same testimonial→service mapping table printed in `LOCAL-PAGES.md`. Fix that table in one place in `indexability.ts` if Andrey corrects the mapping — don't duplicate it.
- **B** — same idea against `content/projects.ts` once it has entries (`city` + `serviceType` match). The function already checks this today; it just always returns empty until Andrey adds real projects.
- **C** — `locationsData[city].serviceIntros?.[service]` exists, is ≥120 words, and its 5-word-shingle overlap against every other city's intro for that service is <50%. This is a pure function of data already in `app/locations/data.ts` — no new content needed, just the word-count/overlap check running at build time (cheap: 16 services × 13 cities, computed once).
- **Explicit allow-list** — a plain array/set in `indexability.ts`, e.g. `ALLOW_LIST: Array<[city, service]>`, seeded from this pass with the 5 "Keep indexed for now" D-only pages (`washougal/kitchen-remodel`, `salmon-creek/bathroom-remodel`, `salmon-creek/kitchen-remodel`, `hazel-dell/home-repair`, `orchards/kitchen-remodel`) plus `vancouver/kitchen-bath` once its sitemap entry is added. Any other page Andrey wants to keep indexed despite failing A/B/C goes in this same list — it's the one manual override surface, so it doesn't silently drift from what `generateMetadata` and `sitemap.ts` agree on.

Both `generateMetadata` (robots) and `app/sitemap.ts` import and call this one function — they can never disagree, because there's only one place the rule lives.

## 2. Wiring into `generateMetadata`

In `app/locations/[city]/[service]/page.tsx`, `generateMetadata` adds:

```ts
const { indexable } = getIndexability(resolvedParams.city, resolvedParams.service);
return {
  ...existing fields...,
  robots: indexable
    ? undefined // default: index, follow
    : { index: false, follow: true },
};
```

No change to `alternates.canonical` — a noindexed page keeps its own self-referencing canonical. **Do not** point a noindexed page's canonical at the pillar — that's two conflicting signals (noindex says "don't index me," a cross-domain canonical says "this page IS that other page"); Google is told to both drop it and treat it as a duplicate, which is redundant at best and confusing at worst. Noindex alone is the correct single signal here.

## 3. Wiring into `app/sitemap.ts`

Replace the flat `cityServiceSlugs` loop (plus the separate `commercial`/`crown-molding` loops) with a loop over all city×service combinations that calls `getIndexability` and only pushes a sitemap entry when `indexable` is true. `kitchen-bath` joins the loop for the first time here — today it's generated and has metadata but is never in the sitemap at all, which is the inconsistency flagged in the background notes. Once `vancouver/kitchen-bath` is indexable (it has testimonial proof), it should appear in the sitemap like any other indexable page; the other 12 kitchen-bath pages stay out, same as any other noindexed page.

This shrinks the sitemap's city×service portion from 180 entries to the pages `LOCAL-PAGES.md` marks "Keep indexed" or "Keep indexed for now" — 35 in this pass's data, but that number moves automatically as testimonials/projects are added, since it's computed, not hand-maintained.

## 4. How a page turns back on

Two ways, both already covered above:

1. **Add a testimonial or project with a matching city + service.** Drop a new entry into `content/testimonials.ts` (matching `location` city + a `service` tag covered by the mapping table) or `content/projects.ts` (matching `city` + `serviceType`). The next build picks it up automatically — `getIndexability` re-evaluates A/B from the data files directly, nothing else to touch.
2. **Add the city+service pair to the allow-list in `indexability.ts`.** For cases where Andrey wants a page kept indexed for a reason the A/B/C/D rule doesn't capture (e.g. he knows it's about to start ranking, or there's a reason specific to that page). This is a deliberate manual override, reviewed in code, not a silent exception.

A page that currently has D only (ranking without proof) stays on the allow-list until a testimonial or project promotes it to A/B — at that point it can come off the allow-list since A/B covers it on its own, though leaving it there is harmless.

## 5. Blog canonical tags

For the 7 duplicate families in `BLOG-CANONICALS.md`, every variant this pass proposes is self-canonical — meaning **no code change is needed for this batch**, since each page's `alternates.canonical` already points at itself. The mechanism for the day a variant *does* cross the 70%-overlap line (none do today, but a future rewrite could drift toward the main guide, or a new city variant could be added as a thin copy):

```ts
// in that variant's generateMetadata
alternates: { canonical: "https://www.norbilt.com/blog/{main-guide-slug}" }
```

Just the one field changes — same pattern already used on the city×service pages, pointing at a different URL instead of the page's own. No redirect, no route removal: the thin page stays live and reachable, it just tells search engines the main guide is the canonical version of this content. This is a manual edit per page when `BLOG-CANONICALS.md` is revisited (e.g. next time Andrey adds a new city variant to one of these families) — with only 7 families and infrequent additions, a shared helper isn't worth building until there's a real batch of canonical-→-main pages to apply it to.

## Summary

- `lib/indexability.ts` — one function, computing indexable/noindex from testimonials + projects + local write-up word count/overlap + an explicit allow-list.
- `generateMetadata` and `app/sitemap.ts` both call it — same source, can't disagree.
- Turning a page back on: add a testimonial/project, or add it to the allow-list.
- Noindexed pages keep `follow` and their own self-canonical; never canonical a noindexed page to the pillar.
- Blog variants: all 45 in this pass stay self-canonical (no code change needed now); the one-line `alternates.canonical` override is the mechanism for the day a future variant crosses the 70% line.
