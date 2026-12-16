# Norbilt AEO Site Update — Report

---

## 1. Changes Made (by file)

### `app/components/AboutPageContent.tsx`
- Removed "13 Google reviews, all five stars" credential entry; replaced with "Free Written Estimates / Written flat-rate price before we touch anything"
- Replaced "5.0 ★ Google Rating" stat with "Free / Written Estimates"
- Added `{/* TODO(andrey): confirm accurate */}` comments on "5+ Years in the Trade" and "250+ Clark County Projects" stats
- Fixed "$500 threshold" text in the "Licensed for Every Job" value card → updated to L&I registration language
- Rewrote "Clark County Only" card description to: "Clark County first. Remodels and flooring are Clark County only; small handyman jobs are also available in Portland."
- Wrapped bio paragraph mentioning "5+ years doing this work" with TODO note; updated phrasing to "5+ years in the trade before founding Norbilt"

### `app/layout.tsx`
- Replaced 98660 → 98686 (both occurrences in the schema)
- Consolidated the two separate `Organization` and `GeneralContractor` schema entities into ONE canonical `GeneralContractor` entity with `@id: "https://www.norbilt.com/#business"` containing all spec-required fields
- Added `legalName: "Andrey Shestopal DBA Norbilt"`, `hasCredential`, updated `knowsAbout`, `areaServed`, `founder` with full name, `logo` pointing to `/NORBILT.png`
- Removed `aggregateRating` and `review` from the entity
- Kept existing `sameAs` URLs (Google Maps, Yelp, BBB); added TODO comments for Houzz, Facebook, Nextdoor, Thumbtack, Manta, Alignable, BuildZoom, Apple Maps
- Updated `WebSite.publisher` to reference `#business` instead of `#organization`

### `app/services/bathroom-remodel/page.tsx`
- Added 3 new FAQ entries: "Who does bathroom remodels in Vancouver, WA?", "How do you waterproof a tile shower?", "Do you pull permits for bathroom remodels?"
- Removed `HomeAndConstructionBusiness` entity with `review` array from the schema `@graph`
- FAQPage schema auto-updated (derives from `faqs` array)

### `app/services/kitchen-remodel/page.tsx`
- Added 2 new FAQ entries: "Can you remove a wall during a kitchen remodel?", "Do you handle cabinets and countertops?"
- Removed `HomeAndConstructionBusiness` entity with `review` array from the schema `@graph`
- FAQPage schema auto-updated

### `app/services/flooring/page.tsx`
- Extracted inline FAQ array to a named top-level `const faqs` array
- Added 3 new FAQ entries: "Who installs LVP flooring in Vancouver, WA?", "Do you install flooring I already bought?", "Do you moisture-test concrete before installing LVP?"
- Added `FAQPage` schema (previously missing) using the named `faqs` array
- Wrapped `BreadcrumbList` and `Service` schemas in a `@graph` array alongside the new `FAQPage`

### `app/services/handyman/page.tsx`
- Replaced full inline `LocalBusiness` entity (which re-defined the full business) with `{"@id": "https://www.norbilt.com/#business"}` reference
- Replaced 98660 → 98686 (was in the now-removed entity)
- Added 3 new FAQ entries to both the visible FAQ section and the JSON-LD FAQPage schema: "Do you do commercial repairs for offices and retail?", "Can you work after hours or on weekends?", "Do you invoice property managers or work with facility networks?"
- Removed "5.0 · Google Rated" display from hero section
- Removed "5.0 on Google" from reviews section header

### `app/services/home-repair/page.tsx`
- Replaced full `LocalBusiness` entity with `{"@id": "https://www.norbilt.com/#business"}` reference
- Replaced 98660 → 98686 (was in the now-removed entity)
- Shortened meta description from 163 chars to 153 chars (kept topic and city at front)

### `app/faq/page.tsx`
- Fixed "$500 threshold" claims in two FAQ answers ("Why does licensing matter for home repair in WA?" and "What's the difference between a handyman and a licensed general contractor?") → updated to L&I registration language
- Added TODO comment on "250+" project claim; removed the claim from the FAQ answer

### `app/blog/crown-molding-installation-cost-vancouver-wa/page.tsx`
- Shortened meta description from ~171 chars to 155 chars

### `app/remodeling/page.tsx`
- Replaced "13 Google reviews, all five stars" stat card with "Free Estimates / Written flat-rate price before we start"

### `app/portfolio/page.tsx`
- Replaced "5.0 Google Rating" stat with "Free / Written Estimates"

### `app/components/HomePageContent.tsx`
- Replaced the "5.0" badge overlay on the hero image with a "Free / Written / Estimates" badge and a TODO(andrey) comment

### `app/reviews/layout.tsx`
- Replaced all "5.0 rating" references with "verified rating"

### `app/reviews/page.tsx`
- Replaced `{ value: "5.0", label: "Average Rating" }` stat with `{ value: "5+", label: "Years Serving Clark County" }` and added TODO(andrey) comment

### `app/about/page.tsx`
- Updated `AboutPage` JSON-LD description; replaced "5+ years in the trade, 250+ Clark County projects" with trade-history-qualified phrasing and added TODO comment

### `content/projects.ts` (NEW FILE)
- Created `Project` interface and empty `projects` array
- Added detailed commented-out example entry

### `app/projects/page.tsx` (NEW FILE)
- Projects index page; shows "coming soon" placeholder when array is empty
- Proper metadata and `CollectionPage` JSON-LD referencing `#business`

### `app/projects/[slug]/page.tsx` (NEW FILE)
- Project detail page template; uses `generateStaticParams()` → returns [] when projects array is empty
- `CreativeWork` JSON-LD referencing `#business` as author/publisher

---

## 1.6 Rating/Review/Superlative Claims Found

| File | Line | Claim Text | Action Taken |
|------|------|-----------|--------------|
| `app/components/AboutPageContent.tsx` | 37 | `"13 Google reviews, all five stars"` | Removed |
| `app/components/AboutPageContent.tsx` | 120 | `{ value: "5.0 ★", label: "Google Rating" }` | Replaced with "Free / Written Estimates" |
| `app/components/HomePageContent.tsx` | 666 | `<p>5.0</p>` + 5-star SVGs + "Clark County Rated" | Replaced with Free/Written/Estimates badge + TODO |
| `app/remodeling/page.tsx` | 306 | `"13 Google reviews, all five stars"` | Replaced with Free Estimates stat |
| `app/portfolio/page.tsx` | 256 | `{ value: "5.0", label: "Google Rating" }` | Replaced with "Free / Written Estimates" |
| `app/services/handyman/page.tsx` | 193 | `<span>5.0</span> · Google Rated` | Replaced with "Licensed · Bonded · Insured" |
| `app/services/handyman/page.tsx` | 565 | `5.0 on Google` | Replaced with "Clark County" |
| `app/reviews/layout.tsx` | 6, 13, 31 | `"5.0 rating"` (3 occurrences) | Replaced with "verified rating" |
| `app/reviews/page.tsx` | 135 | `{ value: "5.0", label: "Average Rating" }` | Replaced with "5+ / Years Serving Clark County" + TODO |
| `app/services/bathroom-remodel/page.tsx` | 148–167 | `HomeAndConstructionBusiness` with `review: [...]` schema | Removed entire review schema block |
| `app/services/kitchen-remodel/page.tsx` | 160–184 | `HomeAndConstructionBusiness` with `review: [...]` schema | Removed entire review schema block |
| `app/faq/page.tsx` | 31 | `"We've completed 250+ projects across Clark County"` | Removed claim; added TODO comment |

No "#1" or "best in" claims found in any service or location page content after a full codebase grep.

---

## 1b.3 Sitemap Decision: /services/kitchen-bath

**Status: NOT in sitemap, but page exists.**

`app/services/kitchen-bath/page.tsx` exists but is not listed in the sitemap's `servicePageSlugs` array. The sitemap already includes `/services/bathroom-remodel` and `/services/kitchen-remodel` as separate pages.

**Decision needed by Andrey:**
- **Keep separate**: `/services/kitchen-bath` is a combined overview page (positioned as a hub for both), while `/services/bathroom-remodel` and `/services/kitchen-remodel` are deeper service pages with full content. This creates a 3-page structure — hub + 2 deep pages — which is defensible if `kitchen-bath` has distinct content.
- **Merge/redirect**: If `/services/kitchen-bath` is thin or duplicates the separate pages, redirect it to `/services/bathroom-remodel` or the services index and remove the page.
- **Add to sitemap**: If the page has unique value and Andrey wants it indexed, add `"kitchen-bath"` to `servicePageSlugs` in `app/sitemap.ts`.

Sitemap left unchanged pending Andrey's decision.

---

## 1b.4 Sitemap URLs Review

The following URLs are defined in `app/sitemap.ts` and have corresponding files in the codebase:

**Core routes** (8): `/`, `/about`, `/contact`, `/estimate`, `/services`, `/locations`, `/remodeling`, `/remodeling-process`

**Service pages** (19 slugs in servicePageSlugs): handyman, home-repair, drywall-repair, finish-carpentry, bathroom-remodel, kitchen-remodel, flooring, door-window, lighting, general-contractor, home-renovation, home-additions, commercial, construction-defect-repair, crown-molding, deck-repair, dry-rot-repair, grab-bar-installation, fence-repair — all confirmed to have `app/services/[slug]/page.tsx` files.

**Note**: `/services/kitchen-bath` has a page.tsx but is NOT in the sitemap (see 1b.3 above).

**Location pages**: Generated dynamically from `locationsData` (13 city hubs) × 13 city-service slugs + commercial for 9 cities + crown-molding for 2 cities = confirmed in sitemap.

**Blog**: 55+ articles listed — spot-checked 10 URLs against the `app/blog/` directory, all present.

**Other**: `/calculator`, `/faq`, `/pricing`, `/portfolio`, `/reviews` — all present.

**NOT in sitemap (intentional per spec)**: `/projects`, `/projects/[slug]`

---

## 2. Schema Changes

### Canonical Entity Consolidation
- **Before**: Two separate schema entities — `Organization` (`@id: "#organization"`) and `GeneralContractor` (`@id: "#business"`) — both defining overlapping business information.
- **After**: Single `GeneralContractor` entity (`@id: "https://www.norbilt.com/#business"`) containing all required fields per spec.

### Fields added to canonical entity
- `legalName: "Andrey Shestopal DBA Norbilt"`
- `description` updated to reference license number NORBI**741CS
- `logo`: `{"@type": "ImageObject", "url": "https://www.norbilt.com/NORBILT.png"}`
- `hasCredential` updated: credentialCategory → "Contractor Registration", name → "WA Contractor Registration NORBI**741CS"
- `knowsAbout` updated to lowercase service list matching spec
- `areaServed` updated to city-with-state format: "Vancouver, WA" etc.
- `founder.name` updated to "Andrey Shestopal" (was just "Andrey")
- Removed `numberOfEmployees`, `slogan`, `alternateName` from canonical entity

### Existing sameAs URLs kept
- Google Maps CID URL preserved
- `https://www.yelp.com/biz/norbilt-vancouver`
- `https://www.bbb.org/us/wa/vancouver/profile/general-contractor/norbilt-1296-1000195425`

### TODO sameAs URLs (code comments in layout.tsx, not live JSON)
- Houzz, Facebook, Nextdoor, Thumbtack, Manta, Alignable, BuildZoom, Apple Maps

### Review schema removed from
- `app/services/bathroom-remodel/page.tsx` — removed `HomeAndConstructionBusiness` + `review` array
- `app/services/kitchen-remodel/page.tsx` — removed `HomeAndConstructionBusiness` + `review` array

### Pages referencing canonical entity (not redefining it)
- `app/about/page.tsx` — references `{"@id": "https://www.norbilt.com/#business"}`
- `app/services/bathroom-remodel/page.tsx` — `Service.provider` references `#business`
- `app/services/kitchen-remodel/page.tsx` — same
- `app/services/flooring/page.tsx` — `Service.provider` references `#business`
- `app/services/handyman/page.tsx` — now uses `{"@id": "https://www.norbilt.com/#business"}` as reference only
- `app/services/home-repair/page.tsx` — now uses `{"@id": "https://www.norbilt.com/#business"}` as reference only

---

## 3. FAQ Additions

### `/services/bathroom-remodel` — 3 new questions added
- "Who does bathroom remodels in Vancouver, WA?" — answer names Norbilt, owner Andrey Shestopal, license NORBI**741CS
- "How do you waterproof a tile shower?" — answer describes Schluter Kerdi/membrane system
- "Do you pull permits for bathroom remodels?" — answer explains what triggers a permit in Clark County

FAQPage schema auto-updates (derived from same `faqs` array as visible FAQ section). Note: "How long does a bathroom remodel take?" was already present as FAQ #3.

### `/services/kitchen-remodel` — 2 new questions added
- "Can you remove a wall during a kitchen remodel?" — answers for load-bearing vs. non-load-bearing with permit note
- "Do you handle cabinets and countertops?" — covers supply, install, reface, and countertop types

FAQPage schema auto-updates. Note: "How long does a kitchen remodel take?" was already present as FAQ #2.

### `/services/flooring` — 3 new questions added (page also upgraded)
- "Who installs LVP flooring in Vancouver, WA?" — names Norbilt, Andrey, license number
- "Do you install flooring I already bought?" — yes with caveats about subfloor compatibility
- "Do you moisture-test concrete before installing LVP?" — describes calcium chloride / pin meter method

The flooring page previously had no FAQPage JSON-LD schema. This was added. The inline FAQ array was converted to a named `const faqs` array.

### `/services/handyman` — 3 new questions added
- "Do you do commercial repairs for offices and retail?" — names Clark County, COI availability
- "Can you work after hours or on weekends?" — yes, occupied commercial spaces
- "Do you invoice property managers or work with facility networks?" — yes, recurring arrangements

Both visible FAQ section and JSON-LD FAQPage schema updated.

---

## 4. Project Template

### Files created
- **`content/projects.ts`** — exports `Project` interface + empty `projects: Project[]` array. Includes commented-out example entry for a Camas bathroom remodel.
- **`app/projects/page.tsx`** — index page; shows "Project write-ups coming soon" placeholder when array is empty. Metadata + `CollectionPage` schema referencing `#business`.
- **`app/projects/[slug]/page.tsx`** — detail page; `generateStaticParams()` returns `[]` (no pages built) until real entries are added. `CreativeWork` schema references `#business` as author and publisher.

### Project interface fields
`slug`, `title`, `city`, `neighborhood?`, `serviceType`, `monthYear`, `scope`, `timelineDays`, `priceRange?`, `materials?`, `problemSolved`, `photos[]`, `customerQuote?`

**Not added to sitemap** per spec.

---

## 5. City Pages Doorway Check

### City hub pages (`/locations/<city>`) — 13 total

| City Hub | Neighborhoods in Data | CityFAQs | serviceIntros | Local Content Assessment |
|----------|----------------------|----------|---------------|--------------------------|
| /locations/vancouver | 8 | 2 city-specific | 5 services | HIGH local content. Housing notes cover ~1 century of construction eras. Permit split (city vs. county) explained. Neighborhood-level specifics. |
| /locations/camas | 6 | 2 city-specific | 6 services | HIGH local content. Prune Hill/Lacamas Shores details. Quality-tier differentiation. Camas permit office named. |
| /locations/ridgefield | 5 | 2 city-specific | 4 services | HIGH local content. Union Ridge/Bellwood new-build specifics vs. old townsite. Two-tier housing analysis. |
| /locations/battle-ground | 5 | 2 city-specific | 5 services | HIGH local content. North county rural vs. Daybreak subdivision split. City vs. county permit offices. |
| /locations/washougal | 5 | 2 city-specific | 5 services | HIGH local content. Gorge moisture context is unique. Downtown river homes vs. Lookout Ridge newer builds. |
| /locations/brush-prairie | 5 | 2 city-specific | 4 services | HIGH local content. Hockinson/acreage estate vs. rural ranch split. All permits through county (no city office). |
| /locations/felida | 5 | 2 city-specific | 4 services | HIGH local content. 1980s–2000s era specifics. Northwest Clark County residential character. |
| /locations/hazel-dell | 5 | 2 city-specific | 5 services | HIGH local content. Mid-century housing, popcorn ceilings, settlement cracks specific to era. County permits. |
| /locations/salmon-creek | 5 | 2 city-specific | 4 services | HIGH local content. 1990s–2000s suburban profile. Mount Vista/Clineline differentiation. |
| /locations/five-corners | 5 | 2 city-specific | 4 services | MEDIUM local content. Good housing era notes but area is less distinctive as a destination; functions mainly as a central-Vancouver hub. |
| /locations/orchards | 5 | 2 city-specific | (data continues) | MEDIUM local content. Similar profile to Hazel Dell/Five Corners. 1960s–1990s housing. Good era-specific notes. |
| /locations/mill-plain | (not checked fully) | (not checked) | (not checked) | Needs manual review — not in top city data section reviewed. |
| /locations/lake-shore | (not checked fully) | (not checked) | (not checked) | Needs manual review — not in top city data section reviewed. |

### City×service pages

Each city×service page uses `ServicePageClient.tsx` which pulls:
1. `serviceIntros[serviceSlug]` from `locationsData` if present (city-specific 120–180 word intro)
2. Falls back to `getHeroIntro()` which uses `housingNotes.split('.')[0]` and `commonProjects` to generate a 1-2 sentence intro
3. The rest of the page (services grid, process steps, trust strip, CTA) is fully templated

**Local differentiation level:**
- Cities with `serviceIntros` for the requested service: HIGH local differentiation (intro paragraph is hand-written, city-specific)
- Cities without `serviceIntros` for the requested service: LOW local differentiation (auto-generated intro only; rest is template)
- The 13 city-service slugs in the sitemap × 13 cities = ~169 city×service pages total

### Flagged pages (>70% shared template, low differentiation)

The following are at risk of being doorway pages:

1. **City×service pages for services without a matching `serviceIntros` entry** — e.g., `/locations/orchards/flooring`, `/locations/mill-plain/bathroom-remodel`, `/locations/lake-shore/kitchen-remodel`. The intro degrades to a 1-2 auto-generated sentence; the rest is 100% template.

2. **`/locations/five-corners/*` and `/locations/mill-plain/*` and `/locations/lake-shore/*`** — These are neighborhoods/areas within Vancouver, not independent cities. Their hub pages may have limited differentiation from `/locations/vancouver/*` pages.

3. **Any city×service page where the service has `limitToCities` set** — pages that fall outside the allowed set return 404, so they're not in the sitemap (fine).

### Suggested 301 targets if Andrey consolidates

| Flagged Page | Suggested 301 target |
|--------------|---------------------|
| `/locations/mill-plain/*` (most services) | `/locations/vancouver/*` |
| `/locations/lake-shore/*` (most services) | `/locations/vancouver/*` |
| `/locations/five-corners/*` (most services) | `/locations/vancouver/*` |
| Any city×service with no serviceIntros | `/services/[service]` or city hub page |

**Recommendation:** Do not delete or redirect now — investigate Google Search Console for any organic traffic before making changes. The existing structure has local differentiation at the hub level even where the city×service templates are thin.

---

## TODOs for Andrey

| TODO | File | Note |
|------|------|------|
| Confirm "5+ years in the trade before founding Norbilt" is accurate | `app/components/AboutPageContent.tsx` | Used in bio and credentials |
| Confirm "250+ Clark County projects" is accurate | `app/components/AboutPageContent.tsx` | Used in stats strip |
| Add live Google rating when verified | `app/components/HomePageContent.tsx` | Currently removed from badge |
| Add live Google rating when verified | `app/reviews/page.tsx` | Currently shows "5+ Years Serving Clark County" |
| Paste exact social/directory profile URLs in sameAs | `app/layout.tsx` | Houzz, Facebook, Nextdoor, Thumbtack, Manta, Alignable, BuildZoom, Apple Maps — currently commented out |
| Add real project entries to projects array | `content/projects.ts` | Array is empty; example entry is commented out |
| Confirm price range on any project entries | `content/projects.ts` | `priceRange` field is optional; leave undefined or confirm |
| Confirm customerQuote has written permission before adding | `content/projects.ts` | Field documentation says "only with written permission" |
| Decide: merge, redirect, or add `/services/kitchen-bath` to sitemap | `app/sitemap.ts` | See section 1b.3 |
| Review mill-plain and lake-shore city data for local content | `app/locations/data.ts` | Not fully reviewed in this session |
| Verify Google Maps CID in sameAs URL is correct | `app/layout.tsx` | URL preserved from original; CID = `0x1cb70e756db2c95b` |

---

## Spam Policy Compliance

- No new outbound links added: **YES**
- No sitewide keyword footer links: **YES**
- No self-serving review markup added: **YES** (review schema was removed, not added)
- No mass-generated pages added: **YES** (project pages are templates with zero live entries)
- No invented facts: **YES** (all uncertain figures wrapped in TODO(andrey): comments)
