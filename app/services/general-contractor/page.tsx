import Link from "next/link";
import Image from "next/image";
import {
	ArrowRight,
	MapPin,
	ShieldCheck,
	Phone,
	BadgeCheck,
	DollarSign,
	HardHat,
	ClipboardList,
	Users,
	FileText,
	Wrench,
	Home,
	CheckCircle2,
} from "lucide-react";

import SectionHeader from "@/app/components/SectionHeader";

const scopeRows = [
	{
		scope: "Home Repair & Maintenance",
		description: "Drywall, doors, fixtures, caulking, punch lists — single-day repairs and ongoing maintenance",
		examples: "Drywall patch, sticking door fix, re-caulk, fixture swap",
	},
	{
		scope: "Finish Carpentry & Trim",
		description: "Crown molding, baseboards, wainscoting, door and window casing throughout Clark County homes",
		examples: "Crown molding, baseboard install, door casing, built-ins",
	},
	{
		scope: "Flooring",
		description: "LVP, engineered hardwood, and tile installation; subfloor repair and transitions",
		examples: "LVP install, hardwood, tile floors, baseboard renail",
	},
	{
		scope: "Kitchen Remodeling",
		description: "Cabinet replacement, countertop installation, backsplash, lighting, plumbing connections",
		examples: "Full gut remodel, cabinet swap, backsplash, countertops",
		// <!-- VERIFY: add price range -->
	},
	{
		scope: "Bathroom Remodeling",
		description: "Full gut remodels, tub-to-shower conversions, tile, vanity, fixtures, and waterproofing",
		examples: "Full gut, tub-to-shower, vanity, tile, custom shower",
		// <!-- VERIFY: add price range -->
	},
	{
		scope: "Door & Window Work",
		description: "Interior and exterior door installation, window replacement, hardware, weatherstripping",
		examples: "Prehung door install, exterior door, weatherstripping",
	},
	{
		scope: "Drywall",
		description: "Hole patching, texture matching, water damage repair, full room drywall hang and finish",
		examples: "Patch & texture, water damage, full room hang",
	},
	{
		scope: "Lighting & Fixtures",
		description: "Fixture swaps, ceiling fans, recessed lighting, under-cabinet lighting at existing boxes",
		examples: "Fixture swap, ceiling fan, recessed cans",
	},
];

const processSteps = [
	{
		number: "01",
		title: "Site Walkthrough & Written Estimate",
		desc: "We visit your home, assess the full scope, and provide a flat-rate written estimate — no hourly billing, no vague ranges. You know the number before we start.",
	},
	{
		number: "02",
		title: "Scope Review & Permit Determination",
		desc: "We review which portions of the work require a permit. For cosmetic updates and repairs, most projects don't need one. For structural, plumbing, or electrical changes, we pull the right permit for your jurisdiction.",
	},
	{
		number: "03",
		title: "Permit Application (When Required)",
		desc: "We prepare and submit the permit application to the City of Vancouver, City of Camas, City of Battle Ground, or Clark County Community Development — whichever applies to your address. Permit fees are included in the estimate.",
	},
	{
		number: "04",
		title: "Build Phase With Regular Updates",
		desc: "We show up on time, work clean, and communicate throughout the project. For multi-day jobs, you get a status update at the end of each day. We coordinate any specialty trades while we handle all finish work ourselves.",
	},
	{
		number: "05",
		title: "Final Walkthrough & Close-Out",
		desc: "Before we leave, we walk through every item on the scope with you. All punch-list items are closed, the site is clean, and permits are closed out. Your 1-year workmanship warranty starts on completion day.",
	},
];

const faqs = [
	{
		q: "What is a licensed general contractor in Washington State?",
		a: "A licensed general contractor in Washington State holds an active WA contractor license, is bonded, and carries liability insurance. They can legally take on remodeling and repair projects above the threshold where unlicensed work is prohibited by state law, pull permits, and legally coordinate specialty subcontractors. Norbilt holds WA License NORBI**741CS and carries $1M in liability insurance.",
	},
	{
		q: "What's the difference between a general contractor and a handyman?",
		a: "In Washington State, working without a contractor license on projects above a certain dollar threshold is illegal. A licensed GC can take on any residential or commercial scope, pull permits, and coordinate subcontractors. For larger remodels — full kitchens, bathrooms, room additions, structural changes — a licensed GC is both legally required and the right choice. See our full breakdown: Licensed Contractor vs. Handyman in Washington State.",
	},
	{
		q: "When do I actually need a GC instead of a handyman?",
		a: "Any time the project involves permits (structural changes, plumbing relocation, electrical changes at the panel), when total cost exceeds the state threshold for unlicensed work, or when the scope requires coordinating multiple trades. For smaller repairs under a few hundred dollars, an unlicensed handyman may be legal. For anything larger — especially kitchens, baths, or any structural work — use a licensed GC.",
	},
	{
		q: "Does Norbilt pull permits for projects in Clark County?",
		a: "Yes. We handle permit applications as part of the project scope. We submit through the appropriate jurisdiction — City of Vancouver Permit Center, City of Camas, City of Battle Ground, City of Ridgefield, or Clark County Community Development — depending on your property's location. We include permit fees in the written estimate.",
	},
	{
		q: "What is the best general contractor in Vancouver, WA?",
		a: "We'll leave the superlatives to our reviews. Norbilt is a licensed, bonded, and insured WA general contractor based in Vancouver with a 5-star Google rating. We specialize in residential remodeling and repairs throughout Clark County, and every project comes with a written estimate and 1-year workmanship warranty.",
	},
	{
		q: "What areas in Clark County does Norbilt serve?",
		a: "Vancouver, Camas, Ridgefield, Battle Ground, Washougal, Brush Prairie, Felida, Hazel Dell, Salmon Creek, Five Corners, Orchards, Mill Plain, and Lake Shore. We do not serve Oregon or any area outside Clark County, WA.",
	},
	{
		q: "How do I get a free estimate from a general contractor near me?",
		a: "Call or text (360) 216-9920, or submit your project through our online estimate form. We schedule same-week walkthroughs for most Clark County locations and provide a flat-rate written estimate — not a vague range, not an hourly guess.",
	},
];

const cities = [
	{ slug: "vancouver", name: "Vancouver" },
	{ slug: "camas", name: "Camas" },
	{ slug: "ridgefield", name: "Ridgefield" },
	{ slug: "battle-ground", name: "Battle Ground" },
	{ slug: "washougal", name: "Washougal" },
	{ slug: "brush-prairie", name: "Brush Prairie" },
	{ slug: "felida", name: "Felida" },
	{ slug: "hazel-dell", name: "Hazel Dell" },
	{ slug: "salmon-creek", name: "Salmon Creek" },
	{ slug: "five-corners", name: "Five Corners" },
	{ slug: "orchards", name: "Orchards" },
	{ slug: "mill-plain", name: "Mill Plain" },
	{ slug: "lake-shore", name: "Lake Shore" },
];

const schema = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.norbilt.com" },
				{ "@type": "ListItem", position: 2, name: "Services", item: "https://www.norbilt.com/services" },
				{ "@type": "ListItem", position: 3, name: "General Contractor", item: "https://www.norbilt.com/services/general-contractor" },
			],
		},
		{
			"@type": "LocalBusiness",
			name: "Norbilt",
			url: "https://www.norbilt.com/services/general-contractor",
			telephone: "+1-3602169920",
			areaServed: "Clark County, WA",
			description:
				"Licensed general contractor in Vancouver WA and Clark County. Full residential remodels, kitchen and bathroom renovation, finish carpentry, drywall, flooring, and home repair. WA Lic. NORBI**741CS.",
			aggregateRating: {
				"@type": "AggregateRating",
				ratingValue: "5.0",
				reviewCount: "13",
				bestRating: "5",
				worstRating: "1",
			},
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
};

export const metadata = {
	title: "General Contractor Vancouver WA | Licensed & Bonded | Norbilt",
	description:
		"Licensed general contractor in Vancouver WA. Kitchen & bath remodels, finish carpentry, drywall, flooring, permits & more. Free written estimate. Serving all of Clark County.",
	alternates: {
		canonical: "https://www.norbilt.com/services/general-contractor",
	},
	openGraph: {
		title: "General Contractor Vancouver WA | Norbilt",
		description:
			"Licensed, bonded WA general contractor serving Vancouver and all of Clark County. Full remodels, repairs, permits. Free written estimate.",
		url: "https://www.norbilt.com/services/general-contractor",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [
			{
				url: "https://www.norbilt.com/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "General Contractor Vancouver WA | Norbilt",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "General Contractor Vancouver WA | Norbilt",
		description:
			"Licensed, bonded WA general contractor serving Vancouver and all of Clark County. Full remodels, repairs, permits. Free written estimate.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function GeneralContractorPage() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "Service",
						name: "General Contractor Services in Vancouver WA",
						provider: { "@id": "https://www.norbilt.com/#business" },
						areaServed: "Clark County, WA",
						description:
							"Licensed general contractor services throughout Clark County WA. Full residential remodels, kitchen and bathroom renovation, finish carpentry, flooring, drywall repair, door and window installation, and permit management.",
						serviceType: "General Contractor",
						url: "https://www.norbilt.com/services/general-contractor",
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">

				{/* HERO */}
				<section className="relative min-h-[75vh] flex items-center overflow-hidden">
					<div className="absolute inset-0 z-0">
						<Image
							src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&auto=format&fit=crop&q=60"
							alt="Licensed general contractor overseeing a residential remodel in Vancouver WA"
							fill
							priority
							sizes="100vw"
							className="object-cover"
						/>
						<div className="absolute inset-0 bg-linear-to-r from-[#14201D] via-[#14201D]/85 to-transparent" />
					</div>

					<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32">
						<div className="max-w-4xl space-y-6">
							<div className="flex items-center gap-3">
								<span className="px-4 py-1 bg-[#FFB800] text-black text-xs font-black uppercase tracking-widest rounded">
									Vancouver WA · Clark County · WA Lic. NORBI**741CS
								</span>
							</div>

							<h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase">
								General <br />
								<span className="text-[#FFB800]">Contractor</span> <br />
								Vancouver, WA
							</h1>

							<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
								Norbilt is a licensed, bonded, and insured general contractor serving Vancouver and all of Clark County. We manage the full scope — estimates, permits, coordination, and finish work — with a written price before any work begins.
							</p>

							<div className="pt-4 flex flex-col sm:flex-row gap-4">
								<Link
									href="/contact"
									className="inline-flex items-center gap-3 px-10 py-5 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-2xl"
								>
									Get Free Estimate
									<ArrowRight className="w-5 h-5" />
								</Link>
								<a
									href="tel:+13602169920"
									className="inline-flex items-center gap-3 px-10 py-5 border-2 border-white/30 text-white font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all"
								>
									<Phone className="w-5 h-5" /> (360) 216-9920
								</a>
							</div>
							<p className="text-white/60 text-sm font-bold mt-3">
								Same-week estimates for most Clark County locations.
							</p>
						</div>
					</div>
				</section>

				{/* BREADCRUMB */}
				<div className="bg-[#FDFCFB] border-b border-gray-100">
					<div className="max-w-7xl mx-auto px-6 lg:px-8 py-3">
						<Link
							href="/services"
							className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#2D5A3D] hover:text-[#FFB800] transition-colors"
						>
							← All Services
						</Link>
					</div>
				</div>

				{/* AUTHOR BAR */}
				<div className="bg-[#1F2E2B] border-b border-white/10 py-3 px-6">
					<div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-sm text-[#A7C4B5]">
						<a href="/about" className="font-bold text-[#FFB800] hover:text-white transition-colors">By Andrey</a>
						<span>· WA Licensed General Contractor · Norbilt · Updated December 2026</span>
					</div>
				</div>

				{/* TRUST STRIP */}
				<section className="py-8 bg-[#1F2E2B] text-white">
					<div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-6">
						<div className="flex items-center gap-3">
							<ShieldCheck className="text-[#FFB800] w-5 h-5" />
							<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">
								WA Lic. NORBI**741CS
							</span>
						</div>
						<div className="flex items-center gap-3">
							<BadgeCheck className="text-[#FFB800] w-5 h-5" />
							<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">
								$1M Liability Insurance
							</span>
						</div>
						<div className="flex items-center gap-3">
							<FileText className="text-[#FFB800] w-5 h-5" />
							<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">
								Written Flat-Rate Estimates
							</span>
						</div>
						<div className="flex items-center gap-3">
							<MapPin className="text-[#FFB800] w-5 h-5" />
							<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">
								All of Clark County WA
							</span>
						</div>
					</div>
				</section>

				{/* WHAT A GC DOES */}
				<section className="py-24 lg:py-32 bg-white">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-20 items-start">
							<div className="space-y-8">
								<h2 className="text-4xl lg:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter leading-none">
									What Does a General <br />
									<span className="text-[#2D5A3D]">Contractor Do?</span>
								</h2>

								<p className="text-gray-600 text-lg font-medium leading-relaxed">
									A licensed general contractor is responsible for the entire project — not just one task on a list. We estimate the full scope, manage the schedule, coordinate any specialty trades (plumbers, electricians), pull permits when required, and handle all finish and carpentry work ourselves. The homeowner gets one point of contact and one written price from start to close-out.
								</p>

								<p className="text-gray-600 font-medium leading-relaxed">
									In Washington State, the law distinguishes between a licensed contractor and an unlicensed handyman. Projects above a certain dollar threshold legally require a licensed contractor — and hiring unlicensed for those jobs can void your homeowner's insurance and create liability if something goes wrong. Norbilt operates under WA License NORBI**741CS for every job in Clark County.
								</p>

								<div className="flex items-start gap-4 p-6 bg-[#F8F6F3] rounded-2xl border-l-8 border-[#FFB800]">
									<HardHat className="w-8 h-8 text-[#2D5A3D] shrink-0 mt-0.5" />
									<div>
										<p className="text-sm font-black uppercase tracking-widest text-[#1F2E2B] mb-1">
											When You Need a Licensed GC
										</p>
										<p className="text-sm text-gray-600 font-medium leading-relaxed">
											Permits, structural changes, plumbing or electrical involvement, multi-trade coordination, or any project where total cost exceeds the WA handyman threshold.
										</p>
									</div>
								</div>

								<div className="space-y-4">
									{[
										"One contractor from estimate to close-out",
										"Permit applications handled and included",
										"Specialty trade coordination (plumbing, electrical)",
										"All finish and carpentry work done in-house",
										"Written flat-rate price before any work starts",
										"1-year workmanship warranty on every job",
									].map((item) => (
										<div key={item} className="flex items-center gap-3">
											<BadgeCheck className="text-[#FFB800] w-5 h-5 shrink-0" />
											<span className="font-black text-xs uppercase tracking-widest text-[#1F2E2B]">
												{item}
											</span>
										</div>
									))}
								</div>
							</div>

							<div className="space-y-6">
								<div className="grid grid-cols-1 gap-6">
									{[
										{
											icon: ClipboardList,
											title: "Project Management",
											desc: "We manage the schedule, the tradespeople, the materials, and the punchlist — so you don't have to coordinate anything. One call, one contact, one accountable contractor.",
										},
										{
											icon: FileText,
											title: "Permit Coordination",
											desc: "Norbilt pulls permits through the City of Vancouver, City of Camas, City of Battle Ground, or Clark County Community Development — whichever applies to your address. Fees are built into the estimate.",
										},
										{
											icon: Users,
											title: "Subcontractor Management",
											desc: "When a scope requires a licensed plumber or electrician, we coordinate those trades directly. You don't pay multiple mobilization fees or juggle separate scheduling.",
										},
										{
											icon: Wrench,
											title: "In-House Finish Work",
											desc: "All carpentry, drywall, tile, flooring, and fixture work is done by Norbilt directly — not subcontracted out. This keeps quality consistent and scheduling predictable.",
										},
									].map((item, i) => (
										<div
											key={i}
											className="bg-[#F8F6F3] p-6 rounded-2xl border-l-4 border-[#FFB800] flex gap-5 items-start"
										>
											<div className="w-10 h-10 bg-[#1F2E2B] rounded-xl flex items-center justify-center shrink-0">
												<item.icon className="w-5 h-5 text-[#FFB800]" />
											</div>
											<div>
												<h3 className="font-black text-[#1F2E2B] uppercase tracking-tight text-sm mb-1">
													{item.title}
												</h3>
												<p className="text-gray-600 text-sm font-medium leading-relaxed">{item.desc}</p>
											</div>
										</div>
									))}
								</div>

								<div className="p-6 bg-[#1F2E2B] rounded-2xl text-white text-center">
									<p className="text-[#FFB800] font-black text-xs uppercase tracking-widest mb-2">
										GC vs. Handyman in WA State
									</p>
									<p className="text-[#A7C4B5] text-sm font-medium leading-relaxed mb-4">
										Washington State law has specific thresholds for when a licensed contractor is legally required. Know before you hire.
									</p>
									<Link
										href="/blog/licensed-contractor-vs-handyman-washington-state"
										className="inline-flex items-center gap-2 text-sm font-black text-[#FFB800] hover:text-white transition-colors"
									>
										Read the Full Guide <ArrowRight className="w-4 h-4" />
									</Link>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* SCOPE OF WORK TABLE */}
				<section className="py-24 bg-[#1F2E2B] text-white">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-4xl font-black uppercase tracking-tighter mb-4">
							What Norbilt Handles as Your GC
						</h2>
						<p className="text-white/60 font-medium mb-12 max-w-2xl">
							Everything from a single-day repair to a full multi-week remodel — handled under one contractor license, one written estimate, one warranty.
						</p>
						<div className="grid md:grid-cols-2 gap-6">
							{scopeRows.map((row, i) => (
								<div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:border-[#FFB800] transition-colors group">
									<h3 className="text-base font-black uppercase tracking-tight group-hover:text-[#FFB800] transition-colors mb-2">
										{row.scope}
									</h3>
									<p className="text-white/60 text-sm leading-relaxed mb-3">{row.description}</p>
									<p className="text-white/40 text-xs font-bold uppercase tracking-widest">{row.examples}</p>
								</div>
							))}
						</div>
						<p className="mt-10 text-white/40 text-sm">
							Not sure if your project scope requires a licensed general contractor? Call us — we'll tell you honestly.
						</p>
						<div className="mt-10 flex flex-col sm:flex-row gap-4">
							<Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-lg text-sm">
								Get Free Estimate <ArrowRight className="w-4 h-4" />
							</Link>
							<a href="tel:+13602169920" className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white/20 text-white font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all text-sm">
								<Phone className="w-4 h-4" /> (360) 216-9920
							</a>
						</div>
					</div>
				</section>

				{/* PROCESS */}
				<section className="py-24 lg:py-32 bg-[#F8F6F3]">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<SectionHeader
							eyebrow="How It Works"
							title="The Norbilt GC Process"
							description="Every project follows the same five-step process — so you always know where you stand."
						/>
						<div className="mt-16 space-y-6 max-w-3xl mx-auto">
							{processSteps.map((step, i) => (
								<div key={i} className="flex gap-6 items-start bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
									<span className="text-4xl font-black text-[#FFB800]/40 shrink-0">{step.number}</span>
									<div>
										<h3 className="font-black text-[#1F2E2B] uppercase tracking-tight mb-2">
											{step.title}
										</h3>
										<p className="text-gray-600 font-medium leading-relaxed text-sm">{step.desc}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* PERMITS SECTION */}
				<section className="py-20 bg-white border-y border-gray-100">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-16 items-center">
							<div>
								<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tighter mb-6">
									Permits in Clark County
								</h2>
								<p className="text-gray-600 font-medium leading-relaxed mb-6">
									Norbilt is familiar with the permit requirements for every jurisdiction in Clark County. We handle the application, the inspections, and the final sign-off as part of your project — not as a surprise add-on.
								</p>
								<div className="space-y-4">
									{[
										{
											name: "City of Vancouver",
											desc: "Vancouver Permit Center handles projects within Vancouver city limits.",
										},
										{
											name: "Clark County Community Development",
											desc: "Issues permits for unincorporated areas — Hazel Dell, Salmon Creek, Felida, Orchards, Five Corners, Lake Shore, Brush Prairie, Mill Plain.",
										},
										{
											name: "City of Camas",
											desc: "Camas Community Development has a thorough inspection process we're experienced with.",
										},
										{
											name: "City of Battle Ground",
											desc: "Battle Ground Building Department for work within Battle Ground city limits.",
										},
										{
											name: "City of Ridgefield & Washougal",
											desc: "Each city's Community Development office handles permits for work within their limits.",
										},
									].map((item, i) => (
										<div key={i} className="flex gap-4 items-start">
											<CheckCircle2 className="w-5 h-5 text-[#FFB800] shrink-0 mt-0.5" />
											<div>
												<span className="font-black text-sm uppercase tracking-widest text-[#1F2E2B]">{item.name}</span>
												<p className="text-sm text-gray-500 font-medium mt-0.5">{item.desc}</p>
											</div>
										</div>
									))}
								</div>
								<Link
									href="/blog/home-improvement-permits-clark-county-wa"
									className="inline-flex items-center gap-2 mt-8 text-sm font-black text-[#2D5A3D] hover:text-[#FFB800] transition-colors"
								>
									Full Permit Guide: Clark County WA <ArrowRight className="w-4 h-4" />
								</Link>
							</div>
							<div className="bg-[#1F2E2B] rounded-3xl p-10 text-white">
								<Home className="w-10 h-10 text-[#FFB800] mb-6" />
								<h3 className="text-2xl font-black uppercase tracking-tight mb-4">
									Why Use a Licensed Contractor?
								</h3>
								<p className="text-[#A7C4B5] font-medium leading-relaxed mb-6">
									Washington State law requires a licensed contractor for work above a dollar threshold. Projects done by unlicensed workers can void your homeowner's insurance, create issues at resale, and leave you liable if something fails inspection.
								</p>
								<ul className="space-y-3 text-sm font-bold uppercase tracking-widest text-[#A7C4B5]">
									<li className="flex gap-3 items-center">
										<BadgeCheck className="w-4 h-4 text-[#FFB800]" /> WA Lic. NORBI**741CS
									</li>
									<li className="flex gap-3 items-center">
										<BadgeCheck className="w-4 h-4 text-[#FFB800]" /> Bonded & Insured
									</li>
									<li className="flex gap-3 items-center">
										<BadgeCheck className="w-4 h-4 text-[#FFB800]" /> All Permits Pulled
									</li>
									<li className="flex gap-3 items-center">
										<BadgeCheck className="w-4 h-4 text-[#FFB800]" /> 1-Year Workmanship Warranty
									</li>
								</ul>
							</div>
						</div>
					</div>
				</section>

				{/* RELATED SERVICES */}
				<section className="py-16 bg-[#F8F6F3] border-t border-gray-100">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<p className="text-sm font-black text-[#2D5A3D] uppercase tracking-widest mb-6">
							Services We Handle as Your GC
						</p>
						<div className="flex flex-wrap gap-3">
							{[
								{ name: "Kitchen Remodeling", href: "/services/kitchen-remodel" },
								{ name: "Bathroom Remodeling", href: "/services/bathroom-remodel" },
								{ name: "Home Renovation", href: "/services/home-renovation" },
								{ name: "Home Additions", href: "/services/home-additions" },
								{ name: "Finish Carpentry", href: "/services/finish-carpentry" },
								{ name: "Drywall Repair", href: "/services/drywall-repair" },
								{ name: "Flooring", href: "/services/flooring" },
								{ name: "Door & Window", href: "/services/door-window" },
								{ name: "Lighting & Fixtures", href: "/services/lighting" },
								{ name: "Home Repair", href: "/services/home-repair" },
								{ name: "Remodeling Process", href: "/remodeling-process" },
							].map((s) => (
								<Link
									key={s.href}
									href={s.href}
									className="flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-bold text-gray-600 border border-gray-200 hover:border-[#2D5A3D] hover:text-[#2D5A3D] transition-colors shadow-sm"
								>
									{s.name}
								</Link>
							))}
						</div>
					</div>
				</section>

				{/* FAQ */}
				<section className="py-24 bg-white">
					<div className="max-w-4xl mx-auto px-6">
						<h2 className="text-4xl font-black text-[#1F2E2B] uppercase tracking-tighter mb-4">
							Frequently Asked Questions
						</h2>
						<p className="text-gray-500 font-medium mb-12">
							General contractor services in Vancouver WA and Clark County.
						</p>
						<div className="space-y-4">
							{faqs.map((item, i) => (
								<details
									key={i}
									className="group border-2 border-gray-100 rounded-2xl overflow-hidden bg-[#FDFCFB] open:border-[#FFB800]/40 open:bg-white transition-all"
								>
									<summary className="flex items-start justify-between px-8 py-6 cursor-pointer list-none gap-4">
										<div className="flex gap-4 items-start">
											<span className="text-[#FFB800] font-black text-xl shrink-0">
												0{i + 1}
											</span>
											<h3 className="text-lg font-black text-[#1F2E2B] tracking-tight">
												{item.q}
											</h3>
										</div>
										<span className="text-[#FFB800] text-2xl font-black shrink-0 group-open:hidden">+</span>
										<span className="text-[#FFB800] text-2xl font-black shrink-0 hidden group-open:block">−</span>
									</summary>
									<div className="px-8 pb-6 pl-20 text-gray-600 font-medium text-base leading-relaxed border-t border-gray-100 pt-4">
										{item.a}
									</div>
								</details>
							))}
						</div>
					</div>
				</section>

				{/* CITY LINKS */}
				<section className="py-16 bg-[#F8F6F3] border-t border-gray-100">
					<div className="max-w-7xl mx-auto px-6">
						<p className="text-sm font-black text-[#2D5A3D] uppercase tracking-widest mb-6">
							General Contractor by City
						</p>
						<div className="flex flex-wrap gap-3">
							{cities.map((city) => (
								<Link
									key={city.slug}
									href={`/locations/${city.slug}/general-contractor`}
									className="flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-bold text-gray-600 border border-gray-200 hover:border-[#2D5A3D] hover:text-[#2D5A3D] transition-colors shadow-sm"
								>
									<MapPin className="w-3 h-3" />
									{city.name}, WA
								</Link>
							))}
						</div>
					</div>
				</section>

				{/* RELATED GUIDES */}
				<section className="py-10 bg-[#F8F6F3] border-t border-gray-100">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-4">Related Guides</p>
						<div className="flex flex-wrap gap-x-8 gap-y-3">
							<Link href="/blog/licensed-contractor-vs-handyman-washington-state" className="text-sm font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors flex items-center gap-1">
								Licensed Contractor vs. Handyman in Washington State <span aria-hidden>→</span>
							</Link>
							<Link href="/blog/how-to-hire-licensed-remodeling-contractor-clark-county-wa" className="text-sm font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors flex items-center gap-1">
								How to Hire a Licensed Remodeling Contractor in Clark County <span aria-hidden>→</span>
							</Link>
							<Link href="/blog/home-improvement-permits-clark-county-wa" className="text-sm font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors flex items-center gap-1">
								Home Improvement Permits in Clark County WA <span aria-hidden>→</span>
							</Link>
							<Link href="/remodeling" className="text-sm font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors flex items-center gap-1">
								Home Remodeling Vancouver WA <span aria-hidden>→</span>
							</Link>
						</div>
					</div>
				</section>

				{/* FINAL CTA */}
				<section className="py-24 lg:py-40">
					<div className="max-w-7xl mx-auto px-6">
						<div className="bg-[#1F2E2B] rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden border-b-12 border-[#FFB800] shadow-2xl">
							<div className="relative z-10 max-w-3xl mx-auto space-y-8">
								<h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
									Licensed GC in <br />
									<span className="text-[#FFB800]">Clark County, WA</span>
								</h2>
								<p className="text-[#A7C4B5] text-xl font-medium max-w-xl mx-auto">
									One contractor from start to close-out. Written estimate, all permits, 1-year warranty. Free walkthrough for any Clark County address.
								</p>
								<div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
									<Link
										href="/contact"
										className="px-12 py-6 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl"
									>
										Get Free Estimate
									</Link>
									<a
										href="tel:+13602169920"
										className="px-12 py-6 border-2 border-white/20 text-white font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-3"
									>
										<Phone className="w-5 h-5" /> (360) 216-9920
									</a>
								</div>
							</div>
						</div>
					</div>
				</section>
			</div>
		</>
	);
}
