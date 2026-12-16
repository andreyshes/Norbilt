import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { siFacebook, siHouzz, siNextdoor, siYelp, siGoogle } from "simple-icons";
import { COMPANY_DESCRIPTION, HOURS_FOOTER, SOCIAL_LINKS } from "@/lib/site";
import BrandIcon from "@/app/components/BrandIcon";

const socialIconLinks = [
	{ name: "Facebook", href: SOCIAL_LINKS.facebook, icon: siFacebook },
	{ name: "Houzz", href: SOCIAL_LINKS.houzz, icon: siHouzz },
	{ name: "Nextdoor", href: SOCIAL_LINKS.nextdoor, icon: siNextdoor },
	{ name: "Yelp", href: SOCIAL_LINKS.yelp, icon: siYelp },
	{ name: "Google Reviews", href: SOCIAL_LINKS.googleReviews, icon: siGoogle },
];

export default function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="bg-[#2C3E3A] text-[#F8F6F3]">
			{/* Main Footer */}
			<div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
					{/* Brand Column */}
					<div>
						<div className="flex items-center mb-6">
							<div className="relative w-32 h-32 -ml-4">
								<Image
									src="/NORBILT.png"
									alt="Norbilt Logo"
									fill
									sizes="128px"
									className="object-contain brightness-0 invert opacity-90"
								/>
							</div>
						</div>

						<p className="text-[#F8F6F3]/70 text-sm leading-relaxed mb-6">
							{COMPANY_DESCRIPTION}
						</p>

						<div className="flex items-center gap-2 text-sm flex-wrap">
							<span className="px-3 py-1 bg-[#4A7C59]/30 text-[#F8F6F3] rounded-full text-[12px] font-bold">
								Licensed
							</span>
							<span className="px-3 py-1 bg-[#4A7C59]/30 text-[#F8F6F3] rounded-full text-[12px] font-bold">
								Bonded
							</span>
							<span className="px-3 py-1 bg-[#4A7C59]/30 text-[#F8F6F3] rounded-full text-[12px] font-bold">
								Insured
							</span>
						</div>
						<div className="mt-4 space-y-1">
							<p className="text-[#F8F6F3]/50 text-[11px]">WA Lic. <span className="text-[#F8F6F3]/80 font-bold">NORBI**741CS</span></p>
							<p className="text-[#F8F6F3]/50 text-[11px]">$1,000,000 Liability Insurance</p>
							<p className="text-[#F8F6F3]/50 text-[11px]">{HOURS_FOOTER}</p>
						</div>

						<div className="flex items-center gap-3 mt-5">
							{socialIconLinks.map(({ name, href, icon }) => (
								<a
									key={name}
									href={href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`Norbilt on ${name}`}
									className="w-9 h-9 flex items-center justify-center bg-[#4A7C59]/20 rounded-lg text-[#A7C4B5] hover:bg-[#FFB800]/20 hover:text-[#FFB800] transition-colors"
								>
									<BrandIcon icon={icon} className="w-4 h-4" />
								</a>
							))}
						</div>
					</div>

					{/* Quick Links */}
					<div>
						<h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-[#F8F6F3]/90">
							Information
						</h4>
						<ul className="space-y-3">
							{[
								{ name: "Home", href: "/" },
								{ name: "About Us", href: "/about" },
								{ name: "Services", href: "/services" },
								{ name: "Locations", href: "/locations" },
								{ name: "Reviews", href: "/reviews" },
								{ name: "Remodel Promise", href: "/remodel-promise" },
								{ name: "Warranty", href: "/warranty" },
								{ name: "Privacy Policy", href: "/privacy" },
								{ name: "Blog", href: "/blog" },
								{ name: "FAQ", href: "/faq" },
								{ name: "Pricing", href: "/pricing" },
								{ name: "Portfolio", href: "/portfolio" },
								{ name: "Contact", href: "/contact" },
							].map((link) => (
								<li key={link.name}>
									<Link
										href={link.href}
										className="text-[#F8F6F3]/60 hover:text-[#F8F6F3] transition-colors text-sm"
									>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Services */}
					<div>
						<h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-white">
							Services
						</h4>
						<ul className="space-y-4">
							{[
								{ name: "Home Repairs", href: "/services/handyman" },
								{ name: "Finish Carpentry", href: "/services/finish-carpentry" },
								{ name: "Bathroom Remodeling", href: "/services/bathroom-remodel" },
								{ name: "Kitchen Remodeling", href: "/services/kitchen-remodel" },
								{ name: "Drywall Repair", href: "/services/drywall-repair" },
								{ name: "Lighting & Fixtures", href: "/services/lighting" },
							].map((link) => (
								<li key={link.name}>
									<Link
										href={link.href}
										className="text-sm font-medium text-[#A7C4B5] hover:text-[#FFB800] transition-colors duration-300 flex items-center group"
									>
										<span className="w-0 group-hover:w-2 h-px bg-[#FFB800] mr-0 group-hover:mr-2 transition-all duration-300"></span>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Service Areas */}
					<div>
						<h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-white">
							Service Areas
						</h4>
						<ul className="space-y-4">
							{[
								{ name: "Vancouver, WA", href: "/locations/vancouver" },
								{ name: "Camas, WA", href: "/locations/camas" },
								{ name: "Ridgefield, WA", href: "/locations/ridgefield" },
								{ name: "Battle Ground, WA", href: "/locations/battle-ground" },
								{ name: "Washougal, WA", href: "/locations/washougal" },
								{ name: "Salmon Creek, WA", href: "/locations/salmon-creek" },
								{ name: "Hazel Dell, WA", href: "/locations/hazel-dell" },
								{ name: "Brush Prairie, WA", href: "/locations/brush-prairie" },
								{ name: "Felida, WA", href: "/locations/felida" },
								{ name: "Five Corners, WA", href: "/locations/five-corners" },
								{ name: "Orchards, WA", href: "/locations/orchards" },
								{ name: "Mill Plain, WA", href: "/locations/mill-plain" },
								{ name: "Lake Shore, WA", href: "/locations/lake-shore" },
							].map((link) => (
								<li key={link.name}>
									<Link
										href={link.href}
										className="text-sm font-medium text-[#A7C4B5] hover:text-[#FFB800] transition-colors duration-300 flex items-center group"
									>
										<span className="w-0 group-hover:w-2 h-px bg-[#FFB800] mr-0 group-hover:mr-2 transition-all duration-300"></span>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Contact Info */}
					<div>
						<h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-[#F8F6F3]/90">
							Contact Us
						</h4>
						<ul className="space-y-4">
							<li>
								<a href="tel:+13602169920" className="flex items-center gap-3 hover:text-[#FFB800] transition-colors group">
									<div className="p-2 bg-[#4A7C59]/20 rounded-lg group-hover:bg-[#FFB800]/20">
										<Phone className="w-4 h-4 text-[#4A7C59] group-hover:text-[#FFB800]" />
									</div>
									<span className="text-sm text-[#F8F6F3]/70 group-hover:text-[#FFB800]">(360) 216-9920</span>
								</a>
							</li>

							<li>
								<a href="sms:+13602169920&body=Hi, I'd like a free estimate." className="flex items-center gap-3 hover:text-[#FFB800] transition-colors group">
									<div className="p-2 bg-[#4A7C59]/20 rounded-lg group-hover:bg-[#FFB800]/20">
										<MessageSquare className="w-4 h-4 text-[#4A7C59] group-hover:text-[#FFB800]" />
									</div>
									<span className="text-sm text-[#F8F6F3]/70 group-hover:text-[#FFB800]">Text Us</span>
								</a>
							</li>

							<li>
								<a href="mailto:hello@norbilt.com" className="flex items-center gap-3 hover:text-[#FFB800] transition-colors group">
									<div className="p-2 bg-[#4A7C59]/20 rounded-lg group-hover:bg-[#FFB800]/20">
										<Mail className="w-4 h-4 text-[#4A7C59] group-hover:text-[#FFB800]" />
									</div>
									<span className="text-sm text-[#F8F6F3]/70 group-hover:text-[#FFB800]">hello@norbilt.com</span>
								</a>
							</li>

							<li className="flex items-center gap-3">
								<div className="p-2 bg-[#4A7C59]/20 rounded-lg">
									<MapPin className="w-4 h-4 text-[#4A7C59]" />
								</div>
								<span className="text-sm text-[#F8F6F3]/70">Vancouver, WA & Clark County</span>
							</li>
						</ul>
					</div>
				</div>
			</div>

			{/* Bottom Bar */}
			<div className="border-t border-[#F8F6F3]/10">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 text-center md:text-left">
					<div className="flex flex-col md:flex-row justify-between items-center gap-4">
						<p className="text-sm text-[#F8F6F3]/50">
							© {currentYear} Norbilt.
						</p>
						<p className="text-sm text-[#F8F6F3]/50">
							General Contractor in Vancouver, WA · WA Lic. NORBI**741CS
						</p>
					</div>
				</div>
			</div>
		</footer>
	);
}
