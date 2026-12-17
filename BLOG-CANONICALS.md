# Norbilt.com — Phase B Proposal: Blog Duplicate-Family Canonicals

**Status: PROPOSAL ONLY.** No canonical tags were changed, no redirects were added, and nothing was deleted. Word counts and overlap % are estimated by extracting visible copy (JSX text, FAQ/driver/neighborhood object fields) from each `page.tsx` and comparing 5-word shingles against the family's main guide — not a live crawl, so treat as directional rather than exact.

**Headline finding: every variant across all 7 families comes in well under the 70% overlap threshold** (worst case 21%, most under 15%). This is templated-looking content (same naming pattern, same H2 structure) that is, in practice, genuinely rewritten per city — not thin duplicate content. The proposed action below is **self-canonical (keep)** for all 45 pages; no page in this pass crosses into canonical-to-main territory.

## Rule applied

- Main guide = the Clark County version if it exists, else Vancouver, else the longest variant.
- **Self-canonical (keep)** if 5-word-shingle overlap with the main guide is < 70%, or the page has genuinely city-specific sections (neighborhood names, local permit offices, local pricing notes).
- **Canonical → main guide** if overlap ≥ 70%.
- No redirects, no deletes in any case.

## `bathroom-remodel-cost-*`

**Main guide:** `bathroom-remodel-cost-clark-county-wa` (1729 words)

| Variant | Words | Overlap vs. main | City-specific? | Proposed action | Note |
|---|---|---|---|---|---|
| `bathroom-remodel-cost-battle-ground-wa` | 1045 | 10.7% | Yes | Self-canonical (keep) |  |
| `bathroom-remodel-cost-camas-wa` | 1196 | 10.2% | Yes | Self-canonical (keep) |  |
| `bathroom-remodel-cost-clark-county-wa` | 1729 | — | — | — (this IS the main guide) |  |
| `bathroom-remodel-cost-hazel-dell-wa` | 1475 | 13.6% | Yes | Self-canonical (keep) |  |
| `bathroom-remodel-cost-ridgefield-wa` | 676 | 10.5% | Yes | Self-canonical (keep) | Shortest in its family (676w) — thin relative to siblings, though still well under the 70% overlap threshold. |
| `bathroom-remodel-cost-salmon-creek-wa` | 1604 | 2.5% | Yes | Self-canonical (keep) |  |
| `bathroom-remodel-cost-vancouver-wa` | 1483 | 21.1% | Yes | Self-canonical (keep) |  |
| `bathroom-remodel-cost-washougal-wa` | 1112 | 3.6% | Yes | Self-canonical (keep) |  |

## `kitchen-remodel-cost-*`

**Main guide:** `kitchen-remodel-cost-clark-county-wa` (1416 words)

| Variant | Words | Overlap vs. main | City-specific? | Proposed action | Note |
|---|---|---|---|---|---|
| `kitchen-remodel-cost-battle-ground-wa` | 984 | 5.5% | Yes | Self-canonical (keep) |  |
| `kitchen-remodel-cost-camas-wa` | 1404 | 14.5% | Yes | Self-canonical (keep) |  |
| `kitchen-remodel-cost-clark-county-wa` | 1416 | — | — | — (this IS the main guide) |  |
| `kitchen-remodel-cost-ridgefield-wa` | 1120 | 4.6% | Yes | Self-canonical (keep) |  |
| `kitchen-remodel-cost-salmon-creek-wa` | 1602 | 2.2% | Yes | Self-canonical (keep) |  |
| `kitchen-remodel-cost-vancouver-wa` | 1459 | 5.8% | Yes | Self-canonical (keep) |  |
| `kitchen-remodel-cost-washougal-wa` | 1276 | 3.0% | Yes | Self-canonical (keep) |  |

## `flooring-installation-cost-*`

**Main guide:** `flooring-installation-cost-clark-county-wa` (1253 words)

| Variant | Words | Overlap vs. main | City-specific? | Proposed action | Note |
|---|---|---|---|---|---|
| `flooring-installation-cost-battle-ground-wa` | 1217 | 0.8% | Yes | Self-canonical (keep) |  |
| `flooring-installation-cost-camas-wa` | 665 | 6.4% | Yes | Self-canonical (keep) | Shortest in its family (665w) — worth expanding, but not a duplicate. |
| `flooring-installation-cost-clark-county-wa` | 1253 | — | — | — (this IS the main guide) |  |
| `flooring-installation-cost-ridgefield-wa` | 1170 | 1.4% | Yes | Self-canonical (keep) |  |
| `flooring-installation-cost-salmon-creek-wa` | 1111 | 1.3% | Yes | Self-canonical (keep) |  |
| `flooring-installation-cost-vancouver-wa` | 1197 | 4.8% | Yes | Self-canonical (keep) |  |
| `flooring-installation-cost-washougal-wa` | 1344 | 0.9% | Yes | Self-canonical (keep) |  |

## `finish-carpentry-cost-*`

**Main guide:** `finish-carpentry-cost-vancouver-wa` (1164 words)

| Variant | Words | Overlap vs. main | City-specific? | Proposed action | Note |
|---|---|---|---|---|---|
| `finish-carpentry-cost-battle-ground-wa` | 1322 | 0.5% | Yes | Self-canonical (keep) |  |
| `finish-carpentry-cost-camas-wa` | 1657 | 1.7% | Yes | Self-canonical (keep) |  |
| `finish-carpentry-cost-ridgefield-wa` | 817 | 1.4% | Yes | Self-canonical (keep) |  |
| `finish-carpentry-cost-vancouver-wa` | 1164 | — | — | — (this IS the main guide) |  |

## `drywall-repair-cost-*`

**Main guide:** `drywall-repair-cost-clark-county-wa` (991 words)

| Variant | Words | Overlap vs. main | City-specific? | Proposed action | Note |
|---|---|---|---|---|---|
| `drywall-repair-cost-clark-county-wa` | 991 | — | — | — (this IS the main guide) |  |
| `drywall-repair-cost-hazel-dell-wa` | 1742 | 1.0% | Yes | Self-canonical (keep) |  |
| `drywall-repair-cost-vancouver-wa` | 643 | 3.6% | Yes | Self-canonical (keep) | Shortest in its family (643w). |

## `handyman-*` / `*-handyman-*`

**Main guide:** `handyman-cost-vancouver-wa` (1236 words)

| Variant | Words | Overlap vs. main | City-specific? | Proposed action | Note |
|---|---|---|---|---|---|
| `handyman-cost-vancouver-wa` | 1236 | — | — | — (this IS the main guide) |  |
| `handyman-services-camas-wa` | 919 | 9.8% | Yes | Self-canonical (keep) |  |
| `handyman-services-ridgefield-wa` | 886 | 10.4% | Yes | Self-canonical (keep) |  |
| `handyman-services-salmon-creek-wa` | 975 | 9.8% | Yes | Self-canonical (keep) |  |
| `handyman-services-washougal-wa` | 1438 | 12.1% | Yes | Self-canonical (keep) |  |
| `battle-ground-handyman-cost` | 1623 | 12.2% | Yes | Self-canonical (keep) |  |
| `battle-ground-handyman-what-to-expect` | 601 | 0.5% | Yes | Self-canonical (keep) | Shortest in its family (601w) and a different content type (what-to-expect, not a cost guide) — consider whether it belongs in this family at all. |

## `home-remodeling-{city}`

**Main guide:** `home-remodeling-clark-county-wa` (1419 words)

| Variant | Words | Overlap vs. main | City-specific? | Proposed action | Note |
|---|---|---|---|---|---|
| `home-remodeling-battle-ground-wa` | 850 | 0.7% | Yes | Self-canonical (keep) | Shorter than its siblings (850w) but not thin in absolute terms. |
| `home-remodeling-brush-prairie-wa` | 1738 | 0.7% | Yes | Self-canonical (keep) |  |
| `home-remodeling-camas-wa` | 1322 | 1.2% | Yes | Self-canonical (keep) |  |
| `home-remodeling-clark-county-wa` | 1419 | — | — | — (this IS the main guide) |  |
| `home-remodeling-felida-wa` | 1461 | 0.5% | Yes | Self-canonical (keep) |  |
| `home-remodeling-ridgefield-wa` | 1253 | 0.4% | Yes | Self-canonical (keep) |  |
| `home-remodeling-salmon-creek-wa` | 1426 | 0.4% | Yes | Self-canonical (keep) |  |
| `home-remodeling-vancouver-wa` | 1881 | 0.9% | Yes | Self-canonical (keep) |  |
| `home-remodeling-washougal-wa` | 1231 | 0.6% | Yes | Self-canonical (keep) |  |

## Search Console impressions on these variants

I don't have blog-post-level Search Console data — the GSC export in the task doc only covers `/locations/{city}/{service}` pages, not `/blog/*`. Andrey should cross-check blog impressions in GSC before finalizing; if any "self-canonical" variant above is actually earning meaningful impressions, that's an argument *for* keeping it self-canonical (it's already proving its own value), and if a near-70%-overlap variant is earning zero impressions, that's a candidate to reconsider even though it technically clears the threshold.

## Summary

- **Families reviewed:** 7
- **Total variants (including each family's main guide):** 45
- **Self-canonical (keep):** 45 (all of them)
- **Canonical → main guide:** 0
- **Thin-but-not-duplicate pages worth expanding (flagged above):** 5
