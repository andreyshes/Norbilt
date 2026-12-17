/** @type {import('next').NextConfig} */
const nextConfig = {
	trailingSlash: false,
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=0, stale-while-revalidate=300",
					},
				],
			},
		];
	},
	async redirects() {
		return [
			// Non-www → www canonical redirect
			{
				source: "/:path*",
				has: [{ type: "host", value: "norbilt.com" }],
				destination: "https://www.norbilt.com/:path*",
				permanent: true,
			},
			// Old service slugs → new slugs (permanent 301)
			{
				source: "/services/handyman-services",
				destination: "/services/handyman",
				permanent: true,
			},
			{
				source: "/services/door-window-repair",
				destination: "/services/door-window",
				permanent: true,
			},
			{
				source: "/services/kitchen-bathroom-updates",
				destination: "/services/bathroom-remodel",
				permanent: true,
			},
			{
				source: "/services/flooring-repair-interior-updates",
				destination: "/services/flooring",
				permanent: true,
			},
			// Old location+service slugs → new slugs
			{
				source: "/locations/:city/handyman-services",
				destination: "/locations/:city/handyman",
				permanent: true,
			},
			{
				source: "/locations/:city/door-window-repair",
				destination: "/locations/:city/door-window",
				permanent: true,
			},
			{
				source: "/locations/:city/kitchen-bathroom-updates",
				destination: "/locations/:city/bathroom-remodel",
				permanent: true,
			},
			{
				source: "/locations/:city/flooring-repair-interior-updates",
				destination: "/locations/:city/flooring",
				permanent: true,
			},
			// Crown molding removed as a standalone service — folded into Finish Carpentry
			{
				source: "/services/crown-molding",
				destination: "/services/finish-carpentry",
				permanent: true,
			},
			{
				source: "/locations/vancouver/crown-molding",
				destination: "/services/finish-carpentry",
				permanent: true,
			},
			{
				source: "/locations/camas/crown-molding",
				destination: "/services/finish-carpentry",
				permanent: true,
			},
			{
				source: "/blog/crown-molding-installation-cost-vancouver-wa",
				destination: "/services/finish-carpentry",
				permanent: true,
			},
		];
	},
	images: {
		formats: ["image/avif", "image/webp"],
		remotePatterns: [
			{
				protocol: "https",
				hostname: "images.unsplash.com",
			},
			{
				protocol: "https",
				hostname: "plus.unsplash.com",
			},
			{
				protocol: "https",
				hostname: "t3.ftcdn.net",
			},
		],
	},
};

module.exports = nextConfig;
