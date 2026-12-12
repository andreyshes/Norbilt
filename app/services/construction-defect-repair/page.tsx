import Link from "next/link";
import Image from "next/image";
import {
	ArrowRight,
	Phone,
	ShieldCheck,
	BadgeCheck,
	Wrench,
	AlertTriangle,
	FileText,
	Search,
	DollarSign,
	CheckCircle2,
} from "lucide-react";

const faqs = [
	{
		q: "What is construction defect repair?",
		a: "Construction defect repair addresses problems left by poor or incorrect original construction — gaps in flashing, improperly installed windows or doors, inadequate waterproofing, wood that was set in moisture, incorrectly installed subfloor or structural members, and builder shortcuts that caused water intrusion or structural movement. Norbilt identifies the defect, removes damaged material, corrects the underlying issue, and restores the finish.",
	},
	{
		q: "What is dry rot and what does repair involve?",
		a: "Dry rot is fungal decay in wood caused by repeated moisture exposure. In Clark County's wet climate, it's most common in exterior trim, window and door sills, siding, and any wood in contact with the ground or exposed to drainage issues. Repair involves removing all rotted wood, treating adjacent areas, and replacing with new material — typically paint-grade or moisture-resistant wood appropriate to the location. We identify the moisture source first to prevent recurrence.",
	},
	{
		q: "Do you do mold remediation or water extraction?",
		a: "No — Norbilt handles repair and rebuild after water damage, not emergency extraction or mold remediation. Those require specialized equipment and certification. We work after a mitigation company has extracted water and dried the structure. We rebuild drywall, flooring, trim, and finish work once the area is cleared.",
	},
	{
		q: "Can you help document damage for an insurance claim?",
		a: "We provide detailed written scopes of repair describing the damage found, its likely cause, and the work required to restore it. Many Clark County homeowners have used our documentation to support homeowner's insurance or HOA warranty claims. We are not public adjusters and do not negotiate with insurers on your behalf.",
	},
	{
		q: "Do you repair window and door leaks?",
		a: "Yes. Window and door leak repair is one of the most common calls in Clark County's wet climate. We identify the entry point — often failed flashing, caulk, or improper installation — fix the source, and restore any interior damage to drywall, trim, or flooring.",
	},
	{
		q: "What if the damage is from a previous contractor's poor work?",
		a: "We document the original defect and what it caused, provide a written scope of proper repair, and restore the affected area. If you need documentation for a warranty claim or dispute, our written scope describes both the defect and the correct repair method.",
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
				{ "@type": "ListItem", position: 3, name: "Construction Defect Repair", item: "https://www.norbilt.com/services/construction-defect-repair" },
			],
		},
		{
			"@type": "LocalBusiness",
			name: "Norbilt",
			url: "https://www.norbilt.com/services/construction-defect-repair",
			telephone: "+1-3602169920",
			areaServed: "Clark County, WA",
			description:
				"Construction defect and water damage repair in Vancouver WA and Clark County. Dry rot, water intrusion, builder defects, post-mitigation rebuild. WA Lic. NORBI**741CS.",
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
	title: "Construction Defect & Water Damage Repair Vancouver WA | Norbilt",
	description:
		"Construction defect repair, dry rot removal, and water damage rebuild in Vancouver WA and Clark County. Identify the source, fix it right, restore the finish. Licensed. Free written estimate.",
	alternates: {
		canonical: "https://www.norbilt.com/services/construction-defect-repair",
	},
	openGraph: {
		title: "Construction Defect Repair Vancouver WA | Norbilt",
		description:
			"Construction defect and water damage repair in Clark County — dry rot, builder defects, water intrusion, post-mitigation rebuild. Free written estimate.",
		url: "https://www.norbilt.com/services/construction-defect-repair",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630, alt: "Construction Defect Repair Vancouver WA | Norbilt" }],
	},
	twitter: {
		card: "summary_large_image",
		title: "Construction Defect Repair Vancouver WA | Norbilt",
		description: "Construction defect and water damage repair in Clark County — dry rot, builder defects, water intrusion, post-mitigation rebuild.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function ConstructionDefectRepairPage() {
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
						name: "Construction Defect Repair in Vancouver WA",
						provider: { "@id": "https://www.norbilt.com/#business" },
						areaServed: "Clark County, WA",
						description:
							"Construction defect and water damage repair services in Clark County WA. Dry rot, water intrusion, builder defects, post-mitigation drywall, flooring, and trim rebuild.",
						serviceType: "Construction Defect Repair",
						url: "https://www.norbilt.com/services/construction-defect-repair",
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">

				{/* HERO */}
				<section className="relative min-h-[75vh] flex items-center overflow-hidden">
					<div className="absolute inset-0 z-0">
						<Image
							src="https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=900&auto=format&fit=crop&q=60"
							alt="Contractor repairing water-damaged drywall in a Clark County home"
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

							<h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tighter uppercase">
								Construction <br />
								<span className="text-[#FFB800]">Defect</span> &amp; <br />
								Water Damage Repair
							</h1>

							<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
								Dry rot, water intrusion, builder defects, and post-mitigation rebuild — we find the source, fix it correctly, and restore the finish.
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
							{ icon: Search, text: "Source Identification First" },
							{ icon: FileText, text: "Written Scope of Repair" },
							{ icon: CheckCircle2, text: "1-Year Workmanship Warranty" },
						].map(({ icon: Icon, text }) => (
							<div key={text} className="flex items-center gap-3">
								<Icon className="text-[#FFB800] w-5 h-5" />
								<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">{text}</span>
							</div>
						))}
					</div>
				</section>

				{/* WHAT WE REPAIR */}
				<section className="py-20 lg:py-28">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl md:text-4xl font-black text-[#1F2E2B] uppercase tracking-tight mb-4">
							What We Repair
						</h2>
						<p className="text-lg text-gray-600 mb-12 max-w-3xl">
							Clark County's wet climate and high volume of tract-built homes mean construction defects and water damage are common. Here's what we fix:
						</p>
						<div className="grid md:grid-cols-2 gap-8">
							{[
								{
									title: "Dry Rot & Wood Rot",
									desc: "Fungal decay in exterior trim, window sills, door frames, siding, and any wood exposed to recurring moisture. We remove all rotted material, treat adjacent areas, and replace with appropriate weather-resistant material. We identify the moisture source that caused the rot before closing the wall.",
									icon: AlertTriangle,
								},
								{
									title: "Water Intrusion Repair",
									desc: "Failed window flashing, incorrectly installed doors, gaps in building envelope, and roof-to-wall transitions that allow water entry. We trace the source, correct the flashing or sealing issue, and rebuild any interior damage — drywall, insulation, trim, and flooring.",
									icon: Wrench,
								},
								{
									title: "Builder Defect Repair",
									desc: "Poor workmanship from original construction or previous contractors: incorrectly installed subfloor that squeaks or flexes, out-of-plumb door frames, improperly set windows that stick or leak, and trim that was nailed but not properly coped or sealed.",
									icon: Search,
								},
								{
									title: "Post-Mitigation Rebuild",
									desc: "After a water mitigation company extracts water, dries framing, and clears the area, Norbilt comes in for the rebuild: hang and finish drywall, replace flooring and underlayment, reinstall trim and casings, and restore the space to pre-loss condition.",
									icon: CheckCircle2,
								},
							].map(({ title, desc, icon: Icon }) => (
								<div key={title} className="p-8 bg-[#F8F6F3] rounded-2xl border border-gray-100">
									<div className="flex items-center gap-3 mb-4">
										<div className="w-10 h-10 bg-[#1F2E2B] rounded-xl flex items-center justify-center">
											<Icon className="w-5 h-5 text-[#FFB800]" />
										</div>
										<h3 className="font-black text-[#1F2E2B] uppercase tracking-wide">{title}</h3>
									</div>
									<p className="text-gray-700 text-sm leading-relaxed">{desc}</p>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* PROCESS */}
				<section className="py-20 bg-[#1F2E2B]">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl font-black text-white uppercase tracking-tight mb-12">
							Our Repair Process
						</h2>
						<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
							{[
								{
									number: "01",
									title: "Source Assessment",
									desc: "We identify where water is entering or where the defect originated — not just what it damaged.",
								},
								{
									number: "02",
									title: "Full Damage Extent",
									desc: "We document all affected material — sometimes damage extends further than visible signs suggest.",
								},
								{
									number: "03",
									title: "Written Scope",
									desc: "You receive a written scope describing the defect, the cause, and every item of repair — useful for insurance and warranty claims.",
								},
								{
									number: "04",
									title: "Fix & Restore",
									desc: "We correct the source issue first, then restore framing, drywall, flooring, and trim to finished condition.",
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

				{/* SIGNS OF DAMAGE */}
				<section className="py-20">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tight mb-8">
							Signs You May Have a Construction Defect or Water Damage Issue
						</h2>
						<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
							{[
								"Soft or spongy spots on the floor near exterior walls",
								"Staining or discoloration around window or door frames",
								"Paint bubbling or peeling near window sills",
								"Musty smell in walls or below windows",
								"Visible rot or dark discoloration on exterior trim",
								"Doors or windows that stick, especially after rain",
								"Water stains on drywall after heavy rain",
								"Gaps appearing between trim and wall over time",
								"Condensation on walls or in wall cavities",
							].map((sign) => (
								<div key={sign} className="flex items-start gap-3 p-4 bg-[#F8F6F3] rounded-xl">
									<AlertTriangle className="w-5 h-5 text-[#FFB800] shrink-0 mt-0.5" />
									<p className="text-sm text-gray-700">{sign}</p>
								</div>
							))}
						</div>
						<p className="mt-6 text-sm text-gray-500">
							See also: <Link href="/services/dry-rot-repair" className="text-[#2D5A3D] font-bold hover:text-[#FFB800]">Dry Rot Repair</Link> and{" "}
							<Link href="/blog/dry-rot-repair-signs-pacific-northwest-homes" className="text-[#2D5A3D] font-bold hover:text-[#FFB800]">Signs of Dry Rot in Pacific Northwest Homes →</Link>
						</p>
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

				{/* RELATED */}
				<section className="py-20">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight mb-8">Related Services</h2>
						<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
							{[
								{ label: "Dry Rot Repair", href: "/services/dry-rot-repair", desc: "Targeted dry rot removal and wood replacement" },
								{ label: "Drywall Repair", href: "/services/drywall-repair", desc: "Post-water drywall rebuild and texture matching" },
								{ label: "Home Additions", href: "/services/home-additions", desc: "New room additions and garage conversions" },
								{ label: "General Contractor", href: "/services/general-contractor", desc: "Full-scope licensed GC for larger rebuilds" },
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
							Construction Defect Repair by City
						</h2>
						<div className="flex flex-wrap gap-3">
							{cities.map(({ slug, name }) => (
								<Link
									key={slug}
									href={`/locations/${slug}/construction-defect-repair`}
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
							Found Water Damage or a Defect?
						</h2>
						<p className="text-[#1F2E2B]/80 text-lg font-medium max-w-2xl mx-auto">
							We assess, document, and repair — from the source to the finished surface. Free written scope of repair before any work begins.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
							<Link
								href="/contact"
								className="inline-flex items-center gap-3 px-10 py-5 bg-[#1F2E2B] text-[#FFB800] font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl"
							>
								Get Free Assessment <ArrowRight className="w-5 h-5" />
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
