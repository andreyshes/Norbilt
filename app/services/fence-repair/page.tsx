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
		q: "What types of fence repairs does Norbilt handle?",
		a: "We repair wood privacy fences — the most common type in Clark County. This includes replacing rotten or broken fence boards, resetting leaning or heaved posts, repairing or replacing gate hardware and frames, and sistering damaged rail sections. We do not build new fences from scratch.",
	},
	{
		q: "How do I know if my fence post needs to be replaced versus reset?",
		a: "Posts that are leaning due to soil heave — common in Clark County's wet winters — can sometimes be reset if the post itself is still structurally sound. Posts that are rotted at or below the soil line need to be replaced. We probe the post base during assessment and make the call honestly — a reset is significantly less expensive than replacement.",
	},
	{
		q: "What causes fence posts to lean or fail in Clark County?",
		a: "The most common causes: frost heave in cold winters, soil saturation causing post movement, posts set without concrete or with inadequate footing depth, and rot at the post base from soil contact or standing water. Clark County soils vary — some areas are more prone to heave than others.",
	},
	{
		q: "Do fence repairs require a permit?",
		a: "Minor fence repairs — board replacement, post repair, gate adjustment — don't require permits. Installing a new fence section or changing fence height may require a permit depending on your jurisdiction and location. We determine permit requirements on the site visit if the scope extends beyond repair.",
	},
	{
		q: "What type of wood do you use for fence repairs?",
		a: "We match the existing fence material where possible. For posts, we use pressure-treated lumber rated for ground contact (UC4B or UC4C). For fence boards and rails, we use Western Red Cedar or pressure-treated pine depending on what matches your existing fence and your preference.",
	},
	{
		q: "How long does fence repair take?",
		a: "A typical fence repair — a few boards, a leaning post, or a gate that won't latch — usually wraps in a half day to a full day. Larger scopes with multiple posts or significant section replacement take longer. We give you a timeline with the written estimate.",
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
				{ "@type": "ListItem", position: 3, name: "Fence Repair", item: "https://www.norbilt.com/services/fence-repair" },
			],
		},
		{
			"@type": "LocalBusiness",
			name: "Norbilt",
			url: "https://www.norbilt.com/services/fence-repair",
			telephone: "+1-3602169920",
			areaServed: "Clark County, WA",
			description:
				"Fence repair in Vancouver WA and Clark County. Leaning posts, rotted boards, gate repair. WA Lic. NORBI**741CS.",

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
	title: "Fence Repair Vancouver WA | Norbilt",
	description:
		"Licensed fence repair in Vancouver WA and Clark County. Leaning posts, rotted boards, gate repair and hardware. WA Lic. NORBI**741CS. Written estimate.",
	alternates: {
		canonical: "https://www.norbilt.com/services/fence-repair",
	},
	openGraph: {
		title: "Fence Repair Vancouver WA | Norbilt",
		description:
			"Licensed fence repair in Clark County — leaning posts, rotted boards, gate repair. Written estimate.",
		url: "https://www.norbilt.com/services/fence-repair",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630, alt: "Fence Repair Vancouver WA | Norbilt" }],
	},
	twitter: {
		card: "summary_large_image",
		title: "Fence Repair Vancouver WA | Norbilt",
		description: "Licensed fence repair in Clark County — leaning posts, rotted boards, gate repair. Written estimate.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function FenceRepairPage() {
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
						name: "Fence Repair in Vancouver WA",
						provider: { "@id": "https://www.norbilt.com/#business" },
						areaServed: "Clark County, WA",
						description: "Fence repair throughout Clark County WA. Leaning post repair and replacement, rotted board replacement, gate repair and hardware.",
						serviceType: "Fence Repair",
						url: "https://www.norbilt.com/services/fence-repair",
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">

				{/* HERO */}
				<section className="relative min-h-[65vh] flex items-center overflow-hidden">
					<div className="absolute inset-0 z-0">
						<Image
							src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=900&auto=format&fit=crop&q=60"
							alt="Wood fence repair — replacing boards on a residential privacy fence in Clark County WA"
							fill
							priority
							sizes="100vw"
							className="object-cover"
						/>
						<div className="absolute inset-0 bg-linear-to-r from-[#14201D] via-[#14201D]/85 to-transparent" />
					</div>

					<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-28">
						<div className="max-w-4xl space-y-6">
							<div className="flex items-center gap-3">
								<span className="px-4 py-1 bg-[#FFB800] text-black text-xs font-black uppercase tracking-widest rounded">
									Clark County WA · WA Lic. NORBI**741CS
								</span>
							</div>

							<h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase">
								Fence <br />
								<span className="text-[#FFB800]">Repair</span> <br />
								Clark County
							</h1>

							<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
								Leaning posts, rotted boards, gates that won't latch — we repair wood privacy fences throughout Clark County, written estimate, same-week scheduling.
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
						<span>· WA Licensed Contractor · Norbilt · Updated December 2026</span>
					</div>
				</div>

				{/* TRUST STRIP */}
				<section className="py-8 bg-[#1F2E2B] text-white">
					<div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-6">
						{[
							{ icon: ShieldCheck, text: "WA Lic. NORBI**741CS" },
							{ icon: BadgeCheck, text: "Licensed" },
							{ icon: DollarSign, text: "Written Flat-Rate Estimate" },
							{ icon: CheckCircle2, text: "Same-Week Scheduling" },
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
							Clark County's wet winters are hard on wood fences. Here's what Norbilt handles:
						</p>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
							{[
								{
									title: "Leaning Posts",
									desc: "Posts that have shifted due to frost heave, soil saturation, or inadequate footings. We assess whether resetting or replacement is the right call — reset is faster and less expensive when the post is structurally sound.",
								},
								{
									title: "Rotted Board Replacement",
									desc: "Individual board replacement matched to existing fence style. We replace only damaged boards — not the whole fence — and check adjacent boards during assessment.",
								},
								{
									title: "Gate Repair",
									desc: "Gates that sag, won't latch, drag on the ground, or have failed hinges. We adjust, re-hang, and add anti-sag hardware where needed.",
								},
								{
									title: "Rail Repair",
									desc: "Top and middle rails that have split, pulled away from posts, or rotted through. We sister or replace rail sections as needed.",
								},
								{
									title: "Post Cap & Hardware",
									desc: "Missing post caps that allow water to pool on post tops — a common and easily preventable cause of post rot. We install post caps when doing any post work.",
								},
								{
									title: "Storm Damage Repair",
									desc: "Fence sections blown down or damaged by wind and falling trees. We assess structural integrity and repair or replace affected sections.",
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
					</div>
				</section>

				{/* RELATED */}
				<section className="py-20">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<h2 className="text-2xl font-black text-[#1F2E2B] uppercase tracking-tight mb-8">Related Services</h2>
						<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
							{[
								{ label: "Deck Repair", href: "/services/deck-repair", desc: "Structural deck repair and board replacement" },
								{ label: "Dry Rot Repair", href: "/services/dry-rot-repair", desc: "Wood rot removal and replacement" },
								{ label: "Home Repair", href: "/services/home-repair", desc: "General exterior and interior repairs" },
								{ label: "Handyman", href: "/services/handyman", desc: "Minor repairs and punch list work" },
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
							Get Your Fence Fixed
						</h2>
						<p className="text-[#1F2E2B]/80 text-lg font-medium max-w-2xl mx-auto">
							We assess the full fence, give you a written estimate, and schedule same week for most Clark County locations.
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


				<LeadFormSection service="Fence Repair" />
			</div>
		</>
	);
}
