import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertTriangle, MapPin } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Home Addition Cost Clark County WA | 2026 Guide | Norbilt",
	description:
		"Room additions in Clark County run $175–$350/sq ft. Garage conversions: $80–$160/sq ft. Permit timelines, what drives cost, and how to get an accurate estimate.",
	alternates: {
		canonical: "https://www.norbilt.com/blog/home-addition-cost-clark-county-wa",
	},
	openGraph: {
		title: "Home Addition Cost Clark County WA | 2026 | Norbilt",
		description:
			"Room additions in Clark County run $175–$350/sq ft finished. Garage conversions: $80–$160/sq ft. What drives cost, permit timelines, and how to get an accurate estimate.",
		url: "https://www.norbilt.com/blog/home-addition-cost-clark-county-wa",
		siteName: "Norbilt",
		type: "article",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630 }],
	},
};

const faqs = [
	{
		q: "How much does a room addition cost in Clark County WA?",
		a: "Ground-level room additions in Clark County typically run $175–$350 per square foot finished, depending on foundation type, finish level, and whether HVAC and plumbing are extended. A 200 sq ft bedroom addition runs approximately $35,000–$70,000. Bump-outs run higher per square foot due to structural tie-in complexity.",
	},
	{
		q: "How much does a garage conversion cost in Clark County?",
		a: "Attached garage conversions to conditioned living space typically run $80–$160 per square foot, depending on how much insulation, HVAC, electrical, and window/door work is needed. A 400 sq ft single-car garage conversion runs approximately $32,000–$64,000. The existing structure reduces cost versus a new addition.",
	},
	{
		q: "Do home additions require a permit in Clark County?",
		a: "Yes — all room additions, garage conversions, and ADU construction require permits in Clark County. The jurisdiction depends on your address: City of Vancouver, City of Camas, City of Battle Ground, City of Ridgefield, City of Washougal, or Clark County Community Development for unincorporated areas. Norbilt handles the permit application as part of the project.",
	},
	{
		q: "How long does permit approval take for a room addition in Clark County?",
		a: "Permit review times vary by jurisdiction and project complexity. A straightforward garage conversion permit may be approved in 3–6 weeks. An engineered room addition with structural plans typically takes 6–12 weeks. We submit permit applications as part of the project scope and account for review time in the schedule.",
	},
	{
		q: "What is the difference between a room addition, a bump-out, and a garage conversion?",
		a: "A room addition is an entirely new structure built adjacent to the house on a new foundation. A bump-out extends an existing room by pushing out an exterior wall — smaller scope, no new foundation, but requires careful structural tie-in. A garage conversion converts an existing attached or detached garage to conditioned living space — the least expensive per square foot because the structure already exists.",
	},
	{
		q: "How long does a room addition take to build in Clark County?",
		a: "After permit approval, a framed room addition — foundation, framing, rough-in, insulation, drywall, finish — typically takes 6–12 weeks from groundwork to final walkthrough. Garage conversions with no foundation work run 4–8 weeks. We provide a written schedule during the estimate.",
	},
];

export default function HomeAdditionCostPage() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BlogPosting",
						headline: "Home Addition Cost in Clark County WA — 2026 Guide",
						author: { "@id": "https://www.norbilt.com/#founder" },
						publisher: { "@id": "https://www.norbilt.com/#organization" },
						datePublished: "2026-12-01",
						dateModified: "2026-12-01",
						description:
							"Cost guide for room additions, garage conversions, and ADUs in Clark County WA, from a licensed general contractor.",
						mainEntityOfPage: "https://www.norbilt.com/blog/home-addition-cost-clark-county-wa",
					}),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BreadcrumbList",
						itemListElement: [
							{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.norbilt.com" },
							{ "@type": "ListItem", position: 2, name: "Blog", item: "https://www.norbilt.com/blog" },
							{ "@type": "ListItem", position: 3, name: "Home Addition Cost Clark County WA", item: "https://www.norbilt.com/blog/home-addition-cost-clark-county-wa" },
						],
					}),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "FAQPage",
						mainEntity: faqs.map((f) => ({
							"@type": "Question",
							name: f.q,
							acceptedAnswer: { "@type": "Answer", text: f.a },
						})),
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">
				<section className="relative pt-32 pb-16 lg:pt-48 lg:pb-24 bg-[#14201D]">
					<div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-6">
						<div className="flex flex-wrap items-center gap-3">
							<Link href="/blog" className="text-[#A7C4B5] text-sm font-bold hover:text-[#FFB800] transition-colors">
								← Blog
							</Link>
							<span className="text-[10px] font-black uppercase tracking-widest text-[#FFB800] bg-[#FFB800]/10 px-3 py-1 rounded-full border border-[#FFB800]/20">
								Cost Guide
							</span>
							<span className="text-white/50 text-xs font-medium">December 2026</span>
						</div>
						<h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter uppercase">
							Home Addition Cost in{" "}
							<span className="text-[#FFB800]">Clark County WA</span>
						</h1>

						<div className="bg-[#2D5A3D]/10 border-l-4 border-[#2D5A3D] rounded-r-2xl p-6 my-6">
							<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-2">Quick Answer</p>
							<p className="text-gray-700 leading-relaxed text-sm">
								Ground-level room additions in Clark County run <strong>$175–$350 per square foot finished</strong> — a 200 sq ft bedroom addition costs roughly $35,000–$70,000 depending on foundation type, finish level, and permit timeline. Garage conversions run considerably lower at <strong>$80–$160 per square foot</strong> because the structure already exists; a 400 sq ft garage conversion typically runs $32,000–$64,000. Bump-outs run $200–$350/sq ft due to structural tie-in complexity. These are typical ranges — an accurate number requires a site walkthrough and written estimate.
							</p>
						</div>

						<p className="text-xl text-white/70 leading-relaxed max-w-2xl border-l-4 border-[#FFB800] pl-6">
							By Andrey · WA Licensed General Contractor · Norbilt
						</p>
					</div>
				</section>

				<article className="max-w-4xl mx-auto px-6 lg:px-8 py-16 space-y-12">

					<section className="space-y-6">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Cost by Addition Type
						</h2>
						<div className="overflow-x-auto">
							<table className="w-full text-sm border-collapse">
								<thead>
									<tr className="bg-[#1F2E2B] text-white">
										<th className="text-left p-4 font-black uppercase text-xs tracking-widest rounded-tl-xl">Addition Type</th>
										<th className="text-left p-4 font-black uppercase text-xs tracking-widest">Cost per Sq Ft</th>
										<th className="text-left p-4 font-black uppercase text-xs tracking-widest rounded-tr-xl">Example Total</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-gray-100">
									{[
										["Ground-level room addition", "$175–$350/sq ft", "200 sq ft → $35,000–$70,000"],
										["Bump-out (extend existing room)", "$200–$350/sq ft", "80 sq ft → $16,000–$28,000"],
										["Garage conversion to living space", "$80–$160/sq ft", "400 sq ft → $32,000–$64,000"],
										["ADU / in-law suite (conversion)", "$90–$170/sq ft", "500 sq ft → $45,000–$85,000"],
									].map(([type, rate, example], i) => (
										<tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F8F6F3]"}>
											<td className="p-4 text-gray-800 font-medium">{type}</td>
											<td className="p-4 font-bold text-[#1F2E2B]">{rate}</td>
											<td className="p-4 text-gray-500 text-xs">{example}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
						<p className="text-xs text-gray-500">Ranges reflect Clark County WA market conditions in 2026. Permit fees, design/engineering costs, and specialty work (plumbing relocation, structural engineering) may add to these figures. We provide free written estimates after a site walkthrough.</p>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Room Addition vs. Garage Conversion: What&apos;s the Difference?
						</h2>
						<p className="text-gray-700 leading-relaxed">
							The biggest cost driver in home additions is whether you&apos;re building new structure or working with what already exists. This is why garage conversions cost significantly less per square foot than ground-level room additions.
						</p>
						<p className="text-gray-700 leading-relaxed">
							A <strong>ground-level room addition</strong> requires new foundation work (continuous perimeter or poured slab), new framing, new exterior sheathing and siding, a new roof section that ties into the existing structure, and all new mechanical rough-ins. It&apos;s a building project from the ground up. The foundation alone typically runs 15–25% of the total addition budget.
						</p>
						<p className="text-gray-700 leading-relaxed">
							A <strong>garage conversion</strong> starts with an existing structure — walls, a roof, a concrete slab. The work is about making that space livable: insulating the walls and ceiling, adding proper heating (mini-split or extending HVAC), installing drywall and finish flooring, adding windows and electrical circuits. No new foundation. No new framing from scratch. That&apos;s why the per-square-foot cost is roughly half of a full addition.
						</p>
						<p className="text-gray-700 leading-relaxed">
							In Clark County, single-car garages are typically 400–440 sq ft and two-car garages are 440–600 sq ft. Converting a standard single-car attached garage into a bedroom with a closet and small bathroom is one of the more cost-effective ways to add square footage in the region.
						</p>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							What Drives Home Addition Cost
						</h2>
						<div className="space-y-4">
							{[
								{
									factor: "Foundation Type",
									detail: "Continuous perimeter foundation (most common for crawlspace homes in Clark County) is significantly more expensive than a concrete-on-grade slab or deck-on-grade with piers. Soil conditions matter too — some Clark County properties require engineered foundations due to soil type. Foundation work is often 15–25% of a full addition budget.",
								},
								{
									factor: "Structural Complexity",
									detail: "Bump-outs require removing sections of exterior wall and tying the new structure into existing framing — engineering-intensive work compared to a freestanding addition. The more existing structure involved, the more careful the work needs to be. Expect bump-outs to cost $200–$350/sq ft even at modest size.",
								},
								{
									factor: "Mechanical Systems",
									detail: "Every conditioned space needs heat. Whether that means extending existing HVAC ductwork, installing a mini-split, or adding baseboard electric heat significantly affects cost. Plumbing extensions (a bathroom in an addition) add substantially — budget $5,000–$15,000 for a basic bathroom in an addition, depending on distance from existing lines.",
								},
								{
									factor: "Permit Timeline",
									detail: "Clark County permit review times vary by jurisdiction and project complexity. A straightforward garage conversion permit may be approved in 3–6 weeks. An engineered room addition with structural drawings typically takes 6–12 weeks for review. You can't break ground until permits are approved, so this affects the overall project timeline.",
								},
								{
									factor: "Finish Level",
									detail: "Builder-grade finish (standard LVP, basic trim, builder-grade fixtures) vs. a finish that matches or exceeds your existing home makes a significant difference. We document the finish level in the written estimate so there are no surprises at close-out.",
								},
								{
									factor: "Engineering Requirements",
									detail: "Room additions typically require structural drawings stamped by a licensed engineer, adding $1,500–$4,000 depending on scope. Garage conversions often don't require engineering unless structural changes are involved. We determine engineering requirements during the estimate walkthrough.",
								},
							].map(({ factor, detail }) => (
								<div key={factor} className="flex gap-4 p-5 bg-[#F8F6F3] rounded-2xl">
									<CheckCircle2 className="w-5 h-5 text-[#2D5A3D] shrink-0 mt-0.5" />
									<div>
										<p className="font-black text-[#1F2E2B] text-sm uppercase tracking-wide mb-1">{factor}</p>
										<p className="text-gray-600 text-sm leading-relaxed">{detail}</p>
									</div>
								</div>
							))}
						</div>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Garage Conversion: Where the Cost Goes
						</h2>
						<p className="text-gray-700 leading-relaxed">
							Here&apos;s a typical scope breakdown for a standard single-car garage conversion to a bedroom or home office:
						</p>
						<div className="grid sm:grid-cols-2 gap-4">
							{[
								{ item: "Insulation (walls, ceiling, door wall)", cost: "$1,500–$4,000" },
								{ item: "Drywall hang and finish", cost: "$2,000–$4,500" },
								{ item: "Flooring (LVP over slab)", cost: "$2,000–$5,000" },
								{ item: "Mini-split or HVAC extension", cost: "$3,500–$8,000" },
								{ item: "Electrical circuits and outlets", cost: "$1,500–$3,500" },
								{ item: "Windows (1–2 added)", cost: "$1,200–$3,000" },
								{ item: "Garage door wall conversion", cost: "$3,000–$7,000" },
								{ item: "Permit", cost: "$800–$2,500" },
							].map(({ item, cost }) => (
								<div key={item} className="flex justify-between items-start p-4 bg-[#F8F6F3] rounded-xl gap-4">
									<p className="text-gray-700 text-sm">{item}</p>
									<p className="font-bold text-[#1F2E2B] text-sm whitespace-nowrap">{cost}</p>
								</div>
							))}
						</div>
						<p className="text-sm text-gray-500">
							Adding a bathroom adds $12,000–$25,000 depending on distance from existing plumbing lines. Without a bathroom, a garage conversion creates a bedroom, home office, or flex space.
						</p>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Permits for Home Additions in Clark County
						</h2>
						<p className="text-gray-700 leading-relaxed">
							All room additions and garage conversions require permits in Clark County. The jurisdiction depends on your property&apos;s location:
						</p>
						<div className="grid sm:grid-cols-2 gap-3">
							{[
								{ city: "Vancouver", office: "City of Vancouver Permit Center" },
								{ city: "Camas", office: "City of Camas" },
								{ city: "Battle Ground", office: "City of Battle Ground" },
								{ city: "Ridgefield", office: "City of Ridgefield" },
								{ city: "Washougal", office: "City of Washougal" },
								{ city: "Unincorporated Clark County", office: "Clark County Community Development" },
							].map(({ city, office }) => (
								<div key={city} className="flex items-start gap-3 p-4 bg-[#F8F6F3] rounded-xl">
									<MapPin className="w-4 h-4 text-[#2D5A3D] shrink-0 mt-0.5" />
									<div>
										<p className="font-bold text-[#1F2E2B] text-sm">{city}</p>
										<p className="text-xs text-gray-500">{office}</p>
									</div>
								</div>
							))}
						</div>
						<p className="text-sm text-gray-500">
							Norbilt handles permit applications as part of the project scope. We determine the correct jurisdiction for your property and include permit fees in the written estimate. See our{" "}
							<Link href="/blog/home-improvement-permits-clark-county-wa" className="text-[#2D5A3D] font-bold hover:text-[#FFB800]">permits guide for Clark County</Link>{" "}
							for more context.
						</p>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Common Mistakes to Avoid
						</h2>
						<div className="space-y-3">
							{[
								{
									mistake: "Starting before permits are approved",
									detail: "Some homeowners or contractors begin work before permits are issued. In Clark County, unpermitted work must be torn out or brought up to current code — often at significant expense. We won't start structural work until permits are in hand.",
								},
								{
									mistake: "Undersizing the HVAC",
									detail: "Adding a room without calculating the heat load is a common mistake. Undersized heating leaves the new space uncomfortable in winter. We include HVAC assessment in the scope and either extend existing ductwork or size a new mini-split correctly for the addition.",
								},
								{
									mistake: "Not accounting for setbacks",
									detail: "Every Clark County property has setback requirements — minimum distances from property lines for structures. Some lots have more restrictive setbacks than you might expect. We verify setback compliance during the site walkthrough before any design work begins.",
								},
								{
									mistake: "Skipping the engineer on structural additions",
									detail: "Room additions that require removing sections of load-bearing wall, adding a new ridge connection, or tying into existing framing at a complex angle need an engineer's stamp. Skipping this creates liability and can fail inspection. We coordinate with a local licensed structural engineer for applicable scopes.",
								},
							].map(({ mistake, detail }) => (
								<div key={mistake} className="flex gap-4 p-5 bg-amber-50 rounded-2xl border border-amber-100">
									<AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
									<div>
										<p className="font-black text-[#1F2E2B] text-sm uppercase tracking-wide mb-1">{mistake}</p>
										<p className="text-gray-600 text-sm leading-relaxed">{detail}</p>
									</div>
								</div>
							))}
						</div>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Frequently Asked Questions
						</h2>
						<div className="space-y-4">
							{faqs.map((faq, i) => (
								<div key={i} className="p-5 bg-[#F8F6F3] rounded-2xl">
									<p className="font-black text-[#1F2E2B] text-sm mb-2">{faq.q}</p>
									<p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
								</div>
							))}
						</div>
					</section>

					<div className="p-6 bg-[#1F2E2B] rounded-2xl">
						<p className="text-sm text-[#A7C4B5]">
							Also see:{" "}
							<Link href="/services/home-additions" className="text-[#FFB800] font-bold hover:text-white">Home Additions service page</Link>{" "}
							and our{" "}
							<Link href="/blog/adu-in-law-suite-guide-clark-county-wa" className="text-[#FFB800] font-bold hover:text-white">ADU & In-Law Suite Guide for Clark County →</Link>
						</p>
					</div>

					{/* CTA */}
					<div className="bg-[#FFB800] rounded-3xl p-10 text-center space-y-6">
						<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Get a Written Addition Estimate
						</h2>
						<p className="text-[#1F2E2B]/80 font-medium">
							We walk your property, discuss scope and goals, and give you a written estimate covering the full project — permits, design coordination, and all finish work.
						</p>
						<p className="text-[#1F2E2B]/60 text-sm font-medium">
							WA Lic. NORBI**741CS · Licensed GC in Clark County WA
						</p>
						<Link
							href="/contact"
							className="inline-flex items-center gap-3 px-10 py-5 bg-[#1F2E2B] text-[#FFB800] font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl"
						>
							Get Free Estimate <ArrowRight className="w-5 h-5" />
						</Link>
					</div>

				</article>
			</div>
		</>
	);
}
