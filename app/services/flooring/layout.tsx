import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Flooring Installation in Vancouver, WA | Norbilt",
	description:
		"LVP, laminate, tile, and hardwood installation across Clark County. Typical cost $3.50–$14 per sq ft. Free written estimate. Licensed NORBI**741CS.",
	alternates: {
		canonical: "https://www.norbilt.com/services/flooring",
	},
	openGraph: {
		title: "Flooring Installation in Vancouver, WA | Norbilt",
		description:
			"LVP, laminate, tile, and hardwood installation across Clark County. Typical cost $3.50–$14 per sq ft.",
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
		title: "Flooring Installation in Vancouver, WA | Norbilt",
		description:
			"LVP, laminate, tile, and hardwood installation across Clark County. Typical cost $3.50–$14 per sq ft.",
		images: ["https://www.norbilt.com/og-image.jpg"],
	},
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return <>{children}</>;
}
