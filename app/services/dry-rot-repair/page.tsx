import Link from "next/link";
import Image from "next/image";
import LeadFormSection from "@/app/components/LeadFormSection";
import {
	ArrowRight,
	Phone,
	ShieldCheck,
	BadgeCheck,
	Wrench,
	AlertTriangle,
	Search,
	DollarSign,
	CheckCircle2,
} from "lucide-react";

const faqs = [
	{
		q: "What is dry rot?",
		a: "Despite the name, dry rot is caused by moisture — specifically fungal decay that occurs when wood is repeatedly exposed to water and can't dry out. The fungi consume the wood's cellulose, leaving it brown, crumbly, and structurally weak. In Clark County's wet climate, dry rot is most common in exterior trim, window and door sills, siding, wood near foundation walls, and deck framing.",
	},
	{
		q: "How do I know if I have dry rot?",
		a: "Common signs: wood that feels soft or spongy when pressed, paint peeling or bubbling from interior pressure, brown crumbly texture when you probe the wood with a screwdriver, visible dark discoloration on exterior trim, and gaps forming between trim pieces. The screwdriver test is the best on-site check — if the tip sinks into wood without resistance, rot is present.",
	},
	{
		q: "Do you fix the source of moisture that caused the rot?",
		a: "Yes — this is the most important part. Replacing rotted wood without addressing the moisture source means the new wood will rot too. We identify where the water is entering — failed caulk, missing flashing, improper window installation, low grading, sprinkler spray — and correct it before or during the repair.",
	},
	{
		q: "What wood do you use for dry rot repair?",
		a: "For exterior trim and siding, we use paint-grade wood appropriate to the application — often cedar or treated lumber for areas with high moisture exposure, or standard pine primed on all six sides for protected areas. We don't use rot-prone wood or leave cut ends unsealed.",
	},
	{
		q: "Can you repair just part of a rotted window sill?",
		a: "Sometimes. If rot is limited to a portion of a sill or trim board, we can excise the damaged section and splice in new material. For sills where the structural integrity is compromised, we replace the full sill. We'll tell you which approach is appropriate — partial repair is faster and less expensive when it's structurally valid.",
	},
	{
		q: "How long does dry rot repair take?",
		a: "A typical dry rot repair — removing rotted trim, addressing the moisture source, and installing new material — takes half a day to a full day per location. If multiple areas need repair (several windows, a full fascia run), it may take 2–3 days. We give you a written scope and timeline with the estimate.",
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
				{ "@type": "ListItem", position: 3, name: "Dry Rot Repair", item: "https://www.norbilt.com/services/dry-rot-repair" },
			],
		},
		{
			"@type": "LocalBusiness",
			name: "Norbilt",
			url: "https://www.norbilt.com/services/dry-rot-repair",
			telephone: "+1-3602169920",
			areaServed: "Clark County, WA",
			description:
				"Dry rot repair in Vancouver WA and Clark County. Source identification, full rot removal, and new material installation. WA Lic. NORBI**741CS.",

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
	title: "Dry Rot Repair Vancouver WA | Norbilt",
	description:
		"Licensed dry rot repair in Vancouver WA and Clark County. We find the moisture source, remove all rotted wood, and install new material. WA Lic.",
	alternates: {
		canonical: "https://www.norbilt.com/services/dry-rot-repair",
	},
	openGraph: {
		title: "Dry Rot Repair Vancouver WA | Norbilt",
		description:
			"Licensed dry rot repair in Clark County — source identification, full rot removal, new material install. Free written estimate.",
		url: "https://www.norbilt.com/services/dry-rot-repair",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630, alt: "Dry Rot Repair Vancouver WA | Norbilt" }],
	},
	twitter: {
		card: "summary_large_image",
		title: "Dry Rot Repair Vancouver WA | Norbilt",
		description: "Licensed dry rot repair in Clark County — source identification, full rot removal, new material install. Free written estimate.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function DryRotRepairPage() {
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
						name: "Dry Rot Repair in Vancouver WA",
						provider: { "@id": "https://www.norbilt.com/#business" },
						areaServed: "Clark County, WA",
						description: "Source-first dry rot repair throughout Clark County WA. We identify the moisture entry point, remove all rotted material, and install properly sealed new wood.",
						serviceType: "Dry Rot Repair",
						url: "https://www.norbilt.com/services/dry-rot-repair",
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">

				{/* HERO */}
				<section className="relative min-h-[70vh] flex items-center overflow-hidden">
					<div className="absolute inset-0 z-0">
						<Image
							src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&auto=format&fit=crop&q=60"
							alt="Dry rot repair — removing deteriorated exterior trim on a Clark County home"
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
									Clark County WA · WA Lic. NORBI**741CS
								</span>
							</div>

							<h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase">
								Dry Rot <br />
								<span className="text-[#FFB800]">Repair</span> <br />
								Clark County
							</h1>

							<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
								Source identification first. We find where moisture enters, remove all rotted material, and replace with properly sealed new wood.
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
							{ icon: Search, text: "Source Identified First" },
							{ icon: DollarSign, text: "Written Flat-Rate Estimate" },
							{ icon: CheckCircle2, text: "Clark County WA" },
						].map(({ icon: Icon, text }) => (
							<div key={text} className="flex items-center gap-3">
								<Icon className="text-[#FFB800] w-5 h-5" />
								<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">{text}</span>
							</div>
						))}
					</div>
				</section>

				{/* WHERE WE FIND IT */}
				<section className="py-20 lg:py-28">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-16">
							<div className="space-y-6">
								<h2 className="text-3xl md:text-4xl font-black text-[#1F2E2B] uppercase tracking-tight">
									Why Clark County Homes Get Dry Rot
								</h2>
								<p className="text-lg text-gray-700 leading-relaxed">
									Vancouver averages roughly 40 inches of rain a year, and totals climb as you head north and east — Salmon Creek and Battle Ground see noticeably more. Much of it falls as low-grade drizzle that finds its way into joints, gaps, and improperly caulked surfaces. Builder-grade homes in Clark County often have insufficient flashing around windows and doors, exposed end grain on trim boards, and horizontal surfaces where water pools.
								</p>
								<p className="text-lg text-gray-700 leading-relaxed">
									The result: dry rot can appear in exterior trim on homes that weren't detailed correctly from the start — the timeline varies depending on exposure, orientation, and how well original end grain was sealed. It spreads slowly until discovered — which is why a screwdriver inspection of window sills and door frames every few years is worth doing.
								</p>
								<p className="text-lg text-gray-700 leading-relaxed">
									The mistake most contractors make is replacing the rotted wood without correcting the moisture entry point. That's why we start by identifying where water is getting in before we touch anything else.
								</p>
							</div>

							<div className="space-y-4">
								<h3 className="font-black text-[#1F2E2B] uppercase tracking-wide text-sm mb-6">Common Dry Rot Locations</h3>
								{[
									{ location: "Window Sills & Aprons", why: "Horizontal surfaces that hold water; exposed end grain at corners" },
									{ location: "Door Frames & Sills", why: "Entry point for wind-driven rain; often improperly flashed" },
									{ location: "Exterior Trim & Fascia", why: "End grain at cuts; paint failure exposes wood to moisture" },
									{ location: "Deck Framing", why: "Posts and joists in contact with or near soil; pooling on flat surfaces" },
									{ location: "Siding Near Foundation", why: "Splash-back from low grading or hardscape up against the house" },
									{ location: "Roof-to-Wall Junctions", why: "Missing or failed step flashing lets water into wall cavities" },
								].map(({ location, why }) => (
									<div key={location} className="flex items-start gap-4 p-4 bg-[#F8F6F3] rounded-xl">
										<AlertTriangle className="w-5 h-5 text-[#FFB800] shrink-0 mt-0.5" />
										<div>
											<p className="font-black text-[#1F2E2B] text-sm">{location}</p>
											<p className="text-xs text-gray-500 mt-0.5">{why}</p>
										</div>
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
							How We Repair Dry Rot
						</h2>
						<div className="grid md:grid-cols-4 gap-8">
							{[
								{ number: "01", title: "Find the Moisture Source", desc: "Probe affected areas, trace water path, identify entry points — caulk, flashing, grading, or sprinkler spray." },
								{ number: "02", title: "Remove All Rotted Material", desc: "Cut back to sound wood. Rot fungi spread through hyphae — partial removal leaves the problem." },
								{ number: "03", title: "Fix the Source", desc: "Re-flash, re-caulk, or redirect drainage before installing any new wood." },
								{ number: "04", title: "Install & Seal", desc: "New material installed, all end grain sealed, primed on all six sides, caulked at all joints." },
							].map(({ number, title, desc }) => (
								<div key={number} className="flex gap-4">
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
								Learn to identify dry rot before it spreads:{" "}
								<Link href="/blog/dry-rot-repair-signs-pacific-northwest-homes" className="text-[#FFB800] font-bold hover:text-white transition-colors">
									Signs of Dry Rot in Pacific Northwest Homes →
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
								{ label: "Construction Defect Repair", href: "/services/construction-defect-repair", desc: "Water damage and builder defect repair" },
								{ label: "Deck Repair", href: "/services/deck-repair", desc: "Structural deck repair and board replacement" },
								{ label: "Drywall Repair", href: "/services/drywall-repair", desc: "Post-water drywall rebuild and texture matching" },
								{ label: "Home Repair", href: "/services/home-repair", desc: "General exterior and interior home repairs" },
							].map(({ label, href, desc }) => (
								<Link key={label} href={href} className="p-5 bg-[#F8F6F3] rounded-2xl border border-gray-100 hover:border-[#2D5A3D] transition-colors group">
									<p className="font-black text-[#1F2E2B] text-xs uppercase tracking-wide group-hover:text-[#2D5A3D] transition-colors mb-1">{label}</p>
									<p className="text-xs text-gray-500">{desc}</p>
								</Link>
							))}
						</div>
					</div>
				</section>

				{/* CTA */}
				<section className="py-20 bg-[#FFB800]">
					<div className="max-w-4xl mx-auto px-6 text-center space-y-6">
						<h2 className="text-4xl md:text-5xl font-black text-[#1F2E2B] uppercase tracking-tight">
							Found Soft Wood or Rotted Trim?
						</h2>
						<p className="text-[#1F2E2B]/80 text-lg font-medium max-w-2xl mx-auto">
							We assess, find the source, remove the rot completely, and restore the finish — written estimate before we start.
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


				<LeadFormSection service="Dry Rot Repair" />
			</div>
		</>
	);
}
