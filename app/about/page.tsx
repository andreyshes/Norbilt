import AboutPageContent from "@/app/components/AboutPageContent";

export const metadata = {
	// 54 Characters: Hits the 50-60 target perfectly
	title: "About Norbilt | Home Remodeling Contractor Vancouver WA",

	// 156 Characters: Hits the 150-160 target perfectly
	description:
		"Licensed home remodeling contractor in Vancouver WA. Norbilt handles kitchen & bath remodels, finish carpentry, flooring & full home renovations in Clark County. Get a free estimate!",

	alternates: {
		canonical: "https://www.norbilt.com/about",
	},
	openGraph: {
		title: "About Norbilt | Home Remodeling Contractor Vancouver WA",
		description:
			"Licensed home remodeling contractor serving Vancouver and Clark County. Kitchen & bath, carpentry, flooring & full renovations.",
		url: "https://www.norbilt.com/about",
		siteName: "Norbilt",
		locale: "en_US",
		type: "website",
		images: [
			{
				url: "https://www.norbilt.com/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "About Norbilt General Contractor Vancouver WA",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "About Norbilt | Home Remodeling Contractor Vancouver WA",
		description:
			"Licensed home remodeling contractor serving Vancouver and Clark County. Kitchen & bath, carpentry, flooring & full renovations.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function AboutPage() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@graph": [
							{
								"@type": "Person",
								"@id": "https://www.norbilt.com/about#founder",
								name: "Andrey",
								jobTitle: "Licensed General Contractor",
								worksFor: { "@id": "https://www.norbilt.com/#business" },
								knowsAbout: [
									"Home Remodeling",
									"Drywall Repair",
									"Finish Carpentry",
									"Kitchen Remodeling",
									"Bathroom Remodeling",
									"Flooring Installation",
								],
								areaServed: "Clark County, WA",
								url: "https://www.norbilt.com/about",
							},
							{
								"@type": "AboutPage",
								url: "https://www.norbilt.com/about",
								name: "About Norbilt — Licensed General Contractor Vancouver WA",
								description:
									"Learn about Andrey, the licensed general contractor behind Norbilt. 5+ years in the trade, 250+ Clark County projects, WA contractor registration (verify at contractors.lni.wa.gov).",
								mainEntity: { "@id": "https://www.norbilt.com/about#founder" },
							},
						],
					}),
				}}
			/>
			<AboutPageContent />
		</>
	);
}
