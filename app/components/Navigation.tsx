"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	Menu,
	X,
	ChevronDown,
	Phone,
	Hammer,
	Layers,
	Wrench,
	Building2,
	MapPin,
} from "lucide-react";
import { siFacebook, siHouzz, siNextdoor, siYelp } from "simple-icons";
import { motion, AnimatePresence } from "framer-motion";
import {
	PHONE_DISPLAY,
	PHONE_TEL,
	HOURS_SHORT,
	LICENSE,
	REPLY_PROMISE_SHORT,
	SOCIAL_LINKS,
} from "@/lib/site";
import { scrollToVisibleLeadForm } from "@/lib/scrollToLeadForm";
import BrandIcon from "@/app/components/BrandIcon";

const SOCIAL_ICON_LINKS = [
	{ name: "Facebook", href: SOCIAL_LINKS.facebook, icon: siFacebook },
	{ name: "Houzz", href: SOCIAL_LINKS.houzz, icon: siHouzz },
	{ name: "Nextdoor", href: SOCIAL_LINKS.nextdoor, icon: siNextdoor },
	{ name: "Yelp", href: SOCIAL_LINKS.yelp, icon: siYelp },
];

type DropdownKey = "services" | "areas" | "about" | null;
type MobileSection = "services" | "areas" | "about" | null;

const SERVICE_COLUMNS: {
	label: string;
	icon: React.ElementType;
	items: { name: string; href: string; desc: string }[];
}[] = [
	{
		label: "Remodeling",
		icon: Hammer,
		items: [
			{ name: "Kitchen & Bath Remodeling", href: "/services/kitchen-bath", desc: "Full gut remodels, tile, vanities & backsplash" },
			{ name: "Kitchen Remodeling", href: "/services/kitchen-remodel", desc: "Cabinets, countertops & layout changes" },
			{ name: "Bathroom Remodeling", href: "/services/bathroom-remodel", desc: "Tub-to-shower, tile & vanities" },
			{ name: "Home Renovation", href: "/services/home-renovation", desc: "Whole-home and multi-room updates" },
			{ name: "Home Additions", href: "/services/home-additions", desc: "Room additions & garage conversions" },
		],
	},
	{
		label: "Flooring & Trim",
		icon: Layers,
		items: [
			{ name: "Flooring Installation", href: "/services/flooring", desc: "LVP, tile & hardwood installation" },
			{ name: "Finish Carpentry", href: "/services/finish-carpentry", desc: "Baseboards, casing & custom trim" },
			{ name: "Crown Molding", href: "/services/crown-molding", desc: "Vancouver & Camas" },
		],
	},
	{
		label: "Repairs",
		icon: Wrench,
		items: [
			{ name: "Handyman", href: "/services/handyman", desc: "Punch lists & small repairs" },
			{ name: "Home Repair", href: "/services/home-repair", desc: "General repairs across Clark County" },
			{ name: "Drywall Repair", href: "/services/drywall-repair", desc: "Patching, holes & water damage" },
			{ name: "Doors & Windows", href: "/services/door-window", desc: "Install, repair & weatherstripping" },
			{ name: "Lighting & Fixtures", href: "/services/lighting", desc: "Fans, recessed & fixture swaps" },
			{ name: "Dry Rot Repair", href: "/services/dry-rot-repair", desc: "Wood rot & moisture damage" },
			{ name: "Deck Repair", href: "/services/deck-repair", desc: "Boards, railings & structural fixes" },
			{ name: "Fence Repair", href: "/services/fence-repair", desc: "Panels, posts & gates" },
		],
	},
	{
		label: "Commercial",
		icon: Building2,
		items: [
			{ name: "Commercial Services", href: "/services/commercial", desc: "Tenant improvements & repairs" },
		],
	},
];

const AREA_LINKS = [
	{ name: "Vancouver", href: "/locations/vancouver" },
	{ name: "Camas", href: "/locations/camas" },
	{ name: "Ridgefield", href: "/locations/ridgefield" },
	{ name: "Battle Ground", href: "/locations/battle-ground" },
	{ name: "Washougal", href: "/locations/washougal" },
	{ name: "Salmon Creek", href: "/locations/salmon-creek" },
	{ name: "Hazel Dell", href: "/locations/hazel-dell" },
	{ name: "Brush Prairie", href: "/locations/brush-prairie" },
	{ name: "Felida", href: "/locations/felida" },
];

const ABOUT_LINKS = [
	{ name: "About Norbilt", href: "/about", desc: "Who we are and how we work" },
	{ name: "Remodel Promise", href: "/remodel-promise", desc: "What we guarantee on every remodel" },
	{ name: "Warranty", href: "/warranty", desc: "1-year warranty coverage details" },
	{ name: "Pricing", href: "/pricing", desc: "Real price ranges for every service" },
	{ name: "FAQ", href: "/faq", desc: "Answers to common questions" },
	{ name: "Blog", href: "/blog", desc: "Guides for Clark County homeowners" },
];

function scrollToLeadFormOrGo(e: React.MouseEvent) {
	if (scrollToVisibleLeadForm()) {
		e.preventDefault();
	}
}

function broadcastMenuOpen(open: boolean) {
	if (typeof window !== "undefined") {
		window.dispatchEvent(new CustomEvent("norbilt:menu-open", { detail: open }));
	}
}

export default function Navigation() {
	const pathname = usePathname();
	const isHome = pathname === "/";

	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
	const [mobileExpanded, setMobileExpanded] = useState<MobileSection>(null);
	const navRef = useRef<HTMLDivElement>(null);
	const headerContainerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 40);
		handleScroll();
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	// Keep --header-h in sync with the real rendered header height (utility
	// bar + main bar) so any page can reliably offset content below it,
	// including mid-animation as the utility bar collapses on scroll.
	useEffect(() => {
		const el = headerContainerRef.current;
		if (!el || typeof ResizeObserver === "undefined") return;
		const setVar = () => {
			document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
		};
		setVar();
		const observer = new ResizeObserver(setVar);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	// Close dropdown on outside click / Escape
	useEffect(() => {
		function onDocClick(e: MouseEvent) {
			if (navRef.current && !navRef.current.contains(e.target as Node)) {
				setOpenDropdown(null);
			}
		}
		function onKeyDown(e: KeyboardEvent) {
			if (e.key === "Escape") {
				setOpenDropdown(null);
				setIsMobileMenuOpen(false);
			}
		}
		document.addEventListener("mousedown", onDocClick);
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("mousedown", onDocClick);
			document.removeEventListener("keydown", onKeyDown);
		};
	}, []);

	// Lock body scroll + notify sticky bar while mobile menu is open
	useEffect(() => {
		document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
		broadcastMenuOpen(isMobileMenuOpen);
		return () => {
			document.body.style.overflow = "";
		};
	}, [isMobileMenuOpen]);

	const solid = !isHome || isScrolled;

	const linkClass = `px-3 py-2 text-sm font-bold transition-all duration-200 rounded-lg flex items-center gap-1 relative group ${
		solid ? "text-[#2C3E3A] hover:text-[#2D5A3D]" : "text-[#F8F6F3]/90 hover:text-[#F8F6F3]"
	}`;

	const underline = (
		<span className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-[#FFB800] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
	);

	return (
		<>
			<div ref={headerContainerRef} className="fixed top-0 left-0 right-0 z-50">
				{/* Utility bar — desktop only */}
				<AnimatePresence>
					{!isScrolled && (
						<motion.div
							initial={{ height: 0, opacity: 0 }}
							animate={{ height: "auto", opacity: 1 }}
							exit={{ height: 0, opacity: 0 }}
							transition={{ duration: 0.2 }}
							className="hidden lg:block bg-[#14201D] overflow-hidden"
						>
							<div className="max-w-7xl mx-auto px-6 lg:px-8 h-8 flex items-center justify-between text-[11px] font-bold text-white/60">
								<span>
									Licensed · Bonded · Insured · WA Lic. <span className="text-white/80">{LICENSE}</span>
								</span>
								<div className="flex items-center gap-4">
									<span>{HOURS_SHORT}</span>
									<a href={`tel:${PHONE_TEL}`} className="hover:text-[#FFB800] transition-colors">
										Call or text {PHONE_DISPLAY}
									</a>
									<span className="flex items-center gap-2.5">
										{SOCIAL_ICON_LINKS.map(({ name, href, icon }) => (
											<a
												key={name}
												href={href}
												target="_blank"
												rel="noopener noreferrer"
												aria-label={`Norbilt on ${name}`}
												className="hover:text-[#FFB800] transition-colors"
											>
												<BrandIcon icon={icon} className="w-3 h-3" />
											</a>
										))}
									</span>
								</div>
							</div>
						</motion.div>
					)}
				</AnimatePresence>

				{/* Main bar */}
				<nav
					ref={navRef}
					className={`transition-all duration-300 ${
						solid ? "bg-[#F8F6F3]/95 backdrop-blur-md shadow-sm" : "bg-transparent"
					} ${isScrolled ? "h-[4.5rem]" : "h-24"}`}
				>
					<div className="max-w-7xl mx-auto px-6 lg:px-8 h-full">
						<div className="flex items-center justify-between h-full">
							{/* Logo */}
							<Link href="/" className="relative flex items-center group shrink-0">
								<span className="sr-only">Norbilt General Contractor Vancouver WA</span>
								<div
									className="relative w-16 h-16 transition-transform duration-300"
									style={{
										transform: isScrolled ? "scale(1)" : "scale(1.6)",
										transformOrigin: "left center",
									}}
								>
									<Image
										src="/NORBILT.png"
										alt="Norbilt Home Repairs Logo"
										sizes="128px"
										fill
										className={`object-contain transition-all duration-300 ${
											solid ? "brightness-100" : "brightness-0 invert drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
										}`}
									/>
								</div>
							</Link>

							{/* Desktop Nav */}
							<div className="hidden lg:flex items-center gap-0.5">
								{/* Services mega menu */}
								<div
									className="relative"
									onMouseEnter={() => setOpenDropdown("services")}
									onMouseLeave={() => setOpenDropdown(null)}
								>
									<button
										className={linkClass}
										aria-expanded={openDropdown === "services"}
										aria-haspopup="true"
										onClick={() => setOpenDropdown((d) => (d === "services" ? null : "services"))}
									>
										{underline}
										Services
										<ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === "services" ? "rotate-180" : ""}`} />
									</button>
									<AnimatePresence>
										{openDropdown === "services" && (
											<motion.div
												initial={{ opacity: 0, y: 8 }}
												animate={{ opacity: 1, y: 0 }}
												exit={{ opacity: 0, y: 8 }}
												transition={{ duration: 0.15 }}
												className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-screen max-w-4xl"
											>
												<div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
													<div className="grid grid-cols-5 gap-0">
														<div className="col-span-4 grid grid-cols-4 gap-6 p-8">
															{SERVICE_COLUMNS.map((col) => (
																<div key={col.label}>
																	<div className="flex items-center gap-2 mb-4">
																		<col.icon className="w-4 h-4 text-[#FFB800]" />
																		<span className="text-[11px] font-black uppercase tracking-widest text-[#FFB800]">
																			{col.label}
																		</span>
																	</div>
																	<ul className="space-y-4">
																		{col.items.map((item) => (
																			<li key={item.href}>
																				<Link
																					href={item.href}
																					onClick={() => setOpenDropdown(null)}
																					className="block group/item"
																				>
																					<span className="block text-sm font-black text-[#1F2E2B] group-hover/item:text-[#2D5A3D] transition-colors">
																						{item.name}
																					</span>
																					<span className="block text-xs text-gray-400 mt-0.5 leading-snug">
																						{item.desc}
																					</span>
																				</Link>
																			</li>
																		))}
																	</ul>
																</div>
															))}
														</div>
														{/* Owner card */}
														<div className="col-span-1 bg-[#1F2E2B] p-7 flex flex-col">
															<div className="relative w-10 h-10 mb-5">
																<Image src="/NORBILT.png" alt="" fill sizes="40px" className="object-contain brightness-0 invert" />
															</div>
															<p className="font-black text-white text-sm leading-tight">Andrey Shestopal, Owner</p>
															<p className="text-[#A7C4B5] text-xs leading-relaxed mt-3">
																I walk every project myself and give you a written price.
															</p>
															{/* TODO(andrey): add owner photo later */}
															<p className="text-[#A7C4B5]/70 text-[11px] leading-relaxed mt-3 flex items-center gap-1.5">
																{REPLY_PROMISE_SHORT}
															</p>
															<Link
																href="/contact"
																onClick={(e) => {
																	setOpenDropdown(null);
																	scrollToLeadFormOrGo(e);
																}}
																className="mt-auto pt-6 text-[#FFB800] text-xs font-black uppercase tracking-widest hover:text-white transition-colors"
															>
																Get a free estimate →
															</Link>
														</div>
													</div>
													{/* Bottom strip */}
													<div className="flex items-center justify-between px-8 py-4 bg-[#F8F6F3] border-t border-gray-100">
														<Link
															href="/services"
															onClick={() => setOpenDropdown(null)}
															className="text-xs font-black uppercase tracking-widest text-[#2D5A3D] hover:text-[#FFB800] transition-colors"
														>
															All Services →
														</Link>
														<a href={`tel:${PHONE_TEL}`} className="text-xs font-bold text-gray-500 hover:text-[#1F2E2B] transition-colors">
															Call or text {PHONE_DISPLAY} · {HOURS_SHORT}
														</a>
													</div>
												</div>
											</motion.div>
										)}
									</AnimatePresence>
								</div>

								<Link href="/portfolio" className={linkClass}>
									{underline}
									Our Work
								</Link>
								<Link href="/reviews" className={linkClass}>
									{underline}
									Reviews
								</Link>

								{/* Service Areas dropdown */}
								<div
									className="relative"
									onMouseEnter={() => setOpenDropdown("areas")}
									onMouseLeave={() => setOpenDropdown(null)}
								>
									<button
										className={linkClass}
										aria-expanded={openDropdown === "areas"}
										aria-haspopup="true"
										onClick={() => setOpenDropdown((d) => (d === "areas" ? null : "areas"))}
									>
										{underline}
										Service Areas
										<ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === "areas" ? "rotate-180" : ""}`} />
									</button>
									<AnimatePresence>
										{openDropdown === "areas" && (
											<motion.div
												initial={{ opacity: 0, y: 8 }}
												animate={{ opacity: 1, y: 0 }}
												exit={{ opacity: 0, y: 8 }}
												transition={{ duration: 0.15 }}
												className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
											>
												<div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 w-72">
													<div className="grid grid-cols-2 gap-1">
														{AREA_LINKS.map((link) => (
															<Link
																key={link.href}
																href={link.href}
																onClick={() => setOpenDropdown(null)}
																className="flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-[#2C3E3A] rounded-lg hover:bg-[#2D5A3D]/10 hover:text-[#2D5A3D] transition-colors"
															>
																<MapPin className="w-3.5 h-3.5 text-[#FFB800] shrink-0" />
																{link.name}
															</Link>
														))}
													</div>
													<Link
														href="/locations"
														onClick={() => setOpenDropdown(null)}
														className="block mt-2 px-3 py-2.5 text-xs font-black uppercase tracking-widest text-[#2D5A3D] hover:text-[#FFB800] transition-colors"
													>
														All Service Areas →
													</Link>
												</div>
											</motion.div>
										)}
									</AnimatePresence>
								</div>

								{/* About dropdown */}
								<div
									className="relative"
									onMouseEnter={() => setOpenDropdown("about")}
									onMouseLeave={() => setOpenDropdown(null)}
								>
									<button
										className={linkClass}
										aria-expanded={openDropdown === "about"}
										aria-haspopup="true"
										onClick={() => setOpenDropdown((d) => (d === "about" ? null : "about"))}
									>
										{underline}
										About
										<ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === "about" ? "rotate-180" : ""}`} />
									</button>
									<AnimatePresence>
										{openDropdown === "about" && (
											<motion.div
												initial={{ opacity: 0, y: 8 }}
												animate={{ opacity: 1, y: 0 }}
												exit={{ opacity: 0, y: 8 }}
												transition={{ duration: 0.15 }}
												className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
											>
												<div className="bg-white rounded-2xl shadow-2xl border border-gray-100 py-3 w-72">
													{ABOUT_LINKS.map((link) => (
														<Link
															key={link.href}
															href={link.href}
															onClick={() => setOpenDropdown(null)}
															className="block px-5 py-2.5 hover:bg-[#2D5A3D]/10 transition-colors"
														>
															<span className="block text-sm font-black text-[#1F2E2B]">{link.name}</span>
															<span className="block text-xs text-gray-400 mt-0.5">{link.desc}</span>
														</Link>
													))}
												</div>
											</motion.div>
										)}
									</AnimatePresence>
								</div>

								<Link href="/contact" className={linkClass}>
									{underline}
									Contact
								</Link>

								<a
									href={`tel:${PHONE_TEL}`}
									className={`ml-2 flex items-center gap-2 px-4 py-2.5 text-sm font-bold transition-all duration-200 rounded-lg hover:bg-[#2D5A3D]/10 whitespace-nowrap ${
										solid ? "text-[#2C3E3A] hover:text-[#2D5A3D]" : "text-[#F8F6F3]/90 hover:text-[#F8F6F3]"
									}`}
								>
									<Phone className="w-3.5 h-3.5" />
									{PHONE_DISPLAY}
								</a>

								<Link
									href="/contact"
									onClick={scrollToLeadFormOrGo}
									className="ml-1 flex items-center gap-1.5 px-4 py-2.5 text-xs font-black uppercase tracking-widest rounded-full bg-[#FFB800] text-black hover:bg-amber-400 transition-all whitespace-nowrap shadow-sm"
								>
									Free Estimate
								</Link>
							</div>

							{/* Mobile right side: call icon + hamburger */}
							<div className="flex items-center gap-1 lg:hidden">
								<a
									href={`tel:${PHONE_TEL}`}
									aria-label="Call Norbilt"
									className={`p-2.5 rounded-lg transition-colors ${solid ? "text-[#2C3E3A]" : "text-[#F8F6F3]"}`}
								>
									<Phone className="w-5 h-5" />
								</a>
								<button
									onClick={() => setIsMobileMenuOpen(true)}
									className={`p-2 rounded-lg transition-colors ${solid ? "text-[#2C3E3A]" : "text-[#F8F6F3]"}`}
									aria-label="Open menu"
									aria-expanded={isMobileMenuOpen}
								>
									<Menu className="w-7 h-7" />
								</button>
							</div>
						</div>
					</div>
				</nav>
			</div>

			{/* Mobile Slide-in Menu */}
			<AnimatePresence>
				{isMobileMenuOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-[60] lg:hidden"
					>
						<div
							className="absolute inset-0 bg-[#14201D]/70 backdrop-blur-sm"
							onClick={() => setIsMobileMenuOpen(false)}
						/>
						<motion.div
							initial={{ x: "100%" }}
							animate={{ x: 0 }}
							exit={{ x: "100%" }}
							transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
							className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-[#F8F6F3] shadow-2xl flex flex-col"
						>
							<div className="flex items-center justify-between px-5 h-20 border-b border-gray-200 shrink-0">
								<div className="relative w-12 h-12">
									<Image src="/NORBILT.png" alt="Norbilt" fill sizes="48px" className="object-contain" />
								</div>
								<button
									onClick={() => setIsMobileMenuOpen(false)}
									aria-label="Close menu"
									className="p-2 rounded-lg text-[#2C3E3A] hover:bg-gray-200/60"
								>
									<X className="w-6 h-6" />
								</button>
							</div>

							<div className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
								{/* Services accordion */}
								<div>
									<button
										onClick={() => setMobileExpanded(mobileExpanded === "services" ? null : "services")}
										aria-expanded={mobileExpanded === "services"}
										className="w-full min-h-12 flex items-center justify-between px-3 py-3 text-base text-[#2C3E3A] font-bold rounded-lg hover:bg-[#2D5A3D]/10"
									>
										Services
										<ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileExpanded === "services" ? "rotate-180" : ""}`} />
									</button>
									<AnimatePresence>
										{mobileExpanded === "services" && (
											<motion.div
												initial={{ height: 0, opacity: 0 }}
												animate={{ height: "auto", opacity: 1 }}
												exit={{ height: 0, opacity: 0 }}
												transition={{ duration: 0.2 }}
												className="overflow-hidden pl-2"
											>
												<Link
													href="/services"
													onClick={() => setIsMobileMenuOpen(false)}
													className="block min-h-12 flex items-center px-3 text-sm text-[#2D5A3D] font-black rounded-lg hover:bg-[#2D5A3D]/10"
												>
													All Services →
												</Link>
												{SERVICE_COLUMNS.map((col) => (
													<div key={col.label} className="mt-2">
														<p className="px-3 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
															{col.label}
														</p>
														{col.items.map((item) => (
															<Link
																key={item.href}
																href={item.href}
																onClick={() => setIsMobileMenuOpen(false)}
																className="block min-h-12 flex items-center px-3 text-sm text-[#2C3E3A] font-semibold rounded-lg hover:bg-[#2D5A3D]/10"
															>
																{item.name}
															</Link>
														))}
													</div>
												))}
											</motion.div>
										)}
									</AnimatePresence>
								</div>

								<Link
									href="/portfolio"
									onClick={() => setIsMobileMenuOpen(false)}
									className="min-h-12 flex items-center px-3 text-base text-[#2C3E3A] font-bold rounded-lg hover:bg-[#2D5A3D]/10"
								>
									Our Work
								</Link>
								<Link
									href="/reviews"
									onClick={() => setIsMobileMenuOpen(false)}
									className="min-h-12 flex items-center px-3 text-base text-[#2C3E3A] font-bold rounded-lg hover:bg-[#2D5A3D]/10"
								>
									Reviews
								</Link>

								{/* Service Areas accordion */}
								<div>
									<button
										onClick={() => setMobileExpanded(mobileExpanded === "areas" ? null : "areas")}
										aria-expanded={mobileExpanded === "areas"}
										className="w-full min-h-12 flex items-center justify-between px-3 py-3 text-base text-[#2C3E3A] font-bold rounded-lg hover:bg-[#2D5A3D]/10"
									>
										Service Areas
										<ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileExpanded === "areas" ? "rotate-180" : ""}`} />
									</button>
									<AnimatePresence>
										{mobileExpanded === "areas" && (
											<motion.div
												initial={{ height: 0, opacity: 0 }}
												animate={{ height: "auto", opacity: 1 }}
												exit={{ height: 0, opacity: 0 }}
												transition={{ duration: 0.2 }}
												className="overflow-hidden pl-2"
											>
												<Link
													href="/locations"
													onClick={() => setIsMobileMenuOpen(false)}
													className="block min-h-12 flex items-center px-3 text-sm text-[#2D5A3D] font-black rounded-lg hover:bg-[#2D5A3D]/10"
												>
													All Service Areas →
												</Link>
												{AREA_LINKS.map((link) => (
													<Link
														key={link.href}
														href={link.href}
														onClick={() => setIsMobileMenuOpen(false)}
														className="block min-h-12 flex items-center px-3 text-sm text-[#2C3E3A] font-semibold rounded-lg hover:bg-[#2D5A3D]/10"
													>
														{link.name}
													</Link>
												))}
											</motion.div>
										)}
									</AnimatePresence>
								</div>

								{/* About accordion */}
								<div>
									<button
										onClick={() => setMobileExpanded(mobileExpanded === "about" ? null : "about")}
										aria-expanded={mobileExpanded === "about"}
										className="w-full min-h-12 flex items-center justify-between px-3 py-3 text-base text-[#2C3E3A] font-bold rounded-lg hover:bg-[#2D5A3D]/10"
									>
										About
										<ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileExpanded === "about" ? "rotate-180" : ""}`} />
									</button>
									<AnimatePresence>
										{mobileExpanded === "about" && (
											<motion.div
												initial={{ height: 0, opacity: 0 }}
												animate={{ height: "auto", opacity: 1 }}
												exit={{ height: 0, opacity: 0 }}
												transition={{ duration: 0.2 }}
												className="overflow-hidden pl-2"
											>
												{ABOUT_LINKS.map((link) => (
													<Link
														key={link.href}
														href={link.href}
														onClick={() => setIsMobileMenuOpen(false)}
														className="block min-h-12 flex items-center px-3 text-sm text-[#2C3E3A] font-semibold rounded-lg hover:bg-[#2D5A3D]/10"
													>
														{link.name}
													</Link>
												))}
											</motion.div>
										)}
									</AnimatePresence>
								</div>

								<Link
									href="/contact"
									onClick={() => setIsMobileMenuOpen(false)}
									className="min-h-12 flex items-center px-3 text-base text-[#2C3E3A] font-bold rounded-lg hover:bg-[#2D5A3D]/10"
								>
									Contact
								</Link>
							</div>

							{/* Pinned bottom */}
							<div className="shrink-0 border-t border-gray-200 p-4 space-y-3 bg-white">
								<div className="grid grid-cols-2 gap-3">
									<a
										href={`tel:${PHONE_TEL}`}
										className="flex items-center justify-center gap-2 h-12 border-2 border-[#1F2E2B] text-[#1F2E2B] font-black uppercase tracking-wide text-xs rounded-xl"
									>
										<Phone className="w-4 h-4" /> Call
									</a>
									<Link
										href="/contact"
										onClick={(e) => {
											setIsMobileMenuOpen(false);
											scrollToLeadFormOrGo(e);
										}}
										className="flex items-center justify-center gap-2 h-12 bg-[#FFB800] text-black font-black uppercase tracking-wide text-xs rounded-xl"
									>
										Free Estimate
									</Link>
								</div>
								<p className="text-center text-xs font-bold text-gray-400">{HOURS_SHORT}</p>
								<div className="flex items-center justify-center gap-4 pt-1">
									{SOCIAL_ICON_LINKS.map(({ name, href, icon }) => (
										<a
											key={name}
											href={href}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={`Norbilt on ${name}`}
											className="text-gray-400 hover:text-[#2D5A3D]"
										>
											<BrandIcon icon={icon} className="w-4 h-4" />
										</a>
									))}
								</div>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
