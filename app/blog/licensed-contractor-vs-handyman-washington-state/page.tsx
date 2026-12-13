import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone, XCircle } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Licensed Contractor vs Handyman in Washington State | Norbilt",
	description:
		"What's the difference between a licensed contractor and a handyman in WA state? Learn when the law requires a license and how to protect yourself hiring for home repairs.",
	alternates: {
		canonical: "https://www.norbilt.com/blog/licensed-contractor-vs-handyman-washington-state",
	},
	openGraph: {
		title: "Licensed Contractor vs Handyman in Washington State | Norbilt",
		description:
			"Know the difference before you hire. Washington State law, licensing requirements, and how to protect your home investment.",
		url: "https://www.norbilt.com/blog/licensed-contractor-vs-handyman-washington-state",
		siteName: "Norbilt",
		type: "article",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630 }],
	},
};

export default function ContractorVsHandyman() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BlogPosting",
						headline: "Licensed Contractor vs. Handyman in Washington State: What You Need to Know",
						author: { "@id": "https://www.norbilt.com/#founder" },
						publisher: { "@id": "https://www.norbilt.com/#organization" },
						datePublished: "2026-04-06",
						dateModified: "2026-04-06",
						description:
							"The difference between licensed contractors and handymen in WA state, and when the law requires a license.",
						mainEntityOfPage: "https://www.norbilt.com/blog/licensed-contractor-vs-handyman-washington-state",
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
						{ "@type": "ListItem", position: 3, name: "Licensed Contractor vs. Handyman in Washington State", item: "https://www.norbilt.com/blog/licensed-contractor-vs-handyman-washington-state" },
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
								Hiring Guide
							</span>
							<span className="text-white/50 text-xs font-medium">Updated April 2026</span>
						</div>
						<h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter uppercase">
							Licensed Contractor vs. Handyman in{" "}
							<span className="text-[#FFB800]">Washington State</span>
						</h1>
				<div className="bg-[#2D5A3D]/10 border-l-4 border-[#2D5A3D] rounded-r-2xl p-6 my-6">
					<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-2">Quick Answer</p>
					<p className="text-gray-700 leading-relaxed text-sm">In Washington State, contractor registration is required for <strong>all</strong> paid construction and repair work under RCW 18.27 — there is no dollar threshold below which an unlicensed handyman can legally perform paid work. This is a common misconception: the "$500 threshold" is Oregon&apos;s law, not Washington&apos;s. Hiring an unlicensed worker in WA can void homeowner&apos;s insurance claims, create disclosure issues at resale, and leave you without recourse if something goes wrong. A licensed contractor in Washington must be registered with the Department of Labor & Industries (verify at contractors.lni.wa.gov) and carry liability insurance. When to hire a licensed contractor: any paid construction, repair, or remodeling work. Norbilt is a registered Washington State contractor serving all of Clark County.</p>
				</div>
						<p className="text-xl text-white/70 leading-relaxed max-w-2xl border-l-4 border-[#FFB800] pl-6">
							What the law says, what each can legally do, and how to protect
							yourself when hiring for home repairs in Clark County.
						</p>
						<div className="flex items-center gap-2 text-[#A7C4B5] text-sm">
							<MapPin className="w-4 h-4" />
							Clark County, WA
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
							<p className="font-black text-[#1F2E2B] text-lg leading-relaxed">In Washington State, <strong>all paid construction and repair work</strong> requires a registered contractor under RCW 18.27 — there is no dollar threshold exemption. The &ldquo;$500 handyman rule&rdquo; is Oregon law. In Washington, the law applies to any compensation for construction or repair work, regardless of amount.</p>
						</div>

												{/* INTRO */}
						<div className="space-y-6 text-gray-700 text-lg leading-relaxed">
							<p>
								When something breaks or needs upgrading in your Vancouver home,
								the first instinct is often to search for the cheapest option.
								That usually leads to the question: should I hire a handyman or
								a licensed contractor? In Washington State, that decision isn't
								just about price — it's about what's legal, what's protected,
								and what happens if something goes wrong.
							</p>
							<p>
								Here's what every Clark County homeowner should know before
								hiring anyone to work on their home.
							</p>
						</div>

						{/* WA LAW */}
						<div className="bg-[#F8F6F3] rounded-3xl p-8 border border-gray-100">
							<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tighter mb-6">
								What Washington State Law Actually Says
							</h2>
							<div className="space-y-4 text-gray-700 leading-relaxed">
								<p>
									In Washington State, RCW 18.27 requires contractor registration for all paid construction, repair, or improvement work on a residential property. This is not a dollar threshold rule — there is no minimum job size below which unlicensed paid work is legal. The exemptions in RCW 18.27 cover homeowners doing their own work and certain agricultural structures, but not unlicensed contractors performing paid work at any price.
								</p>
								<div className="bg-white rounded-2xl p-6 border border-gray-200">
									<p className="font-black text-[#1F2E2B] mb-2">Common Misconception: The "$500 Rule"</p>
									<p className="text-gray-600 text-sm">
										The &ldquo;$500 handyman threshold&rdquo; is Oregon law (ORS 701.010) — not Washington&apos;s. In Oregon, unlicensed handymen can perform work under $500 without a license. In Washington, there is no equivalent exemption. Any paid construction or repair work in Washington requires contractor registration under RCW 18.27, regardless of the job size or price.
									</p>
								</div>
							</div>
						</div>

						{/* COMPARISON */}
						<div className="space-y-6">
							<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tighter">
								Side-by-Side Comparison
							</h2>
							<div className="grid sm:grid-cols-2 gap-4">
								<div className="bg-[#1F2E2B] rounded-2xl p-6 space-y-4">
									<p className="font-black text-[#FFB800] uppercase tracking-widest text-sm">Licensed Contractor</p>
									{[
										"Registered with WA Dept. of L&I",
										"Carries general liability insurance",
										"Required to be bonded",
										"Work meets state building code",
										"Accountable if something goes wrong",
										"Can pull permits when required",
										"Work is documented and inspectable",
									].map((item) => (
										<div key={item} className="flex gap-3 items-start">
											<CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" />
											<span className="text-[#A7C4B5] text-sm">{item}</span>
										</div>
									))}
								</div>
								<div className="bg-[#F8F6F3] rounded-2xl p-6 space-y-4">
									<p className="font-black text-[#1F2E2B] uppercase tracking-widest text-sm">Unlicensed Handyman</p>
									{[
										"Registration required for all paid work (no threshold)",
										"Usually no liability insurance",
										"No bond — no recourse if damaged",
										"No code compliance requirement",
										"Limited legal accountability",
										"Cannot pull permits",
										"Work may not pass future inspection",
									].map((item) => (
										<div key={item} className="flex gap-3 items-start">
											<XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
											<span className="text-gray-600 text-sm">{item}</span>
										</div>
									))}
								</div>
							</div>
						</div>

						{/* WHY IT MATTERS */}
						<div className="space-y-6">
							<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tighter">
								Why It Matters for Your Home
							</h2>
							<div className="space-y-5">
								{[
									{
										title: "Home Insurance",
										body: "If unlicensed work causes damage — a flood from a bad plumbing fix, a fire from improper wiring — your homeowner's insurance may deny the claim. Insurers routinely ask whether work was performed by a licensed contractor.",
									},
									{
										title: "Resale Value",
										body: "When you sell your home in Vancouver or Clark County, inspectors and buyers' agents will ask about permits and contractor licensing for major work. Unpermitted or unlicensed work can delay or kill a sale.",
									},
									{
										title: "Liability",
										body: "If an unlicensed worker is injured on your property, you may be liable. A licensed contractor registered with WA L&I carries liability insurance, which protects you.",
									},
									{
										title: "Quality of Work",
										body: "Licensing doesn't guarantee quality, but it does mean the contractor has passed Washington State's registration requirements and has skin in the game. An unlicensed handyman has nothing at stake if the work fails.",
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

						{/* WHEN TO USE EACH */}
						<div className="bg-[#1F2E2B] rounded-3xl p-8 space-y-6">
							<h2 className="text-2xl font-black text-white uppercase tracking-tighter">
								When It&apos;s Fine to Use a Handyman
							</h2>
							<p className="text-[#A7C4B5] leading-relaxed">
								In Washington State, any paid construction or repair work requires a registered contractor. For truly minor tasks — hanging a picture frame, assembling flat-pack furniture, tasks that don&apos;t involve construction or repair — an unlicensed helper is fine. For anything that qualifies as construction, repair, or improvement work, Washington law requires a registered contractor regardless of price.
							</p>
							<p className="text-[#A7C4B5] leading-relaxed">
								At Norbilt, we handle both categories. We are a licensed
								Washington General Contractor, which means we can legally
								take on jobs of any size — and we bring that same
								accountability to every job, regardless of scope.
							</p>
						</div>

						{/* QUESTIONS TO ASK */}
						<div className="space-y-4">
							<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tighter">
								Questions to Ask Before You Hire Anyone
							</h2>
							<ul className="space-y-3">
								{[
									"Are you registered with the Washington Department of Labor & Industries?",
									"Can I see your contractor registration number?",
									"Do you carry general liability and workers' comp insurance?",
									"Will this job require a permit, and will you pull it?",
									"Do you provide a written estimate before starting?",
									"What's your process if something goes wrong?",
								].map((q) => (
									<li key={q} className="flex gap-3 text-gray-700">
										<CheckCircle2 className="w-5 h-5 text-[#2D5A3D] shrink-0 mt-0.5" />
										{q}
									</li>
								))}
							</ul>
						</div>

						{/* SERVICE LINK */}
						<div className="bg-[#2D5A3D]/5 border border-[#2D5A3D]/20 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
							<div>
								<p className="font-black text-[#1F2E2B] mb-1">Need a licensed contractor in Clark County?</p>
								<p className="text-gray-600 text-sm">Norbilt is a licensed WA General Contractor. We handle jobs of any size — free estimates.</p>
							</div>
							<Link
								href="/locations/vancouver/handyman"
								className="inline-flex items-center gap-2 bg-[#2D5A3D] text-white px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest whitespace-nowrap hover:bg-[#1F2E2B] transition-colors"
							>
								View Service <ArrowRight className="w-4 h-4" />
							</Link>
						</div>

												{/* NEARBY AREAS */}
						<div className="bg-[#F8F6F3] rounded-2xl p-6">
							<p className="text-sm font-black text-[#2D5A3D] uppercase tracking-widest mb-3">
								Licensed Contractor Services In
							</p>
							<div className="flex flex-wrap gap-2">
								{[
									{ name: "Vancouver", slug: "vancouver" },
									{ name: "Camas", slug: "camas" },
									{ name: "Battle Ground", slug: "battle-ground" },
									{ name: "Ridgefield", slug: "ridgefield" },
									{ name: "Washougal", slug: "washougal" },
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
						{/* REMODELING INTERNAL LINK */}
						<div className="bg-[#1F2E2B] rounded-2xl p-8 text-center">
							<p className="text-[#FFB800] text-xs font-black uppercase tracking-widest mb-3">Norbilt · Home Remodeling Contractor</p>
							<h3 className="text-xl font-black text-white mb-3">Looking for a Licensed Remodeling Contractor?</h3>
							<p className="text-white/60 text-sm mb-5 max-w-md mx-auto">Norbilt is a registered Washington State contractor and handles kitchen & bath remodels, finish carpentry, flooring, and full home renovations across Clark County.</p>
							<div className="flex flex-wrap justify-center gap-3">
								<Link href="/remodeling" className="inline-flex items-center gap-2 bg-[#FFB800] text-black px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all">See Our Remodeling Services</Link>
								<Link href="/estimate" className="inline-flex items-center gap-2 border border-white/20 text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-colors">Get Free Estimate</Link>
							</div>
						</div>

						{/* SOURCES */}
						<div className="bg-[#F8F6F3] rounded-2xl p-6 border border-gray-100">
							<p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Sources &amp; Official Resources</p>
							<ul className="space-y-2 text-sm text-gray-600">
								<li>
									<a href="https://secure.lni.wa.gov/verify/" target="_blank" rel="noopener noreferrer" className="text-[#2D5A3D] font-bold hover:underline">WA Dept. of Labor &amp; Industries — Contractor Verification</a>
									{" — look up any contractor's license, bond, and insurance status before hiring."}
								</li>
								<li>
									<a href="https://lni.wa.gov/licensing-permits/contractors/" target="_blank" rel="noopener noreferrer" className="text-[#2D5A3D] font-bold hover:underline">WA L&amp;I — General Contractor Licensing Requirements</a>
									{" — official requirements for registration, bonding, and insurance in Washington State."}
								</li>
								<li>
									<a href="https://www.clark.wa.gov/community-development/permits" target="_blank" rel="noopener noreferrer" className="text-[#2D5A3D] font-bold hover:underline">Clark County Community Development — Building Permits</a>
									{" — permit requirements and fee schedules for projects in Clark County WA."}
								</li>
							</ul>
						</div>
					</div>
				</article>

				{/* CTA */}
				<section className="py-16 bg-[#FFB800]">
					<div className="max-w-3xl mx-auto px-6 text-center space-y-6">
						<h2 className="text-3xl md:text-4xl font-black text-black uppercase tracking-tighter">
							Work With a Licensed Clark County Contractor
						</h2>
						<p className="text-black/70 text-lg font-medium">
							Norbilt is a registered Washington State general contractor —
							licensed and insured. Free estimates for any job,
							any size.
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
