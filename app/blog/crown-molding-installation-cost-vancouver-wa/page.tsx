import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Crown Molding Cost Vancouver WA | 2026 | Norbilt",
	description:
		"Crown molding installation in Vancouver WA runs $8–$20/LF installed. A typical room: $500–$1,500. Profile types, what drives cost, and coped vs. mitered corners explained.",
	alternates: {
		canonical: "https://www.norbilt.com/blog/crown-molding-installation-cost-vancouver-wa",
	},
	openGraph: {
		title: "Crown Molding Cost Vancouver WA | 2026 | Norbilt",
		description:
			"Crown molding installation runs $8–$20 per linear foot installed in Vancouver WA. A typical 12×14 room: $500–$1,500. 2026 price guide from a licensed Clark County finish carpenter.",
		url: "https://www.norbilt.com/blog/crown-molding-installation-cost-vancouver-wa",
		siteName: "Norbilt",
		type: "article",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630 }],
	},
};

const faqs = [
	{
		q: "How much does crown molding installation cost per linear foot in Vancouver WA?",
		a: "Standard paint-grade crown molding runs $8–$12/LF installed for a 3–4\" profile. Mid-range 4–5\" profiles run $10–$16/LF. Built-up stacked crown runs $20–$35/LF. These are installed costs — material and labor together.",
	},
	{
		q: "How much does a typical room cost for crown molding installation?",
		a: "A standard 12×14 living room has roughly 52 linear feet of crown. At $8–$20/LF, that runs $500–$1,500 for a standard single-piece profile. Built-up crown in the same room runs $1,200–$2,000+. We provide free written estimates based on your actual room dimensions.",
	},
	{
		q: "What's the difference between coped and mitered inside corners?",
		a: "Mitered inside corners (two pieces cut at 45°) look fine initially but open as wood expands and contracts seasonally — a common problem in Clark County's wet-dry climate. Coped corners (one piece cut to follow the profile of the other) stay tight year-round. Norbilt copes all inside corners as standard practice.",
	},
	{
		q: "Does crown molding require a permit in Vancouver WA?",
		a: "No. Crown molding and trim installation is cosmetic finish carpentry and does not require a permit in Vancouver, Camas, or anywhere in Clark County. It is not structural or mechanical work.",
	},
	{
		q: "How long does crown molding installation take?",
		a: "A single standard room (crown, baseboard, and door casing) typically takes one day — ready to paint when we leave. A multi-room scope covering crown molding throughout a main level runs 2–3 days depending on the number of rooms, ceiling complexity, and profile.",
	},
	{
		q: "Can you install crown molding on vaulted or cathedral ceilings?",
		a: "Yes, though vaulted crown requires spring-angle calculations and compound miter cuts — significantly more complex than flat-ceiling installation. We handle vaulted crown; we recommend a walkthrough before quoting since every vault geometry is different.",
	},
];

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
							{ "@type": "ListItem", position: 3, name: "Crown Molding Cost Vancouver WA", item: "https://www.norbilt.com/blog/crown-molding-installation-cost-vancouver-wa" },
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
							Crown Molding Cost in{" "}
							<span className="text-[#FFB800]">Vancouver WA</span>
						</h1>

						<div className="bg-[#2D5A3D]/10 border-l-4 border-[#2D5A3D] rounded-r-2xl p-6 my-6">
							<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-2">Quick Answer</p>
							<p className="text-gray-700 leading-relaxed text-sm">
								Crown molding installation in Vancouver WA typically runs <strong>$8–$20 per linear foot installed</strong>, depending on profile complexity, ceiling height, and room shape. A standard 12×14 room (roughly 52 linear feet) runs <strong>$500–$1,500</strong> for a standard profile. Built-up stacked crown runs $20–$35 per linear foot. These are installed costs — material and labor together. We provide free written estimates based on your specific rooms.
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
										["Standard paint-grade (4–5\")", "$10–$16", "$520–$830"],
										["MDF or craftsman profile (5–6\")", "$14–$20", "$730–$1,040"],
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
							How Linear Footage Adds Up by Room
						</h2>
						<p className="text-gray-700 leading-relaxed">
							Crown molding is priced per linear foot of wall, measured where wall meets ceiling. A standard 12×14 room has four walls totaling 52 linear feet — but rooms in Clark County homes rarely stay that simple. Bump-outs, closet openings, door headers, and additional alcoves all add footage. Here&apos;s how common room types stack up:
						</p>
						<div className="overflow-x-auto">
							<table className="w-full text-sm border-collapse">
								<thead>
									<tr className="bg-[#1F2E2B] text-white">
										<th className="text-left p-4 font-black uppercase text-xs tracking-widest rounded-tl-xl">Room</th>
										<th className="text-left p-4 font-black uppercase text-xs tracking-widest">Approx. Linear Feet</th>
										<th className="text-left p-4 font-black uppercase text-xs tracking-widest rounded-tr-xl">Est. at $8–$20/LF</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-gray-100">
									{[
										["12×14 living room", "52 LF", "$415–$1,040"],
										["14×16 great room", "60 LF", "$480–$1,200"],
										["10×12 bedroom", "44 LF", "$350–$880"],
										["8×10 bedroom", "36 LF", "$290–$720"],
										["Full main level (3 rooms)", "~160 LF", "$1,280–$3,200"],
									].map(([room, lf, cost], i) => (
										<tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F8F6F3]"}>
											<td className="p-4 text-gray-800">{room}</td>
											<td className="p-4 font-bold text-[#1F2E2B]">{lf}</td>
											<td className="p-4 text-gray-600">{cost}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
						<p className="text-xs text-gray-500">Multi-room scopes cost less per linear foot than single-room scopes because setup time is shared. We price the full scope as one project — one written estimate, one visit.</p>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							What Drives Crown Molding Cost
						</h2>
						<div className="space-y-4">
							{[
								{
									factor: "Profile Size and Complexity",
									detail: "Larger profiles have more material cost and require more careful fitting, especially on angles. A 3-inch cove is straightforward; a 6-inch ogee profile is more involved. The jump from 4\" to 6\" can add $4–$6/LF on installed cost.",
								},
								{
									factor: "Ceiling Height",
									detail: "Standard 8–9 ft ceilings are straightforward. Ceilings above 10 ft require taller ladders and more careful work. Vaulted or cathedral ceilings require compound miter cuts and spring angle calculations — significantly more labor. Add 20–40% for ceilings over 10 ft.",
								},
								{
									factor: "Room Shape",
									detail: "Rectangular rooms are the easiest — four cuts, four coped corners. Rooms with bump-outs, angles, and irregular corners add cuts and time. Coffered or tray ceilings multiply the linear footage substantially.",
								},
								{
									factor: "Existing Conditions",
									detail: "Out-of-plumb walls or uneven ceiling lines require scribing and shimming. This is common in older Clark County homes where settling has occurred — especially Hazel Dell, Lake Shore, and older Vancouver neighborhoods. We assess this during the estimate walkthrough.",
								},
								{
									factor: "Stacked vs. Single-Piece",
									detail: "Single-piece crown is faster to install. Stacked crown (two or more profiles combined to create a larger assembly) requires planning the assembly sequence, additional material runs, and more layout time. It produces a more architectural result but costs roughly 2–3× more per foot.",
								},
								{
									factor: "Multi-Room Scope",
									detail: "Installing crown in one room versus a full main level isn't a straight multiplication. A single-room job requires all the same setup, staging, and tool time as a larger scope. Multi-room projects typically cost less per linear foot because overhead is spread across more footage.",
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
							Why Coped Corners Cost More — And Why It Matters
						</h2>
						<p className="text-gray-700 leading-relaxed">
							There are two ways to handle inside corners on crown molding: miter both pieces at 45° and meet them in the middle, or cope one piece to follow the profile of the other.
						</p>
						<p className="text-gray-700 leading-relaxed">
							Miter cuts are faster and look fine when first installed. The problem is seasonal movement: Clark County&apos;s wet winters and dry summers cause wood to expand and contract, and mitered joints open up. The gap at the corner is a visible flaw that requires caulk to hide, and the caulk looks obvious. Most mitered crown in a Clark County home will show open joints within 1–3 years.
						</p>
						<p className="text-gray-700 leading-relaxed">
							Coped joints — where one piece is profile-cut to fit over the face of the other — stay tight regardless of seasonal movement. The fit is mechanical, not dependent on two pieces staying at exactly the right angle. It takes roughly twice as long per inside corner to cope vs. miter, which is reflected in the labor cost. It&apos;s the standard for work that&apos;s meant to last.
						</p>
						<p className="text-gray-700 leading-relaxed">
							Norbilt copes all inside corners as standard practice. If you&apos;ve received a quote that specifies mitered corners, that&apos;s worth asking about — especially for rooms with high humidity swings like kitchens, bathrooms, or main-level living areas.
						</p>
					</section>

					<section className="space-y-4">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Crown Molding by Clark County Neighborhood
						</h2>
						<p className="text-gray-700 leading-relaxed">
							Vancouver and Clark County have a wide range of housing stock, and the right crown molding scope varies considerably by home era and neighborhood:
						</p>
						<div className="space-y-3">
							{[
								{
									area: "Camas (Prune Hill, Lacamas Shores, Grass Valley)",
									note: "Many 1990s–2010s homes were built without any crown molding at all. A 3–4\" paint-grade profile through the main level is the most requested scope. High finish expectations — homeowners here typically want a profile that looks intentional, not builder-grade.",
								},
								{
									area: "Vancouver (Cascade Park, Fishers Landing, Mill Plain)",
									note: "Newer builds from 2000–2015 often have minimal trim packages. Crown molding plus baseboard upgrades are frequently done together. Standard paint-grade is the norm. Some homes in this area have 9-ft ceilings — a slight added cost over 8-ft.",
								},
								{
									area: "Felida, Brush Prairie, Salmon Creek",
									note: "Mix of custom homes and builder developments. Custom homes in Felida sometimes have elaborate stacked crown already; neighboring tract homes may have no crown at all. We assess the existing condition during the walkthrough.",
								},
								{
									area: "Hazel Dell, Lake Shore, Five Corners",
									note: "Older housing stock (1950s–1980s). Walls and ceilings may have more variation — out-of-square rooms and settled walls are common. Scribing is more likely, which adds some labor. Standard 3\" profiles are typical here.",
								},
							].map(({ area, note }) => (
								<div key={area} className="p-5 bg-[#F8F6F3] rounded-2xl">
									<p className="font-black text-[#1F2E2B] text-sm uppercase tracking-wide mb-1">{area}</p>
									<p className="text-gray-600 text-sm leading-relaxed">{note}</p>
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
							Want to understand the full installation process?{" "}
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
						<p className="text-[#1F2E2B]/60 text-sm font-medium">
							WA Lic. NORBI**741CS · Serving Vancouver, Camas & Clark County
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
