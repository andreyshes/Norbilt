"use client";

import { Phone, CheckCircle2 } from "lucide-react";
import LeadForm from "@/app/components/LeadForm";
import { PHONE_DISPLAY, PHONE_TEL, HOURS_SHORT } from "@/lib/site";

interface LeadFormSectionProps {
	/** e.g. "Flooring Installation" */
	service?: string;
	/** e.g. "Vancouver, WA" */
	city?: string;
	defaultProjectTypeId?: string;
}

export default function LeadFormSection({ service, city, defaultProjectTypeId }: LeadFormSectionProps) {
	const headline = service && city
		? `Ready to start your ${service} in ${city}?`
		: service
		? `Ready to start your ${service}?`
		: "Ready to start your project?";

	const pageContext = [service, city].filter(Boolean).join(" — ") || undefined;

	return (
		<section className="py-20 lg:py-28 bg-[#1F2E2B]">
			<div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
				<div className="space-y-8">
					<h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
						{headline}
					</h2>
					<ul className="space-y-4">
						{[
							"Free walkthrough — we come assess the space",
							"Written estimate before any work starts",
							"Scheduled start date that works for you",
						].map((step, i) => (
							<li key={step} className="flex items-start gap-4">
								<span className="shrink-0 w-7 h-7 rounded-full bg-[#FFB800]/15 border border-[#FFB800]/40 flex items-center justify-center text-[#FFB800] font-black text-xs">
									{i + 1}
								</span>
								<span className="text-[#A7C4B5] font-medium pt-0.5">{step}</span>
							</li>
						))}
					</ul>
					<div className="pt-2 flex items-center gap-3 text-white/80 font-bold">
						<Phone className="w-4 h-4 text-[#FFB800]" />
						<a href={`tel:${PHONE_TEL}`} className="hover:text-white">
							{PHONE_DISPLAY}
						</a>
						<span className="text-white/30">·</span>
						<span className="text-sm text-[#A7C4B5] font-medium flex items-center gap-1.5">
							<CheckCircle2 className="w-3.5 h-3.5 text-[#FFB800]" />
							{HOURS_SHORT}
						</span>
					</div>
				</div>
				<LeadForm pageContext={pageContext} defaultProjectTypeId={defaultProjectTypeId} />
			</div>
		</section>
	);
}
