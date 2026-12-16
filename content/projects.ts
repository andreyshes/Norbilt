export interface Project {
	slug: string;
	title: string;
	city: string;
	neighborhood?: string;
	serviceType: string;
	monthYear: string; // e.g. "October 2026"
	scope: string; // what was done
	timelineDays: number;
	priceRange?: string; // optional, only if Andrey supplies it
	materials?: string[];
	problemSolved: string;
	photos: Array<{ src: string; alt: string }>;
	customerQuote?: string; // only with written permission
}

export const projects: Project[] = [];

// TODO(andrey): add real project entries here. Example (commented out):
/*
{
	slug: "camas-bathroom-tile-oct-2026",
	title: "Full Tile Shower Rebuild — Camas, WA",
	city: "Camas",
	neighborhood: "Prune Hill",
	serviceType: "bathroom-remodel",
	monthYear: "October 2026",
	scope: "Removed original tub/shower combo, installed custom tile walk-in shower with Schluter waterproofing, new vanity, LVP flooring, and updated lighting.",
	timelineDays: 7,
	priceRange: "TODO(andrey): confirm",
	materials: ["Schluter Kerdi", "12x24 porcelain tile", "LVP", "LED recessed lighting"],
	problemSolved: "Original tile grout had failed and water was migrating behind the wall.",
	photos: [
		{ src: "/projects/camas-bathroom-oct-2026/before-1.jpg", alt: "Original tub shower combo before demo" },
		{ src: "/projects/camas-bathroom-oct-2026/after-1.jpg", alt: "Finished custom tile walk-in shower" }
	],
	customerQuote: undefined // add only with written permission
}
*/
