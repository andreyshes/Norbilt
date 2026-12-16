import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { projects } from "@/content/projects";

export async function generateMetadata(): Promise<Metadata> {
	const hasProjects = projects.length > 0;
	return {
		title: "Project Write-Ups | Norbilt — Clark County WA",
		description:
			"Real project write-ups from Norbilt — licensed general contractor in Vancouver, WA. Bathroom remodels, kitchen renovations, flooring, and more across Clark County.",
		alternates: {
			canonical: "https://www.norbilt.com/projects",
		},
		...(hasProjects ? {} : { robots: { index: false, follow: true } }),
		openGraph: {
			title: "Project Write-Ups | Norbilt Clark County WA",
			description:
				"Real project write-ups from Norbilt — licensed general contractor in Vancouver, WA serving Clark County.",
			url: "https://www.norbilt.com/projects",
			siteName: "Norbilt",
			locale: "en_US",
			type: "website",
			images: [
				{
					url: "https://www.norbilt.com/og-image.jpg",
					width: 1200,
					height: 630,
					alt: "Norbilt Project Write-Ups — Clark County WA",
				},
			],
		},
	};
}

export default function ProjectsPage() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "CollectionPage",
						"@id": "https://www.norbilt.com/projects",
						url: "https://www.norbilt.com/projects",
						name: "Project Write-Ups — Norbilt Clark County WA",
						description:
							"Real project write-ups from Norbilt, a licensed general contractor in Vancouver WA.",
						publisher: { "@id": "https://www.norbilt.com/#business" },
					}),
				}}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">
				{/* HERO */}
				<section className="relative min-h-[50vh] flex items-center bg-[#1F2E2B]">
					<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24">
						<div className="max-w-3xl space-y-5">
							<span className="px-4 py-1 bg-[#FFB800] text-black text-xs font-black uppercase tracking-widest rounded">
								Project Write-Ups
							</span>
							<h1 className="text-5xl md:text-7xl font-black text-white leading-[0.95] tracking-tighter uppercase">
								Real Jobs. <br />
								<span className="text-[#FFB800]">Real Results.</span>
							</h1>
							<p className="text-xl text-white/80 leading-relaxed max-w-2xl font-medium border-l-4 border-[#FFB800] pl-6">
								Detailed write-ups from completed projects across Clark County — scope,
								timeline, materials, and before-and-after photos.
							</p>
						</div>
					</div>
				</section>

				{/* BREADCRUMB */}
				<div className="bg-[#FDFCFB] border-b border-gray-100">
					<div className="max-w-7xl mx-auto px-6 lg:px-8 py-3">
						<Link
							href="/"
							className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#2D5A3D] hover:text-[#FFB800] transition-colors"
						>
							← Home
						</Link>
					</div>
				</div>

				{/* PROJECT GRID OR PLACEHOLDER */}
				<section className="py-24 bg-white">
					<div className="max-w-7xl mx-auto px-6 lg:px-8">
						{projects.length === 0 ? (
							<div className="text-center py-24">
								<div className="w-20 h-20 bg-[#F8F6F3] rounded-2xl flex items-center justify-center mx-auto mb-6">
									<Clock className="w-10 h-10 text-[#2D5A3D]" />
								</div>
								<h2 className="text-3xl font-black text-[#1F2E2B] uppercase tracking-tighter mb-4">
									Project Write-Ups Coming Soon
								</h2>
								<p className="text-gray-500 font-medium max-w-lg mx-auto leading-relaxed">
									Detailed write-ups from completed Clark County projects are on the way.
									In the meantime, see our services or get a free estimate.
								</p>
								<div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
									<Link
										href="/services"
										className="inline-flex items-center gap-3 px-8 py-4 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all"
									>
										Browse Services <ArrowRight className="w-4 h-4" />
									</Link>
									<Link
										href="/contact"
										className="inline-flex items-center gap-3 px-8 py-4 border-2 border-gray-200 text-[#1F2E2B] font-black uppercase tracking-widest rounded-xl hover:bg-gray-50 transition-all"
									>
										Get Free Estimate
									</Link>
								</div>
							</div>
						) : (
							<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
								{projects.map((project) => (
									<Link
										key={project.slug}
										href={`/projects/${project.slug}`}
										className="group bg-[#F8F6F3] rounded-2xl overflow-hidden border border-gray-200 hover:border-[#FFB800] transition-all hover:shadow-xl"
									>
										{project.photos[0] && (
											<div className="aspect-video bg-[#1F2E2B] overflow-hidden">
												{/* eslint-disable-next-line @next/next/no-img-element */}
												<img
													src={project.photos[0].src}
													alt={project.photos[0].alt}
													className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
												/>
											</div>
										)}
										<div className="p-6 space-y-3">
											<div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#2D5A3D]">
												<MapPin className="w-3 h-3" />
												{project.city}, WA
												{project.neighborhood && ` — ${project.neighborhood}`}
											</div>
											<h2 className="text-lg font-black text-[#1F2E2B] leading-tight">
												{project.title}
											</h2>
											<p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
												{project.scope}
											</p>
											<div className="flex items-center justify-between pt-2">
												<span className="text-xs text-gray-400 font-bold">
													{project.monthYear} · {project.timelineDays} days
												</span>
												<ArrowRight className="w-4 h-4 text-[#FFB800] group-hover:translate-x-1 transition-transform" />
											</div>
										</div>
									</Link>
								))}
							</div>
						)}
					</div>
				</section>
			</div>
		</>
	);
}
