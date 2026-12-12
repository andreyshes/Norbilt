import Link from "next/link";
import Image from "next/image";
import {
	ArrowRight,
	Phone,
	ShieldCheck,
	BadgeCheck,
	Layers,
	Hammer,
	DollarSign,
	CheckCircle2,
} from "lucide-react";

const faqs = [
	{
		q: "What is crown molding installation?",
		a: "Crown molding is a decorative trim profile installed at the junction of walls and ceilings. It frames rooms, adds architectural detail, and visually raises the ceiling line. Profiles range from simple 3-inch cove to elaborate multi-piece built-up assemblies. We install everything from standard paint-grade profiles to custom stacked crown with multiple components.",
	},
	{
		q: "How much does crown molding installation cost in Vancouver WA?",
		a: "Crown molding installation in Clark County typically runs $8–$18 per linear foot installed, depending on profile complexity, ceiling height, and room shape. A standard 12×14 living room might be $450–$900 fully installed. Built-up stacked crown and coffered ceiling details run higher. We provide free written estimates — the number is based on your specific room, not a generic average.",
	},
	{
		q: "What's the difference between coped and mitered inside corners?",
		a: "Mitered inside corners (two pieces cut at 45°) look fine initially but open as wood expands and contracts seasonally, leaving visible gaps within the first year. Coped corners — where one piece is cut to follow the profile of the other — stay tight year-round. Norbilt copes all inside corners as standard practice. It takes longer but produces joints that last.",
	},
	{
		q: "Can crown molding be installed in rooms with cathedral or vaulted ceilings?",
		a: "Yes, but it requires spring-angle calculations and compound miter cuts — significantly more complex than standard flat-ceiling installation. We handle vaulted crown installation, though we recommend a site walkthrough before quoting since every vault is different.",
	},
	{
		q: "Do you install wainscoting and chair rail too?",
		a: "Yes. We install traditional raised-panel wainscoting, beadboard, board and batten, chair rail, and picture rail. These are frequently done as part of the same trim package as crown molding — one project, one visit, one consistent finish.",
	},
	{
		q: "What is built-up or stacked crown molding?",
		a: "Built-up crown is a multi-piece assembly that combines flat crown, cove, bed, and other profile pieces stacked together to create a thicker, more architectural look. It's commonly used in formal dining rooms, master bedrooms, and home offices. The result looks similar to historic millwork you'd find in older craftsman and colonial homes. It takes longer to install but creates a significantly more finished appearance.",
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
				{ "@type": "ListItem", position: 3, name: "Crown Molding", item: "https://www.norbilt.com/services/crown-molding" },
			],
		},
		{
			"@type": "LocalBusiness",
			name: "Norbilt",
			url: "https://www.norbilt.com/services/crown-molding",
			telephone: "+1-3602169920",
			areaServed: "Vancouver WA, Camas WA",
			description:
				"Crown molding and trim installation in Vancouver WA and Camas. Coped joints, wainscoting, built-up crown, casing, and baseboard. WA Lic. NORBI**741CS.",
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
];

export const metadata = {
	title: "Crown Molding Installation Vancouver WA | Coped Joints | Norbilt",
	description:
		"Crown molding installation in Vancouver WA and Camas. Coped inside corners, wainscoting, built-up crown, chair rail, and full trim packages. Licensed finish carpenter. Free written estimate.",
	alternates: {
		canonical: "https://www.norbilt.com/services/crown-molding",
	},
	openGraph: {
		title: "Crown Molding Installation Vancouver WA | Norbilt",
		description:
			"Crown molding and trim installation in Vancouver WA — coped joints, wainscoting, built-up profiles. Licensed. Free written estimate.",
		url: "https://www.norbilt.com/services/crown-molding",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630, alt: "Crown Molding Installation Vancouver WA | Norbilt" }],
	},
	twitter: {
		card: "summary_large_image",
		title: "Crown Molding Installation Vancouver WA | Norbilt",
		description: "Crown molding and trim installation in Vancouver WA — coped joints, wainscoting, built-up profiles. Licensed. Free written estimate.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function CrownMoldingPage() {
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
						name: "Crown Molding Installation in Vancouver WA",
						provider: { "@id": "https://www.norbilt.com/#business" },
						areaServed: ["Vancouver, WA", "Camas, WA"],
						description:
							"Crown molding and trim installation in Vancouver WA and Camas. Coped corners, wainscoting, built-up crown, chair rail, and full custom trim packages.",
						serviceType: "Crown Molding Installation",
						url: "https://www.norbilt.com/services/crown-molding",
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">

				{/* HERO */}
				<section className="relative min-h-[75vh] flex items-center overflow-hidden">
					<div className="absolute inset-0 z-0">
						<Image
							src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&auto=format&fit=crop&q=60"
							alt="Crown molding installation in a Vancouver WA home — coped corners, clean finish"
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
									Vancouver & Camas WA · WA Lic. NORBI**741CS
								</span>
							</div>

							<h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase">
								Crown <br />
								<span className="text-[#FFB800]">Molding</span> <br />
								Vancouver, WA
							</h1>

							<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
								Coped inside corners, tight miters, hand-fit to your walls. Crown molding, wainscoting, casing, and built-up profiles — ready to paint when we leave.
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
						<span>· WA Licensed Finish Carpenter · Norbilt · Updated December 2026</span>
					</div>
				</div>

				{/* TRUST STRIP */}
				<section className="py-8 bg-[#1F2E2B] text-white">
					<div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-6">
						{[
							{ icon: ShieldCheck, text: "WA Lic. NORBI**741CS" },
							{ icon: Layers, text: "Coped Inside Corners" },
							{ icon: DollarSign, text: "Written Flat-Rate Estimate" },
							{ icon: CheckCircle2, text: "Ready to Paint When We Leave" },
						].map(({ icon: Icon, text }) => (
							<div key={text} className="flex items-center gap-3">
								<Icon className="text-[#FFB800] w-5 h-5" />
								<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">{text}</span>
							</div>
						))}
					</div>
				</section>

				{/* WHY CROWN MOLDING */}
				<section className="py-20 lg:py-28">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-16 items-start">
							<div className="space-y-6">
								<h2 className="text-4xl md:text-5xl font-black text-[#1F2E2B] leading-tight tracking-tight uppercase">
									Why Crown Molding Changes a Room
								</h2>
								<p className="text-lg text-gray-700 leading-relaxed">
									Crown molding does something subtle but significant: it draws the eye up, makes ceilings feel taller, and frames rooms with a finished quality that builder-grade homes rarely have from the start. The same room with and without crown molding reads as a different tier of home.
								</p>
								<p className="text-lg text-gray-700 leading-relaxed">
									The difference between good and mediocre crown molding installation isn't visible in photos — it's in the joints. Inside corners that are mitered (two 45° cuts meeting in the middle) look fine when new but open up as the house moves seasonally. Coped corners — where one piece is cut to follow the profile of the other — stay tight indefinitely. Norbilt copes every inside corner as standard practice. It's slower, but it's the right way.
								</p>
								<p className="text-lg text-gray-700 leading-relaxed">
									A standard room can typically be completed — crown installed, nails filled, ready to paint — in a single day. We work in Vancouver and Camas for crown molding and trim installations.
								</p>
								<div className="pt-4 border-l-4 border-[#FFB800] pl-6">
									<p className="text-[#1F2E2B] font-bold italic">
										Want the full trim package? See our <Link href="/services/finish-carpentry" className="text-[#2D5A3D] hover:text-[#FFB800] underline">finish carpentry page</Link> for baseboards, casing, wainscoting, and built-ins.
									</p>
								</div>
							</div>

							<div className="grid grid-cols-1 gap-4">
								{[
									{
										title: "Standard Crown Molding",
										desc: "Single-piece paint-grade or MDF crown, available in 3–6 inch profiles. The right choice for most rooms. Installed in one day, ready to paint.",
									},
									{
										title: "Built-Up / Stacked Crown",
										desc: "Multi-piece assemblies combining cove, flat, and crown profiles for a more architectural look — common in formal dining rooms, master suites, and home offices.",
									},
									{
										title: "Wainscoting & Chair Rail",
										desc: "Traditional raised-panel, beadboard, or board-and-batten wainscoting paired with chair rail. Often done in the same project as crown for a full trim package.",
									},
									{
										title: "Coffered Ceiling Details",
										desc: "Grid beam boxes installed on the ceiling using trim components. High visual impact — transforms a plain ceiling into an architectural feature.",
									},
								].map(({ title, desc }) => (
									<div key={title} className="p-6 bg-[#F8F6F3] rounded-2xl border border-gray-100">
										<h3 className="font-black text-[#1F2E2B] uppercase tracking-wide text-sm mb-2">{title}</h3>
										<p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</section>

				{/* PROCESS */}
				<section className="py-20 bg-[#1F2E2B]">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl font-black text-white uppercase tracking-tight mb-12">
							How We Install Crown Molding
						</h2>
						<div className="grid md:grid-cols-3 gap-8">
							{[
								{
									number: "01",
									title: "Measure Every Wall & Angle",
									desc: "We measure the actual wall and ceiling angles in your room — not every room is 90°, and we account for that before cutting.",
								},
								{
									number: "02",
									title: "Cope Inside Corners",
									desc: "Every inside corner is coped — not mitered — for joints that stay tight as the house moves seasonally. Outside corners are precision-mitered.",
								},
								{
									number: "03",
									title: "Nail, Fill & Leave Ready to Paint",
									desc: "Pieces are nailed at studs and ceiling joists, nail holes filled and sanded, and the room is left ready for paint — no extra visit needed.",
								},
							].map(({ number, title, desc }) => (
								<div key={number} className="flex gap-5">
									<span className="text-5xl font-black text-[#FFB800]/25 leading-none shrink-0">{number}</span>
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
						<div className="mt-8 p-6 bg-[#1F2E2B] rounded-2xl">
							<p className="text-[#A7C4B5] text-sm">
								For cost details and what to expect:{" "}
								<Link href="/blog/crown-molding-installation-cost-vancouver-wa" className="text-[#FFB800] font-bold hover:text-white transition-colors">
									Crown Molding Installation Cost in Vancouver WA →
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
								{ label: "Finish Carpentry", href: "/services/finish-carpentry", desc: "Full trim packages: baseboards, casing, wainscoting" },
								{ label: "Home Renovation", href: "/services/home-renovation", desc: "Multi-room updates including trim and flooring" },
								{ label: "Handyman", href: "/services/handyman", desc: "Single-trade trim repairs and small installs" },
								{ label: "Kitchen & Bath", href: "/services/kitchen-bath", desc: "Kitchen and bathroom remodels with new trim" },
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
							Crown Molding Installation — Service Areas
						</h2>
						<div className="flex flex-wrap gap-3">
							{cities.map(({ slug, name }) => (
								<Link
									key={slug}
									href={`/locations/${slug}/crown-molding`}
									className="px-5 py-2.5 bg-white/10 rounded-full text-[#A7C4B5] text-sm font-bold hover:bg-[#FFB800] hover:text-black transition-all"
								>
									{name}
								</Link>
							))}
						</div>
						<p className="text-[#A7C4B5]/60 text-xs mt-4">Crown molding installation currently served in Vancouver and Camas. Contact us for other Clark County areas.</p>
					</div>
				</section>

				{/* CTA */}
				<section className="py-20 bg-[#FFB800]">
					<div className="max-w-4xl mx-auto px-6 text-center space-y-6">
						<h2 className="text-4xl md:text-5xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Ready for Clean Crown Molding?
						</h2>
						<p className="text-[#1F2E2B]/80 text-lg font-medium max-w-2xl mx-auto">
							We measure your rooms, give you a written estimate, and install crown molding with coped corners — ready to paint when we leave.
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
