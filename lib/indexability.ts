import { locationsData } from "@/app/locations/data";
import { testimonials } from "@/content/testimonials";
import { projects } from "@/content/projects";

export type IndexabilityReason =
	| "vancouver-pillar-overlap"
	| "testimonial"
	| "project"
	| "local-writeup"
	| "allow-list"
	| "default-noindex";

export interface IndexabilityResult {
	indexable: boolean;
	reason: IndexabilityReason;
}

/**
 * Vancouver city×service pages for these services target the same searches as
 * their /services/{service} pillar ("... in Vancouver, WA"). They stay noindex
 * even with testimonial/local-writeup proof — the pillar is the canonical page
 * for Vancouver + this service. (Phase B proposal, approved with this override —
 * see PHASE-B-IMPLEMENTATION.md.)
 */
const VANCOUVER_PILLAR_OVERLAP_SERVICES = new Set([
	"bathroom-remodel",
	"kitchen-remodel",
	"kitchen-bath",
	"flooring",
	"handyman",
	"home-repair",
	"drywall-repair",
	"general-contractor",
	"home-renovation",
	"home-additions",
	"construction-defect-repair",
]);

/**
 * Maps a testimonial's `service` tag to the page service slug(s) it counts as
 * proof for. Correct this table here only — generateMetadata and the sitemap
 * both resolve indexability through this file, so they can't disagree.
 */
const TESTIMONIAL_SERVICE_MAP: Record<string, string[]> = {
	"Bathroom Remodel": ["bathroom-remodel", "kitchen-bath"],
	"Bathroom Tile": ["bathroom-remodel", "kitchen-bath"],
	"Kitchen Remodel": ["kitchen-remodel", "kitchen-bath"],
	"Flooring Installation": ["flooring"],
	"Flooring & Baseboards": ["flooring"],
	"Home Repairs": ["home-repair", "handyman"],
	"Doors & Windows": ["door-window"],
	"Remodeling": ["home-renovation", "general-contractor"],
};

/**
 * Pages kept indexed despite failing testimonial/project/local-writeup proof —
 * each entry should cite why (e.g. already ranking in Search Console). Add a
 * city+service pair here when Andrey wants it indexed for a reason this
 * function's rules don't capture.
 */
const ALLOW_LIST: Array<[city: string, service: string]> = [
	["washougal", "kitchen-remodel"], // GSC Sep16–Dec15 2026: 74 impressions, avg pos 9.8
	["salmon-creek", "bathroom-remodel"], // GSC: 53 impressions, avg pos 13.6
	["salmon-creek", "kitchen-remodel"], // GSC: 37 impressions, avg pos 14.3
	["hazel-dell", "home-repair"], // GSC: 36 impressions, avg pos 10.6
	["orchards", "kitchen-remodel"], // GSC: 22 impressions, avg pos 5.4
];

function cityShortName(citySlug: string): string {
	const full = locationsData[citySlug]?.name ?? "";
	return full.split(",")[0]?.trim().toLowerCase() ?? "";
}

function hasTestimonialProof(city: string, service: string): boolean {
	const cityName = cityShortName(city);
	if (!cityName) return false;
	return testimonials.some((t) => {
		const mapped = TESTIMONIAL_SERVICE_MAP[t.service];
		if (!mapped || !mapped.includes(service)) return false;
		return t.location.split(",")[0]?.trim().toLowerCase() === cityName;
	});
}

function hasProjectProof(city: string, service: string): boolean {
	const cityName = cityShortName(city);
	if (!cityName) return false;
	return projects.some(
		(p) => p.serviceType === service && p.city.trim().toLowerCase() === cityName
	);
}

function wordCount(text: string): number {
	return (text.match(/[A-Za-z0-9']+/g) ?? []).length;
}

function shingles(text: string, n = 5): Set<string> {
	const words = text.toLowerCase().match(/[a-z0-9']+/g) ?? [];
	const set = new Set<string>();
	for (let i = 0; i + n <= words.length; i++) {
		set.add(words.slice(i, i + n).join(" "));
	}
	return set;
}

/** ≥120-word city-specific intro with <50% 5-word-shingle overlap against every other city's intro for the same service. */
function hasLocalWriteupProof(city: string, service: string): boolean {
	const intro = locationsData[city]?.serviceIntros?.[service];
	if (!intro || wordCount(intro) < 120) return false;

	const mine = shingles(intro);
	if (mine.size === 0) return false;

	let maxOverlapPct = 0;
	for (const otherCity of Object.keys(locationsData)) {
		if (otherCity === city) continue;
		const otherIntro = locationsData[otherCity]?.serviceIntros?.[service];
		if (!otherIntro) continue;
		const theirs = shingles(otherIntro);
		if (theirs.size === 0) continue;

		let intersectCount = 0;
		for (const shingle of mine) {
			if (theirs.has(shingle)) intersectCount++;
		}
		const overlapPct = (intersectCount / mine.size) * 100;
		if (overlapPct > maxOverlapPct) maxOverlapPct = overlapPct;
	}
	return maxOverlapPct < 50;
}

/**
 * Single source of truth for whether a /locations/{city}/{service} page should
 * be indexed. Used by both generateMetadata (robots) and app/sitemap.ts, so
 * the two can never disagree.
 */
export function getIndexability(city: string, service: string): IndexabilityResult {
	if (city === "vancouver" && VANCOUVER_PILLAR_OVERLAP_SERVICES.has(service)) {
		return { indexable: false, reason: "vancouver-pillar-overlap" };
	}
	if (hasTestimonialProof(city, service)) {
		return { indexable: true, reason: "testimonial" };
	}
	if (hasProjectProof(city, service)) {
		return { indexable: true, reason: "project" };
	}
	if (hasLocalWriteupProof(city, service)) {
		return { indexable: true, reason: "local-writeup" };
	}
	if (ALLOW_LIST.some(([c, s]) => c === city && s === service)) {
		return { indexable: true, reason: "allow-list" };
	}
	return { indexable: false, reason: "default-noindex" };
}
