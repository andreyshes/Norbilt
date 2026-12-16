import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Flooring Installation Vancouver WA | Norbilt",
	description:
		"Licensed flooring contractor in Vancouver WA & Clark County. LVP, hardwood, tile & laminate installation, with subfloor prep and leveling included when needed.",
	alternates: {
		canonical: "https://www.norbilt.com/services/flooring",
	},
	openGraph: {
		title: "Flooring Installation Vancouver WA | Norbilt",
		description:
			"LVP, tile, and hardwood flooring installation for homes in Vancouver and Clark County WA.",
		url: "https://www.norbilt.com/services/flooring",
		type: "website",
		siteName: "Norbilt",
		locale: "en_US",
		images: [
			{
				url: "https://www.norbilt.com/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "Flooring Installation Vancouver WA | Norbilt",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Flooring Installation Vancouver WA | Norbilt",
		description:
			"LVP, tile, and hardwood flooring installation for homes in Vancouver and Clark County WA.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return <>{children}</>;
}
