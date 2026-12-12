import Link from "next/link";
import { ArrowRight, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Signs of Dry Rot in Pacific Northwest Homes | Clark County WA | Norbilt",
	description:
		"How to identify dry rot early in your Pacific Northwest home — before it spreads to framing. Signs, common locations, and how to decide when to repair. Clark County WA guide.",
	alternates: {
		canonical: "https://www.norbilt.com/blog/dry-rot-repair-signs-pacific-northwest-homes",
	},
	openGraph: {
		title: "Signs of Dry Rot in Pacific Northwest Homes | Norbilt",
		description:
			"Early signs of dry rot in Clark County WA homes — where to look, how to test, and when to call a licensed contractor.",
		url: "https://www.norbilt.com/blog/dry-rot-repair-signs-pacific-northwest-homes",
		siteName: "Norbilt",
		type: "article",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630 }],
	},
};

export default function DryRotSignsPage() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BlogPosting",
						headline: "Signs of Dry Rot in Pacific Northwest Homes: Clark County WA Guide",
						author: { "@id": "https://www.norbilt.com/#founder" },
						publisher: { "@id": "https://www.norbilt.com/#organization" },
						datePublished: "2026-12-01",
						dateModified: "2026-12-01",
						description:
							"How to identify dry rot early in Clark County WA homes — common locations, visual signs, and the screwdriver test.",
						mainEntityOfPage: "https://www.norbilt.com/blog/dry-rot-repair-signs-pacific-northwest-homes",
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
							{ "@type": "ListItem", position: 3, name: "Signs of Dry Rot in Pacific Northwest Homes", item: "https://www.norbilt.com/blog/dry-rot-repair-signs-pacific-northwest-homes" },
						],
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">
				{/* HERO */}
				<section className="relative pt-32 pb-16 lg:pt-48 lg:pb-24 bg-[#14201D]">
					<div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-6">
						<div className="flex flex-wrap items-center gap-3">
							<Link href="/blog" className="text-[#A7C4B5] text-sm font-bold hover:text-[#FFB800] transition-colors">
								← Blog
							</Link>
							<span className="text-[10px] font-black uppercase tracking-widest text-[#FFB800] bg-[#FFB800]/10 px-3 py-1 rounded-full border border-[#FFB800]/20">
								Home Maintenance
							</span>
							<span className="text-white/50 text-xs font-medium">December 2026</span>
						</div>
						<h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter uppercase">
							Signs of Dry Rot in{" "}
							<span className="text-[#FFB800]">Pacific Northwest Homes</span>
						</h1>

						<div className="bg-[#2D5A3D]/10 border-l-4 border-[#2D5A3D] rounded-r-2xl p-6 my-6">
							<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-2">Quick Answer</p>
							<p className="text-gray-700 leading-relaxed text-sm">
								The best test for dry rot is a screwdriver: press the tip firmly into any exterior wood you're concerned about. If the tip sinks in without resistance, rot is present. Visual signs include paint bubbling or peeling from below, soft or spongy texture when pressed, brown crumbly texture when probed, dark discoloration on exterior trim, and gaps forming between trim pieces. In Clark County's wet climate, the most common locations are window sills, door frames, exterior trim, deck framing, and wood near the foundation.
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
							Why Pacific Northwest Homes Are High-Risk
						</h2>
						<p className="text-gray-700 leading-relaxed">
							Dry rot — despite the name — is caused by moisture. The fungus that produces dry rot (Serpula lacrymans and related species) needs sustained moisture to establish. Clark County's wet season from October through April delivers exactly that: months of persistent low-intensity rain, damp soil, and wood that never fully dries between events.
						</p>
						<p className="text-gray-700 leading-relaxed">
							Builder-grade homes constructed in the 1990s and 2000s — a large portion of Clark County's housing stock — often have building envelope details that allow moisture intrusion: insufficient flashing depths, caulk that has aged out without being replaced, and horizontal trim profiles that hold water.
						</p>
						<p className="text-gray-700 leading-relaxed">
							The good news is that dry rot progresses slowly. If you identify it early — when it's limited to trim boards and exterior surfaces — repair is relatively straightforward. The problem is when it reaches framing or structural members. That's why annual inspection of the highest-risk locations is worth doing.
						</p>
					</section>

					<section className="space-y-6">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Visual Signs to Look For
						</h2>
						<div className="grid md:grid-cols-2 gap-4">
							{[
								{
									sign: "Paint Bubbling or Peeling on Exterior Trim",
									detail: "When rot develops beneath painted wood, it pushes the paint film off from below. If you see paint peeling on exterior trim but the surrounding wall paint is fine, probe the trim board.",
								},
								{
									sign: "Soft or Spongy Texture When Pressed",
									detail: "Press your thumb firmly against window sills, door frames, and fascia boards. Sound wood is firm. Rotted wood has a soft, compressible feel — sometimes described as spongy or mushy.",
								},
								{
									sign: "Brown Crumbly Texture",
									detail: "Advanced dry rot has a distinctive brown, cube-like cracking pattern. If you probe a soft area and it breaks into brown crumbly pieces, that's dry rot confirming itself.",
								},
								{
									sign: "Dark Discoloration on Exterior Wood",
									detail: "Early-stage dry rot often appears as dark gray or brownish staining on wood surfaces — different from the uniform gray weathering of unfinished cedar.",
								},
								{
									sign: "Gaps Forming in Previously Tight Trim",
									detail: "When wood rots, it shrinks. If joints between trim boards that were previously tight have opened up, probe the adjacent wood — the gap may be indicating material loss from rot.",
								},
								{
									sign: "Musty Smell Near Windows or in Wall Cavities",
									detail: "Active moisture and fungal activity has a distinctive earthy, musty smell. If a window area or section of exterior wall smells musty when you open it up, treat that as a moisture alarm.",
								},
							].map(({ sign, detail }) => (
								<div key={sign} className="p-5 bg-[#F8F6F3] rounded-2xl border border-gray-100">
									<div className="flex items-start gap-2 mb-3">
										<AlertTriangle className="w-5 h-5 text-[#FFB800] shrink-0 mt-0.5" />
										<h3 className="font-black text-[#1F2E2B] text-sm uppercase tracking-wide">{sign}</h3>
									</div>
									<p className="text-gray-600 text-xs leading-relaxed">{detail}</p>
								</div>
							))}
						</div>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							The Screwdriver Test
						</h2>
						<p className="text-gray-700 leading-relaxed">
							The best on-site test for dry rot is simple: take a standard flathead screwdriver and press the tip firmly against the wood surface you're checking. Use real force — you're not scratching the surface, you're trying to push the tip into the wood.
						</p>
						<div className="grid md:grid-cols-2 gap-4">
							<div className="p-6 bg-green-50 border border-green-100 rounded-2xl">
								<div className="flex items-center gap-2 mb-3">
									<CheckCircle2 className="w-5 h-5 text-green-600" />
									<p className="font-black text-green-900 text-sm uppercase tracking-wide">Sound Wood</p>
								</div>
								<p className="text-green-800 text-sm leading-relaxed">The screwdriver tip doesn't penetrate. The wood feels hard, requires significant force to scratch. This board is structurally sound.</p>
							</div>
							<div className="p-6 bg-red-50 border border-red-100 rounded-2xl">
								<div className="flex items-center gap-2 mb-3">
									<AlertTriangle className="w-5 h-5 text-red-600" />
									<p className="font-black text-red-900 text-sm uppercase tracking-wide">Rotted Wood</p>
								</div>
								<p className="text-red-800 text-sm leading-relaxed">The tip sinks in with minimal resistance — quarter inch or more without forcing. The wood may feel soft, crumbly, or hollow. This board has rot and needs attention.</p>
							</div>
						</div>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Where to Check in Clark County Homes
						</h2>
						<p className="text-gray-700 leading-relaxed">
							Do a screwdriver test inspection on these areas annually — especially after each wet season:
						</p>
						<ul className="space-y-3">
							{[
								{ location: "Window sills and aprons", risk: "Highest risk — horizontal surface holds water, end grain at corners" },
								{ location: "Door frames and sill pans, especially entry doors", risk: "High risk — exposed to wind-driven rain and foot traffic wear" },
								{ location: "Fascia boards along roofline", risk: "Medium-high risk — paint failure plus water runoff exposure" },
								{ location: "Deck posts at soil or footing level", risk: "High risk — persistent moisture from below" },
								{ location: "Siding within 6 inches of grade or hardscape", risk: "Medium risk — splash-back and poor drainage" },
								{ location: "Any trim board around skylights or dormers", risk: "High risk — complex roof geometry leads to water entry" },
							].map(({ location, risk }) => (
								<li key={location} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 p-4 bg-[#F8F6F3] rounded-xl">
									<span className="font-black text-[#1F2E2B] text-sm w-full sm:w-72 shrink-0">{location}</span>
									<span className="text-xs text-gray-500">{risk}</span>
								</li>
							))}
						</ul>
					</section>

					<div className="p-6 bg-[#1F2E2B] rounded-2xl">
						<p className="text-sm text-[#A7C4B5]">
							Found dry rot during your inspection? See our{" "}
							<Link href="/services/dry-rot-repair" className="text-[#FFB800] font-bold hover:text-white">dry rot repair service page</Link>{" "}
							for how we approach the repair — source identification first, then full removal and replacement.
						</p>
					</div>

					{/* CTA */}
					<div className="bg-[#FFB800] rounded-3xl p-10 text-center space-y-6">
						<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Found Soft Wood or Rotted Trim?
						</h2>
						<p className="text-[#1F2E2B]/80 font-medium">
							We assess, find the moisture source, and repair it correctly. Free written estimate.
						</p>
						<Link
							href="/contact"
							className="inline-flex items-center gap-3 px-10 py-5 bg-[#1F2E2B] text-[#FFB800] font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl"
						>
							Get Free Assessment <ArrowRight className="w-5 h-5" />
						</Link>
					</div>

				</article>
			</div>
		</>
	);
}
