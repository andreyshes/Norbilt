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
	DollarSign,
	CheckCircle2,
} from "lucide-react";

const faqs = [
	{
		q: "What does deck repair include?",
		a: "Deck repair can include replacing individual damaged or rotted boards, replacing joists or beams with structural damage, re-securing loose boards and hardware, sistering deteriorated structural members, replacing railings and balusters, re-doing ledger flashing that's failed, and re-staining or sealing a repaired deck. We assess the full scope during a walkthrough and repair only what needs to be repaired — not an automatic replacement push.",
	},
	{
		q: "When should I repair my deck versus replace it?",
		a: "Repair makes sense when the structure (joists, posts, beams, ledger) is sound and only the decking or railings are deteriorated. Replacement makes sense when multiple structural members are rotted, the ledger is improperly flashed or structurally compromised, or repair costs approach replacement costs. We'll give you an honest assessment — including when replacement is the smarter investment. See our blog post on deck repair vs. replacement for more context.",
	},
	{
		q: "Do deck repairs require permits in Clark County?",
		a: "Minor repairs — replacing a few boards, re-securing loose railings, adding a stair board — typically don't require permits. Structural repairs (replacing joists, beams, or ledger connections) and work that changes deck size or height usually do. We determine permit needs on the walkthrough and handle the application if required.",
	},
	{
		q: "What is ledger flashing and why does it fail?",
		a: "The ledger is the board that attaches your deck to your house. Improper ledger flashing — the waterproofing between the ledger and the house's sheathing — is the most common cause of deck-related water intrusion and rot. When it fails, water wicks behind the ledger and into the wall framing and sill plate. Norbilt corrects failed ledger flashing as part of deck structural repair.",
	},
	{
		q: "What type of wood do you use for deck repairs?",
		a: "We match the existing material where possible. For exterior structural members (joists, posts, beams), we use pressure-treated lumber rated for ground contact or above-ground use depending on the application. For decking boards, we can use pressure-treated, cedar, or composite depending on what matches your existing deck and what you prefer.",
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
				{ "@type": "ListItem", position: 3, name: "Deck Repair", item: "https://www.norbilt.com/services/deck-repair" },
			],
		},
		{
			"@type": "LocalBusiness",
			name: "Norbilt",
			url: "https://www.norbilt.com/services/deck-repair",
			telephone: "+1-3602169920",
			areaServed: "Clark County, WA",
			description:
				"Deck repair in Vancouver WA and Clark County. Rotted boards, structural joist and beam repair, ledger flashing, railing repair. WA Lic. NORBI**741CS.",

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
	title: "Deck Repair Vancouver WA | Norbilt",
	description:
		"Licensed deck repair in Vancouver WA and Clark County. Rotted boards, joist and beam repair, ledger flashing, railing repair. Honest repair vs.",
	alternates: {
		canonical: "https://www.norbilt.com/services/deck-repair",
	},
	openGraph: {
		title: "Deck Repair Vancouver WA | Norbilt",
		description:
			"Licensed deck repair in Clark County — rotted boards, structural repair, ledger flashing, railings. Honest repair vs. replace assessment. Free estimate.",
		url: "https://www.norbilt.com/services/deck-repair",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630, alt: "Deck Repair Vancouver WA | Norbilt" }],
	},
	twitter: {
		card: "summary_large_image",
		title: "Deck Repair Vancouver WA | Norbilt",
		description: "Licensed deck repair in Clark County — rotted boards, structural repair, ledger flashing, railings. Free estimate.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function DeckRepairPage() {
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
						name: "Deck Repair in Vancouver WA",
						provider: { "@id": "https://www.norbilt.com/#business" },
						areaServed: "Clark County, WA",
						description: "Structural deck repair throughout Clark County WA. Rotted board replacement, joist and beam repair, ledger flashing, and railing repair.",
						serviceType: "Deck Repair",
						url: "https://www.norbilt.com/services/deck-repair",
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">

				{/* HERO */}
				<section className="relative min-h-[70vh] flex items-center overflow-hidden">
					<div className="absolute inset-0 z-0">
						<Image
							src="https://images.unsplash.com/photo-1528323273322-d81458248d40?w=900&auto=format&fit=crop&q=60"
							alt="Deck repair — replacing rotted boards on a residential deck in Clark County WA"
							fill
							priority
							sizes="100vw"
							className="object-cover object-center"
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
								Deck <br />
								<span className="text-[#FFB800]">Repair</span> <br />
								Clark County
							</h1>

							<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
								Rotted boards, structural joist and beam repair, failed ledger flashing, railing work — honest repair vs. replace assessment, written estimate.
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
							{ icon: BadgeCheck, text: "Licensed" },
							{ icon: DollarSign, text: "Written Flat-Rate Estimate" },
							{ icon: CheckCircle2, text: "Honest Repair vs. Replace" },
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
							Clark County's wet winters accelerate wood decay. Here's what Norbilt handles:
						</p>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
							{[
								{
									title: "Rotted Decking Boards",
									desc: "Individual board replacement matched to existing material — pressure-treated, cedar, or composite. Surrounding boards checked for structural soundness.",
								},
								{
									title: "Joist & Beam Repair",
									desc: "Sistering deteriorated joists with new pressure-treated lumber, replacing beams or rim joists with significant rot, and re-securing loose joist hangers.",
								},
								{
									title: "Ledger Flashing",
									desc: "Failed ledger-to-house waterproofing — the most common source of deck-related water intrusion into walls. We remove, flash correctly, and restore.",
								},
								{
									title: "Railing Repair",
									desc: "Wobbly posts, missing balusters, deteriorated top rails, and hardware replacement. We repair or replace to meet current IRC railing code requirements.",
								},
								{
									title: "Stair Repair",
									desc: "Loose or rotted stair stringers, treads, and risers. Stair repairs are structural — we don't patch over soft wood.",
								},
								{
									title: "Post & Beam Footings",
									desc: "Posts in contact with soil or showing base rot at the footing connection — often the starting point of whole-deck deterioration.",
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
								Deciding whether to repair or replace your deck?{" "}
								<Link href="/blog/deck-repair-vs-replacement-clark-county-wa" className="text-[#FFB800] font-bold hover:text-white transition-colors">
									Read our guide: Deck Repair vs. Replacement in Clark County →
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
								{ label: "Dry Rot Repair", href: "/services/dry-rot-repair", desc: "Targeted dry rot removal for trim and exterior wood" },
								{ label: "Fence Repair", href: "/services/fence-repair", desc: "Post repair, panel replacement, gate work" },
								{ label: "Construction Defect Repair", href: "/services/construction-defect-repair", desc: "Water damage and builder defect repair" },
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
							Get Your Deck Assessed
						</h2>
						<p className="text-[#1F2E2B]/80 text-lg font-medium max-w-2xl mx-auto">
							We walk the deck, assess structural and surface condition, and give you a written estimate — honest repair or replace recommendation included.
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


				<LeadFormSection service="Deck Repair" />
			</div>
		</>
	);
}
