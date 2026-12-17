import { locationsData, servicesData } from "../../data";
import { notFound } from "next/navigation";
import ServicePageClient from "./ServicePageClient";
import { Metadata } from "next";
import { getIndexability } from "@/lib/indexability";

export async function generateStaticParams() {
	const params = [];
	for (const city of Object.keys(locationsData)) {
		for (const [service, serviceData] of Object.entries(servicesData)) {
			if (serviceData.limitToCities && !serviceData.limitToCities.includes(city)) continue;
			params.push({ city, service });
		}
	}
	return params;
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
	const resolvedParams = await params;
	const cityData = locationsData[resolvedParams.city];
	const serviceData = servicesData[resolvedParams.service];

	if (!cityData || !serviceData || !cityData.name) {
		return { title: "Home Remodeling Services | Norbilt" };
	}

	const cityName = cityData.name?.split(",")[0] || "Local";
	const serviceSlug = resolvedParams.service;

	// Service-specific title and description patterns for higher CTR
	const titleMap: Record<string, string> = {
		"handyman": `Handyman in ${cityName} WA | Norbilt`,
		"home-repair": `Home Repair in ${cityName} WA | Norbilt`,
		"drywall-repair": `Drywall Repair in ${cityName} WA | Norbilt`,
		"finish-carpentry": `Finish Carpentry in ${cityName} WA | Norbilt`,
		"kitchen-bath": `Kitchen & Bathroom Remodeling in ${cityName} WA | Norbilt`,
		"flooring": `Flooring in ${cityName} WA | Norbilt`,
		"door-window": `Door & Window Repair in ${cityName} WA | Norbilt`,
		"bathroom-remodel": `Bathroom Remodeling in ${cityName} WA | Norbilt`,
		"kitchen-remodel": `Kitchen Remodeling in ${cityName} WA | Norbilt`,
		"lighting": `Lighting & Fixtures in ${cityName} WA | Norbilt`,
		"general-contractor": `General Contractor in ${cityName} WA | Norbilt`,
		"home-renovation": `Home Renovation in ${cityName} WA | Norbilt`,
		"home-additions": `Home Additions in ${cityName} WA | Norbilt`,
		"commercial": `Commercial Handyman in ${cityName} WA | Norbilt`,
		"construction-defect-repair": `Construction Defect Repair in ${cityName} WA | Norbilt`,
		"crown-molding": `Crown Molding in ${cityName} WA | Norbilt`,
	};

	const descMap: Record<string, string> = {
		"handyman": `Licensed handyman in ${cityName}, WA. Drywall, fixtures, doors, mounting & punch lists. Free written estimate. Serving Clark County.`,
		"home-repair": `Licensed home repair in ${cityName}, WA. Drywall, fixtures, doors, caulking & maintenance. Free written estimate. Serving Clark County.`,
		"drywall-repair": `Expert drywall repair in ${cityName}, WA. Hole patching, texture matching & water damage repair. Free written estimate.`,
		"finish-carpentry": `Licensed finish carpentry in ${cityName}, WA. Baseboards, crown molding, wainscoting & trim. Free written estimate.`,
		"kitchen-bath": `Licensed kitchen & bathroom remodeling in ${cityName}, WA. Full remodels, tub-to-shower conversions, tile & vanity. Free written estimate.`,
		"flooring": `Flooring installation in ${cityName}, WA. LVP, tile, hardwood & laminate, with subfloor prep included. Licensed contractor. Free estimate.`,
		"door-window": `Door & window repair in ${cityName}, WA. Installs, weatherstripping, sticking doors & hardware. Licensed. Free estimate.`,
		"bathroom-remodel": `Licensed bathroom remodeling in ${cityName}, WA. Full gut remodels, tub-to-shower conversions, vanity & tile. Free written estimate.`,
		"kitchen-remodel": `Licensed kitchen remodeling in ${cityName}, WA. Full remodels, cabinet replacement, countertops & backsplash. Free written estimate.`,
		"lighting": `Licensed lighting & fixture installation in ${cityName}, WA. Ceiling fans, recessed lighting & fixture upgrades. Free estimate.`,
		"general-contractor": `Licensed general contractor in ${cityName}, WA. Kitchen & bath remodels, finish carpentry, drywall, permits & more. Free written estimate.`,
		"home-renovation": `Home renovation in ${cityName}, WA — flooring, trim, bathroom & kitchen updates across multiple rooms. Licensed contractor. Free written estimate.`,
		"home-additions": `Licensed room additions, garage conversions & in-law suites in ${cityName}, WA. Permit management included. Free written estimate.`,
		"commercial": `Commercial handyman & building maintenance in ${cityName}, WA. Tenant improvements, door repair, drywall. COI available. After-hours scheduling.`,
		"construction-defect-repair": `Construction defect & water damage repair in ${cityName}, WA. Dry rot, water intrusion, builder defects & post-damage rebuild. Free written estimate.`,
		"crown-molding": `Crown molding & trim installation in ${cityName}, WA. Coped joints, wainscoting, casing & built-up profiles. Licensed. Free estimate.`,
	};

	const shortTitle = titleMap[serviceSlug] ?? `${serviceData.title} in ${cityName} WA | Norbilt`;
	const fullDesc = descMap[serviceSlug] ?? `Licensed ${serviceData.title.toLowerCase()} in ${cityName}, WA. Free written estimate. Serving Clark County.`;
	const pageUrl = `https://www.norbilt.com/locations/${resolvedParams.city}/${resolvedParams.service}`;
	const { indexable } = getIndexability(resolvedParams.city, serviceSlug);

	return {
		title: shortTitle,
		description: fullDesc,
		alternates: { canonical: pageUrl },
		robots: indexable ? undefined : { index: false, follow: true },
		openGraph: {
			title: shortTitle,
			description: fullDesc,
			url: pageUrl,
			siteName: "Norbilt",
			locale: "en_US",
			type: "website",
			images: [
				{
					url: "https://www.norbilt.com/og-image.jpg",
					width: 1200,
					height: 630,
					alt: `${serviceData.title} in ${cityName} WA`,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: shortTitle,
			description: fullDesc,
			images: ["https://www.norbilt.com/og-image.jpg"],
		},
	};
}

export default async function Page({ params }: any) {
	const resolvedParams = await params;
	const city = locationsData[resolvedParams.city];
	const service = servicesData[resolvedParams.service];

	if (!city || !service) return notFound();
	if (service.limitToCities && !service.limitToCities.includes(resolvedParams.city)) return notFound();

	return (
		<ServicePageClient
			city={city}
			service={service}
			citySlug={resolvedParams.city}
			serviceSlug={resolvedParams.service}
		/>
	);
}
