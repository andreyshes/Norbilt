import Link from "next/link";
import Image from "next/image";
import {
	Wrench,
	Hammer,
	Paintbrush,
	DoorOpen,
	Layers,
	Lightbulb,
	ArrowRight,
	CheckCircle2,
	MapPin,
	Shield,
	Phone,
	type LucideIcon,
	Star,
	Square,
	ChevronRight,
	Zap,
	HardHat,
	Home,
	Building2,
	AlertTriangle,
	PlusSquare,
	Heart,
} from "lucide-react";

import SectionHeader from "@/app/components/SectionHeader";

type ServiceCategory = {
	id: string;
	icon: LucideIcon;
	title: string;
	description: string;
	items: string[];
	href: string;
	longDesc: string;
	image: string;
	cta: string;
};

export default function ServicesPage() {
	const serviceCategories: ServiceCategory[] = [
		{
			id: "kitchen-bath",
			icon: Paintbrush,
			title: "Kitchen & Bath Remodeling",
			cta: "Start My Remodel",
			href: "/services/bathroom-remodel",
			image:
				"https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2000",
			description:
				"Tile, fixtures, and full remodel work that transforms your kitchen or bathroom.",
			longDesc:
				"Kitchens and bathrooms drive more home value than any other room — and they're the first places buyers look. Norbilt handles every scope in Clark County: full gut remodels, tub-to-shower conversions, vanity and tile upgrades, backsplash installs, and targeted cosmetic refreshes. Licensed WA contractor, written flat-rate estimate.",
			items: [
				"Full Gut Remodels",
				"Tub-to-Shower Conversion",
				"Tile & Backsplash",
				"Vanity & Mirror Install",
				"Cabinet Hardware & Doors",
				"Countertop Replacement",
			],
		},
		{
			id: "finish-carpentry",
			icon: Hammer,
			title: "Finish Carpentry",
			cta: "Get Trim Quote",
			href: "/services/finish-carpentry",
			image:
				"https://plus.unsplash.com/premium_photo-1683131426576-af8167f436f6?w=900&auto=format&fit=crop",
			description:
				"Crown molding, baseboards, and interior trim that give your home a polished, finished look.",
			longDesc:
				"Good trim work is the difference between a house and a finished home. We install crown molding, baseboards, wainscoting, and door casing with tight joints and clean lines. For Vancouver homeowners, finish carpentry is one of the highest-value upgrades you can make without a full renovation.",
			items: [
				"Baseboards & Trim",
				"Accent Walls",
				"Door & Window Trim",
				"Built-in Shelves",
				"Fireplace Mantels",
				"Small Wood Repairs",
			],
		},
		{
			id: "drywall",
			icon: Layers,
			title: "Drywall Repair & Fixes",
			cta: "Fix My Walls",
			href: "/services/drywall-repair",
			image:
				"https://plus.unsplash.com/premium_photo-1661322610748-32b33eada183?w=900&auto=format&fit=crop",
			description:
				"Seamless wall repairs and texture matching that leave no trace of the original damage.",
			longDesc:
				"Wall damage lowers the feel and value of your home. We go beyond simple patching — we match your existing wall texture so the repair blends in completely. Whether it's a small screw hole or a large water-damaged section, we bring walls back to like-new condition.",
			items: [
				"Wall Hole Patching",
				"Water Damage Fixes",
				"Texture Matching",
				"Popcorn Ceiling Work",
				"Stress Crack Repair",
				"Sheetrock Finish",
			],
		},
		{
			id: "flooring",
			icon: Square,
			title: "LVP & Tile Flooring Installation",
			cta: "Get My Flooring Estimate",
			href: "/services/flooring",
			image:
				"https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=2000",
			description:
				"Flooring installation for LVP, tile, laminate, and hardwood — built to last throughout Clark County.",
			longDesc:
				"We install LVP, laminate, tile, and hardwood flooring throughout Clark County, with subfloor prep and leveling included as part of the job when it's needed. Standalone subfloor repair without a flooring install isn't a service we offer.",
			items: [
				"LVP & Laminate Install",
				"Tile & Grout Install",
				"Hardwood Install",
				"Threshold & Transition Install",
				"Subfloor Prep & Leveling",
				"New Baseboard Trim",
			],
		},
		{
			id: "doors-windows",
			icon: DoorOpen,
			title: "Door & Window Services",
			cta: "Fix My Doors",
			href: "/services/door-window",
			image:
				"https://images.unsplash.com/photo-1527352774566-e4916e36c645?w=900&auto=format&fit=crop",
			description:
				"Door installation, weatherstripping, and window work that improves comfort and curb appeal.",
			longDesc:
				"Well-fitted doors and windows make your home quieter, more efficient, and easier to sell. We install interior and exterior doors, fix sticking frames, replace worn weatherstripping, and clean up window trim. Every job is done with care and left clean.",
			items: [
				"Interior Door Setup",
				"New Door Locks",
				"Door Seals",
				"Window Trim Fixes",
				"Sliding Door Work",
				"Smart Lock Setup",
			],
		},
		{
			id: "lighting",
			icon: Lightbulb,
			title: "Lighting & Fixtures",
			cta: "Upgrade My Lighting",
			href: "/services/lighting",
			image:
				"https://images.unsplash.com/photo-1584521104351-cfad34547581?w=900&auto=format&fit=crop&q=60",
			description:
				"Ceiling fan mounting, recessed lighting, and fixture installation done safely and cleanly.",
			longDesc:
				"Updating your lighting is one of the fastest ways to modernize a room. We install chandeliers, pendant lights, ceiling fans, recessed LEDs, vanity lighting, and smart dimmers throughout Clark County. Every install is level, secure, and left without a mess.",
			items: [
				"Designer Chandeliers",
				"Ceiling Fan Mounting",
				"Recessed LED Retrofits",
				"Vanity Lighting",
				"Smart Dimmer Switches",
				"Pendant Lights",
			],
		},
		{
			id: "handyman",
			icon: Wrench,
			title: "Handyman Services",
			cta: "Book a Handyman",
			href: "/services/handyman",
			image:
				"https://plus.unsplash.com/premium_photo-1664298827256-04eb817aa0ba?w=900&auto=format&fit=crop",
			description:
				"Licensed handyman services for general home repairs and maintenance across Clark County.",
			longDesc:
				"From drywall patching and TV mounting to wood rot repair and weatherproofing, we handle the full range of home maintenance that keeps your property in top condition. As a licensed Washington contractor, we stand behind our work and show up when we say we will.",
			items: [
				"General Home Repair",
				"Siding Fixes",
				"Wood Rot Work",
				"Art & TV Mounting",
				"Home Weatherproofing",
				"Safety Bar Install",
			],
		},
		{
			id: "general-contractor",
			icon: HardHat,
			title: "General Contractor",
			cta: "Get GC Estimate",
			href: "/services/general-contractor",
			image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&auto=format&fit=crop&q=60",
			description: "Licensed GC for full-scope residential remodels, permits, and multi-trade coordination.",
			longDesc: "Norbilt is a licensed Washington State general contractor (WA Licensed Contractor) handling full-scope residential projects, permit applications, kitchen and bath remodels, finish carpentry, drywall, flooring, and more. One point of contact from estimate to close-out.",
			items: [
				"Full Residential Remodels",
				"Permit Management",
				"Kitchen & Bath Renovation",
				"Multi-Trade Coordination",
				"Home Repairs & Maintenance",
				"Licensed & Insured in WA",
			],
		},
		{
			id: "home-renovation",
			icon: Home,
			title: "Home Renovation",
			cta: "Get Renovation Quote",
			href: "/services/home-renovation",
			image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&auto=format&fit=crop&q=60",
			description: "Whole-home interior updates, multi-room projects, and pre-sale prep in one coordinated scope.",
			longDesc: "Home renovation is about updating what you have — new flooring throughout, fresh trim, updated bathrooms, kitchen cosmetic refreshes. One contractor, one estimate, one crew from flooring to finish trim. Distinct from full remodeling: renovation preserves layout and updates surfaces.",
			items: [
				"Whole-Home Updates",
				"Multi-Room Coordination",
				"Pre-Sale Prep",
				"Phased Renovation",
				"Flooring, Trim & Fixtures",
				"Licensed & Insured in WA",
			],
		},
		{
			id: "home-additions",
			icon: PlusSquare,
			title: "Home Additions",
			cta: "Discuss Addition Scope",
			href: "/services/home-additions",
			image: "https://images.unsplash.com/photo-1503174971373-b1f69850bded?w=900&auto=format&fit=crop&q=60",
			description: "Room additions, garage conversions, and ADU/in-law suites with permit management included.",
			longDesc: "Adding space to your Clark County home is one of the highest-ROI investments available. Norbilt handles room additions, bump-outs, garage conversions to conditioned space, and in-law suite construction as a licensed WA general contractor — permits included.",
			items: [
				"Room Additions",
				"Garage Conversions",
				"ADU / In-Law Suites",
				"Bump-Outs",
				"Permit Management",
				"Licensed & Insured in WA",
			],
		},
		{
			id: "construction-defect-repair",
			icon: AlertTriangle,
			title: "Construction Defect Repair",
			cta: "Get Assessment",
			href: "/services/construction-defect-repair",
			image: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=900&auto=format&fit=crop&q=60",
			description: "Dry rot, water intrusion, builder defects, and post-mitigation rebuild in Clark County.",
			longDesc: "Clark County's wet climate means construction defects and water intrusion are common. We identify the source, remove all damaged material, correct the underlying issue, and restore drywall, flooring, and trim to finished condition. Detailed written scope for insurance documentation.",
			items: [
				"Dry Rot Removal",
				"Water Intrusion Repair",
				"Builder Defect Repair",
				"Post-Mitigation Rebuild",
				"Insurance Documentation",
				"Licensed & Insured in WA",
			],
		},
		{
			id: "crown-molding",
			icon: Layers,
			title: "Crown Molding",
			cta: "Get Trim Estimate",
			href: "/services/crown-molding",
			image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&auto=format&fit=crop&q=60",
			description: "Crown molding installation in Vancouver and Camas — coped corners, wainscoting, built-up profiles.",
			longDesc: "Crown molding adds architectural character and visual height to any room. We install standard and built-up profiles with coped inside corners (not mitered) for joints that stay tight year-round. Available in Vancouver and Camas.",
			items: [
				"Standard Crown Molding",
				"Built-Up / Stacked Crown",
				"Wainscoting & Chair Rail",
				"Coped Inside Corners",
				"Coffered Ceiling Details",
				"Ready to Paint",
			],
		},
		{
			id: "deck-repair",
			icon: Hammer,
			title: "Deck Repair",
			cta: "Get Deck Estimate",
			href: "/services/deck-repair",
			image: "https://images.unsplash.com/photo-1528323273322-d81458248d40?w=900&auto=format&fit=crop&q=60",
			description: "Rotted boards, structural joist and beam repair, ledger flashing, and railing work.",
			longDesc: "Clark County's wet winters accelerate wood decay. We handle board replacement, joist and beam sistering, ledger flashing correction, and railing repair — with an honest repair vs. replace assessment before any work starts.",
			items: [
				"Rotted Board Replacement",
				"Joist & Beam Repair",
				"Ledger Flashing",
				"Railing Repair",
				"Stair Repair",
				"Repair vs. Replace Assessment",
			],
		},
		{
			id: "dry-rot-repair",
			icon: Wrench,
			title: "Dry Rot Repair",
			cta: "Get Rot Assessment",
			href: "/services/dry-rot-repair",
			image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&auto=format&fit=crop&q=60",
			description: "Source-first dry rot repair — find the moisture entry, remove all rot, install sealed new material.",
			longDesc: "We find where moisture is entering before we touch anything else. All rotted material is removed — not just the visible portion — and new material is properly sealed and primed before installation. Common locations: window sills, door frames, exterior trim, and deck framing.",
			items: [
				"Window Sill & Trim Repair",
				"Door Frame Restoration",
				"Fascia & Soffit Repair",
				"Source Identification",
				"Full Rot Removal",
				"Sealed & Ready to Paint",
			],
		},
		{
			id: "grab-bar-installation",
			icon: Heart,
			title: "Grab Bar Installation",
			cta: "Schedule Install",
			href: "/services/grab-bar-installation",
			image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&auto=format&fit=crop&q=60",
			description: "Stud-mounted shower, tub, and toilet safety bars — aging-in-place modifications for Clark County.",
			longDesc: "Grab bars must be mounted into structural backing to hold under load — drywall anchors alone can fail. We mount into studs or install blocking for exact placement. Same-week scheduling throughout Clark County.",
			items: [
				"Shower Grab Bars",
				"Tub Safety Bars",
				"Toilet Area Bars",
				"Floor-to-Ceiling Poles",
				"Stud or Blocking Mounted",
				"Same-Week Scheduling",
			],
		},
		{
			id: "fence-repair",
			icon: Paintbrush,
			title: "Fence Repair",
			cta: "Get Fence Estimate",
			href: "/services/fence-repair",
			image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=900&auto=format&fit=crop&q=60",
			description: "Leaning posts, rotted boards, and gate repair for wood privacy fences in Clark County.",
			longDesc: "We repair wood privacy fences — the most common type in Clark County. Leaning posts (reset or replace), individual board replacement, gate hardware repair, and railing work. Same-week scheduling.",
			items: [
				"Leaning Post Repair",
				"Board Replacement",
				"Gate Repair",
				"Rail Sistering",
				"Post Cap Install",
				"Storm Damage Repair",
			],
		},
	];

	return (
		<div className="overflow-hidden bg-[#FDFCFB]">
			{/* HERO SECTION */}
			<section className="relative min-h-[70vh] flex items-center overflow-hidden">
				<div className="absolute inset-0">
					<Image
						src="https://plus.unsplash.com/premium_photo-1664303816628-2c3f28be369d?w=900&auto=format&fit=crop"
						alt="Interior remodeling and professional contractor services in Vancouver WA"
						fill
						priority
						sizes="100vw"
						className="object-cover"
					/>
					<div className="absolute inset-0 bg-linear-to-r from-[#14201D] via-[#14201D]/85 to-transparent" />
				</div>

				<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20">
					<div className="max-w-4xl space-y-6">
						<div className="flex items-center gap-3 animate-fade-in-up">
							<span className="px-4 py-1 bg-[#FFB800] text-black text-xs font-black uppercase tracking-widest rounded">
								Licensed Contractor • Vancouver, WA
							</span>
						</div>

						<h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase animate-fade-in-left animate-delay-100">
							Home Repair <br />
							<span className="text-[#FFB800]">Services</span> <br />
							Vancouver, WA
						</h1>

						<p className="text-xl text-white/80 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
							Norbilt is a licensed general contractor serving Vancouver and all of Clark County. We handle interior repairs, finish carpentry, drywall, flooring, kitchen and bath updates, and full handyman punch lists — all under one roof, with written estimates before any work begins.
						</p>
						<div className="flex flex-wrap gap-4 pt-2">
							<Link
								href="/contact"
								className="inline-flex items-center gap-3 px-8 py-4 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl text-sm"
							>
								Get Free Estimate <ArrowRight className="w-4 h-4" />
							</Link>
							<Link
								href="/estimate"
								className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-black uppercase tracking-widest rounded-xl hover:border-[#FFB800] hover:text-[#FFB800] transition-all text-sm"
							>
								<Zap className="w-4 h-4" /> Get Instant Estimate
							</Link>
						</div>
					</div>
				</div>
			</section>

			{/* TRUST STRIP */}
			<section className="py-8 bg-[#1F2E2B] border-y-4 border-[#FFB800]/20">
				<div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-6">
					<div className="flex items-center gap-3">
						<Shield className="text-[#FFB800] w-5 h-5" />
						<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">
							Licensed
						</span>
					</div>
					<div className="flex items-center gap-3">
						<Star className="text-[#FFB800] w-5 h-5 fill-[#FFB800]" />
						<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">
							5-Star Local Work
						</span>
					</div>
					<div className="flex items-center gap-3">
						<MapPin className="text-[#FFB800] w-5 h-5" />
						<span className="text-[#A7C4B5] font-black text-xs uppercase tracking-[0.2em]">
							Serving Clark County
						</span>
					</div>
				</div>
			</section>

			{/* SERVICES GRID */}
			<section className="py-24 bg-[#E8E4DE]/30">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<SectionHeader
						eyebrow="What We Do"
						title="All Home Repair Services"
						description="Licensed home repair and interior renovation services for Clark County homeowners. Every job comes with a written estimate and a clean finish."
					/>

					<div className="grid gap-8 mt-12">
						{serviceCategories.map((service) => (
							<div
								key={service.id}
								className="group bg-white rounded-4xl p-6 lg:p-10 shadow-xl border-b-8 border-transparent hover:border-[#FFB800] transition-all duration-500"
							>
								<div className="grid lg:grid-cols-12 gap-8">
									<div className="lg:col-span-7 space-y-5">
										<div className="flex items-center gap-6">
											<div className="w-20 h-20 bg-[#1F2E2B] rounded-2xl flex items-center justify-center">
												<service.icon className="w-10 h-10 text-[#FFB800]" />
											</div>
											<Link
												href={service.href}
												className="hover:text-[#FFB800] transition-colors"
											>
												<h2 className="text-3xl lg:text-5xl font-black text-[#1F2E2B] uppercase tracking-tighter">
													{service.title}
												</h2>
											</Link>
										</div>
										<p className="text-gray-700 text-xl font-medium leading-relaxed">
											{service.longDesc}
										</p>
										<div className="grid sm:grid-cols-2 gap-4">
											{service.items.map((item) => (
												<div
													key={item}
													className="flex items-center gap-3 bg-[#F8F6F3] p-4 rounded-xl"
												>
													<CheckCircle2 className="w-5 h-5 text-[#FFB800] shrink-0" />
													<span className="text-[#1F2E2B] font-bold text-sm uppercase">
														{item}
													</span>
												</div>
											))}
										</div>
									</div>

									<div className="lg:col-span-5 flex flex-col justify-center">
										<Link
											href={service.href}
											className="relative aspect-[4/3] rounded-4xl overflow-hidden shadow-2xl block"
										>
											<Image
												src={service.image}
												alt={`${service.title} repair and setup in Vancouver WA`}
												fill
												sizes="(max-width: 768px) 100vw, 50vw"
												className="object-cover group-hover:scale-110 transition-transform duration-700"
											/>
										</Link>

										<div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
											<Link
												href={service.href}
												className="inline-flex items-center justify-center gap-2 py-4 border-2 border-[#1F2E2B] text-[#1F2E2B] font-black uppercase tracking-widest rounded-2xl hover:bg-[#F8F6F3] transition-all"
											>
												Learn More <ChevronRight className="w-4 h-4" />
											</Link>
											<Link
												href="/contact"
												className="inline-flex items-center justify-center gap-4 py-4 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-2xl hover:bg-[#1F2E2B] hover:text-white transition-all"
											>
												{service.cta} <ArrowRight className="w-5 h-5" />
											</Link>
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* FAQ */}
			<section className="py-24 bg-white">
				<div className="max-w-4xl mx-auto px-6 lg:px-8">
					<SectionHeader
						eyebrow="FAQ"
						title="Home Repair Services FAQ"
						description="Common questions from Clark County homeowners about our work."
					/>
					<div className="mt-16 space-y-6">
						{[
							{
								q: "What home repair services does Norbilt offer?",
								a: "We offer finish carpentry, drywall repair, kitchen and bath updates, flooring installation, door and window services, lighting and fixture installation, and general handyman services. All work is performed by a licensed Washington State general contractor.",
							},
							{
								q: "Do you serve areas outside Vancouver, WA?",
								a: "Yes. We serve all of Clark County including Camas, Ridgefield, Battle Ground, Washougal, Salmon Creek, Hazel Dell, Mill Plain, Five Corners, Orchards, Felida, Brush Prairie, and Lake Shore.",
							},
							{
								q: "How do I get a price estimate for my project?",
								a: "Submit your project details through our contact form or call us directly. We provide free, written estimates before any work begins. There are no surprise charges — the price you agree to is the price you pay.",
							},
							{
								q: "Why hire a licensed contractor instead of a handyman?",
								a: "Under RCW 18.27, Washington State requires contractor registration for all paid construction and repair work — there is no dollar threshold. A licensed general contractor carries proper insurance, is bonded, and performs work that meets state code — which protects your home value and homeowner's insurance coverage.",
							},
							{
								q: "How long do most home repair jobs take?",
								a: "Most single-room repairs and updates are completed in one day. Larger projects like full kitchen or bath refreshes typically take two to three days. We give you a realistic timeline with your estimate so you can plan accordingly.",
							},
						].map((item, i) => (
							<div key={i} className="border border-gray-100 rounded-2xl p-8 bg-[#FDFCFB]">
								<h3 className="text-lg font-black text-[#1F2E2B] mb-3">{item.q}</h3>
								<p className="text-gray-600 font-medium leading-relaxed">{item.a}</p>
							</div>
						))}
					</div>
					<div className="mt-12 text-center">
						<Link
							href="/contact"
							className="inline-flex items-center gap-3 px-10 py-5 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl"
						>
							Still Have Questions? Get a Free Estimate <ArrowRight className="w-5 h-5" />
						</Link>
					</div>
				</div>
			</section>

			{/* FINAL CTA */}
			<section className="py-24 lg:py-40">
				<div className="max-w-7xl mx-auto px-6">
					<div className="bg-[#1F2E2B] rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden border-b-12 border-[#FFB800] shadow-2xl">
						<div className="relative z-10 max-w-3xl mx-auto space-y-8">
							<h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
								Start Your <span className="text-[#FFB800]">Home Update</span>
							</h2>
							<p className="text-[#A7C4B5] text-xl font-medium max-w-xl mx-auto">
								Talk with Vancouver's local contractor for a fair, clear
								estimate on your next project.
							</p>
							<div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
								<Link
									href="/contact"
									className="px-12 py-6 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl"
								>
									Free Estimate
								</Link>
								<Link
									href="tel:+13602169920"
									className="px-12 py-6 border-2 border-white/20 text-white font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-3"
								>
									<Phone className="w-5 h-5" /> (360) 216-9920
								</Link>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* SERVICE AREA FOOTER STRIP */}
			<section className="py-12 bg-white border-t border-gray-100">
				<div className="max-w-7xl mx-auto px-6">
					<div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-[10px] md:text-xs font-black text-gray-400 uppercase tracking-[0.3em]">
						<span>Vancouver</span>
						<span className="text-[#FFB800]">•</span>
						<span>Camas</span>
						<span className="text-[#FFB800]">•</span>
						<span>Washougal</span>
						<span className="text-[#FFB800]">•</span>
						<span>Battle Ground</span>
						<span className="text-[#FFB800]">•</span>
						<span>Ridgefield</span>
					</div>
				</div>
			</section>
		</div>
	);
}
