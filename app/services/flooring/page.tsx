import Image from "next/image";
import Link from "next/link";
import {
	Home,
	CheckCircle2,
	ArrowRight,
	Shield,
	Ruler,
	Hammer,
	Zap,
	Phone,
	Droplets,
} from "lucide-react";

import SectionHeader from "@/app/components/SectionHeader";
import LeadFormSection from "@/app/components/LeadFormSection";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import ProofStrip from "@/app/components/pillar/ProofStrip";
import PillarToc from "@/app/components/pillar/PillarToc";
import PillarPhotos from "@/app/components/pillar/PillarPhotos";
import PillarReviews from "@/app/components/pillar/PillarReviews";

const tocItems = [
	{ id: "cost", label: "Cost" },
	{ id: "included", label: "Capabilities" },
	{ id: "photos", label: "Our Work" },
	{ id: "reviews", label: "Reviews" },
	{ id: "faq", label: "FAQ" },
	{ id: "timeline", label: "How It Works" },
];

const costRows = [
	{ scope: "LVP Installation", description: "Luxury vinyl plank, floating or glue-down", range: "$4.75–$7 / sq ft" },
	{ scope: "Laminate Installation", description: "Floating laminate plank", range: "$3.50–$6 / sq ft" },
	{ scope: "Engineered Hardwood", description: "Nail-down or floating engineered wood", range: "$7–$10 / sq ft" },
	{ scope: "Tile Installation", description: "Set, grouted, and sealed", range: "$9.25–$14 / sq ft" },
	{ scope: "Subfloor Prep / Leveling", description: "Included in the install when the subfloor needs it", range: "$300–$800" },
];

const faqs = [
	{
		q: "How much does flooring installation cost in Vancouver WA?",
		a: "Based on 2026 Clark County rates: LVP installation runs $4.75–$7 per sq ft installed, engineered hardwood $7–$10, tile $9.25–$14, laminate $3.50–$6, and subfloor prep or leveling runs $300–$800 when the job needs it. We provide a free written estimate before any work starts.",
	},
	{
		q: "Do you prep or level the subfloor before installing?",
		a: "Yes. Subfloor prep and leveling are included as part of an installation when needed — we don't start laying flooring over a problem. We assess for soft spots, squeaks, and levelness during the estimate. Standalone subfloor repair without a flooring install is not a service we offer.",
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
			title: "LVP, Laminate & Hardwood Install",
			desc: "Precise plank and tile installation with tight, consistent seams for a clean, seamless surface.",
			icon: Hammer,
		},
		{
			title: "Tile & Grout Install",
			desc: "Full tile installation with clean, consistent grout lines for a durable, water-tight finish.",
			icon: Zap,
		},
		{
			title: "Transitions & Thresholds",
			desc: "Professional installation of T-mouldings and reducers to ensure safe, polished transitions between rooms.",
			icon: Ruler,
		},
		{
			title: "Subfloor Prep & Leveling",
			desc: "Leveling and securing the subfloor as part of the installation so the new floor sits flat and quiet.",
			icon: Home,
		},
		{
			title: "Moisture Testing & Mitigation",
			desc: "Moisture-testing concrete slabs and applying a mitigation product before installation when readings are out of spec.",
			icon: Droplets,
		},
		{
			title: "Trim & Baseboard Finish",
			desc: "Finishing every install with new baseboards or shoe moulding for a cohesive, professional look.",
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
						"@graph": [
							{
								"@type": "Service",
								"name": "Flooring Installation in Vancouver WA",
								"provider": { "@id": "https://www.norbilt.com/#business" },
								"areaServed": "Clark County, WA",
								"description": "LVP, hardwood, and tile flooring installation, transitions, baseboard renail, and subfloor prep throughout Clark County WA. Single-room updates to full main-floor installs.",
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
			{/* paddingTop reserves the real fixed-header height (+24px) so the badge/H1 never render under the header — see --header-h in globals.css / Navigation.tsx */}
			<section
				className="relative min-h-[75vh] flex items-center overflow-hidden"
				style={{ paddingTop: "calc(var(--header-h) + 24px)", paddingBottom: "8rem" }}
			>
				<div className="absolute inset-0 z-0">
					<Image
						src="https://images.unsplash.com/photo-1624574470112-46944be68409?w=1600&q=80"
						alt="Professional flooring installation in Vancouver WA"
						fill
						priority
						sizes="100vw"
						className="object-cover"
					/>
					<div className="absolute inset-0 bg-linear-to-r from-[#14201D] via-[#14201D]/85 to-transparent" />
				</div>

				<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
					<div className="max-w-4xl space-y-6">
						<div className="flex items-center gap-3 animate-fade-in-up">
							<span className="px-4 py-1 bg-[#FFB800] text-black text-xs font-black uppercase tracking-widest rounded">
								Flooring Installation
							</span>
						</div>

						<h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase animate-fade-in-left animate-delay-100">
							New Floors, <br />
							<span className="text-[#FFB800]">Installed Right</span>
						</h1>

						<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6 animate-fade-in-up animate-delay-200">
							LVP, laminate, tile, and hardwood installation with clean
							transitions and subfloor prep included when the job needs it —
							throughout Clark County.
						</p>

						<div className="pt-4 animate-fade-in-up animate-delay-300">
							<Link
								href="/contact"
								className="inline-flex items-center gap-3 px-10 py-5 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-2xl"
							>
								Get My Flooring Estimate
								<ArrowRight className="w-5 h-5" />
							</Link>
						</div>
						<p className="text-white/60 text-sm font-bold mt-3">
							Need an estimate this week? Call {" "}<a href="tel:+13602169920" className="text-[#FFB800] font-bold hover:underline">(360) 216-9920</a>
						</p>
					</div>
				</div>
			</section>

			<Breadcrumbs items={[{ name: "Services", href: "/services" }, { name: "Flooring Installation" }]} />
			<PillarToc items={tocItems} />

			{/* AUTHOR & DATE BAR */}
			<div className="bg-[#1F2E2B] border-b border-white/10 py-3 px-6">
				<div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-sm text-[#A7C4B5]">
					<a href="/about" className="font-bold text-[#FFB800] hover:text-white transition-colors">By Andrey</a>
					<span>· WA Licensed General Contractor · Norbilt · Updated June 2026</span>
				</div>
			</div>

			<ProofStrip />

			{/* COST TABLE */}
			<section id="cost" className="py-24 bg-white scroll-mt-28">
				<div className="max-w-5xl mx-auto px-6 lg:px-8">
					<div className="text-center mb-12">
						<span className="text-[#FFB800] font-black uppercase tracking-[0.3em] text-sm">2026 Cost Ranges</span>
						<h2 className="mt-3 text-3xl md:text-4xl font-black text-[#1F2E2B] uppercase tracking-tighter">
							How Much Does Flooring Installation Cost in Vancouver WA?
						</h2>
						<p className="mt-4 text-gray-600 max-w-2xl mx-auto font-medium">
							Prices below are installed cost — labor and materials — for Clark County projects in 2026. See the full{" "}
							<Link href="/pricing" className="text-[#2D5A3D] font-bold underline hover:text-[#FFB800]">
								Clark County pricing guide
							</Link>{" "}
							or the{" "}
							<Link href="/blog/flooring-installation-cost-clark-county-wa" className="text-[#2D5A3D] font-bold underline hover:text-[#FFB800]">
								flooring cost breakdown
							</Link>
							.
						</p>
					</div>
					<div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
						<table className="w-full text-sm">
							<thead className="bg-[#1F2E2B] text-white">
								<tr>
									<th className="text-left px-6 py-4 font-black uppercase tracking-wider">Material</th>
									<th className="text-left px-6 py-4 font-black uppercase tracking-wider hidden md:table-cell">Notes</th>
									<th className="text-left px-6 py-4 font-black uppercase tracking-wider whitespace-nowrap">2026 Rate</th>
								</tr>
							</thead>
							<tbody>
								{costRows.map((row, i) => (
									<tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F8F6F3]"}>
										<td className="px-6 py-4 font-black text-[#1F2E2B]">{row.scope}</td>
										<td className="px-6 py-4 text-gray-500 text-xs hidden md:table-cell">{row.description}</td>
										<td className="px-6 py-4 font-black text-[#2D5A3D] whitespace-nowrap">{row.range}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<div className="mt-8 bg-[#F8F6F3] rounded-2xl p-6">
						<p className="text-xs font-black uppercase tracking-widest text-[#2D5A3D] mb-3">What Changes the Price</p>
						<ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
							{[
								"Material choice — LVP and laminate cost less than hardwood or tile",
								"Subfloor condition — dips, soft spots, or squeaks found during the estimate",
								"Square footage and number of rooms involved",
								"Transitions, thresholds, and baseboard renail",
								"Old flooring removal, when it's not already demoed",
							].map((item) => (
								<li key={item} className="flex items-start gap-2 text-sm text-gray-600 font-medium">
									<span className="w-1.5 h-1.5 bg-[#FFB800] rounded-full mt-2 shrink-0" />
									{item}
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			<LeadFormSection service="Flooring Installation" />

			{/* CORE VALUE PROP */}
			<section id="included" className="py-24 lg:py-32 bg-white scroll-mt-28">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="grid lg:grid-cols-2 gap-20 items-center">
						<div className="space-y-8">
							<h2 className="text-4xl lg:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter leading-none">
								What Does Flooring Installation Cost <br />
								<span className="text-[#2D5A3D]">in Vancouver, WA?</span>
							</h2>

							<p className="text-gray-600 text-lg font-medium leading-relaxed">
								A new floor is only as good as what's underneath it. We check
								the subfloor for dips, soft spots, and squeaks at the estimate,
								and include leveling or prep in the install when the job needs
								it — we never lay flooring over a problem.
							</p>

							<div className="grid sm:grid-cols-2 gap-4">
								{[
									"Precision Plank Fit",
									"Subfloor Prep & Leveling",
									"Transition Installation",
									"Tile & Grout Install",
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
											Expert board-matching and trim integration for a clean,
											continuous look across every room.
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
			<section id="faq" className="py-24 bg-[#F8F6F3] scroll-mt-28">
				<div className="max-w-4xl mx-auto px-6">
					<div className="text-center mb-16">
						<span className="text-xs font-black uppercase tracking-widest text-[#2D5A3D]">FAQ</span>
						<h2 className="text-4xl md:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter mt-2">Flooring FAQ</h2>
						<p className="text-gray-500 mt-4">Common questions about flooring installation in Vancouver WA.</p>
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

			{/* PHOTOS */}
			<section id="photos" className="py-24 bg-[#1F2E2B] scroll-mt-28">
				<div className="max-w-5xl mx-auto px-6 lg:px-8">
					<div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
						<div>
							<p className="text-[#FFB800] font-black uppercase tracking-widest text-sm mb-2">Before &amp; After</p>
							<h2 className="text-3xl font-black text-white">See Our Flooring Work</h2>
						</div>
						<Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-[#FFB800] hover:text-white transition-colors shrink-0">
							View Full Portfolio <ArrowRight className="w-4 h-4" />
						</Link>
					</div>
					<PillarPhotos pillarId="flooring" />
				</div>
			</section>

			{/* REVIEWS */}
			<section id="reviews" className="py-24 bg-[#14201D] scroll-mt-28">
				<div className="max-w-5xl mx-auto px-6 lg:px-8">
					<span className="text-xs font-black uppercase tracking-widest text-[#FFB800]">What Homeowners Say</span>
					<h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mt-2 mb-12">Real Flooring Reviews</h2>
					<PillarReviews serviceLabels={["Flooring Installation", "Flooring & Baseboards"]} />
				</div>
			</section>

			{/* HOW IT WORKS */}
			<section id="timeline" className="py-24 bg-[#F8F6F3] scroll-mt-28">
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

			<LeadFormSection service="Flooring Installation" />
		</div>
		</>
	);
}
