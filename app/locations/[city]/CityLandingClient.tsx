"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { servicesData } from "../data";
import Link from "next/link";
import LeadFormSection from "@/app/components/LeadFormSection";
import {
	MapPin,
	ArrowRight,
	Hammer,
	Wrench,
	Paintbrush,
	DoorOpen,
	Lightbulb,
	HardHat,
	Home,
	ShieldCheck,
	Star,
	CheckCircle2,
	ChevronDown,
	Phone,
	Clock,
	Zap,
} from "lucide-react";

function trackEvent(name: string, params?: Record<string, string | number>) {
	if (typeof window !== "undefined" && (window as any).gtag) {
		(window as any).gtag("event", name, params);
	}
}

const iconMap: Record<string, any> = {
	"handyman": HardHat,
	"drywall-repair": Wrench,
	"finish-carpentry": Hammer,
	"door-window": DoorOpen,
	"flooring": Paintbrush,
	"kitchen-bath": Lightbulb,
	"home-repair": Home,
};

export default function CityLandingClient({ city, citySlug }: any) {
	const [openFaq, setOpenFaq] = useState<number | null>(null);
	const cityNameShort = city.name.split(",")[0];

	const genericFaqs = [
		{
			q: `Do you provide home repairs in ${cityNameShort}?`,
			a: `Yes. Norbilt serves all ${cityNameShort} homeowners. We handle small handyman tasks and full interior remodeling.`,
		},
		{
			q: `Are you a licensed general contractor in ${cityNameShort}, WA?`,
			a: `Yes. Norbilt is a licensed and insured general contractor. We provide professional repair services with integrity.`,
		},
		{
			q: `Which neighborhoods in ${cityNameShort} do you visit?`,
			a: `We serve the whole region. This includes ${city.neighborhoods.slice(0, 3).join(", ")} and nearby Clark County towns.`,
		},
	];
	const faqs = [...genericFaqs, ...(city.cityFAQs ?? [])];

	return (
		<div className="bg-[#FDFCFB] min-h-screen">
			{/* FAQ & LocalBusiness Schema */}
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@graph": [
							{
								"@type": "BreadcrumbList",
								itemListElement: [
									{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.norbilt.com" },
									{ "@type": "ListItem", position: 2, name: "Locations", item: "https://www.norbilt.com/locations" },
									{ "@type": "ListItem", position: 3, name: city.name, item: `https://www.norbilt.com/locations/${citySlug}` },
								],
							},
							{
								"@type": "GeneralContractor",
								"@id": `https://www.norbilt.com/locations/${citySlug}#contractor`,
								name: "Norbilt",
								telephone: "+13602169920",
								url: `https://www.norbilt.com/locations/${citySlug}`,
								areaServed: {
									"@type": "City",
									name: city.name,
								},
								parentOrganization: { "@id": "https://www.norbilt.com/#business" },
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
					}),
				}}
			/>

			{/* HERO SECTION - Optimized for Flesch Reading Score */}
			<section className="pt-32 pb-24 bg-[#14201D] text-white relative overflow-hidden">
				<div className="absolute top-0 right-0 w-1/3 h-full bg-[#FFB800]/5 -skew-x-12 translate-x-1/2" />
				<div className="max-w-7xl mx-auto px-6 relative z-10">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
					>
						<div className="flex items-center gap-3 text-[#FFB800] mb-6">
							<MapPin className="w-5 h-5" />
							<span className="font-black uppercase tracking-widest text-[10px]">
								Licensed General Contractor in {cityNameShort}
							</span>
						</div>
						<h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6 leading-[0.85]">
							Home Remodeling <br />
							<span className="text-[#FFB800]">in {cityNameShort}, WA</span>
						</h1>
						<p className="text-xl text-white/70 max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6 leading-relaxed mb-10">
							Norbilt is a licensed home remodeling contractor serving {cityNameShort} homeowners. We
							specialize in{" "}
							<Link
								href={`/locations/${citySlug}/kitchen-bath`}
								className="hover:text-white transition-colors underline decoration-[#FFB800]/30"
							>
								kitchen & bath remodels
							</Link>
							,{" "}
							<Link
								href={`/locations/${citySlug}/finish-carpentry`}
								className="hover:text-white transition-colors underline decoration-[#FFB800]/30"
							>
								finish carpentry
							</Link>
							, flooring, and full home renovations — plus handyman work for smaller jobs.
						</p>
						<div className="flex flex-wrap gap-4">
							<Link
								href="/estimate"
								onClick={() => trackEvent("cta_click", { location: cityNameShort, cta: "hero_instant_estimate" })}
								className="inline-flex items-center gap-2 bg-[#FFB800] text-black px-8 py-4 rounded-xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl"
							>
								<Zap className="w-4 h-4" /> Get Instant Estimate
							</Link>
							<a
								href="tel:+13602169920"
								onClick={() => trackEvent("phone_click", { location: cityNameShort, cta: "hero_call" })}
								className="inline-flex items-center gap-2 border border-white/20 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-white/10 transition-colors"
							>
								<Phone className="w-4 h-4" /> (360) 216-9920
							</a>
						</div>
					</motion.div>
				</div>
			</section>

			{/* BREADCRUMBS */}
			<div className="bg-white border-b border-gray-100 py-4">
				<div className="max-w-7xl mx-auto px-6">
					<nav className="flex text-[10px] font-black uppercase tracking-widest text-gray-400 gap-2">
						<Link href="/" className="hover:text-[#2D5A3D]">
							Home
						</Link>
						<span>/</span>
						<Link href="/locations" className="hover:text-[#2D5A3D]">
							Locations
						</Link>
						<span>/</span>
						<span className="text-[#FFB800]">{cityNameShort}</span>
					</nav>
				</div>
			</div>

			{/* URGENCY STRIP */}
		<div className="bg-[#FFB800] py-4">
			<div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
				<div className="flex items-center gap-3 text-black font-black uppercase tracking-widest text-xs">
					<Clock className="w-4 h-4 shrink-0" />
					<span>Most estimates in {cityNameShort} scheduled within 48 hours — spots fill fast</span>
				</div>
				<a
					href="tel:+13602169920"
					onClick={() => trackEvent("phone_click", { location: cityNameShort, cta: "urgency_strip" })}
					className="shrink-0 bg-black text-[#FFB800] px-6 py-2 rounded-lg font-black uppercase tracking-widest text-xs hover:bg-[#1F2E2B] transition-colors"
				>
					Call (360) 216-9920
				</a>
			</div>
		</div>

		{/* SERVICE GRID - Simplified Text */}
			<section className="py-24 max-w-7xl mx-auto px-6">
				<div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
					<div className="max-w-xl">
						<h2 className="text-4xl font-black text-[#1F2E2B] uppercase tracking-tighter mb-4">
							Local Expert Services
						</h2>
						<p className="text-gray-500 font-medium leading-relaxed">
							We provide professional repairs for {cityNameShort} homes. Our
							team handles everything from small fixes to interior updates.
						</p>
					</div>
					<div className="flex items-center gap-2 bg-[#F8F6F3] px-6 py-3 rounded-2xl border border-gray-100 font-black uppercase tracking-widest text-[10px] text-[#1F2E2B]">
						<ShieldCheck className="text-[#2D5A3D] w-5 h-5" /> Licensed
						WA #NORBI**741CS
					</div>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{Object.entries(servicesData).filter(([, service]) =>
						!service.limitToCities || service.limitToCities.includes(citySlug)
					).map(([slug, service]) => {
						const Icon = iconMap[slug] || Wrench;
						return (
							<Link
								key={slug}
								href={`/locations/${citySlug}/${slug}`}
								className="group bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
							>
								<div className="absolute top-0 right-0 w-24 h-24 bg-[#F8F6F3] rounded-bl-[3rem] -mr-8 -mt-8 group-hover:bg-[#FFB800] transition-colors" />
								<div className="relative z-10">
									<div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
										<Icon className="w-7 h-7 text-[#2D5A3D]" />
									</div>
									<h3 className="text-2xl font-black text-[#1F2E2B] uppercase mb-4 leading-none tracking-tighter">
										{service.title} <br />
										<span className="text-gray-300 text-lg group-hover:text-[#2D5A3D] transition-colors">
											in {cityNameShort}
										</span>
									</h3>
									<p className="text-gray-500 text-sm font-medium mb-8 leading-relaxed">
										Professional {service.title.toLowerCase()} results for your
										home.
									</p>
									<div className="inline-flex items-center gap-2 bg-[#FFB800] text-black px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest group-hover:scale-105 transition-all">
										Get {cityNameShort} Quote <ArrowRight className="w-4 h-4" />
									</div>
								</div>
							</Link>
						);
					})}
				</div>
			</section>


			{/* CITY-SPECIFIC HOUSING SECTION */}
			{city.housingNotes && (
				<section className="py-24 bg-[#F8F6F3]">
					<div className="max-w-7xl mx-auto px-6">
						<div className="grid lg:grid-cols-2 gap-16 items-start">
							<div>
								<p className="text-[#FFB800] font-black uppercase tracking-[0.3em] text-[10px] mb-4">
									Local Expertise
								</p>
								<h2 className="text-4xl font-black text-[#1F2E2B] uppercase tracking-tighter mb-6 leading-none">
									{city.housingH2 ?? `What We Know About ${cityNameShort} Homes`}
								</h2>
								<p className="text-gray-600 font-medium leading-relaxed text-lg mb-8">
									{city.housingNotes}
								</p>
								{city.permitNotes && (
									<div className="bg-[#1F2E2B] text-white p-6 rounded-2xl">
										<p className="text-[#FFB800] font-black uppercase tracking-widest text-[10px] mb-2">
											Permit Info
										</p>
										<p className="text-[#A7C4B5] font-medium text-sm leading-relaxed">
											{city.permitNotes}
										</p>
									</div>
								)}
							</div>
							{city.commonProjects && city.commonProjects.length > 0 && (
								<div>
									<p className="text-[#FFB800] font-black uppercase tracking-[0.3em] text-[10px] mb-6">
										Most Requested
									</p>
									<div className="grid grid-cols-2 gap-4">
										{city.commonProjects.map((project: { name: string; desc: string }) => (
											<div
												key={project.name}
												className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
											>
												<h3 className="font-black text-[#1F2E2B] uppercase tracking-tight text-sm mb-2">
													{project.name}
												</h3>
												<p className="text-gray-500 text-sm font-medium leading-relaxed">
													{project.desc}
												</p>
											</div>
										))}
									</div>
								</div>
							)}
						</div>
					</div>
				</section>
			)}

			{/* MID-PAGE URGENCY CTA */}
			<section className="py-10 bg-[#FFB800]">
				<div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
					<div>
						<p className="font-black text-black uppercase tracking-widest text-sm">Don&apos;t wait on repairs — small problems become expensive ones.</p>
						<p className="text-black/70 font-medium text-sm mt-1">Licensed. Insured. 1-Year Warranty. Free written estimate.</p>
					</div>
					<div className="flex gap-3 shrink-0">
						<Link
							href="/estimate"
							className="inline-flex items-center gap-2 bg-black text-[#FFB800] px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-[#1F2E2B] transition-colors"
						>
							<Zap className="w-4 h-4" /> Instant Estimate
						</Link>
						<a
							href="tel:+13602169920"
							className="inline-flex items-center gap-2 bg-black/10 text-black px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-black/20 transition-colors"
						>
							<Phone className="w-4 h-4" /> Call Now
						</a>
					</div>
				</div>
			</section>
			{/* NEIGHBORHOOD SECTION */}
			<section className="py-24 bg-[#1F2E2B] text-white">
				<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
					<div>
						<h2 className="text-4xl font-black uppercase tracking-tighter mb-6 italic">
							Serving Your <br />
							<span className="text-[#FFB800] not-italic">
								{cityNameShort} Neighborhood
							</span>
						</h2>
						<p className="text-[#A7C4B5] mb-10 font-medium text-lg leading-relaxed">
							We bring our mobile workshop to your door. Our team serves the
							entire area, including:
						</p>
						<div className="grid grid-cols-2 gap-y-4">
							{city.neighborhoods.map((n: string) => (
								<div key={n} className="flex items-center gap-3">
									<CheckCircle2 className="w-5 h-5 text-[#FFB800]" />
									<span className="font-bold uppercase tracking-tight text-sm">
										{n}
									</span>
								</div>
							))}
						</div>
					</div>
					<div className="bg-[#14201D] p-12 rounded-[3rem] text-center border border-white/5 shadow-2xl relative">
						<Star className="w-12 h-12 text-[#FFB800] mx-auto mb-6 fill-[#FFB800]" />
						<h3 className="text-2xl font-black uppercase mb-4 tracking-tighter text-white">
							Local Trust
						</h3>
						<p className="text-[#A7C4B5] italic mb-8">
							"Norbilt provides the best contracting service in {cityNameShort}.
							They are professional, clean, and fast."
						</p>
						<div className="h-px w-20 bg-[#FFB800] mx-auto mb-4" />
						<p className="font-black uppercase tracking-widest text-xs italic opacity-60">
							Verified {cityNameShort} Homeowner
						</p>
					</div>
				</div>
			</section>

			{/* LOCAL PROOF & MAP SECTION */}
			<section className="py-24 bg-white">
				<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
					<div>
						<h2 className="text-4xl font-black text-[#1F2E2B] uppercase tracking-tighter mb-8">
							Service Area & <br />{" "}
							<span className="text-[#2D5A3D]">Local Presence</span>
						</h2>
						<div className="space-y-6">
							<div className="bg-[#F8F6F3] p-8 rounded-3xl border border-gray-100">
								<p className="font-black uppercase text-[#2D5A3D] text-xs mb-2 tracking-widest">
									Business Information
								</p>
								<p className="text-2xl font-black text-[#1F2E2B] mb-1">
									Norbilt Home Repairs
								</p>
								<p className="text-gray-600 font-medium mb-4">
									Licensed • Bonded • Insured
								</p>
								<div className="flex flex-col gap-3 font-bold text-[#1F2E2B]">
									<a
										href="tel:+13602169920"
										onClick={() => trackEvent("phone_click", { location: cityNameShort, cta: "map_section" })}
										className="flex items-center gap-3 hover:text-[#2D5A3D] transition-colors"
									>
										<Phone className="w-5 h-5 text-[#FFB800]" /> (360) 216-9920
									</a>
									<div className="flex items-center gap-3">
										<MapPin className="w-5 h-5 text-[#FFB800]" />{" "}
										{cityNameShort}, WA
									</div>
								</div>
							</div>
							<p className="text-gray-500 italic text-sm leading-relaxed">
								Norbilt is a mobile service provider. We bring high-end
								craftsmanship to your home in {cityNameShort}. Our estimates are
								clear and our work is guaranteed.
							</p>
						</div>
					</div>

					<div className="h-[450px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group relative">
						<iframe
							title={`Norbilt Service Area in ${cityNameShort}`}
							src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d30137.21939619426!2d-122.59410019641753!3d45.70856868339603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1771813681184!5m2!1sen!2sus"
							width="100%"
							height="100%"
							style={{ border: 0 }}
							allowFullScreen
							loading="lazy"
							referrerPolicy="no-referrer-when-downgrade"
							className="grayscale group-hover:grayscale-0 transition-all duration-700"
						></iframe>
						<div className="absolute inset-0 pointer-events-none border border-black/5 rounded-[3rem]"></div>
					</div>
				</div>
			</section>

			{/* DYNAMIC FAQ SECTION */}
			<section className="py-24 bg-[#F8F6F3]">
				<div className="max-w-4xl mx-auto px-6">
					<div className="text-center mb-16">
						<p className="text-[#FFB800] font-black uppercase tracking-[0.3em] text-[10px] mb-4 text-center mx-auto">
							Expert Advice
						</p>
						<h2 className="text-4xl font-black text-[#1F2E2B] uppercase tracking-tighter">
							Frequently Asked Questions
						</h2>
					</div>
					<div className="space-y-4">
						{faqs.map((item, i) => (
							<div
								key={i}
								className="border-2 border-white rounded-2xl overflow-hidden bg-white/50 hover:bg-white transition-all shadow-sm"
							>
								<button
									onClick={() => setOpenFaq(openFaq === i ? null : i)}
									className="w-full px-8 py-6 flex items-start justify-between text-left group"
								>
									<div className="flex gap-4 items-start">
										<span className="text-[#FFB800] font-black text-xl">
											0{i + 1}
										</span>
										<h3 className="text-xl font-black text-[#1F2E2B] tracking-tight">
											{item.q}
										</h3>
									</div>
									<ChevronDown
										className={`w-6 h-6 text-[#FFB800] transition-transform ${openFaq === i ? "rotate-180" : ""}`}
									/>
								</button>
								{openFaq === i && (
									<div className="px-8 pb-6 pl-20 text-gray-600 font-medium text-lg leading-relaxed border-t border-gray-50 pt-4">
										{item.a}
									</div>
								)}
							</div>
						))}
					</div>
				</div>
			</section>

			{/* BOTTOM BILLBOARD CTA */}
			<section className="py-24 lg:py-32">
				<div className="max-w-7xl mx-auto px-6">
					<div className="bg-[#1F2E2B] rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden border-b-12 border-[#FFB800] shadow-2xl">
						<div className="relative z-10 max-w-3xl mx-auto space-y-6">
							<span className="inline-block px-4 py-1 bg-[#FFB800]/20 text-[#FFB800] text-xs font-black uppercase tracking-widest rounded-full">
								Serving {cityNameShort}, WA
							</span>
							<h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
								Ready to Fix It? <br />
								<span className="text-[#FFB800]">Book Today.</span>
							</h2>
							<p className="text-[#A7C4B5] text-lg font-medium max-w-xl mx-auto">
								Norbilt is {cityNameShort}&apos;s licensed, licensed contractor. Free written estimates. written flat-rate estimate on every job. Spots fill fast — don&apos;t wait.
							</p>
							<div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
								<Link
									href="/estimate"
									onClick={() => trackEvent("cta_click", { location: cityNameShort, cta: "bottom_instant_estimate" })}
									className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl"
								>
									<Zap className="w-5 h-5" /> Get Instant Estimate
								</Link>
								<a
									href="tel:+13602169920"
									onClick={() => trackEvent("phone_click", { location: cityNameShort, cta: "bottom_call" })}
									className="inline-flex items-center justify-center gap-2 px-10 py-5 border-2 border-white/20 text-white font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all"
								>
									<Phone className="w-5 h-5" /> (360) 216-9920
								</a>
							</div>
							<p className="text-[#A7C4B5]/60 text-xs font-medium pt-2">
								Licensed · Bonded · Insured · Clark County WA
							</p>
						</div>
					</div>
				</div>
			</section>

			<LeadFormSection city={city.name} />
		</div>
	);
}
