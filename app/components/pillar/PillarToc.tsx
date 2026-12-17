interface TocItem {
	id: string;
	label: string;
}

/**
 * Floating jump-link nav for pillar pages, desktop only (lg+). Plain anchor
 * links — no scroll-spy — so it works without JS and never fights the
 * sticky header. Pass the heading `id`s each page section already has.
 */
export default function PillarToc({ items }: { items: TocItem[] }) {
	return (
		<nav
			aria-label="Page sections"
			className="hidden lg:block fixed right-6 top-1/2 -translate-y-1/2 z-30 w-48"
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
	);
}
