import Image from "next/image";
import { MapPin } from "lucide-react";
import { portfolioForPillar } from "@/content/portfolioPhotos";

/**
 * Real completed-job photos for a pillar, pulled from the same data as
 * /portfolio. Renders nothing if there's no matching category — callers
 * should leave a TODO(andrey) comment in the page source for that case
 * rather than render a placeholder block.
 */
export default function PillarPhotos({ pillarId }: { pillarId: string }) {
	const category = portfolioForPillar(pillarId);
	if (!category || category.projects.length === 0) return null;

	return (
		<div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
			{category.projects.map((project) => (
				<div
					key={project.src}
					className={`relative group rounded-2xl overflow-hidden shadow-sm ${
						project.wide ? "col-span-2 lg:col-span-1 aspect-video lg:aspect-square" : "aspect-square"
					}`}
				>
					<Image
						src={project.src}
						alt={project.alt}
						fill
						sizes="(max-width: 768px) 50vw, 33vw"
						className="object-cover group-hover:scale-105 transition-transform duration-500"
					/>
					<div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
					<div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
						<p className="text-white font-black text-xs uppercase tracking-wide">{project.caption}</p>
						<p className="text-white/70 text-[11px] flex items-center gap-1 mt-1">
							<MapPin className="w-3 h-3" />
							{project.location}
						</p>
					</div>
				</div>
			))}
		</div>
	);
}
