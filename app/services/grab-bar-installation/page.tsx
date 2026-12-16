import Link from "next/link";
import Image from "next/image";
import LeadFormSection from "@/app/components/LeadFormSection";
import {
	ArrowRight,
	Phone,
	ShieldCheck,
	BadgeCheck,
	Home,
	Wrench,
	Heart,
	DollarSign,
	CheckCircle2,
} from "lucide-react";

const faqs = [
	{
		q: "What is grab bar installation?",
		a: "Grab bar installation involves mounting steel safety bars in bathrooms — typically inside the shower or tub, next to the toilet, and at doorways — to provide a stable handhold for older adults and anyone with limited mobility. Properly installed grab bars are mounted into wall studs or blocking and rated to support well over 250 lbs of force.",
	},
	{
		q: "Do grab bars need to be installed into studs?",
		a: "Yes — grab bars must be installed into structural backing: wall studs, blocking, or a solid backing plate. Drywall anchors alone are not sufficient for grab bars and can pull out under load. When studs aren't positioned where the grab bar needs to go, we install blocking between studs in the wall or use a surface-mounted backing plate rated for the load.",
	},
	{
		q: "What is the proper height for a grab bar?",
		a: "ADA guidelines call for grab bars at 33–36 inches off the floor in many applications, but the ideal height depends on the specific user's height, mobility, and strength. We discuss the user's needs and determine the best position during the site visit — the goal is functional placement for the person who will use it, not just meeting a code minimum.",
	},
	{
		q: "What types of grab bars do you install?",
		a: "We install standard straight grab bars (most common), angled grab bars for shower entry and exit, floor-to-ceiling transfer poles, fold-down grab bars for toilet areas, and tub rails. We can work with bars you've already purchased or recommend appropriate products for your space.",
	},
	{
		q: "Do grab bar installations require a permit?",
		a: "No — grab bar installation is a minor home modification and does not require a permit in Clark County. We complete most grab bar installs in a few hours.",
	},
	{
		q: "Do you do other aging-in-place modifications?",
		a: "Yes — in addition to grab bars, we handle roll-in shower conversions, threshold removal, handrail additions, and other minor modifications that make a home safer for aging adults. See our contact form for a full scope description.",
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
				{ "@type": "ListItem", position: 3, name: "Grab Bar Installation", item: "https://www.norbilt.com/services/grab-bar-installation" },
			],
		},
		{
			"@type": "LocalBusiness",
			name: "Norbilt",
			url: "https://www.norbilt.com/services/grab-bar-installation",
			telephone: "+1-3602169920",
			areaServed: "Clark County, WA",
			description:
				"Grab bar installation in Vancouver WA and Clark County. Stud-mounted safety bars for bathrooms — showers, tubs, and toilets. Aging-in-place modifications. WA Lic. NORBI**741CS.",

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
	title: "Grab Bar Installation Vancouver WA | Norbilt",
	description:
		"Licensed grab bar installation in Vancouver WA and Clark County. Stud-mounted shower, tub, and toilet safety bars for seniors and aging-in-place.",
	alternates: {
		canonical: "https://www.norbilt.com/services/grab-bar-installation",
	},
	openGraph: {
		title: "Grab Bar Installation Vancouver WA | Norbilt",
		description:
			"Licensed grab bar installation in Clark County — shower, tub, and toilet safety bars, stud-mounted, aging-in-place modifications. Free estimate.",
		url: "https://www.norbilt.com/services/grab-bar-installation",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630, alt: "Grab Bar Installation Vancouver WA | Norbilt" }],
	},
	twitter: {
		card: "summary_large_image",
		title: "Grab Bar Installation Vancouver WA | Norbilt",
		description: "Licensed grab bar installation in Clark County — shower, tub, and toilet safety bars. Free estimate.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function GrabBarInstallationPage() {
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
						name: "Grab Bar Installation in Vancouver WA",
						provider: { "@id": "https://www.norbilt.com/#business" },
						areaServed: "Clark County, WA",
						description: "Professional grab bar installation throughout Clark County WA. Stud-mounted safety bars for showers, tubs, and toilets. Aging-in-place bathroom safety modifications.",
						serviceType: "Grab Bar Installation",
						url: "https://www.norbilt.com/services/grab-bar-installation",
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">

				{/* HERO */}
				<section className="relative min-h-[65vh] flex items-center overflow-hidden">
					<div className="absolute inset-0 z-0">
						<Image
							src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&auto=format&fit=crop&q=60"
							alt="Grab bar installation in a bathroom for aging-in-place safety"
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

							<h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tighter uppercase">
								Grab Bar <br />
								<span className="text-[#FFB800]">Installation</span> <br />
								Clark County
							</h1>

							<p className="text-xl text-white/90 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
								Stud-mounted shower, tub, and toilet safety bars — installed correctly so they hold when it matters. Aging-in-place modifications for Clark County homes.
							</p>

							<div className="pt-4 flex flex-col sm:flex-row gap-4">
								<Link
									href="/contact"
									className="inline-flex items-center gap-3 px-10 py-5 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-2xl"
								>
									Schedule Installation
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
							{ icon: Wrench, text: "Mounted Into Studs or Blocking" },
							{ icon: Heart, text: "Aging-in-Place Specialist" },
							{ icon: CheckCircle2, text: "Same-Week Scheduling" },
						].map(({ icon: Icon, text }) => (
							<div key={text} className="flex items-center gap-3">
								<Icon className="text-[#FFB800] w-5 h-5" />
								<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">{text}</span>
							</div>
						))}
					</div>
				</section>

				{/* WHY PROPER INSTALLATION MATTERS */}
				<section className="py-20 lg:py-28">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						<div className="grid lg:grid-cols-2 gap-16 items-start">
							<div className="space-y-6">
								<h2 className="text-3xl md:text-4xl font-black text-[#1F2E2B] uppercase tracking-tight">
									Why Proper Installation Matters
								</h2>
								<p className="text-lg text-gray-700 leading-relaxed">
									Grab bars are only as safe as their installation. A bar mounted into drywall alone — without hitting studs or structural backing — can pull out of the wall under the exact loading conditions when it's most needed. That's not a theoretical risk; it happens regularly when homeowners attempt DIY installation or use a handyman who doesn't assess the backing.
								</p>
								<p className="text-lg text-gray-700 leading-relaxed">
									Norbilt locates studs or installs appropriate blocking before any fastener goes into the wall. For tiled surfaces, we drill through the tile carefully to avoid cracking and hit the backing beneath. We use grab bars rated for residential load requirements and install them with appropriate hardware for the wall type.
								</p>
								<p className="text-lg text-gray-700 leading-relaxed">
									Most grab bar installations take 2–4 hours for a standard bathroom. No permit required. Available same week at most Clark County locations.
								</p>
							</div>

							<div className="space-y-4">
								<h3 className="font-black text-[#1F2E2B] uppercase tracking-wide text-sm mb-6">What We Install</h3>
								{[
									{ title: "Shower Grab Bars", desc: "Entry assist bars, side wall bars, and angled bars inside walk-in showers — positioned for the specific user's height and grip strength." },
									{ title: "Tub Grab Bars", desc: "Wall-mounted bars and tub rails for getting in and out of bathtubs safely — mounted into studs or through the tile." },
									{ title: "Toilet Area Bars", desc: "Side wall bars and fold-down safety rails for toilet transfers — critical for seniors with hip or knee limitations." },
									{ title: "Floor-to-Ceiling Poles", desc: "Transfer poles that require no wall penetration — appropriate when stud location doesn't allow wall mounting." },
								].map(({ title, desc }) => (
									<div key={title} className="p-5 bg-[#F8F6F3] rounded-2xl border border-gray-100">
										<h4 className="font-black text-[#1F2E2B] text-sm uppercase tracking-wide mb-2">{title}</h4>
										<p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
									</div>
								))}
							</div>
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
								For a complete guide to bathroom safety modifications:{" "}
								<Link href="/blog/aging-in-place-grab-bars-bathroom-safety-vancouver-wa" className="text-[#FFB800] font-bold hover:text-white transition-colors">
									Aging-in-Place Bathroom Safety in Vancouver WA →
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
								{ label: "Bathroom Remodel", href: "/services/kitchen-bath", desc: "Full bathroom remodels including roll-in showers" },
								{ label: "Handyman", href: "/services/handyman", desc: "Minor home modifications and repairs" },
								{ label: "Home Repair", href: "/services/home-repair", desc: "General interior and exterior repairs" },
								{ label: "Home Renovation", href: "/services/home-renovation", desc: "Whole-home updates and accessibility improvements" },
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
							Schedule Grab Bar Installation
						</h2>
						<p className="text-[#1F2E2B]/80 text-lg font-medium max-w-2xl mx-auto">
							Same-week scheduling available throughout Clark County. We assess, position correctly, and install into structural backing.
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


				<LeadFormSection service="Grab Bar Installation" />
			</div>
		</>
	);
}
