import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Aging-in-Place Bathroom Safety in Vancouver WA | Grab Bars & More | Norbilt",
	description:
		"How to make a bathroom safe for aging adults in Vancouver WA — grab bar placement, barrier-free showers, and other modifications. Licensed contractor guide for Clark County homeowners.",
	alternates: {
		canonical: "https://www.norbilt.com/blog/aging-in-place-grab-bars-bathroom-safety-vancouver-wa",
	},
	openGraph: {
		title: "Aging-in-Place Bathroom Safety in Vancouver WA | Norbilt",
		description:
			"Grab bar placement, roll-in showers, and other bathroom safety modifications for aging-in-place in Clark County WA.",
		url: "https://www.norbilt.com/blog/aging-in-place-grab-bars-bathroom-safety-vancouver-wa",
		siteName: "Norbilt",
		type: "article",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630 }],
	},
};

export default function AgingInPlacePage() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BlogPosting",
						headline: "Aging-in-Place Bathroom Safety in Vancouver WA: Grab Bars and Home Modifications",
						author: { "@id": "https://www.norbilt.com/#founder" },
						publisher: { "@id": "https://www.norbilt.com/#organization" },
						datePublished: "2026-12-01",
						dateModified: "2026-12-01",
						description:
							"Guide to aging-in-place bathroom modifications in Clark County WA — grab bars, barrier-free showers, and licensed installation.",
						mainEntityOfPage: "https://www.norbilt.com/blog/aging-in-place-grab-bars-bathroom-safety-vancouver-wa",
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
							{ "@type": "ListItem", position: 3, name: "Aging-in-Place Bathroom Safety in Vancouver WA", item: "https://www.norbilt.com/blog/aging-in-place-grab-bars-bathroom-safety-vancouver-wa" },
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
								Aging in Place
							</span>
							<span className="text-white/50 text-xs font-medium">December 2026</span>
						</div>
						<h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter uppercase">
							Aging-in-Place Bathroom Safety in{" "}
							<span className="text-[#FFB800]">Vancouver WA</span>
						</h1>

						<div className="bg-[#2D5A3D]/10 border-l-4 border-[#2D5A3D] rounded-r-2xl p-6 my-6">
							<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-2">Quick Answer</p>
							<p className="text-gray-700 leading-relaxed text-sm">
								The highest-impact bathroom safety modifications for aging adults are: (1) grab bars in the shower and next to the toilet, properly mounted into structural backing; (2) a roll-in or zero-threshold shower entry; (3) a fold-down shower bench; and (4) brighter, non-glare lighting. Grab bars must be mounted into wall studs or blocking — never into drywall alone. Most grab bar installations take a few hours and don't require permits. Roll-in shower conversions are a larger scope requiring a licensed contractor.
							</p>
						</div>

						<p className="text-xl text-white/70 leading-relaxed max-w-2xl border-l-4 border-[#FFB800] pl-6">
							By Andrey · WA Licensed Contractor · Norbilt
						</p>
					</div>
				</section>

				<article className="max-w-4xl mx-auto px-6 lg:px-8 py-16 space-y-12">

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Why the Bathroom Is the Highest-Risk Room
						</h2>
						<p className="text-gray-700 leading-relaxed">
							Falls are the leading cause of injury among adults 65 and older, and the bathroom is the room where most home falls occur. The combination of wet, smooth surfaces, the physical demands of getting in and out of a tub or shower, and the balance challenges of toilet transfers makes the bathroom uniquely hazardous.
						</p>
						<p className="text-gray-700 leading-relaxed">
							The good news: most of the highest-impact modifications are low-cost and minimally disruptive. Grab bars can be installed in a morning. A fold-down bench takes a few hours. These modifications don't have to wait for a full bathroom remodel — they can be added to any existing bathroom.
						</p>
					</section>

					<section className="space-y-6">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Grab Bar Placement Guide
						</h2>
						<p className="text-gray-700 leading-relaxed">
							ADA guidelines provide baseline dimensions, but the right position depends on the specific person using the bathroom. These are starting points — during installation, we work with the user's height and mobility to optimize placement.
						</p>
						<div className="grid md:grid-cols-2 gap-4">
							{[
								{
									location: "Inside Shower — Side Wall",
									guidance: "Mount a 24–36\" horizontal bar at 33–36\" above the floor on the wall you face in the shower. This provides support during standing use.",
								},
								{
									location: "Shower Entry",
									guidance: "An angled grab bar at the entry — 42–48\" long, angled from low-outside to high-inside — provides support while stepping in and out. This is the most critical grab bar location.",
								},
								{
									location: "Next to Toilet — Side Wall",
									guidance: "Mount a 42\" horizontal bar 33–36\" above the floor on the nearest side wall. The bar center should be 12\" from the toilet centerline. This supports standing up and sitting down.",
								},
								{
									location: "Bathtub — Long Wall",
									guidance: "A 24–42\" bar mounted horizontally on the wall at tub rim height provides support during the most hazardous movement — stepping over the tub side.",
								},
							].map(({ location, guidance }) => (
								<div key={location} className="p-5 bg-[#F8F6F3] rounded-2xl border border-gray-100">
									<h3 className="font-black text-[#1F2E2B] text-sm uppercase tracking-wide mb-3">{location}</h3>
									<p className="text-gray-600 text-sm leading-relaxed">{guidance}</p>
								</div>
							))}
						</div>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Why Proper Mounting Is Critical
						</h2>
						<div className="p-6 bg-red-50 border-l-4 border-red-400 rounded-r-2xl">
							<div className="flex items-start gap-3">
								<AlertTriangle className="w-6 h-6 text-red-600 shrink-0" />
								<p className="text-red-800 text-sm leading-relaxed">
									<strong>Grab bars mounted into drywall alone can pull out of the wall under load.</strong> This is the most common and dangerous grab bar installation error. A bar mounted without hitting studs or structural backing may hold during light use but fail during the exact scenario — a fall in progress — when it's most needed. Never use standard toggle bolts or hollow wall anchors for grab bars.
								</p>
							</div>
						</div>
						<p className="text-gray-700 leading-relaxed">
							Proper grab bar installation requires mounting into wall studs, solid backing, or a commercial-rated wall plate. For tiled surfaces, we drill carefully through the tile to avoid cracking and hit the backing beneath. When studs aren't positioned where the bar needs to go, we install blocking between studs in the wall — this requires opening the wall, installing 2×6 blocking, patching, and retiling or finishing the wall, but it places the bar exactly where it needs to be.
						</p>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Other High-Impact Modifications
						</h2>
						<ul className="space-y-4">
							{[
								{
									title: "Zero-Threshold (Roll-In) Shower",
									desc: "Eliminating the shower entry threshold removes the most significant trip hazard in most bathrooms. A roll-in shower also allows wheelchair access if needed in the future. This is a larger scope requiring a licensed contractor and usually a permit.",
									scope: "Full remodel scope",
								},
								{
									title: "Fold-Down Shower Bench",
									desc: "A teak or stainless fold-down bench provides a seated bathing option without permanently taking up shower space. Must be mounted into structural backing for the same reasons as grab bars.",
									scope: "Minor modification",
								},
								{
									title: "Comfort Height Toilet",
									desc: "Standard toilets are 15–16\" high; ADA \"comfort height\" toilets are 17–19\". The extra height makes standing from a seated position significantly easier and reduces knee and hip strain. No structural work required — toilet swap only.",
									scope: "Minor modification",
								},
								{
									title: "Non-Slip Flooring",
									desc: "Smooth tile becomes a slip hazard when wet. Options: add non-slip bath mats (simplest), apply non-slip coating to existing tile (inexpensive), or replace with textured tile (requires remodel). We handle flooring replacement as part of bathroom remodel scopes.",
									scope: "Varies by approach",
								},
								{
									title: "Improved Lighting",
									desc: "Older adults need significantly more light than younger adults to see clearly. Adding recessed lighting, a lighted vanity mirror, or a night light at floor level reduces the risk of disorientation during nighttime bathroom visits. We handle fixture upgrades under our lighting service.",
									scope: "Minor modification",
								},
							].map(({ title, desc, scope }) => (
								<li key={title} className="flex gap-4 p-5 bg-[#F8F6F3] rounded-2xl">
									<CheckCircle2 className="w-5 h-5 text-[#2D5A3D] shrink-0 mt-0.5" />
									<div>
										<div className="flex items-center gap-3 mb-2">
											<p className="font-black text-[#1F2E2B] text-sm uppercase tracking-wide">{title}</p>
											<span className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] bg-[#2D5A3D]/10 px-2 py-0.5 rounded">{scope}</span>
										</div>
										<p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
									</div>
								</li>
							))}
						</ul>
					</section>

					<div className="p-6 bg-[#1F2E2B] rounded-2xl">
						<p className="text-sm text-[#A7C4B5]">
							Ready to schedule grab bar installation?{" "}
							<Link href="/services/grab-bar-installation" className="text-[#FFB800] font-bold hover:text-white">See our grab bar installation service page</Link>
							{" "}or{" "}
							<Link href="/services/kitchen-bath" className="text-[#FFB800] font-bold hover:text-white">bathroom remodeling page</Link>{" "}
							for roll-in shower conversions.
						</p>
					</div>

					{/* CTA */}
					<div className="bg-[#FFB800] rounded-3xl p-10 text-center space-y-6">
						<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Schedule Grab Bar Installation
						</h2>
						<p className="text-[#1F2E2B]/80 font-medium">
							Same-week scheduling throughout Clark County. Mounted into structural backing. Free written estimate.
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
