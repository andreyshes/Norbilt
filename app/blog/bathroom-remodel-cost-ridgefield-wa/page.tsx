import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Bathroom Remodel Cost Ridgefield WA | Norbilt",
	description:
		"How much does a bathroom remodel cost in Ridgefield, WA? Real price ranges for tile, vanity, fixtures & more from a licensed Clark County contractor.",
	alternates: {
		canonical: "https://www.norbilt.com/blog/bathroom-remodel-cost-ridgefield-wa",
	},
	openGraph: {
		title: "Bathroom Remodel Cost in Ridgefield WA | Norbilt",
		description:
			"Real price ranges for bathroom remodels in Ridgefield and Clark County WA. From a licensed local contractor.",
		url: "https://www.norbilt.com/blog/bathroom-remodel-cost-ridgefield-wa",
		siteName: "Norbilt",
		type: "article",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630 }],
	},
};

export default function BathroomRemodel() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BlogPosting",
						headline: "How Much Does a Bathroom Remodel Cost in Ridgefield, WA?",
						author: { "@id": "https://www.norbilt.com/#founder" },
						publisher: { "@id": "https://www.norbilt.com/#organization" },
						datePublished: "2025-03-01",
						dateModified: "2026-03-04",
						description:
							"A real cost breakdown for bathroom remodels in Ridgefield and Clark County WA.",
						mainEntityOfPage: "https://www.norbilt.com/blog/bathroom-remodel-cost-ridgefield-wa",
					}),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify({
					"@context": "https://schema.org",
					"@type": "BreadcrumbList",
					itemListElement: [
						{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.norbilt.com" },
						{ "@type": "ListItem", position: 2, name: "Blog", item: "https://www.norbilt.com/blog" },
						{ "@type": "ListItem", position: 3, name: "Bathroom Remodel Cost in Ridgefield WA", item: "https://www.norbilt.com/blog/bathroom-remodel-cost-ridgefield-wa" },
					],
				}) }}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">
				{/* HERO */}
				<section className="relative pt-32 pb-16 lg:pt-48 lg:pb-24 bg-[#14201D]">
					<div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-6">
						<div className="flex flex-wrap items-center gap-3">
							<Link
								href="/blog"
								className="text-[#A7C4B5] text-sm font-bold hover:text-[#FFB800] transition-colors"
							>
								← Blog
							</Link>
							<span className="text-[10px] font-black uppercase tracking-widest text-[#FFB800] bg-[#FFB800]/10 px-3 py-1 rounded-full border border-[#FFB800]/20">
								Cost Guide
							</span>
							<span className="text-white/50 text-xs font-medium">Updated March 2026</span>
						</div>
						<h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter uppercase">
							How Much Does a Bathroom Remodel Cost in{" "}
							<span className="text-[#FFB800]">Ridgefield, WA?</span>
						</h1>
				<div className="bg-[#2D5A3D]/10 border-l-4 border-[#2D5A3D] rounded-r-2xl p-6 my-6">
					<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-2">Quick Answer</p>
					<p className="text-gray-700 leading-relaxed text-sm">A bathroom remodel in Ridgefield WA costs between $800 for a basic cosmetic refresh and $30,000+ for a full primary suite gut. A mid-range remodel — new vanity, tile floor, shower surround, all fixtures replaced — runs $3,000–$7,000 and takes 3–5 days. A full gut remodel costs $8,000–$16,000 over 1–2 weeks. Ridgefield's newer construction (Union Ridge, Bridgeport, Belmont) means cleaner subfloors and modern plumbing — fewer hidden surprises compared to older Clark County cities. Most Ridgefield homes were built after 2000, which makes budgets more predictable. The exception is older properties near downtown Ridgefield where original tile and aging pipes are more common. Washington State requires a licensed contractor for bathroom work above $500. Norbilt carries WA Licensed Contractor and $1,000,000 liability insurance. All prices reflect 2026 Clark County rates.</p>
				</div>
						<p className="text-xl text-white/70 leading-relaxed max-w-2xl border-l-4 border-[#FFB800] pl-6">
							A realistic price breakdown from a licensed Clark County
							contractor — not a national average that doesn't apply to your
							neighborhood.
						</p>
						<div className="flex items-center gap-2 text-[#A7C4B5] text-sm">
							<MapPin className="w-4 h-4" />
							Ridgefield, WA · Clark County
						</div>
					</div>
				</section>
				<div className="bg-[#1F2E2B] border-b border-white/10 py-3 px-6">
					<div className="max-w-4xl mx-auto flex flex-wrap items-center gap-2 text-sm text-[#A7C4B5]">
						<Link href="/about" className="font-bold text-[#FFB800] hover:text-white transition-colors">By Andrey</Link>
						<span>· WA Licensed General Contractor · Norbilt</span>
					</div>
				</div>

				{/* ARTICLE BODY */}
				<article className="py-16 lg:py-24">
					<div className="max-w-3xl mx-auto px-6 lg:px-8 space-y-12">

						{/* CITATION CAPSULE */}
						<div className="bg-[#FFB800]/10 border-l-4 border-[#FFB800] rounded-r-2xl p-6">
							<p className="font-black text-[#1F2E2B] text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: `A bathroom remodel in Ridgefield WA costs <strong>$800–$2,500 for a cosmetic refresh</strong> and <strong>$8,000–$18,000 for a full remodel</strong>. Most mid-range updates — new tile, vanity, and all fixtures — run <strong>$3,000–$7,000</strong>.` }} />
						</div>

												{/* INTRO */}
						<div className="space-y-6 text-gray-700 text-lg leading-relaxed">
							<p>
								If you're a homeowner in Ridgefield, WA searching for bathroom
								remodel costs, you've probably run into generic estimates that
								say "$5,000 to $30,000." That range is so wide it's almost
								useless. Here's a realistic breakdown based on what we actually
								see doing this work in Clark County.
							</p>
							<p>
								Ridgefield has a mix of newer construction in developments like
								Union Ridge and older homes near downtown. The age and layout of
								your home plays a big role in what your remodel will actually
								cost.
							</p>
						</div>

						{/* COST TABLE */}
						<div className="bg-[#F8F6F3] rounded-3xl p-8 border border-gray-100">
							<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tighter mb-6">
								Typical Bathroom Remodel Costs in Ridgefield, WA
							</h2>
							<div className="space-y-4">
								{[
									{
										scope: "Cosmetic Refresh",
										desc: "New fixtures, faucet, toilet, caulking, paint touch-up",
										range: "$800 – $2,500",
									},
									{
										scope: "Mid-Range Update",
										desc: "New vanity, tile, backsplash, mirror, lighting, fixtures",
										range: "$3,000 – $7,000",
									},
									{
										scope: "Full Remodel",
										desc: "Demo, new tile floor & shower surround, vanity, all fixtures, drywall",
										range: "$8,000 – $18,000",
									},
									{
										scope: "High-End Remodel",
										desc: "Custom tile work, freestanding tub, heated floors, full layout change",
										range: "$18,000 – $35,000+",
									},
								].map((row) => (
									<div
										key={row.scope}
										className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4 border-b border-gray-200 last:border-0"
									>
										<div>
											<p className="font-black text-[#1F2E2B]">{row.scope}</p>
											<p className="text-sm text-gray-500">{row.desc}</p>
										</div>
										<span className="text-[#2D5A3D] font-black text-lg whitespace-nowrap">
											{row.range}
										</span>
									</div>
								))}
							</div>
						</div>

						{/* WHAT DRIVES COST */}
						<div className="space-y-6">
							<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tighter">
								What Affects the Price in Clark County
							</h2>
							<div className="space-y-5">
								{[
									{
										title: "Tile Selection",
										body: "Basic tile runs $2–5 per sq ft. Premium large-format tile or custom patterns can hit $15–25 per sq ft. Labor to install small mosaic or herringbone patterns also costs more due to cut complexity.",
									},
									{
										title: "Plumbing Changes",
										body: "Moving a toilet, shower drain, or sink location requires a licensed plumber and can add $1,500–4,000 to your budget. If everything stays in place, costs stay lower.",
									},
									{
										title: "Existing Conditions",
										body: "Older Ridgefield homes sometimes have water damage, old galvanized pipe, or non-standard framing. We always inspect before quoting so there are no surprise charges mid-project.",
									},
									{
										title: "Scope Creep",
										body: "Most budget overruns happen because homeowners start with a vanity swap and discover the subfloor is soft, or the tile behind the old surround is moldy. We flag these during the estimate walkthrough.",
									},
								].map((item) => (
									<div key={item.title} className="flex gap-4">
										<CheckCircle2 className="w-6 h-6 text-[#FFB800] shrink-0 mt-1" />
										<div>
											<h3 className="font-black text-[#1F2E2B] mb-1">
												{item.title}
											</h3>
											<p className="text-gray-600 leading-relaxed">{item.body}</p>
										</div>
									</div>
								))}
							</div>
						</div>

						{/* DIY vs CONTRACTOR */}
						<div className="bg-[#1F2E2B] rounded-3xl p-8 space-y-4">
							<h2 className="text-2xl font-black text-white uppercase tracking-tighter">
								DIY vs. Hiring a Licensed Contractor
							</h2>
							<p className="text-[#A7C4B5] leading-relaxed">
								Under RCW 18.27, Washington State requires a licensed contractor for all paid
								construction and repair work — there is no dollar threshold. Beyond the legal
								requirement, tile work done incorrectly leads to cracking and
								water intrusion within 1–3 years. We see DIY tile
								jobs that need to be redone for homeowners now dealing with moisture damage
								behind their walls.
							</p>
							<p className="text-[#A7C4B5] leading-relaxed">
								For a bathroom remodel in Ridgefield — especially if you're
								planning to sell — hiring a licensed contractor protects your
								home's value and ensures the work passes inspection.
							</p>
						</div>

						{/* HOW TO SAVE */}
						<div className="space-y-4">
							<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tighter">
								How to Save Money Without Cutting Corners
							</h2>
							<ul className="space-y-3">
								{[
									"Keep plumbing in the same location — moving it is the biggest cost driver",
									"Choose in-stock tile from a local supplier vs. special-order materials",
									"Update fixtures and vanity only if the tile is still in good condition",
									"Get the estimate before buying materials — contractors can sometimes source at contractor pricing",
									"Do one room at a time rather than multiple rooms simultaneously",
								].map((tip) => (
									<li key={tip} className="flex gap-3 text-gray-700">
										<CheckCircle2 className="w-5 h-5 text-[#2D5A3D] shrink-0 mt-0.5" />
										{tip}
									</li>
								))}
							</ul>
						</div>

						{/* SERVICE LINK */}
						<div className="bg-[#2D5A3D]/5 border border-[#2D5A3D]/20 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
							<div>
								<p className="font-black text-[#1F2E2B] mb-1">Ready to get a real Ridgefield bathroom quote?</p>
								<p className="text-gray-600 text-sm">We handle kitchen & bathroom remodels in Ridgefield, WA — free estimates before any work begins.</p>
							</div>
							<Link
								href="/locations/ridgefield/kitchen-bath"
								className="inline-flex items-center gap-2 bg-[#2D5A3D] text-white px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest whitespace-nowrap hover:bg-[#1F2E2B] transition-colors"
							>
								View Service <ArrowRight className="w-4 h-4" />
							</Link>
						</div>

												{/* NEARBY AREAS */}
						<div className="bg-[#F8F6F3] rounded-2xl p-6">
							<p className="text-sm font-black text-[#2D5A3D] uppercase tracking-widest mb-3">
								We Also Serve
							</p>
							<div className="flex flex-wrap gap-2">
								{[
									{ name: "Vancouver", slug: "vancouver" },
									{ name: "Battle Ground", slug: "battle-ground" },
									{ name: "Brush Prairie", slug: "brush-prairie" },
									{ name: "Camas", slug: "camas" },
									{ name: "Felida", slug: "felida" },
								].map((city) => (
									<Link
										key={city.slug}
										href={`/locations/${city.slug}`}
										className="flex items-center gap-1 px-4 py-2 bg-white rounded-full text-sm font-bold text-gray-600 border border-gray-200 hover:border-[#2D5A3D] hover:text-[#2D5A3D] transition-colors"
									>
										<MapPin className="w-3 h-3" />
										{city.name}, WA
									</Link>
								))}
							</div>
						</div>
					</div>
				</article>

				{/* SERVICE CALLOUT */}
				<div className="max-w-4xl mx-auto px-6 lg:px-8 py-10">
					<div className="bg-[#2D5A3D]/5 border border-[#2D5A3D]/20 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
						<div>
							<p className="font-black text-[#1F2E2B] mb-1">Ready to start your bathroom remodel?</p>
							<p className="text-gray-600 text-sm">View our full bathroom remodel service — scope, process, warranty, and what to expect in Ridgefield and Clark County.</p>
						</div>
						<Link href="/services/bathroom-remodel" className="inline-flex items-center gap-2 bg-[#2D5A3D] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#1F2E2B] transition-colors whitespace-nowrap shrink-0">
							Bathroom Remodel Service <ArrowRight className="w-4 h-4" />
						</Link>
					</div>
				</div>

				{/* CTA */}
				<section className="py-16 bg-[#FFB800]">
					<div className="max-w-3xl mx-auto px-6 text-center space-y-6">
						<h2 className="text-3xl md:text-4xl font-black text-black uppercase tracking-tighter">
							Get a Real Quote for Your Ridgefield Bathroom
						</h2>
						<p className="text-black/70 text-lg font-medium">
							No national averages. No surprise charges. We walk your home,
							assess your specific situation, and give you a clear number.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Link
								href="/contact"
								className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#1F2E2B] text-white font-black uppercase tracking-widest rounded-xl shadow-xl hover:scale-105 transition-all"
							>
								Get Free Estimate
								<ArrowRight className="w-5 h-5" />
							</Link>
							<Link
								href="tel:+13602169920"
								className="inline-flex items-center justify-center gap-3 px-10 py-5 border-2 border-black/20 text-black font-black uppercase tracking-widest rounded-xl hover:bg-black/10 transition-all"
							>
								<Phone className="w-5 h-5" />
								(360) 216-9920
							</Link>
						</div>
					</div>
				</section>
			</div>
		</>
	);
}
