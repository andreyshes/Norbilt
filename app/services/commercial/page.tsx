import Link from "next/link";
import Image from "next/image";
import {
	ArrowRight,
	Phone,
	ShieldCheck,
	BadgeCheck,
	Building2,
	Wrench,
	Clock,
	FileText,
	DollarSign,
	CheckCircle2,
} from "lucide-react";

const faqs = [
	{
		q: "What commercial work does Norbilt handle?",
		a: "We handle tenant improvement work (drywall, flooring, trim, paint prep), restroom partition and accessory installs, door and hardware repair and replacement, drywall and ceiling tile repair, and general punch list and maintenance work for commercial properties in Clark County. We also work as a subcontractor for national facility management companies on a per-task basis.",
	},
	{
		q: "Can you work after hours for occupied businesses?",
		a: "Yes. We schedule around business hours for active retail, office, and hospitality locations. Early morning, evening, and weekend scheduling is available. We stage materials in advance and work efficiently to minimize any disruption to your operations.",
	},
	{
		q: "Do you provide a certificate of insurance for commercial work?",
		a: "Yes. Norbilt carries $1M in liability insurance and can provide a COI naming your property management company or general contractor as additional insured on request.",
	},
	{
		q: "Do you work as a subcontractor for facility management companies?",
		a: "Yes. We have worked as a local subcontractor for facility management programs in Clark County. We can submit our license, insurance, and work history for vendor onboarding on request.",
	},
	{
		q: "What is tenant improvement work?",
		a: "Tenant improvement (TI) work covers the modifications made to a commercial space when a new tenant moves in or a lease is renewed — new drywall partitions, flooring replacement, door installation, restroom updates, and finish work to match the tenant's requirements. Norbilt handles TI scopes under our WA general contractor license.",
	},
	{
		q: "What areas in Clark County do you serve for commercial work?",
		a: "Vancouver, Camas, Ridgefield, Battle Ground, Washougal, Hazel Dell, Salmon Creek, Orchards, and Mill Plain. We focus commercial service on the urban and suburban commercial corridors of Clark County.",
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
				{ "@type": "ListItem", position: 3, name: "Commercial", item: "https://www.norbilt.com/services/commercial" },
			],
		},
		{
			"@type": "LocalBusiness",
			name: "Norbilt",
			url: "https://www.norbilt.com/services/commercial",
			telephone: "+1-3602169920",
			areaServed: "Clark County, WA",
			description:
				"Commercial handyman and building maintenance in Clark County WA. Tenant improvements, door repair, drywall, restroom accessories. COI available. After-hours scheduling. WA Lic. NORBI**741CS.",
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
	{ slug: "hazel-dell", name: "Hazel Dell" },
	{ slug: "salmon-creek", name: "Salmon Creek" },
	{ slug: "orchards", name: "Orchards" },
	{ slug: "mill-plain", name: "Mill Plain" },
];

export const metadata = {
	title: "Commercial Handyman Vancouver WA | Facility Maintenance | Norbilt",
	description:
		"Licensed commercial handyman and building maintenance in Vancouver WA and Clark County. Tenant improvements, door repair, drywall, restroom accessories. COI available. After-hours scheduling. WA Lic. NORBI**741CS.",
	alternates: {
		canonical: "https://www.norbilt.com/services/commercial",
	},
	openGraph: {
		title: "Commercial Handyman Vancouver WA | Norbilt",
		description:
			"Licensed commercial handyman in Vancouver WA — tenant improvements, facility maintenance, door repair, drywall. COI available. After-hours scheduling.",
		url: "https://www.norbilt.com/services/commercial",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630, alt: "Commercial Handyman Vancouver WA | Norbilt" }],
	},
	twitter: {
		card: "summary_large_image",
		title: "Commercial Handyman Vancouver WA | Norbilt",
		description: "Licensed commercial handyman in Vancouver WA — tenant improvements, facility maintenance, door repair, drywall. COI available.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function CommercialPage() {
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
						name: "Commercial Handyman & Building Maintenance in Vancouver WA",
						provider: { "@id": "https://www.norbilt.com/#business" },
						areaServed: "Clark County, WA",
						description:
							"Licensed commercial handyman and building maintenance services in Clark County WA. Tenant improvements, door repair, drywall, restroom accessories, after-hours available.",
						serviceType: "Commercial Handyman",
						url: "https://www.norbilt.com/services/commercial",
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">

				{/* HERO */}
				<section className="relative min-h-[75vh] flex items-center overflow-hidden">
					<div className="absolute inset-0 z-0">
						<Image
							src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&auto=format&fit=crop&q=60"
							alt="Commercial building maintenance and tenant improvement work in Clark County"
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
									Clark County WA · COI Available · WA Lic. NORBI**741CS
								</span>
							</div>

							<h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase">
								Commercial <br />
								<span className="text-[#FFB800]">Maintenance</span> <br />
								Clark County
							</h1>

							<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
								Tenant improvements, facility maintenance, door and hardware repair, drywall — licensed contractor, COI available, after-hours scheduling.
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
							{ icon: FileText, text: "COI Available" },
							{ icon: Clock, text: "After-Hours Available" },
							{ icon: CheckCircle2, text: "Licensed & Bonded" },
						].map(({ icon: Icon, text }) => (
							<div key={text} className="flex items-center gap-3">
								<Icon className="text-[#FFB800] w-5 h-5" />
								<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">{text}</span>
							</div>
						))}
					</div>
				</section>

				{/* SERVICES */}
				<section className="py-20 lg:py-28">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl md:text-4xl font-black text-[#1F2E2B] uppercase tracking-tight mb-4">
							Commercial Services
						</h2>
						<p className="text-lg text-gray-600 mb-12 max-w-3xl">
							Norbilt serves property managers, facility management companies, and business owners in Clark County's commercial and retail corridors.
						</p>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
							{[
								{
									title: "Tenant Improvements",
									desc: "Drywall partitions, flooring, trim, paint prep, and door installation for new tenant move-ins and lease renewals. We work from your TI scope or build one.",
								},
								{
									title: "Door & Hardware Repair",
									desc: "Commercial door adjustment, closer replacement, hardware repair, lockset replacement, and threshold and sweep installation. Same-day service often available.",
								},
								{
									title: "Drywall & Ceiling Repair",
									desc: "Hole patching, drywall replacement, ceiling tile replacement, texture matching, and water stain repair — ready to paint when we leave.",
								},
								{
									title: "Restroom Accessories",
									desc: "Grab bar installation, partition repair, paper dispenser and towel holder mounts, and ADA accessory upgrades.",
								},
								{
									title: "Facility Punch Lists",
									desc: "Multi-item punch list work for property managers — we work through a full list in a single scheduled visit to minimize trips and invoices.",
								},
								{
									title: "Subcontractor Work",
									desc: "We work as a licensed local subcontractor for national and regional facility management programs. Vendor onboarding documentation available on request.",
								},
							].map(({ title, desc }) => (
								<div key={title} className="p-6 bg-[#F8F6F3] rounded-2xl border border-gray-100">
									<h3 className="font-black text-[#1F2E2B] uppercase tracking-wide text-sm mb-3">{title}</h3>
									<p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* WHY COMMERCIAL */}
				<section className="py-20 bg-[#1F2E2B]">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl font-black text-white uppercase tracking-tight mb-12">
							Why Property Managers Choose Norbilt
						</h2>
						<div className="grid md:grid-cols-2 gap-8">
							{[
								{
									title: "Licensed in Washington State",
									desc: "WA Contractor License NORBI**741CS. We can legally take on commercial scopes, pull permits when required, and operate as a licensed subcontractor.",
								},
								{
									title: "COI Available",
									desc: "We carry $1M in liability insurance and can provide a certificate of insurance naming your company as additional insured — a standard requirement for most commercial properties.",
								},
								{
									title: "After-Hours Scheduling",
									desc: "We work around your tenants. Early morning, evening, and weekend scheduling is available for occupied retail, office, and hospitality spaces.",
								},
								{
									title: "Written Estimates",
									desc: "Every scope gets a written flat-rate estimate before work starts. No time-and-materials billing, no surprise invoices at close-out.",
								},
							].map(({ title, desc }) => (
								<div key={title} className="flex gap-5">
									<CheckCircle2 className="text-[#FFB800] w-6 h-6 shrink-0 mt-1" />
									<div>
										<h3 className="font-black text-white uppercase tracking-wide text-sm mb-2">{title}</h3>
										<p className="text-[#A7C4B5] text-sm leading-relaxed">{desc}</p>
									</div>
								</div>
							))}
						</div>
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
					</div>
				</section>

				{/* CITY LINKS */}
				<section className="py-16 bg-[#1F2E2B]">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-xl font-black text-white uppercase tracking-tight mb-6">
							Commercial Service Areas
						</h2>
						<div className="flex flex-wrap gap-3">
							{cities.map(({ slug, name }) => (
								<Link
									key={slug}
									href={`/locations/${slug}/commercial`}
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
							Commercial Work Done Right
						</h2>
						<p className="text-[#1F2E2B]/80 text-lg font-medium max-w-2xl mx-auto">
							Property managers and facility teams — call or submit your scope and we'll get you a written estimate with after-hours scheduling options.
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
