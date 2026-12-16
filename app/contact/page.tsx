"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
	Phone,
	Mail,
	MapPin,
	Clock,
	CheckCircle2,
	Shield,
	Star,
	CalendarCheck,
	Calendar,
	Facebook,
	House,
	Users,
	MessageSquare,
} from "lucide-react";
import dynamic from "next/dynamic";
import LeadForm from "@/app/components/LeadForm";
import { REPLY_PROMISE, REPLY_PROMISE_SHORT, HOURS_FULL, HOURS_CLOSED, SOCIAL_LINKS } from "@/lib/site";

const CalendlyEmbed = dynamic(() => import("@/app/components/CalendlyEmbed"), {
	ssr: false,
	loading: () => (
		<div className="h-175 flex items-center justify-center text-gray-400 font-bold">
			Loading scheduler...
		</div>
	),
});

const contactItems = [
	{
		icon: Phone,
		label: "Direct Line",
		value: "(360) 216-9920",
		href: "tel:+13602169920",
	},
	{
		icon: Mail,
		label: "Email",
		value: "hello@norbilt.com",
		href: "mailto:hello@norbilt.com",
	},
	{
		icon: MapPin,
		label: "Primary Service Area",
		value: "Vancouver & Clark County, WA",
	},
	{
		icon: Clock,
		label: "Average Response",
		value: REPLY_PROMISE_SHORT,
	},
];

const socialIconLinks = [
	{ name: "Facebook", href: SOCIAL_LINKS.facebook, icon: Facebook },
	{ name: "Houzz", href: SOCIAL_LINKS.houzz, icon: House },
	{ name: "Nextdoor", href: SOCIAL_LINKS.nextdoor, icon: Users },
	{ name: "Yelp", href: SOCIAL_LINKS.yelp, icon: MessageSquare },
	{ name: "Google Reviews", href: SOCIAL_LINKS.googleReviews, icon: Star },
];

export default function ContactPage() {
	const [activeTab, setActiveTab] = useState<"form" | "calendly">("form");

	return (
		<div className="overflow-hidden bg-[#FDFCFB]">
			{/* HERO SECTION */}
			<section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 bg-[#14201D]">
				<div className="absolute top-0 right-0 w-1/3 h-full bg-[#1F2E2B] -skew-x-12 translate-x-1/4 z-0 opacity-50" />
				<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
					<div className="max-w-4xl space-y-6">
						<motion.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							className="flex items-center gap-3"
						>
							<span className="px-4 py-1 bg-[#FFB800] text-black text-xs font-black uppercase tracking-widest rounded">
								Licensed Specialist
							</span>
						</motion.div>
						<motion.h1
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase"
						>
							Get Your <br />
							<span className="text-[#FFB800]">Free Estimate</span>
						</motion.h1>
						<p className="text-xl text-white/80 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
							Tell us about your project and we'll walk your home, assess the
							scope, and give you a written price — free, no obligation.
						</p>
						<p className="text-[#A7C4B5] text-sm font-medium flex items-center gap-2">
							<span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
							{REPLY_PROMISE} · {HOURS_FULL} · {HOURS_CLOSED}
						</p>
					</div>
				</div>
			</section>

			{/* THREE STEP PROCESS */}
			<section className="py-12 bg-white border-b border-gray-100">
				<div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
					{[
						{
							step: "01",
							title: "Submit Details",
							desc: "Fill out the form with your project goals.",
						},
						{
							step: "02",
							title: "Consultation",
							desc: "We'll review and schedule a site visit if needed.",
						},
						{
							step: "03",
							title: "Detailed Quote",
							desc: "Receive a transparent, fixed-price proposal.",
						},
					].map((item) => (
						<div key={item.step} className="flex gap-4">
							<span className="text-3xl font-black text-[#FFB800]/30">
								{item.step}
							</span>
							<div>
								<h3 className="font-black text-[#1F2E2B] uppercase text-sm tracking-widest">
									{item.title}
								</h3>
								<p className="text-gray-500 text-sm font-medium">{item.desc}</p>
							</div>
						</div>
					))}
				</div>
			</section>

			<section className="py-24 lg:py-32">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-16 lg:gap-24">
					{/* INFO SIDEBAR */}
					<div className="lg:col-span-4 space-y-12">
						<div>
							<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tighter mb-8">
								Connect
							</h2>
							<div className="space-y-8">
								{contactItems.map((item) => {
									const Wrapper = item.href ? "a" : "div";
									return (
										<Wrapper
											key={item.label}
											href={item.href}
											className="group flex gap-6 items-start"
										>
											<div className="w-14 h-14 bg-[#F8F6F3] rounded-2xl flex items-center justify-center shrink-0 border border-gray-100 group-hover:bg-[#1F2E2B] transition-colors duration-300">
												<item.icon className="w-6 h-6 text-[#2D5A3D] group-hover:text-[#FFB800]" />
											</div>
											<div>
												<p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">
													{item.label}
												</p>
												<p className="text-lg font-bold text-[#1F2E2B]">
													{item.value}
												</p>
											</div>
										</Wrapper>
									);
								})}
							</div>
						</div>

						{/* REVIEWS LINK */}
						<a
							href={SOCIAL_LINKS.googleReviews}
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-4 p-8 bg-[#F8F6F3] rounded-3xl border-l-8 border-[#FFB800] hover:bg-[#F0ECE5] transition-colors group"
						>
							<Star className="w-8 h-8 text-[#FFB800] shrink-0" />
							<div>
								<p className="text-[#1F2E2B] font-black">Read our reviews on Google</p>
								<p className="text-xs font-bold text-gray-400 group-hover:text-[#2D5A3D] transition-colors">
									See what Clark County homeowners say →
								</p>
							</div>
						</a>

						<div className="bg-[#1F2E2B] rounded-3xl p-8 text-white border-b-8 border-[#FFB800]">
							<div className="flex items-center gap-3 mb-6">
								<Shield className="w-6 h-6 text-[#FFB800]" />
								<p className="font-black uppercase tracking-widest text-sm">
									Norbilt Standard
								</p>
							</div>
							<ul className="space-y-4">
								{[
									"Licensed",
									"Detailed Price Quotes",
									"Dust-Free Workspace",
									"On-Time Arrival",
								].map((item) => (
									<li
										key={item}
										className="flex items-center gap-3 text-sm font-bold text-[#A7C4B5]"
									>
										<CheckCircle2 className="w-5 h-5 text-[#FFB800]" /> {item}
									</li>
								))}
							</ul>
						</div>

						{/* HOURS + SOCIAL */}
						<div>
							<p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Hours</p>
							<p className="text-[#1F2E2B] font-bold">{HOURS_FULL}</p>
							<p className="text-gray-400 text-sm font-medium">{HOURS_CLOSED}</p>
							<div className="flex items-center gap-3 mt-5">
								{socialIconLinks.map(({ name, href, icon: Icon }) => (
									<a
										key={name}
										href={href}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`Norbilt on ${name}`}
										className="w-10 h-10 flex items-center justify-center bg-[#F8F6F3] rounded-lg text-gray-500 hover:bg-[#FFB800]/15 hover:text-[#1F2E2B] transition-colors"
									>
										<Icon className="w-4 h-4" />
									</a>
								))}
							</div>
						</div>
					</div>

					{/* FORM AREA */}
					<div className="lg:col-span-8">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							className="bg-white rounded-[2.5rem] p-8 lg:p-16 shadow-2xl border border-gray-50"
						>
							{/* TABS */}
							<div className="flex gap-2 mb-10 p-1.5 bg-[#F8F6F3] rounded-2xl">
								<button
									type="button"
									onClick={() => setActiveTab("form")}
									className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === "form" ? "bg-[#1F2E2B] text-[#FFB800] shadow-lg" : "text-gray-400 hover:text-[#1F2E2B]"}`}
								>
									<CalendarCheck className="w-4 h-4" /> Request Quote
								</button>
								<button
									type="button"
									onClick={() => setActiveTab("calendly")}
									className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === "calendly" ? "bg-[#1F2E2B] text-[#FFB800] shadow-lg" : "text-gray-400 hover:text-[#1F2E2B]"}`}
								>
									<Calendar className="w-4 h-4" /> Book a Call
								</button>
							</div>

							{activeTab === "calendly" ? (
								<CalendlyEmbed />
							) : (
								<LeadForm variant="plain" pageContext="Contact Page" />
							)}
						</motion.div>
					</div>
				</div>
			</section>
		</div>
	);
}
