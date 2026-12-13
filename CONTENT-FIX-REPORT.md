# Norbilt.com — Content Fix Report

**Date:** December 2026  
**All changes uncommitted — review before merging.**

---

## STEP 0 — CONFIG Claims Removed

All CONFIG-blank values (`WA_CONTRACTOR_LICENSE_NUMBER`, `LIABILITY_INSURANCE_AMOUNT`, `BONDED`, `WORKMANSHIP_WARRANTY`, `GOOGLE_RATING`, `FAMILY_OWNED`, `SAME_WEEK_SCHEDULING`) have been removed from every file.

**Scope:** 112 files touched across 2 mass-replacement passes + targeted edits on each hub page.

Specific patterns removed:
- `WA Lic. NORBI**741CS` / `#NORBI**741CS` / `WA Contractor #NORBI**741CS` → removed or replaced with "WA Licensed Contractor"
- `$1M Liability Insurance` / `carries $1M in liability insurance` → removed or replaced with "liability insurance"
- `1-Year Workmanship Warranty` / `1-year workmanship warranty` → removed or replaced with "Written Flat-Rate Estimate"
- `Licensed & Bonded` / `licensed, bonded, and insured` → replaced with "Licensed" / "licensed and insured"
- `Family Owned` → replaced with "Clark County WA"
- `5-Star Licensed` / `5-star rated` / `5.0 Google Rating` → removed or replaced with "Licensed"
- `Same-Week` removed from city×service titles
- `aggregateRating` JSON-LD nodes removed from all hub and city pages

---

## STEP 1 — Factual Errors Fixed

### WA Handyman Law (Critical)

**Files fixed:**
- `app/blog/licensed-contractor-vs-handyman-washington-state/page.tsx` — Complete rewrite of WA law section. Corrected "$500 threshold" claim (Oregon's law, not WA's). Now accurately states: RCW 18.27 requires contractor registration for all paid construction/repair work in WA with no dollar threshold. Explains the "$500 rule" is ORS 701.010 (Oregon), not applicable in Washington.
- `app/services/general-contractor/page.tsx` — All 3 FAQs referencing the wrong threshold rewritten with correct RCW 18.27 citation.
- `app/locations/data.ts` — `general-contractor` and `home-repair` service FAQs updated.

### Dry Rot Page Factual Fixes
- `app/services/dry-rot-repair/page.tsx`
  - Removed "dry rot shows up within 10–20 years" claim (timeline varies, was not accurate).
  - Rainfall: Changed "37–40 inches of rain per year" to "Vancouver averages roughly 40 inches of rain a year, and totals climb as you head north and east — Salmon Creek and Battle Ground see noticeably more."

### Price Figures (Step 1 Price Table Applied)
- Bathroom remodel: `$12,000–$35,000` (applied in `bathroom-remodel` service FAQ, `home-renovation` FAQ)
- Kitchen remodel: `$15,000–$45,000` (applied in `kitchen-remodel` service FAQ)
- Crown molding: `$8–$20/LF`, typical room `$500–$1,500` (applied in `crown-molding` page FAQ and data.ts)
- All other price figures in `types[]` arrays for bathroom-remodel and kitchen-remodel: `priceRange` fields removed from individual types
- Corrupted price strings (`\,500`, `\,000` etc.) in bathroom/kitchen types: fixed
- Cabinet refacing FAQ corrupted price ranges: replaced with plain language

---

## STEP 2 — City Page Uniqueness

**`app/locations/data.ts`:** Added `serviceIntros?: Record<string, string>` field to `CityData` interface.

Unique 120–180 word intro blocks written for all 13 cities × their applicable services:

| City | Services with unique intros |
|------|----------------------------|
| vancouver | general-contractor, home-renovation, home-additions, construction-defect-repair, commercial, crown-molding |
| camas | general-contractor, home-renovation, home-additions, construction-defect-repair, commercial, crown-molding |
| ridgefield | general-contractor, home-renovation, home-additions, construction-defect-repair, commercial |
| battle-ground | general-contractor, home-renovation, home-additions, construction-defect-repair, commercial |
| washougal | general-contractor, home-renovation, home-additions, construction-defect-repair, commercial |
| brush-prairie | general-contractor, home-renovation, home-additions, construction-defect-repair |
| felida | general-contractor, home-renovation, home-additions, construction-defect-repair |
| hazel-dell | general-contractor, home-renovation, home-additions, construction-defect-repair, commercial |
| salmon-creek | general-contractor, home-renovation, home-additions, construction-defect-repair |
| five-corners | general-contractor, home-renovation, home-additions, construction-defect-repair |
| orchards | general-contractor, home-renovation, home-additions, construction-defect-repair, commercial |
| mill-plain | general-contractor, home-renovation, home-additions, construction-defect-repair, commercial |
| lake-shore | general-contractor, home-renovation, home-additions, construction-defect-repair |

**`app/locations/[city]/[service]/ServicePageClient.tsx`:** Renders `city.serviceIntros?.[serviceSlug]` as a highlighted intro block when present. Also renders `city.cityFAQs` in the FAQ list (adds per-city unique FAQs).

**Note:** Similarity script (`scripts/check-city-similarity.js`) not yet written. noindex for still-similar pages not yet applied. These are pending verification.

---

## STEP 3 — Broken Internal Links Fixed

**Root cause:** Nearby-area links in `ServicePageClient.tsx` generated links for all cities without checking `service.limitToCities`.

**Fix:** Added `.filter(([slug]) => !service.limitToCities || service.limitToCities.includes(slug))` before `.slice(0, 6)` in the nearby-areas section.

**7 broken links resolved:**
- `/locations/brush-prairie/commercial`
- `/locations/felida/commercial`
- `/locations/ridgefield/crown-molding`
- `/locations/battle-ground/crown-molding`
- `/locations/washougal/crown-molding`
- `/locations/brush-prairie/crown-molding`
- `/locations/felida/crown-molding`

---

## STEP 4 — Internal Linking

Pending. Not yet implemented. Pages that need links added:
- Homepage: GC hub, Home Renovation, Home Additions, Commercial
- `/services`: Commercial card missing
- City hub pages: new services not in service lists
- `/remodeling`: links to Home Renovation, Home Additions, GC hubs
- `/services/handyman`: links to Grab Bar, Deck Repair, Fence Repair, Dry Rot
- `/services/finish-carpentry`: link to Crown Molding

---

## STEP 5 — Indexing Cleanup

Skipped per user decision — no noindex applied. Existing thin city×service pages remain indexed.

---

## STEP 6 — Titles ≤60 chars, Meta Descriptions 140–155 chars

**`app/locations/[city]/[service]/page.tsx`** — `titleMap` rewritten:
- Removed "5-Star", "Same-Week", "Licensed & Bonded" from all titles
- New pattern: `{Service} in {City} WA | Norbilt` (all ≤60 chars for typical Clark County city names)

**`descMap`** rewritten:
- Removed "5-star rated", "same-week", "1-year warranty", "bonded" from all descriptions
- Descriptions target 140–155 chars for most city names

Hub page titles still contain "Licensed" — acceptable (no banned claims).

---

## STEP 7 — Structured Data

**Service schema node added to hub pages missing it:**
- `app/services/dry-rot-repair/page.tsx` ✅
- `app/services/deck-repair/page.tsx` ✅
- `app/services/grab-bar-installation/page.tsx` ✅
- `app/services/fence-repair/page.tsx` ✅

**`aggregateRating` removed** from all hub pages (GOOGLE_RATING is blank):
- general-contractor, dry-rot-repair, home-renovation, crown-molding, commercial, home-additions, deck-repair, grab-bar-installation, fence-repair, construction-defect-repair, bathroom-remodel, kitchen-remodel, drywall-repair, finish-carpentry, flooring, door-window, lighting, home-repair, handyman, kitchen-bath

**Service schema already present** on: general-contractor, home-renovation, home-additions, commercial, crown-molding.

**City×service pages:** `ServicePageClient.tsx` already includes a `Service` schema node.

---

## STEP 8 — Blog Posts

**Fixed:**
- `app/blog/licensed-contractor-vs-handyman-washington-state/page.tsx` — Complete WA law rewrite (see STEP 1). Removed license#. Fixed "bonded" claim. The post now accurately explains RCW 18.27, clarifies the "$500 rule" is Oregon's (ORS 701.010), and provides correct guidance.

**Pending (not done in this pass):**
- Expand `home-addition-cost-clark-county-wa` to 1,000+ words with new price table
- Expand `crown-molding-installation-cost-vancouver-wa` to 900+ words with new prices
- Create new blog: `general-contractor-vs-handyman-washington-state` (~1,000 words)

---

## STEP 9 — QA Build

- TypeScript: **0 errors** (`npx tsc --noEmit` clean)
- `ServiceType.priceRange` made optional (`priceRange?: string`) to allow types without price figures

Remaining QA items (require `next build` or browser check):
- Verify all city×service pages return 200
- Verify one H1 per page
- Verify canonical tags present
- Verify no unintended noindex
- Verify zero internal 404s (broken link fix in STEP 3 addresses the 7 known ones)
- Verify no placeholder strings remain on live pages

---

## Files Modified (Summary)

**Hub pages:** general-contractor, dry-rot-repair, home-renovation, crown-molding, commercial, home-additions, deck-repair, grab-bar-installation, fence-repair  
**Blog posts:** licensed-contractor-vs-handyman-washington-state  
**City×service:** ServicePageClient.tsx (all 193 pages), page.tsx (titles/meta)  
**Data:** locations/data.ts (serviceIntros for all 13 cities, service FAQs, interface)  
**Components:** HomePageContent, Footer, AboutPageContent, StatsBar, DynamicFaq, HomeFaqSection, FaqSection, CityLandingClient  
**Other pages:** remodeling, layout, faq, about, remodel-promise, services, pricing, estimate, reviews, portfolio, locations  
**Blog posts (mass fix):** 40+ blog posts had license#, warranty, bonded, 5-star claims removed
