import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Clock, Wrench, Quote } from "lucide-react";
import { projects } from "@/content/projects";

interface Props {
	params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
	// If the projects array is empty, no pages are built
	return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const project = projects.find((p) => p.slug === slug);

	if (!project) {
		return {
			title: "Project Not Found | Norbilt",
		};
	}

	return {
		title: `${project.title} | Norbilt Project Write-Up`,
		description: `${project.scope.slice(0, 140)}. Licensed contractor in Clark County, WA.`,
		alternates: {
			canonical: `https://www.norbilt.com/projects/${project.slug}`,
		},
		openGraph: {
			title: `${project.title} | Norbilt`,
			description: project.scope.slice(0, 160),
			url: `https://www.norbilt.com/projects/${project.slug}`,
			siteName: "Norbilt",
			locale: "en_US",
			type: "article",
			images: project.photos[0]
				? [
						{
							url: project.photos[0].src.startsWith("/")
								? `https://www.norbilt.com${project.photos[0].src}`
								: project.photos[0].src,
							width: 1200,
							height: 630,
							alt: project.photos[0].alt,
						},
					]
				: [{ url: "https://www.norbilt.com/og-image.jpg", width: 1200, height: 630 }],
		},
	};
}

export default async function ProjectDetailPage({ params }: Props) {
	const { slug } = await params;
	const project = projects.find((p) => p.slug === slug);

	if (!project) {
		notFound();
	}

	const schema = {
		"@context": "https://schema.org",
		"@type": "CreativeWork",
		"@id": `https://www.norbilt.com/projects/${project.slug}`,
		url: `https://www.norbilt.com/projects/${project.slug}`,
		name: project.title,
		description: project.scope,
		author: { "@id": "https://www.norbilt.com/#business" },
		publisher: { "@id": "https://www.norbilt.com/#business" },
		locationCreated: {
			"@type": "Place",
			name: `${project.city}, WA`,
		},
		...(project.photos[0] && {
			image: project.photos[0].src.startsWith("/")
				? `https://www.norbilt.com${project.photos[0].src}`
				: project.photos[0].src,
		}),
		about: {
			"@type": "Service",
			name: project.serviceType,
			provider: { "@id": "https://www.norbilt.com/#business" },
		},
	};

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
			/>

			<div className="overflow-hidden bg-[#FDFCFB]">
				{/* HERO */}
				{project.photos[0] && (
					<section className="relative min-h-[60vh] flex items-end overflow-hidden">
						<div className="absolute inset-0">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img
								src={project.photos[0].src}
								alt={project.photos[0].alt}
								className="w-full h-full object-cover"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-[#14201D] via-[#14201D]/60 to-transparent" />
						</div>
						<div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-12 w-full">
							<div className="max-w-3xl space-y-3">
								<span className="px-4 py-1 bg-[#FFB800] text-black text-xs font-black uppercase tracking-widest rounded">
									{project.serviceType.replace(/-/g, " ")}
								</span>
								<h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter uppercase">
									{project.title}
								</h1>
								<div className="flex flex-wrap items-center gap-4 text-white/70 text-sm font-bold">
									<span className="flex items-center gap-1">
										<MapPin className="w-4 h-4 text-[#FFB800]" />
										{project.city}, WA{project.neighborhood && ` — ${project.neighborhood}`}
									</span>
									<span className="flex items-center gap-1">
										<Clock className="w-4 h-4 text-[#FFB800]" />
										{project.monthYear}
									</span>
									<span className="flex items-center gap-1">
										<Wrench className="w-4 h-4 text-[#FFB800]" />
										{project.timelineDays} days
									</span>
								</div>
							</div>
						</div>
					</section>
				)}

				{/* BREADCRUMB */}
				<div className="bg-[#FDFCFB] border-b border-gray-100">
					<div className="max-w-7xl mx-auto px-6 lg:px-8 py-3">
						<Link
							href="/projects"
							className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#2D5A3D] hover:text-[#FFB800] transition-colors"
						>
							<ArrowLeft className="w-3 h-3" />
							All Projects
						</Link>
					</div>
				</div>

				{/* MAIN CONTENT */}
				<section className="py-24 bg-white">
					<div className="max-w-4xl mx-auto px-6 lg:px-8">
						<div className="grid md:grid-cols-3 gap-8 mb-16">
							<div className="md:col-span-2 space-y-6">
								<div>
									<p className="text-xs font-black uppercase tracking-widest text-[#FFB800] mb-2">
										Project Scope
									</p>
									<p className="text-gray-700 text-lg leading-relaxed font-medium">
										{project.scope}
									</p>
								</div>
								<div>
									<p className="text-xs font-black uppercase tracking-widest text-[#FFB800] mb-2">
										Problem Solved
									</p>
									<p className="text-gray-700 leading-relaxed">
										{project.problemSolved}
									</p>
								</div>
								{project.customerQuote && (
									<blockquote className="border-l-4 border-[#FFB800] pl-6 py-2">
										<Quote className="w-5 h-5 text-[#FFB800]/40 mb-2" />
										<p className="text-gray-700 italic leading-relaxed">
											&ldquo;{project.customerQuote}&rdquo;
										</p>
									</blockquote>
								)}
							</div>
							<div className="space-y-4">
								<div className="bg-[#F8F6F3] rounded-2xl p-6 space-y-4">
									<div>
										<p className="text-xs font-black uppercase tracking-widest text-gray-400">
											Location
										</p>
										<p className="font-black text-[#1F2E2B]">
											{project.city}, WA
											{project.neighborhood && (
												<span className="text-gray-500 font-medium">
													{" "}
													— {project.neighborhood}
												</span>
											)}
										</p>
									</div>
									<div>
										<p className="text-xs font-black uppercase tracking-widest text-gray-400">
											Month
										</p>
										<p className="font-black text-[#1F2E2B]">{project.monthYear}</p>
									</div>
									<div>
										<p className="text-xs font-black uppercase tracking-widest text-gray-400">
											Timeline
										</p>
										<p className="font-black text-[#1F2E2B]">{project.timelineDays} days</p>
									</div>
									{project.priceRange && (
										<div>
											<p className="text-xs font-black uppercase tracking-widest text-gray-400">
												Price Range
											</p>
											<p className="font-black text-[#1F2E2B]">{project.priceRange}</p>
										</div>
									)}
									{project.materials && project.materials.length > 0 && (
										<div>
											<p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
												Key Materials
											</p>
											<ul className="space-y-1">
												{project.materials.map((m) => (
													<li key={m} className="text-sm text-gray-600 font-medium">
														— {m}
													</li>
												))}
											</ul>
										</div>
									)}
								</div>
								<Link
									href="/contact"
									className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all"
								>
									Get Free Estimate
								</Link>
							</div>
						</div>

						{/* PHOTOS GRID */}
						{project.photos.length > 1 && (
							<div>
								<p className="text-xs font-black uppercase tracking-widest text-[#2D5A3D] mb-6">
									Project Photos
								</p>
								<div className="grid grid-cols-2 gap-4">
									{project.photos.map((photo, i) => (
										<div
											key={i}
											className={`rounded-2xl overflow-hidden ${
												i === 0 ? "col-span-2 aspect-video" : "aspect-square"
											}`}
										>
											{/* eslint-disable-next-line @next/next/no-img-element */}
											<img
												src={photo.src}
												alt={photo.alt}
												className="w-full h-full object-cover"
											/>
										</div>
									))}
								</div>
							</div>
						)}
					</div>
				</section>

				{/* CTA */}
				<section className="py-20 bg-[#1F2E2B]">
					<div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-6">
						<h2 className="text-3xl font-black text-white uppercase tracking-tighter">
							Start Your Project
						</h2>
						<p className="text-[#A7C4B5] font-medium max-w-xl mx-auto">
							Norbilt is a licensed contractor in Vancouver, WA serving all of Clark County.
							Free written estimate — we come to you.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Link
								href="/contact"
								className="inline-flex items-center gap-3 px-8 py-4 bg-[#FFB800] text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-all"
							>
								Get Free Estimate
							</Link>
							<Link
								href="/projects"
								className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white/20 text-white font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all"
							>
								More Projects
							</Link>
						</div>
					</div>
				</section>
			</div>
		</>
	);
}
