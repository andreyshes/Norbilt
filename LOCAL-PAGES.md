# Norbilt.com — Phase B Proposal: Local City × Service Pages

**Status: PROPOSAL ONLY.** Nothing in this file has been applied — no robots/noindex, canonical, sitemap, or URL changes were made in this pass. This is Andrey's review document for `app/locations/[city]/[service]/page.tsx` (193 generated pages).

## Summary

- **Total city × service pages:** 193
- **Keep indexed (A/B/C proof exists):** 30
- **Keep indexed for now — needs proof (D only, already ranking):** 5
- **Propose noindex, follow:** 158
  - Vancouver pages deferring to their `/services/{slug}` pillar: 7
  - kitchen-bath duplicates of bathroom-remodel/kitchen-remodel city pages: 12
  - Everything else (no proof, not ranking, not Vancouver, not kitchen-bath): 139
- **Sitemap entries for this page type — now:** 180 · **proposed:** 35
  - Note: `vancouver/kitchen-bath` has testimonial proof (A) and should be *added* to the sitemap for the first time (it's currently indexable but absent from the sitemap).

### By service

| Service | Pages | Keep | Keep-for-now | Noindex |
|---|---|---|---|---|
| bathroom-remodel | 13 | 1 | 1 | 11 |
| commercial | 9 | 0 | 0 | 9 |
| construction-defect-repair | 13 | 8 | 0 | 5 |
| crown-molding | 2 | 0 | 0 | 2 |
| door-window | 13 | 1 | 0 | 12 |
| drywall-repair | 13 | 0 | 0 | 13 |
| finish-carpentry | 13 | 0 | 0 | 13 |
| flooring | 13 | 2 | 0 | 11 |
| general-contractor | 13 | 7 | 0 | 6 |
| handyman | 13 | 1 | 0 | 12 |
| home-additions | 13 | 2 | 0 | 11 |
| home-renovation | 13 | 6 | 0 | 7 |
| home-repair | 13 | 1 | 1 | 11 |
| kitchen-bath | 13 | 1 | 0 | 12 |
| kitchen-remodel | 13 | 0 | 3 | 10 |
| lighting | 13 | 0 | 0 | 13 |

### By city

| City | Pages | Keep | Keep-for-now | Noindex |
|---|---|---|---|---|
| Vancouver | 16 | 9 | 0 | 7 |
| Camas | 16 | 5 | 0 | 11 |
| Ridgefield | 15 | 2 | 0 | 13 |
| Battle Ground | 15 | 4 | 0 | 11 |
| Washougal | 15 | 1 | 1 | 13 |
| Brush Prairie | 14 | 1 | 0 | 13 |
| Felida | 14 | 1 | 0 | 13 |
| Hazel Dell | 15 | 3 | 1 | 11 |
| Salmon Creek | 15 | 0 | 2 | 13 |
| Five Corners | 14 | 0 | 0 | 14 |
| Orchards | 15 | 0 | 1 | 14 |
| Mill Plain | 15 | 2 | 0 | 13 |
| Lake Shore | 14 | 2 | 0 | 12 |

## Per-page detail (all 193 pages)

Flags: **A** = testimonial proof (name listed) · **B** = project proof (none exist yet) · **C** = qualifying local write-up (≥120 words, <50% overlap with other cities for the same service; lowercase **c** shown if an intro exists but doesn't clear the threshold) · **D** = already ranking at avg. position ≤15 per the Sep 16–Dec 15, 2026 GSC export (lowercase **d** if it has impressions but ranks past position 15).

| URL | In sitemap now | Flags & detail | Proposed action | Defers to |
|---|---|---|---|---|
| `/locations/battle-ground/bathroom-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/brush-prairie/bathroom-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/bathroom-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/felida/bathroom-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/bathroom-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/bathroom-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/lake-shore/bathroom-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/bathroom-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/bathroom-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/bathroom-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/bathroom-remodel` | y | D: GSC 53 impr @ pos 13.6 | Keep indexed for now — needs proof | — |
| `/locations/vancouver/bathroom-remodel` | y | A: testimonial(s) David, Ruvim C., Moses | Keep indexed | — |
| `/locations/washougal/bathroom-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/battle-ground/commercial` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/commercial` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/commercial` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/commercial` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/commercial` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/commercial` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/commercial` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/commercial` | y | — | Noindex, follow (Vancouver overlap) | /services/commercial |
| `/locations/washougal/commercial` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/battle-ground/construction-defect-repair` | y | C: intro 126w, max overlap 3.3% (vs camas) | Keep indexed | — |
| `/locations/brush-prairie/construction-defect-repair` | y | C: intro 121w, max overlap 5.1% (vs felida) | Keep indexed | — |
| `/locations/camas/construction-defect-repair` | y | C: intro 123w, max overlap 3.4% (vs battle-ground) | Keep indexed | — |
| `/locations/felida/construction-defect-repair` | y | c (below threshold): intro 118w, max overlap 5.3% (vs brush-prairie) | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/construction-defect-repair` | y | c (below threshold): intro 101w, max overlap 11.3% (vs hazel-dell) | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/construction-defect-repair` | y | C: intro 124w, max overlap 9.2% (vs five-corners) | Keep indexed | — |
| `/locations/lake-shore/construction-defect-repair` | y | C: intro 124w, max overlap 5.8% (vs five-corners) | Keep indexed | — |
| `/locations/mill-plain/construction-defect-repair` | y | c (below threshold): intro 111w, max overlap 8.4% (vs salmon-creek) | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/construction-defect-repair` | y | c (below threshold): intro 102w, max overlap 7.1% (vs five-corners) | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/construction-defect-repair` | y | C: intro 126w, max overlap 4.1% (vs vancouver) | Keep indexed | — |
| `/locations/salmon-creek/construction-defect-repair` | y | c (below threshold): intro 98w, max overlap 9.6% (vs mill-plain) | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/construction-defect-repair` | y | C: intro 131w, max overlap 3.9% (vs ridgefield) | Keep indexed | — |
| `/locations/washougal/construction-defect-repair` | y | C: intro 125w, max overlap 3.3% (vs vancouver) | Keep indexed | — |
| `/locations/camas/crown-molding` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/crown-molding` | y | — | Noindex, follow (Vancouver overlap) | /services/crown-molding |
| `/locations/battle-ground/door-window` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/brush-prairie/door-window` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/door-window` | y | A: testimonial(s) Joey D. | Keep indexed | — |
| `/locations/felida/door-window` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/door-window` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/door-window` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/lake-shore/door-window` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/door-window` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/door-window` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/door-window` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/door-window` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/door-window` | y | d (pos >15): GSC 60 impr @ pos 30.3 | Noindex, follow (Vancouver overlap) | /services/door-window |
| `/locations/washougal/door-window` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/battle-ground/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/brush-prairie/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/felida/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/lake-shore/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/drywall-repair` | y | — | Noindex, follow (Vancouver overlap) | /services/drywall-repair |
| `/locations/washougal/drywall-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/battle-ground/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/brush-prairie/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/felida/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/lake-shore/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/finish-carpentry` | y | — | Noindex, follow (Vancouver overlap) | /services/finish-carpentry |
| `/locations/washougal/finish-carpentry` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/battle-ground/flooring` | y | A: testimonial(s) David B. | Keep indexed | — |
| `/locations/brush-prairie/flooring` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/flooring` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/felida/flooring` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/flooring` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/flooring` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/lake-shore/flooring` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/flooring` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/flooring` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/flooring` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/flooring` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/flooring` | y | A: testimonial(s) Mike, Roman K. | Keep indexed | — |
| `/locations/washougal/flooring` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/battle-ground/general-contractor` | y | C: intro 127w, max overlap 4.9% (vs washougal) | Keep indexed | — |
| `/locations/brush-prairie/general-contractor` | y | c (below threshold): intro 117w, max overlap 3.5% (vs salmon-creek) | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/general-contractor` | y | C: intro 125w, max overlap 0.8% (vs ridgefield) | Keep indexed | — |
| `/locations/felida/general-contractor` | y | c (below threshold): intro 118w, max overlap 3.5% (vs battle-ground) | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/general-contractor` | y | c (below threshold): intro 117w, max overlap 6.2% (vs lake-shore) | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/general-contractor` | y | C: intro 124w, max overlap 9.2% (vs salmon-creek) | Keep indexed | — |
| `/locations/lake-shore/general-contractor` | y | C: intro 129w, max overlap 5.6% (vs five-corners) | Keep indexed | — |
| `/locations/mill-plain/general-contractor` | y | C: intro 127w, max overlap 4.1% (vs five-corners) | Keep indexed | — |
| `/locations/orchards/general-contractor` | y | c (below threshold): intro 112w, max overlap 4.6% (vs five-corners) | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/general-contractor` | y | C: intro 123w, max overlap 4.2% (vs battle-ground) | Keep indexed | — |
| `/locations/salmon-creek/general-contractor` | y | c (below threshold): intro 108w, max overlap 10.6% (vs hazel-dell) | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/general-contractor` | y | A: testimonial(s) Taylor K.; C: intro 141w, max overlap 0.7% (vs brush-prairie) | Keep indexed | — |
| `/locations/washougal/general-contractor` | y | c (below threshold): intro 118w, max overlap 5.3% (vs battle-ground) | Noindex, follow (remove from sitemap) | — |
| `/locations/battle-ground/handyman` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/brush-prairie/handyman` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/handyman` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/felida/handyman` | y | d (pos >15): GSC 34 impr @ pos 23.2 | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/handyman` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/handyman` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/lake-shore/handyman` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/handyman` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/handyman` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/handyman` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/handyman` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/handyman` | y | A: testimonial(s) M. Taylor, Dennis, Sam Y., Susan; d (pos >15): GSC 45 impr @ pos 22.6 | Keep indexed | — |
| `/locations/washougal/handyman` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/battle-ground/home-additions` | y | c (below threshold): intro 108w, max overlap 9.6% (vs vancouver) | Noindex, follow (remove from sitemap) | — |
| `/locations/brush-prairie/home-additions` | y | c (below threshold): intro 112w, max overlap 1.9% (vs felida) | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/home-additions` | y | C: intro 123w, max overlap 1.7% (vs ridgefield) | Keep indexed | — |
| `/locations/felida/home-additions` | y | c (below threshold): intro 113w, max overlap 7.3% (vs salmon-creek) | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/home-additions` | y | c (below threshold): intro 84w, max overlap 19.0% (vs lake-shore) | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/home-additions` | y | c (below threshold): intro 112w, max overlap 18.5% (vs lake-shore) | Noindex, follow (remove from sitemap) | — |
| `/locations/lake-shore/home-additions` | y | c (below threshold): intro 91w, max overlap 23.0% (vs hazel-dell) | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/home-additions` | y | c (below threshold): intro 100w, max overlap 2.1% (vs vancouver) | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/home-additions` | y | c (below threshold): intro 80w, max overlap 13.2% (vs lake-shore) | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/home-additions` | y | c (below threshold): intro 119w, max overlap 8.7% (vs washougal) | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/home-additions` | y | c (below threshold): intro 105w, max overlap 9.9% (vs hazel-dell) | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/home-additions` | y | C: intro 122w, max overlap 8.5% (vs battle-ground) | Keep indexed | — |
| `/locations/washougal/home-additions` | y | c (below threshold): intro 108w, max overlap 9.6% (vs ridgefield) | Noindex, follow (remove from sitemap) | — |
| `/locations/battle-ground/home-renovation` | y | C: intro 124w, max overlap 4.2% (vs camas) | Keep indexed | — |
| `/locations/brush-prairie/home-renovation` | y | c (below threshold): intro 114w, max overlap 1.8% (vs vancouver) | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/home-renovation` | y | C: intro 133w, max overlap 3.9% (vs battle-ground) | Keep indexed | — |
| `/locations/felida/home-renovation` | y | C: intro 121w, max overlap 2.6% (vs hazel-dell) | Keep indexed | — |
| `/locations/five-corners/home-renovation` | y | c (below threshold): intro 93w, max overlap 5.6% (vs orchards) | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/home-renovation` | y | C: intro 120w, max overlap 2.6% (vs felida) | Keep indexed | — |
| `/locations/lake-shore/home-renovation` | y | c (below threshold): intro 113w, max overlap 2.8% (vs ridgefield) | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/home-renovation` | y | C: intro 125w, max overlap 0.8% (vs orchards) | Keep indexed | — |
| `/locations/orchards/home-renovation` | y | c (below threshold): intro 97w, max overlap 5.4% (vs five-corners) | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/home-renovation` | y | c (below threshold): intro 111w, max overlap 2.8% (vs battle-ground) | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/home-renovation` | y | c (below threshold): intro 99w, max overlap 4.2% (vs five-corners) | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/home-renovation` | y | A: testimonial(s) Taylor K.; C: intro 122w, max overlap 1.7% (vs brush-prairie); d (pos >15): GSC 30 impr @ pos 44.0 | Keep indexed | — |
| `/locations/washougal/home-renovation` | y | c (below threshold): intro 119w, max overlap 0.9% (vs camas) | Noindex, follow (remove from sitemap) | — |
| `/locations/battle-ground/home-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/brush-prairie/home-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/home-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/felida/home-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/home-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/home-repair` | y | D: GSC 36 impr @ pos 10.6 | Keep indexed for now — needs proof | — |
| `/locations/lake-shore/home-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/home-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/home-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/home-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/home-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/home-repair` | y | A: testimonial(s) M. Taylor, Dennis, Sam Y., Susan | Keep indexed | — |
| `/locations/washougal/home-repair` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/battle-ground/kitchen-bath` | n | — | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/brush-prairie/kitchen-bath` | n | — | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/camas/kitchen-bath` | n | — | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/felida/kitchen-bath` | n | — | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/five-corners/kitchen-bath` | n | — | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/hazel-dell/kitchen-bath` | n | — | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/lake-shore/kitchen-bath` | n | — | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/mill-plain/kitchen-bath` | n | — | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/orchards/kitchen-bath` | n | d (pos >15): GSC 238 impr @ pos 29.6 · **flagged: 238 impr/pos 29.6 — orchards/kitchen-remodel already ranks at pos 5.4, consider consolidating signal there** | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/ridgefield/kitchen-bath` | n | — | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/salmon-creek/kitchen-bath` | n | — | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/vancouver/kitchen-bath` | n | A: testimonial(s) David, Ruvim C., Moses | Keep indexed | — |
| `/locations/washougal/kitchen-bath` | n | — | Noindex, follow (kitchen-bath duplicate) | bathroom-remodel & kitchen-remodel city pages |
| `/locations/battle-ground/kitchen-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/brush-prairie/kitchen-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/kitchen-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/felida/kitchen-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/kitchen-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/kitchen-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/lake-shore/kitchen-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/kitchen-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/kitchen-remodel` | y | D: GSC 22 impr @ pos 5.4 | Keep indexed for now — needs proof | — |
| `/locations/ridgefield/kitchen-remodel` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/kitchen-remodel` | y | D: GSC 37 impr @ pos 14.3 | Keep indexed for now — needs proof | — |
| `/locations/vancouver/kitchen-remodel` | y | — | Noindex, follow (Vancouver overlap) | /services/kitchen-remodel |
| `/locations/washougal/kitchen-remodel` | y | D: GSC 74 impr @ pos 9.8 | Keep indexed for now — needs proof | — |
| `/locations/battle-ground/lighting` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/brush-prairie/lighting` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/camas/lighting` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/felida/lighting` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/five-corners/lighting` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/hazel-dell/lighting` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/lake-shore/lighting` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/mill-plain/lighting` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/orchards/lighting` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/ridgefield/lighting` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/salmon-creek/lighting` | y | — | Noindex, follow (remove from sitemap) | — |
| `/locations/vancouver/lighting` | y | — | Noindex, follow (Vancouver overlap) | /services/lighting |
| `/locations/washougal/lighting` | y | — | Noindex, follow (remove from sitemap) | — |

## Fastest wins

Pages that are one testimonial or one project away from qualifying for **Keep indexed** — i.e. Andrey already has a matching city/service, or is one documented job away. Ordered by how close they are.

### Already ranking, just needs a testimonial or project (currently "keep for now")
| URL | GSC impressions / position | What would flip it to a permanent keep |
|---|---|---|
| `/locations/salmon-creek/bathroom-remodel` | 53 / 13.6 | A testimonial or documented project from a Salmon Creek bathroom remodel customer |
| `/locations/hazel-dell/home-repair` | 36 / 10.6 | A testimonial or documented project from a Hazel Dell home repair customer |
| `/locations/orchards/kitchen-remodel` | 22 / 5.4 | A testimonial or documented project from an Orchards kitchen remodel customer |
| `/locations/salmon-creek/kitchen-remodel` | 37 / 14.3 | A testimonial or documented project from a Salmon Creek kitchen remodel customer |
| `/locations/washougal/kitchen-remodel` | 74 / 9.8 | A testimonial or documented project from a Washougal kitchen remodel customer |

### Cities where Andrey has a review for the service, but the page fails on wording (none found)
No cases found where a testimonial exists for a city+service pair but the page was excluded for wording reasons — the A/B/C rule as specified counts a testimonial directly, with no wording gate. If Andrey has additional reviews not yet in `content/testimonials.ts` for any Noindex city below, adding them there is the fastest way to flip that page to "Keep indexed":

- Any Camas or Battle Ground review for a service other than the one testimonial each currently has (Camas: door-window only; Battle Ground: flooring only) would immediately qualify that city/service page.
- The 10 cities with **zero** testimonials at all (Ridgefield, Washougal, Brush Prairie, Felida, Hazel Dell, Salmon Creek, Five Corners, Orchards, Mill Plain, Lake Shore) are the highest-leverage gap — a single review from any of these cities, for any service, immediately qualifies that one page and is the cheapest way to convert a noindexed page back on.

## Testimonial → service mapping used

Taken directly from the task doc. Flag if any of this should be corrected — in particular, the "Remodeling" tag is applied to both `home-renovation` and `general-contractor`, which is a broad assumption worth confirming.

| Testimonial `service` tag | Maps to page service(s) |
|---|---|
| Bathroom Remodel, Bathroom Tile | bathroom-remodel (also counts for kitchen-bath) |
| Kitchen Remodel (none exist yet) | kitchen-remodel (also counts for kitchen-bath) |
| Flooring Installation, Flooring & Baseboards | flooring |
| Home Repairs | home-repair and handyman |
| Doors & Windows | door-window |
| Remodeling | home-renovation and general-contractor |
| Interior Painting, Fence Staining, Mini Split Installation | no matching page — not counted |

**Testimonials actually on hand (15 total, from `content/testimonials.ts`):** 12 are Vancouver, 1 Camas (Doors & Windows), 1 Battle Ground (Flooring & Baseboards), and the remaining 1 Vancouver entry is a duplicate "Home Repairs" tag. The other 10 cities in `locationsData` have no testimonial at all yet.
