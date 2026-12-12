import Link from "next/link";
import Image from "next/image";
import {
	ArrowRight,
	Phone,
	ShieldCheck,
	BadgeCheck,
	Home,
	PlusSquare,
	FileText,
	Hammer,
	DollarSign,
	CheckCircle2,
	MapPin,
} from "lucide-react";

const faqs = [
	{
		q: "What types of home additions does Norbilt handle?",
		a: "We handle room additions (adding a new room off the existing structure), bump-outs (extending an existing room outward), garage conversions (converting attached or detached garages to conditioned living space), and ADU / in-law suite construction. We do not build second stories or new construction homes.",
	},
	{
		q: "Do home additions require a permit in Clark County?",
		a: "Yes — all room additions, garage conversions, and ADU construction require permits. The permitting jurisdiction depends on your property's location: City of Vancouver, City of Camas, City of Battle Ground, City of Ridgefield, City of Washougal, or Clark County Community Development for unincorporated areas. Norbilt handles the permit application as part of the project.",
	},
	{
		q: "What is a garage conversion and what does it include?",
		a: "A garage conversion transforms an attached or detached garage into conditioned living space — a bedroom, home office, studio, or in-law suite. The scope typically includes insulating and drywalling walls and ceiling, adding a subfloor and finish flooring, installing heat and electrical, adding a window or door as required by code, and finishing the space to match the rest of the home. We handle the full scope under one estimate.",
	},
	{
		q: "What is an ADU or in-law suite?",
		a: "An ADU (Accessory Dwelling Unit) is a secondary residential unit on the same property as a primary home — either attached to the house or in a detached structure like a converted garage or new construction backyard unit. In-law suites are typically attached ADUs within or adjacent to the primary structure. ADU rules vary by jurisdiction in Clark County; we walk through the requirements specific to your address during the estimate walkthrough.",
	},
	{
		q: "How long does a room addition take?",
		a: "Once permits are approved, a typical framed room addition — foundation, framing, rough-in, insulation, drywall, and finish — takes 6–12 weeks depending on scope. Garage conversions with no structural changes run 4–8 weeks. We provide a written schedule during the estimate.",
	},
	{
		q: "Do I need an architect or engineer for a room addition?",
		a: "Usually yes for a room addition — most jurisdictions in Clark County require engineered plans for new structural additions. For garage conversions and simpler scopes, standard plans may suffice. We coordinate with designers and engineers as needed and include that in the project planning conversation.",
	},
];

const schema = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.norbilt.com" },
				{ "@type": "ListItem", position: 2, name: "Services", item: "https://www.norbilt.com/services" },
				{ "@type": "ListItem", position: 3, name: "Home Additions", item: "https://www.norbilt.com/services/home-additions" },
			],
		},
		{
			"@type": "LocalBusiness",
			name: "Norbilt",
			url: "https://www.norbilt.com/services/home-additions",
			telephone: "+1-3602169920",
			areaServed: "Clark County, WA",
			description:
				"Licensed home addition contractor in Vancouver WA and Clark County. Room additions, garage conversions, ADU and in-law suite construction. Permit management included. WA Lic. NORBI**741CS.",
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

export const metadata = {
	title: "Home Additions Vancouver WA | Room Additions & ADUs | Norbilt",
	description:
		"Licensed home addition contractor in Vancouver WA. Room additions, garage conversions, in-law suites & ADUs throughout Clark County. Permit management included. Free written estimate. WA Lic. NORBI**741CS.",
	alternates: {
		canonical: "https://www.norbilt.com/services/home-additions",
	},
	openGraph: {
		title: "Home Additions Vancouver WA | Norbilt",
		description:
			"Licensed room additions, garage conversions & ADUs in Vancouver WA and Clark County. Permit management included. Free written estimate.",
		url: "https://www.norbilt.com/services/home-additions",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630, alt: "Home Additions Vancouver WA | Norbilt" }],
	},
	twitter: {
		card: "summary_large_image",
		title: "Home Additions Vancouver WA | Norbilt",
		description: "Licensed room additions, garage conversions & ADUs in Vancouver WA and Clark County. Permit management included. Free written estimate.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function HomeAdditionsPage() {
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
						name: "Home Additions in Vancouver WA",
						provider: { "@id": "https://www.norbilt.com/#business" },
						areaServed: "Clark County, WA",
						description:
							"Licensed home addition contractor in Clark County WA. Room additions, garage conversions, ADU and in-law suite construction with permit management.",
						serviceType: "Home Addition",
						url: "https://www.norbilt.com/services/home-additions",
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">

				{/* HERO */}
				<section className="relative min-h-[75vh] flex items-center overflow-hidden">
					<div className="absolute inset-0 z-0">
						<Image
							src="https://images.unsplash.com/photo-1503174971373-b1f69850bded?w=900&auto=format&fit=crop&q=60"
							alt="Room addition framing in progress on a Clark County home"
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
								Home <br />
								<span className="text-[#FFB800]">Additions</span> <br />
								Vancouver, WA
							</h1>

							<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
								Room additions, garage conversions, and in-law suites — licensed GC, permit management included, written estimate before any work begins.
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
								Same-week consultations for Clark County locations.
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
						{[
							{ icon: ShieldCheck, text: "WA Lic. NORBI**741CS" },
							{ icon: BadgeCheck, text: "Licensed & Bonded" },
							{ icon: FileText, text: "Permit Management Included" },
							{ icon: CheckCircle2, text: "1-Year Workmanship Warranty" },
						].map(({ icon: Icon, text }) => (
							<div key={text} className="flex items-center gap-3">
								<Icon className="text-[#FFB800] w-5 h-5" />
								<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">{text}</span>
							</div>
						))}
					</div>
				</section>

				{/* ADDITION TYPES */}
				<section className="py-20 lg:py-28">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl md:text-4xl font-black text-[#1F2E2B] uppercase tracking-tight mb-4">
							Types of Home Additions We Build
						</h2>
						<p className="text-lg text-gray-600 mb-12 max-w-3xl">
							Adding space to your Clark County home is one of the highest-ROI investments available. Here are the addition types Norbilt handles:
						</p>
						<div className="grid md:grid-cols-2 gap-8">
							{[
								{
									title: "Room Additions",
									desc: "A fully framed new room built off the existing structure — bedroom, home office, mudroom, or family room. Includes foundation or deck-on-grade depending on scope, full framing, insulation, rough-in, drywall, and all finish work. Requires permits and usually engineered plans.",
									note: "Most popular for: growing families, home office needs, aging-in-place suite",
								},
								{
									title: "Garage Conversions",
									desc: "Converting an attached or detached garage into conditioned living space. Scope typically includes insulating and finishing walls and ceiling, subfloor over concrete, finish flooring, adding heat and electrical, upgrading the garage door opening to a wall or window/door per code, and completing all finish work to match the home.",
									note: "Most popular for: in-law suites, rental ADUs, home offices, studios",
								},
								{
									title: "Bump-Outs",
									desc: "Extending an existing room outward — typically 2–8 feet — without adding a full foundation. Common for small master bath expansions, kitchen extensions, and mudroom additions. Less disruptive than a full addition and faster to permit.",
									note: "Most popular for: master bath, kitchen, dining room expansions",
								},
								{
									title: "ADU / In-Law Suites",
									desc: "Accessory Dwelling Units are a secondary living space on the same property — attached to the main home or in a converted outbuilding. In Clark County, ADU regulations vary by jurisdiction. We discuss the specific rules for your address during the consultation and handle permit coordination.",
									note: "Rules vary by jurisdiction — confirm ADU eligibility at your permit office",
								},
							].map(({ title, desc, note }) => (
								<div key={title} className="p-8 bg-[#F8F6F3] rounded-2xl border border-gray-100">
									<h3 className="font-black text-[#1F2E2B] uppercase tracking-wide mb-4">{title}</h3>
									<p className="text-gray-700 text-sm leading-relaxed mb-4">{desc}</p>
									<p className="text-xs font-bold text-[#2D5A3D] border-l-4 border-[#FFB800] pl-3">{note}</p>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* PROCESS */}
				<section className="py-20 bg-[#1F2E2B]">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-12">
							The Addition Process
						</h2>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
							{[
								{
									number: "01",
									title: "Site Consultation",
									desc: "We walk the property, discuss scope and goals, and identify permit requirements specific to your jurisdiction.",
								},
								{
									number: "02",
									title: "Design Coordination",
									desc: "For scopes requiring engineered plans, we coordinate with a designer or structural engineer. We manage this process so you don't have to.",
								},
								{
									number: "03",
									title: "Permit Application",
									desc: "We submit through the appropriate Clark County jurisdiction and manage the approval process.",
								},
								{
									number: "04",
									title: "Foundation & Framing",
									desc: "Once permitted, construction begins with foundation or structural work and proceeds through framing and rough-in.",
								},
								{
									number: "05",
									title: "Insulation, Drywall & Mechanicals",
									desc: "We coordinate any specialty trades (HVAC, electrical, plumbing) and handle all drywall and insulation ourselves.",
								},
								{
									number: "06",
									title: "Finish & Close-Out",
									desc: "Flooring, trim, paint prep, fixtures, permit close-out inspection, and final walkthrough with you.",
								},
							].map(({ number, title, desc }) => (
								<div key={number} className="flex gap-5">
									<span className="text-4xl font-black text-[#FFB800]/25 leading-none shrink-0">{number}</span>
									<div>
										<h3 className="font-black text-white uppercase tracking-wide text-sm mb-2">{title}</h3>
										<p className="text-[#A7C4B5] text-sm leading-relaxed">{desc}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* PERMIT INFO */}
				<section className="py-20">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl md:text-4xl font-black text-[#1F2E2B] uppercase tracking-tight mb-6">
							Permits for Home Additions in Clark County
						</h2>
						<p className="text-lg text-gray-700 leading-relaxed mb-8 max-w-3xl">
							All room additions and garage conversions in Clark County require a building permit. The correct permit office depends on your property's jurisdiction:
						</p>
						<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
							{[
								{ city: "Vancouver", office: "City of Vancouver Permit Center" },
								{ city: "Camas", office: "City of Camas" },
								{ city: "Battle Ground", office: "City of Battle Ground" },
								{ city: "Ridgefield", office: "City of Ridgefield" },
								{ city: "Washougal", office: "City of Washougal" },
								{ city: "Unincorporated Clark County", office: "Clark County Community Development" },
							].map(({ city, office }) => (
								<div key={city} className="flex items-start gap-3 p-5 bg-[#F8F6F3] rounded-xl">
									<MapPin className="w-5 h-5 text-[#2D5A3D] shrink-0 mt-0.5" />
									<div>
										<p className="font-black text-[#1F2E2B] text-sm">{city}</p>
										<p className="text-xs text-gray-500">{office}</p>
									</div>
								</div>
							))}
						</div>
						<p className="text-sm text-gray-500 mt-6">Norbilt handles all permit applications as part of the project scope. We determine which jurisdiction applies to your property during the initial consultation.</p>
					</div>
				</section>

				{/* FAQ */}
				<section className="py-20 bg-[#F8F6F3]">
					<div className="max-w-4xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl md:text-4xl font-black text-[#1F2E2B] uppercase tracking-tight mb-10">
							Frequently Asked Questions
						</h2>
						<div className="space-y-4">
							{faqs.map((faq, i) => (
								<details key={i} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden">
									<summary className="flex items-center justify-between p-6 cursor-pointer font-black text-[#1F2E2B] text-sm uppercase tracking-wide">
										{faq.q}
										<span className="text-[#2D5A3D] ml-4 shrink-0 group-open:rotate-45 transition-transform">+</span>
									</summary>
									<p className="px-6 pb-6 text-gray-700 text-sm leading-relaxed">{faq.a}</p>
								</details>
							))}
						</div>
						<div className="mt-8 p-6 bg-[#1F2E2B] rounded-2xl">
							<p className="text-[#A7C4B5] text-sm">
								For more on ADU costs and rules in Clark County, see our guide:{" "}
								<Link href="/blog/adu-in-law-suite-guide-clark-county-wa" className="text-[#FFB800] font-bold hover:text-white transition-colors">
									ADU & In-Law Suite Guide for Clark County, WA →
								</Link>
							</p>
						</div>
					</div>
				</section>

				{/* RELATED */}
				<section className="py-20">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight mb-8">Related Services</h2>
						<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
							{[
								{ label: "General Contractor", href: "/services/general-contractor", desc: "Licensed GC for large scopes with permit coordination" },
								{ label: "Home Renovation", href: "/services/home-renovation", desc: "Multi-room interior updates and cosmetic refreshes" },
								{ label: "Full Remodeling", href: "/remodeling", desc: "Kitchen, bath, and structural remodels" },
								{ label: "Construction Defect Repair", href: "/services/construction-defect-repair", desc: "Fixing builder defects and water damage" },
							].map(({ label, href, desc }) => (
								<Link key={label} href={href} className="p-5 bg-[#F8F6F3] rounded-2xl border border-gray-100 hover:border-[#2D5A3D] transition-colors group">
									<p className="font-black text-[#1F2E2B] text-xs uppercase tracking-wide group-hover:text-[#2D5A3D] transition-colors mb-1">{label}</p>
									<p className="text-xs text-gray-500">{desc}</p>
								</Link>
							))}
						</div>
					</div>
				</section>

				{/* CITY LINKS */}
				<section className="py-16 bg-[#1F2E2B]">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-xl font-black text-white uppercase tracking-tight mb-6">
							Home Additions by City
						</h2>
						<div className="flex flex-wrap gap-3">
							{cities.map(({ slug, name }) => (
								<Link
									key={slug}
									href={`/locations/${slug}/home-additions`}
									className="px-5 py-2.5 bg-white/10 rounded-full text-[#A7C4B5] text-sm font-bold hover:bg-[#FFB800] hover:text-black transition-all"
								>
									{name}
								</Link>
							))}
						</div>
					</div>
				</section>

				{/* CTA */}
				<section className="py-20 bg-[#FFB800]">
					<div className="max-w-4xl mx-auto px-6 text-center space-y-6">
						<h2 className="text-4xl md:text-5xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Add Space to Your Home
						</h2>
						<p className="text-[#1F2E2B]/80 text-lg font-medium max-w-2xl mx-auto">
							We walk your property, discuss scope, and give you a written estimate covering the full project — permits, design coordination, and all finish work.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
							<Link
								href="/contact"
								className="inline-flex items-center gap-3 px-10 py-5 bg-[#1F2E2B] text-[#FFB800] font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl"
							>
								Get Free Estimate <ArrowRight className="w-5 h-5" />
							</Link>
							<a
								href="tel:+13602169920"
								className="inline-flex items-center gap-3 px-10 py-5 border-2 border-[#1F2E2B] text-[#1F2E2B] font-black uppercase tracking-widest rounded-xl hover:bg-[#1F2E2B] hover:text-[#FFB800] transition-all"
							>
								<Phone className="w-5 h-5" /> (360) 216-9920
							</a>
						</div>
					</div>
				</section>

			</div>
		</>
	);
}
