interface TocItem {
	id: string;
	label: string;
}

/**
 * Jump-link nav for pillar pages. Plain anchor links — no scroll-spy — so it
 * works without JS and never fights the sticky header.
 *
 * Two layouts, chosen purely by viewport width (no JS measurement):
 * - lg–<2xl (1024–1535px, most laptops): a compact horizontal row under the
 *   hero. A floating sidebar at these widths was overlapping cost tables,
 *   since there isn't enough spare width beside a max-w-7xl content column.
 * - 2xl+ (≥1536px): the floating sticky sidebar, where there's room for it
 *   beside the content without covering anything.
 * Hidden entirely below lg (mobile/tablet) — no jump nav there, same as before.
 */
export default function PillarToc({ items }: { items: TocItem[] }) {
	return (
		<>
			{/* Horizontal row — 1024–1535px */}
			<nav
				aria-label="Page sections"
				className="hidden lg:block 2xl:hidden bg-[#1F2E2B] border-b border-white/10"
			>
				<div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex flex-wrap items-center gap-x-2 gap-y-1">
					<span className="text-[10px] font-black uppercase tracking-widest text-[#FFB800] mr-2">
						Jump to:
					</span>
					{items.map((item, i) => (
						<span key={item.id} className="flex items-center">
							{i > 0 && <span className="text-white/20 mx-2">·</span>}
							<a
								href={`#${item.id}`}
								className="text-xs font-semibold text-white/70 hover:text-[#FFB800] transition-colors whitespace-nowrap"
							>
								{item.label}
							</a>
						</span>
					))}
				</div>
			</nav>

			{/* Floating sidebar — 2xl+ only, where there's room beside the content */}
			<nav
				aria-label="Page sections"
				className="hidden 2xl:block fixed right-6 top-1/2 -translate-y-1/2 z-30 w-48"
			>
				<div className="bg-[#1F2E2B]/95 backdrop-blur-sm rounded-2xl border border-white/10 shadow-xl py-4">
					<p className="px-4 pb-2 text-[10px] font-black uppercase tracking-widest text-[#FFB800]">
						On This Page
					</p>
					<ul>
						{items.map((item) => (
							<li key={item.id}>
								<a
									href={`#${item.id}`}
									className="block px-4 py-1.5 text-xs font-semibold text-white/70 hover:text-[#FFB800] transition-colors"
								>
									{item.label}
								</a>
							</li>
						))}
					</ul>
				</div>
			</nav>
		</>
	);
}
