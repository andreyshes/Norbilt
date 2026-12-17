import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
	name: string;
	/** Omit on the current (last) page. */
	href?: string;
}

/**
 * Visible breadcrumb bar + matching BreadcrumbList JSON-LD. Always include
 * "Home" as the first item's implicit root — pass the rest starting from
 * the top-level section (Services / Service Areas / Blog).
 */
export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
	const full: BreadcrumbItem[] = [{ name: "Home", href: "/" }, ...items];

	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: full.map((item, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: item.name,
			...(item.href ? { item: `https://www.norbilt.com${item.href === "/" ? "" : item.href}` } : {}),
		})),
	};

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<nav aria-label="Breadcrumb" className="bg-[#FDFCFB] border-b border-gray-100">
				<div className="max-w-7xl mx-auto px-6 lg:px-8 py-3">
					<ol className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-gray-400">
						{full.map((item, i) => (
							<li key={item.name + i} className="flex items-center gap-1.5">
								{i > 0 && <ChevronRight className="w-3 h-3 shrink-0" />}
								{item.href ? (
									<Link href={item.href} className="hover:text-[#2D5A3D] transition-colors">
										{item.name}
									</Link>
								) : (
									<span className="text-[#1F2E2B]">{item.name}</span>
								)}
							</li>
						))}
					</ol>
				</div>
			</nav>
		</>
	);
}
