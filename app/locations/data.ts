export interface CityFaq {
	q: string;
	a: string;
}

export interface CityData {
	name: string;
	description: string;
	neighborhoods: string[];
	housingH2: string;
	housingNotes: string;
	commonProjects: Array<{ name: string; desc: string }>;
	permitNotes: string;
	cityFAQs: CityFaq[];
	/** Per-service unique intro paragraphs for city×service pages (120–180 words each) */
	serviceIntros?: Record<string, string>;
}

export interface ServiceType {
	name: string;
	description: string;
	priceRange?: string;
}

export interface ServiceFaq {
	q: string;
	a: string;
}

export interface ServiceData {
	title: string;
	description: string;
	process: string;
	features: string[];
	types?: ServiceType[];
	faqs?: ServiceFaq[];
	/** If set, only these city slugs get a city×service page. Others return 404. */
	limitToCities?: string[];
}

export const locationsData: Record<string, CityData> = {
	vancouver: {
		name: "Vancouver, WA",
		description:
			"We provide expert home repairs and precision carpentry across Vancouver, WA. Vancouver's housing stock ranges from mid-century craftsman homes near downtown to newer construction in Cascade Park and Fishers Landing — each with different repair and update needs. Our team knows local building styles and common issues, from settlement cracks in older drywall to trim gaps in newer builds. We serve all Vancouver neighborhoods with written estimates before any work begins.",
		neighborhoods: ["Downtown", "Uptown", "Cascade Park", "Fishers Landing", "Hazel Dell", "Salmon Creek", "Mill Plain", "Orchards"],
		housingH2: "Mid-Century to Modern: Vancouver WA Homes",
		housingNotes:
			"Vancouver is Clark County's largest and most diverse housing market. The city spans nearly a century of construction — 1940s and 1950s craftsman homes near downtown and Uptown, 1960s–70s ranches in Hazel Dell and Orchards, 1980s–90s suburbia in Salmon Creek and Felida, and newer construction in Cascade Park, Fishers Landing, and Mill Plain. Each era brings different repair realities. Older homes commonly have popcorn ceilings, original drywall with hairline settlement cracks, and outdated fixtures that are overdue for replacement. Homes from the 1980s and 90s often need trim refreshes and bathroom updates. Newer builds in east and north Vancouver tend to be in better structural condition but sometimes have builder-grade finishes that owners want upgraded — thicker trim profiles, custom tile, and higher-end fixture packages. Vancouver's wet winters accelerate caulk failure around windows, tubs, and exterior door frames, making re-caulking one of the most common single-visit repairs we do throughout the city. Norbilt works across all Vancouver zip codes with same-week estimates and flat-rate written quotes.",
		commonProjects: [
			{ name: "Drywall Repair & Texture Matching", desc: "Settlement cracks, water damage from older plumbing, and hole patches are constant in Vancouver's mid-century housing stock. We match orange peel, knockdown, and smooth textures precisely." },
			{ name: "Bathroom Updates & Remodels", desc: "Older Vancouver bathrooms — especially in Hazel Dell and Orchards homes — have original 1970s tile and fixtures. Full gut remodels and cosmetic refreshes are among our most requested projects here." },
			{ name: "Finish Carpentry & Trim", desc: "Many Vancouver homes have minimal or builder-grade trim. We install crown molding, wainscoting, and custom door and window casing throughout the city." },
			{ name: "Kitchen Updates", desc: "Cabinet hardware upgrades, backsplash installs, and countertop replacements are frequent in Vancouver's 1980s–2000s homes where kitchens are dated but structurally sound." },
		],
		permitNotes:
			"Permits for most residential remodel work in unincorporated Vancouver and Clark County are issued through Clark County Community Development (564-397-2375). Work within Vancouver city limits is permitted through the City of Vancouver's Permit Center. Norbilt handles permit applications as part of any permitted scope.",
		cityFAQs: [
			{
				q: "What neighborhoods in Vancouver do you serve?",
				a: "We serve all Vancouver neighborhoods including Downtown, Uptown, Hazel Dell, Salmon Creek, Cascade Park, Fishers Landing, Mill Plain, Orchards, Five Corners, Felida, and all surrounding unincorporated Clark County areas. There is no travel fee for any Vancouver location.",
			},
			{
				q: "Do you work on older Vancouver homes from the 1950s–70s?",
				a: "Yes — and we're experienced with the common issues in that era's construction. Settlement cracks in original drywall, popcorn ceilings, outdated fixtures, and tired trim are all things we handle routinely in Hazel Dell, Orchards, and north Vancouver. We price these jobs honestly based on what we actually find.",
			},
		],
		serviceIntros: {
			"general-contractor": "Vancouver's housing spans nearly a century of construction — from 1940s craftsman homes near downtown to new builds in Fishers Landing and Mill Plain — and each neighborhood brings its own contractor requirements. Projects near Uptown and Hazel Dell involve older framing and original drywall that requires careful assessment before any remodeling begins. Newer construction in Cascade Park and Orchards is structurally sound but often needs the finish work and upgrades that convert a tract home into something custom. As a licensed Washington general contractor, Norbilt handles projects at every scope in Vancouver — from a half-day repair visit to a full kitchen gut remodel. For projects requiring permits within Vancouver city limits, we apply through the City of Vancouver Permit Center; for unincorporated Vancouver addresses, through Clark County Community Development. One estimate, one crew, one point of contact from start to finish.",
			"home-renovation": "Home renovation in Vancouver looks different depending on which neighborhood you're in. Older homes near Hazel Dell and Orchards — many built in the 1960s and 1970s — need renovation work that respects original construction while modernizing surfaces: LVP flooring to replace worn carpet, fresh trim packages where none existed, bathroom updates that improve function without full gut remodels. Newer east Vancouver builds in Cascade Park and Fishers Landing more often call for cosmetic kitchen upgrades, master bath refreshes, and finish carpentry that elevates builder-grade interiors. We coordinate multi-room renovation scopes across all Vancouver neighborhoods as a single project — one estimate, one crew — with permit applications through the City of Vancouver Permit Center or Clark County Community Development as the address requires.",
			"home-additions": "Home additions in Vancouver are permitted through two different offices depending on your property address: the City of Vancouver Permit Center for homes within the city's incorporated limits, or Clark County Community Development for unincorporated Vancouver addresses. The distinction matters for timeline and fee structure — Norbilt determines the correct jurisdiction at the estimate. Vancouver's diverse housing stock means addition scope varies significantly by neighborhood: older Hazel Dell and Orchards homes often have single-car garages prime for conversion to in-law suites; newer Cascade Park and Fishers Landing homes may have space for bump-out additions off the back. We handle room additions, garage conversions, ADU construction, and bump-outs in Vancouver as a licensed general contractor — written estimate to close-out.",
			"construction-defect-repair": "Construction defect and water damage repair in Vancouver spans the city's broad range of housing eras. Mid-century homes near downtown and Uptown most often show defects from original window and door installation — failed flashing, caulk voids that have channeled water into wall cavities for years, and rot in original exterior trim. Newer east Vancouver builds from the 1990s and 2000s commonly have issues related to original builder shortcuts: inadequate flashing at roof-to-wall junctions, windows not properly integrated into the weather barrier, and horizontal surfaces without proper drainage slope. We identify the defect source, document the damage, and restore to like-new condition. Post-mitigation rebuilds can begin once a mitigation company has cleared the area. Permits through the City of Vancouver Permit Center or Clark County Community Development.",
			"commercial": "Commercial handyman and facility maintenance in Vancouver spans a wide range of property types — Class A office along Columbia Tech Center, retail along Mill Plain and Fourth Plain, hospitality near downtown, and light industrial throughout northeast Vancouver. We handle tenant improvement work, restroom partition and accessory installs, door and hardware repair, drywall and ceiling tile repair, and general facility maintenance punch lists throughout the city. Certificate of insurance available for property management companies and national facility management programs. After-hours scheduling is standard for occupied retail and hospitality locations. For commercial work within Vancouver city limits requiring permits, we apply through the City of Vancouver Permit Center.",
		},
	},
	camas: {
		name: "Camas, WA",
		description:
			"Norbilt offers high-end interior updates and repairs for Camas homeowners. Camas homes tend to be well-kept and owner-occupied, with many featuring detailed finish carpentry, tile work, and fixtures that deserve a careful touch. Our team works on both established Prune Hill homes and newer builds near Grass Valley. We bring the same licensed, insured standard to every Camas project, regardless of size.",
		neighborhoods: ["Prune Hill", "Deer Creek", "Grass Valley", "Fern Prairie", "Crown Park", "Lacamas Shores"],
		housingH2: "High-End Camas Homes & What That Means",
		housingNotes:
			"Camas has some of Clark County's most desirable residential real estate — and homeowners here expect a higher standard of workmanship. The city's housing stock skews newer and better-maintained than much of the county. Prune Hill and Lacamas Shores feature established 1990s and 2000s homes, many with custom finish carpentry, tile work, and high-end fixture packages. Grass Valley and Deer Creek have newer construction from the 2010s and 2020s where builders sometimes left finish work incomplete — no crown molding, minimal door casing, or builder-grade baseboards that owners want upgraded. Fern Prairie sits on the eastern rural fringe with larger lot properties and custom homes where quality expectations are high. One thing consistent across Camas: homeowners know what good work looks like and they're not looking for the cheapest option. They want it done right the first time. Norbilt has completed bathroom remodels, kitchen updates, finish carpentry, and flooring installations throughout Camas and brings the same licensed standard to every job. Material costs in Camas tend to run at the higher end of Clark County ranges — homeowners here typically choose quartz over laminate and custom tile over prefab.",
		commonProjects: [
			{ name: "Finish Carpentry Upgrades", desc: "Prune Hill and Lacamas Shores homes are ideal candidates for crown molding, wainscoting, and built-in shelving. Many owners want to upgrade from builder-grade trim to something more custom." },
			{ name: "Bathroom Tile & Remodels", desc: "Camas homeowners frequently invest in full master bath upgrades — custom tile showers, freestanding tubs, and heated floors. We handle every stage from demo to final fixture." },
			{ name: "Kitchen Updates", desc: "Backsplash installs, countertop upgrades to quartz or stone, and cabinet hardware refreshes are common in Camas kitchens from the 1990s–2000s build era." },
			{ name: "Flooring Installation", desc: "Wide-plank hardwood and large-format tile installations are frequent in Camas. Homes here often have the square footage to make flooring a significant upgrade." },
		],
		permitNotes:
			"Permits in Camas are issued through the City of Camas Community Development Department (360-817-8100). Most residential remodel work requires a permit review, and Camas has a reputation for thorough inspection. Norbilt is familiar with the Camas permit process and handles applications as part of any permitted project.",
		cityFAQs: [
			{
				q: "Do you work on high-end Camas homes and custom builds?",
				a: "Yes. Many of our Camas projects are in Prune Hill, Lacamas Shores, and Fern Prairie — homes where owners expect a trade-quality finish, not a contractor who rushes. We take time with cuts, fittings, and details. Our flat-rate pricing reflects the actual scope, not a lowball number that grows on the invoice.",
			},
			{
				q: "What's the most common remodel request from Camas homeowners?",
				a: "Bathroom upgrades are the most frequent — specifically tub-to-shower conversions with custom tile, and master bath remodels. Kitchen countertop and backsplash updates are close behind. Finish carpentry is also very common in Camas, where many 1990s–2000s homes were built without crown molding or detailed trim packages.",
			},
		],
		serviceIntros: {
			"general-contractor": "Camas homeowners expect a higher standard of workmanship — and the city's housing stock, with its concentration of Prune Hill custom homes, Lacamas Shores estates, and newer Grass Valley builds, reflects those expectations. A general contractor working in Camas needs to match the finish quality of the existing home, whether that means custom tile in a master bath or fine trim carpentry in a formal living room. Projects requiring permits in Camas go through the City of Camas Community Development Department, which has a reputation for thorough inspection — Norbilt is familiar with the Camas permit process and has completed multiple permitted scopes here. We handle everything from cosmetic bathroom refreshes to full kitchen remodels in Camas, with a written flat-rate estimate before any work begins.",
			"home-renovation": "Home renovation in Camas typically targets the design-level updates that complement existing high-quality construction rather than repairing deferred maintenance. Prune Hill and Lacamas Shores homes from the 1990s and 2000s often have good bones but dated finishes: builder-grade trim, 1990s bathroom tile, and countertops that haven't been updated since original installation. Grass Valley and Deer Creek newer builds sometimes left finish work incomplete — no crown molding, minimal door casing, vinyl flooring where owners want hardwood. A Camas renovation scope is likely to include trim package upgrades, bathroom cosmetic refreshes with custom tile, kitchen countertop replacements, and flooring throughout the main level. Permits for most cosmetic renovation work in Camas don't require a permit; structural or plumbing changes go through the City of Camas. Flat-rate written estimate before we start.",
			"home-additions": "Home additions in Camas are permitted through the City of Camas Community Development Department, which has a reputation for thorough permit review and inspection — plan for an extended permit timeline compared to some other Clark County jurisdictions. Camas addition projects often involve high-quality finish expectations: homeowners here typically specify custom tile, premium fixtures, and finish carpentry that matches the existing home rather than builder-grade alternatives. The most common addition scopes we see in Camas include garage conversions to in-law suites in Prune Hill and Lacamas Shores, and room additions adding a home office or guest suite. ADU regulations in Camas have specific requirements that vary by zoning — we review the applicable rules for your property during the estimate. Written flat-rate price covering design coordination, permits, and all finish work.",
			"construction-defect-repair": "Construction defect and water damage repair in Camas often involves higher-end homes where the existing finish quality sets a high bar for repair work. A defect repair in Prune Hill or Lacamas Shores isn't just patching drywall — it's matching premium tile, custom trim, and paint finishes that require precise work to restore invisibly. We start by identifying the moisture source and the full extent of damage before any restoration begins. Common Camas defect patterns include window flashing failures in 1990s and 2000s construction, inadequate roof-to-wall flashing at additions and bump-outs, and siding installation that allowed water to contact framing. We document our findings in writing, which supports HOA warranty claims and homeowner's insurance documentation. Free written estimate after assessment.",
			"commercial": "Commercial handyman and facility maintenance in Camas serves the Camas business corridor — including downtown Camas retail, the Paper Mill District area, and professional office properties along 192nd and surrounding corridors. We handle interior maintenance and tenant improvement work for commercial properties here: door hardware repair and replacement, drywall and ceiling tile repair, restroom accessory installs, and general punch list work. Certificate of insurance available for property management programs. After-hours and weekend scheduling available for occupied businesses. For commercial work in Camas requiring permits, we apply through the City of Camas Community Development Department.",
			"crown-molding": "Crown molding installation in Camas is in high demand — many of the city's 1990s and 2000s homes were built without any trim package, and owners who've been in their Prune Hill or Lacamas Shores home for several years are ready to add the architectural detail that makes a custom home feel finished. We install everything from simple 3-inch paint-grade cove to built-up stacked crown assemblies that match the quality level of Camas homes. All inside corners are coped, not mitered, so joints stay tight as the house moves seasonally. We also install wainscoting, chair rail, and door and window casing as part of the same scope. Free written estimate for all Camas homeowners — pricing is based on your specific room dimensions, not a generic average.",
		},
	},
	ridgefield: {
		name: "Ridgefield, WA",
		description:
			"We install expert trim work and modern interior updates in Ridgefield, WA. Ridgefield has grown rapidly over the past decade, with many newer homes in Union Ridge and Bellwood that need finish carpentry completed or updated. Our team also works on older properties in the original Ridgefield townsite where repairs and refreshes are common. We provide free estimates and complete every job with a clean site.",
		neighborhoods: ["Union Ridge", "Bellwood", "Hillhurst", "South Ridgefield", "Ridgefield Townsite"],
		housingH2: "New Construction & Rapid Growth in Ridgefield",
		housingNotes:
			"Ridgefield is one of Clark County's fastest-growing cities, and the construction profile reflects it. Union Ridge and Bellwood are filled with homes built between 2010 and the present — newer construction on larger lots with cleaner infrastructure but often builder-grade finishes. It's common in these neighborhoods to find homes where the builder skipped crown molding, installed the cheapest interior doors, or used minimal baseboard profiles. Owners who've been in these homes a few years often want to customize — upgrade the trim package, tile the master shower properly, or install hardwood where the builder put carpet. The Ridgefield townsite and Hillhurst areas have older homes in the 1940s–1970s range with more traditional repair needs: drywall cracks, outdated fixtures, weathered exterior trim, and bathrooms that haven't been touched since the 80s. Both sides of Ridgefield's housing spectrum are jobs we handle regularly. The city's rapid growth also means tradespeople are in high demand here, so scheduling a licensed contractor can take time — Norbilt aims for same-week estimates for all Ridgefield homeowners.",
		commonProjects: [
			{ name: "Finish Carpentry on New Builds", desc: "Union Ridge and Bellwood homes frequently need trim package upgrades — crown molding, thicker baseboard profiles, and custom door casing to replace builder-grade material." },
			{ name: "Bathroom Remodels", desc: "Both older townsite homes and newer builds need bathroom work. Older homes get full gut remodels; newer homes get master suite upgrades with custom tile and fixtures." },
			{ name: "Flooring Updates", desc: "Many newer Ridgefield homes have carpet in living areas where owners want LVP or hardwood. We handle the full install including transitions and baseboard renail." },
			{ name: "Drywall Repair", desc: "Settlement cracks are common in Ridgefield's newer construction as homes are still adjusting. We repair and texture-match to restore walls to like-new condition." },
		],
		permitNotes:
			"Permits in Ridgefield are issued through the City of Ridgefield Community Development Department. For properties in unincorporated areas outside city limits, permits come from Clark County Community Development. Norbilt confirms which jurisdiction applies during the estimate and handles permit applications for all permitted work.",
		cityFAQs: [
			{
				q: "Do you work in newer Ridgefield subdivisions like Union Ridge and Bellwood?",
				a: "Yes — these are some of our most active areas. Newer builds in Union Ridge and Bellwood are structurally sound but often need finish work completed or upgraded. Trim packages, bathroom tile, and flooring upgrades are the most common requests. We provide free on-site estimates and flat-rate written quotes for all Ridgefield homeowners.",
			},
			{
				q: "How soon can you get to Ridgefield for an estimate?",
				a: "We typically schedule Ridgefield estimates within the same week of contact. Ridgefield is within our core service area — there's no travel surcharge and no difference in our pricing vs. Vancouver jobs.",
			},
		],
		serviceIntros: {
			"general-contractor": "Ridgefield is one of Clark County's fastest-growing cities, and its housing profile reflects two distinct realities: newer builds in Union Ridge and Bellwood where owners want finish carpentry completed or upgraded, and older townsite homes in the 1940s–1970s range that need more traditional repair and remodel work. Norbilt handles both. For permitted work within Ridgefield city limits, permits go through the City of Ridgefield Community Development Department. For properties just outside the city boundary, Clark County Community Development handles permits — we confirm the right jurisdiction during the estimate. Ridgefield is growing fast, which means licensed tradespeople are in high demand. We serve Ridgefield with the same scheduling priority as Vancouver jobs — no surcharge, same-week estimates, written price before we start.",
			"home-renovation": "Home renovation in Ridgefield breaks into two distinct categories. Union Ridge and Bellwood homeowners — primarily in newer builds from 2010 onward — want finish carpentry completed and cosmetic updates that make builder-grade homes feel custom: crown molding, thicker baseboard profiles, updated bathroom tile, and kitchen hardware upgrades. Ridgefield townsite and Hillhurst homeowners in older 1940s–1970s properties need a different scope: drywall repair and retexture, bathroom gut remodels replacing original fixtures and tile, and exterior weatherproofing. We handle both renovation profiles in Ridgefield with the same licensed standard. Most cosmetic renovation work doesn't require a permit; structural changes go through the City of Ridgefield. Free written estimate for all Ridgefield homeowners.",
			"home-additions": "Home additions in Ridgefield are permitted through the City of Ridgefield Community Development Department for in-city properties, or Clark County Community Development for addresses outside city limits. Union Ridge and Bellwood — Ridgefield's fastest-growing areas — are increasingly seeing addition scopes as homeowners who've been in their 2010s-era builds for several years want to add space: a home office off the back, a master suite bump-out, or a garage conversion for an in-law suite. The older Ridgefield townsite properties sometimes have single-car garages or unfinished spaces that convert well to conditioned living area. We handle the full addition scope in Ridgefield — plans coordination, permit application, framing through finish — with one written estimate before we start.",
			"construction-defect-repair": "Construction defect and water damage repair in Ridgefield is shaped by the city's large inventory of newer construction — Union Ridge and Bellwood builds from 2010 onward are still showing early signs of original builder defects in some cases: settlement cracks at corners, window installations that weren't properly tied into the weather barrier, and horizontal trim without adequate slope for drainage. These aren't necessarily catastrophic failures yet, but defect repair is best handled early before water has worked its way deep into wall cavities. Older Ridgefield townsite homes have more historic defects — original window and door installations from the 1950s and 1960s where flashing was minimal by modern standards. We trace defects to their source and restore correctly, with written documentation supporting any warranty or insurance claim.",
		},
	},
	"battle-ground": {
		name: "Battle Ground, WA",
		description:
			"Norbilt provides reliable handyman services and licensed renovations in Battle Ground, WA. North Clark County homes in Daybreak and Cherry Grove vary widely in age and style, from acreage properties on larger lots to newer subdivision homes. Our team handles both small maintenance tasks and larger interior projects throughout Battle Ground. We are one of the most active licensed contractors in this area.",
		neighborhoods: ["Daybreak", "Cherry Grove", "Lewisville", "Tukes Valley", "Battle Ground Village"],
		housingH2:
			"Older North County Homes in Battle Ground",
		housingNotes:
			"Battle Ground sits in north Clark County and has a distinctly different housing character than south county cities. The area mixes older established properties — some dating to the 1940s and 1950s in the original townsite — with large Daybreak subdivision homes from the 2000s and acreage properties throughout Lewisville and Tukes Valley. Older Battle Ground homes frequently have deferred maintenance: original drywall with hairline cracks, outdated bathroom tile from the 1970s and 80s, worn wood trim, and windows that haven't been resealed in years. Water intrusion is a recurring issue in older north county properties due to heavier rainfall and homes that haven't had regular maintenance. The Daybreak neighborhood skews newer, with 2000s–2010s construction that's holding up well but often needs cosmetic updates — tile replacements, trim upgrades, and kitchen refreshes. Battle Ground homeowners tend to be practical: they want the work done correctly and fairly priced, without a lot of back-and-forth. Norbilt has completed dozens of projects throughout Battle Ground and knows what licensed work looks like here.",
		commonProjects: [
			{ name: "Water Damage & Drywall Repair", desc: "Older Battle Ground homes frequently have hidden moisture damage behind walls and under floors. We assess the source, remove compromised material, and restore walls correctly with matched texture." },
			{ name: "Bathroom Refreshes & Remodels", desc: "Many Battle Ground bathrooms in 1970s–1990s homes have original tile, fixtures, and vanities that are due for replacement. We handle everything from cosmetic refreshes to full gut remodels." },
			{ name: "Handyman Punch Lists", desc: "North county homeowners often have a longer list of deferred tasks — sticking doors, worn caulking, dated hardware, loose railings. We clear the whole list in a single visit." },
			{ name: "Flooring Installation", desc: "LVP flooring upgrades are popular in Battle Ground ranch homes where owners are replacing worn carpet or vinyl. We handle install, transitions, and baseboard work." },
		],
		permitNotes:
			"Permits in Battle Ground are issued through the City of Battle Ground Building Department (360-342-5076). Properties outside city limits use Clark County Community Development. Norbilt handles permit applications as part of any permitted project and can advise which jurisdiction applies during the estimate.",
		cityFAQs: [
			{
				q: "Do you work in rural Battle Ground areas like Lewisville and Tukes Valley?",
				a: "Yes. We serve all of north Clark County including rural Battle Ground, Lewisville, and Tukes Valley. Acreage properties and older rural homes are jobs we're comfortable with — we know to budget extra time for deferred maintenance and hidden conditions that are common in this area.",
			},
			{
				q: "Are there licensed contractors who actually come to Battle Ground?",
				a: "Yes — Norbilt is one of the more active licensed contractors in north Clark County. We don't charge extra for the drive and we schedule Battle Ground estimates the same week. Licensed, insured Washington State general contractor.",
			},
		],
		serviceIntros: {
			"general-contractor": "Battle Ground sits in north Clark County with a housing mix that spans older townsite properties from the 1940s–1950s, mid-sized Daybreak subdivision homes from the 2000s, and rural acreage properties throughout Lewisville and Tukes Valley. Older Battle Ground homes often have deferred maintenance and hidden conditions that require a licensed contractor experienced in that era's construction — non-standard rough-ins, older framing, moisture intrusion behind walls. Permitted work within Battle Ground city limits goes through the City of Battle Ground Building Department; rural properties use Clark County Community Development. We're one of the more active licensed contractors in north Clark County, serving Battle Ground with the same schedule availability as our south county work. No travel surcharge, same-week estimates, written price before we start.",
			"home-renovation": "Home renovation in Battle Ground typically addresses deferred maintenance on older properties combined with cosmetic updates on Daybreak subdivision homes from the 2000s. Older townsite homes and rural properties throughout Lewisville and Tukes Valley often need renovation scopes that include drywall repair and retexture, bathroom remodels replacing original 1970s and 1980s fixtures, and door and window weatherization that hasn't been touched in years. Daybreak and newer Battle Ground homes more often need kitchen cosmetic updates, flooring replacements, and trim package additions. We handle multi-room renovation projects throughout Battle Ground as single coordinated scopes — one estimate, one crew. Permits for cosmetic work typically aren't required; structural or plumbing changes go through the City of Battle Ground. Same-week estimates for all Battle Ground homeowners.",
			"home-additions": "Home additions in Battle Ground are permitted through the City of Battle Ground Building Department for city-limit properties, or Clark County Community Development for rural and unincorporated addresses. Many Battle Ground homeowners outside city limits have acreage properties where a detached ADU or converted outbuilding makes sense as an in-law suite or rental unit. Within city limits, the most common addition scopes are room additions for extra bedrooms and garage conversions. The permit timeline in Battle Ground tends to be faster than in larger Clark County cities. We handle room additions, garage conversions, ADU construction, and bump-outs throughout Battle Ground — written estimate to close-out.",
			"construction-defect-repair": "Construction defect and water damage repair in Battle Ground is particularly common in older north county properties where years of heavy rainfall and limited maintenance have allowed water to find its way into wall cavities, rot exterior trim, and damage framing at window and door frames. Older townsite homes from the 1940s and 1950s sometimes show defects that are decades in the making — siding lapped incorrectly, window installations without drip caps, and original flashing long past its service life. We trace the moisture source, assess the full extent of damage, and restore to sound condition with new material — not a patch over the problem. Battle Ground defect repair scopes often coordinate with mitigation companies; we're available to begin the rebuild immediately once an area is cleared.",
			"commercial": "Commercial handyman and facility maintenance in Battle Ground serves the Battle Ground commercial corridor — downtown Main Street, Rasmussen Boulevard, and the professional and retail properties throughout north Clark County. We handle tenant improvement work, door and hardware repair, drywall and ceiling tile repair, restroom accessory installs, and general facility maintenance punch lists for Battle Ground commercial properties. Certificate of insurance available for property management companies. After-hours scheduling for occupied businesses. Commercial permits go through the City of Battle Ground Building Department.",
		},
	},
	washougal: {
		name: "Washougal, WA",
		description:
			"Norbilt provides home maintenance and interior updates for Washougal homeowners. Washougal properties range from older river-area homes near downtown to newer construction along Lookout Ridge with mountain views. Many homes here have original fixtures and trim that benefit from updates or replacement. Our team works throughout Washougal and the surrounding Camas–Washougal corridor with the same licensed, insured standard.",
		neighborhoods: ["Downtown Washougal", "River's Edge", "Lookout Ridge", "Steigerwald", "Canyon Creek"],
		housingH2: "Gorge-Area Homes and Moisture Realities",
		housingNotes:
			"Washougal sits at the eastern edge of Clark County along the Columbia River Gorge, and its housing stock reflects both its age and its setting. The downtown core and River's Edge area have homes from the 1940s through the 1970s — older construction with original fixtures, plaster or early drywall walls, and bathrooms that in many cases have never been updated. Lookout Ridge and Canyon Creek are much newer, with 1990s–2010s construction that has mountain and river views but increasingly needs cosmetic updates. The Gorge location means Washougal homes see higher humidity levels than inland Clark County, which accelerates caulk failure around windows, tubs, and exterior penetrations. Water intrusion issues in older downtown homes are more common than in dryer inland cities. Mold behind drywall after a slow leak is something we encounter with more frequency here. Washougal homeowners are often working with original finishes from decades past — original tile, wood-paneled walls, dropped ceilings — and want a contractor who can remove and update without damaging the surrounding structure. The Camas–Washougal corridor is a short drive for our crew, and we serve all Washougal addresses with the same pricing and same-week estimate availability.",
		commonProjects: [
			{ name: "Moisture & Water Damage Repair", desc: "Older Washougal homes near the river have higher humidity and a greater history of water intrusion. We assess, remove compromised material, and restore drywall and finishes correctly." },
			{ name: "Bathroom Updates in Older Homes", desc: "Downtown Washougal homes from the 1950s–70s often have original bathrooms. Cosmetic refreshes and full remodels are both common depending on condition." },
			{ name: "Window & Door Weatherization", desc: "Gorge weather accelerates seal failure on windows and exterior doors. Re-caulking, weatherstripping replacement, and door hardware updates are frequent Washougal jobs." },
			{ name: "Finish Carpentry", desc: "Lookout Ridge and Canyon Creek homeowners frequently want trim upgrades on their newer builds — crown molding, wainscoting, and custom door casing." },
		],
		permitNotes:
			"Permits in Washougal are issued through the City of Washougal Community Development (360-835-8501). Rural properties outside city limits fall under Clark County Community Development. Norbilt handles permit applications and can confirm which office applies during your estimate.",
		cityFAQs: [
			{
				q: "Do older Washougal homes near downtown need special handling?",
				a: "Yes — homes from the 1950s–70s in downtown Washougal and River's Edge sometimes have plaster walls, original fixture rough-ins, or moisture issues that require more careful approach than newer construction. We assess conditions honestly during the walkthrough and build that into the flat-rate quote before we start.",
			},
			{
				q: "Is Washougal within your regular service area?",
				a: "Yes. Washougal is a regular service area for Norbilt — no travel surcharge, same-week estimates, and the same licensed, insured standard as any Vancouver or Camas job. We work throughout the Camas–Washougal corridor regularly.",
			},
		],
		serviceIntros: {
			"general-contractor": "Washougal sits at the eastern edge of Clark County along the Columbia River Gorge, with downtown homes dating to the 1940s–1970s and newer construction in Lookout Ridge and Canyon Creek from the 1990s–2010s. Older downtown Washougal homes present unique general contractor challenges — plaster walls, original fixture rough-ins, and higher moisture exposure from the Gorge location mean each job requires careful assessment before quoting. The Gorge climate means water intrusion and rot are more common here than in drier inland cities. Permitted work within Washougal city limits goes through the City of Washougal Community Development Department. We work throughout the Camas–Washougal corridor regularly and treat Washougal as a standard service area — no travel surcharge, same-week estimates, written estimate before any work begins.",
			"home-renovation": "Home renovation in Washougal requires a contractor who understands the moisture realities of the Gorge location. Older downtown Washougal homes — many in their original 1960s and 1970s condition — are prime candidates for renovation but require careful assessment: original plaster or early drywall walls, bathroom fixtures from a previous era, and windows past their seal life. The higher humidity in the Gorge corridor means renovation work here often includes weatherization as part of the scope — re-caulking windows, replacing deteriorated weatherstripping, and addressing moisture entry points before closing walls. Lookout Ridge and Canyon Creek newer builds more often need finish carpentry upgrades and bathroom cosmetic refreshes. Permits for work requiring them go through the City of Washougal Community Development Department.",
			"home-additions": "Home additions in Washougal are permitted through the City of Washougal Community Development Department for city-limit properties, or Clark County Community Development for addresses outside city limits. Washougal homeowners considering additions should factor in the Gorge location's moisture realities — foundation drainage, exterior waterproofing, and proper flashing are especially important in the wetter Gorge microclimate. The most common addition scopes in Washougal include garage conversions in older downtown properties and room additions in Lookout Ridge and Canyon Creek newer builds. We handle the full addition process — plans coordination, permit application to the correct jurisdiction, framing through finish work — with a written flat-rate estimate before any work begins.",
			"construction-defect-repair": "Construction defect and water damage repair in Washougal is more common than in drier inland Clark County cities because of the Gorge location's higher humidity and the age of downtown housing. Older Washougal homes near the river sometimes have multiple overlapping defects — original window installations that never had proper flashing, wood siding in contact with the foundation, and trim that's been painted over rot rather than replaced. We start every defect repair assessment by tracing the entry point — fixing symptoms without correcting the source means the new material will repeat the same failure cycle. Written documentation of our findings is included, which supports insurance claims. No work begins until after a mitigation company has cleared and dried the affected area if water extraction is needed.",
			"commercial": "Commercial handyman and facility maintenance in Washougal serves the downtown Washougal commercial district, the Port of Camas-Washougal area, and commercial properties along SR-14. We handle interior maintenance and tenant improvement work for commercial properties here: door hardware repair and replacement, drywall and ceiling tile repair, restroom accessory installs, and general facility punch list work. Certificate of insurance available. After-hours and weekend scheduling available for occupied businesses. Commercial permits for Washougal properties go through the City of Washougal Community Development Department.",
		},
	},
	"brush-prairie": {
		name: "Brush Prairie, WA",
		description:
			"We offer custom carpentry and interior improvements in Brush Prairie, WA. Brush Prairie is home to a mix of acreage estates, Hockinson-area properties, and newer planned subdivisions — each requiring a different level of finish work and maintenance. Our team is comfortable working on large properties with high-end trim expectations as well as straightforward repairs on everyday homes. Free estimates for all Brush Prairie homeowners.",
		neighborhoods: ["Hockinson", "Meadow Glade", "Curtin Creek", "Harrington Hills", "Brush Prairie Estates"],
		housingH2:
			"Acreage Estates & Rural Ranches in Brush Prairie",
		housingNotes:
			"Brush Prairie is semi-rural north Clark County — Hockinson School District territory, known for larger lots, acreage properties, and a mix of custom homes and established ranches. The housing profile is distinct from the denser suburban cities. Custom homes in Harrington Hills and Brush Prairie Estates often have high-end finish expectations: detailed trim packages, custom tile work, hardwood floors, and built-in cabinetry. These are homes where the owners notice the difference between a good cut and a sloppy one. The Meadow Glade and Curtin Creek areas have more modest properties — 1970s–1990s ranches on rural lots where repair and maintenance work is the more common request. Deferred maintenance is common on these older properties: worn drywall, outdated fixtures, failing caulking on older tile, and doors that have shifted with the foundation over decades. Brush Prairie properties tend to be larger than suburban equivalents, which means flooring and carpentry jobs have more square footage and linear footage — both cost and timeline should be planned accordingly. Norbilt serves all Brush Prairie addresses and is comfortable with both the high-end custom work and the practical maintenance repairs this area generates.",
		commonProjects: [
			{ name: "Custom Finish Carpentry", desc: "Acreage estates in Harrington Hills and Brush Prairie Estates frequently request crown molding, built-in bookshelves, wainscoting, and custom trim packages that match the home's quality level." },
			{ name: "Flooring on Large Properties", desc: "Larger Brush Prairie homes mean larger flooring jobs. LVP and hardwood installations on open-plan main floors and upper landings are common projects here." },
			{ name: "Bathroom Remodels", desc: "Older ranches in Meadow Glade and Curtin Creek often have original 1970s–1980s bathrooms. Full remodels and tub-to-shower conversions are frequent in this area." },
			{ name: "Home Repair Punch Lists", desc: "Acreage properties accumulate repair needs over time. Sticking doors, worn weatherstripping, drywall cracks, and fixture updates are typical items on Brush Prairie punch lists." },
		],
		permitNotes:
			"Brush Prairie is unincorporated Clark County — all permits are issued through Clark County Community Development (564-397-2375). There is no separate city permit office for Brush Prairie or Hockinson addresses. Norbilt handles permit applications as part of any permitted project.",
		cityFAQs: [
			{
				q: "Do you serve rural properties and acreage homes in Brush Prairie and Hockinson?",
				a: "Yes. Acreage and rural properties are a normal part of our work in north Clark County. We're familiar with the finish expectations on custom Brush Prairie homes and the practical repair needs of older rural ranches. No travel surcharge for Brush Prairie or Hockinson addresses.",
			},
			{
				q: "What's the most common project type in Brush Prairie?",
				a: "It splits by neighborhood. Harrington Hills and estate properties most often request finish carpentry upgrades and flooring. Meadow Glade and Curtin Creek ranches more often need drywall repair, bathroom updates, and general maintenance punch lists.",
			},
		],
		serviceIntros: {
			"general-contractor": "Brush Prairie is semi-rural north Clark County — Hockinson School District territory with a mix of custom estate homes in Harrington Hills and Brush Prairie Estates, and older rural ranches in Meadow Glade and Curtin Creek. As a licensed general contractor, Norbilt handles both ends of the Brush Prairie spectrum: high-end custom finish work on estate properties where the existing trim package sets a high bar, and practical maintenance and repair work on older rural properties with deferred upkeep. All permits for Brush Prairie and Hockinson addresses go through Clark County Community Development — Brush Prairie has no separate city permit office. We serve all Brush Prairie addresses with no travel surcharge and same-week estimate availability.",
			"home-renovation": "Home renovation in Brush Prairie falls into two categories based on neighborhood. Harrington Hills and Brush Prairie Estates — custom estate homes with high finish expectations — most often need renovation scopes that elevate existing quality: custom trim package additions, hardwood flooring upgrades, master bath refreshes with premium tile and fixtures. Meadow Glade and Curtin Creek ranches more often call for practical renovation work: LVP flooring to replace worn carpet, bathroom updates replacing original 1970s and 1980s tile, and drywall repair throughout. We handle both profiles throughout Brush Prairie. All permits for Brush Prairie and Hockinson addresses go through Clark County Community Development. No travel surcharge, same-week estimates, flat-rate written price before we start.",
			"home-additions": "Home additions in Brush Prairie — all in unincorporated Clark County — go through Clark County Community Development for permits. There's no separate city permit office for Brush Prairie or Hockinson addresses. Brush Prairie properties are often larger than typical suburban lots, which creates more opportunity for ADU placement and room additions without setback constraints. Estate properties in Harrington Hills sometimes add finished space to existing unused garage bays. Older ranches in Meadow Glade and Curtin Creek more often convert an attached garage to conditioned in-law space. ADU and addition rules are set at the county level for unincorporated Brush Prairie — we review the applicable regulations for your specific parcel during the estimate.",
			"construction-defect-repair": "Construction defect and water damage repair in Brush Prairie involves a range of property types — custom estate homes where a defect repair must match high-end finish work, and older rural ranches where years of deferred maintenance have allowed multiple defect paths to develop simultaneously. Acreage properties in Brush Prairie often have exterior exposures that increase moisture risk: tree canopy that keeps siding damp, grade that slopes toward the foundation, and outbuildings with no gutters or drainage. We assess the full scope before restoration — including tracing water paths that may have traveled further than visible damage suggests. All defect repair permits for Brush Prairie go through Clark County Community Development. Written documentation of findings and repair scope provided at the estimate.",
		},
	},
	felida: {
		name: "Felida, WA",
		description:
			"Norbilt delivers detail-oriented home improvements in Felida, WA. Felida is one of Clark County's more established residential communities, with many homes built in the 1980s and 1990s that are now due for fixture updates, trim refreshes, and interior repairs. Our team handles everything from caulking and hardware replacement to full room updates. We bring professional results to every Felida home we work in.",
		neighborhoods: ["Felida Overlook", "Lakeshore Park", "Erickson Farms", "Felida Park", "Ridgecrest"],
		housingH2: "1980s–2000s Felida Homes Turning a Corner",
		housingNotes:
			"Felida is an established residential community in northwest Clark County — one of the more desirable areas of unincorporated Vancouver. Most Felida homes were built between 1980 and 2000, with a concentration of well-kept properties on larger lots with mature landscaping. The housing is predominantly owner-occupied, single-family, and well-maintained — but at 30–40 years old, many of these homes are now hitting the age window where interior systems need attention. Bathrooms from the 1980s–90s have original tile, fixtures, and vanities that homeowners are ready to replace. Kitchen hardware and countertops from that same era often feel dated. Caulking around windows and in bathrooms has completed its lifespan and needs replacement to prevent water intrusion. Trim and baseboards from this era were often builder-grade and owners upgrading before a sale or for personal satisfaction frequently request crown molding and thicker profile trim. Felida sits between Salmon Creek and the Ridgefield corridor, giving it a quieter, more residential character. Homeowners here tend to be established families or empty nesters — buyers who invest in quality updates and expect the work to last. Norbilt has completed numerous projects in Felida and provides free estimates throughout the area.",
		commonProjects: [
			{ name: "Bathroom Updates", desc: "1980s–1990s Felida bathrooms are the most common remodel request — original tile, vanity, and fixtures updated to modern finishes. Cosmetic refreshes and mid-range remodels both common." },
			{ name: "Trim & Carpentry Upgrades", desc: "Many Felida homes were built with minimal trim. Crown molding, updated door and window casing, and wainscoting are popular updates before sales or personal upgrades." },
			{ name: "Kitchen Refreshes", desc: "Counter replacements, backsplash installs, and hardware upgrades in 1990s–2000s kitchens are frequent — layouts stay the same, but the finishes get a decade-appropriate update." },
			{ name: "Window & Door Re-caulk", desc: "Homes at this age have caulking that's past its service life. Re-caulking around windows, doors, and in wet areas is a common single-visit repair throughout Felida." },
		],
		permitNotes:
			"Felida is in unincorporated Clark County — permits are issued through Clark County Community Development (564-397-2375). Norbilt handles permit applications as part of any permitted project and can advise during the estimate whether the planned scope requires a permit.",
		cityFAQs: [
			{
				q: "What kind of work do Felida homeowners typically request?",
				a: "Bathroom updates are the most common — 1980s–90s fixtures, tile, and vanities are at the age where most owners want a refresh or full remodel. Trim upgrades and kitchen refreshes are close behind. Most Felida jobs are driven by either presale prep or personal quality-of-life improvements.",
			},
			{
				q: "Is Felida within your standard service area?",
				a: "Yes. Felida is a regular area for Norbilt. We serve all Felida neighborhoods — Felida Overlook, Lakeshore Park, Erickson Farms, Felida Park, and Ridgecrest — with no travel surcharge and same-week estimate availability.",
			},
		],
		serviceIntros: {
			"general-contractor": "Felida is an established residential community in northwest Clark County with a housing stock concentrated in the 1980s–2000s era — owner-occupied, well-maintained, but hitting the age where interior systems need a licensed contractor's attention. Bathrooms from the 1980s and 1990s are reaching the end of their design life. Kitchens need countertop and hardware updates. Permits for Felida go through Clark County Community Development — Felida is in unincorporated Clark County with no separate city permit office. Felida homeowners tend to be established families who invest in quality updates that last. Norbilt serves Felida with the same pricing and schedule availability as any Vancouver job — no travel surcharge, same-week estimates, written flat-rate price before work begins.",
			"home-renovation": "Home renovation in Felida is typically driven by the 30–40 year age window that most of its housing stock has reached — the point where original finishes feel dated and cosmetic updates make a significant difference in livability and resale value. 1980s and 1990s Felida homes most often need bathroom refreshes replacing original tile, vanities, and fixtures; kitchen updates replacing dated countertops and hardware; trim package additions where builder-grade baseboards are overdue for upgrade; and flooring replacement throughout the main level. Most cosmetic renovation work in Felida doesn't require a permit. For work that does, Felida is in unincorporated Clark County — permits go through Clark County Community Development. We serve Felida with same-week estimates and flat-rate written pricing.",
			"home-additions": "Home additions in Felida — all in unincorporated Clark County — are permitted through Clark County Community Development. 1980s and 1990s Felida homes often have single or two-car garages that convert well to in-law suites or home offices, and modest backyard setbacks that allow room additions off the rear of the home. Felida's established neighborhood character and owner-occupied base means addition projects here are typically about adding quality conditioned space rather than maximizing density. We handle garage conversions, room additions, and ADU scopes throughout Felida with a written flat-rate estimate before work begins. We include permit timeline expectations in the estimate — Clark County permit review for residential additions varies by complexity.",
			"construction-defect-repair": "Construction defect and water damage repair in Felida typically involves homes that have reached the age window where original builder shortcuts become visible. 1980s and 1990s Felida construction sometimes included window installations without properly integrated flashing, horizontal deck or balcony surfaces without adequate drainage, and caulk as a substitute for proper flashing at penetrations. By the 30–40 year mark, these shortcuts can result in water intrusion into wall cavities that isn't apparent until damage is significant. We identify the entry point, assess the extent of damage, and restore correctly — not a cosmetic patch over wet material. Felida defect repair permits go through Clark County Community Development. Written estimate after assessment, with documentation of findings for insurance purposes.",
		},
	},
	"hazel-dell": {
		name: "Hazel Dell, WA",
		description:
			"We provide trusted home repairs and bathroom updates in Hazel Dell, WA. Hazel Dell's housing stock includes many mid-century homes and 1970s–80s builds where original fixtures, drywall, and carpentry are showing age. Our team handles these updates quickly and cleanly, restoring walls, replacing fixtures, and refreshing tired spaces. We serve all Hazel Dell neighborhoods and provide same-week estimates for most jobs.",
		neighborhoods: ["Starcrest", "Northeast Hazel Dell", "West Hazel Dell", "Minnehaha", "Fircrest"],
		housingH2:
			"Hazel Dell's Mid-Century Housing Stock",
		housingNotes:
			"Hazel Dell is one of Clark County's older suburban communities — a dense residential area in north Vancouver where much of the housing was built between the 1940s and the 1980s. This is some of the oldest housing stock in the county, and it shows. Homes in Starcrest and West Hazel Dell often have original drywall with decades of settlement cracks, outdated plaster in the oldest properties, and bathroom tile from the 1960s and 70s that's been grouted over and re-grouted multiple times. Popcorn ceilings are extremely common throughout Hazel Dell — many homeowners want them scraped and replaced with a clean knockdown or smooth finish. Original windows are past their seal life. Older plumbing rough-ins don't always align with modern fixture footprints without adapter work. What Hazel Dell homeowners share is a practical approach: they know these are older homes and they want honest pricing and work that holds up, not a quick patch that fails in two years. Norbilt has done extensive work in Hazel Dell, particularly on drywall, bathroom updates, and general repair punch lists. We know what to expect in this housing era and we price it honestly.",
		commonProjects: [
			{ name: "Drywall Repair & Popcorn Ceiling Removal", desc: "Settlement cracks, hole patches, and popcorn ceiling removal are among the most frequent Hazel Dell jobs. We match textures and restore walls to clean, paint-ready condition." },
			{ name: "Bathroom Remodels", desc: "Original 1960s–1970s bathrooms are common in Hazel Dell. Full gut remodels — new tile, vanity, fixture, and all — are the most thorough solution and one of the best investments before a sale." },
			{ name: "Fixture & Hardware Replacement", desc: "Outdated light fixtures, ceiling fans, faucets, and cabinet hardware throughout the home. Most can be updated in a single half-day visit." },
			{ name: "Window Re-caulk & Weatherization", desc: "Older windows throughout Hazel Dell have failed seals and drafts. Re-caulking exterior frames and replacing weatherstripping is a high-value maintenance repair here." },
		],
		permitNotes:
			"Hazel Dell is in unincorporated Clark County — all residential permits are issued through Clark County Community Development (564-397-2375). There is no separate permit office for Hazel Dell addresses. Norbilt handles permit applications as part of any permitted project.",
		cityFAQs: [
			{
				q: "Can you work on older Hazel Dell homes from the 1950s and 60s?",
				a: "Yes — this is exactly the kind of home we work in most often. Older construction means more careful assessment before quoting, and we build honest allowances for hidden conditions into our flat-rate price. We don't lowball the estimate and add surprises at the end.",
			},
			{
				q: "How much does popcorn ceiling removal cost in Hazel Dell?",
				a: "Popcorn ceiling scrape, skim, and retexture depends on room size and whether there is asbestos (homes before 1978 require testing). We assess and quote at the walkthrough — pricing varies based on ceiling height, room size, and the specific texture you want applied.",
			},
		],
		serviceIntros: {
			"general-contractor": "Hazel Dell is one of Clark County's older suburban communities, with much of its housing stock built between the 1940s and 1980s. As a licensed general contractor working in Hazel Dell, we routinely encounter the challenges of that era's construction — original drywall with decades of hairline cracks, non-standard bathroom rough-ins, popcorn ceilings, and outdated electrical fixtures at their replacement age. All permits for Hazel Dell go through Clark County Community Development — there's no separate permit office for Hazel Dell addresses. Hazel Dell homeowners value honest pricing and straightforward work: they know what deferred maintenance looks like and they want a contractor who assesses accurately and quotes honestly. Norbilt serves all Hazel Dell neighborhoods with same-week estimate availability and no travel surcharge.",
			"home-renovation": "Home renovation in Hazel Dell means working with some of Clark County's oldest housing stock — 1940s through 1980s construction where renovation is as much about maintenance repair as cosmetic upgrade. A realistic Hazel Dell renovation scope often includes drywall repair and retexture to address decades of settlement cracks, bathroom updates replacing original 1960s or 1970s fixtures and tile, re-caulking throughout windows and wet areas, and updated lighting and hardware replacing outdated fixtures. Some of these updates are as much preservation as renovation — these homes have solid bones and proper updates make them significantly more livable. All permits for Hazel Dell go through Clark County Community Development. We work throughout Hazel Dell regularly with same-week estimates and no travel surcharge.",
			"home-additions": "Home additions in Hazel Dell — in unincorporated Clark County — are permitted through Clark County Community Development. Hazel Dell is a denser suburban community where addition footprints are constrained by lot size and setback requirements — typical projects are bump-out additions extending an existing room, or garage conversions adding conditioned space without expanding the building footprint. Single-car garages throughout Hazel Dell's older housing stock are frequently converted to home offices or in-law spaces, particularly as family configurations change. We review the specific setback and coverage requirements for your Hazel Dell property during the estimate. Full addition scope: plans coordination, permit application, framing through finish, written flat-rate price before we start.",
			"construction-defect-repair": "Construction defect and water damage repair in Hazel Dell is common in the area's older housing stock — homes from the 1940s through 1980s where original exterior assemblies have failed or been patched improperly over the years. Window sills in original 1960s and 1970s construction frequently show dry rot at corners where end grain was never sealed. Plumbing leaks in older pipes have caused drywall damage in walls and ceilings that wasn't fully addressed at the time. We assess carefully — Hazel Dell's older homes can have hidden damage that extends further than visible symptoms suggest. Post-mitigation rebuilds, dry rot repair, and water intrusion source correction are all within our standard scope. All permits for Hazel Dell defect repair go through Clark County Community Development.",
			"commercial": "Commercial handyman and facility maintenance in Hazel Dell serves the dense commercial corridor along Fourth Plain Blvd and the retail and service properties throughout north Vancouver's Hazel Dell area. We handle tenant improvement work, door and hardware repair, drywall and ceiling tile repair, restroom fixture installs, and general facility maintenance punch lists for commercial properties here. Certificate of insurance available for national facility management programs. After-hours scheduling for occupied retail and service businesses. Commercial permits for Hazel Dell properties go through Clark County Community Development — the area is in unincorporated Clark County.",
		},
	},
	"salmon-creek": {
		name: "Salmon Creek, WA",
		description:
			"Norbilt offers drywall repair, interior finishing, and home updates in Salmon Creek, WA. Salmon Creek has a wide range of home ages and styles, from 1990s developments near Mount Vista to newer construction along the Salmon Creek corridor. Our team matches textures precisely, installs clean trim work, and keeps every project on schedule. We serve all Salmon Creek neighborhoods with free, no-obligation estimates.",
		neighborhoods: ["Mount Vista", "Salmon Creek Estates", "Clineline", "Felida Ridge", "Queensborough"],
		housingH2:
			"1990s–2000s Suburb Homes in Salmon Creek",
		housingNotes:
			"Salmon Creek is a broad north Vancouver corridor with one of the more consistent housing profiles in Clark County — primarily 1990s through early 2000s suburban construction on medium-sized lots. Mount Vista, Salmon Creek Estates, and Queensborough were developed largely during this era and represent the dominant housing type here: two-story suburban homes in generally good condition, now 20–30 years old and entering the age where cosmetic updates and maintenance repairs become priorities. These homes were well-built for their time but the original finishes are showing age. Bathroom tile from 1995 looks dated. Builder-grade trim profiles throughout the main floor are candidates for upgrade. Caulking in wet areas has completed its useful life. Kitchens that were standard-issue in 1998 benefit from backsplash installs, countertop replacements, and hardware updates. Clineline and the older parts of Felida Ridge have a slightly older housing profile — some 1980s construction with more wear. Norbilt works throughout the Salmon Creek area regularly, particularly on the cosmetic update and bathroom remodel requests that define this neighborhood age segment. Same-week estimates for all Salmon Creek addresses.",
		commonProjects: [
			{ name: "Bathroom Cosmetic Refreshes & Remodels", desc: "1990s–early 2000s bathrooms in Salmon Creek are prime candidates for updates — new tile, vanity, fixtures, and lighting without necessarily a full gut." },
			{ name: "Kitchen Updates", desc: "Countertop replacement, backsplash installation, and hardware upgrades are common in Salmon Creek kitchens that are structurally sound but visually dated." },
			{ name: "Finish Carpentry Upgrades", desc: "Builder-grade trim throughout these homes is commonly upgraded — crown molding in main living areas, door and window casing replacements, and wainscoting in dining rooms." },
			{ name: "Flooring Updates", desc: "Original carpet replacements with LVP or hardwood are among the most impactful upgrades in Salmon Creek's 1990s–2000s homes." },
		],
		permitNotes:
			"Salmon Creek is in unincorporated Clark County — all permits are issued through Clark County Community Development (564-397-2375). Norbilt handles permit applications as part of any permitted project.",
		cityFAQs: [
			{
				q: "What's the typical project in a Salmon Creek home?",
				a: "Most Salmon Creek requests are cosmetic updates on well-maintained 1990s–2000s homes: bathroom tile and fixture updates, kitchen backsplash and countertop installs, crown molding additions, and flooring upgrades. These homes don't typically have major structural issues — owners are updating for personal satisfaction or presale value.",
			},
			{
				q: "Do you serve all Salmon Creek neighborhoods including Mount Vista and Clineline?",
				a: "Yes — we serve all Salmon Creek addresses with no travel charge. Mount Vista, Salmon Creek Estates, Clineline, Felida Ridge, and Queensborough are all within our standard service area with same-week estimate availability.",
			},
		],
		serviceIntros: {
			"general-contractor": "Salmon Creek is one of Clark County's newer suburban communities, with the bulk of its housing built between 1990 and 2010. As a licensed general contractor in Salmon Creek, our work typically involves the second wave of maintenance these homes require: bathroom tile and vanity replacements on 20–25-year-old original finishes, finish carpentry upgrades from builder-grade profiles to custom trim packages, and kitchen cosmetic updates that modernize the layout without moving walls. All permits for Salmon Creek go through Clark County Community Development — there's no separate city permit office here. We serve every Salmon Creek neighborhood with same-week estimate availability and no travel surcharge.",
			"home-renovation": "Home renovation in Salmon Creek tends to focus on the cosmetic upgrade cycle that defines 1990s–2000s homes in their second decade of ownership. These are well-constructed, structurally sound homes where the original builder finishes are simply dated. Bathroom refreshes — new tile, updated vanities, modern fixtures — are the most requested renovation scope. Kitchen updates follow closely: backsplash installation, countertop replacement, and cabinet hardware upgrades that make a 1998 kitchen feel current without touching the layout. Flooring replacement over original carpet is a third common priority. All permits through Clark County Community Development. Norbilt works throughout Salmon Creek regularly.",
			"home-additions": "Home additions in Salmon Creek — all in unincorporated Clark County — are permitted through Clark County Community Development. Salmon Creek's 1990s–2000s housing stock sits on medium-sized lots, so addition scope is typically constrained by setback requirements. Garage conversions — particularly converting a two-car garage into a home office, in-law suite, or bonus room — are the most common addition type here: they add conditioned space without touching the building footprint. Bump-out additions of 100–300 sq ft extending an existing room are also practical where lot coverage allows. We review specific setback and coverage requirements for your Salmon Creek address at the walkthrough.",
			"construction-defect-repair": "Construction defect and water damage repair in Salmon Creek is most commonly encountered in homes built during the 1990s and early 2000s when OSB sheathing and builder-grade window installations became standard. This construction era is now showing its first significant wave of water intrusion issues: window sills where the original sealant has failed, flashing at roof-to-wall intersections that wasn't detailed correctly, and deck ledger connections that allowed water infiltration into rim joists. We trace intrusion to its source, correct the assembly, and rebuild the affected framing and drywall. All permits through Clark County Community Development.",
		},
	},
	"five-corners": {
		name: "Five Corners, WA",
		description:
			"We offer dependable carpentry and handyman solutions in Five Corners, WA. Five Corners sits at the center of several established Vancouver neighborhoods, with homes spanning multiple decades and a wide range of repair and update needs. Our team handles everything from small fixture swaps to multi-room interior projects. We work efficiently, price by the job, and leave every home cleaner than we found it.",
		neighborhoods: ["Sunnyside", "Covington", "Orchards West", "Ellsworth", "Burton"],
		housingH2:
			"Older Vancouver Housing in Five Corners",
		housingNotes:
			"Five Corners is a central Vancouver hub surrounded by established residential neighborhoods. The intersection of 192nd Ave and SE 1st St anchors a community of diverse housing stock — Sunnyside and Covington have 1970s and 1980s homes with the typical deferred maintenance of that era, while newer construction exists on infill lots along the corridors. Orchards West and Ellsworth have a mix that spans from older ranch homes to 1990s two-stories. What Five Corners lacks in neighborhood character it makes up for in accessibility — it's centrally located within east-central Vancouver and one of the fastest areas for us to reach from anywhere in the city. Homes in this area skew toward working families who want practical, reliable repairs done at fair prices without a lengthy sales process. Common calls from Five Corners are drywall patches, fixture replacements, door and window adjustments, and bathroom updates. The housing age range means we see everything from popcorn ceiling removal in older homes to cosmetic bath refreshes in 1990s builds. Norbilt provides same-week estimates for all Five Corners addresses and handles jobs of any size in the area.",
		commonProjects: [
			{ name: "Drywall Repair & Patching", desc: "Settlement cracks and patch repairs are consistent throughout this area's 1970s–1990s housing stock. We match existing textures and deliver paint-ready results." },
			{ name: "Bathroom Updates", desc: "Outdated bathrooms across multiple decades — from 1970s original tile to 1990s builder finishes — are common remodel targets in Five Corners homes." },
			{ name: "Door & Window Repairs", desc: "Older homes throughout Five Corners have sticking doors, worn weatherstripping, and hardware that's failed. Most are resolved in a single visit." },
			{ name: "Handyman Punch Lists", desc: "Multi-task handyman visits are common in Five Corners — homeowners want to clear a list efficiently rather than schedule multiple contractors." },
		],
		permitNotes:
			"Five Corners is in unincorporated Clark County — permits are issued through Clark County Community Development (564-397-2375). Norbilt handles permit applications as part of any permitted project.",
		cityFAQs: [
			{
				q: "Is Five Corners in your regular service area?",
				a: "Yes — Five Corners is one of the most central locations in east Vancouver and a frequent area for Norbilt. No travel surcharge, same-week estimates, and the same licensed standard as any other Clark County address.",
			},
			{
				q: "What's the most common repair call from Five Corners homeowners?",
				a: "Drywall repair and general handyman punch lists are the most frequent — these homes tend to be older and have accumulated deferred maintenance. Bathroom updates are a close second.",
			},
		],
		serviceIntros: {
			"general-contractor": "Five Corners is a central Vancouver hub where the housing stock spans several decades — 1970s and 1980s homes in Sunnyside and Covington, 1990s construction in Orchards West, and infill lots along the main corridors. As a licensed general contractor in Five Corners, our scope here runs the full range: drywall repair and texture matching throughout older homes with decades of settlement, bathroom remodels replacing original 1970s or 1980s finishes, door and window adjustments in homes that have shifted over the decades, and cosmetic updates in 1990s homes that are structurally sound but visually dated. All Five Corners permits go through Clark County Community Development. Centrally located and easy to reach — same-week estimates with no travel surcharge.",
			"home-renovation": "Home renovation in Five Corners addresses the range of ages across its neighborhoods. In Sunnyside and Covington, renovation often means repair-first work — correcting deferred maintenance before cosmetic upgrades: drywall settlement repair, bathroom gut remodels replacing original 1970s fixtures and tile, and door planing and hardware replacement throughout. In Orchards West and newer streets, the renovation scope is more cosmetic: kitchen backsplash and hardware updates, bathroom refreshes, and flooring replacement over original carpet. We assess each Five Corners home individually and quote what it actually needs. All permits through Clark County Community Development.",
			"home-additions": "Home additions in Five Corners — in unincorporated Clark County — are permitted through Clark County Community Development. Five Corners sits in denser residential areas where lot coverage and setback requirements constrain addition footprints. The most practical addition types here are garage conversions, adding conditioned space without increasing the building's footprint, and modest bump-out additions of 100–200 sq ft. We review lot coverage and setback requirements for your specific Five Corners address at the walkthrough. Full scope: plans coordination, permit application, framing through finish.",
			"construction-defect-repair": "Construction defect and water damage repair in Five Corners varies by housing era. Older 1970s homes in Sunnyside and Covington show dry rot at window sills and exterior trim that wasn't sealed properly decades ago — often patched once or twice rather than fully repaired. 1980s and 1990s homes have water intrusion patterns associated with failed caulk at windows and original roofing that has completed its service life. We trace every intrusion to its source before rebuilding any interior work. Post-mitigation rebuilds, dry rot repair, and framing repair are all within our standard scope. All permits through Clark County Community Development.",
		},
	},
	orchards: {
		name: "Orchards, WA",
		description:
			"Norbilt provides efficient home maintenance and interior repairs in Orchards, WA. The Orchards area includes many 1970s and 1980s homes along Burnt Bridge Creek and Sifton where drywall, trim, doors, and fixtures are due for updates. Our team is familiar with these home styles and the most common issues they develop over time. We provide fast, licensed service for Orchards homeowners at honest flat-rate prices.",
		neighborhoods: ["Burnt Bridge Creek", "Sifton", "Heritage", "Orchards Park", "Hearthwood"],
		housingH2: "East Vancouver's 1960s–90s Homes in Orchards",
		housingNotes:
			"Orchards is east Vancouver — a large residential area built primarily from the 1960s through the 1990s, with a housing profile that closely mirrors Hazel Dell and Five Corners in age and condition. Burnt Bridge Creek and Sifton have older homes in the 1960s–1970s range where maintenance repairs are the primary need: drywall settlement cracks, original bathroom tile well past its service life, doors that have shifted off plumb over the decades, and fixtures from a previous era. Heritage and Orchards Park have slightly newer stock from the 1980s and early 1990s where cosmetic updates are the more common ask — bathroom refreshes, kitchen hardware, and trim upgrades. Hearthwood has newer infill construction. Orchards is a practical, family-oriented community where homeowners aren't looking for luxury — they want dependable licensed work at honest prices. We handle everything from quick single-task repairs to full bathroom remodels throughout Orchards. The area is a short drive from our standard operating area and we serve it with the same scheduling priority as Vancouver proper.",
		commonProjects: [
			{ name: "Drywall Repair", desc: "Settlement cracks and patch repairs are consistent throughout Orchards' 1960s–1980s housing stock. Texture matching to orange peel and knockdown finishes is common." },
			{ name: "Bathroom Remodels", desc: "Original 1960s–70s bathrooms in Burnt Bridge Creek and Sifton homes are common full remodel candidates. 1980s homes more often get cosmetic refreshes." },
			{ name: "Door Adjustments & Hardware", desc: "Older homes in Orchards frequently have doors that stick or fail to latch properly due to foundation settling. Most are resolved in under two hours." },
			{ name: "Fixture Replacement", desc: "Outdated lighting, ceiling fans, faucets, and cabinet hardware throughout Orchards homes. Most updates completed in a single half-day visit." },
		],
		permitNotes:
			"Orchards is in unincorporated Clark County — all permits are issued through Clark County Community Development (564-397-2375). Norbilt handles permit applications for all permitted project scopes.",
		cityFAQs: [
			{
				q: "Do you serve Orchards and east Vancouver?",
				a: "Yes. Orchards is within our regular service area — Burnt Bridge Creek, Sifton, Heritage, Orchards Park, and Hearthwood are all standard coverage. No travel surcharge and same-week estimates available.",
			},
			{
				q: "What do older Orchards homes from the 1960s–70s typically need?",
				a: "Drywall repair and texture matching are the most common call. Bathroom remodels — replacing original 1960s tile, fixtures, and vanities — are close behind. Door adjustments and fixture replacements are frequent single-visit repairs throughout the area.",
			},
		],
		serviceIntros: {
			"general-contractor": "Orchards is east Vancouver with one of Clark County's widest housing age ranges — 1960s ranch homes in Burnt Bridge Creek and Sifton through 1990s construction in Heritage and Orchards Park, with newer infill in Hearthwood. As a licensed general contractor in Orchards, the scope we see reflects that diversity: in older neighborhoods, work often starts with repair-first priorities — drywall settlement and texture matching, full bathroom gut remodels replacing 1960s tile and fixtures, and door adjustments throughout homes that have shifted over fifty years. In newer Orchards neighborhoods, the work is more cosmetic. All permits for Orchards go through Clark County Community Development. We work throughout the area regularly with same-week estimates.",
			"home-renovation": "Home renovation in Orchards depends significantly on which part of the community the home is in. Burnt Bridge Creek and Sifton — Orchards' oldest areas — frequently need repair-integrated renovation: drywall crack repair built into surface prep, bathroom remodels that address original 1960s or 1970s rough-ins, and plumbing fixture updates replacing outdated valves and supply lines. Heritage and Orchards Park have 1980s–90s homes where renovation is more cosmetic: kitchen backsplash and countertop installs, bathroom refreshes, and flooring upgrades. We assess Orchards homes accurately and price what they actually need. All permits through Clark County Community Development.",
			"home-additions": "Home additions in Orchards — unincorporated Clark County — are permitted through Clark County Community Development. Orchards' range of lot sizes means addition feasibility varies considerably by address. Older areas like Burnt Bridge Creek sometimes have larger lots where room additions or detached ADUs are feasible. Newer areas like Heritage have tighter lot coverage, making garage conversions the more practical option. We review setbacks, lot coverage, and addition feasibility for your specific Orchards address at the walkthrough before discussing scope or cost.",
			"construction-defect-repair": "Construction defect and water damage repair in Orchards is most prevalent in its older housing stock. 1960s and 1970s homes in Burnt Bridge Creek and Sifton have original exterior trim where end grain was never properly sealed, leading to dry rot at window sills, door thresholds, and fascia boards. Some of these repairs have been patched rather than properly replaced — we find multiple layers of caulk and paint over soft wood that should have been cut out years ago. We complete proper repairs: cut to sound wood, correct the flashing, and rebuild with sealed materials. All permits through Clark County Community Development.",
			"commercial": "Commercial maintenance and handyman services in Orchards serve the retail and service businesses along NE Fourth Plain Blvd and the commercial corridors throughout east Vancouver. Drywall and ceiling tile repair, door and hardware service, restroom fixture installs, and tenant improvement work are common scopes. After-hours scheduling available for occupied retail. Certificate of insurance available for facility management programs. All commercial permits through Clark County Community Development.",
		},
	},
	"mill-plain": {
		name: "Mill Plain, WA",
		description:
			"Modernize your Mill Plain home with custom trim, flooring updates, and interior repairs from Norbilt. Mill Plain is one of Vancouver's busiest residential corridors, with homes ranging from early 2000s builds to recent new construction in Cimarron and Landover. Whether you need a quick maintenance fix or a room-level interior update, our team delivers clean, professional results. Free estimates for all Mill Plain homeowners.",
		neighborhoods: ["Cimarron", "Landover", "Bennington", "Sullivan Pines", "Fisher's Creek"],
		housingH2:
			"Newer Builds Along SE Mill Plain",
		housingNotes:
			"Mill Plain is one of southeast Vancouver's primary residential corridors — SE Mill Plain Blvd anchors a stretch of suburban development that spans from older 1980s neighborhoods near 162nd Ave to newer construction in Cimarron and Sullivan Pines closer to 192nd. The housing skews newer than most Clark County neighborhoods, with a strong concentration of 2000s–2010s builds that are in generally good condition but beginning to show the expected wear of homes in that age range. Cimarron and Landover have newer homes where finish carpentry upgrades are the most common request — owners want crown molding, wainscoting, and updated trim packages to elevate the builder-grade interiors they moved into. Sullivan Pines and Fisher's Creek are slightly older, with 1990s–2000s construction where bathroom updates and kitchen refreshes are the dominant project type. Flooring upgrades are very common throughout Mill Plain — many homeowners are replacing original carpet with LVP or engineered hardwood. The SE Mill Plain corridor is easy for our crew to reach from anywhere in Clark County, and we serve all Mill Plain neighborhoods with same-week estimate availability.",
		commonProjects: [
			{ name: "Finish Carpentry Upgrades", desc: "Newer Mill Plain homes in Cimarron and Landover frequently get trim upgrades — crown molding, thicker baseboards, and custom door and window casing." },
			{ name: "Flooring Installation", desc: "LVP and hardwood flooring replacements over original carpet are among the most common Mill Plain jobs. Main floor open-plan installs are typical." },
			{ name: "Bathroom Refreshes", desc: "1990s–2000s bathrooms throughout Mill Plain benefit from tile updates, fixture replacements, and vanity swaps without necessarily a full gut remodel." },
			{ name: "Kitchen Updates", desc: "Backsplash installation, countertop replacement, and hardware upgrades in kitchens from the same era are frequent requests from Mill Plain homeowners." },
		],
		permitNotes:
			"Mill Plain is in unincorporated Clark County — permits are issued through Clark County Community Development (564-397-2375). Properties within Vancouver city limits along the Mill Plain corridor use the City of Vancouver Permit Center. Norbilt can confirm jurisdiction during the estimate and handles all permit applications.",
		cityFAQs: [
			{
				q: "Do you serve all of Mill Plain including Cimarron and Sullivan Pines?",
				a: "Yes. We cover all Mill Plain neighborhoods — Cimarron, Landover, Bennington, Sullivan Pines, and Fisher's Creek. Same-week estimates, no travel surcharge, same licensed standard as any Clark County address.",
			},
			{
				q: "What's the most popular upgrade in Mill Plain homes?",
				a: "Flooring replacements — specifically LVP over original carpet — and finish carpentry upgrades are the most frequent requests. Mill Plain's newer housing stock doesn't usually need major repairs; owners are upgrading for aesthetic and resale value.",
			},
		],
		serviceIntros: {
			"general-contractor": "Mill Plain is one of southeast Vancouver's primary residential corridors, with housing that skews newer than most Clark County neighborhoods — a strong concentration of 2000s and 2010s builds in Cimarron, Landover, and Sullivan Pines. As a licensed general contractor in Mill Plain, our most common work is the finish carpentry and cosmetic upgrade cycle these newer homes are entering: trim package upgrades from builder-grade to custom crown molding and wainscoting, flooring replacement over original carpet, bathroom refreshes updating 2003 or 2008 original tile and fixtures, and kitchen cosmetic updates. Some Mill Plain addresses are within Vancouver city limits (City of Vancouver Permit Center); others are in unincorporated Clark County (Clark County Community Development) — we confirm jurisdiction at the estimate. Same-week estimates with no travel surcharge.",
			"home-renovation": "Home renovation in Mill Plain is primarily driven by the upgrade cycle in its 2000s and 2010s housing. These homes were well-built but developer-grade interiors — standard tile, builder carpet, basic cabinet hardware, and minimal trim detail — are ready for updating. The most requested Mill Plain renovation scopes are finish carpentry upgrades (crown molding and wainscoting in main living areas), flooring replacement, bathroom refreshes with new tile and fixtures, and kitchen backsplash and countertop installs. We also handle the cosmetic and functional repairs that come up after 15–20 years of occupancy: drywall cracks at windows and doors, recaulking of wet areas, and fixture replacements. Some Mill Plain addresses are in Vancouver city limits; others in unincorporated Clark County — we confirm at the estimate.",
			"home-additions": "Home additions in Mill Plain face jurisdiction variability — some addresses fall under Clark County Community Development, others under the City of Vancouver Permit Center. We confirm your specific jurisdiction at the walkthrough. Mill Plain's newer housing typically sits on tighter lots in planned subdivisions, so addition scope is usually constrained by setback and lot coverage requirements. Garage conversions are the most practical option for adding conditioned square footage without expanding the footprint. Where larger lots allow, ground-level room additions or covered deck expansions are feasible. We assess your specific Mill Plain address and confirm what's allowable before discussing scope.",
			"construction-defect-repair": "Construction defect and water damage repair in Mill Plain is most common in homes built during the early 2000s — a period when engineered sheathing products and certain window installation practices created water intrusion risks that are now becoming evident 20 years later. Window sill rot, failed flashing at roof-to-wall intersections, and deck ledger water infiltration are the most frequently seen defects. Some Mill Plain homes from this era also have EIFS or stucco cladding that requires careful inspection for concealed moisture damage. We trace every intrusion to source, correct the assembly, and rebuild affected framing and drywall. Permit jurisdiction varies by Mill Plain address — we confirm at the walkthrough.",
			"commercial": "Commercial maintenance in Mill Plain serves the dense retail and service corridor along SE Mill Plain Blvd and the commercial properties in Cimarron, Landover, and surrounding areas. We handle tenant improvement work, drywall and ceiling tile repair, door and hardware service, restroom fixture installs, and commercial handyman punch lists. After-hours and weekend scheduling available for occupied businesses. Certificate of insurance for national facility management programs. Permit jurisdiction varies by Mill Plain address — City of Vancouver or Clark County Community Development depending on exact location.",
		},
	},
	"lake-shore": {
		name: "Lake Shore, WA",
		description:
			"We provide specialized interior repairs and finish carpentry in Lake Shore, WA. Homes near Vancouver Lake and Lakeshore Drive tend to be well-established, with older construction that benefits from trim updates, fixture replacements, and drywall repairs. Our team works carefully in these homes and respects the existing character of each property. We serve all Lake Shore neighborhoods with licensed, insured service and free written estimates.",
		neighborhoods: ["Lakeview Heights", "Lakeshore Dr", "Northwest Lake Shore", "Vancouver Lake", "Highland"],
		housingH2:
			"Established Homes Near Vancouver Lake",
		housingNotes:
			"Lake Shore is northwest Vancouver, anchored by Vancouver Lake and Lakeshore Drive — a quiet, established residential community that doesn't get as much attention as busier Vancouver corridors but has a loyal base of long-term homeowners. The housing stock in Lake Shore is predominantly older: Lakeview Heights and the Lakeshore Dr corridor have homes from the 1950s through the 1970s, with the character and maintenance challenges that come with properties of that age. Settlement cracks in original drywall are standard. Bathrooms in these homes are frequently still in their original 1960s or 1970s state — harvest gold fixtures, ceramic tile from a different decade, and vanities that haven't been touched since installation. Original wood trim and doors throughout are showing their age but also have a quality of construction that's worth preserving or restoring. Highland and the newer parts of Northwest Lake Shore have more recent construction — 1980s and 1990s homes — where the maintenance needs are similar but less acute. The proximity to Vancouver Lake means some properties have higher moisture levels than inland equivalents, which can accelerate caulk failure and cause drywall issues in basements and lower levels. Norbilt treats Lake Shore homes with care — these are often family properties that have been owned for decades, and repairs should respect the existing character.",
		commonProjects: [
			{ name: "Drywall Repair & Settlement Cracks", desc: "Original drywall throughout 1950s–70s Lake Shore homes develops long settlement cracks along seams and at corners. We repair and texture-match for a like-new result." },
			{ name: "Bathroom Remodels", desc: "Original 1960s–70s bathrooms are a defining feature of Lake Shore's housing stock. Full remodels — new tile, vanity, fixtures — are a common investment for these homes." },
			{ name: "Fixture Replacement", desc: "Outdated lighting, ceiling fans, faucets, and hardware throughout homes of this era. Most updates completed in a single visit with no structural work required." },
			{ name: "Window & Door Maintenance", desc: "Older windows and exterior doors throughout Lake Shore properties need re-caulking, weatherstripping, and hardware replacement. Higher moisture near the lake accelerates wear." },
		],
		permitNotes:
			"Lake Shore is in unincorporated Clark County — all permits are issued through Clark County Community Development (564-397-2375). Norbilt handles permit applications as part of any permitted project scope.",
		cityFAQs: [
			{
				q: "Do you work in Lake Shore and northwest Vancouver?",
				a: "Yes. Lake Shore, Lakeview Heights, Vancouver Lake, and the Highland area are all within our service area. Same-week estimates, no travel surcharge, and the same licensed standard as any Clark County job.",
			},
			{
				q: "Are older Lake Shore homes harder to work on than newer construction?",
				a: "They require more careful assessment during the walkthrough, and we budget honest allowances for conditions typical in that era — non-standard fixture rough-ins, older drywall that requires different finishing approaches, and occasionally materials like plaster or asbestos tile that affect scope. We price these honestly upfront.",
			},
		],
		serviceIntros: {
			"general-contractor": "Lake Shore is northwest Vancouver, anchored by Vancouver Lake and Lakeshore Drive — a quiet, established residential area where the housing stock is predominantly from the 1950s through the 1970s. As a licensed general contractor in Lake Shore, our work here requires accurate assessment and careful execution. These older homes have character worth preserving but also accumulated maintenance needs: original drywall with decades of settlement cracks, bathrooms still in their 1960s or 1970s state, and exterior trim that's been inadequately patched rather than properly replaced. The proximity to Vancouver Lake also means moisture levels can be higher than inland equivalents, accelerating caulk failure and contributing to basement and lower-level drywall issues. All permits for Lake Shore go through Clark County Community Development. Same-week estimates with no travel surcharge.",
			"home-renovation": "Home renovation in Lake Shore often begins with an honest assessment of what these older homes actually need before cosmetic work starts. A 1965 bathroom remodel isn't just tile and vanity — it may involve replacing original supply lines, correcting non-code rough-in heights, and addressing any moisture damage behind original tile that's been in place for 50+ years. We scope Lake Shore renovations accurately: repair-first work built into the renovation budget so cosmetic results are supported by sound structure. Drywall repair and retexture, bathroom gut remodels, exterior caulking and trim repair, and fixture updates throughout are the most common renovation priorities in Lake Shore. All permits through Clark County Community Development.",
			"home-additions": "Home additions in Lake Shore — unincorporated Clark County — are permitted through Clark County Community Development. Lake Shore's older residential areas have varied lot sizes, with some properties having enough room for a room addition or accessory dwelling unit. For tighter lots, garage conversions are the most feasible way to add conditioned space without expanding the building footprint. We review setbacks, existing lot coverage, and addition feasibility for your specific Lake Shore address at the walkthrough. Full scope: plans coordination, permit application, framing through finish, written flat-rate price before we start.",
			"construction-defect-repair": "Construction defect and water damage repair in Lake Shore is shaped by the age of the housing stock and the area's proximity to Vancouver Lake. Original 1950s–1970s construction has exterior assemblies that were never designed for the continuous moisture load Clark County delivers — end grain on window sills and door thresholds was left unsealed, flashing details were minimal, and original caulk joints have long since failed. Dry rot in exterior trim and water intrusion at windows are the defining repair needs in Lake Shore. Basement and crawl space moisture issues are also more common here than in drier inland neighborhoods. We trace every intrusion to source and correct the underlying assembly — not just the visible damage. All permits through Clark County Community Development.",
		},
	},
};

export const servicesData: Record<string, ServiceData> = {
	"handyman": {
		title: "Handyman Services",
		description:
			"Our team handles the to-do list that piles up over time — fixing doors that stick, installing ceiling fans, patching walls, hanging shelves, and swapping out dated fixtures. As a licensed general contractor, we work faster and cleaner than a typical handyman, and we can legally take on jobs that unlicensed handymen in Washington State cannot. We price by the job, not the hour, so you know the full cost before we start.",
		process:
			"We start with a walkthrough of your list, prioritize by urgency, and work through each task in a single visit when possible. Most handyman calls in Clark County are completed in half a day or less. We bring our own tools and supplies for standard repairs, so there is no waiting on materials. You get a clean, finished result without coordinating multiple contractors.",
		features: [
			"General Home Repairs",
			"Fixture Installation",
			"Maintenance Tasks",
			"Furniture Assembly",
		],
	},
	"drywall-repair": {
		title: "Drywall Repair",
		description:
			"We provide seamless hole patching and texture matching for Clark County homeowners. Whether it's a doorknob punch-through, water damage from a leak, or a crumbling stress crack along a ceiling seam, our team repairs and blends it invisibly. We match existing texture — orange peel, knockdown, smooth, or popcorn — so the repair disappears completely. Most patches are primed and ready to paint within one to two days.",
		process:
			"We assess the damage, cut back to clean drywall if needed, and apply joint compound in layers — sanding between each coat. Texture matching happens on the final pass using the same technique as your existing wall. Most patches are fully cured and ready for paint within 24 to 48 hours depending on humidity. We protect floors and furniture before we start and clean up completely when we finish.",
		features: [
			"Patching & Sanding",
			"Texture Matching",
			"Stress Crack Repair",
			"Water Damage Fixes",
		],
		types: [
			{
				name: "Small Hole Repair",
				description: "Doorknob punch-throughs, anchor holes, and minor wall damage under 6 inches. Patched, textured, and primed in a single visit.",
				priceRange: "$150–$300",
			},
			{
				name: "Medium Patch",
				description: "Holes 6–12 inches from plumbing access, fixture removal, or impact damage. Cut back to studs, backed, mudded, and texture-matched.",
				priceRange: "$250–$500",
			},
			{
				name: "Water Damage Repair",
				description: "Moisture-damaged or soft drywall from leaks, condensation, or flooding. We remove the compromised material, verify the source is resolved, and restore the surface.",
				priceRange: "$400–$1,200",
			},
			{
				name: "Texture Matching",
				description: "Orange peel, knockdown, skip trowel, smooth, or popcorn — we match your existing finish so repairs blend invisibly after paint.",
				priceRange: "$200–$600",
			},
			{
				name: "Popcorn Ceiling Removal",
				description: "Scrape, skim, and retexture popcorn ceilings to a smooth or light knockdown finish. Dramatically modernizes older Clark County homes.",
				priceRange: "$500–$1,500",
			},
			{
				name: "Full Room Drywall",
				description: "New drywall hang, tape, mud, sand, and texture for a complete room. Common after renovations, additions, or major water damage events.",
				priceRange: "$1,500–$4,000",
			},
		],
		faqs: [
			{
				q: "Can you match my existing wall texture?",
				a: "Yes. We match orange peel, knockdown, skip trowel, smooth, and most popcorn textures. Before starting we test on a scrap piece to confirm the match before touching your wall.",
			},
			{
				q: "Do I need to repaint the whole wall after a drywall patch?",
				a: "Not always. We prime the repair to minimize flash. Whether a spot touch-up blends depends on your existing paint sheen and age. We will tell you honestly before we start.",
			},
			{
				q: "Can you repair water-damaged drywall?",
				a: "Yes. We remove the compromised material, confirm the moisture source is resolved, and restore the wall with new drywall and matched texture. We do not patch over wet or soft material.",
			},
			{
				q: "How long does drywall repair take to dry before painting?",
				a: "Joint compound cures in 24–48 hours depending on Clark County humidity. We prime before we leave so the surface is paint-ready the next day in most conditions.",
			},
			{
				q: "Do you stand behind your drywall repair work?",
				a: "Yes. We stand behind our work — if a patch cracks, lifts, or the texture mismatches after settling, contact us and we will return to address it. We quote honestly up front so the result meets expectations.",
			},
		],
	},
	"finish-carpentry": {
		title: "Finish Carpentry",
		description:
			"Finish carpentry is what separates a house from a polished home. We install crown molding, baseboards, door and window casing, wainscoting, and built-in trim work with precision cuts and tight joints. Every piece is hand-fitted and nailed with care. Whether you're updating a single room or trimming out a full floor, our team brings detail work that holds up for years and raises your home's value at sale.",
		process:
			"We measure, cut, and install one room at a time, fitting each piece to the actual wall rather than a standard measurement. Corners are coped or mitered as the situation requires. Nail holes are filled and sanded before we leave. We typically complete a single room — baseboards, casing, and crown — in one full day, leaving it clean and ready to paint.",
		features: [
			"Crown Molding",
			"Baseboard Install",
			"Wainscoting",
			"Door & Window Casing",
		],
	},
	"door-window": {
		title: "Door & Window Repair",
		description:
			"Doors and windows take daily wear — they sag, stick, draft, and break down over time. Our team realigns doors that no longer latch, replaces damaged weather stripping, swaps worn hardware, and repairs window screens and frames. We keep your home secure, energy-efficient, and easy to operate. Most door and window repairs are completed in a single visit with no material delays or return trips needed.",
		process:
			"We diagnose the root cause first — whether it's hinge sag, a shifted frame, worn hardware, or a damaged seal — and fix the underlying issue rather than the symptom. Most door repairs take under two hours. Window screen and hardware repairs are typically done in a single visit. We test everything before we leave to confirm it operates correctly and seals properly.",
		features: [
			"Door Realignment",
			"Weather Stripping",
			"Hardware Replacement",
			"Window Screen Repair",
		],
	},
	"flooring": {
		title: "Flooring Repair & Updates",
		description:
			"A floor update changes the entire feel of a room. We handle flooring transitions between rooms, replace damaged boards or tiles, install new baseboard and shoe molding, and prep surfaces before painting. Whether you need a small repair or a full room refresh, our team works efficiently and cleans up completely before leaving. We help Clark County homeowners get more value and comfort out of every square foot of their home.",
		process:
			"We remove the old transition or damaged section, prep the subfloor if needed, and install the new material to match the existing floor pattern and height. Baseboard and shoe molding is renailed or replaced to close any gaps at the wall. We clean up all debris and dust before leaving. Most single-room flooring updates are completed in one day with no overnight disruption.",
		features: [
			"Flooring Transitions",
			"Minor Tile Repair",
			"Baseboard Updates",
			"Interior Paint Prep",
		],
	},
	"kitchen-bath": {
		title: "Kitchen & Bathroom Remodeling",
		description:
			"Kitchens and bathrooms are the two rooms that drive home value the most — and the two rooms Clark County homeowners remodel most often. Norbilt handles the full range of kitchen and bathroom remodeling: full gut remodels, tub-to-shower conversions, vanity and tile replacements, backsplash installs, and targeted cosmetic refreshes. Every scope, every budget, licensed and insured.",
		process:
			"We shut off water or power as needed, remove the old fixture or hardware, and install the new one with proper sealing and alignment. Caulking is applied in a single clean bead and tooled smooth. Grout repairs are color-matched to existing tile before we start. Most kitchen and bathroom update visits are completed in a few hours with no overnight disruption to your daily routine.",
		features: [
			"Cabinet Hardware",
			"Faucet Installation",
			"Caulking & Grout",
			"Backsplash Refreshes",
		],
		types: [
			{
				name: "Cosmetic Refresh",
				description: "New hardware, faucets, light fixtures, mirror, and fresh caulk. Same layout, dramatically updated look. Minimal disruption — most done in a single day.",
				priceRange: "$800–$2,500",
			},
			{
				name: "Mid-Range Update",
				description: "New vanity, toilet, tub surround, tile flooring, and fixtures. Keeps the existing layout but replaces all visible surfaces for a near-new result.",
				priceRange: "$5,000–$12,000",
			},
			{
				name: "Full Gut Remodel",
				description: "Everything stripped to the studs and rebuilt — new tile, plumbing fixtures, vanity, lighting, exhaust, and flooring. Layout stays the same; everything else is new.",
				priceRange: "$15,000–$28,000",
			},
			{
				name: "Tub-to-Shower Conversion",
				description: "Remove the existing tub and install a walk-in shower — prefab insert or custom tile. Very popular with Clark County homeowners aging in place or maximizing space.",
				priceRange: "$1,500–$8,000",
			},
			{
				name: "Kitchen Cabinet & Countertop Update",
				description: "New hardware, cabinet doors, or countertops without replacing the whole kitchen. Quartz, laminate, or butcher block — we measure, order, and install.",
				priceRange: "$1,200–$7,000",
			},
			{
				name: "Backsplash Installation",
				description: "Tile, subway, peel-and-stick, or natural stone backsplash installed cleanly behind your range or sink. One of the highest visual-impact updates per dollar spent.",
				priceRange: "$400–$1,800",
			},
		],
		faqs: [
			{
				q: "Do I need a permit for a kitchen or bathroom remodel in Clark County?",
				a: "Minor cosmetic updates — hardware, fixtures, caulk, tile — do not require a permit. Permits are required when moving plumbing, electrical, or walls. We pull permits when needed and know Clark County's requirements.",
			},
			{
				q: "How much does a kitchen or bathroom remodel cost in Clark County?",
				a: "Based on 2026 Clark County rates: cosmetic refreshes run $920–$2,500, mid-range bathroom remodels $5,750–$12,000, full gut remodels $17,250–$28,000+, tub-to-shower conversions $1,725–$8,000, kitchen cabinet and countertop updates $1,380–$7,000, and backsplash installs $460–$1,800. We provide a free written estimate before any work starts.",
			},
			{
				q: "Can you match my existing tile or grout?",
				a: "We color-match grout before starting any repair or regrout project. For tile, an exact match depends on whether the same tile is still available. We bring samples to the walkthrough so you can confirm the match before we order.",
			},
			{
				q: "How long does a tub-to-shower conversion take?",
				a: "A prefab insert conversion takes 1–2 days. A custom tile walk-in shower takes 3–5 days including tile cure time. We will confirm the timeline during your free estimate based on the specific scope.",
			},
			{
				q: "Can we do the kitchen and bathroom at the same time?",
				a: "Yes, and it often saves money on mobilization costs. We schedule both together when possible. The kitchen typically stays usable throughout — bathroom access is limited only during tile cure days.",
			},
			{
				q: "Do you stand behind your kitchen and bathroom work?",
				a: "Yes. We stand behind our kitchen and bathroom work — if caulk fails, tile lifts, or any installed fixture has a workmanship issue, contact us and we'll return to address it.",
			},
		],
	},


	"bathroom-remodel": {
		title: "Bathroom Remodeling",
		description:
			"Norbilt handles the full range of bathroom remodeling in Clark County — from a quick cosmetic refresh to a full gut remodel. We demo, waterproof, tile, and finish bathrooms that last. Whether you want a tub-to-shower conversion, a new vanity and tile floor, or a complete primary suite gut, our licensed team handles every detail including permits when required.",
		process:
			"We start with a detailed walkthrough and give you a flat-rate written quote before any work begins. Demo is clean and contained. We install cement board or equivalent backer on all wet areas, set tile to level, grout, caulk all seams, and install fixtures. We don't cut corners on waterproofing — that's where bathroom remodels fail long-term.",
		features: [
			"Full Gut Remodels",
			"Tub-to-Shower Conversion",
			"Vanity & Tile Replacement",
			"Custom Walk-In Showers",
		],
		types: [
			{
				name: "Cosmetic Refresh",
				description: "New fixtures, faucet, toilet, mirror, recaulk and paint. Same tile and layout — dramatically updated look in 1–2 days.",
			},
			{
				name: "Mid-Range Remodel",
				description: "New vanity, tile floor, shower surround, lighting, and all fixtures. Layout stays the same, everything visible is new.",
			},
			{
				name: "Full Gut Remodel",
				description: "Everything stripped to the studs — new cement board, tile, plumbing fixtures, vanity, exhaust, and flooring. Built to last.",
			},
			{
				name: "Tub-to-Shower Conversion",
				description: "Remove the tub and install a custom walk-in shower — prefab insert or full custom tile. Popular with aging-in-place and space-maximizing homeowners.",
			},
			{
				name: "Primary Suite Remodel",
				description: "High-end custom tile, freestanding tub, heated floors, and full layout reconfiguration for a true luxury primary bath.",
			},
		],
		faqs: [
			{
				q: "How much does a bathroom remodel cost in Clark County WA?",
				a: "Bathroom remodels in Clark County typically range from $12,000 to $35,000 depending on scope and finish level. Cosmetic refreshes run toward the lower end; full gut remodels and primary suite projects run higher. We provide a free written estimate before any work starts.",
			},
			{
				q: "Do I need a permit for a bathroom remodel?",
				a: "Cosmetic work — fixture swaps, vanity, tile, paint — typically doesn't require a permit in Clark County. Permits are required for plumbing relocation, structural changes, and electrical panel work. Norbilt pulls all required permits as part of the project.",
			},
			{
				q: "How long does a bathroom remodel take?",
				a: "A cosmetic refresh takes 1–2 days. A mid-range remodel takes 3–5 days. A full gut remodel takes 1–2 weeks. We confirm the exact timeline during your free estimate.",
			},
			{
				q: "Do you stand behind your bathroom remodel work?",
				a: "Yes. We stand behind our work — if tile lifts, caulk fails, or any installed fixture has a workmanship issue, contact us and we will return to address it.",
			},
		],
	},

	"kitchen-remodel": {
		title: "Kitchen Remodeling",
		description:
			"Norbilt handles kitchen remodeling at every scope in Clark County — from new countertops and backsplash to full cabinet replacements and custom builds. Kitchens drive more home value than any other room. Our licensed team handles all permitted work including plumbing connections and electrical at existing boxes, giving you one contractor from demo to final install.",
		process:
			"We start with a detailed walkthrough and provide a flat-rate written quote before any work begins. Cabinets are installed level and plumb. Counters are templated on-site for a perfect fit. Backsplash tile is set to level and grouted with color-matched grout. We don't leave until the site is clean and you've walked through the finished work.",
		features: [
			"Cabinet Replacement & Refacing",
			"Countertop Installation",
			"Backsplash & Tile",
			"Full Gut Remodels",
		],
		types: [
			{
				name: "Cosmetic Refresh",
				description: "New hardware, faucet, lighting, backsplash, and paint. Same cabinets and layout — dramatically updated in 2–4 days.",
							},
			{
				name: "Mid-Range Remodel",
				description: "New countertops, backsplash, sink, faucet, and appliances. Cabinet fronts replaced or refaced. Layout stays the same.",
							},
			{
				name: "Full Remodel",
				description: "All cabinets and counters replaced, new tile, updated plumbing and lighting. Same layout, everything else rebuilt.",
							},
			{
				name: "Custom Build",
				description: "Custom cabinetry, high-end stone counters, premium appliances, island addition, and layout reconfiguration.",
							},
		],
		faqs: [
			{
				q: "How much does a kitchen remodel cost in Clark County WA?",
				a: "Kitchen remodels in Clark County typically range from $15,000 to $45,000 depending on scope and finish level. Cosmetic refreshes run toward the lower end; custom builds and full gut remodels run higher. We provide a free written estimate before any work starts.",
			},
			{
				q: "Do I need a permit for a kitchen remodel?",
				a: "Cosmetic work — counters, backsplash, hardware, lighting swaps at existing boxes — typically doesn't require a permit. Permits are required for plumbing relocation, gas line work, and electrical panel changes. Norbilt pulls all required permits as part of the project.",
			},
			{
				q: "Should I reface or replace my kitchen cabinets?",
				a: "Refacing makes sense when the cabinet boxes are solid and in good condition — typically under 20 years old. It costs significantly less vs. full cabinet replacement for new semi-custom. If boxes are out of level, water-damaged, or over 25 years old, full replacement usually pencils out better.",
			},
			{
				q: "How long does a kitchen remodel take?",
				a: "A cosmetic refresh takes 2–4 days. A mid-range remodel takes 1–3 weeks. A full cabinet replacement takes 3–6 weeks. Custom builds take 6–12 weeks including cabinet lead times. We confirm timelines during your free estimate.",
			},
			{
				q: "Do you stand behind your kitchen remodel work?",
				a: "Yes. We stand behind our work — if counters lift, tile cracks at grout lines, or any installed component has a workmanship issue, contact us and we will return to address it.",
			},
		],
	},

	"lighting": {
		title: "Lighting & Fixtures",
		description:
			"Norbilt installs and upgrades lighting and fixtures throughout Clark County. New light fixtures, ceiling fans, recessed lighting, under-cabinet lighting, and fixture swaps — all done safely by a licensed contractor. We handle everything from a single fixture replacement to a full-room lighting redesign.",
		process:
			"We shut off power at the breaker, remove the existing fixture, and install the new one with proper wire connections and secure mounting. We check for fan-rated boxes before any ceiling fan install and upgrade the box when needed. Every job is tested before we leave.",
		features: [
			"Fixture Replacement",
			"Ceiling Fan Installation",
			"Recessed Lighting",
			"Under-Cabinet Lighting",
		],
		types: [
			{
				name: "Single Fixture Swap",
				description: "Replace any existing light fixture with a new one at the same location. Most common lighting upgrade — takes 30–90 minutes.",
				priceRange: "\u2013",
			},
			{
				name: "Ceiling Fan Installation",
				description: "Install a ceiling fan where a light fixture exists. Includes fan-rated box upgrade when needed.",
				priceRange: "\u2013",
			},
			{
				name: "Recessed Lighting",
				description: "Install IC-rated recessed cans in existing ceilings. Scope depends on attic access and distance from existing switch.",
				priceRange: "\u2013\ per can",
			},
			{
				name: "Under-Cabinet Lighting",
				description: "LED strips or puck lights installed under kitchen cabinets. Hardwired or plug-in options available.",
				priceRange: "\u2013",
			},
			{
				name: "Full Room Upgrade",
				description: "Replace all fixtures in a room — recessed, pendants, vanity bars, and accent lighting — in a single visit.",
				priceRange: "\u2013\,200+",
			},
		],
		faqs: [
			{
				q: "Do I need a licensed contractor to replace a light fixture?",
				a: "For swapping a fixture at an existing box, a licensed general contractor like Norbilt handles it legally and safely. For new circuits or panel work, a licensed electrician is required. We tell you honestly which applies to your job.",
			},
			{
				q: "How much does light fixture installation cost in Clark County WA?",
				a: "Based on 2026 Clark County rates: single fixture swaps run \–\, ceiling fan installation \–\, recessed lighting \–\ per can, under-cabinet lighting \–\, and full room upgrades \–\,200+.",
			},
			{
				q: "Can you install a ceiling fan where there is currently a light?",
				a: "Yes, if the existing electrical box is fan-rated. Standard light boxes are not fan-rated and must be swapped before installation. We check the box rating and handle the upgrade and fan install in one visit.",
			},
			{
				q: "Do you stand behind your lighting installation work?",
				a: "Yes. We stand behind our work — if a fixture loosens or a connection fails, contact us and we will return to address it.",
			},
		],
	},
	"home-repair": {
		title: "Home Repair",
		description:
			"When something breaks or wears out in your home, Norbilt handles it fast and correctly. We cover the full range of interior home repairs — drywall patching, door and window fixes, fixture swaps, caulking, weatherstripping, safety upgrades, and general maintenance. As a licensed Washington State general contractor, every repair meets state code. No job is too small.",
		process:
			"We start with a quick walkthrough of what needs fixing, give you a flat-rate price before any work begins, and complete most repairs in a single visit. We bring the tools and common materials so there's no waiting. When we're done, we clean up completely and walk you through everything that was done.",
		features: [
			"Drywall & Wall Repair",
			"Door & Window Fixes",
			"Fixture Replacement",
			"Caulking & Weatherization",
		],
		types: [
			{
				name: "Drywall & Wall Repair",
				description: "Holes, stress cracks, water damage, and texture matching. We restore walls to like-new condition with seamless finishes.",
				priceRange: "$150\u2013$800",
			},
			{
				name: "Door & Window Repairs",
				description: "Sticking doors, worn weatherstripping, damaged seals, and hardware replacement. We fix the source, not just the symptom.",
				priceRange: "$100\u2013$400",
			},
			{
				name: "Fixture Replacement",
				description: "Light fixtures, ceiling fans, faucets, toilets, and cabinet hardware. Fast swaps with clean installs and no mess left behind.",
				priceRange: "$150\u2013$700",
			},
			{
				name: "Caulking & Sealing",
				description: "Re-caulk tubs, showers, sinks, and windows. Prevents water damage and moisture intrusion — one of the highest-value small repairs.",
				priceRange: "$150\u2013$350",
			},
			{
				name: "Safety Repairs",
				description: "Grab bars, loose railings, broken locks, and unstable fixtures. We prioritize repairs that protect your household.",
				priceRange: "$150\u2013$500",
			},
			{
				name: "Home Punch List",
				description: "Multiple small tasks in a single visit. The most cost-effective way to clear your repair backlog — one mobilization fee, multiple jobs done.",
				priceRange: "$350\u2013$950",
			},
		],
		faqs: [
			{
				q: "What home repairs do you handle?",
				a: "We handle drywall patching, door and window repairs, fixture and hardware replacement, caulking, weatherstripping, safety fixes (grab bars, railings, locks), TV mounting, shelf installation, and full home punch lists. Most repairs are completed in a single visit.",
			},
			{
				q: "Do I need a licensed contractor for home repairs in Washington State?",
				a: "In Washington, RCW 18.27 requires contractor registration for all paid construction and repair work — there is no dollar threshold below which unlicensed work is legal. Hiring an unlicensed worker is illegal and can void your homeowner's insurance. Norbilt holds WA License NORBI**741CS — every job is code-compliant and insured.",
			},
			{
				q: "How much do home repairs cost near me in Clark County?",
				a: "Small repairs (drywall patch, fixture swap, caulking) run $150\u2013$400. A half-day punch list covering multiple tasks runs $350\u2013$600. We provide flat-rate written estimates before any work begins — no hourly surprises.",
			},
			{
				q: "How quickly can you schedule a home repair in my area?",
				a: "We offer same-week estimates for most home repair jobs throughout Clark County. Once you submit your project details, we confirm availability and get on the calendar fast.",
			},
			{
				q: "Do you stand behind your home repair work?",
				a: "Yes. We stand behind our work — if anything we repaired fails due to workmanship, contact us and we will return to address it.",
			},
		],
	},

	"home-renovation": {
		title: "Home Renovation",
		description:
			"Home renovation is about updating what you have — refreshing multiple rooms, modernizing older finishes, and improving livability without necessarily moving walls or changing layouts. Norbilt handles whole-home interior updates and multi-room renovation scopes throughout Clark County: new flooring throughout, fresh trim packages, updated bathrooms, kitchen cosmetic refreshes, and fixture upgrades across multiple spaces in a single coordinated project. One contractor, one estimate, one point of contact from start to finish.",
		process:
			"We start with a full walkthrough of your home to assess what you want updated, in what order, and what's driving the project — presale prep, lifestyle upgrade, or catching up on deferred maintenance. We provide a flat-rate written estimate covering the full scope. Work typically proceeds room by room to minimize disruption. Where permits are required, we pull them. You get a finished, clean home with no coordination required on your end.",
		features: [
			"Whole-Home Interior Updates",
			"Multi-Room Coordination",
			"Pre-Sale Prep",
			"Phased Renovation",
			"Flooring, Trim & Fixtures",
			"Licensed & Insured in WA",
		],
		faqs: [
			{
				q: "What's the difference between home renovation and home remodeling?",
				a: "The terms are often used interchangeably, but in practice renovation tends to mean updating existing spaces — new finishes, fixtures, flooring, and trim without changing the layout. Remodeling usually implies a larger structural change like removing a wall or reconfiguring a kitchen. Norbilt handles both. If your project is primarily cosmetic updates across multiple rooms, renovation is the right term. If you're changing the layout of a kitchen or bath, that's a remodel.",
			},
			{
				q: "What does a home renovation project include?",
				a: "A typical home renovation might include new LVP flooring throughout the main level, crown molding and updated baseboard in the living areas, a bathroom cosmetic refresh (new vanity, tile, fixtures), a kitchen update (new countertops, backsplash, hardware), and updated lighting throughout. We scope the full list during a site walkthrough and price it as a single coordinated project.",
			},
			{
				q: "How much does home renovation cost in Clark County WA?",
				a: "Cost depends heavily on scope, materials, and how many rooms are involved. A single-room cosmetic update (flooring, trim, one bathroom) runs considerably less than a multi-room renovation covering flooring, trim, bathroom, and kitchen cosmetics throughout the main level. Full whole-home renovations with structural work run higher. We provide free written estimates after a site walkthrough — no vague ranges, no surprise changes.",
			},
			{
				q: "Should I renovate before selling my home?",
				a: "Often yes — the right updates make a measurable difference on sale price and time on market. We've done pre-sale prep for many Clark County homeowners. The best-return projects are typically flooring replacement, fresh trim and paint, bathroom cosmetic refreshes, and kitchen hardware/countertop updates. We'll tell you honestly which updates are worth it at your price point.",
			},
			{
				q: "Can you work in phases over several months?",
				a: "Yes. We work on phased renovation scopes regularly — many homeowners prefer to spread out the work and cost. We document the full scope upfront so the pricing is established, then schedule phases as your timeline allows.",
			},
		],
	},

	"home-additions": {
		title: "Home Additions & In-Law Suites",
		description:
			"Adding space to your home — whether it's a new room off the back, a garage conversion, or a detached ADU for a family member — is one of the highest-value investments a Clark County homeowner can make. Norbilt handles room additions, bump-outs, garage conversions to living space, and in-law suite construction as a licensed Washington general contractor. We manage the full process: coordinating design, pulling permits, and building from framing through finish work.",
		process:
			"We start with a site assessment and a conversation about what you want to accomplish — extra bedroom, in-law suite, home office, or added living space. We work with a designer or engineer for plans if the scope requires it. Once plans are drawn, we submit for permits through the appropriate jurisdiction. Construction begins once permits are approved. We handle all finish work in-house.",
		features: [
			"Room Additions",
			"Garage Conversions",
			"ADU / In-Law Suites",
			"Bump-Outs",
			"Permit Management",
			"Licensed & Insured in WA",
		],
		faqs: [
			{
				q: "What types of home additions does Norbilt handle?",
				a: "We handle room additions (adding a new room to an existing structure), bump-outs (extending an existing room), garage conversions (converting an attached or detached garage to conditioned living space), and ADU / in-law suite construction. We do not build second stories or new construction homes.",
			},
			{
				q: "Do home additions require a permit in Clark County?",
				a: "Yes — all room additions, garage conversions, and ADU construction require permits in Clark County. The permit jurisdiction depends on your address: City of Vancouver, City of Camas, City of Battle Ground, City of Ridgefield, City of Washougal, or Clark County Community Development for unincorporated areas. Norbilt handles the permit application as part of the project.",
			},
			{
				q: "How long does a room addition take?",
				a: "A typical room addition — foundation, framing, rough-in, insulation, drywall, finish — takes 6–12 weeks from permit approval, depending on scope. Garage conversions with no foundation work are typically 4–8 weeks. We provide a written schedule during the estimate.",
			},
			{
				q: "What are the rules for ADUs and in-law suites in Clark County?",
				a: "ADU rules vary by jurisdiction in Clark County. Each city and Clark County have different requirements for size, setbacks, and owner-occupancy. We describe the general process and connect you with the right permit office during the estimate. We recommend verifying the specific rules for your property with your permit authority before committing to a scope.",
				// <!-- VERIFY: check current Clark County ADU rules for accuracy before publishing -->
			},
			{
				q: "How much does a room addition cost in Clark County?",
				a: "Room addition costs vary significantly by size, foundation type, and finish level. A simple bump-out addition runs considerably less than a full framed addition with new foundation. We provide free written estimates after a site walkthrough — without seeing the specific site and scope, any number we quote here would be misleading.",
				// <!-- VERIFY: add price range if comfortable -->
			},
		],
	},

	"commercial": {
		title: "Commercial Handyman & Building Maintenance",
		description:
			"Norbilt provides commercial handyman and building maintenance services for businesses, property managers, and facility management companies in Clark County. We handle tenant improvement work, restroom accessory and partition installs, door and hardware repair, drywall and ceiling tile repair, and general facility maintenance punch lists. Certificate of insurance available. After-hours scheduling available for occupied businesses.",
		process:
			"We assess the scope, provide a written estimate, and coordinate scheduling around your business hours. For after-hours work, we schedule arrivals after close and secure the space before we leave. We submit our COI to property managers and national GC subcontractor programs on request. Work is completed to commercial code standards by a licensed Washington State general contractor.",
		features: [
			"Tenant Improvements",
			"Facility Maintenance",
			"Door & Hardware Repair",
			"Drywall & Ceiling Repair",
			"After-Hours Available",
			"COI Available",
		],
		limitToCities: ["vancouver", "camas", "ridgefield", "battle-ground", "washougal", "hazel-dell", "salmon-creek", "orchards", "mill-plain"],
		faqs: [
			{
				q: "What commercial work does Norbilt handle?",
				a: "We handle tenant improvement work (drywall, flooring, trim, paint prep), restroom partition and accessory installs, door and hardware repair and replacement, drywall and ceiling tile repair, and general punch list and maintenance work for commercial properties in Clark County. We also work as a subcontractor for national facility management companies on a per-task basis.",
			},
			{
				q: "Can you work after hours for occupied businesses?",
				a: "Yes. We schedule around business hours for active retail, office, and hospitality locations. Early morning, evening, and weekend scheduling is available. We stage materials in advance and work efficiently to minimize any disruption.",
			},
			{
				q: "Do you provide a certificate of insurance for commercial work?",
				a: "Yes. Norbilt carries liability insurance and can provide a COI naming your property management company or general contractor as additional insured on request.",
			},
			{
				q: "Do you work as a subcontractor for facility management companies?",
				a: "Yes. We have worked as a local subcontractor for facility management programs in Clark County. We can submit our license, insurance, and work history for vendor onboarding on request.",
			},
		],
	},

	"construction-defect-repair": {
		title: "Construction Defect & Water Damage Repair",
		description:
			"When a previous contractor left something wrong, or when water has worked its way into walls, framing, or flooring, Norbilt handles the assessment and rebuild. We repair builder defects and poor prior workmanship, dry rot and rot-damaged trim and siding, water intrusion damage from leaking windows and doors, and post-water-damage rebuilds — drywall, flooring, and trim — after mitigation is complete. We document our findings clearly, which supports insurance and HOA claims.",
		process:
			"We start with a thorough assessment: identifying the source of water intrusion or defective work, determining the full extent of damage, and providing a written scope of repair. We do not patch over problems — we trace them to the source and fix the underlying cause before closing the wall. Post-mitigation rebuilds can begin once a mitigation company has cleared the area.",
		features: [
			"Builder Defect Repair",
			"Dry Rot & Rot Removal",
			"Water Intrusion Repair",
			"Post-Damage Rebuild",
			"Insurance Documentation",
			"Licensed & Insured in WA",
		],
		faqs: [
			{
				q: "What is construction defect repair?",
				a: "Construction defect repair addresses problems left by poor or incorrect original construction — gaps in flashing, improperly installed windows or doors, inadequate waterproofing, wood that was set in moisture, and structural issues from builder shortcuts. Norbilt identifies the defect, removes damaged material, corrects the underlying issue, and restores the finish.",
			},
			{
				q: "Do you do mold remediation or water extraction?",
				a: "No — Norbilt handles repair and rebuild after water damage, not emergency extraction or mold remediation. Those require specialized equipment and certification. We work after a mitigation company has extracted water and dried the structure. We can rebuild the drywall, flooring, trim, and finish work once the area is cleared.",
				// <!-- VERIFY: Andrey to confirm this boundary is accurate for all project types -->
			},
			{
				q: "What is dry rot and what does repair involve?",
				a: "Dry rot is fungal decay in wood caused by repeated moisture exposure. In Clark County's wet climate, it's most common in exterior trim, window and door sills, siding, and any wood in contact with the ground or exposed to drainage issues. Repair involves removing all rotted wood, treating adjacent areas, and replacing with new material — usually with paint-grade or moisture-resistant wood appropriate to the location.",
			},
			{
				q: "Can you help document damage for an insurance claim?",
				a: "We provide detailed written scopes of repair that describe the damage found, its likely cause, and the work required to restore it. Many Clark County homeowners have used our documentation to support homeowner's insurance or HOA warranty claims. We are not public adjusters and do not negotiate with insurers on your behalf.",
			},
			{
				q: "Do you repair window and door leaks?",
				a: "Yes. Window and door leak repair is one of the most common calls in Clark County's wet climate. We identify the entry point — often failed flashing, caulk, or improper installation — fix the source, and restore any interior damage to drywall, trim, or flooring.",
			},
		],
	},

	"crown-molding": {
		title: "Crown Molding & Trim Installation",
		description:
			"Crown molding is one of the most impactful upgrades a homeowner can make — it adds architectural character, visual height, and a finished quality that builder-grade homes rarely have from the start. Norbilt installs crown molding, cove molding, coffered ceiling details, wainscoting, chair rail, and full custom trim packages throughout Clark County. Every piece is hand-fit to your actual walls, coped at inside corners for tight joints, and nailed cleanly before you paint.",
		process:
			"We measure every wall and ceiling angle in the room before cutting anything. Inside corners are coped — not mitered — for joints that stay tight as the house moves seasonally. Outside corners are mitered to degree. Nail holes are filled and sanded before we leave. A single room (crown, baseboard, door casing) is typically completed in one day, leaving it ready to paint.",
		features: [
			"Crown Molding",
			"Cove & Coffered Details",
			"Wainscoting & Chair Rail",
			"Door & Window Casing",
			"Baseboard Install",
			"Precision Coped Joints",
		],
		limitToCities: ["vancouver", "camas"],
		faqs: [
			{
				q: "What is crown molding installation?",
				a: "Crown molding is a decorative trim profile installed at the junction of walls and ceilings. It frames rooms, adds architectural detail, and visually raises the ceiling line. Profiles range from simple 3-inch cove to elaborate multi-piece built-up crown. We install everything from standard paint-grade profiles to custom stacked assemblies.",
			},
			{
				q: "How much does crown molding installation cost in Vancouver WA?",
				a: "Crown molding installation in Clark County typically runs $8–$20 per linear foot installed, depending on profile complexity, ceiling height, and room shape. A standard 12×14 living room (roughly 52 LF of crown) typically runs $500–$1,500 fully installed. Built-up stacked crown runs $20–$35/LF. We provide free written estimates — the number is based on your specific room, not a generic average.",
			},
			{
				q: "What's the difference between coped and mitered inside corners?",
				a: "Mitered inside corners (two pieces cut at 45°) look fine initially but open as wood expands and contracts seasonally. Coped corners (one piece cut to follow the profile of the other) stay tight year-round. Norbilt copes all inside corners as standard practice. It takes longer but produces joints that last.",
			},
			{
				q: "Can crown molding be installed in rooms with cathedral or vaulted ceilings?",
				a: "Crown molding on vaulted ceilings requires spring-angle calculations and compound miter cuts — it's significantly more complex than standard flat-ceiling installation. We handle vaulted crown installation, though we recommend a site walkthrough before quoting since every vault is different.",
			},
			{
				q: "Do you install wainscoting and chair rail too?",
				a: "Yes. We install traditional raised-panel wainscoting, beadboard wainscoting, board and batten, chair rail, and picture rail. These are frequently done as part of the same trim package as crown molding — one project, one visit, one consistent finish.",
			},
		],
	},

	"general-contractor": {
		title: "General Contractor",
		description:
			"A licensed general contractor manages the full scope of a project — estimating, permitting, coordinating trades, and delivering a finished result. Norbilt is a licensed Washington State general contractor specializing in residential remodeling, home repair, and light commercial work throughout Clark County. We handle everything from a one-day punch list to a full kitchen or bathroom gut remodel, with a written flat-rate estimate on every job.",
		process:
			"We start with a site walkthrough and a written estimate. For permitted scopes, we prepare and submit the permit application and schedule inspections. We coordinate any required specialty trades — electricians, plumbers — while handling all finish and carpentry work directly. You get one point of contact from start to finish, and a final walkthrough to confirm every item is closed out before we leave the job site.",
		features: [
			"Full Residential Remodels",
			"Permit Management",
			"Multi-Trade Coordination",
			"Home Repairs & Maintenance",
			"Kitchen & Bath Renovation",
			"Licensed & Insured in WA",
		],
		faqs: [
			{
				q: "What is a licensed general contractor?",
				a: "A licensed general contractor in Washington State holds an active state contractor registration and carries liability insurance. Under RCW 18.27, contractor registration is required for all paid construction and repair work in Washington — there is no dollar threshold exemption. Licensed contractors can legally pull permits and coordinate specialty trades. Norbilt holds WA License NORBI**741CS — verify at contractors.lni.wa.gov.",
			},
			{
				q: "What's the difference between a general contractor and a handyman?",
				a: "In Washington State, contractor registration is required for all paid construction and repair work under RCW 18.27 — there is no dollar threshold below which unlicensed work is legal. A licensed general contractor can pull permits and coordinate subcontractors. An unlicensed handyman cannot legally take on paid construction work in Washington, regardless of job size. For any remodel scope — kitchen, bathroom, room addition, or structural change — use a licensed contractor.",
			},
			{
				q: "When do I need a general contractor instead of a handyman?",
				a: "You need a licensed GC whenever the project involves permits (structural changes, plumbing relocation, electrical work) or when the scope involves coordinating multiple trades. Under RCW 18.27, contractor registration is required for all paid construction and repair work in Washington — there is no dollar threshold. Norbilt will tell you honestly during the estimate whether your project requires a licensed contractor.",
			},
			{
				q: "Does Norbilt pull permits?",
				a: "Yes. We pull all required permits through the appropriate jurisdiction — City of Vancouver, City of Camas, City of Battle Ground, or Clark County Community Development, depending on your property's location. Permit fees are included in the project estimate so there are no surprises.",
			},
			{
				q: "What areas does Norbilt serve as a general contractor?",
				a: "We serve all of Clark County, WA — including Vancouver, Camas, Ridgefield, Battle Ground, Washougal, Brush Prairie, Felida, Hazel Dell, Salmon Creek, Five Corners, Orchards, Mill Plain, and Lake Shore. We do not serve Oregon or any area outside Clark County.",
			},
			{
				q: "How do I get a general contractor estimate?",
				a: "Call or text (360) 216-9920, or submit your project through the online estimate form. We schedule same-week walkthroughs for most Clark County locations and provide a flat-rate written estimate — no hourly billing, no surprises.",
			},
			{
				q: "Do you stand behind your work?",
				a: "Yes. We stand behind our work — if anything fails due to workmanship, contact us and we will return to address it. We quote honestly up front so the result meets expectations.",
			},
		],
	},
};
