import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, AlertTriangle } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "ADU & In-Law Suite Guide for Clark County WA | Norbilt",
	description:
		"Everything Clark County WA homeowners need to know about ADUs and in-law suites — types, permit requirements, costs, and what a licensed GC handles. 2026 guide.",
	alternates: {
		canonical: "https://www.norbilt.com/blog/adu-in-law-suite-guide-clark-county-wa",
	},
	openGraph: {
		title: "ADU & In-Law Suite Guide for Clark County WA | Norbilt",
		description:
			"Types of ADUs, permit requirements, and costs in Clark County WA — practical guide from a licensed general contractor.",
		url: "https://www.norbilt.com/blog/adu-in-law-suite-guide-clark-county-wa",
		siteName: "Norbilt",
		type: "article",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630 }],
	},
};

export default function AduGuide() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BlogPosting",
						headline: "ADU & In-Law Suite Guide for Clark County WA — 2026",
						author: { "@id": "https://www.norbilt.com/#founder" },
						publisher: { "@id": "https://www.norbilt.com/#organization" },
						datePublished: "2026-12-01",
						dateModified: "2026-12-01",
						description:
							"Guide to ADUs and in-law suites in Clark County WA — types, permit requirements by jurisdiction, costs, and what a licensed GC handles.",
						mainEntityOfPage: "https://www.norbilt.com/blog/adu-in-law-suite-guide-clark-county-wa",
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
							{ "@type": "ListItem", position: 3, name: "ADU & In-Law Suite Guide for Clark County WA", item: "https://www.norbilt.com/blog/adu-in-law-suite-guide-clark-county-wa" },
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
								ADU Guide
							</span>
							<span className="text-white/50 text-xs font-medium">December 2026</span>
						</div>
						<h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter uppercase">
							ADU &amp; In-Law Suite Guide for{" "}
							<span className="text-[#FFB800]">Clark County WA</span>
						</h1>

						<div className="bg-[#2D5A3D]/10 border-l-4 border-[#2D5A3D] rounded-r-2xl p-6 my-6">
							<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-2">Quick Answer</p>
							<p className="text-gray-700 leading-relaxed text-sm">
								ADUs (Accessory Dwelling Units) and in-law suites require permits in all Clark County jurisdictions. The most common approaches in Clark County are garage conversions and basement conversions — both typically require permits, electrical and plumbing work, and inspection. ADU regulations vary significantly between cities and Clark County — the City of Vancouver, Camas, Battle Ground, and Clark County each have different rules on size, setbacks, and owner-occupancy. Always verify requirements for your specific parcel before committing to a scope.
							</p>
						</div>

						<p className="text-xl text-white/70 leading-relaxed max-w-2xl border-l-4 border-[#FFB800] pl-6">
							By Andrey · WA Licensed General Contractor · Norbilt
						</p>
					</div>
				</section>

				<article className="max-w-4xl mx-auto px-6 lg:px-8 py-16 space-y-12">

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							What Is an ADU?
						</h2>
						<p className="text-gray-700 leading-relaxed">
							An ADU (Accessory Dwelling Unit) is a secondary residential unit on the same property as a primary home. It has its own entrance, kitchen or kitchenette, and bathroom — making it a self-contained living space. ADUs are used for aging parents, adult children, rental income, or long-term guests.
						</p>
						<p className="text-gray-700 leading-relaxed">
							An in-law suite is typically an attached ADU within or directly adjacent to the primary structure — a converted garage, finished basement, or addition off the back of the house. The term is often used interchangeably with ADU, though technically it may or may not meet the full code definition of a separate dwelling unit.
						</p>
						<div className="grid md:grid-cols-2 gap-4 mt-6">
							{[
								{
									type: "Attached ADU",
									desc: "Built onto or within the primary structure — converted garage, basement conversion, or room addition with a separate entrance. Most common approach in Clark County.",
								},
								{
									type: "Detached ADU (DADU)",
									desc: "Separate structure on the property — converted detached garage or new construction. Subject to setback requirements that vary by jurisdiction.",
								},
								{
									type: "Internal ADU",
									desc: "Carved out of an existing home's floor plan — a basement suite or main-floor conversion. Minimal exterior changes; relies on existing structure.",
								},
								{
									type: "Junior ADU (JADU)",
									desc: "A smaller unit within the primary structure, typically up to 500 sq ft, sharing certain utilities. Rules vary by jurisdiction.",
								},
							].map(({ type, desc }) => (
								<div key={type} className="p-5 bg-[#F8F6F3] rounded-2xl border border-gray-100">
									<h3 className="font-black text-[#1F2E2B] text-sm uppercase tracking-wide mb-2">{type}</h3>
									<p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
								</div>
							))}
						</div>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Permit Requirements by Jurisdiction
						</h2>
						<div className="p-5 bg-amber-50 border-l-4 border-amber-400 rounded-r-2xl">
							<div className="flex items-start gap-3">
								<AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
								<p className="text-amber-800 text-sm leading-relaxed">
									<strong>ADU rules change regularly.</strong> This information reflects our understanding at the time of writing (December 2026) but should not substitute for verification with your permit office before committing to a project scope. We recommend confirming requirements for your specific parcel before design begins.
								</p>
							</div>
						</div>
						<div className="space-y-4 mt-4">
							{[
								{
									jurisdiction: "City of Vancouver",
									notes: "Vancouver has relatively ADU-friendly regulations. Owner-occupancy is not required (as of recent code changes). Both attached and detached ADUs are permitted in most single-family zones. Contact the Vancouver Permit Center for parcel-specific review.",
								},
								{
									jurisdiction: "City of Camas",
									notes: "ADUs require permits and are subject to lot coverage, setback, and size requirements. Camas requires owner-occupancy in some zones. Verify at the Camas permit counter.",
								},
								{
									jurisdiction: "City of Battle Ground",
									notes: "ADUs are permitted in residential zones with permit approval. Size and setback requirements apply. Contact City of Battle Ground Community Development.",
								},
								{
									jurisdiction: "Clark County (Unincorporated)",
									notes: "Clark County permits ADUs in rural residential and suburban residential zones with varying requirements. Clark County Community Development handles permit review for unincorporated properties.",
								},
							].map(({ jurisdiction, notes }) => (
								<div key={jurisdiction} className="flex items-start gap-4 p-5 bg-[#F8F6F3] rounded-2xl">
									<MapPin className="w-5 h-5 text-[#2D5A3D] shrink-0 mt-0.5" />
									<div>
										<p className="font-black text-[#1F2E2B] text-sm uppercase tracking-wide mb-2">{jurisdiction}</p>
										<p className="text-gray-600 text-sm leading-relaxed">{notes}</p>
									</div>
								</div>
							))}
						</div>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							What a Garage Conversion to ADU Involves
						</h2>
						<p className="text-gray-700 leading-relaxed">
							The most cost-effective ADU approach in Clark County is converting an attached or detached garage into conditioned living space. Here's what the typical scope includes:
						</p>
						<ul className="space-y-3">
							{[
								"Permit application to the appropriate jurisdiction (always required)",
								"Insulating walls and ceiling to meet current energy code",
								"Installing a subfloor system over the concrete slab",
								"Installing finish flooring (LVP or similar)",
								"Hanging and finishing drywall on walls and ceiling",
								"Converting or closing the garage door opening — typically to a standard door and window",
								"Extending electrical to the space (requires licensed electrician)",
								"Adding HVAC — typically a mini-split system",
								"Plumbing for a bathroom or kitchenette (requires licensed plumber for new rough-in)",
								"All finish work: trim, doors, hardware, fixtures",
							].map((item) => (
								<li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
									<CheckCircle2 className="w-4 h-4 text-[#2D5A3D] shrink-0 mt-0.5" />
									{item}
								</li>
							))}
						</ul>
						<p className="text-sm text-gray-500">
							Electrical and plumbing rough-in is subcontracted to licensed specialty trades when required. Norbilt coordinates the full scope and handles all finish work directly.
						</p>
					</section>

					<div className="p-6 bg-[#1F2E2B] rounded-2xl">
						<p className="text-sm text-[#A7C4B5]">
							For cost ranges: see our{" "}
							<Link href="/blog/home-addition-cost-clark-county-wa" className="text-[#FFB800] font-bold hover:text-white">Home Addition Cost guide for Clark County</Link>.{" "}
							For the full service overview: <Link href="/services/home-additions" className="text-[#FFB800] font-bold hover:text-white">Home Additions service page →</Link>
						</p>
					</div>

					{/* CTA */}
					<div className="bg-[#FFB800] rounded-3xl p-10 text-center space-y-6">
						<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Planning an ADU or In-Law Suite?
						</h2>
						<p className="text-[#1F2E2B]/80 font-medium">
							We walk your property, discuss scope, and give you a written estimate covering permits, design coordination, and all construction.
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
