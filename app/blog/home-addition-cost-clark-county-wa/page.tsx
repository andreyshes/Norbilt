import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertTriangle, MapPin } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Home Addition Cost in Clark County WA | 2026 Guide | Norbilt",
	description:
		"What does a home addition cost in Clark County WA? Room additions, garage conversions, and ADUs — price ranges, what affects cost, and how permits work. Licensed GC guide.",
	alternates: {
		canonical: "https://www.norbilt.com/blog/home-addition-cost-clark-county-wa",
	},
	openGraph: {
		title: "Home Addition Cost in Clark County WA | Norbilt",
		description:
			"Room addition, garage conversion, and ADU cost guide for Clark County WA homeowners. What affects price and how to get an accurate estimate.",
		url: "https://www.norbilt.com/blog/home-addition-cost-clark-county-wa",
		siteName: "Norbilt",
		type: "article",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630 }],
	},
};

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
							{ "@type": "ListItem", position: 3, name: "Home Addition Cost in Clark County WA", item: "https://www.norbilt.com/blog/home-addition-cost-clark-county-wa" },
						],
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
								Room additions in Clark County typically run $150–$300 per square foot finished — a 200 sq ft bedroom addition costs roughly $30,000–$60,000 depending on foundation type, finish level, and permit timeline. Garage conversions run lower ($40–$90 per square foot) because the structure exists; a 400 sq ft garage conversion might run $16,000–$36,000. Bump-outs run $200–$350 per square foot due to the complexity of tying into an existing structure. These are typical ranges — an accurate number requires a site walkthrough and written estimate.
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
										<th className="text-left p-4 font-black uppercase text-xs tracking-widest">Typical Range</th>
										<th className="text-left p-4 font-black uppercase text-xs tracking-widest rounded-tr-xl">Key Variables</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-gray-100">
									{[
										["Room addition (new structure)", "$150–$300 / sq ft", "Foundation type, ceiling height, finish"],
										["Bump-out (extend existing room)", "$200–$350 / sq ft", "Structural tie-in complexity, size"],
										["Garage conversion", "$40–$90 / sq ft", "HVAC, insulation, window/door additions"],
										["ADU / in-law suite (conversion)", "$50–$120 / sq ft", "Plumbing, electrical, finish level"],
									].map(([type, range, vars], i) => (
										<tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F8F6F3]"}>
											<td className="p-4 text-gray-800 font-medium">{type}</td>
											<td className="p-4 font-bold text-[#1F2E2B]">{range}</td>
											<td className="p-4 text-gray-500 text-xs">{vars}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
						<p className="text-xs text-gray-500">Ranges reflect Clark County WA market conditions. Permit fees, design/engineering costs, and specialty work (plumbing relocation, structural engineering) may add to these figures. We provide free written estimates after a site walkthrough.</p>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							What Drives Home Addition Cost
						</h2>
						<div className="space-y-4">
							{[
								{
									factor: "Foundation Type",
									detail: "A room addition on a continuous perimeter foundation (most common for crawlspace homes in Clark County) is significantly more than one on a concrete-on-grade slab or deck-on-grade with piers. Foundation work is often 20–30% of a full addition budget.",
								},
								{
									factor: "Structural Complexity",
									detail: "Bump-outs require removing sections of exterior wall and tying the new structure into existing framing — more engineering and careful work than a freestanding addition. The more existing structure you're connecting to, the more complex.",
								},
								{
									factor: "Mechanical Systems",
									detail: "Every conditioned space needs heat. Whether that means extending existing HVAC, adding a mini-split, or installing baseboard heat significantly affects cost. Plumbing extensions (for a bathroom in an addition) add substantially.",
								},
								{
									factor: "Permit Timeline",
									detail: "Clark County permit review times vary by jurisdiction and project complexity. A straightforward garage conversion permit might take a few weeks; an engineered room addition could take 6–12 weeks. Permit fees are project-specific but typically run $1,500–$5,000 for residential additions.",
								},
								{
									factor: "Finish Level",
									detail: "Builder-grade finish (standard LVP, basic trim, builder-grade fixtures) vs. a finish that matches or exceeds your existing home makes a significant difference. We document the finish level in the written estimate so there are no surprises.",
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
							Permits for Home Additions in Clark County
						</h2>
						<p className="text-gray-700 leading-relaxed">
							All room additions and garage conversions require permits in Clark County. The jurisdiction depends on your property's location:
						</p>
						<div className="grid sm:grid-cols-2 gap-3">
							{[
								{ city: "Vancouver", office: "City of Vancouver Permit Center" },
								{ city: "Camas", office: "City of Camas" },
								{ city: "Battle Ground", office: "City of Battle Ground" },
								{ city: "Ridgefield", office: "City of Ridgefield" },
								{ city: "Washougal", office: "City of Washougal" },
								{ city: "Unincorporated areas", office: "Clark County Community Development" },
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
