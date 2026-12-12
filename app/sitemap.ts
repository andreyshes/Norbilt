import { MetadataRoute } from "next";
import { locationsData } from "./locations/data";

export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = "https://www.norbilt.com";

	// 1. Define your Core Routes
	const routes: MetadataRoute.Sitemap = [
		{
			url: baseUrl,
			lastModified: new Date("2026-03-03"),
			changeFrequency: "weekly",
			priority: 1.0,
		},
		{
			url: `${baseUrl}/about`,
			lastModified: new Date("2026-02-26"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/contact`,
			lastModified: new Date("2026-02-26"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/estimate`,
			lastModified: new Date("2026-06-09"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/services`,
			lastModified: new Date("2026-03-03"),
			changeFrequency: "weekly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/locations`,
			lastModified: new Date("2026-03-04"),
			changeFrequency: "weekly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/remodeling`,
			lastModified: new Date("2026-08-13"),
			changeFrequency: "monthly",
			priority: 1.0,
		},
		{
			url: `${baseUrl}/remodeling-process`,
			lastModified: new Date("2026-08-13"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
	];

	// 2. Add Dynamic Location Landing Pages + all city+service combos
	const locationKeys = Object.keys(locationsData);
	const cityServiceSlugs = [
		"handyman", "drywall-repair", "finish-carpentry", "door-window",
		"flooring", "bathroom-remodel", "kitchen-remodel",
		"lighting", "home-repair", "general-contractor",
		"home-renovation", "home-additions", "construction-defect-repair",
	];

	locationKeys.forEach((location) => {
		routes.push({
			url: `${baseUrl}/locations/${location}`,
			lastModified: new Date("2026-03-04"),
			changeFrequency: "monthly",
			priority: 0.8,
		});
		cityServiceSlugs.forEach((service) => {
			routes.push({
				url: `${baseUrl}/locations/${location}/${service}`,
				lastModified: new Date("2026-12-01"),
				changeFrequency: "monthly",
				priority: 0.7,
			});
		});
	});

	// Commercial — 9 cities only
	const commercialCities = ["vancouver", "camas", "ridgefield", "battle-ground", "washougal", "hazel-dell", "salmon-creek", "orchards", "mill-plain"];
	commercialCities.forEach((city) => {
		routes.push({ url: `${baseUrl}/locations/${city}/commercial`, lastModified: new Date("2026-12-01"), changeFrequency: "monthly", priority: 0.7 });
	});

	// Crown molding — 2 cities only
	["vancouver", "camas"].forEach((city) => {
		routes.push({ url: `${baseUrl}/locations/${city}/crown-molding`, lastModified: new Date("2026-12-01"), changeFrequency: "monthly", priority: 0.7 });
	});

	// 4. Add Main Service Pages — only slugs that have a real /services/[slug]/page.tsx
	const servicePageSlugs = [
		"handyman",
		"home-repair",
		"drywall-repair",
		"finish-carpentry",
		"bathroom-remodel",
		"kitchen-remodel",
		"flooring",
		"door-window",
		"lighting",
		"general-contractor",
		"home-renovation",
		"home-additions",
		"commercial",
		"construction-defect-repair",
		"crown-molding",
		"deck-repair",
		"dry-rot-repair",
		"grab-bar-installation",
		"fence-repair",
	];
	servicePageSlugs.forEach((service) => {
		routes.push({
			url: `${baseUrl}/services/${service}`,
			lastModified: new Date("2026-03-03"),
			changeFrequency: "monthly",
			priority: 0.8,
		});
	});

	// 6. Reviews, Pricing, Portfolio, FAQ, AI tools
	routes.push(
		{
			url: `${baseUrl}/photo-estimate`,
			lastModified: new Date("2026-07-09"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/renovation-advisor`,
			lastModified: new Date("2026-07-09"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
	);
	routes.push(
		{
			url: `${baseUrl}/calculator`,
			lastModified: new Date("2026-04-15"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/faq`,
			lastModified: new Date("2026-03-04"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/pricing`,
			lastModified: new Date("2026-03-03"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/portfolio`,
			lastModified: new Date("2026-03-03"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/reviews`,
			lastModified: new Date("2026-03-03"),
			changeFrequency: "monthly",
			priority: 0.7,
		},
	);

	// 7. Blog index + articles
	routes.push(
		{
			url: `${baseUrl}/blog`,
			lastModified: new Date("2026-10-26"),
			changeFrequency: "weekly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/blog/home-remodeling-clark-county-wa`,
			lastModified: new Date("2026-06-08"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/flooring-installation-cost-clark-county-wa`,
			lastModified: new Date("2026-05-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/drywall-repair-cost-clark-county-wa`,
			lastModified: new Date("2026-05-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/bathroom-remodel-cost-battle-ground-wa`,
			lastModified: new Date("2026-05-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/kitchen-remodel-cost-battle-ground-wa`,
			lastModified: new Date("2026-05-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/kitchen-remodel-cost-ridgefield-wa`,
			lastModified: new Date("2026-05-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/bathroom-remodel-cost-camas-wa`,
			lastModified: new Date("2026-05-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/kitchen-remodel-cost-camas-wa`,
			lastModified: new Date("2026-05-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/home-remodeling-camas-wa`,
			lastModified: new Date("2026-05-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/handyman-services-camas-wa`,
			lastModified: new Date("2026-05-26"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/blog/battle-ground-handyman-cost`,
			lastModified: new Date("2026-05-26"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/blog/finish-carpentry-cost-vancouver-wa`,
			lastModified: new Date("2026-05-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/handyman-cost-vancouver-wa`,
			lastModified: new Date("2026-05-17"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/flooring-installation-cost-vancouver-wa`,
			lastModified: new Date("2026-05-09"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/kitchen-remodel-cost-vancouver-wa`,
			lastModified: new Date("2026-06-08"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/kitchen-remodel-cost-clark-county-wa`,
			lastModified: new Date("2026-04-28"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/bathtub-to-shower-conversion-cost-clark-county-wa`,
			lastModified: new Date("2026-04-20"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/blog/bathroom-remodel-cost-vancouver-wa`,
			lastModified: new Date("2026-06-08"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/bathroom-remodel-cost-hazel-dell-wa`,
			lastModified: new Date("2026-11-05"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/blog/bathroom-remodel-cost-clark-county-wa`,
			lastModified: new Date("2026-04-15"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/bathroom-remodel-cost-ridgefield-wa`,
			lastModified: new Date("2026-03-04"),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/blog/battle-ground-handyman-what-to-expect`,
			lastModified: new Date("2026-03-04"),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/blog/clark-county-home-repair-checklist`,
			lastModified: new Date("2026-03-04"),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/blog/drywall-repair-cost-vancouver-wa`,
			lastModified: new Date("2026-04-06"),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/blog/licensed-contractor-vs-handyman-washington-state`,
			lastModified: new Date("2026-04-06"),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/blog/signs-you-need-bathroom-remodel-vancouver-wa`,
			lastModified: new Date("2026-04-06"),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/blog/flooring-installation-cost-camas-wa`,
			lastModified: new Date("2026-04-06"),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/blog/home-repairs-before-selling-clark-county-wa`,
			lastModified: new Date("2026-04-06"),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/blog/home-improvement-permits-clark-county-wa`,
			lastModified: new Date("2026-06-09"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/blog/home-remodeling-vancouver-wa`,
			lastModified: new Date("2026-07-06"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/handyman-services-washougal-wa`,
			lastModified: new Date("2026-08-05"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${baseUrl}/blog/home-remodeling-battle-ground-wa`,
			lastModified: new Date("2026-08-13"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/home-remodeling-ridgefield-wa`,
			lastModified: new Date("2026-08-13"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/home-remodeling-washougal-wa`,
			lastModified: new Date("2026-08-13"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/home-remodeling-salmon-creek-wa`,
			lastModified: new Date("2026-08-13"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/home-remodeling-felida-wa`,
			lastModified: new Date("2026-08-13"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/ceiling-repair-cost-vancouver-wa`,
			lastModified: new Date("2026-08-17"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/finish-carpentry-cost-camas-wa`,
			lastModified: new Date("2026-08-17"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/door-window-replacement-cost-vancouver-wa`,
			lastModified: new Date("2026-08-17"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/camas-bathroom-remodel-what-to-expect`,
			lastModified: new Date("2026-08-17"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/bathroom-remodel-cost-salmon-creek-wa`,
			lastModified: new Date("2026-08-17"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/drywall-repair-cost-hazel-dell-wa`,
			lastModified: new Date("2026-08-17"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/home-remodeling-brush-prairie-wa`,
			lastModified: new Date("2026-08-17"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/kitchen-remodel-cost-salmon-creek-wa`,
			lastModified: new Date("2026-08-17"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/flooring-installation-cost-battle-ground-wa`,
			lastModified: new Date("2026-09-18"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/kitchen-remodel-cost-washougal-wa`,
			lastModified: new Date("2026-09-28"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/bathroom-remodel-cost-washougal-wa`,
			lastModified: new Date("2026-09-28"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/how-to-hire-licensed-remodeling-contractor-clark-county-wa`,
			lastModified: new Date("2026-09-28"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/kitchen-remodel-case-study-vancouver-wa`,
			lastModified: new Date("2026-09-28"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/finish-carpentry-cost-battle-ground-wa`,
			lastModified: new Date("2026-10-17"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/flooring-installation-cost-ridgefield-wa`,
			lastModified: new Date("2026-10-19"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/flooring-installation-cost-washougal-wa`,
			lastModified: new Date("2026-10-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/flooring-installation-cost-salmon-creek-wa`,
			lastModified: new Date("2026-10-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/finish-carpentry-cost-ridgefield-wa`,
			lastModified: new Date("2026-10-26"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/home-addition-cost-clark-county-wa`,
			lastModified: new Date("2026-12-01"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/adu-in-law-suite-guide-clark-county-wa`,
			lastModified: new Date("2026-12-01"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/crown-molding-installation-cost-vancouver-wa`,
			lastModified: new Date("2026-12-01"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/dry-rot-repair-signs-pacific-northwest-homes`,
			lastModified: new Date("2026-12-01"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/deck-repair-vs-replacement-clark-county-wa`,
			lastModified: new Date("2026-12-01"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/blog/aging-in-place-grab-bars-bathroom-safety-vancouver-wa`,
			lastModified: new Date("2026-12-01"),
			changeFrequency: "monthly",
			priority: 0.9,
		},
	);

	return routes;
}
