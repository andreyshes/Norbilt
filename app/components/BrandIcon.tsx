// Renders a simple-icons brand mark as an inline SVG that inherits the
// surrounding text color (fill="currentColor"), matching how lucide-react
// icons are styled elsewhere in this codebase. The accessible name belongs
// on the wrapping <a aria-label="...">, so the svg itself stays aria-hidden.

interface BrandIconProps {
	icon: { path: string };
	className?: string;
}

export default function BrandIcon({ icon, className = "w-4 h-4" }: BrandIconProps) {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
			<path d={icon.path} />
		</svg>
	);
}
