// Real completed-job photos, shared between /portfolio and the "real
// project photos" section on pillar pages. Only add a category here when
// there are actual photos from a real Norbilt job — do not invent one.

export interface PortfolioProject {
	src: string;
	alt: string;
	caption: string;
	location: string;
	wide?: boolean;
}

export interface PortfolioCategory {
	id: string;
	label: string;
	href: string;
	description: string;
	gridCols?: string;
	projects: PortfolioProject[];
}

export const portfolioCategories: PortfolioCategory[] = [
	{
		id: "bathroom",
		label: "Bathroom Remodels",
		href: "/services/bathroom-remodel",
		description:
			"Tile surrounds, vanity upgrades, full remodels, and fixture updates across Clark County.",
		projects: [
			{
				src: "/remodel-images/Untitled%20design%20(2).jpg",
				alt: "Master bathroom vanity before and after remodel Vancouver WA",
				caption: "Master Bath Vanity Remodel",
				location: "Vancouver, WA",
				wide: true,
			},
			{
				src: "/remodel-images/IMG_1897%202.jpg",
				alt: "Marble tile shower with glass door remodel Clark County WA",
				caption: "Full Shower Tile & Glass Door",
				location: "Vancouver, WA",
				wide: false,
			},
			{
				src: "/remodel-images/IMG_2490.jpg",
				alt: "Marble tile tub surround installation Vancouver WA",
				caption: "Tub Surround Tile Install",
				location: "Vancouver, WA",
				wide: false,
			},
		],
	},
	{
		id: "kitchen",
		label: "Kitchen Remodels",
		href: "/services/kitchen-remodel",
		description:
			"Full gut remodels, cabinet replacement, countertop installation, backsplash, and fixture upgrades.",
		projects: [
			{
				src: "/remodel-images/IMG_7646.jpg",
				alt: "Full kitchen remodel gray cabinets gold hardware Vancouver WA",
				caption: "Full Kitchen Remodel",
				location: "Vancouver, WA",
				wide: true,
			},
			{
				src: "/remodel-images/IMG_7645.jpg",
				alt: "Kitchen cabinets and tile backsplash remodel Clark County WA",
				caption: "Cabinet & Backsplash Update",
				location: "Vancouver, WA",
				wide: false,
			},
			{
				src: "/remodel-images/IMG_7649.jpg",
				alt: "Gray kitchen cabinets with stainless appliances Vancouver WA",
				caption: "Kitchen Remodel — Stove Side",
				location: "Vancouver, WA",
				wide: false,
			},
		],
	},
	{
		id: "flooring",
		gridCols: "grid-cols-2 lg:grid-cols-2",
		label: "Flooring",
		href: "/services/flooring",
		description:
			"Wide-plank hardwood and LVP flooring installations across Clark County homes.",
		projects: [
			{
				src: "/remodel-images/remodel-0.jpg",
				alt: "Wide plank hardwood flooring installation open living room Vancouver WA",
				caption: "Wide-Plank Hardwood Install",
				location: "Vancouver, WA",
				wide: true,
			},
			{
				src: "/remodel-images/remodel-1.jpg",
				alt: "Hardwood flooring living room with stone fireplace Clark County WA",
				caption: "Hardwood Flooring — Living Room",
				location: "Clark County, WA",
				wide: false,
			},
			{
				src: "/remodel-images/remodel-2.jpg",
				alt: "LVP flooring installation living room brick fireplace Vancouver WA",
				caption: "LVP Flooring Install",
				location: "Vancouver, WA",
				wide: false,
			},
			{
				src: "/remodel-images/remodel-3.jpg",
				alt: "Wide plank hardwood flooring upper landing staircase Clark County WA",
				caption: "Hardwood — Upper Landing",
				location: "Clark County, WA",
				wide: false,
			},
		],
	},
];

/** Finds the portfolio category (real photos) for a given pillar id, e.g. "bathroom" | "kitchen" | "flooring". */
export function portfolioForPillar(id: string): PortfolioCategory | undefined {
	return portfolioCategories.find((c) => c.id === id);
}
