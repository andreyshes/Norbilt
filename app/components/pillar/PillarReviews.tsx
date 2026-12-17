import { Star } from "lucide-react";
import { testimonialsForServices } from "@/content/testimonials";
import { SOCIAL_LINKS } from "@/lib/site";

/**
 * Plain-HTML testimonials matching this pillar's service tag(s) — no
 * Review/aggregateRating schema. If nothing matches, only the Google
 * reviews link renders (never a fabricated quote).
 */
export default function PillarReviews({ serviceLabels }: { serviceLabels: string[] }) {
	const quotes = testimonialsForServices(serviceLabels);

	return (
		<div className="space-y-8">
			{quotes.length > 0 && (
				<div className="grid md:grid-cols-3 gap-6">
					{quotes.map((t) => (
						<div
							key={t.name + t.service}
							className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-3"
						>
							<div className="flex gap-1">
								{Array.from({ length: 5 }).map((_, i) => (
									<Star key={i} className="w-3.5 h-3.5 fill-[#FFB800] text-[#FFB800]" />
								))}
							</div>
							<p className="text-white/80 leading-relaxed text-sm italic flex-1">&ldquo;{t.quote}&rdquo;</p>
							<div>
								<p className="font-black text-white text-sm">{t.name}</p>
								<p className="text-[#A7C4B5] text-xs">{t.location}</p>
							</div>
						</div>
					))}
				</div>
			)}
			<a
				href={SOCIAL_LINKS.googleReviews}
				target="_blank"
				rel="noopener noreferrer"
				className="inline-flex items-center gap-2 text-[#FFB800] font-black text-sm uppercase tracking-widest hover:text-white transition-colors"
			>
				Read our reviews on Google →
			</a>
		</div>
	);
}
