import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Crown Molding Installation Cost in Vancouver WA | 2026 Guide | Norbilt",
	description:
		"What does crown molding installation cost in Vancouver WA? Per-linear-foot prices, room estimates, and what affects the final price. From a licensed Clark County finish carpenter.",
	alternates: {
		canonical: "https://www.norbilt.com/blog/crown-molding-installation-cost-vancouver-wa",
	},
	openGraph: {
		title: "Crown Molding Installation Cost in Vancouver WA | Norbilt",
		description:
			"Crown molding cost guide for Vancouver WA — per-linear-foot rates, room estimates, and factors that affect pricing.",
		url: "https://www.norbilt.com/blog/crown-molding-installation-cost-vancouver-wa",
		siteName: "Norbilt",
		type: "article",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630 }],
	},
};

export default function CrownMoldingCostPage() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BlogPosting",
						headline: "Crown Molding Installation Cost in Vancouver WA — 2026 Price Guide",
						author: { "@id": "https://www.norbilt.com/#founder" },
						publisher: { "@id": "https://www.norbilt.com/#organization" },
						datePublished: "2026-12-01",
						dateModified: "2026-12-01",
						description:
							"Per-linear-foot pricing and room estimates for crown molding installation in Vancouver WA, from a licensed finish carpenter.",
						mainEntityOfPage: "https://www.norbilt.com/blog/crown-molding-installation-cost-vancouver-wa",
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
							{ "@type": "ListItem", position: 3, name: "Crown Molding Installation Cost in Vancouver WA", item: "https://www.norbilt.com/blog/crown-molding-installation-cost-vancouver-wa" },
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
							Crown Molding Cost in{" "}
							<span className="text-[#FFB800]">Vancouver WA</span>
						</h1>

						<div className="bg-[#2D5A3D]/10 border-l-4 border-[#2D5A3D] rounded-r-2xl p-6 my-6">
							<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-2">Quick Answer</p>
							<p className="text-gray-700 leading-relaxed text-sm">
								Crown molding installation in Vancouver WA typically runs $8–$18 per linear foot installed, depending on profile complexity, ceiling height, and room shape. A standard 12×14 living room (roughly 52 linear feet) runs $450–$950. Built-up stacked crown runs $20–$35 per linear foot. These are installed costs — material and labor together. We provide free written estimates based on your specific rooms.
							</p>
						</div>

						<p className="text-xl text-white/70 leading-relaxed max-w-2xl border-l-4 border-[#FFB800] pl-6">
							By Andrey · WA Licensed Finish Carpenter · Norbilt
						</p>
					</div>
				</section>

				<article className="max-w-4xl mx-auto px-6 lg:px-8 py-16 space-y-12">

					<section className="space-y-6">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Price by Profile Type
						</h2>
						<div className="overflow-x-auto">
							<table className="w-full text-sm border-collapse">
								<thead>
									<tr className="bg-[#1F2E2B] text-white">
										<th className="text-left p-4 font-black uppercase text-xs tracking-widest rounded-tl-xl">Profile Type</th>
										<th className="text-left p-4 font-black uppercase text-xs tracking-widest">Per Lin. Ft.</th>
										<th className="text-left p-4 font-black uppercase text-xs tracking-widest rounded-tr-xl">12×14 Room (est.)</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-gray-100">
									{[
										["Standard paint-grade (3–4\")", "$8–$12", "$415–$625"],
										["Standard paint-grade (4–5\")", "$10–$15", "$520–$780"],
										["MDF or craftsman profile (5–6\")", "$12–$18", "$625–$935"],
										["Built-up / stacked crown", "$20–$35", "$1,040–$1,820"],
										["Coffered ceiling details", "$25–$45 per bay", "Varies by design"],
									].map(([profile, rate, room], i) => (
										<tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F8F6F3]"}>
											<td className="p-4 text-gray-800">{profile}</td>
											<td className="p-4 font-bold text-[#1F2E2B]">{rate}</td>
											<td className="p-4 text-gray-600">{room}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
						<p className="text-xs text-gray-500">Estimates based on standard 8–9 ft flat ceilings in Clark County. Vaulted ceilings and complex room shapes increase labor. These are typical ranges — your actual estimate may vary. We provide free written estimates for exact pricing.</p>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							What Affects Crown Molding Cost
						</h2>
						<div className="space-y-4">
							{[
								{
									factor: "Profile Size and Complexity",
									detail: "Larger profiles have more material cost and require more careful fitting, especially on angles. A 3-inch cove is straightforward; a 6-inch ogee profile is more involved.",
								},
								{
									factor: "Ceiling Height",
									detail: "Standard 8–9 ft ceilings are straightforward. Ceilings above 10 ft require taller ladders and more careful work. Vaulted or cathedral ceilings require compound miter cuts and spring angle calculations — significantly more labor.",
								},
								{
									factor: "Room Shape",
									detail: "Rectangular rooms are the easiest — four cuts, four coped corners. Rooms with bump-outs, angles, and irregular corners add cuts and time. Coffered or tray ceilings multiply the linear footage.",
								},
								{
									factor: "Existing Conditions",
									detail: "Out-of-plumb walls or uneven ceiling lines require scribing and shimming. This is common in older Clark County homes where settling has occurred. We assess this during the estimate walkthrough.",
								},
								{
									factor: "Stacked vs. Single-Piece",
									detail: "Single-piece crown is faster to install. Stacked crown (two or more profiles combined) requires planning the assembly sequence, additional material, and more layout time — hence the higher price per foot.",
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
							Why Coped Corners Cost More — And Why It's Worth It
						</h2>
						<p className="text-gray-700 leading-relaxed">
							There are two ways to handle inside corners on crown molding: miter both pieces at 45° and meet them in the middle, or cope one piece to follow the profile of the other.
						</p>
						<p className="text-gray-700 leading-relaxed">
							Miter cuts are faster and look fine when first installed. The problem is seasonal movement: Clark County's wet-dry cycle causes wood to expand and contract, and mitered joints open up — sometimes within the first year, almost always within two or three. The gap at the corner is a visible flaw that requires caulk to hide, and the caulk looks obvious.
						</p>
						<p className="text-gray-700 leading-relaxed">
							Coped joints — where one piece is profile-cut to fit over the face of the other — stay tight regardless of seasonal movement. The fit is mechanical, not dependent on two pieces staying at exactly the right angle. It takes roughly twice as long per inside corner to cope vs. miter, which is reflected in the labor cost. But it's the standard for work that's meant to last.
						</p>
						<p className="text-gray-700 leading-relaxed">
							Norbilt copes all inside corners as standard practice. If you've received an estimate that doesn't specify coped corners, it's worth asking.
						</p>
					</section>

					<div className="p-6 bg-[#1F2E2B] rounded-2xl">
						<p className="text-sm text-[#A7C4B5]">
							Want to understand the full crown molding installation process?{" "}
							<Link href="/services/crown-molding" className="text-[#FFB800] font-bold hover:text-white">See our crown molding service page</Link>{" "}
							or the broader{" "}
							<Link href="/services/finish-carpentry" className="text-[#FFB800] font-bold hover:text-white">finish carpentry page</Link>{" "}
							for trim package pricing.
						</p>
					</div>

					{/* CTA */}
					<div className="bg-[#FFB800] rounded-3xl p-10 text-center space-y-6">
						<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Get a Written Crown Molding Estimate
						</h2>
						<p className="text-[#1F2E2B]/80 font-medium">
							We measure your rooms, give you a flat-rate written estimate, and install with coped corners — ready to paint when we leave.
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
