import Link from "next/link";
import Image from "next/image";
import {
	Hammer,
	CheckCircle2,
	ArrowRight,
	Shield,
	Ruler,
	Home,
	Star,
	Maximize,
	PenTool,
	Layers,
	MapPin,
	ShieldCheck,
	Phone,
} from "lucide-react";

import SectionHeader from "@/app/components/SectionHeader";
import { Metadata } from "next";
import LeadFormSection from "@/app/components/LeadFormSection";

export const metadata: Metadata = {
	title: "Finish Carpentry Vancouver WA | Norbilt",
	description:
		"Licensed finish carpentry contractor in Vancouver WA — crown molding, baseboards, door & window casing, wainscoting & built-ins. All Clark County.",
	alternates: { canonical: "https://www.norbilt.com/services/finish-carpentry" },
	openGraph: {
		title: "Finish Carpentry Contractor Vancouver WA | Norbilt",
		description: "Licensed finish carpentry contractor in Vancouver WA — crown molding, baseboards, door & window casing, wainscoting & built-ins. All Clark County. Free estimate.",
		url: "https://www.norbilt.com/services/finish-carpentry",
	},
};

export default function FinishCarpentryPage() {
	const services = [
		{
			title: "Crown & High-Profile Base",
			desc: "Upgrade builder-grade trim to bold, architectural crown moulding and baseboards that define your home’s character.",
			icon: Maximize,
		},
		{
			title: "Window & Door Casing",
			desc: "Precision framing for every opening. We handle everything from classic craftsman casings to elaborate pediments.",
			icon: PenTool,
		},
		{
			title: "Wainscoting & Accent Walls",
			desc: "Custom board and batten, picture frame moulding, and traditional beadboard to add depth to any room.",
			icon: Layers,
		},
		{
			title: "Custom Mantels",
			desc: "Create a stunning focal point with a hand-crafted fireplace mantel tailored to your interior style.",
			icon: Home,
		},
		{
			title: "Interior Door Upgrades",
			desc: "Replace hollow-core doors with solid-core millwork for superior sound dampening and a premium feel.",
			icon: Shield,
		},
		{
			title: "Historic Profile Matching",
			desc: "Faithfully replicating existing trim profiles in older homes to ensure seamless, historically accurate repairs.",
			icon: Ruler,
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
							{ "@type": "ListItem", "position": 3, "name": "Finish Carpentry", "item": "https://www.norbilt.com/services/finish-carpentry" }
						]
					}),
				}}
			/>

			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "Service",
						"name": "Finish Carpentry in Vancouver WA",
						"provider": { "@id": "https://www.norbilt.com/#business" },
						"areaServed": "Clark County, WA",
						"description": "Crown molding, baseboards, door and window casing, wainscoting, and built-in trim work installed by a licensed contractor in Clark County WA. Precision cuts, tight joints, and a clean site on every job.",
						"serviceType": "Finish Carpentry",
						"url": "https://www.norbilt.com/services/finish-carpentry"
					}),
					}}
				/>
				<div className="overflow-hidden bg-[#FDFCFB]">
			{/* HERO SECTION - ARCHITECTURAL STYLE */}
			<section className="relative min-h-[80vh] flex items-center overflow-hidden">
				<div className="absolute inset-0 z-0">
					<Image
						src="https://t3.ftcdn.net/jpg/18/96/12/42/240_F_1896124211_mGn9bJAb0Yq8aTys7VNbElJ63ouM0cjk.jpg"
						alt="Custom finish carpentry and crown moulding installation in Vancouver WA"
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
								Master Craftsmanship
							</span>
						</div>

						<h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase animate-fade-in-left animate-delay-100">
							Finish Carpentry <br />
							<span className="text-[#FFB800]">& Custom Trim</span>
						</h1>

						<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6 animate-fade-in-up animate-delay-200">
							Elevate your home’s character with precision-crafted millwork. We
							specialize in architectural details that transform standard rooms
							into custom spaces across Vancouver and Camas.
						</p>

						<div className="pt-4 animate-fade-in-up animate-delay-300">
							<Link
								href="/contact"
								className="inline-flex items-center gap-3 px-10 py-5 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-2xl"
							>
								Get Trim Quote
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
						<Hammer className="text-[#FFB800] w-5 h-5" />
						<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">
							Precision Joinery Guaranteed
						</span>
					</div>
					<div className="flex items-center gap-3">
						<ShieldCheck className="text-[#FFB800] w-5 h-5" />
						<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">
							Licensed WA Contractor
						</span>
					</div>
				</div>
			</section>

			{/* CRAFTSMANSHIP CONTENT */}
			<section className="py-24 lg:py-32 bg-white">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="grid lg:grid-cols-2 gap-20 items-center">
						<div className="space-y-8">
							<h2 className="text-4xl lg:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter leading-none">
								What Does Finish Carpentry Cost <br />
								<span className="text-[#2D5A3D]">in Vancouver, WA?</span>
							</h2>

							<p className="text-gray-600 text-lg font-medium leading-relaxed">
								Finish carpentry is where construction meets art. At Norbilt, we
								believe the difference is found in the tight miters, seamless
								joints, and perfect reveals. We don't just install trim—we
								increase your property's value through skilled craftsmanship.
							</p>

							<div className="grid sm:grid-cols-2 gap-4">
								{[
									"Master Miters",
									"Zero Filler Policy",
									"Seamless Coped Joints",
									"Profile Matching",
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
							<div className="absolute -inset-4 bg-[#F8F6F3] rounded-[3rem] rotate-1 group-hover:rotate-0 transition-transform duration-500" />
							<div className="relative bg-[#1F2E2B] p-10 lg:p-14 rounded-[2.5rem] shadow-2xl border-b-8 border-[#FFB800]">
								<Star className="absolute right-8 top-8 w-12 h-12 text-[#FFB800]/20" />
								<h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-8 italic">
									The Norbilt Standard
								</h3>
								<div className="space-y-8">
									<div className="space-y-2 border-l-2 border-[#FFB800]/30 pl-6">
										<span className="block font-black text-[#FFB800] text-xs uppercase tracking-widest">
											Tight Joinery
										</span>
										<p className="text-[#A7C4B5] text-sm font-medium">
											No gaps or excessive wood filler—just clean, professional
											wood-to-wood contact.
										</p>
									</div>
									<div className="space-y-2 border-l-2 border-[#FFB800]/30 pl-6">
										<span className="block font-black text-[#FFB800] text-xs uppercase tracking-widest">
											Material Expertise
										</span>
										<p className="text-[#A7C4B5] text-sm font-medium">
											From MDF to solid Oak and Hemlock, we treat every species
											with expert care.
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
						eyebrow="Specializations"
						title="Custom Millwork Services"
						description="Architectural details designed to add elegance and structural sophistication."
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
						<h2 className="text-4xl md:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter mt-2">Finish Carpentry FAQ</h2>
						<p className="text-gray-500 mt-4">Common questions about trim and millwork in Vancouver WA.</p>
					</div>
					<div className="space-y-6">
						{[
							{
								q: "How much does finish carpentry cost in Vancouver WA?",
								a: "Based on 2026 Clark County rates: baseboard installation runs $3.50–$6 per linear foot installed, crown moulding $7–$14 per linear foot, door casing $175–$350 per door, wainscoting $920–$2,500 per room, and custom mantels $1,400–$4,000+. We provide a free written estimate before any work starts.",
							},
							{
								q: "Do you supply the trim materials or do I?",
								a: "Either works. We can source and supply all materials — we buy in volume so pricing is competitive — or we can work with trim you've already purchased. We'll advise on profile, wood species, and paint-grade vs. stain-grade options during the estimate.",
							},
							{
								q: "Can you match existing trim profiles in an older home?",
								a: "Yes. We specialize in historic profile matching for older Clark County homes. We measure existing profiles and source or mill matching material so repairs and additions blend seamlessly with what's already there.",
							},
							{
								q: "Do I need to repaint after trim installation?",
								a: "We install, caulk, and fill all nail holes so the trim is paint-ready when we leave. Touch-up paint is typically needed — if the existing wall paint is fresh, a spot touch may blend fine. We'll tell you honestly during the walkthrough.",
							},
							{
								q: "How long does trim installation take?",
								a: "A single room (baseboards + crown) typically takes half a day to a full day. Wainscoting or full-room millwork takes 1–2 days. A whole-home trim upgrade takes 3–5 days depending on scope. We confirm the timeline during your free estimate.",
							},
							{
								q: "Is your carpentry work covered by a warranty?",
								a: "Yes. All Norbilt finish carpentry is backed by a written flat-rate estimate. If joints open, caulk fails at seams, or any installed trim shifts within the warranty period, we return and fix it at no charge.",
							},
						].map((item, i) => (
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
						<Link href="/blog/finish-carpentry-cost-vancouver-wa" className="text-sm font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors flex items-center gap-1">Finish Carpentry Cost in Vancouver WA: 2026 Guide <span aria-hidden>→</span></Link>
					<Link href="/blog/home-remodeling-clark-county-wa" className="text-sm font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors flex items-center gap-1">Home Remodeling in Clark County WA: Complete 2026 Guide <span aria-hidden>→</span></Link>
					</div>
				</div>
			</section>

			{/* TESTIMONIALS */}
			<section className="py-24 bg-white">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="text-center mb-16">
						<span className="text-xs font-black uppercase tracking-widest text-[#2D5A3D]">What Homeowners Say</span>
						<h2 className="text-4xl md:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter mt-2">Real Carpentry Reviews</h2>
					</div>
					<div className="grid md:grid-cols-3 gap-8">
						{[
							{ name: "David B.", text: "Had baseboards installed throughout the whole house after a flooring project. Clean cuts, tight corners, everything caulked and ready to paint. Exactly what I wanted.", stars: 5 },
							{ name: "Taylor K.", text: "Crown molding in the living room and kitchen — came out beautiful. Andrey was meticulous about the corners and the profile matching. Worth every penny.", stars: 5 },
							{ name: "M. Taylor", text: "Hired Norbilt for wainscoting in the dining room. They matched the existing trim profile perfectly. Very happy with how it turned out.", stars: 5 },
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
						<h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter leading-none">See Our Carpentry Work</h2>
						<p className="text-[#A7C4B5] mt-3 max-w-md">Crown molding, wainscoting, baseboards, and custom millwork across Clark County homes.</p>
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
							{ step: "01", title: "Free Estimate", desc: "We measure every room, note the existing profiles, and give you a written flat-rate quote — no hourly surprises." },
							{ step: "02", title: "Material Sourcing", desc: "We source the right profiles for your home style and era, or work with material you’ve already purchased." },
							{ step: "03", title: "Installation Day", desc: "Crew arrives on time, makes tight cuts, nails and caulks every piece, and leaves the site clean." },
							{ step: "04", title: "Paint-Ready Handoff", desc: "We walk the finished trim with you — every joint caulked, every nail filled, ready for your painter." },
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
								Schedule Free Carpentry <br />{" "}
								<span className="text-[#FFB800]">Consultation</span>
							</h2>
							<p className="text-[#A7C4B5] text-xl font-medium max-w-xl mx-auto">
								We come to you, measure every room, and give you a written flat-rate quote within 48 hours. No pressure, no obligation.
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
					<span>WASHOUGAL</span>
					<span>FELIDA</span>
				</div>
			</section>

			<LeadFormSection service="Finish Carpentry" />
		</div>
		</>
	);
}
