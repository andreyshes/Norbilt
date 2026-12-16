import Image from "next/image";
import Link from "next/link";
import {
	Home,
	CheckCircle2,
	ArrowRight,
	Shield,
	Ruler,
	Hammer,
	Layers,
	Zap,
	ShieldCheck,
	Phone,
	Droplets,
} from "lucide-react";

import SectionHeader from "@/app/components/SectionHeader";

const faqs = [
	{
		q: "How much does flooring installation cost in Vancouver WA?",
		a: "Based on 2026 Clark County rates: LVP installation runs $4.75–$7 per sq ft installed, engineered hardwood $7–$10, tile $9.25–$14, laminate $3.50–$6, and subfloor repair $230–$800+ depending on damage area. We provide a free written estimate before any work starts.",
	},
	{
		q: "Can you repair a section of flooring without replacing the whole floor?",
		a: "Yes — for most LVP, laminate, and hardwood floors we can replace damaged planks or sections. The key factor is whether matching material is still available. We advise on the best approach during the free estimate.",
	},
	{
		q: "Do you handle subfloor repairs?",
		a: "Yes. Soft spots, squeaks, and water-damaged subfloor are common in Clark County homes. We assess and repair before installing new flooring — skipping this step leads to floor failure, so we always check.",
	},
	{
		q: "What's the most popular flooring for Clark County homes?",
		a: "LVP (luxury vinyl plank) is the most requested — it handles Clark County humidity well, is waterproof, and installs over most existing subfloors. For kitchens and baths we often recommend tile. We'll walk through the best option for your specific room and budget.",
	},
	{
		q: "How long does flooring installation take?",
		a: "A single room takes 1 day. A full main floor takes 2–3 days. Large multi-room projects or those with subfloor work take 3–5 days. We confirm the exact timeline during your free estimate.",
	},
	{
		q: "Is your flooring work covered by a warranty?",
		a: "Yes. All Norbilt flooring installs are backed by a written flat-rate estimate. If planks lift, tiles crack at grout lines, or any installation issue arises, we return and fix it at no charge within the warranty period.",
	},
	{
		q: "Who installs LVP flooring in Vancouver, WA?",
		a: "Norbilt installs LVP flooring throughout Vancouver, WA and Clark County. Owner Andrey Shestopal handles flooring installs as a licensed Washington contractor (WA Lic. NORBI**741CS). We install floating LVP, glue-down LVP, and can coordinate subfloor prep before any install. Free written estimate for all Vancouver and Clark County flooring projects.",
	},
	{
		q: "Do you install flooring I already bought?",
		a: "Yes. Norbilt installs owner-supplied flooring throughout Clark County. Bring your own LVP, hardwood, or tile and we provide labor and prep. We do ask to review the material before scheduling to confirm it's the right product for your subfloor type — some floating products aren't appropriate for concrete slabs, and we'll flag that at the estimate.",
	},
	{
		q: "Do you moisture-test concrete before installing LVP?",
		a: "Yes. For any LVP installation over a concrete slab, Norbilt performs a moisture assessment before install. High slab moisture causes adhesive failure on glue-down products and can trap moisture under floating floors, leading to mold and planks that cup or buckle. We use a calcium chloride or pin-type moisture meter and disclose the reading in the estimate. If moisture is above spec, we recommend a mitigation product before we lay flooring.",
	},
];

export default function FlooringPage() {
	const services = [
		{
			title: "Plank & Tile Restoration",
			desc: "Replacing individual damaged LVP, laminate, or hardwood planks and securing loose flooring to restore a seamless surface.",
			icon: Hammer,
		},
		{
			title: "Tile & Grout Specialist",
			desc: "Repairing cracked tiles and refreshing compromised grout lines for a durable, water-tight finish.",
			icon: Zap,
		},
		{
			title: "Transitions & Thresholds",
			desc: "Professional installation of T-mouldings and reducers to ensure safe, polished transitions between rooms.",
			icon: Ruler,
		},
		{
			title: "Subfloor & Squeak Repair",
			desc: "Eliminating floor noise at the source by securing subfloors and addressing joist movement.",
			icon: Home,
		},
		{
			title: "Moisture Mitigation",
			desc: "Identifying and repairing areas affected by minor leaks before they compromise your entire floor system.",
			icon: Droplets,
		},
		{
			title: "Trim & Baseboard Finish",
			desc: "Completing every floor repair with new baseboards or shoe moulding for a cohesive, professional look.",
			icon: Shield,
		},
	];

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BreadcrumbList",
						"itemListElement": [
							{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.norbilt.com" },
							{ "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.norbilt.com/services" },
							{ "@type": "ListItem", "position": 3, "name": "Flooring Installation", "item": "https://www.norbilt.com/services/flooring" }
						]
					}),
				}}
			/>

			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@graph": [
							{
								"@type": "Service",
								"name": "Flooring Installation in Vancouver WA",
								"provider": { "@id": "https://www.norbilt.com/#business" },
								"areaServed": "Clark County, WA",
								"description": "LVP, hardwood, and tile flooring installation, transitions, baseboard renail, and minor repairs throughout Clark County WA. Single-room updates to full main-floor installs.",
								"serviceType": "Flooring Installation",
								"url": "https://www.norbilt.com/services/flooring",
							},
							{
								"@type": "FAQPage",
								mainEntity: faqs.map((f) => ({
									"@type": "Question",
									name: f.q,
									acceptedAnswer: { "@type": "Answer", text: f.a },
								})),
							},
						],
					}),
					}}
				/>
				<div className="overflow-hidden bg-[#FDFCFB]">
			{/* HERO SECTION - BILLBOARD STYLE */}
			<section className="relative min-h-[75vh] flex items-center overflow-hidden">
				<div className="absolute inset-0 z-0">
					<Image
						src="https://images.unsplash.com/photo-1624574470112-46944be68409?w=1600&q=80"
						alt="Professional flooring repair and installation in Vancouver WA"
						fill
						priority
						sizes="100vw"
						className="object-cover"
					/>
					<div className="absolute inset-0 bg-linear-to-r from-[#14201D] via-[#14201D]/85 to-transparent" />
				</div>

				<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32">
					<div className="max-w-4xl space-y-6">
						<div className="flex items-center gap-3 animate-fade-in-up">
							<span className="px-4 py-1 bg-[#FFB800] text-black text-xs font-black uppercase tracking-widest rounded">
								Flooring Restoration
							</span>
						</div>

						<h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase animate-fade-in-left animate-delay-100">
							Repair Your <br />
							<span className="text-[#FFB800]">Existing Floors</span>
						</h1>

						<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6 animate-fade-in-up animate-delay-200">
							Don’t replace an entire floor because of one damaged area. We
							specialize in precise repairs and custom transitions for hardwood,
							LVP, and tile throughout Clark County.
						</p>

						<div className="pt-4 animate-fade-in-up animate-delay-300">
							<Link
								href="/contact"
								className="inline-flex items-center gap-3 px-10 py-5 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-2xl"
							>
								Fix My Floors
								<ArrowRight className="w-5 h-5" />
							</Link>
						</div>
						<p className="text-white/60 text-sm font-bold mt-3">
							Need it fixed this week? Call {" "}<a href="tel:+13602169920" className="text-[#FFB800] font-bold hover:underline">(360) 216-9920</a>
						</p>
					</div>
				</div>
			</section>

			{/* BREADCRUMB */}
			<div className="bg-[#FDFCFB] border-b border-gray-100">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 py-3">
					<Link href="/services" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#2D5A3D] hover:text-[#FFB800] transition-colors">
						← All Services
					</Link>
				</div>
			</div>
			{/* AUTHOR & DATE BAR */}
			<div className="bg-[#1F2E2B] border-b border-white/10 py-3 px-6">
				<div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-sm text-[#A7C4B5]">
					<a href="/about" className="font-bold text-[#FFB800] hover:text-white transition-colors">By Andrey</a>
					<span>· WA Licensed General Contractor · Norbilt · Updated June 2026</span>
				</div>
			</div>

			{/* TRUST STRIP */}
			<section className="py-8 bg-[#1F2E2B] border-y-4 border-[#FFB800]/20 text-white">
				<div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-6">
					<div className="flex items-center gap-3">
						<Layers className="text-[#FFB800] w-5 h-5" />
						<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">
							Laminate • LVP • Hardwood • Tile
						</span>
					</div>
					<div className="flex items-center gap-3">
						<ShieldCheck className="text-[#FFB800] w-5 h-5" />
						<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">
							Precision Seamless Patching
						</span>
					</div>
				</div>
			</section>

			{/* CORE VALUE PROP */}
			<section className="py-24 lg:py-32 bg-white">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="grid lg:grid-cols-2 gap-20 items-center">
						<div className="space-y-8">
							<h2 className="text-4xl lg:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter leading-none">
								What Does Flooring Installation Cost <br />
								<span className="text-[#2D5A3D]">in Vancouver, WA?</span>
							</h2>

							<p className="text-gray-600 text-lg font-medium leading-relaxed">
								Damaged flooring is more than cosmetic—it’s a safety hazard and
								an entry point for moisture. We focus on targeted repairs that
								blend perfectly with your existing floor, solving the issue
								correctly without the high cost of unnecessary replacement.
							</p>

							<div className="grid sm:grid-cols-2 gap-4">
								{[
									"Gapped Plank Correction",
									"Squeak & Subfloor Repair",
									"Transition Installation",
									"Tile/Grout Refresh",
								].map((item) => (
									<div key={item} className="flex items-center gap-2">
										<CheckCircle2 className="text-[#FFB800] w-5 h-5" />
										<span className="font-black text-[10px] uppercase tracking-widest text-[#1F2E2B]">
											{item}
										</span>
									</div>
								))}
							</div>
						</div>

						<div className="relative group">
							<div className="absolute -inset-4 bg-[#F8F6F3] rounded-[3rem] -rotate-1 group-hover:rotate-0 transition-transform duration-500" />
							<div className="relative bg-[#1F2E2B] p-10 lg:p-14 rounded-[2.5rem] shadow-2xl border-b-8 border-[#FFB800]">
								<h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-8">
									Service Focus
								</h3>
								<div className="space-y-8">
									<div className="space-y-2 border-l-2 border-[#FFB800]/30 pl-6">
										<span className="block font-black text-[#FFB800] text-xs uppercase tracking-widest">
											Structural Stability
										</span>
										<p className="text-[#A7C4B5] text-sm font-medium">
											We address subfloor dips and joist movement to ensure your
											finished floor is solid and silent.
										</p>
									</div>
									<div className="space-y-2 border-l-2 border-[#FFB800]/30 pl-6">
										<span className="block font-black text-[#FFB800] text-xs uppercase tracking-widest">
											Visual Continuity
										</span>
										<p className="text-[#A7C4B5] text-sm font-medium">
											Expert board-matching and trim integration to make your
											repairs virtually invisible.
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* SERVICES GRID */}
			<section className="py-24 lg:py-32 bg-[#F8F6F3]">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
					<SectionHeader
						eyebrow="Capabilities"
						title="Targeted Flooring Solutions"
						description="Detail-oriented work designed to extend the life of your floors."
					/>

					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
						{services.map((service, i) => (
							<div
								key={i}
								className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group border-b-4 border-transparent hover:border-[#FFB800]"
							>
								<div className="w-16 h-16 bg-[#F8F6F3] rounded-2xl flex items-center justify-center mb-8 mx-auto group-hover:bg-[#1F2E2B] transition-colors">
									<service.icon className="w-8 h-8 text-[#2D5A3D] group-hover:text-[#FFB800]" />
								</div>
								<h3 className="text-xl font-black text-[#1F2E2B] uppercase tracking-tight mb-4 leading-none">
									{service.title}
								</h3>
								<p className="text-gray-600 font-medium leading-relaxed text-sm">
									{service.desc}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>


			{/* FAQ SECTION */}
			<section className="py-24 bg-[#F8F6F3]">
				<div className="max-w-4xl mx-auto px-6">
					<div className="text-center mb-16">
						<span className="text-xs font-black uppercase tracking-widest text-[#2D5A3D]">FAQ</span>
						<h2 className="text-4xl md:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter mt-2">Flooring FAQ</h2>
						<p className="text-gray-500 mt-4">Common questions about flooring repair and installation in Vancouver WA.</p>
					</div>
					<div className="space-y-6">
						{faqs.map((item, i) => (
							<div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
								<h3 className="text-lg font-black text-[#1F2E2B] mb-3">{item.q}</h3>
								<p className="text-gray-600 leading-relaxed">{item.a}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			
			{/* RELATED GUIDES */}
			<section className="py-10 bg-[#F8F6F3] border-t border-gray-100">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-4">Related Cost Guides</p>
					<div className="flex flex-wrap gap-x-8 gap-y-3">
						<Link href="/blog/flooring-installation-cost-clark-county-wa" className="text-sm font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors flex items-center gap-1">Flooring Installation Cost in Clark County WA: 2026 Guide <span aria-hidden>→</span></Link>
					<Link href="/blog/flooring-installation-cost-vancouver-wa" className="text-sm font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors flex items-center gap-1">Flooring Installation Cost in Vancouver WA & Clark County <span aria-hidden>→</span></Link>
					</div>
				</div>
			</section>

			{/* TESTIMONIALS */}
			<section className="py-24 bg-white">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="text-center mb-16">
						<span className="text-xs font-black uppercase tracking-widest text-[#2D5A3D]">What Homeowners Say</span>
						<h2 className="text-4xl md:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter mt-2">Real Flooring Reviews</h2>
					</div>
					<div className="grid md:grid-cols-3 gap-8">
						{[
							{ name: "Mike H.", text: "Andrey and his crew installed LVP throughout our main floor — they were on time, cleaned up every day, and the transitions came out perfect. Would hire again without hesitation.", stars: 5 },
							{ name: "Roman K.", text: "Had flooring installed in two rooms. Fair pricing, fast turnaround, and the subfloor issue they found would have been a problem later. Glad they caught it.", stars: 5 },
							{ name: "M. Taylor", text: "Very professional from estimate to finish. They matched the existing flooring perfectly in the addition and you can't see the seam. Highly recommend.", stars: 5 },
						].map((r, i) => (
							<div key={i} className="bg-[#F8F6F3] rounded-2xl p-8 border border-gray-100">
								<div className="flex gap-1 mb-4">
									{Array.from({ length: r.stars }).map((_, s) => (
										<svg key={s} className="w-5 h-5 text-[#FFB800]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
									))}
								</div>
								<p className="text-gray-700 font-medium leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
								<p className="text-xs font-black uppercase tracking-widest text-[#2D5A3D]">{r.name} · Clark County, WA</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* PORTFOLIO TEASER */}
			<section className="py-16 bg-[#1F2E2B]">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
					<div>
						<p className="text-[#FFB800] text-xs font-black uppercase tracking-widest mb-2">Before & After</p>
						<h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter leading-none">See Our Flooring Work</h2>
						<p className="text-[#A7C4B5] mt-3 max-w-md">LVP, hardwood, tile, and full main-floor installs across Clark County.</p>
					</div>
					<Link href="/portfolio" className="shrink-0 inline-flex items-center gap-3 px-8 py-4 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all">
						View Portfolio <ArrowRight className="w-5 h-5" />
					</Link>
				</div>
			</section>

			{/* HOW IT WORKS */}
			<section className="py-24 bg-[#F8F6F3]">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="text-center mb-16">
						<span className="text-xs font-black uppercase tracking-widest text-[#2D5A3D]">The Process</span>
						<h2 className="text-4xl md:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter mt-2">How It Works</h2>
					</div>
					<div className="grid md:grid-cols-4 gap-8">
						{[
							{ step: "01", title: "Free Estimate", desc: "We come to you, measure every room, assess the subfloor, and give you a written flat-rate quote." },
							{ step: "02", title: "Material Selection", desc: "We recommend the right product for your home, budget, and Clark County's climate — then source it." },
							{ step: "03", title: "Installation Day", desc: "Crew arrives on time, protects your furniture, installs to manufacturer specs, and cleans up daily." },
							{ step: "04", title: "Final Walkthrough", desc: "We inspect every transition and edge with you before we leave. Any issue gets fixed on the spot." },
						].map((s, i) => (
							<div key={i} className="text-center">
								<div className="w-16 h-16 bg-[#FFB800] rounded-2xl flex items-center justify-center mx-auto mb-6">
									<span className="text-black font-black text-xl">{s.step}</span>
								</div>
								<h3 className="font-black text-[#1F2E2B] uppercase tracking-tight mb-2">{s.title}</h3>
								<p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
							</div>
						))}
					</div>
					<div className="text-center mt-12">
						<Link href="/remodeling-process" className="text-sm font-black text-[#2D5A3D] hover:text-[#FFB800] uppercase tracking-widest transition-colors">
							See Full Process →
						</Link>
					</div>
				</div>
			</section>

			{/* FINAL CTA - BILLBOARD STYLE */}
			<section className="py-24 lg:py-40">
				<div className="max-w-7xl mx-auto px-6">
					<div className="bg-[#1F2E2B] rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden border-b-12 border-[#FFB800] shadow-2xl">
						<div className="relative z-10 max-w-3xl mx-auto space-y-8">
							<h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
								Schedule Your Free <br />{" "}
								<span className="text-[#FFB800]">Flooring Consultation</span>
							</h2>
							<p className="text-[#A7C4B5] text-xl font-medium max-w-xl mx-auto">
								We come to you, assess every room, and give you a written flat-rate quote within 48 hours. No pressure, no obligation.
							</p>

							<div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
								<Link
									href="/contact"
									className="px-12 py-6 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl"
								>
									Schedule Free Consultation
								</Link>
								<Link
									href="tel:+13602169920"
									className="px-12 py-6 border-2 border-white/20 text-white font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-3"
								>
									<Phone className="w-5 h-5" /> 360.216.9920
								</Link>
							</div>
							<p className="text-[#A7C4B5]/60 text-xs font-bold uppercase tracking-widest">Free walkthrough · Written quote in 48 hrs · written flat-rate estimate</p>
						</div>
					</div>
				</div>
			</section>

			{/* SEO FOOTER STRIP */}
			<section className="py-12 bg-white border-t border-gray-100">
				<div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-x-10 gap-y-4 text-[10px] md:text-xs font-black text-gray-400 uppercase tracking-[0.4em]">
					<span>VANCOUVER</span>
					<span>CAMAS</span>
					<span>RIDGEFIELD</span>
					<span>HAZEL DELL</span>
					<span>FELIDA</span>
				</div>
			</section>
		</div>
		</>
	);
}
