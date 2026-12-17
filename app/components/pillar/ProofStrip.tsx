import Link from "next/link";
import { ShieldCheck, Clock, FileText, Award } from "lucide-react";
import { LICENSE, REPLY_PROMISE_SHORT } from "@/lib/site";

const items = [
	{ icon: ShieldCheck, label: `WA Lic. ${LICENSE}` },
	{ icon: Clock, label: REPLY_PROMISE_SHORT },
	{ icon: FileText, label: "Written Flat-Rate Estimates" },
];

export default function ProofStrip() {
	return (
		<section className="py-6 bg-[#1F2E2B] border-y-4 border-[#FFB800]/20">
			<div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
				{items.map(({ icon: Icon, label }) => (
					<span key={label} className="flex items-center gap-2 text-white font-bold text-sm">
						<Icon className="w-4 h-4 text-[#FFB800] shrink-0" />
						{label}
					</span>
				))}
				<Link
					href="/warranty"
					className="flex items-center gap-2 text-[#FFB800] font-bold text-sm hover:text-white transition-colors underline underline-offset-2"
				>
					<Award className="w-4 h-4 shrink-0" />
					1-Year Warranty
				</Link>
			</div>
		</section>
	);
}
