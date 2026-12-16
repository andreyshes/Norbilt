import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";
import ScrollTracker from "@/app/components/ScrollTracker";
import StickyMobileCTA from "@/app/components/StickyMobileCTA";
import ChatWidget from "@/app/components/ChatWidget";
import PhoneConversionTracker from "@/app/components/PhoneConversionTracker";
import Script from "next/script";

export const metadata: Metadata = {
	metadataBase: new URL("https://www.norbilt.com"),
	title: "General Contractor Vancouver WA | Home Remodeling | Norbilt",
	description: "licensed general contractor in Vancouver WA. Kitchen & bath remodels, finish carpentry, flooring. Free written estimates. Serving all of Clark County.",
	icons: {
		icon: "/icon-v3.png",
	},
	alternates: {
		canonical: "https://www.norbilt.com",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<head>
				{/* Google Analytics + Google Ads */}
				<Script
					src="https://www.googletagmanager.com/gtag/js?id=G-ZBCTSXYS77"
					strategy="afterInteractive"
				/>
				<Script id="google-tags" strategy="afterInteractive">
					{`
						window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						gtag('js', new Date());
						gtag('config', 'G-ZBCTSXYS77');
						gtag('config', 'AW-17966936255');
						gtag('config', 'AW-17966936255/sOZuCLX5i70dEL_hpvdC', { 'phone_conversion_number': '(360) 216-9920' });
					`}
				</Script>
				{/* Site-wide Structured Data — canonical GeneralContractor entity + WebSite */}
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@graph": [
								// Canonical business entity — all other pages reference {"@id": "https://www.norbilt.com/#business"}
								{
									"@type": "GeneralContractor",
									"@id": "https://www.norbilt.com/#business",
									"name": "Norbilt",
									"legalName": "Andrey Shestopal DBA Norbilt",
									"description": "Norbilt is a licensed general contractor in Vancouver, WA (WA Lic. NORBI**741CS). Owner Andrey Shestopal runs every job: bathroom and kitchen remodels, flooring installation and commercial repairs across Clark County.",
									"url": "https://www.norbilt.com",
									"telephone": "+13602169920",
									"email": "hello@norbilt.com",
									"logo": { "@type": "ImageObject", "url": "https://www.norbilt.com/NORBILT.png" },
									"image": "https://www.norbilt.com/og-image.jpg",
									"address": {
										"@type": "PostalAddress",
										"addressLocality": "Vancouver",
										"addressRegion": "WA",
										"postalCode": "98686",
										"addressCountry": "US",
									},
									"geo": {
										"@type": "GeoCoordinates",
										"latitude": 45.6387,
										"longitude": -122.6615,
									},
									"areaServed": [
										{ "@type": "City", "name": "Vancouver, WA" },
										{ "@type": "City", "name": "Camas, WA" },
										{ "@type": "City", "name": "Ridgefield, WA" },
										{ "@type": "City", "name": "Battle Ground, WA" },
										{ "@type": "City", "name": "Washougal, WA" },
										{ "@type": "City", "name": "Brush Prairie, WA" },
										{ "@type": "City", "name": "Hazel Dell, WA" },
										{ "@type": "City", "name": "Salmon Creek, WA" },
										{ "@type": "City", "name": "Felida, WA" },
										{ "@type": "City", "name": "Orchards, WA" },
									],
									"founder": {
										"@type": "Person",
										"@id": "https://www.norbilt.com/#founder",
										"name": "Andrey Shestopal",
									},
									"hasCredential": {
										"@type": "EducationalOccupationalCredential",
										"credentialCategory": "Contractor Registration",
										"name": "WA Contractor Registration NORBI**741CS",
										"recognizedBy": {
											"@type": "Organization",
											"name": "Washington State Department of Labor & Industries",
										},
									},
									"knowsAbout": [
										"bathroom remodeling",
										"kitchen remodeling",
										"LVP flooring installation",
										"tile shower installation",
										"finish carpentry",
										"commercial building maintenance",
									],
									"openingHoursSpecification": [
										{ "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "08:00", "closes": "18:00" },
										{ "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "08:00", "closes": "16:00" },
									],
									"priceRange": "$$",
									"paymentAccepted": "Cash, Check, Credit Card, Venmo, Zelle",
									"currenciesAccepted": "USD",
									"hasOfferCatalog": {
										"@type": "OfferCatalog",
										"name": "Home Remodeling & Repair Services — Clark County WA",
										"itemListElement": [
											{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Kitchen Remodeling", "url": "https://www.norbilt.com/services/kitchen-remodel" } },
											{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Bathroom Remodeling", "url": "https://www.norbilt.com/services/bathroom-remodel" } },
											{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Handyman Services", "url": "https://www.norbilt.com/services/handyman" } },
											{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Drywall Repair", "url": "https://www.norbilt.com/services/drywall-repair" } },
											{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Finish Carpentry", "url": "https://www.norbilt.com/services/finish-carpentry" } },
											{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Flooring Installation", "url": "https://www.norbilt.com/services/flooring" } },
											{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Door & Window Installation", "url": "https://www.norbilt.com/services/door-window" } },
											{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Lighting & Fixture Installation", "url": "https://www.norbilt.com/services/lighting" } },
										],
									},
									"sameAs": [
										"https://www.google.com/maps/place/Norbilt/@45.6933319,-122.5403396,11z/data=!3m1!4b1!4m6!3m5!1s0x6ba3be3e3106abb:0x1cb70e756db2c95b!8m2!3d45.6933319!4d-122.5403396!16s%2Fg%2F11yzz5_myb",
										"https://www.yelp.com/biz/norbilt-vancouver",
										"https://www.bbb.org/us/wa/vancouver/profile/general-contractor/norbilt-1296-1000195425",
										"https://www.facebook.com/profile.php?id=61587581890088",
										"https://www.houzz.com/pro/andrey_shestopal41",
										"https://nextdoor.com/page/norbilt-vancouver-wa",
										"https://www.alignable.com/vancouver-wa/norbilt",
										"https://www.buildzoom.com/contractor/norbilt",
										"https://www.hotfrog.com/company/AaJzH4qVcWmqvTQgOiJZKA/norbilt/vancouver/home-improvement",
									],
									// TODO(andrey): add when available
									// Thumbtack profile URL
									// Manta profile URL
									// EZlocal listing URL (after activating the listing)
									// Apple Maps / Apple Business Connect URL (after approval)
									// The Blue Book profile URL (after approval)
								},
								{
									"@type": "WebSite",
									"@id": "https://www.norbilt.com/#website",
									"url": "https://www.norbilt.com",
									"name": "Norbilt — Licensed General Contractor in Vancouver WA",
									"description": "Norbilt provides kitchen remodeling, bathroom remodeling, handyman services, drywall repair, finish carpentry, and flooring installation across Vancouver WA and Clark County.",
									"publisher": { "@id": "https://www.norbilt.com/#business" },
									"inLanguage": "en-US",
									"potentialAction": {
										"@type": "SearchAction",
										"target": {
											"@type": "EntryPoint",
											"urlTemplate": "https://www.norbilt.com/blog?s={search_term_string}",
										},
										"query-input": "required name=search_term_string",
									},
								},
							],
						}),
					}}
				/>
			</head>

			<body className="bg-[#F8F6F3] antialiased">
				<ScrollTracker />
				<div className="flex min-h-screen flex-col">
					<Navigation />
					<main className="flex-1">{children}</main>
					<Footer />
				</div>
				<StickyMobileCTA />
				<ChatWidget />
				<PhoneConversionTracker />
			</body>
		</html>
	);
}
