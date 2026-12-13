import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, AlertTriangle } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Deck Repair vs. Replacement in Clark County WA | Norbilt",
	description:
		"Should you repair or replace your deck in Clark County? Learn how to tell when repair is the smarter investment and when replacement is unavoidable.",
	alternates: {
		canonical: "https://www.norbilt.com/blog/deck-repair-vs-replacement-clark-county-wa",
	},
	openGraph: {
		title: "Deck Repair vs. Replacement in Clark County WA | Norbilt",
		description:
			"How to tell when deck repair is enough vs. when you need a full replacement. Practical guide from a licensed Clark County contractor.",
		url: "https://www.norbilt.com/blog/deck-repair-vs-replacement-clark-county-wa",
		siteName: "Norbilt",
		type: "article",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630 }],
	},
};

export default function DeckRepairVsReplacement() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BlogPosting",
						headline: "Deck Repair vs. Replacement in Clark County WA: How to Tell the Difference",
						author: { "@id": "https://www.norbilt.com/#founder" },
						publisher: { "@id": "https://www.norbilt.com/#organization" },
						datePublished: "2026-12-01",
						dateModified: "2026-12-01",
						description:
							"How to decide whether to repair or replace a deck in Clark County, WA — based on structural assessment, rot extent, and cost comparison.",
						mainEntityOfPage: "https://www.norbilt.com/blog/deck-repair-vs-replacement-clark-county-wa",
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
							{ "@type": "ListItem", position: 3, name: "Deck Repair vs. Replacement", item: "https://www.norbilt.com/blog/deck-repair-vs-replacement-clark-county-wa" },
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
								Deck Guide
							</span>
							<span className="text-white/50 text-xs font-medium">December 2026</span>
						</div>
						<h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter uppercase">
							Deck Repair vs. Replacement in{" "}
							<span className="text-[#FFB800]">Clark County WA</span>
						</h1>

						<div className="bg-[#2D5A3D]/10 border-l-4 border-[#2D5A3D] rounded-r-2xl p-6 my-6">
							<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-2">Quick Answer</p>
							<p className="text-gray-700 leading-relaxed text-sm">
								Repair your deck when the structure — posts, beams, joists, and ledger — is sound and damage is limited to decking boards, railings, or a few localized areas. Replace when structural members are rotted throughout, the ledger is compromised, or repair cost exceeds 60–70% of replacement cost. Clark County's wet climate means most wood decks need some repair after 10–15 years; whether that repair is minor or major depends on how the deck was originally built and maintained.
							</p>
						</div>

						<p className="text-xl text-white/70 leading-relaxed max-w-2xl border-l-4 border-[#FFB800] pl-6">
							By Andrey · WA Licensed General Contractor · Norbilt
						</p>
					</div>
				</section>

				{/* CONTENT */}
				<article className="max-w-4xl mx-auto px-6 lg:px-8 py-16 space-y-12">

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Why Clark County Decks Deteriorate Faster
						</h2>
						<p className="text-gray-700 leading-relaxed">
							Vancouver averages roughly 40 inches of rain a year — and totals climb as you head north and east, with Salmon Creek and Battle Ground seeing noticeably more. Most of it falls in long, low-intensity wet seasons. That moisture pattern is particularly hard on wood decks: wood gets wet, can't dry out between rain events, stays damp for weeks at a time, and fungal decay takes hold.
						</p>
						<p className="text-gray-700 leading-relaxed">
							Builder-grade decks in Clark County often have additional risk factors: posts set directly in soil without proper footing isolation, missing post caps that allow water to pool on post tops, inadequate ledger flashing that lets water migrate into the house framing, and horizontal boards without enough gap for drainage.
						</p>
						<p className="text-gray-700 leading-relaxed">
							The result: decks in this climate need meaningful attention after 10–15 years, and some need it sooner. The question isn't whether you'll need to do something — it's what level of intervention is warranted.
						</p>
					</section>

					<section className="space-y-6">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							The Two-Part Test: Surface vs. Structure
						</h2>
						<p className="text-gray-700 leading-relaxed">
							The key to the repair vs. replace decision is separating surface condition from structural condition. These are two different assessments, and confusing them leads to bad decisions in both directions — homeowners who replace a structurally sound deck because it looks bad, and homeowners who repair the surface on a structurally failed deck.
						</p>

						<div className="grid md:grid-cols-2 gap-6">
							<div className="p-6 bg-[#F8F6F3] rounded-2xl border border-gray-100">
								<h3 className="font-black text-[#1F2E2B] uppercase tracking-wide text-sm mb-4">Surface Condition</h3>
								<p className="text-gray-600 text-sm leading-relaxed mb-4">What you see and walk on. Decking boards, railings, stair treads, and cosmetic elements.</p>
								<ul className="space-y-2">
									{[
										"Weathered or gray boards — cosmetic, easy repair",
										"Soft or rotted individual boards — replace those boards",
										"Loose railings — usually hardware repair",
										"Peeling or flaking finish — refinish/stain",
									].map((item) => (
										<li key={item} className="flex items-start gap-2 text-xs text-gray-600">
											<CheckCircle2 className="w-4 h-4 text-[#2D5A3D] shrink-0 mt-0.5" />
											{item}
										</li>
									))}
								</ul>
							</div>

							<div className="p-6 bg-[#F8F6F3] rounded-2xl border border-gray-100">
								<h3 className="font-black text-[#1F2E2B] uppercase tracking-wide text-sm mb-4">Structural Condition</h3>
								<p className="text-gray-600 text-sm leading-relaxed mb-4">What holds the deck up. Posts, beams, joists, ledger, and footings.</p>
								<ul className="space-y-2">
									{[
										"Post base rot — often a replacement decision",
										"Beam or joist rot — sistering or replacement",
										"Ledger separation or rot — critical repair or replace",
										"Multiple failed footings — typically replace",
									].map((item) => (
										<li key={item} className="flex items-start gap-2 text-xs text-gray-600">
											<AlertTriangle className="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" />
											{item}
										</li>
									))}
								</ul>
							</div>
						</div>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							How to Do the Assessment Yourself
						</h2>
						<p className="text-gray-700 leading-relaxed">
							You don't need a contractor to do a first-pass assessment. Here's the process:
						</p>
						<ol className="space-y-4 list-none">
							{[
								{
									number: "1",
									title: "Screwdriver test on every post base",
									desc: "Press the tip of a standard screwdriver firmly into the base of each post, as close to the footing as you can reach. If the tip sinks in without significant resistance, that post has rot. Sound wood requires real force to penetrate.",
								},
								{
									number: "2",
									title: "Walk the structure for movement",
									desc: "Walk to the edges and corners of the deck while paying attention to flex or bounce. Some movement is normal in longer spans; excessive bounce suggests compromised joists or posts.",
								},
								{
									number: "3",
									title: "Inspect the ledger from inside (if accessible)",
									desc: "If you can access the band joist area from inside a basement or crawl space, look for staining, moisture, or softness where the ledger attaches to the house. This is the highest-risk failure point.",
								},
								{
									number: "4",
									title: "Check post caps and hardware",
									desc: "Look at the top of each post. Missing post caps mean water has been pooling on the end grain — a leading cause of post deterioration that's often missed until the post is significantly rotted.",
								},
							].map(({ number, title, desc }) => (
								<li key={number} className="flex gap-5">
									<span className="text-3xl font-black text-[#FFB800]/30 leading-none shrink-0">{number}</span>
									<div>
										<p className="font-black text-[#1F2E2B] text-sm uppercase tracking-wide mb-1">{title}</p>
										<p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
									</div>
								</li>
							))}
						</ol>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							When Repair Is the Right Call
						</h2>
						<ul className="space-y-3">
							{[
								"Structure is sound (all posts, beams, and joists pass the screwdriver test)",
								"Rot is limited to individual boards, one or two posts, or a railing section",
								"Ledger is intact and properly flashed",
								"Footings are stable (no heaving or significant movement)",
								"Repair cost is under 50–60% of replacement cost",
							].map((item) => (
								<li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
									<CheckCircle2 className="w-5 h-5 text-[#2D5A3D] shrink-0 mt-0.5" />
									{item}
								</li>
							))}
						</ul>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							When Replacement Makes More Sense
						</h2>
						<ul className="space-y-3">
							{[
								"Multiple structural members (posts, beams, joists) have significant rot",
								"The ledger is rotted or was never properly flashed",
								"More than 40–50% of decking boards need replacement",
								"The original deck was built with ground-contact posts in inadequate footings",
								"Repair estimate approaches or exceeds 65% of a full replacement estimate",
								"The deck layout or size no longer suits your needs",
							].map((item) => (
								<li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
									<AlertTriangle className="w-5 h-5 text-[#FFB800] shrink-0 mt-0.5" />
									{item}
								</li>
							))}
						</ul>
					</section>

					<div className="p-6 bg-[#1F2E2B] rounded-2xl">
						<p className="text-sm text-[#A7C4B5] mb-4">
							Related: if you've found rot in your deck framing, there may be related dry rot in adjacent trim or siding. See our{" "}
							<Link href="/services/dry-rot-repair" className="text-[#FFB800] font-bold hover:text-white">dry rot repair service page</Link> and{" "}
							<Link href="/blog/dry-rot-repair-signs-pacific-northwest-homes" className="text-[#FFB800] font-bold hover:text-white">guide to dry rot signs in Pacific Northwest homes</Link>.
						</p>
					</div>

					{/* CTA */}
					<div className="bg-[#FFB800] rounded-3xl p-10 text-center space-y-6">
						<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Not Sure? Get a Written Assessment.
						</h2>
						<p className="text-[#1F2E2B]/80 font-medium">
							We walk your deck, probe every post, and give you a written honest repair vs. replace recommendation — free, no obligation.
						</p>
						<Link
							href="/contact"
							className="inline-flex items-center gap-3 px-10 py-5 bg-[#1F2E2B] text-[#FFB800] font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl"
						>
							Get Free Deck Assessment <ArrowRight className="w-5 h-5" />
						</Link>
					</div>

				</article>
			</div>
		</>
	);
}
