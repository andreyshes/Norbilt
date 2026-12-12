import Link from "next/link";
import Image from "next/image";
import {
	ArrowRight,
	Phone,
	ShieldCheck,
	BadgeCheck,
	Home,
	Layers,
	Paintbrush,
	Hammer,
	DollarSign,
	CheckCircle2,
} from "lucide-react";

const faqs = [
	{
		q: "What's the difference between home renovation and home remodeling?",
		a: "Home renovation typically means updating existing spaces — new flooring, fresh trim, updated fixtures and bathrooms — without changing the layout. Remodeling usually means changing structure or layout: removing a wall, reconfiguring a kitchen, relocating plumbing. Norbilt handles both. If your project is multi-room cosmetic updates, that's renovation. If you're reconfiguring a kitchen or bath, that's a remodel. We'll tell you which category your project falls into on the walkthrough.",
	},
	{
		q: "What does a home renovation typically include?",
		a: "A typical Clark County home renovation might combine new LVP flooring throughout the main level, crown molding and updated baseboard trim in the living areas, a bathroom cosmetic refresh (new vanity, tile surround, fixtures), a kitchen cosmetic update (countertops, backsplash, hardware), and updated lighting throughout. We scope the full list during a site walkthrough and price it as a single coordinated project.",
	},
	{
		q: "Should I renovate before selling my home?",
		a: "Often yes, but the right updates depend on your price point and local market. The best-ROI pre-sale projects in Clark County are typically flooring replacement, fresh trim and paint, bathroom cosmetic refreshes, and kitchen hardware and countertop updates. We've done pre-sale prep for many local homeowners and will tell you honestly which updates are worth it at your price point.",
	},
	{
		q: "Can you work in phases over several months?",
		a: "Yes. Phased renovation scopes are common — many homeowners prefer to spread out the work and cost. We document the full scope upfront so the pricing is established, then schedule phases as your timeline and budget allow.",
	},
	{
		q: "How much does home renovation cost in Clark County?",
		a: "Cost depends on scope. A single-room cosmetic update runs roughly $800–$5,000. A multi-room renovation covering flooring, trim, bathroom, and kitchen cosmetics might run $12,000–$35,000. Full whole-home renovation with structural work runs higher. We provide free written flat-rate estimates — no vague ranges, no surprise changes.",
	},
	{
		q: "What permits are needed for home renovation in Clark County?",
		a: "Most cosmetic renovations — flooring, trim, fixtures, cabinet hardware, countertops — don't require permits. Work that affects structure, plumbing, or electrical typically does. We determine permit needs on the walkthrough and handle the application through the appropriate jurisdiction: City of Vancouver, City of Camas, City of Battle Ground, Clark County Community Development, or other Clark County jurisdictions.",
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
				{ "@type": "ListItem", position: 3, name: "Home Renovation", item: "https://www.norbilt.com/services/home-renovation" },
			],
		},
		{
			"@type": "LocalBusiness",
			name: "Norbilt",
			url: "https://www.norbilt.com/services/home-renovation",
			telephone: "+1-3602169920",
			areaServed: "Clark County, WA",
			description:
				"Home renovation contractor in Vancouver WA and Clark County. Multi-room updates, pre-sale prep, flooring, trim, bathroom and kitchen cosmetic renovations. WA Lic. NORBI**741CS.",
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
	title: "Home Renovation Vancouver WA | Multi-Room Updates | Norbilt",
	description:
		"Licensed home renovation contractor in Vancouver WA and Clark County. Flooring, trim, bathroom updates, kitchen refreshes, pre-sale prep. Free written estimate. WA Lic. NORBI**741CS.",
	alternates: {
		canonical: "https://www.norbilt.com/services/home-renovation",
	},
	openGraph: {
		title: "Home Renovation Vancouver WA | Norbilt",
		description:
			"Licensed home renovation in Vancouver WA — flooring, trim, bathroom and kitchen updates across multiple rooms. Free written estimate.",
		url: "https://www.norbilt.com/services/home-renovation",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630, alt: "Home Renovation Vancouver WA | Norbilt" }],
	},
	twitter: {
		card: "summary_large_image",
		title: "Home Renovation Vancouver WA | Norbilt",
		description: "Licensed home renovation in Vancouver WA — flooring, trim, bathroom and kitchen updates across multiple rooms. Free written estimate.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function HomeRenovationPage() {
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
						name: "Home Renovation in Vancouver WA",
						provider: { "@id": "https://www.norbilt.com/#business" },
						areaServed: "Clark County, WA",
						description:
							"Licensed home renovation contractor serving Clark County WA. Multi-room updates, pre-sale prep, flooring, trim, bathroom and kitchen cosmetic renovations.",
						serviceType: "Home Renovation",
						url: "https://www.norbilt.com/services/home-renovation",
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">

				{/* HERO */}
				<section className="relative min-h-[75vh] flex items-center overflow-hidden">
					<div className="absolute inset-0 z-0">
						<Image
							src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&auto=format&fit=crop&q=60"
							alt="Home renovation in progress — fresh flooring and trim in a Clark County home"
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
								<span className="text-[#FFB800]">Renovation</span> <br />
								Vancouver, WA
							</h1>

							<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
								Whole-home interior updates, multi-room projects, and pre-sale prep — one contractor, one estimate, one crew from flooring to finish trim.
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
							{ icon: DollarSign, text: "Written Flat-Rate Estimate" },
							{ icon: CheckCircle2, text: "1-Year Workmanship Warranty" },
						].map(({ icon: Icon, text }) => (
							<div key={text} className="flex items-center gap-3">
								<Icon className="text-[#FFB800] w-5 h-5" />
								<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">{text}</span>
							</div>
						))}
					</div>
				</section>

				{/* WHAT IS HOME RENOVATION */}
				<section className="py-20 lg:py-28">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-16 items-start">
							<div className="space-y-6">
								<h2 className="text-4xl md:text-5xl font-black text-[#1F2E2B] leading-tight tracking-tight uppercase">
									What Is Home Renovation?
								</h2>
								<p className="text-lg text-gray-700 leading-relaxed">
									Home renovation is the process of updating existing spaces — refreshing finishes, replacing worn materials, and improving livability without necessarily moving walls or reconfiguring layouts. For Clark County homeowners, renovation typically means bringing an older home up to current standards: new flooring, fresh trim packages, updated bathrooms and kitchens, and improved lighting throughout.
								</p>
								<p className="text-lg text-gray-700 leading-relaxed">
									The key distinction from full remodeling is scope: renovation preserves your home's existing structure and layout while replacing the surfaces and finishes you interact with every day. It's the most cost-effective way to dramatically improve a home's feel and value without the disruption of a full gut remodel.
								</p>
								<p className="text-lg text-gray-700 leading-relaxed">
									Norbilt handles renovation scopes across multiple rooms as a single coordinated project. Instead of scheduling and managing four separate contractors for flooring, trim, bathroom, and kitchen work, you have one crew, one estimate, and one point of contact.
								</p>
								<div className="pt-4 border-l-4 border-[#FFB800] pl-6">
									<p className="text-[#1F2E2B] font-bold italic">
										Want the full gut remodel scope? See our <Link href="/remodeling" className="text-[#2D5A3D] hover:text-[#FFB800] underline">remodeling services page</Link> — both options get a written estimate.
									</p>
								</div>
							</div>

							<div className="grid grid-cols-2 gap-4">
								{[
									{ icon: Home, label: "Whole-Home Updates", desc: "Flooring, trim, fixtures, and surfaces refreshed across all rooms in one coordinated scope" },
									{ icon: Paintbrush, label: "Multi-Room Projects", desc: "One estimate, one crew, no separate contractor coordination required from you" },
									{ icon: Hammer, label: "Pre-Sale Prep", desc: "Targeted updates that improve listing photos and first impressions for Clark County buyers" },
									{ icon: Layers, label: "Phased Renovation", desc: "Full scope documented upfront, work scheduled in phases as your timeline and budget allow" },
								].map(({ icon: Icon, label, desc }) => (
									<div key={label} className="p-6 bg-[#F8F6F3] rounded-2xl border border-gray-100">
										<Icon className="w-7 h-7 text-[#2D5A3D] mb-3" />
										<h3 className="font-black text-[#1F2E2B] text-sm uppercase tracking-wide mb-2">{label}</h3>
										<p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</section>

				{/* WHAT WE RENOVATE */}
				<section className="py-20 bg-[#1F2E2B]">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-12">
							What We Renovate
						</h2>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
							{[
								{
									title: "Flooring",
									desc: "LVP, engineered hardwood, tile, and carpet replacement throughout the home — with subfloor repair, transitions, and baseboard reinstall included.",
									link: "/services/flooring",
								},
								{
									title: "Trim & Finish Carpentry",
									desc: "Full trim packages: crown molding, baseboard, door and window casing, wainscoting, and built-ins — the details that make a renovation look finished.",
									link: "/services/finish-carpentry",
								},
								{
									title: "Bathroom Updates",
									desc: "Vanity replacement, new tile, shower surround refresh, fixture updates, and accessory upgrades — cosmetic to full gut depending on scope.",
									link: "/services/kitchen-bath",
								},
								{
									title: "Kitchen Cosmetics",
									desc: "New countertops, backsplash, cabinet hardware, sink and faucet, and lighting upgrades — a significantly updated kitchen without cabinet replacement.",
									link: "/services/kitchen-bath",
								},
								{
									title: "Lighting & Fixtures",
									desc: "Ceiling fan replacement, recessed lighting, pendant lighting at existing boxes, and bathroom fixture upgrades throughout the home.",
									link: "/services/lighting",
								},
								{
									title: "Doors & Hardware",
									desc: "Interior door replacement with new hardware, door casing, and paint — plus exterior door updates where needed.",
									link: "/services/door-window",
								},
							].map(({ title, desc, link }) => (
								<div key={title} className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-[#FFB800]/40 transition-colors">
									<h3 className="font-black text-[#FFB800] text-sm uppercase tracking-wide mb-3">{title}</h3>
									<p className="text-[#A7C4B5] text-sm leading-relaxed mb-4">{desc}</p>
									<Link href={link} className="text-xs font-black uppercase tracking-widest text-white hover:text-[#FFB800] transition-colors">
										Learn More →
									</Link>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* HOW IT WORKS */}
				<section className="py-20 lg:py-28">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl md:text-4xl font-black text-[#1F2E2B] uppercase tracking-tight mb-12">
							How a Renovation Project Works
						</h2>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
							{[
								{
									number: "01",
									title: "Walkthrough & Full Scope",
									desc: "We walk every room you want updated, document the scope, and identify what needs to happen in what order.",
								},
								{
									number: "02",
									title: "Written Flat-Rate Estimate",
									desc: "You get one written price covering the full multi-room scope — not per room, not hourly, not a vague range.",
								},
								{
									number: "03",
									title: "Permit Determination",
									desc: "Most cosmetic renovations don't require permits. We identify what does and handle the application if needed.",
								},
								{
									number: "04",
									title: "Phased or Full Execution",
									desc: "We work room by room, minimizing disruption. You can be home throughout most renovation work.",
								},
								{
									number: "05",
									title: "Daily Updates on Multi-Day Jobs",
									desc: "For larger scopes, you get a status update at the end of each day and can reach us directly throughout.",
								},
								{
									number: "06",
									title: "Final Walkthrough",
									desc: "Before we leave, we walk every item with you. The site is clean, every scope item is closed, and your 1-year warranty starts.",
								},
							].map(({ number, title, desc }) => (
								<div key={number} className="flex gap-5">
									<span className="text-4xl font-black text-[#FFB800]/25 leading-none shrink-0">{number}</span>
									<div>
										<h3 className="font-black text-[#1F2E2B] uppercase tracking-wide text-sm mb-2">{title}</h3>
										<p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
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

				{/* RELATED SERVICES */}
				<section className="py-20">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight mb-8">Related Services</h2>
						<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
							{[
								{ label: "Full Remodeling", href: "/remodeling", desc: "Kitchen, bath, and structural remodels" },
								{ label: "Finish Carpentry", href: "/services/finish-carpentry", desc: "Crown molding, trim, wainscoting" },
								{ label: "Flooring", href: "/services/flooring", desc: "LVP, tile, hardwood installation" },
								{ label: "Kitchen & Bath", href: "/services/kitchen-bath", desc: "Full gut remodels and cosmetic refreshes" },
								{ label: "Home Additions", href: "/services/home-additions", desc: "Room additions and garage conversions" },
								{ label: "General Contractor", href: "/services/general-contractor", desc: "Licensed GC for larger scopes with permits" },
								{ label: "Handyman", href: "/services/handyman", desc: "Single-trade punch list repairs" },
								{ label: "Lighting", href: "/services/lighting", desc: "Fixture swaps and recessed lighting" },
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
							Home Renovation by City
						</h2>
						<div className="flex flex-wrap gap-3">
							{cities.map(({ slug, name }) => (
								<Link
									key={slug}
									href={`/locations/${slug}/home-renovation`}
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
							Ready to Update Your Home?
						</h2>
						<p className="text-[#1F2E2B]/80 text-lg font-medium max-w-2xl mx-auto">
							We walk your home, assess the full scope across every room, and give you a written flat-rate estimate — free, no obligation.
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
