import Link from "next/link";
import Image from "next/image";
import {
	ArrowRight,
	Droplets,
	Hammer,
	Layout,
	MapPin,
	Phone,
	Waves,
	BadgeCheck,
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
	{ id: "timeline", label: "Timeline" },
	{ id: "capabilities", label: "Capabilities" },
	{ id: "photos", label: "Our Work" },
	{ id: "reviews", label: "Reviews" },
	{ id: "faq", label: "FAQ" },
];

const serviceTypes = [
	{
		name: "Cosmetic Refresh",
		description:
			"New hardware, faucets, light fixtures, mirror, and fresh caulk. Same layout, dramatically updated look. Minimal disruption — most done in a single day.",
		priceRange: "$2,500–$6,000",
	},
	{
		name: "Mid-Range Update",
		description:
			"New vanity, toilet, tub surround, tile flooring, and fixtures. Keeps the existing layout but replaces all visible surfaces for a near-new result.",
		priceRange: "$12,000–$28,000",
	},
	{
		name: "Full Bathroom Remodel",
		description:
			"Everything stripped to the studs and rebuilt — new tile, plumbing fixtures, vanity, lighting, exhaust, and flooring. Layout stays the same; everything else is new.",
		priceRange: "$12,000–$30,000",
	},
	{
		name: "Full Kitchen Remodel",
		description:
			"Everything stripped to the studs and rebuilt — new cabinets, countertops, backsplash, lighting, and flooring. Layout can change if needed.",
		priceRange: "$25,000–$60,000",
	},
	{
		name: "Tub-to-Shower Conversion",
		description:
			"Remove the existing tub and install a walk-in shower — prefab insert or custom tile. Popular with Clark County homeowners aging in place or maximizing space.",
		priceRange: "$6,500–$15,000",
	},
	{
		name: "Cabinet & Countertop Update",
		description:
			"New hardware, cabinet doors, or countertops without replacing the whole kitchen. Quartz, laminate, or butcher block — we measure, order, and install.",
		priceRange: "$5,000–$18,000",
	},
	{
		name: "Backsplash Installation",
		description:
			"Tile, subway, peel-and-stick, or natural stone backsplash installed cleanly behind your range or sink. One of the highest visual-impact updates per dollar spent.",
		priceRange: "$1,200–$3,500",
	},
];

const faqs = [
	{
		q: "Do I need a permit for a kitchen or bathroom remodel in Clark County?",
		a: "Minor cosmetic updates — hardware, fixtures, caulk, tile — do not require a permit. Permits are required when moving plumbing, electrical, or walls. Norbilt pulls permits when needed and knows Clark County's requirements.",
	},
	{
		q: "What is the difference between a cosmetic update and a full remodel?",
		a: "A cosmetic update refreshes surfaces and fixtures within the existing layout — typically $2,500–$6,000. A full remodel strips to the studs and rebuilds everything: a full bathroom remodel typically runs $12,000–$30,000, and a full kitchen remodel typically runs $25,000–$60,000. We help you identify which scope makes sense for your goals and budget.",
	},
	{
		q: "How long does a bathroom remodel take?",
		a: "A cosmetic refresh takes 1–2 days. A mid-range update takes 3–7 days. A full gut remodel takes 1–3 weeks. We confirm the exact timeline during your free estimate based on scope.",
	},
	{
		q: "Can you match my existing tile or grout?",
		a: "We color-match grout before starting any repair or regrout project. For tile, an exact match depends on whether the same tile is still available. We bring samples to the walkthrough so you can confirm the match before we order.",
	},
	{
		q: "How long does a tub-to-shower conversion take?",
		a: "A prefab insert conversion takes 1–2 days. A custom tile walk-in shower takes 3–5 days including tile cure time. We confirm the timeline during your free estimate based on the specific scope.",
	},
	{
		q: "Can we do the kitchen and bathroom at the same time?",
		a: "Yes, and it often saves money on mobilization costs. We schedule both together when possible. The kitchen typically stays usable throughout — bathroom access is limited only during tile cure days.",
	},
	{
		q: "Is your kitchen and bathroom work covered by a warranty?",
		a: "Yes. All Norbilt kitchen and bathroom work is backed by a written flat-rate estimate. If caulk fails, tile lifts, or any installed fixture has a workmanship issue, we return and fix it at no charge within the warranty period.",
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
		{ "@id": "https://www.norbilt.com/#business" },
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
	title: "Kitchen & Bath Remodeling in Vancouver, WA | Norbilt",
	description:
		"Kitchen and bathroom remodeling in Clark County. Full bath remodels typically $12k–$30k, kitchens $25k–$60k. Free written estimate. Lic. NORBI**741CS.",
	alternates: {
		canonical: "https://www.norbilt.com/services/kitchen-bath",
	},
	openGraph: {
		title: "Kitchen & Bath Remodeling in Vancouver, WA | Norbilt",
		description:
			"Kitchen and bathroom remodeling in Clark County. Full bath remodels typically $12k–$30k, kitchens $25k–$60k.",
		url: "https://www.norbilt.com/services/kitchen-bath",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [
			{
				url: "https://www.norbilt.com/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "Kitchen & Bathroom Remodeling Vancouver WA | Norbilt",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Kitchen & Bath Remodeling in Vancouver, WA | Norbilt",
		description:
			"Kitchen and bathroom remodeling in Clark County. Full bath remodels typically $12k–$30k, kitchens $25k–$60k.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function KitchenBathPage() {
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
						"name": "Kitchen & Bathroom Remodeling in Vancouver WA",
						"provider": { "@id": "https://www.norbilt.com/#business" },
						"areaServed": "Clark County, WA",
						"description": "Full gut remodels, tub-to-shower conversions, vanity and tile replacements, backsplash installs, and cosmetic refreshes by a licensed WA contractor throughout Clark County. Written flat-rate estimate.",
						"serviceType": "Kitchen & Bathroom Remodeling",
						"url": "https://www.norbilt.com/services/kitchen-bath"
					}),
					}}
				/>
				<div className="overflow-hidden bg-[#FDFCFB]">

			{/* HERO */}
			{/* paddingTop reserves the real fixed-header height (+24px) so the badge/H1 never render under the header — see --header-h in globals.css / Navigation.tsx */}
			<section
				className="relative min-h-[80vh] flex items-center overflow-hidden"
				style={{ paddingTop: "calc(var(--header-h) + 24px)", paddingBottom: "8rem" }}
			>
				<div className="absolute inset-0 z-0">
					<Image
						src="/remodel-images/IMG_7646.jpg"
						alt="Kitchen and bathroom remodeling contractor in Vancouver WA"
						fill
						priority
						sizes="100vw"
						className="object-cover object-center"
					/>
					<div className="absolute inset-0 bg-linear-to-r from-[#14201D] via-[#14201D]/85 to-transparent" />
				</div>

				<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
					<div className="max-w-4xl space-y-6">
						<div className="flex items-center gap-3">
							<span className="px-4 py-1 bg-[#FFB800] text-black text-xs font-black uppercase tracking-widest rounded">
								Vancouver WA · Clark County
							</span>
						</div>

						<h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase">
							Kitchen Renovation & <br />
							<span className="text-[#FFB800]">Bath Remodeling</span>
						</h1>

						<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
							From full gut remodels, tub-to-shower conversions, vanity and tile replacements, kitchen updates, and cosmetic refreshes — Norbilt handles every level of kitchen and bathroom remodeling in Clark County. Licensed WA contractor, backed by a written flat-rate estimate.
						</p>

						<div className="pt-4">
							<Link
								href="/contact"
								className="inline-flex items-center gap-3 px-10 py-5 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-2xl"
							>
								Remodel Kitchen/Bath
								<ArrowRight className="w-5 h-5" />
							</Link>
						</div>
						<p className="text-white/60 text-sm font-bold mt-3">
							Need it fixed this week? Call {" "}<a href="tel:+13602169920" className="text-[#FFB800] font-bold hover:underline">(360) 216-9920</a>
						</p>
					</div>
				</div>
			</section>

			<Breadcrumbs items={[{ name: "Services", href: "/services" }, { name: "Kitchen & Bath Remodeling" }]} />
			<div className="bg-[#FDFCFB] border-b border-gray-100">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex flex-wrap items-center gap-x-6 gap-y-2">
					<Link
						href="/services/kitchen-remodel"
						className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-[#FFB800] transition-colors"
					>
						Planning just a kitchen? See kitchen remodeling →
					</Link>
					<Link
						href="/services/bathroom-remodel"
						className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-[#FFB800] transition-colors"
					>
						Just a bathroom? See bathroom remodeling →
					</Link>
				</div>
			</div>
			<PillarToc items={tocItems} />

			{/* AUTHOR & DATE BAR */}
			<div className="bg-[#1F2E2B] border-b border-white/10 py-3 px-6">
				<div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-sm text-[#A7C4B5]">
					<a href="/about" className="font-bold text-[#FFB800] hover:text-white transition-colors">By Andrey</a>
					<span>· WA Licensed General Contractor · Norbilt · Updated June 2026</span>
				</div>
			</div>

			<ProofStrip />

			{/* VALUE PROPOSITION */}
			<section className="py-24 lg:py-32 bg-white">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="grid lg:grid-cols-2 gap-20 items-center">
						<div className="space-y-8">
							<h2 className="text-4xl lg:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter leading-none">
								Kitchen & Bath Remodeling <br />
								<span className="text-[#2D5A3D]">by a Licensed Contractor in Vancouver, WA</span>
							</h2>

							<p className="text-gray-600 text-lg font-medium leading-relaxed">
								Kitchens and bathrooms drive more home value than any other room — and they're the first places buyers look. Norbilt specializes in <strong>kitchen and bathroom remodeling</strong> at every scope in Clark County: full gut remodels, tub-to-shower conversions, vanity and tile upgrades, and targeted cosmetic refreshes. We focus on what actually moves the needle on home value.
							</p>

							<p className="text-gray-600 font-medium leading-relaxed">
								As a licensed general contractor in Clark County, we do work that
								unlicensed handymen legally cannot — including permitted plumbing
								and electrical. Every project includes a free written estimate and
								a written flat-rate estimate.
							</p>

							<div className="flex items-center gap-4 p-6 bg-[#F8F6F3] rounded-2xl border-l-8 border-[#FFB800]">
								<BadgeCheck className="w-8 h-8 text-[#2D5A3D] shrink-0" />
								<div>
									<p className="text-sm font-black uppercase tracking-widest text-[#1F2E2B]">
										Written Flat-Rate Estimate on all kitchen & bath work.
									</p>
									<Link
										href="/remodel-promise"
										className="text-xs font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors mt-1 inline-block"
									>
										Every remodel is backed by the Norbilt Remodel Promise →
									</Link>
								</div>
							</div>
						</div>

						<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
							<div className="bg-[#F8F6F3] p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
								<h3 className="font-black text-[#1F2E2B] uppercase tracking-tight text-xl mb-6 flex items-center gap-2">
									<Layout className="w-5 h-5 text-[#2D5A3D]" /> Kitchen
								</h3>
								<ul className="space-y-4">
									{[
										"Custom Backsplashes",
										"Cabinet Hardware & Doors",
										"Under-Mount Sink Swaps",
										"Countertop Replacement",
										"Designer Lighting",
									].map((li) => (
										<li
											key={li}
											className="flex items-center gap-2 text-sm font-bold text-gray-600"
										>
											<div className="w-1.5 h-1.5 bg-[#FFB800] rounded-full" />
											{li}
										</li>
									))}
								</ul>
							</div>

							<div className="bg-[#1F2E2B] p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
								<Droplets className="absolute -right-4 -bottom-4 w-24 h-24 text-white/5" />
								<h3 className="font-black text-[#FFB800] uppercase tracking-tight text-xl mb-6 flex items-center gap-2">
									<Waves className="w-5 h-5" /> Bathroom
								</h3>
								<ul className="space-y-4">
									{[
										"Vanity & Mirror Sets",
										"Tub-to-Shower Conversion",
										"Tile & Grout Work",
										"High-Efficiency Toilets",
										"Caulk & Waterproofing",
									].map((li) => (
										<li
											key={li}
											className="flex items-center gap-2 text-sm font-bold text-[#A7C4B5]"
										>
											<div className="w-1.5 h-1.5 bg-[#FFB800] rounded-full" />
											{li}
										</li>
									))}
								</ul>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* SCOPE OF WORK */}
			<section id="cost" className="py-24 bg-[#1F2E2B] text-white scroll-mt-28">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<h2 className="text-4xl font-black uppercase tracking-tighter mb-4">
						Project Scopes We Handle
					</h2>
					<p className="text-white/60 font-medium mb-12 max-w-2xl">
						From a single-day cosmetic update to a full gut remodel — every project gets a free written estimate before any work begins.
					</p>
					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
						{serviceTypes.map((type, i) => (
							<div
								key={i}
								className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[#FFB800] transition-colors group"
							>
								<h3 className="text-lg font-black uppercase tracking-tight group-hover:text-[#FFB800] transition-colors mb-4">
									{type.name}
								</h3>
								<p className="text-white/60 text-sm leading-relaxed">
									{type.description}
								</p>
							</div>
						))}
					</div>
					<p className="mt-10 text-[#FFB800]/70 text-sm font-bold">
						Wondering what your project will cost? See the full{" "}
						<Link href="/pricing" className="underline hover:text-white transition-colors">
							Clark County pricing guide
						</Link>{" "}
						or our{" "}
						<Link href="/blog/kitchen-remodel-cost-clark-county-wa" className="underline hover:text-[#FFB800] transition-colors">
							2026 cost guide →
						</Link>
					</p>
				</div>
			</section>

			<LeadFormSection service="Kitchen & Bath Remodel" />

			{/* TIMELINE TABLE */}
			<section id="timeline" className="py-24 bg-white scroll-mt-28">
				<div className="max-w-5xl mx-auto px-6 lg:px-8">
					<div className="text-center mb-12">
						<span className="text-[#FFB800] font-black uppercase tracking-[0.3em] text-sm">Project Timelines</span>
						<h2 className="mt-3 text-3xl md:text-4xl font-black text-[#1F2E2B] uppercase tracking-tighter">
							How Long Does a Kitchen or Bathroom Remodel Take?
						</h2>
						<p className="mt-4 text-gray-600 max-w-xl mx-auto font-medium">
							Timeline depends on scope, permit requirements, and material lead times. Here's what to expect for each project type in Clark County.
						</p>
					</div>
					<div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
						<table className="w-full text-sm">
							<thead className="bg-[#1F2E2B] text-white">
								<tr>
									<th className="text-left px-6 py-4 font-black uppercase tracking-wider">Scope</th>
									<th className="text-left px-6 py-4 font-black uppercase tracking-wider">Timeline</th>
									<th className="text-left px-6 py-4 font-black uppercase tracking-wider hidden md:table-cell">Biggest Variable</th>
								</tr>
							</thead>
							<tbody>
								{[
									{ scope: "Cosmetic Refresh", timeline: "1–2 days", variable: "None — no permit, no materials lead time" },
									{ scope: "Backsplash Installation", timeline: "1–2 days", variable: "Tile availability; most in stock at local suppliers" },
									{ scope: "Cabinet & Countertop Update", timeline: "3–7 days", variable: "Countertop template + fabrication (typically 5–10 days after measure)" },
									{ scope: "Tub-to-Shower Conversion (prefab insert)", timeline: "1–2 days", variable: "Insert availability; common sizes usually ship within a week" },
									{ scope: "Tub-to-Shower Conversion (custom tile)", timeline: "4–6 days", variable: "Tile cure time (24–48 hrs before grouting, 48 hrs before use)" },
									{ scope: "Mid-Range Bathroom Update", timeline: "1–2 weeks", variable: "Vanity and tile lead time; permit if plumbing moves" },
									{ scope: "Full Gut Bathroom Remodel", timeline: "2–4 weeks", variable: "Permit (1–3 weeks), tile and fixture lead time" },
									{ scope: "Kitchen Mid-Range Remodel", timeline: "2–4 weeks", variable: "Cabinet lead time (2–6 weeks from order); countertop template" },
									{ scope: "Full Kitchen Gut Remodel", timeline: "4–8 weeks", variable: "Cabinet lead time is the critical path; permits if plumbing or electrical moves" },
								].map((row, i) => (
									<tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F8F6F3]"}>
										<td className="px-6 py-4 font-black text-[#1F2E2B]">{row.scope}</td>
										<td className="px-6 py-4 font-black text-[#2D5A3D] whitespace-nowrap">{row.timeline}</td>
										<td className="px-6 py-4 text-gray-500 text-xs hidden md:table-cell">{row.variable}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<p className="text-sm text-gray-400 italic mt-4">
						Timelines start from project kickoff, not from when you first reach out. Cabinet lead time is the most common schedule driver — Norbilt orders materials as soon as the scope is confirmed.
					</p>
				</div>
			</section>

			{/* CAPABILITIES SECTION */}
			<section id="capabilities" className="py-24 lg:py-32 bg-[#F8F6F3] scroll-mt-28">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
					<SectionHeader
						eyebrow="Our Process"
						title="Clean, Efficient Upgrades"
						description="Designed for busy Clark County households who value precision and speed."
					/>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
						{[
							{
								icon: Droplets,
								title: "Plumbing Fixtures",
								text: "Modernize with designer faucets and shower systems — precision installed with zero-leak guarantees.",
							},
							{
								icon: Layout,
								title: "Tile & Backsplashes",
								text: "Precision-cut tile with professional-grade waterproofing for kitchens and master baths.",
							},
							{
								icon: Hammer,
								title: "Vanity & Mirror Sets",
								text: "Removal of dated cabinets and seamless installation of modern vanities, stone tops, and integrated lighting.",
							},
							{
								icon: Waves,
								title: "Moisture Protection",
								text: "Professional re-caulking and grout sealing to prevent mold and structural water damage.",
							},
						].map((item, i) => (
							<div
								key={i}
								className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group border-b-4 border-transparent hover:border-[#FFB800]"
							>
								<div className="w-14 h-14 bg-[#F8F6F3] rounded-2xl flex items-center justify-center mb-8 mx-auto group-hover:bg-[#1F2E2B] transition-colors">
									<item.icon className="w-7 h-7 text-[#2D5A3D] group-hover:text-[#FFB800]" />
								</div>
								<h3 className="font-black text-[#1F2E2B] uppercase tracking-tight mb-4 leading-none">
									{item.title}
								</h3>
								<p className="text-sm text-gray-600 font-medium leading-relaxed">
									{item.text}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* PHOTOS */}
			<section id="photos" className="py-24 bg-[#1F2E2B] scroll-mt-28">
				<div className="max-w-5xl mx-auto px-6 lg:px-8 space-y-16">
					<div>
						<div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
							<div>
								<p className="text-[#FFB800] font-black uppercase tracking-widest text-sm mb-2">Portfolio</p>
								<h2 className="text-3xl font-black text-white">See Our Kitchen & Bath Work</h2>
							</div>
							<Link
								href="/portfolio"
								className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-[#FFB800] hover:text-white transition-colors shrink-0"
							>
								View Full Portfolio <ArrowRight className="w-4 h-4" />
							</Link>
						</div>
						<PillarPhotos pillarId="bathroom" />
					</div>
					<div>
						<p className="text-[#A7C4B5] font-black uppercase tracking-widest text-xs mb-6">Kitchen Projects</p>
						<PillarPhotos pillarId="kitchen" />
					</div>
				</div>
			</section>

			{/* REVIEWS */}
			<section id="reviews" className="py-24 bg-[#14201D] scroll-mt-28">
				<div className="max-w-5xl mx-auto px-6 lg:px-8">
					<p className="text-sm font-black uppercase tracking-widest text-[#FFB800] mb-3">What Clark County Homeowners Say</p>
					<h2 className="text-3xl font-black text-white mb-12">Real Reviews from Real Projects</h2>
					<PillarReviews serviceLabels={["Bathroom Remodel", "Bathroom Tile", "Remodeling"]} />
				</div>
			</section>

			{/* FAQ SECTION */}
			<section id="faq" className="py-24 bg-white scroll-mt-28">
				<div className="max-w-4xl mx-auto px-6">
					<h2 className="text-4xl font-black text-[#1F2E2B] uppercase tracking-tighter mb-4">
						Frequently Asked Questions
					</h2>
					<p className="text-gray-500 font-medium mb-12">
						Kitchen & bathroom updates in Vancouver WA and Clark County.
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
						Kitchen & Bath Updates by City
					</p>
					<div className="flex flex-wrap gap-3">
						{cities.map((city) => (
							<Link
								key={city.slug}
								href={`/locations/${city.slug}/kitchen-bath`}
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
					<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-4">Related Cost Guides</p>
					<div className="flex flex-wrap gap-x-8 gap-y-3">
						<Link href="/blog/bathroom-remodel-cost-clark-county-wa" className="text-sm font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors flex items-center gap-1">Bathroom Remodel Cost in Clark County WA: 2026 Guide <span aria-hidden>→</span></Link>
					<Link href="/blog/kitchen-remodel-cost-clark-county-wa" className="text-sm font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors flex items-center gap-1">Kitchen Remodel Cost in Clark County WA: 2026 Guide <span aria-hidden>→</span></Link>
					<Link href="/blog/bathtub-to-shower-conversion-cost-clark-county-wa" className="text-sm font-bold text-[#2D5A3D] hover:text-[#FFB800] transition-colors flex items-center gap-1">Bathtub to Shower Conversion Cost in Clark County WA <span aria-hidden>→</span></Link>
					</div>
				</div>
			</section>

			{/* FINAL CTA */}
			<section className="py-24 lg:py-40">
				<div className="max-w-7xl mx-auto px-6">
					<div className="bg-[#1F2E2B] rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden border-b-12 border-[#FFB800] shadow-2xl">
						<div className="relative z-10 max-w-3xl mx-auto space-y-8">
							<h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
								Refresh Your Space <br />
								<span className="text-[#FFB800]">Without The Chaos</span>
							</h2>
							<p className="text-[#A7C4B5] text-xl font-medium max-w-xl mx-auto">
								Free estimate, honest pricing, and a 1-year warranty on every job.
								Contact us to walk through your project.
							</p>

							<div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
								<Link
									href="/contact"
									className="px-12 py-6 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl"
								>
									Remodel Kitchen/Bath
								</Link>
								<Link
									href="tel:+13602169920"
									className="px-12 py-6 border-2 border-white/20 text-white font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-3"
								>
									<Phone className="w-5 h-5" /> 360.216.9920
								</Link>
							</div>
						</div>
					</div>
				</div>
			</section>

			<LeadFormSection service="Kitchen & Bath Remodel" />
		</div>
		</>
	);
}
