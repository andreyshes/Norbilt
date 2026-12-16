"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
	Wrench,
	Hammer,
	Paintbrush,
	Home,
	Lightbulb,
	ArrowRight,
	CheckCircle2,
	MapPin,
	Star,
	Phone,
	Construction,
	Award,
	Clock,
	Shield,
} from "lucide-react";

import ServiceCard from "@/app/components/ServiceCard";
import SectionHeader from "@/app/components/SectionHeader";
import HomeFaqSection from "@/app/components/HomeFaqSection";
import StatsBar from "@/app/components/StatsBar";
import BeforeAfterSlider from "@/app/components/BeforeAfterSlider";

export default function HomePageContent() {
	const { scrollY } = useScroll();
	const heroRef = useRef<HTMLElement>(null);
	const heroEndRef = useRef(800);

	const DEADLINE = new Date("2026-12-15T23:59:59");
	const [timeLeft, setTimeLeft] = useState(() => {
		const diff = DEADLINE.getTime() - Date.now();
		if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
		return {
			days: Math.floor(diff / 86400000),
			hours: Math.floor((diff % 86400000) / 3600000),
			minutes: Math.floor((diff % 3600000) / 60000),
			seconds: Math.floor((diff % 60000) / 1000),
		};
	});

	useEffect(() => {
		const tick = setInterval(() => {
			const diff = DEADLINE.getTime() - Date.now();
			if (diff <= 0) { clearInterval(tick); return; }
			setTimeLeft({
				days: Math.floor(diff / 86400000),
				hours: Math.floor((diff % 86400000) / 3600000),
				minutes: Math.floor((diff % 3600000) / 60000),
				seconds: Math.floor((diff % 60000) / 1000),
			});
		}, 1000);
		return () => clearInterval(tick);
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		const updateHeroEnd = () => {
			if (heroRef.current) {
				heroEndRef.current = heroRef.current.offsetHeight;
			}
		};
		updateHeroEnd();
		window.addEventListener("resize", updateHeroEnd);
		return () => window.removeEventListener("resize", updateHeroEnd);
	}, []);

	const buttonOpacity = useTransform(scrollY, (value) => {
		const h = heroEndRef.current;
		if (value < h) return 0;
		if (value > h + 200) return 1;
		return (value - h) / 200;
	});

	const buttonScale = useTransform(scrollY, (value) => {
		const h = heroEndRef.current;
		if (value < h) return 0.8;
		if (value > h + 200) return 1;
		return 0.8 + 0.2 * ((value - h) / 200);
	});

	const pointerEvents = useTransform(scrollY, (value) =>
		value > heroEndRef.current ? "auto" : "none",
	);

	const services = [
		{
			icon: Paintbrush,
			title: "Kitchen & Bath Remodeling",
			href: "/services/bathroom-remodel",
			cta: "Start My Remodel",
			description:
				"Full kitchen and bathroom remodels, tub-to-shower conversions, tile, vanity installs, and backsplash work — every scope from cosmetic refresh to full gut remodel.",
		},
		{
			icon: Hammer,
			title: "Finish Carpentry",
			href: "/services/finish-carpentry",
			cta: "Get Trim Quote",
			description:
				"Custom baseboards, crown molding, wainscoting, and interior trim. Clean, precise woodwork that adds lasting value to any room.",
		},
		{
			icon: Construction,
			title: "Flooring",
			href: "/services/flooring",
			cta: "Upgrade My Floors",
			description:
				"LVP, tile, and hardwood installation and repair. We also handle subfloor fixes and wood rot — the work other contractors skip.",
		},
		{
			icon: Home,
			title: "Door & Window",
			href: "/services/door-window",
			cta: "Fix My Doors",
			description:
				"Interior and exterior door installation, weatherstripping, and window repair to improve comfort and curb appeal.",
		},
		{
			icon: Lightbulb,
			title: "Lighting & Fixtures",
			href: "/services/lighting",
			cta: "Upgrade My Lighting",
			description:
				"Ceiling fans, recessed lighting, and fixture swaps. We upgrade your home lighting safely and leave the space clean.",
		},
		{
			icon: Wrench,
			title: "Handyman & Home Repair",
			href: "/services/handyman",
			cta: "Book a Handyman",
			description:
				"Drywall patching, door adjustments, TV mounting, and general repairs. We handle the punch list so you can focus on the bigger picture.",
		},
	];

	const reviews = [
		{
			quote:
				"We had a positive experience with Norbilt here in Vancouver, WA. I worked with Andrey, who was courteous, professional, efficient, and delivered high-quality work in a timely manner. It's hard to find reliable help these days, and I truly appreciated his attention to detail and expertise.",
			name: "M. Taylor",
			location: "Vancouver, WA",
			service: "Home Repairs",
		},
		{
			quote:
				"I hired Norbilt to stain my fence at my home in Vancouver, WA and they did an excellent job. Communication was clear, they showed up on time, and the quality of the work really shows. The stain came out even, clean, and professional — it completely refreshed the look of our yard.",
			name: "Angelo",
			location: "Vancouver, WA",
			service: "Fence Staining",
		},
		{
			quote:
				"Norbilt was awesome to work with. They transformed my outdated bathroom to something modern and I love it! Great company to work with and I am in love with my bathroom once again.",
			name: "David",
			location: "Vancouver, WA",
			service: "Bathroom Remodel",
		},
		{
			quote:
				"They did an excellent job installing my flooring — professional, efficient, and the final result looks amazing. The quality of work and attention to detail really stood out. Highly recommend them for any home projects!",
			name: "Mike",
			location: "Vancouver, WA",
			service: "Flooring Installation",
		},
		{
			quote:
				"NorBilt did a great job on my flooring and baseboards in Battle Ground, WA. The work was clean, precise, and finished on time. Everything looks solid and professionally done. Definitely recommend them for quality remodeling work.",
			name: "David B.",
			location: "Battle Ground, WA",
			service: "Flooring & Baseboards",
		},
		{
			quote:
				"Andrey and his team did an excellent job installing a mini split system. There was a mix up with the material that I ordered and Andrey handled the situation professionally with grace and patience. He communicated every step of the way, was timely and pleasant to work with. I highly recommend Andrey and will definitely work with him again.",
			name: "Dawn Trano",
			location: "Vancouver, WA",
			service: "Mini Split Installation",
		},
		{
			quote:
				"I had a great experience working with Andrey and his company, Norbilt, here in Vancouver, WA. The interior painting job they did on my home turned out even better than I expected. Andrey was professional, easy to communicate with, and paid close attention to detail throughout the entire process. The quality of the work really shows! Clean lines, smooth finishes, and everything was done on time.",
			name: "Emmanuel K.",
			location: "Vancouver, WA",
			service: "Interior Painting",
		},
		{
			quote:
				"Norbilt did a great job on flooring project. Andrey was professional, efficient, and made sure everything was installed perfectly. The floors look amazing and completely transformed the space. Very happy with the quality of work and would definitely recommend them.",
			name: "Roman K.",
			location: "Vancouver, WA",
			service: "Flooring Installation",
		},
		{
			quote:
				"Norbilt did a great job installing doors and windows in my Camas home. Andrey was professional, detail-oriented, and made sure everything was done right. The quality of work really shows — highly recommend!",
			name: "Joey D.",
			location: "Camas, WA",
			service: "Doors & Windows",
		},
		{
			quote:
				"I couldn't hold back on leaving a review, gotta say I am impressed with their professionalism! Came in, did the job and left a clean site always! I will recommend them to everyone!",
			name: "Dennis",
			location: "Vancouver, WA",
			service: "Home Repairs",
		},
		{
			quote:
				"Great experience with Norbilt. Andrey and his team were professional, easy to work with, and delivered high-quality work. Everything was smooth from start to finish. Highly recommend!",
			name: "Sam Y.",
			location: "Vancouver, WA",
			service: "Home Repairs",
		},
		{
			quote:
				"Norbilt has built me my dream bathroom. Andrey was quick to respond to me whenever I had any questions and was very respectful and pleasant to work with. Couldn't have been more happy with the experience!",
			name: "Ruvim C.",
			location: "Vancouver, WA",
			service: "Bathroom Remodel",
		},
		{
			quote:
				"Did really great job for my tiles in my bathroom came there did a quick and quality job highly recommend.",
			name: "Moses",
			location: "Vancouver, WA",
			service: "Bathroom Tile",
		},
		{
			quote:
				"I had a great experience working with Norbilt on my remodeling project. From start to finish, their team was professional, detail-oriented, and easy to communicate with. Andrey was especially helpful throughout the process — he made sure everything stayed on track and met my expectations. The quality of work really shows, and the final result turned out even better than I imagined.",
			name: "Taylor K.",
			location: "Vancouver, WA",
			service: "Remodeling",
		},
		{
			quote:
				"Andrey, did a great job! He's very good at listening to the customer, he cares about making sure he gets it done, also he came on time and did with short notice from me the customer. Excellent service, I highly recommend him for any work needed. Five stars!",
			name: "Susan",
			location: "Vancouver, WA",
			service: "Home Repairs",
		},
	];

	return (
		<div className="overflow-hidden bg-[#FDFCFB]">
			{/* Mobile Fixed CTA */}
			<motion.div
				initial={{ opacity: 0 }}
				style={{
					opacity: buttonOpacity,
					scale: buttonScale,
					pointerEvents: pointerEvents as any,
					left: "50%",
					x: "-50%",
				}}
				className="fixed bottom-6 z-50 w-[90%] md:hidden"
			>
				<a
					href="tel:+13602169920"
					className="flex items-center justify-center gap-3 bg-[#FFB800] text-black font-black py-4 rounded-full shadow-2xl border-2 border-white uppercase text-sm tracking-widest"
				>
					<Phone className="w-4 h-4" />
					Call For Free Estimate
				</a>
			</motion.div>

			{/* HERO SECTION */}
			<section
				ref={heroRef}
				className="relative min-h-screen flex items-center overflow-hidden"
			>
				<div className="absolute inset-0">
					<Image
						src="/hero-bathroom.jpg"
						sizes="100vw"
						alt="Bathroom remodel by Norbilt — glass shower, oak vanity, Vancouver WA"
						fill
						priority
						className="object-cover object-center"
					/>
					<div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/30 to-transparent" />
				</div>

				<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-64 md:pb-40">
					<div className="max-w-4xl space-y-6">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							className="flex flex-wrap items-center gap-4"
						>
							<span className="inline-flex items-center px-4 py-1.5 rounded-md bg-[#FFB800] text-black text-xs font-black uppercase tracking-widest shadow-lg">
								Licensed Contractor
							</span>
							<span className="inline-flex items-center gap-2 text-white font-bold text-sm drop-shadow-md">
								<MapPin className="w-5 h-5 text-[#FFB800]" />
								VANCOUVER, WASHINGTON
							</span>
						</motion.div>

						<motion.h1
							initial={{ opacity: 0, x: -30 }}
							animate={{ opacity: 1, x: 0 }}
							className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase drop-shadow-2xl"
						>
							General <br />
							<span className="text-[#FFB800]">Contractor</span> <br />
							Vancouver, WA
						</motion.h1>

						<p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-2xl font-medium drop-shadow-md border-l-8 border-[#FFB800] pl-6">
							Licensed general contractor in Vancouver, WA specializing in kitchen & bathroom remodeling, finish carpentry, and full home renovations. licensed, bonded & insured. Free written estimates — serving all of Clark County.
						</p>

						<div className="pt-8 space-y-4">
							<Link
								href="/contact"
								className="group inline-flex items-center justify-center gap-3 px-10 py-6 bg-linear-to-b from-[#FFD700] to-[#CC9900] text-[#1F2E2B] rounded-xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all"
							>
								Book Free Walkthrough
								<ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
							</Link>
							<p className="text-white/50 text-sm font-medium">
								Or call <a href="tel:+13602169920" className="text-white/70 hover:text-white transition-colors">(360) 216-9920</a> — free estimates, no obligation
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* HOLIDAY SPECIAL */}
			<section className="relative bg-[#1F2E2B] overflow-hidden">
				{/* subtle diagonal lines texture */}
				<div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)", backgroundSize: "12px 12px" }} />
				<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-14 md:py-16">
					<div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-16">

						{/* Left — copy */}
						<div className="flex-1 space-y-5">
							<div className="flex flex-wrap items-center gap-3">
								<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFB800] text-black text-[10px] font-black uppercase tracking-widest">
									Holiday Special
								</span>
								<span className="text-[#A7C4B5] text-sm font-bold">Limited spots left before the new year</span>
							</div>
							<h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter leading-tight">
								Book Before the Holidays.<br />
								<span className="text-[#FFB800]">Lock In 2026 Pricing.</span>
							</h2>
							<p className="text-[#A7C4B5] text-lg leading-relaxed max-w-xl">
								We&apos;re filling our December and January calendar now. Book your free walkthrough before <strong className="text-white">December 15</strong> and we&apos;ll hold your spot, lock in current pricing, and have your written estimate ready before the holidays hit.
							</p>
							<div className="flex flex-wrap gap-3 pt-1">
								{["Written estimate included", "No deposit to hold your slot", "Start date flexible into January"].map((item) => (
									<span key={item} className="flex items-center gap-1.5 text-sm text-[#A7C4B5] font-medium">
										<CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0" />
										{item}
									</span>
								))}
							</div>
						</div>

						{/* Right — countdown + CTA */}
						<div className="lg:w-80 space-y-5">
							{/* Countdown */}
							<div className="bg-black/30 border border-white/10 rounded-2xl p-5 space-y-3">
								<p className="text-[10px] font-black uppercase tracking-widest text-[#FFB800]">Offer expires Dec 15</p>
								<div className="grid grid-cols-4 gap-2 text-center">
									{[
										{ val: timeLeft.days, label: "Days" },
										{ val: timeLeft.hours, label: "Hrs" },
										{ val: timeLeft.minutes, label: "Min" },
										{ val: timeLeft.seconds, label: "Sec" },
									].map(({ val, label }) => (
										<div key={label} className="bg-white/5 rounded-xl py-3 px-1">
											<div className="text-2xl font-black text-white tabular-nums leading-none">
												{String(val).padStart(2, "0")}
											</div>
											<div className="text-[10px] text-white/40 font-bold uppercase mt-1">{label}</div>
										</div>
									))}
								</div>
							</div>
							<Link
								href="/contact"
								className="group flex items-center justify-center gap-3 w-full px-8 py-5 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl text-sm"
							>
								Claim My Spot
								<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
							</Link>
							<p className="text-center text-[#A7C4B5]/60 text-xs font-medium">Free walkthrough · No obligation · Slots limited</p>
						</div>

					</div>
				</div>
			</section>

			{/* AUTHORITY BLOCK - Simplified for Audit */}
			<section className="py-24 bg-white border-b border-gray-100">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="grid lg:grid-cols-3 gap-12 items-start">
						<div className="lg:col-span-2 space-y-6">
							<h2 className="text-4xl font-black text-[#1F2E2B] uppercase tracking-tighter">
								Clark County's Remodeling Contractor
							</h2>
							<p className="text-lg text-gray-700 leading-relaxed">
								Norbilt is a licensed general contractor in Vancouver, WA specializing in <strong>kitchen and bathroom remodeling</strong>, finish carpentry, and interior renovations. From a tile backsplash to a full gut remodel — every scope handled by the same licensed crew, with a written estimate before any work starts.
							</p>
							<p className="text-lg text-gray-700 leading-relaxed">
								We also handle the smaller stuff — drywall, doors, flooring, lighting — so you have one contractor for everything. Licensed and insured. Serving Vancouver, Camas, Ridgefield, Battle Ground, and all of Clark County.
							</p>
						</div>
						<div className="bg-[#F8F6F3] p-8 rounded-3xl border-2 border-[#FFB800]/20">
							<h3 className="text-xl font-black mb-4 uppercase">We Specialize In</h3>
							<ul className="space-y-3 font-bold text-gray-600">
								<li className="flex items-center gap-2">
									<CheckCircle2 className="w-5 h-5 text-[#FFB800]" /> Kitchen Remodeling
								</li>
								<li className="flex items-center gap-2">
									<CheckCircle2 className="w-5 h-5 text-[#FFB800]" /> Bathroom Remodeling
								</li>
								<li className="flex items-center gap-2">
									<CheckCircle2 className="w-5 h-5 text-[#FFB800]" /> Tub-to-Shower Conversions
								</li>
								<li className="flex items-center gap-2">
									<CheckCircle2 className="w-5 h-5 text-[#FFB800]" /> Finish Carpentry & Trim
								</li>
								<li className="flex items-center gap-2">
									<CheckCircle2 className="w-5 h-5 text-[#FFB800]" /> Full Home Renovations
								</li>
							</ul>
						</div>
					</div>
				</div>
			</section>

			{/* HOW IT WORKS */}
			<section className="py-24 bg-[#F8F6F3] border-b border-gray-100">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<SectionHeader
						eyebrow="Simple Process"
						title="How It Works"
						description="Finding a trusted general contractor in Vancouver WA should be simple."
						centered
					/>
					<div className="grid md:grid-cols-3 gap-10 mt-16">
						{[
							{
								step: "01",
								icon: Phone,
								title: "Free Estimate",
								desc: "Call or message us to describe your project. Our general contractor team visits your home and gives you a clear, written quote before any work begins.",
							},
							{
								step: "02",
								icon: Clock,
								title: "We Schedule",
								desc: "We confirm a date that works for you. Then, our team shows up on time and respects your home. We also communicate clearly throughout the job.",
							},
							{
								step: "03",
								icon: CheckCircle2,
								title: "Done Right",
								desc: "Finally, we complete the work to a high standard. Your home is left clean. The job is done the way it was quoted — no surprises.",
							},
						].map((item) => (
							<div
								key={item.step}
								className="relative flex flex-col items-start"
							>
								<span className="text-7xl font-black text-[#FFB800]/20 leading-none mb-4">
									{item.step}
								</span>
								<div className="w-12 h-12 bg-[#2D5A3D] rounded-xl flex items-center justify-center mb-4">
									<item.icon className="w-6 h-6 text-white" />
								</div>
								<h3 className="text-xl font-black text-[#1F2E2B] uppercase mb-2">
									{item.title}
								</h3>
								<p className="text-gray-600 leading-relaxed">{item.desc}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<StatsBar />

			{/* SERVICES SECTION */}
			<section className="py-32 bg-[#E8E4DE]/50">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<SectionHeader
						eyebrow="Our Work"
						title="Our Services"
						description="Licensed home repairs and remodeling across Clark County, WA — from quick handyman fixes to full kitchen and bath remodels."
					/>
					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
						{services.map((s, i) => (
							<ServiceCard key={s.title} {...s} index={i} />
						))}
					</div>

					{/* EXTENDED SERVICE LIST */}
					<div className="mt-16 border border-[#E8E4DE] rounded-2xl p-8 bg-white">
						<h3 className="text-sm font-black uppercase tracking-widest text-[#2D5A3D] mb-6">
							More Services We Handle
						</h3>
						<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
							{[
								"Drywall Patching",
								"TV Mounting",
								"Caulking & Sealing",
								"Furniture Assembly",
								"Crown Molding",
								"Wainscoting",
								"Window Trim",
								"Door Casing",
								"Tile & Grout",
								"Backsplash Install",
								"Vanity Replacement",
								"Faucet & Sink Install",
								"Cabinet Hardware",
								"Ceiling Fan Install",
								"Recessed Lighting",
								"Under-Cabinet Lighting",
								"Fence Staining",
								"Soffit & Fascia Repair",
								"Wood Rot Repair",
								"Deck Repair",
								"LVP / Hardwood Install",
								"Subfloor Repair",
								"Weatherstripping",
								"Property Punch Lists",
							].map((service) => (
								<div
									key={service}
									className="flex items-center gap-2 text-sm text-gray-600 font-medium"
								>
									<CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0" />
									{service}
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* FEATURE SECTION */}
			<section className="py-24 bg-white">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="bg-[#1F2E2B] rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
						<div className="lg:w-1/2 relative h-96 lg:h-auto">
							<Image
								src="https://images.unsplash.com/photo-1682888818696-906287d759f5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1vZGVybiUyMGJhdGhyb29tfGVufDB8fDB8fHww"
								alt="Modern bathroom remodel by Norbilt in Vancouver WA"
								fill
								sizes="(max-width: 1024px) 100vw, 50vw"
								className="object-cover"
							/>
							<div className="absolute top-6 left-6 bg-[#FFB800] text-black font-black px-4 py-2 rounded-lg text-xs uppercase tracking-widest shadow-xl">
								The Norbilt Standard
							</div>
						</div>
						<div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-center">
							<h2 className="text-3xl md:text-5xl font-black text-white uppercase leading-none mb-8">
								Quality <span className="text-[#FFB800]">Repairs</span> & New{" "}
								<span className="text-[#FFB800]">Setup</span>
							</h2>
							<p className="text-[#A7C4B5] text-lg leading-relaxed mb-6">
								As a licensed <strong>Vancouver general contractor</strong>, we diagnose and fix home damage correctly — not just quickly. Every repair is done to last.
							</p>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/10">
								<div className="space-y-2">
									<h3 className="text-[#FFB800] font-black uppercase text-sm flex items-center gap-2">
										<Wrench className="w-4 h-4" /> Repairs
									</h3>
									<p className="text-white/70 text-sm">
										Drywall patching and wood rot fixes.
									</p>
								</div>
								<div className="space-y-2">
									<h3 className="text-[#FFB800] font-black uppercase text-sm flex items-center gap-2">
										<Hammer className="w-4 h-4" /> Install
									</h3>
									<p className="text-white/70 text-sm">
										New floors, trim, and lights.
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* SERVICE AREA */}
			{/* SERVICE AREAS */}
			<section className="py-24 bg-[#FDFCFB]">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="text-center mb-12">
						<span className="text-[#FFB800] font-black uppercase tracking-[0.3em] text-xs">
							Licensed General Contractor
						</span>
						<h2 className="text-3xl md:text-4xl font-black text-[#1F2E2B] uppercase tracking-tighter mt-2 mb-4">
							Serving All of Clark County, WA
						</h2>
						<p className="max-w-2xl mx-auto text-gray-600 text-lg">
							Norbilt is a licensed general contractor serving Vancouver and all Clark County communities. Select your city below for local rates and service info.
						</p>
					</div>
					<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
						{[
							{ name: "Vancouver", slug: "vancouver" },
							{ name: "Camas", slug: "camas" },
							{ name: "Ridgefield", slug: "ridgefield" },
							{ name: "Battle Ground", slug: "battle-ground" },
							{ name: "Washougal", slug: "washougal" },
							{ name: "Brush Prairie", slug: "brush-prairie" },
							{ name: "Felida", slug: "felida" },
							{ name: "Hazel Dell", slug: "hazel-dell" },
							{ name: "Salmon Creek", slug: "salmon-creek" },
							{ name: "Five Corners", slug: "five-corners" },
							{ name: "Orchards", slug: "orchards" },
							{ name: "Mill Plain", slug: "mill-plain" },
							{ name: "Lake Shore", slug: "lake-shore" },
						].map((city) => (
							<Link
								key={city.slug}
								href={`/locations/${city.slug}`}
								className="flex items-center gap-2 px-5 py-4 bg-white border border-gray-200 rounded-2xl text-sm font-bold text-gray-600 hover:border-[#FFB800] hover:text-[#1F2E2B] hover:shadow-md transition-all duration-200 group"
							>
								<MapPin className="w-4 h-4 text-[#FFB800] shrink-0" />
								{city.name}, WA
							</Link>
						))}
					</div>
					<div className="text-center mt-8">
						<Link
							href="/locations"
							className="inline-flex items-center gap-2 text-[#2D5A3D] font-black text-sm uppercase tracking-widest hover:gap-3 transition-all"
						>
							View All Service Areas <ArrowRight className="w-4 h-4" />
						</Link>
					</div>
				</div>
			</section>

			{/* WHY CHOOSE US */}
			<section className="py-32 bg-white">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-20 items-center">
					<div className="relative">
						<div className="relative aspect-4/5 rounded-3xl overflow-hidden shadow-2xl">
							<Image
								src="/remodel-images/IMG_1897%202.jpg"
								alt="Bathroom remodel by Norbilt in Vancouver WA"
								fill
								sizes="(max-width: 1024px) 100vw, 50vw"
								className="object-cover object-top"
							/>
						</div>
						<div className="absolute -bottom-8 -right-8 bg-[#1F2E2B] p-10 rounded-2xl shadow-2xl border-b-8 border-[#FFB800]">
							<a
								href="https://www.google.com/maps/place/Norbilt/@45.6933319,-122.5403396,11z/data=!3m1!4b1!4m6!3m5!1s0x6ba3be3e3106abb:0x1cb70e756db2c95b!8m2!3d45.6933319!4d-122.5403396!16s%2Fg%2F11yzz5_myb"
								target="_blank"
								rel="noopener noreferrer"
								className="block hover:opacity-90 transition-opacity"
							>
								<p className="text-[#FFB800] font-black text-sm uppercase tracking-widest">Read our</p>
								<p className="text-white font-black text-sm mt-1 uppercase tracking-widest">reviews on</p>
								<p className="text-[#FFB800]/80 text-[10px] uppercase font-black italic">Google →</p>
							</a>
						</div>
					</div>
					<div>
						<SectionHeader
							eyebrow="Our Standard"
							title="Expert Home Help"
							description="We make hiring a pro easy with clear talk and quality work."
							centered={false}
						/>
						<div className="space-y-10 mt-12">
							{[
								{
									icon: Shield,
									title: "Licensed",
									desc: "We are a licensed general contractor, bonded and insured in Washington State.",
								},
								{
									icon: Award,
									title: "Quality",
									desc: "We sweat the small stuff — cuts, gaps, and finish quality that separate good work from great.",
								},
								{
									icon: Clock,
									title: "Reliable",
									desc: "We show up when we say we will, finish on schedule, and leave the space cleaner than we found it.",
								},
							].map((item, i) => (
								<div key={item.title} className="flex gap-6 group">
									<div className="shrink-0 w-16 h-16 bg-[#F8F6F3] rounded-2xl flex items-center justify-center group-hover:bg-[#FFB800] transition-all">
										<item.icon className="w-8 h-8 text-[#2D5A3D]" />
									</div>
									<div>
										<h3 className="text-xl font-black text-[#1F2E2B] mb-2 uppercase">
											{item.title}
										</h3>
										<p className="text-gray-600 font-medium">{item.desc}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* CTA STRIP */}
			<section className="py-12 bg-[#FFB800]">
				<div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
					<p className="text-[#1F2E2B] font-black text-xl uppercase tracking-tight text-center md:text-left">
						Licensed. Insured. 1-Year Warranty. Free Estimate.
					</p>
					<div className="flex flex-col sm:flex-row gap-4 shrink-0">
						<Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-[#1F2E2B] text-white font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all text-sm">
							Get Free Estimate <ArrowRight className="w-4 h-4" />
						</Link>
						<Link href="tel:+13602169920" className="inline-flex items-center gap-3 px-8 py-4 border-2 border-[#1F2E2B] text-[#1F2E2B] font-black uppercase tracking-widest rounded-xl hover:bg-[#1F2E2B] hover:text-white transition-all text-sm">
							<Phone className="w-4 h-4" /> 360.216.9920
						</Link>
					</div>
				</div>
			</section>

			{/* PROJECT GALLERY */}
			<section className="py-24 bg-[#F8F6F3]">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<SectionHeader
						eyebrow="Real Projects"
						title="Our Work in Clark County"
						description="Every photo is a real completed job — no stock images, no staging."
						centered
					/>

					{/* BEFORE / AFTER FEATURED */}
					<div className="mt-16">
						<BeforeAfterSlider
							beforeSrc="/before-after-bath/4B7B4C72-3203-41BA-9B51-E623563332FF_1_201_a.jpeg"
							afterSrc="/before-after-bath/bathroom.jpg.png"
							beforeAlt="Bathroom before remodel — dated tile and dark wood vanity"
							afterAlt="Bathroom after remodel by Norbilt — modern marble and freestanding tub"
							label="Bathroom Remodel — Vancouver, WA"
							aspectClass="aspect-3/2"
						/>
					</div>

					{/* PROJECT GRID */}
					<div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
						{[
							{
								src: "/remodel-images/IMG_7645.jpg",
								alt: "Kitchen cabinet and backsplash remodel Vancouver WA",
								label: "Kitchen Remodel",
							},
							{
								src: "/remodel-images/IMG_2490.jpg",
								alt: "Marble tub surround tile installation Vancouver WA",
								label: "Bathroom Tile",
							},
							{
								src: "/remodel-images/IMG_6433.jpg",
								alt: "Cedar fence and stamped concrete patio Vancouver WA",
								label: "Fence & Outdoor",
							},
							{
								src: "/remodel-images/IMG_7649.jpg",
								alt: "Full kitchen remodel with gray cabinets Vancouver WA",
								label: "Kitchen Remodel",
							},
							{
								src: "/remodel-images/remodel-0.jpg",
								alt: "Wide plank hardwood flooring installation Vancouver WA",
								label: "Hardwood Flooring",
							},
							{
								src: "/remodel-images/remodel-1.jpg",
								alt: "Hardwood flooring living room Clark County WA",
								label: "Flooring Installation",
							},
						].map((photo) => (
							<div
								key={photo.src}
								className="relative aspect-square rounded-2xl overflow-hidden group"
							>
								<Image
									src={photo.src}
									alt={photo.alt}
									fill
									sizes="(max-width: 768px) 50vw, 33vw"
									className="object-cover group-hover:scale-105 transition-transform duration-500"
								/>
								<div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
								<div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
									<span className="text-[10px] font-black uppercase tracking-widest text-white bg-[#FFB800] px-3 py-1 rounded-full">
										{photo.label}
									</span>
								</div>
							</div>
						))}
					</div>
					<div className="mt-8 text-center">
						<Link
							href="/portfolio"
							className="inline-flex items-center gap-3 px-8 py-4 bg-[#1F2E2B] text-white font-black uppercase tracking-widest rounded-xl hover:bg-[#2D5A3D] transition-all shadow-lg"
						>
							View All Projects
							<ArrowRight className="w-5 h-5" />
						</Link>
					</div>
				</div>
			</section>

			{/* TESTIMONIALS */}
			<section className="py-32 bg-[#1F2E2B] overflow-hidden">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
					<SectionHeader
						eyebrow="Customer Reviews"
						title="What Vancouver Homeowners Say"
						description="Real feedback from real customers across Clark County, WA."
						centered
						light
					/>
					<div className="text-center mt-4">
						<Link href="/remodel-promise" className="text-[#FFB800] text-sm font-bold hover:text-white transition-colors">
							Every remodel is backed by the Norbilt Remodel Promise →
						</Link>
					</div>
				</div>
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
						{reviews.map((review, i) => (
							<div
								key={i}
								className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col gap-4"
							>
								<div className="flex items-center justify-between">
									<div className="flex gap-1">
										{[...Array(5)].map((_, j) => (
											<Star
												key={j}
												className="w-4 h-4 fill-[#FFB800] text-[#FFB800]"
											/>
										))}
									</div>
									<span className="text-[#FFB800] text-xs font-black uppercase tracking-widest">
										{review.service}
									</span>
								</div>
								<p className="text-white/80 leading-relaxed flex-1 italic text-sm">
									&ldquo;{review.quote}&rdquo;
								</p>
								<div>
									<p className="font-black text-white">{review.name}</p>
									<p className="text-[#A7C4B5] text-sm">{review.location}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA STRIP — after Testimonials */}
			<section className="py-16 bg-white border-y border-gray-100">
				<div className="max-w-4xl mx-auto px-6 text-center space-y-6">
					<p className="text-[#2D5A3D] font-black uppercase tracking-widest text-xs">27 Five-Star Reviews · Clark County, WA</p>
					<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tighter">
						Ready to Join Them?
					</h2>
					<p className="text-gray-500 font-medium max-w-xl mx-auto">
						Free estimate, honest pricing, and a 1-year warranty on every job. No obligation.
					</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
						<Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-lg">
							Get Free Estimate <ArrowRight className="w-4 h-4" />
						</Link>
						<Link href="tel:+13602169920" className="inline-flex items-center gap-3 px-8 py-4 border-2 border-gray-200 text-[#1F2E2B] font-black uppercase tracking-widest rounded-xl hover:border-[#1F2E2B] transition-all">
							<Phone className="w-4 h-4" /> 360.216.9920
						</Link>
					</div>
					<p className="text-gray-400 text-sm flex items-center justify-center gap-2">
						<span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
						Usually responds within 2 hours · Mon–Sat 8am–6pm
					</p>
				</div>
			</section>

			<HomeFaqSection />

			{/* FROM THE BLOG */}
			<section className="py-24 bg-white border-t border-gray-100">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="flex items-end justify-between mb-12">
						<div>
							<p className="text-[#FFB800] font-black uppercase tracking-[0.3em] text-[10px] mb-3">
								Clark County Resources
							</p>
							<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tighter">
								From the Blog
							</h2>
						</div>
						<Link
							href="/blog"
							className="text-sm font-black uppercase tracking-widest text-[#2D5A3D] hover:text-[#FFB800] transition-colors hidden sm:block"
						>
							All Articles →
						</Link>
					</div>
					<div className="grid md:grid-cols-3 gap-8">
						<Link
							href="/blog/bathroom-remodel-cost-clark-county-wa"
							className="group bg-[#1F2E2B] rounded-3xl p-8 border border-[#2D5A3D] hover:border-[#FFB800] hover:shadow-lg transition-all"
						>
							<p className="text-[10px] font-black uppercase tracking-widest text-[#FFB800] mb-4">
								Complete Cost Guide
							</p>
							<h3 className="text-lg font-black text-white leading-snug mb-3 group-hover:text-[#FFB800] transition-colors">
								Bathroom Remodel Cost in Clark County WA (2026)
							</h3>
							<p className="text-sm text-[#A7C4B5] leading-relaxed">
								Real price ranges for every scope — from an $800 refresh to a
								$35,000 gut remodel. Cost tables, city breakdowns, red flags.
							</p>
							<p className="mt-6 text-[10px] font-black uppercase tracking-widest text-[#FFB800]">
								Read Article →
							</p>
						</Link>
						<Link
							href="/blog/battle-ground-handyman-what-to-expect"
							className="group bg-[#F8F6F3] rounded-3xl p-8 border border-gray-100 hover:border-[#FFB800] hover:shadow-lg transition-all"
						>
							<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-4">
								Hiring Guide
							</p>
							<h3 className="text-lg font-black text-[#1F2E2B] leading-snug mb-3 group-hover:text-[#2D5A3D] transition-colors">
								Battle Ground Handyman: What to Expect
							</h3>
							<p className="text-sm text-gray-500 leading-relaxed">
								How to hire a licensed handyman in North Clark County and what
								the process looks like.
							</p>
							<p className="mt-6 text-[10px] font-black uppercase tracking-widest text-[#FFB800]">
								Read Article →
							</p>
						</Link>
						<Link
							href="/blog/clark-county-home-repair-checklist"
							className="group bg-[#F8F6F3] rounded-3xl p-8 border border-gray-100 hover:border-[#FFB800] hover:shadow-lg transition-all"
						>
							<p className="text-[10px] font-black uppercase tracking-widest text-[#2D5A3D] mb-4">
								Checklist
							</p>
							<h3 className="text-lg font-black text-[#1F2E2B] leading-snug mb-3 group-hover:text-[#2D5A3D] transition-colors">
								Clark County Home Repair Checklist
							</h3>
							<p className="text-sm text-gray-500 leading-relaxed">
								The maintenance tasks Clark County homeowners should handle
								before they become costly repairs.
							</p>
							<p className="mt-6 text-[10px] font-black uppercase tracking-widest text-[#FFB800]">
								Read Article →
							</p>
						</Link>
					</div>
				</div>
			</section>

			<section className="py-12 bg-[#14201D] text-center text-xs md:text-sm font-black text-[#A7C4B5] uppercase tracking-[0.4em] px-4">
				WA Licensed General Contractor • Serving Vancouver & Camas
			</section>
		</div>
	);
}

